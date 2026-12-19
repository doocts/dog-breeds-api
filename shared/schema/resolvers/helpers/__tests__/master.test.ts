import { beforeEach, describe, expect, it, vi } from "vitest";
import { getMaster, getRelatedMaster, listMasters } from "../master";
import { asMock } from "./asMock";

const mockPrisma = {
  breed: { findMany: vi.fn() },
  americanKennelClub: {
    findMany: vi.fn(),
    findFirst: vi.fn(),
  },
  body: { findMany: vi.fn(), findUnique: vi.fn(), findFirst: vi.fn() },
} as unknown as Parameters<typeof listMasters>[0];

beforeEach(() => vi.clearAllMocks());

describe("listMasters", () => {
  it("returns masters with Japanese locale", async () => {
    asMock(mockPrisma.americanKennelClub.findMany).mockResolvedValue([
      {
        id: 1,
        nameEn: "Herding Group",
        nameJa: "ハーディング",
        slug: "herding-group",
      },
    ]);
    asMock(mockPrisma.breed.findMany).mockResolvedValue([]);
    const result = await listMasters(mockPrisma, "americanKennelClubs", "ja");
    expect(result[0]?.locale).toBe("ja");
  });
});

describe("listMasters prefetch", () => {
  it("gives each listed master the ids of its breeds", async () => {
    asMock(mockPrisma.body.findMany).mockResolvedValue([
      { id: 1, nameEn: "Square", nameJa: "スクエア", slug: "square" },
    ]);
    asMock(mockPrisma.breed.findMany)
      .mockResolvedValueOnce([{ id: 7, bodySlug: "square" }])
      .mockResolvedValueOnce([{ id: 7, slug: "akita" }]);
    const [row] = await listMasters(mockPrisma, "bodies", "en");
    expect(row?.breedIds).toEqual([7]);
  });
});

describe("getRelatedMaster", () => {
  it("returns the master whose slug the breed's foreign key holds, with the locale", async () => {
    asMock(mockPrisma.americanKennelClub.findMany).mockImplementation(
      async ({ where }: { where: { slug: { in: string[] } } }) =>
        [
          { id: 1, slug: "sporting-group" },
          { id: 2, slug: "hound-group" },
        ].filter((row) => where.slug.in.includes(row.slug)),
    );
    const result = await getRelatedMaster(
      { prisma: mockPrisma },
      "americanKennelClub",
      "sporting-group",
      "ja",
    );
    expect(result).toEqual({ id: 1, slug: "sporting-group", locale: "ja" });
  });
});

describe("database errors", () => {
  it("getMaster propagates id and slug lookup errors", async () => {
    asMock(mockPrisma.body.findUnique).mockRejectedValue(new Error("DB error"));
    asMock(mockPrisma.body.findFirst).mockRejectedValue(new Error("DB error"));
    await expect(getMaster(mockPrisma, "bodies", { id: "1" })).rejects.toThrow("DB error");
    await expect(getMaster(mockPrisma, "bodies", { slug: "compact" })).rejects.toThrow("DB error");
  });

  it("listMasters propagates a breed prefetch error", async () => {
    asMock(mockPrisma.body.findMany).mockResolvedValue([
      { id: 1, slug: "square", nameEn: "Square", nameJa: "四角" },
    ]);
    asMock(mockPrisma.breed.findMany).mockRejectedValue(new Error("DB error"));
    await expect(listMasters(mockPrisma, "bodies")).rejects.toThrow("DB error");
  });
});
