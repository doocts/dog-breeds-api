import { beforeEach, describe, expect, it, vi } from "vitest";
import type { LocalizedRow } from "../../../../types/domain";
import {
  type RequestContext,
  resolveBreedIdsByForeignKey,
  resolveBreedsByForeignKey,
  resolveBreedsField,
  resolveManyToManyFromBreed,
  resolveManyToManyToBreed,
  resolveManyToManyToBreedIds,
} from "../relations";

const mockBreed = { findMany: vi.fn() };
const mockColor = { findMany: vi.fn() };
const mockDisease = { findMany: vi.fn() };
const mockPrisma = {
  breed: mockBreed,
  color: mockColor,
  disease: mockDisease,
} as unknown as RequestContext["prisma"];

/** A fresh request: loaders cache per context. */
const request = (): RequestContext => ({ prisma: mockPrisma });

beforeEach(() => vi.clearAllMocks());

describe("resolveBreedsByForeignKey", () => {
  it("propagates the DB error", async () => {
    mockBreed.findMany.mockRejectedValue(new Error("DB error"));
    await expect(resolveBreedsByForeignKey(request(), "bodySlug", "compact")).rejects.toThrow(
      "DB error",
    );
  });
});

describe("resolveBreedIdsByForeignKey", () => {
  it("gives each value loaded in one batch only its own breeds", async () => {
    mockBreed.findMany.mockResolvedValue([
      { id: 1, sizeSlug: "toy" },
      { id: 2, sizeSlug: "large" },
      { id: 3, sizeSlug: "toy" },
    ]);
    const context = request();
    const [toy, large, giant] = await Promise.all([
      resolveBreedIdsByForeignKey(context, "sizeSlug", "toy"),
      resolveBreedIdsByForeignKey(context, "sizeSlug", "large"),
      resolveBreedIdsByForeignKey(context, "sizeSlug", "giant"),
    ]);
    expect({ toy, large, giant }).toEqual({ toy: [1, 3], large: [2], giant: [] });
  });
});

describe("resolveBreedsField", () => {
  it("returns connection from pre-fetched breeds without calling fallback", () => {
    const row: LocalizedRow = {
      id: 1,
      _prefetchedBreeds: [{ id: 2, nameEn: "Poodle", nameJa: "プードル" }],
    };
    const fallback = vi.fn();
    const result = resolveBreedsField(row, "en", fallback);
    expect(result).toEqual({
      edges: [{ node: { id: 2, nameEn: "Poodle", nameJa: "プードル", locale: "en" }, cursor: "2" }],
      totalCount: 1,
    });
    expect(fallback).not.toHaveBeenCalled();
  });
});

describe("resolveManyToManyToBreed", () => {
  it("returns the breeds of the row with the slug asked for", async () => {
    mockColor.findMany.mockResolvedValue([
      { slug: "white", breeds: [{ id: 2, nameEn: "Samoyed", nameJa: "サモエド" }] },
      { slug: "black", breeds: [{ id: 1, nameEn: "Poodle", nameJa: "プードル" }] },
    ]);
    const result = await resolveManyToManyToBreed(request(), "color", "black", "en");
    expect(result.edges.map((edge) => edge.node.nameEn)).toEqual(["Poodle"]);
  });
});

describe("diseases, joined to Breed like the many-to-many masters", () => {
  it("reads a breed's diseases from its diseases field", async () => {
    mockBreed.findMany.mockResolvedValue([
      { slug: "akita", diseases: [{ id: 1, nameEn: "Hip Dysplasia", nameJa: "股関節形成不全" }] },
    ]);
    const result = await resolveManyToManyFromBreed(request(), "disease", "akita", "en");
    expect(result.edges[0]?.node).toMatchObject({ nameEn: "Hip Dysplasia", locale: "en" });
  });

  it("reads a disease's breeds from the Disease table", async () => {
    mockDisease.findMany.mockResolvedValue([
      { slug: "hip-dysplasia", breeds: [{ id: 1 }, { id: 2 }] },
    ]);
    const result = await resolveManyToManyToBreedIds(request(), "disease", "hip-dysplasia");
    expect(result).toEqual([1, 2]);
  });
});
