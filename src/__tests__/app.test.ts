import { serve } from "@hono/node-server";
import type { PrismaClient } from "@prisma/client";
import { afterEach, describe, expect, it } from "vitest";
import { GRAPHQL_MAX_BODY_BYTES } from "../../shared/http/graphqlServer";
import { createApp } from "../app";

const app = createApp({} as PrismaClient);

const post = (body: string, headers: Record<string, string> = {}) =>
  app.request("/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body,
  });

/** A syntactically valid request body of exactly `bytes` bytes. */
const bodyOfSize = (bytes: number): string => {
  const shell = JSON.stringify({
    query: "{ __typename }",
    variables: { pad: "" },
  });
  return shell.replace('"pad":""', `"pad":"${"x".repeat(bytes - shell.length)}"`);
};

describe("Node GraphQL app", () => {
  it("answers the health check without touching the database", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("answers an unknown path with a JSON 404 like the other HTTP errors", async () => {
    const res = await app.request("/graphq1");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Not Found" });
  });

  it("answers CORS preflight requests", async () => {
    const res = await app.request("/graphql", {
      method: "OPTIONS",
      headers: {
        Origin: "https://example.com",
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
    });
    expect(res.status).toBe(204);
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect(res.headers.get("Access-Control-Allow-Methods")).toContain("POST");
  });

  it("rejects a body over the limit with 413 before running it", async () => {
    // Request does not add Content-Length by itself, as a real HTTP client would.
    const bytes = GRAPHQL_MAX_BODY_BYTES + 1;
    const res = await post(bodyOfSize(bytes), { "Content-Length": String(bytes) });
    expect(res.status).toBe(413);
  });

  it("rejects an oversized chunked body without Content-Length", async () => {
    const big = new TextEncoder().encode(bodyOfSize(GRAPHQL_MAX_BODY_BYTES * 2));
    const res = await app.request("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: new ReadableStream({
        start(controller) {
          controller.enqueue(big);
          controller.close();
        },
      }),
      duplex: "half",
    } as RequestInit);
    expect(res.status).toBe(413);
  });

  it("accepts a body at the limit", async () => {
    const res = await post(bodyOfSize(GRAPHQL_MAX_BODY_BYTES));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ data: { __typename: "Query" } });
  });

  it("rejects documents over the operation limits with a readable error", async () => {
    const aliases = Array.from({ length: 200 }, (_, i) => `a${i}: __typename`).join(" ");
    const res = await post(JSON.stringify({ query: `{ ${aliases} }` }));
    const json = (await res.json()) as {
      errors: { message: string; extensions?: { code?: string } }[];
    };
    expect(json.errors[0]?.message).toMatch(/aliases/);
    expect(json.errors[0]?.extensions?.code).toBe("OPERATION_TOO_LARGE");
  });

  it("rejects a query deeper than the depth limit without a 5xx", async () => {
    // The innermost `edges` sits at depth 8 (top-level fields are depth 0).
    const res = await post(
      JSON.stringify({
        query:
          "{ breeds { diseases { edges { node { breeds { edges { node { diseases { edges { cursor } } } } } } } } } }",
      }),
    );
    expect(res.status).toBeLessThan(500);
    const json = (await res.json()) as { errors: { message: string }[] };
    expect(json.errors[0]?.message).toMatch(/exceeds maximum operation depth/);
  });
});

describe("database failures", () => {
  it("answer with a masked error that is not cached", async () => {
    const failing = createApp({
      breed: { findMany: () => Promise.reject(new Error("D1 down")) },
    } as unknown as PrismaClient);
    const send = () =>
      failing.request("/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "{ breeds { id } }" }),
      });
    const first = await send();
    const json = (await first.json()) as {
      data: unknown;
      errors: { message: string }[];
    };
    expect(json.data).toBeNull();
    expect(json.errors[0]?.message).toBe("Unexpected error.");
    expect((await send()).headers.get("X-Cache")).not.toBe("HIT");
  });
});

describe("over HTTP", () => {
  // @hono/node-server swaps in its own Response, which app.request() never shows.
  let server: ReturnType<typeof serve> | undefined;
  afterEach(() => {
    server?.close();
    server = undefined;
  });
  const listen = () =>
    new Promise<string>((resolve) => {
      server = serve({ fetch: createApp({} as PrismaClient).fetch, port: 0 }, (info) =>
        resolve(`http://127.0.0.1:${info.port}/graphql`),
      );
    });

  it("keeps the CORS header on both cache misses and hits", async () => {
    const url = await listen();
    const send = () =>
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Origin: "https://example.com" },
        body: JSON.stringify({ query: "{ __typename }" }),
      });

    const miss = await send();
    expect(miss.headers.get("X-Cache")).toBe("MISS");
    expect(miss.headers.get("Access-Control-Allow-Origin")).toBe("*");

    const hit = await send();
    expect(hit.headers.get("X-Cache")).toBe("HIT");
    expect(hit.headers.get("Access-Control-Allow-Origin")).toBe("*");
  });
});
