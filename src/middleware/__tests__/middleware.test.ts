import { createSchema, createYoga } from "graphql-yoga";
import { Hono } from "hono";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GRAPHQL_YOGA_OPTIONS } from "../../../shared/http/graphqlServer";

import { CACHE_TTL_MS, MAX_CACHED_RESPONSE_BYTES, responseCache } from "../responseCache";

// ─────────────────────────────────────────────────────────────────────────────
// responseCache  (src/ in-memory version)
// ─────────────────────────────────────────────────────────────────────────────

describe("responseCache", () => {
  /**
   * The responseCache module uses a module-level Map as its store.
   * To avoid cache pollution between tests we use a unique query string per
   * test (via an auto-incrementing counter).  The store is a singleton but
   * each unique body is a separate cache key, so tests never see each other's
   * entries.
   *
   * Time is fully controlled by vi.useFakeTimers():
   *   - vi.advanceTimersByTime() moves fake Date.now() forward
   *   - Cache TTL checks (`now < expiresAt`) use Date.now(), so TTL expiry
   *     tests are deterministic without any real waiting.
   */
  let qid = 0;
  const uniq = () => `{ q_${++qid} }`; // unique GraphQL query string per call

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  /** Standard cache-enabled app: 200 JSON response. */
  function makeCacheApp() {
    const app = new Hono();
    app.use("/graphql", responseCache());
    app.all("/graphql", (c) => c.json({ data: "ok" }));
    return app;
  }

  /** Send a GraphQL query as a POST request. */
  function postQuery(app: Hono, query: string) {
    return app.request("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
  }

  // cache miss ─────────────────────────────────────────────────────────

  it("does not cache non-200 upstream responses", async () => {
    const app = new Hono();
    app.use("/graphql", responseCache());
    // A body the response guard would store, so only the status check rejects it.
    app.all("/graphql", (c) => c.json({ data: {} }, 500));

    const q = uniq();
    const r1 = await postQuery(app, q);
    expect(r1.headers.get("X-Cache")).toBeNull(); // not stored

    const r2 = await postQuery(app, q);
    expect(r2.headers.get("X-Cache")).toBeNull(); // still not served from cache
  });

  // cache hit ──────────────────────────────────────────────────────────

  it("answers a HIT with the same body and the seconds it stays fresh", async () => {
    const app = makeCacheApp();
    const q = uniq();
    const first = await postQuery(app, q);

    vi.advanceTimersByTime(20_000);

    const res = await postQuery(app, q);
    expect(res.headers.get("X-Cache")).toBe("HIT");
    expect(await res.text()).toBe(await first.text());
    expect(res.headers.get("Cache-Control")).toBe("public, max-age=40");
  });

  it("treats distinct query bodies as distinct cache keys (no cross-contamination)", async () => {
    const app = makeCacheApp();
    await postQuery(app, uniq()); // warm one key
    const res = await postQuery(app, uniq()); // different key → MISS
    expect(res.headers.get("X-Cache")).toBe("MISS");
  });

  // TTL expiry ─────────────────────────────────────────────────────────

  it("still returns HIT just before the TTL elapses", async () => {
    const app = makeCacheApp();
    const q = uniq();
    await postQuery(app, q);

    vi.advanceTimersByTime(CACHE_TTL_MS - 1); // one millisecond before expiry

    expect((await postQuery(app, q)).headers.get("X-Cache")).toBe("HIT");
  });

  it("returns MISS once the TTL has elapsed, then caches the fresh response", async () => {
    const app = makeCacheApp();
    const q = uniq();
    await postQuery(app, q);

    vi.advanceTimersByTime(CACHE_TTL_MS); // the exact moment of expiry

    expect((await postQuery(app, q)).headers.get("X-Cache")).toBe("MISS");
    expect((await postQuery(app, q)).headers.get("X-Cache")).toBe("HIT");
  });
});

describe("responseCache request and response variants", () => {
  // A real Yoga server, whose response shape depends on Accept and Content-Type.
  function makeYogaApp() {
    const app = new Hono();
    app.use("/graphql", responseCache());
    const yoga = createYoga({
      ...GRAPHQL_YOGA_OPTIONS,
      schema: createSchema({
        typeDefs: "type Query { variant_check: Boolean }",
        resolvers: { Query: { variant_check: () => true } },
      }),
    });
    app.post("/graphql", (c) => yoga.fetch(c.req.raw));
    return app;
  }

  const canonical = (app: Hono, body: string) =>
    app.request("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

  const OTHER_VARIANTS: Record<string, string>[] = [
    { Accept: "text/event-stream", "Content-Type": "application/json" },
    { "Content-Type": "application/graphql" },
  ];

  it.each(OTHER_VARIANTS)(
    "never answers a %o request with a cached JSON response",
    async (headers) => {
      const app = makeYogaApp();
      const body = JSON.stringify({ query: "{ variant_check }" });
      await canonical(app, body);

      const res = await app.request("/graphql", { method: "POST", headers, body });

      expect(res.headers.get("X-Cache")).toBeNull();
    },
  );

  it("does not answer an application/json request with a cached application/graphql-response+json response", async () => {
    const app = makeYogaApp();
    const body = JSON.stringify({ query: "{ variant_check }" });
    const send = (accept: string) =>
      app.request("/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: accept },
        body,
      });
    await send("application/graphql-response+json");

    const res = await send("application/json");

    expect(res.headers.get("X-Cache")).toBe("MISS");
    expect(res.headers.get("Content-Type")).toMatch(/^application\/json/);
  });
});

describe("responseCache byte budget", () => {
  const app = (size: (query: string) => number, options = {}) => {
    const hono = new Hono();
    hono.use("/graphql", responseCache(options));
    hono.post("/graphql", async (c) => {
      const { query } = (await c.req.json()) as { query: string };
      return c.json({ data: { pad: "x".repeat(size(query)) } });
    });
    return hono;
  };
  const send = (hono: Hono, query: string) =>
    hono.request("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

  it("does not store a response larger than the per-response limit", async () => {
    const hono = app(() => MAX_CACHED_RESPONSE_BYTES);
    await send(hono, "{ big }");
    expect((await send(hono, "{ big }")).headers.get("X-Cache")).not.toBe("HIT");
  });

  it("evicts the oldest entries to stay within the total budget", async () => {
    // Each body is ~400 bytes; the budget holds two of them.
    const hono = app(() => 380, { maxTotalBytes: 900 });
    await send(hono, "{ a }");
    await send(hono, "{ b }");
    await send(hono, "{ c }");
    expect((await send(hono, "{ a }")).headers.get("X-Cache")).toBe("MISS");
    expect((await send(hono, "{ c }")).headers.get("X-Cache")).toBe("HIT");
  });

  it("evicts the least recently read entry, not the first stored", async () => {
    const hono = app(() => 380, { maxTotalBytes: 900 });
    await send(hono, "{ a }");
    await send(hono, "{ b }");
    await send(hono, "{ a }"); // HIT: a is now the more recently used of the two
    await send(hono, "{ c }");
    expect((await send(hono, "{ a }")).headers.get("X-Cache")).toBe("HIT");
    expect((await send(hono, "{ b }")).headers.get("X-Cache")).toBe("MISS");
  });
});
