import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadBreedsDiscoveryIndex } from "../discovery";
import { asMock } from "./asMock";

const masterDelegate = () => ({ findMany: vi.fn() });

const mockPrisma = {
  breed: { findMany: vi.fn() },
  body: masterDelegate(),
  breedType: masterDelegate(),
  coat: masterDelegate(),
  color: masterDelegate(),
  country: masterDelegate(),
  ear: masterDelegate(),
  eye: masterDelegate(),
  head: masterDelegate(),
  leg: masterDelegate(),
  pattern: masterDelegate(),
  role: masterDelegate(),
  size: masterDelegate(),
  status: masterDelegate(),
  tail: masterDelegate(),
  americanKennelClub: masterDelegate(),
  australianNationalKennelCouncil: masterDelegate(),
  canadianKennelClub: masterDelegate(),
  federationCynologiqueInternationale: masterDelegate(),
  japanKennelClub: masterDelegate(),
  newZealandKennelClub: masterDelegate(),
  theKennelClub: masterDelegate(),
  unitedKennelClub: masterDelegate(),
} as unknown as Parameters<typeof loadBreedsDiscoveryIndex>[0];

beforeEach(() => {
  vi.clearAllMocks();
  (mockPrisma.breed.findMany as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([]);
  for (const key of [
    "body",
    "breedType",
    "coat",
    "color",
    "country",
    "ear",
    "eye",
    "head",
    "leg",
    "pattern",
    "role",
    "size",
    "status",
    "tail",
    "americanKennelClub",
    "australianNationalKennelCouncil",
    "canadianKennelClub",
    "federationCynologiqueInternationale",
    "japanKennelClub",
    "newZealandKennelClub",
    "theKennelClub",
    "unitedKennelClub",
  ]) {
    asMock(
      (mockPrisma as unknown as Record<string, { findMany: unknown }>)[key]?.findMany,
    ).mockResolvedValue([]);
  }
});

describe("loadBreedsDiscoveryIndex", () => {
  /** breed.findMany answers the foreign key query with `rows` and the breed list with []. */
  const breedForeignKeysAre = (rows: Array<Record<string, unknown>>) =>
    asMock(mockPrisma.breed.findMany).mockImplementation(async (args: { orderBy?: unknown }) =>
      args.orderBy ? [] : rows,
    );

  it("gives a kennel club row the ids of the breeds whose foreign key holds its slug", async () => {
    asMock(mockPrisma.americanKennelClub.findMany).mockResolvedValueOnce([
      { id: 1, nameEn: "Sporting Group", nameJa: "Sporting Group", slug: "sporting-group" },
    ]);
    breedForeignKeysAre([
      { id: 42, americanKennelClubSlug: "sporting-group" },
      { id: 43, americanKennelClubSlug: "hound-group" },
    ]);
    const result = await loadBreedsDiscoveryIndex(mockPrisma, "en");
    expect(result.kennelClubs.americanKennelClubs[0]?.breedIds).toEqual([42]);
  });

  it("gives a foreign key attribute row the ids of its breeds and an empty list when it has none", async () => {
    asMock(mockPrisma.size.findMany).mockResolvedValueOnce([
      { id: 1, nameEn: "Small", nameJa: "小型", slug: "small" },
      { id: 2, nameEn: "Giant", nameJa: "超大型", slug: "giant" },
    ]);
    breedForeignKeysAre([
      { id: 5, sizeSlug: "small" },
      { id: 6, sizeSlug: "small" },
    ]);
    const result = await loadBreedsDiscoveryIndex(mockPrisma, "en");
    expect(result.attributes.sizes.map((row) => row.breedIds)).toEqual([[5, 6], []]);
  });

  it("gives a many-to-many attribute row the ids from its join", async () => {
    asMock(mockPrisma.color.findMany).mockResolvedValueOnce([
      { id: 1, nameEn: "Black", nameJa: "黒", slug: "black", breeds: [{ id: 7 }, { id: 9 }] },
    ]);
    const result = await loadBreedsDiscoveryIndex(mockPrisma, "ja");
    expect(result.attributes.colors[0]).toMatchObject({ breedIds: [7, 9], locale: "ja" });
  });
});
