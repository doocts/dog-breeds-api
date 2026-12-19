import { describe, expect, it } from "vitest";
import { executeQuery } from "./executeQuery";

type Row = { id: number; slug: string; nameEn: string; nameJa: string };

/** Has an id of eleven digits, one more than a lookup accepts. */
const BEYOND_ID_LIMIT: Row = { id: 99999999999, slug: "beyond-id-limit", nameEn: "", nameJa: "" };

/** In-memory table whose lookups match exactly, like the database does. */
const table = (seeded: Row[]) => {
  const rows = [...seeded, BEYOND_ID_LIMIT];
  const find = ({ where }: { where: { id?: unknown; slug?: unknown } }) =>
    Promise.resolve(
      rows.find((r) => ("id" in where ? r.id === where.id : r.slug === where.slug)) ?? null,
    );
  return { findUnique: find, findFirst: find };
};

const prisma = {
  breed: table([
    { id: 1, slug: "akita", nameEn: "Akita", nameJa: "秋田犬" },
    { id: 2, slug: "beagle", nameEn: "Beagle", nameJa: "ビーグル" },
  ]),
  disease: table([
    { id: 1, slug: "hip-dysplasia", nameEn: "Hip", nameJa: "股関節" },
    { id: 2, slug: "patellar-luxation", nameEn: "Patella", nameJa: "膝蓋骨" },
  ]),
  size: table([
    { id: 1, slug: "small", nameEn: "Small", nameJa: "小型" },
    { id: 2, slug: "medium", nameEn: "Medium", nameJa: "中型" },
  ]),
};

const run = async (field: string, args: string, selection = "id"): Promise<unknown> => {
  const data = await executeQuery(prisma, `{ ${field}(${args}) { ${selection} } }`);
  return data[field];
};

const NOT_A_SLUG = ['"1-x"', '" 1"', '"1</script >x"', '"1"'];
const NOT_AN_ID = ['"01"', '"1.9"', '"1-x"', '" 1"', '"0x1"', '"99999999999"'];

describe.each([
  ["breed", "beagle"],
  ["disease", "patellar-luxation"],
  ["size", "medium"],
])("Query.%s lookup", (field, secondSlug) => {
  it.each(NOT_A_SLUG)("slug: %s never resolves a row by id", async (slug) => {
    expect(await run(field, `slug: ${slug}`)).toBeNull();
  });

  it.each(NOT_AN_ID)("id: %s is not a decimal id", async (id) => {
    expect(await run(field, `id: ${id}`)).toBeNull();
  });

  it("resolves a decimal id", async () => {
    expect(await run(field, 'id: "1"')).toEqual({ id: "1" });
  });

  it("resolves an exact slug", async () => {
    expect(await run(field, `slug: "${secondSlug}"`)).toEqual({ id: "2" });
  });
});

describe("Query.breed lookup", () => {
  it("does not treat a slug passed as id as a slug", async () => {
    expect(await run("breed", 'id: "beagle"')).toBeNull();
  });

  it("prefers id when both are given", async () => {
    expect(await run("breed", 'id: "1", slug: "beagle"')).toEqual({ id: "1" });
  });
});

describe("localized names", () => {
  it.each([
    ["breed", "ja", "秋田犬"],
    ["breed", "en", "Akita"],
    ["disease", "ja", "股関節"],
    ["size", "ja", "小型"],
  ])("Query.%s with locale %s returns the name %s", async (field, locale, name) => {
    expect(await run(field, `id: "1", locale: "${locale}"`, "name")).toEqual({
      name,
    });
  });
});
