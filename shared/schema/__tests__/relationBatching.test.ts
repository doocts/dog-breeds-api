import { describe, expect, it } from "vitest";
import { MASTERS } from "../../types/masters";
import { executeQuery } from "./executeQuery";

type Row = Record<string, unknown>;
type Where = Record<string, unknown>;
type Args = { where?: Where; include?: Record<string, unknown>; select?: Record<string, unknown> };

const SIZES = ["small", "medium", "large"];
const COLORS = ["black", "white"];

/** `count` breeds spread over the sizes and colors above. */
const breedsOf = (count: number): Row[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    slug: `breed-${i + 1}`,
    nameEn: `Breed ${i + 1}`,
    nameJa: `犬${i + 1}`,
    sizeSlug: SIZES[i % SIZES.length],
    colorSlugs: [COLORS[i % COLORS.length]],
  }));

const masterRows = (slugs: string[]): Row[] =>
  slugs.map((slug, i) => ({ id: i + 1, slug, nameEn: slug, nameJa: slug }));

/** Equality, `in` and `not: null` on columns, the filters the resolvers use. */
const matches = (row: Row, where: Where = {}) =>
  Object.entries(where).every(([column, condition]) => {
    if (condition && typeof condition === "object") {
      if ("in" in condition) return (condition.in as unknown[]).includes(row[column]);
      if ("not" in condition) return row[column] != null;
      return true;
    }
    return row[column] === condition;
  });

/**
 * An in-memory database with Breed, Size and Color (joined to Breed) that counts every
 * query. A relation is attached only when the query includes or selects it, as Prisma does.
 */
const database = (breedCount: number) => {
  const breeds = breedsOf(breedCount);
  const sizes = masterRows(SIZES);
  const colors = masterRows(COLORS);
  let queries = 0;
  const asked = (args: Args, relation: string) =>
    Boolean(args.include?.[relation] ?? args.select?.[relation]);
  const breedWithRelations = (breed: Row, args: Args): Row => ({
    ...breed,
    ...(asked(args, "size") && {
      size: sizes.find((size) => size.slug === breed.sizeSlug) ?? null,
    }),
    ...(asked(args, "colors") && {
      colors: colors.filter((color) =>
        (breed.colorSlugs as string[]).includes(color.slug as string),
      ),
    }),
  });
  const colorWithBreeds = (color: Row, args: Args): Row =>
    asked(args, "breeds")
      ? {
          ...color,
          breeds: breeds
            .filter((breed) => (breed.colorSlugs as string[]).includes(color.slug as string))
            .map((breed) => breedWithRelations(breed, (args.include?.breeds ?? {}) as Args)),
        }
      : color;
  const table = (rows: Row[], attach: (row: Row, args: Args) => Row = (row) => row) => ({
    findMany: async (args: Args = {}) => {
      queries += 1;
      return rows.filter((row) => matches(row, args.where)).map((row) => attach(row, args));
    },
    findUnique: async (args: Args) => {
      queries += 1;
      const row = rows.find((candidate) => matches(candidate, args.where));
      return row ? attach(row, args) : null;
    },
    findFirst: async (args: Args) => {
      queries += 1;
      const row = rows.find((candidate) => matches(candidate, args.where));
      return row ? attach(row, args) : null;
    },
  });
  const prisma = {
    ...Object.fromEntries(MASTERS.map(({ singular }) => [singular, table([])])),
    breedMedia: table([]),
    breedAlias: table([]),
    size: table(sizes),
    color: table(colors, colorWithBreeds),
    breed: table(breeds, breedWithRelations),
  };
  return { prisma, queries: () => queries };
};

/** Runs `source` on databases of 6 and 60 breeds; returns the data and query counts. */
const runOnSmallAndLarge = async (source: string) => {
  const small = database(6);
  const large = database(60);
  const smallData = await executeQuery(small.prisma, source);
  const largeData = await executeQuery(large.prisma, source);
  return { smallData, largeData, smallQueries: small.queries(), largeQueries: large.queries() };
};

type Connection = { totalCount: number };

describe("nested breed lists in one request", () => {
  it("loads the breeds of each breed's size without one query per breed", async () => {
    const source = "{ breeds { slug size { slug breeds { totalCount } } } }";
    const { largeData, smallQueries, largeQueries } = await runOnSmallAndLarge(source);
    const breeds = largeData.breeds as Array<{ size: { slug: string; breeds: Connection } }>;
    expect(breeds).toHaveLength(60);
    for (const breed of breeds) expect(breed.size.breeds.totalCount).toBe(20);
    expect(largeQueries).toBe(smallQueries);
  });

  it("loads the breeds of each breed's colors without one query per breed", async () => {
    const source = "{ breeds { slug colors { edges { node { breeds { totalCount } } } } } }";
    const { largeData, smallQueries, largeQueries } = await runOnSmallAndLarge(source);
    const breeds = largeData.breeds as Array<{
      colors: { edges: Array<{ node: { breeds: Connection } }> };
    }>;
    for (const breed of breeds) expect(breed.colors.edges[0]?.node.breeds.totalCount).toBe(30);
    expect(largeQueries).toBe(smallQueries);
  });

  it("loads the colors and ids of every breed listed under a size with a few queries", async () => {
    const source =
      "{ breeds { size { breeds { edges { node { colors { totalCount } } } } breedIds } } }";
    const { largeData, smallQueries, largeQueries } = await runOnSmallAndLarge(source);
    const breeds = largeData.breeds as Array<{
      size: { breeds: { edges: Array<{ node: { colors: Connection } }> }; breedIds: number[] };
    }>;
    expect(breeds[0]?.size.breedIds).toHaveLength(20);
    for (const { node } of breeds[0]?.size.breeds.edges ?? [])
      expect(node.colors.totalCount).toBe(1);
    expect(largeQueries).toBe(smallQueries);
  });
});

describe("breeds of a size loaded in one batch", () => {
  it("gives each size only its own breeds when the sizes hold different numbers", async () => {
    // Seven breeds over three sizes: small holds three, medium and large two each.
    const { prisma } = database(7);
    const data = await executeQuery(
      prisma,
      "{ breeds { size { slug breeds { edges { node { slug } } } } } }",
    );
    const breeds = data.breeds as Array<{
      size: { slug: string; breeds: { edges: Array<{ node: { slug: string } }> } };
    }>;
    const breedsBySize = Object.fromEntries(
      breeds.map(({ size }) => [size.slug, size.breeds.edges.map(({ node }) => node.slug)]),
    );
    expect(breedsBySize).toEqual({
      small: ["breed-1", "breed-4", "breed-7"],
      medium: ["breed-2", "breed-5"],
      large: ["breed-3", "breed-6"],
    });
  });
});
