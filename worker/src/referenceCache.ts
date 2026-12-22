import { Prisma } from "@prisma/client";

/**
 * Keeps the reference tables (every model but Breed: the masters, kennel clubs, diseases and
 * their joins) in the isolate's memory. A breeds discovery index reads more than twenty of them
 * at once, so right after a release empties the edge cache, a handful of requests could exceed
 * D1's per-database limit; with this, each isolate reads each table about once.
 *
 * The rows are kept per CACHE_VERSION, the data version the edge cache is keyed by, so both
 * caches let go of old data at the same moment: a release that changes the data deploys a new
 * version. Breed is left out: its queries carry search filters and selections without bound.
 */

/** Distinct reads kept; the API asks the reference tables in a few dozen shapes in all. */
const MAX_ENTRIES = 500;

const UNCACHED_MODELS: ReadonlySet<string> = new Set(["Breed"]);

/**
 * Finished rows only. Concurrent misses each read D1: a promise must not cross requests on
 * Workers, since it settles only in the request that created it, and a request awaiting
 * another request's read fails once that request ends.
 */
export type ReferenceCache = Map<string, unknown>;

export function createReferenceCache(): ReferenceCache {
  return new Map();
}

let current: { version: string; cache: ReferenceCache } | null = null;

/** The isolate's cache for `version`; a new version starts empty and the old rows are let go. */
export function referenceCacheFor(version: string): ReferenceCache {
  if (current?.version !== version) current = { version, cache: createReferenceCache() };
  return current.cache;
}

/**
 * Answers a findMany on a reference table from `cache` once a read of the same shape has
 * finished, and otherwise reads it with `query`. Every caller gets its own copy, so a resolver
 * that changes its rows cannot change another request's. A failed read leaves nothing behind.
 */
export async function cachedFindMany<Rows>(
  cache: ReferenceCache,
  model: string,
  args: unknown,
  query: () => Promise<Rows>,
): Promise<Rows> {
  if (UNCACHED_MODELS.has(model)) return query();
  const key = `${model}:${JSON.stringify(args)}`;
  if (cache.has(key)) return structuredClone(cache.get(key) as Rows);
  const rows = await query();
  if (cache.size < MAX_ENTRIES) cache.set(key, structuredClone(rows));
  return rows;
}

/** A Prisma extension that sends every findMany through cachedFindMany. */
export const referenceCacheExtension = (cache: ReferenceCache) =>
  Prisma.defineExtension({
    name: "referenceCache",
    query: {
      $allModels: {
        findMany({ model, args, query }) {
          return cachedFindMany(cache, model, args, () => query(args)) as ReturnType<typeof query>;
        },
      },
    },
  });
