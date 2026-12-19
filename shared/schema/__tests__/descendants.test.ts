import { describe, expect, it } from "vitest";
import { executeQuery } from "./executeQuery";

// Asia > East Asia > Japan and China > Tibet; one breed is filed under East Asia itself.
const countries = [
  { id: 1, slug: "asia", parentId: null, nameEn: "", nameJa: "" },
  { id: 2, slug: "east-asia", parentId: 1, nameEn: "", nameJa: "" },
  { id: 3, slug: "japan", parentId: 2, nameEn: "", nameJa: "" },
  { id: 4, slug: "china", parentId: 2, nameEn: "", nameJa: "" },
  { id: 5, slug: "tibet", parentId: 4, nameEn: "", nameJa: "" },
];
const breeds = [
  { id: 10, countrySlug: "japan" },
  { id: 11, countrySlug: "china" },
  { id: 12, countrySlug: "tibet" },
  { id: 13, countrySlug: "east-asia" },
];
const find = ({ where }: { where: { slug?: unknown } }) =>
  Promise.resolve(countries.find((c) => c.slug === where.slug) ?? null);
const prisma = {
  country: { findUnique: find, findFirst: find, findMany: () => Promise.resolve(countries) },
  breed: {
    findMany: ({ where }: { where?: { countrySlug?: { in?: string[] } } } = {}) =>
      Promise.resolve(
        where?.countrySlug?.in
          ? breeds.filter((b) => where.countrySlug?.in?.includes(b.countrySlug))
          : breeds,
      ),
  },
};

const breedIds = async (slug: string, args = "") =>
  (
    (await executeQuery(prisma, `{ country(slug: "${slug}") { breedIds${args} } }`)).country as {
      breedIds: number[];
    }
  ).breedIds;

describe("Country breedIds", () => {
  it("with includeDescendants, gathers the breeds of every region and country under the row", async () => {
    expect(await breedIds("asia", "(includeDescendants: true)")).toEqual([10, 11, 12, 13]);
    expect(await breedIds("china", "(includeDescendants: true)")).toEqual([11, 12]);
  });

  it("without it, keeps to the breeds filed under the row itself", async () => {
    expect(await breedIds("asia")).toEqual([]);
    expect(await breedIds("china")).toEqual([11]);
  });
});
