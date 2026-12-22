import { describe, expect, it, vi } from "vitest";
import { cachedFindMany, createReferenceCache, referenceCacheFor } from "../referenceCache";

const rows = () => [{ slug: "small", breeds: [{ id: 1 }] }];

describe("cachedFindMany", () => {
  it("reads a reference table once for concurrent and later requests of the same shape", async () => {
    const cache = createReferenceCache();
    const query = vi.fn(async () => rows());
    const args = { include: { breeds: { select: { id: true } } } };

    await Promise.all([
      cachedFindMany(cache, "Size", args, query),
      cachedFindMany(cache, "Size", args, query),
    ]);
    await expect(cachedFindMany(cache, "Size", args, query)).resolves.toEqual(rows());

    expect(query).toHaveBeenCalledTimes(1);
  });

  it("reads again when the arguments differ", async () => {
    const cache = createReferenceCache();
    const query = vi.fn(async () => rows());

    await cachedFindMany(cache, "Size", { where: { slug: "small" } }, query);
    await cachedFindMany(cache, "Size", { where: { slug: "large" } }, query);

    expect(query).toHaveBeenCalledTimes(2);
  });

  it("reads Breed from the database every time", async () => {
    const cache = createReferenceCache();
    const query = vi.fn(async () => rows());

    await cachedFindMany(cache, "Breed", {}, query);
    await cachedFindMany(cache, "Breed", {}, query);

    expect(query).toHaveBeenCalledTimes(2);
  });

  it("tries the database again after a failed read", async () => {
    const cache = createReferenceCache();
    const overloaded = new Error("D1_ERROR: D1 DB is overloaded.");
    const query = vi.fn().mockRejectedValueOnce(overloaded).mockResolvedValueOnce(rows());

    await expect(cachedFindMany(cache, "Size", {}, query)).rejects.toBe(overloaded);
    await expect(cachedFindMany(cache, "Size", {}, query)).resolves.toEqual(rows());
  });

  it("keeps a request's changes to its rows out of the next request's answer", async () => {
    const cache = createReferenceCache();
    const query = async () => rows();

    const first = await cachedFindMany(cache, "Size", {}, query);
    (first[0] as { breeds: Array<{ id: number }> }).breeds.push({ id: 2 });

    await expect(cachedFindMany(cache, "Size", {}, query)).resolves.toEqual(rows());
  });
});

describe("referenceCacheFor", () => {
  it("keeps the rows while the data version stays and starts empty when it changes", () => {
    const first = referenceCacheFor("a");
    expect(referenceCacheFor("a")).toBe(first);
    expect(referenceCacheFor("b")).not.toBe(first);
  });
});
