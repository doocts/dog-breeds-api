/**
 * Settings shared by the Node (src/main.ts) and Workers (worker/src/index.ts) servers.
 * Plain values only: each runtime imports hono and graphql-yoga from its own node_modules.
 */

export const GRAPHQL_PATH = "/graphql";

/**
 * Largest request body accepted on the GraphQL path (64 KiB); larger bodies get 413
 * before anything buffers them. Real client documents are a few KiB at most.
 */
export const GRAPHQL_MAX_BODY_BYTES = 65_536;

/** Body of the 404 response for a path the server does not serve. */
export const NOT_FOUND_BODY = { error: "Not Found" } as const;

/** Body of the 413 response for an oversized request. */
export const PAYLOAD_TOO_LARGE_BODY = { error: "Payload Too Large" } as const;

/** Body of the 500 response for an unexpected error; the details go to the log only. */
export const INTERNAL_SERVER_ERROR_BODY = { error: "Internal Server Error" } as const;

/** Maximum query depth accepted by the validation rule. */
export const GRAPHQL_DEPTH_LIMIT = 7;

/** The API is public and read-only, so any origin may call it. */
export const GRAPHQL_CORS_OPTIONS = {
  origin: "*",
  allowMethods: ["GET", "POST", "OPTIONS"],
  allowHeaders: ["Content-Type"],
  maxAge: 86400,
};

/** Yoga options other than the schema, context and plugins. */
export const GRAPHQL_YOGA_OPTIONS = {
  graphqlEndpoint: GRAPHQL_PATH,
  landingPage: true,
  maskedErrors: true,
  // CORS is handled by Hono with GRAPHQL_CORS_OPTIONS; Yoga's own CORS would echo the
  // request origin instead of the configured wildcard.
  cors: false,
} as const;

/**
 * Uptime checks poll this path. It answers without reading the database or the cache, so it
 * stays fast and only says the runtime is serving requests.
 */
export const HEALTH_PATH = "/health";

/** Body of the health check response. */
export const HEALTH_BODY = { ok: true } as const;

/** Body of the root route, which identifies the service and runtime. */
export const serviceInfo = (runtime: "hono" | "cloudflare-workers") => ({
  service: "api.iiinu.io",
  runtime,
  graphql: GRAPHQL_PATH,
});
