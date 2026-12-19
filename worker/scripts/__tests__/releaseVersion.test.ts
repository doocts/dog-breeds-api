import { describe, expect, it } from "vitest";
import {
  computeCacheVersion,
  D1VersionLookupError,
  listCodeInputs,
  readDataVersion,
} from "../releaseVersion";

const failWith = (fields: { stdout?: string; stderr?: string; message?: string }) => () => {
  throw Object.assign(new Error(fields.message ?? "Command failed"), fields);
};

describe("computeCacheVersion", () => {
  const inputs = { init: "CREATE", seed: "INSERT", code: "type Query" };

  it("changes when any input changes and is stable otherwise", () => {
    const base = computeCacheVersion(inputs);
    expect(computeCacheVersion({ ...inputs })).toBe(base);
    expect(computeCacheVersion({ ...inputs, init: "CREATE 2" })).not.toBe(base);
    expect(computeCacheVersion({ ...inputs, seed: "INSERT 2" })).not.toBe(base);
    expect(computeCacheVersion({ ...inputs, code: "type Q" })).not.toBe(base);
  });
});

describe("listCodeInputs", () => {
  it("covers every source file that shapes a response, not only the schema", () => {
    const files = listCodeInputs();
    for (const file of [
      "shared/schema/typeDefs.ts",
      "shared/schema/resolvers/index.ts",
      "shared/schema/resolvers/helpers/breed.ts",
      "shared/http/graphqlServer.ts",
      "worker/src/index.ts",
      "worker/src/middleware/responseCache.ts",
    ])
      expect(files).toContain(file);
  });

  it("skips tests and is sorted, so the version is stable across machines", () => {
    const files = listCodeInputs();
    expect(files.some((f) => f.includes("__tests__"))).toBe(false);
    expect([...files].sort()).toEqual(files);
  });
});

describe("readDataVersion", () => {
  it("returns the stored version", () => {
    const out = JSON.stringify([{ results: [{ value: "abc123" }] }]);
    expect(readDataVersion(() => out)).toBe("abc123");
  });

  it("returns null when the _meta row is missing (first run)", () => {
    expect(readDataVersion(() => JSON.stringify([{ results: [] }]))).toBeNull();
  });

  it("returns null when the _meta table does not exist yet (first run)", () => {
    expect(
      readDataVersion(failWith({ stderr: "✘ [ERROR] no such table: _meta: SQLITE_ERROR" })),
    ).toBeNull();
    expect(
      readDataVersion(
        failWith({
          stdout: JSON.stringify({
            error: { text: "D1_ERROR: no such table: _meta: SQLITE_ERROR" },
          }),
        }),
      ),
    ).toBeNull();
  });

  it.each([
    ["an authentication failure", { stderr: "Authentication error [code: 10000]" }],
    ["a network failure", { stderr: "fetch failed: getaddrinfo ENOTFOUND" }],
    ["a missing wrangler binary", { message: "npx: command not found" }],
  ])("aborts on %s instead of treating it as a first run", (_label, fields) => {
    expect(() => readDataVersion(failWith(fields))).toThrow(D1VersionLookupError);
  });

  it("aborts on output it cannot parse", () => {
    expect(() => readDataVersion(() => "not json")).toThrow(D1VersionLookupError);
  });
});
