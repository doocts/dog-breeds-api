import { createSchema, createYoga } from "graphql-yoga";
import { Hono } from "hono";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GRAPHQL_YOGA_OPTIONS } from "../../../../shared/http/graphqlServer";
import { responseCache } from "../responseCache";

const mockCache = {
  match: vi.fn().mockResolvedValue(null),
  put: vi.fn().mockResolvedValue(undefined),
};
beforeEach(() => vi.stubGlobal("caches", { default: mockCache }));
afterEach(() => vi.unstubAllGlobals());

type CacheBindings = { CACHE_VERSION: string };

function makeApp() {
  const app = new Hono<{ Bindings: CacheBindings }>();
  app.use("/graphql", responseCache());
  app.post("/graphql", (c) => c.json({ data: { breeds: [] } }));
  return app;
}

const GQL_BODY = JSON.stringify({ query: "{ breeds { id } }" });
const GQL_HEADERS = { "Content-Type": "application/json" };
const BINDINGS: CacheBindings = { CACHE_VERSION: "v1" };

describe("responseCache middleware", () => {
  beforeEach(() => vi.clearAllMocks());

  it("uses different cache keys for different CACHE_VERSION values", async () => {
    const app = makeApp();
    await app.request(
      "/graphql",
      { method: "POST", body: GQL_BODY, headers: GQL_HEADERS },
      { CACHE_VERSION: "v1" },
    );
    await app.request(
      "/graphql",
      { method: "POST", body: GQL_BODY, headers: GQL_HEADERS },
      { CACHE_VERSION: "v2" },
    );

    const urls = mockCache.put.mock.calls.map((call) => (call[0] as Request).url);
    expect(urls[0]).toContain("_v=v1");
    expect(urls[1]).toContain("_v=v2");
    expect(urls[0]).not.toBe(urls[1]);
  });

  it("does not store non-200 responses", async () => {
    const app = new Hono<{ Bindings: CacheBindings }>();
    app.use("/graphql", responseCache());
    // A body the response guard would store, so only the status check rejects it.
    app.post("/graphql", (c) => c.json({ data: {} }, 500));
    await app.request(
      "/graphql",
      { method: "POST", body: GQL_BODY, headers: GQL_HEADERS },
      BINDINGS,
    );
    expect(mockCache.put).not.toHaveBeenCalled();
  });

  it("includes 7-day Cache-Control in stored response", async () => {
    await makeApp().request(
      "/graphql",
      { method: "POST", body: GQL_BODY, headers: GQL_HEADERS },
      BINDINGS,
    );
    const storedResponse = mockCache.put.mock.calls[0]?.[1] as Response;
    expect(storedResponse.headers.get("Cache-Control")).toContain("max-age=604800");
  });
});

describe("responseCache request and response variants", () => {
  /** Cache stub that stores and matches by URL, like caches.default. */
  const makeStore = () => {
    const store = new Map<string, Response>();
    return {
      store,
      match: vi.fn(async (req: Request) => store.get(req.url)?.clone() ?? null),
      put: vi.fn(async (req: Request, res: Response) => {
        store.set(req.url, res);
      }),
    };
  };

  function makeYogaApp(resolve: () => unknown = () => true) {
    const app = new Hono<{ Bindings: CacheBindings }>();
    app.use("/graphql", responseCache());
    const yoga = createYoga({
      ...GRAPHQL_YOGA_OPTIONS,
      schema: createSchema({
        typeDefs: "type Query { variant_check: Boolean, failing: Boolean }",
        resolvers: { Query: { variant_check: () => true, failing: resolve } },
      }),
    });
    app.on(["GET", "POST"], "/graphql", (c) => yoga.fetch(c.req.raw));
    return app;
  }

  const body = JSON.stringify({ query: "{ variant_check }" });

  it("never serves a text/event-stream response to a later JSON request", async () => {
    const headers = { Accept: "text/event-stream", "Content-Type": "application/json" };
    const cache = makeStore();
    vi.stubGlobal("caches", { default: cache });
    const app = makeYogaApp();
    const first = await app.request("/graphql", { method: "POST", headers, body }, BINDINGS);
    expect(first.headers.get("X-Cache")).toBeNull();
    await first.text();
    expect(cache.match).not.toHaveBeenCalled();
    expect(cache.put).not.toHaveBeenCalled();

    const res = await app.request(
      "/graphql",
      { method: "POST", headers: GQL_HEADERS, body },
      BINDINGS,
    );
    expect(res.headers.get("X-Cache")).toBe("MISS");
    expect(JSON.parse(await res.text())).toEqual({
      data: { variant_check: true },
    });
  });

  it("does not store a 200 response that carries errors", async () => {
    const cache = makeStore();
    vi.stubGlobal("caches", { default: cache });
    const app = makeYogaApp(() => {
      throw new Error("db down");
    });
    const res = await app.request(
      "/graphql",
      {
        method: "POST",
        headers: GQL_HEADERS,
        body: JSON.stringify({ query: "{ failing }" }),
      },
      BINDINGS,
    );
    expect(res.status).toBe(200);
    expect(JSON.parse(await res.text()).errors).toBeDefined();
    expect(cache.put).not.toHaveBeenCalled();
  });

  it("never answers one query with the cached response of another", async () => {
    vi.stubGlobal("caches", { default: makeStore() });
    const app = makeYogaApp();
    const send = (query: string) =>
      app.request(
        "/graphql",
        { method: "POST", headers: GQL_HEADERS, body: JSON.stringify({ query }) },
        BINDINGS,
      );
    await send("{ variant_check }");

    const res = await send("{ __typename }");

    expect(res.headers.get("X-Cache")).toBe("MISS");
    expect(await res.json()).toEqual({ data: { __typename: "Query" } });
  });

  it("keys the cache on the path, not the caller query string", async () => {
    const cache = makeStore();
    vi.stubGlobal("caches", { default: cache });
    const app = makeYogaApp();
    const send = (search: string) =>
      app.request(`/graphql${search}`, { method: "POST", headers: GQL_HEADERS, body }, BINDINGS);
    expect((await send("?cb=1")).headers.get("X-Cache")).toBe("MISS");
    expect((await send("?cb=2")).headers.get("X-Cache")).toBe("HIT");
    expect(cache.store.size).toBe(1);
  });

  it("answers a repeated GET query from the cache", async () => {
    vi.stubGlobal("caches", { default: makeStore() });
    const app = makeYogaApp();
    const send = () =>
      app.request(`/graphql?query=${encodeURIComponent("{ variant_check }")}`, {}, BINDINGS);
    expect((await send()).headers.get("X-Cache")).toBe("MISS");
    const hit = await send();
    expect(hit.headers.get("X-Cache")).toBe("HIT");
    expect(await hit.json()).toEqual({ data: { variant_check: true } });
  });

  it("keeps the week-long storage lifetime out of the response a client receives", async () => {
    vi.stubGlobal("caches", { default: makeStore() });
    const app = makeYogaApp();
    const send = () =>
      app.request(`/graphql?query=${encodeURIComponent("{ variant_check }")}`, {}, BINDINGS);
    await send();
    const hit = await send();
    expect(hit.headers.get("X-Cache")).toBe("HIT");
    expect(hit.headers.get("Cache-Control")).toBeNull();
  });
});
