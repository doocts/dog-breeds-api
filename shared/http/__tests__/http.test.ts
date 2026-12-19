import { describe, expect, it } from "vitest";
import {
  isCacheableQuery,
  isCacheableResponseBody,
  isCanonicalJsonRequest,
  isMutation,
  readCacheKey,
} from "../cacheGuard";
import { GRAPHQL_MAX_BODY_BYTES } from "../graphqlServer";

describe("isMutation", () => {
  it("detects mutations and tolerates invalid JSON", () => {
    expect(isMutation(JSON.stringify({ query: "  mutation { x }" }))).toBe(true);
    expect(isMutation(JSON.stringify({ query: "\nMUTATION { foo }" }))).toBe(true);
    expect(isMutation(JSON.stringify({ query: "query { breeds { id } }" }))).toBe(false);
    expect(isMutation("{")).toBe(false);
    expect(isMutation("{}")).toBe(false);
  });
});

describe("isCacheableQuery", () => {
  const query = JSON.stringify({ query: "{ breeds { id } }" });

  it("accepts ordinary queries", () => {
    expect(isCacheableQuery(query)).toBe(true);
  });

  it("rejects mutations and bodies over the size limit", () => {
    expect(isCacheableQuery(JSON.stringify({ query: "mutation { x }" }))).toBe(false);
    expect(isCacheableQuery("x".repeat(GRAPHQL_MAX_BODY_BYTES + 1))).toBe(false);
    expect(isCacheableQuery("x".repeat(GRAPHQL_MAX_BODY_BYTES))).toBe(true);
  });
});

describe("isCanonicalJsonRequest", () => {
  it("accepts JSON requests that accept a JSON response", () => {
    expect(isCanonicalJsonRequest("application/json", null)).toBe(true);
    expect(isCanonicalJsonRequest("application/json; charset=utf-8", "*/*")).toBe(true);
    expect(
      isCanonicalJsonRequest(
        "application/json",
        "application/graphql-response+json, application/json;q=0.9",
      ),
    ).toBe(true);
  });

  it("rejects other request or response media types", () => {
    expect(isCanonicalJsonRequest(null, null)).toBe(false);
    expect(isCanonicalJsonRequest("application/graphql", null)).toBe(false);
    expect(isCanonicalJsonRequest("application/x-www-form-urlencoded", null)).toBe(false);
    expect(isCanonicalJsonRequest("application/json", "text/event-stream")).toBe(false);
    expect(isCanonicalJsonRequest("application/json", "application/json, multipart/mixed")).toBe(
      false,
    );
  });
});

describe("isCacheableResponseBody", () => {
  it("accepts JSON results with data and no errors", () => {
    expect(isCacheableResponseBody("application/json", '{"data":{}}')).toBe(true);
    expect(
      isCacheableResponseBody("application/graphql-response+json; charset=utf-8", '{"data":null}'),
    ).toBe(true);
  });

  it("rejects errors, other media types and non-JSON bodies", () => {
    const json = "application/json";
    expect(isCacheableResponseBody(json, '{"data":{},"errors":[]}')).toBe(false);
    expect(isCacheableResponseBody(json, '{"errors":[]}')).toBe(false);
    expect(isCacheableResponseBody(json, "event: next")).toBe(false);
    expect(isCacheableResponseBody(json, '[{"data":{}}]')).toBe(false);
    expect(isCacheableResponseBody("text/event-stream", '{"data":{}}')).toBe(false);
  });
});

describe("readCacheKey", () => {
  const get = (search: string, headers: Record<string, string> = {}) =>
    readCacheKey(new Request(`http://localhost/graphql${search}`, { headers }));
  const query = encodeURIComponent("{ breeds { id } }");

  it("keys a GET query on its GraphQL parameters, ignoring any other parameter", async () => {
    const key = await get(`?query=${query}&cb=1`);
    expect(key).not.toBeNull();
    expect(await get(`?query=${query}&cb=2`)).toBe(key);
    expect(await get(`?query=${query}&variables=${encodeURIComponent('{"a":1}')}`)).not.toBe(key);
    expect(await get(`?query=${query}&operationName=Breeds`)).not.toBe(key);
  });

  it("does not cache a GET without a query, a GET mutation or a GET asking for a stream", async () => {
    expect(await get("")).toBeNull();
    expect(await get(`?query=${encodeURIComponent("mutation { x }")}`)).toBeNull();
    expect(await get(`?query=${query}`, { Accept: "text/event-stream" })).toBeNull();
  });

  const post = (accept: string | undefined) =>
    readCacheKey(
      new Request("http://localhost/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(accept ? { Accept: accept } : {}) },
        body: JSON.stringify({ query: "{ breeds { id } }" }),
      }),
    );

  // Yoga picks the response Content-Type from Accept, so two Accepts that make it pick
  // different types must never share an entry.
  it.each([
    ["application/graphql-response+json", "application/json"],
    [
      "application/json;charset=iso-8859-1, application/graphql-response+json",
      "application/json, application/graphql-response+json",
    ],
  ])("keys %s and %s apart", async (first, second) => {
    expect(await post(first)).not.toBe(await post(second));
  });

  it("keys Accept the way Yoga reads it: case, whitespace and a missing header do not split entries", async () => {
    expect(await post(" Application/JSON ")).toBe(await post("application/json"));
    expect(await post(undefined)).toBe(await post("*/*"));
  });
});
