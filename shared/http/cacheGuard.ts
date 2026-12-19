/** Rules shared by the Node and Workers response caches for which requests may be cached. */

import { GRAPHQL_MAX_BODY_BYTES } from "./graphqlServer";

/** Response header that tells a client whether the response cache answered. */
export const CACHE_STATUS_HEADER = "X-Cache";

export const CACHE_STATUS = { hit: "HIT", miss: "MISS" } as const;

const isMutationDocument = (query: string): boolean => /^\s*mutation\b/i.test(query.trim());

export const isMutation = (rawBody: string): boolean => {
  try {
    const { query = "" } = JSON.parse(rawBody) as { query?: string };
    return isMutationDocument(query);
  } catch {
    return false;
  }
};

/** Whether a GraphQL POST body may be served from, and stored in, the response cache. */
export const isCacheableQuery = (rawBody: string): boolean =>
  rawBody.length <= GRAPHQL_MAX_BODY_BYTES && !isMutation(rawBody);

/** Media type of a Content-Type or Accept entry, without parameters. */
const mediaType = (value: string): string => (value.split(";")[0] ?? "").trim().toLowerCase();

const JSON_RESPONSE_TYPES = ["application/json", "application/graphql-response+json"];

/**
 * Whether a request accepts a response that Yoga renders as a single JSON document. Other
 * Accept values (SSE, multipart) get differently shaped responses for the same operation, so
 * they must neither read nor fill the cache. A missing Accept means any.
 */
const acceptsJsonResponse = (accept: string | null | undefined): boolean => {
  const ranges = (accept ?? "*/*")
    .split(",")
    .map(mediaType)
    .filter((range) => range.length > 0);
  if (ranges.length === 0) return true;
  return ranges.every((range) => range === "*/*" || JSON_RESPONSE_TYPES.includes(range));
};

/**
 * Whether a POST is a plain JSON GraphQL request whose response Yoga renders as a
 * single JSON document. Other Content-Types (application/graphql, form posts) are parsed
 * differently, so they must neither read nor fill the cache.
 */
export const isCanonicalJsonRequest = (
  contentType: string | null | undefined,
  accept: string | null | undefined,
): boolean => mediaType(contentType ?? "") === "application/json" && acceptsJsonResponse(accept);

/**
 * Accept as Yoga reads it when it picks the response Content-Type: whitespace removed,
 * lower-cased, a missing or empty header meaning any. Parameters stay, because Yoga skips
 * entries whose charset is not utf-8, so dropping them would let two requests that
 * negotiate different types share an entry.
 */
export const acceptKey = (accept: string | null | undefined): string =>
  (accept || "*/*").replace(/\s/g, "").toLowerCase();

/** The URL parameters that carry a GraphQL operation over GET. */
const GRAPHQL_GET_PARAMETERS = ["query", "operationName", "variables", "extensions"] as const;

/**
 * The cache key of a GET query: its GraphQL parameters only, so that a caller's own
 * parameter (a cache buster such as ?cb=N) shares the entry. Prefixed so that it never
 * equals a POST body.
 */
const getQueryKey = (request: Request): string | null => {
  if (!acceptsJsonResponse(request.headers.get("Accept"))) return null;
  const parameters = new URL(request.url).searchParams;
  const query = parameters.get("query");
  if (!query || isMutationDocument(query)) return null;
  const key = `GET ${acceptKey(request.headers.get("Accept"))}\n${JSON.stringify(GRAPHQL_GET_PARAMETERS.map((name) => parameters.get(name)))}`;
  return key.length <= GRAPHQL_MAX_BODY_BYTES ? key : null;
};

/**
 * The cache key of a request that may be served from, and stored in, the response cache, or
 * null for any other request. A POST is keyed on its body, read from a clone so that the
 * original stream reaches Yoga untouched; a GET on its GraphQL URL parameters. Both also
 * carry the Accept, since it decides the response Content-Type that the entry replays.
 */
export const readCacheKey = async (request: Request): Promise<string | null> => {
  if (request.method === "GET") return getQueryKey(request);
  if (request.method !== "POST") return null;
  if (!isCanonicalJsonRequest(request.headers.get("Content-Type"), request.headers.get("Accept")))
    return null;
  const rawBody = await request.clone().text();
  return isCacheableQuery(rawBody)
    ? `${acceptKey(request.headers.get("Accept"))}\n${rawBody}`
    : null;
};

/** Whether a response is a successful JSON GraphQL result that may be stored. */
export const isCacheableResponseBody = (
  contentType: string | null | undefined,
  body: string,
): boolean => {
  if (!JSON_RESPONSE_TYPES.includes(mediaType(contentType ?? ""))) return false;
  try {
    const parsed: unknown = JSON.parse(body);
    return (
      typeof parsed === "object" &&
      parsed !== null &&
      !Array.isArray(parsed) &&
      "data" in parsed &&
      !("errors" in parsed)
    );
  } catch {
    return false;
  }
};
