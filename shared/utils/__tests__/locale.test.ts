import { describe, expect, it } from "vitest";
import { toConnection, toLocale } from "../locale";

describe("toLocale", () => {
  it("returns en for unknown locale", () => {
    expect(toLocale("zh")).toBe("en");
  });
});

describe("toConnection", () => {
  it("wraps nodes in edges with cursor and totalCount", () => {
    const nodes = [
      { id: 1, name: "A" },
      { id: 2, name: "B" },
    ];
    const result = toConnection(nodes);
    expect(result.totalCount).toBe(2);
    expect(result.edges).toHaveLength(2);
    expect(result.edges[0]?.cursor).toBe("1");
    expect(result.edges[0]?.node).toEqual(nodes[0]);
  });
});
