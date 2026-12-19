import type { MiddlewareHandler } from "hono";
import {
  CACHE_STATUS,
  CACHE_STATUS_HEADER,
  isCacheableResponseBody,
  readCacheKey,
} from "../../../shared/http/cacheGuard";

const CACHE_TTL = 60 * 60 * 24 * 7; // 7 days
const CACHE_STALE_WHILE_REVALIDATE = 3_600; // 1 hour
const CACHE_STALE_IF_ERROR = 86_400; // 1 day

const CACHE_CONTROL = `public, max-age=${CACHE_TTL}, stale-while-revalidate=${CACHE_STALE_WHILE_REVALIDATE}, stale-if-error=${CACHE_STALE_IF_ERROR}`;

// caches.default is a Cloudflare Workers extension not present in the standard CacheStorage type
type CfCacheStorage = typeof caches & { default: Cache };

type CacheBindings = { CACHE_VERSION?: string };

const keyHash = async (key: string): Promise<string> => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
};

export const responseCache = (): MiddlewareHandler<{ Bindings: CacheBindings }> => {
  return async (c, next) => {
    const requestKey = await readCacheKey(c.req.raw);
    if (requestKey === null) return next();

    const hash = await keyHash(requestKey);
    // Include CACHE_VERSION so bumping the env var immediately orphans old cache entries
    const cacheVersion = c.env.CACHE_VERSION ?? "1";
    // The hash already holds the operation (the POST body or the GET's GraphQL
    // parameters); a caller's own parameter (?cb=N) must not create a separate entry,
    // so the URL is origin + path only.
    const requestUrl = new URL(c.req.url);
    const cacheUrl = new URL(requestUrl.pathname, requestUrl.origin);
    cacheUrl.searchParams.set("_v", cacheVersion);
    cacheUrl.searchParams.set("_h", hash);
    const cacheKey = new Request(cacheUrl.toString());

    let cfCache: Cache | null = null;
    try {
      cfCache = (caches as CfCacheStorage).default;
    } catch {
      // Cache API unavailable in local dev
    }

    if (cfCache) {
      const cached = await cfCache.match(cacheKey).catch(() => null);
      if (cached) {
        const headers = new Headers(cached.headers);
        // The week-long lifetime is for caches.default, which a deploy empties by changing
        // CACHE_VERSION; a browser or proxy keeping a GET response that long would not be.
        headers.delete("Cache-Control");
        headers.set(CACHE_STATUS_HEADER, CACHE_STATUS.hit);
        return new Response(cached.body, { status: cached.status, headers });
      }
    }

    await next();

    const response = c.res;
    if (cfCache && response.status === 200) {
      const responseBody = await response.clone().text();
      // Results with errors (e.g. a failed database query) must not live for days.
      if (!isCacheableResponseBody(response.headers.get("Content-Type"), responseBody)) return;
      const cacheHeaders = new Headers(response.headers);
      cacheHeaders.set("Cache-Control", CACHE_CONTROL);
      const toStore = new Response(responseBody, {
        status: response.status,
        headers: cacheHeaders,
      });
      try {
        c.executionCtx.waitUntil(cfCache.put(cacheKey, toStore));
      } catch {
        await cfCache.put(cacheKey, toStore);
      }

      const clientHeaders = new Headers(response.headers);
      clientHeaders.set(CACHE_STATUS_HEADER, CACHE_STATUS.miss);
      c.res = new Response(response.body, {
        status: response.status,
        headers: clientHeaders,
      });
    }
  };
};
