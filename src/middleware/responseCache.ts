import { createHash } from "node:crypto";
import type { MiddlewareHandler } from "hono";
import {
  CACHE_STATUS,
  CACHE_STATUS_HEADER,
  isCacheableResponseBody,
  readCacheKey,
} from "../../shared/http/cacheGuard";

export const CACHE_TTL_MS = 60_000;
const CACHE_EVICTION_INTERVAL_MS = 30_000;
const MAX_CACHED_QUERIES = 500;
const CACHE_CONTROL_PREFIX = "public, max-age=";

/**
 * Responses larger than this are served but never stored. Sized above the largest
 * legitimate response (the full breedsDiscoveryIndex, ~1.4 MB) so that it stays
 * cached; operation limits keep attacker-shaped responses far below it.
 */
export const MAX_CACHED_RESPONSE_BYTES = 4 * 1024 * 1024;

/** Stored response bodies never exceed this in total; the oldest are evicted. */
const MAX_CACHE_TOTAL_BYTES = 32 * 1024 * 1024;

type CacheEntry = {
  responseBody: string;
  httpStatus: number;
  contentType: string;
  expiresAt: number;
  bytes: number;
};

type ResponseCacheOptions = {
  maxEntryBytes?: number;
  maxTotalBytes?: number;
};

const isCacheEntryFresh = (entry: CacheEntry, nowMs: number): boolean => nowMs < entry.expiresAt;

const remainingTtlSeconds = (entry: CacheEntry, nowMs: number): number =>
  Math.ceil((entry.expiresAt - nowMs) / 1000);

/** Insertion-ordered (LRU) map that keeps a running total of stored bytes. */
const createStore = () => {
  const entries = new Map<string, CacheEntry>();
  let totalBytes = 0;

  const remove = (key: string): void => {
    const entry = entries.get(key);
    if (!entry) return;
    entries.delete(key);
    totalBytes -= entry.bytes;
  };

  const evictOldest = (): void => {
    const firstKey = entries.keys().next().value;
    if (firstKey !== undefined) remove(firstKey);
  };

  return {
    get: (key: string) => entries.get(key),
    /** Moves an entry to the most recently used position. */
    touch: (key: string, entry: CacheEntry): void => {
      entries.delete(key);
      entries.set(key, entry);
    },
    set: (key: string, entry: CacheEntry, maxTotalBytes: number): void => {
      remove(key);
      while (
        entries.size > 0 &&
        (entries.size >= MAX_CACHED_QUERIES || totalBytes + entry.bytes > maxTotalBytes)
      )
        evictOldest();
      entries.set(key, entry);
      totalBytes += entry.bytes;
    },
    purgeStale: (nowMs: number): void => {
      for (const [key, entry] of entries) {
        if (!isCacheEntryFresh(entry, nowMs)) remove(key);
      }
    },
  };
};

export const responseCache = ({
  maxEntryBytes = MAX_CACHED_RESPONSE_BYTES,
  maxTotalBytes = MAX_CACHE_TOTAL_BYTES,
}: ResponseCacheOptions = {}): MiddlewareHandler => {
  const queryCache = createStore();

  // Background sweep to reclaim memory from expired entries never accessed again.
  setInterval(() => queryCache.purgeStale(Date.now()), CACHE_EVICTION_INTERVAL_MS).unref();

  return async (c, next) => {
    const requestKey = await readCacheKey(c.req.raw);
    if (requestKey === null) return next();

    const nowMs = Date.now();
    const cacheKey = createHash("sha256").update(requestKey).digest("hex");
    const cachedEntry = queryCache.get(cacheKey);

    if (cachedEntry && isCacheEntryFresh(cachedEntry, nowMs)) {
      // Refresh insertion order for LRU eviction.
      queryCache.touch(cacheKey, cachedEntry);
      return new Response(cachedEntry.responseBody, {
        status: cachedEntry.httpStatus,
        headers: {
          "Content-Type": cachedEntry.contentType,
          "Cache-Control": `${CACHE_CONTROL_PREFIX}${remainingTtlSeconds(cachedEntry, nowMs)}`,
          [CACHE_STATUS_HEADER]: CACHE_STATUS.hit,
        },
      });
    }

    await next();

    const upstreamResponse = c.res;
    if (upstreamResponse.status !== 200) return;
    // Copy headers before reading the body: on @hono/node-server, cloning the response
    // or setting a header drops headers that outer middleware (CORS) merged into it.
    const clientResponseHeaders = new Headers(upstreamResponse.headers);

    const responseBody = await upstreamResponse.clone().text();
    const contentType = upstreamResponse.headers.get("Content-Type");
    const bytes = Buffer.byteLength(responseBody);
    const storable =
      contentType !== null &&
      isCacheableResponseBody(contentType, responseBody) &&
      bytes <= maxEntryBytes &&
      bytes <= maxTotalBytes;

    if (storable) {
      queryCache.set(
        cacheKey,
        {
          responseBody,
          httpStatus: upstreamResponse.status,
          contentType,
          expiresAt: nowMs + CACHE_TTL_MS,
          bytes,
        },
        maxTotalBytes,
      );
      clientResponseHeaders.set(CACHE_STATUS_HEADER, CACHE_STATUS.miss);
    }

    c.res = new Response(responseBody, {
      status: upstreamResponse.status,
      headers: clientResponseHeaders,
    });
  };
};
