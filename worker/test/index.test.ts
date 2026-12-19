import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";
import { GRAPHQL_MAX_BODY_BYTES } from "../../shared/http/graphqlServer";

const post = (body: string) =>
  SELF.fetch("http://localhost/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

// src/__tests__/app.test.ts covers the shared app's other limits; these show that the
// libraries the Worker passes to it work together in workerd.
describe("Worker GraphQL app", () => {
  it("rejects a body over the limit with 413 before running it", async () => {
    const variables = { pad: "x".repeat(GRAPHQL_MAX_BODY_BYTES) };
    const res = await post(JSON.stringify({ query: "{ __typename }", variables }));
    expect(res.status).toBe(413);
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
