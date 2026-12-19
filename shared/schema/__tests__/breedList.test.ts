import { beforeEach, describe, expect, it } from "vitest";
import { MASTERS } from "../../types/masters";
import { executeQuery } from "./executeQuery";

type Row = Record<string, unknown>;
type Condition = Record<string, { contains: string }>;
type FindArgs = {
  where?: { OR?: Condition[] };
  orderBy?: Record<string, "asc" | "desc">;
  select: Record<string, boolean>;
};

const akita: Row = {
  id: 1,
  slug: "akita",
  nameEn: "Akita",
  nameJa: "秋田犬",
  kana: "あきたいぬ",
  isHumanReviewed: true,
  updatedAt: "2026-10-02",
  descriptionEn: "A large spitz.",
  descriptionJa: "大型のスピッツ。",
  historyEn: "Bred in Odate.",
  historyJa: "大館で生まれた。",
  healthEn: "Prone to bloat.",
  healthJa: "胃捻転に注意。",
};
const beagle: Row = {
  id: 2,
  slug: "beagle",
  nameEn: "Beagle",
  nameJa: "ビーグル",
  kana: "びーぐる",
  descriptionEn: "A small hound.",
  descriptionJa: "小型のハウンド。",
};
// Sorts between the other two in kana but last by English name.
const shiba: Row = {
  id: 3,
  slug: "shiba",
  nameEn: "Shiba",
  nameJa: "柴犬",
  kana: "しばいぬ",
  descriptionEn: "A small dog from the mountains.",
  descriptionJa: "山地の小型犬。",
};

/** Every Breed column the queries of a test read. */
const columnsRead = new Set<string>();
beforeEach(() => columnsRead.clear());

const matches = (row: Row, conditions: Condition[]) =>
  conditions.some((condition) =>
    Object.entries(condition).every(([column, { contains }]) =>
      String(row[column]).includes(contains),
    ),
  );

/** Orders rows on one column by code point, as SQLite compares text. */
const byOrder = (orderBy: FindArgs["orderBy"]) => (left: Row, right: Row) => {
  const [column, direction] = Object.entries(orderBy ?? {})[0] ?? [];
  if (!column) return 0;
  const [a, b] = [String(left[column]), String(right[column])];
  const ascending = a < b ? -1 : a > b ? 1 : 0;
  return direction === "desc" ? -ascending : ascending;
};

/** Like the database: filters, orders and returns only the selected columns. */
const breed = {
  findMany: async ({ where, orderBy, select }: FindArgs) => {
    const columns = Object.keys(select).filter((column) => select[column]);
    for (const column of columns) columnsRead.add(column);
    return [akita, beagle, shiba]
      .filter((row) => !where?.OR || matches(row, where.OR))
      .sort(byOrder(orderBy))
      .map((row) => Object.fromEntries(columns.map((column) => [column, row[column] ?? null])));
  },
};

const prisma = {
  ...Object.fromEntries(MASTERS.map(({ singular }) => [singular, { findMany: async () => [] }])),
  breed,
};

const LONG_TEXT_COLUMN = /^(history|features|traits|health|notes|origin)(En|Ja)$/;
const longTextColumnsRead = () =>
  [...columnsRead].filter((column) => LONG_TEXT_COLUMN.test(column)).sort();

const listBreeds = async (selection: string, args = "") =>
  (await executeQuery(prisma, `{ breeds${args} { ${selection} } }`)).breeds;

describe("long texts in a breed list", () => {
  it.each([
    ["en", "Bred in Odate."],
    ["ja", "大館で生まれた。"],
  ])("returns a text in the locale %s", async (locale, history) => {
    const breeds = await listBreeds("slug history", `(locale: "${locale}")`);
    expect(breeds).toContainEqual({ slug: "akita", history });
  });

  it("returns the text of one language asked for by its own field", async () => {
    expect(await listBreeds("slug healthJa")).toContainEqual({
      slug: "akita",
      healthJa: "胃捻転に注意。",
    });
  });

  it("returns a text asked for through a fragment", async () => {
    const data = await executeQuery(
      prisma,
      "{ breeds { ...Texts } } fragment Texts on Breed { slug historyEn }",
    );
    expect(data.breeds).toContainEqual({ slug: "akita", historyEn: "Bred in Odate." });
  });

  it("returns a text in the breeds of the discovery index", async () => {
    const data = await executeQuery(
      prisma,
      '{ breedsDiscoveryIndex(locale: "ja") { breeds { slug history } } }',
    );
    expect(data.breedsDiscoveryIndex).toEqual({
      breeds: [
        { slug: "akita", history: "大館で生まれた。" },
        { slug: "shiba", history: "" },
        { slug: "beagle", history: "" },
      ],
    });
  });

  it.each(["history", "features", "traits", "health", "notes", "origin"])(
    "reads both languages of %s and no other long text",
    async (field) => {
      await listBreeds(field);
      expect(longTextColumnsRead()).toEqual([`${field}En`, `${field}Ja`]);
    },
  );

  // They are most of a breed's data, and reading too much overloaded the database.
  it("reads no long text when none is asked for", async () => {
    await listBreeds("slug name description");
    expect(longTextColumnsRead()).toEqual([]);
  });
});

describe("filter of a breed list", () => {
  it.each([
    ["English name", "Akit"],
    ["Japanese name", "秋田"],
    ["English description", "spitz"],
    ["Japanese description", "スピッツ"],
  ])("finds a breed by its %s", async (_column, filter) => {
    expect(await listBreeds("slug", `(filter: "${filter}")`)).toEqual([{ slug: "akita" }]);
  });

  it("returns every breed when the filter is only blanks", async () => {
    expect(await listBreeds("slug", '(filter: "  ")')).toHaveLength(3);
  });

  it("narrows the breeds of the discovery index by the filter", async () => {
    const data = await executeQuery(
      prisma,
      '{ breedsDiscoveryIndex(locale: "en", filter: "Akit") { breeds { slug } } }',
    );
    expect(data.breedsDiscoveryIndex).toEqual({ breeds: [{ slug: "akita" }] });
  });
});

describe("order of a breed list", () => {
  it.each([
    ["kana in Japanese", '(locale: "ja")', ["akita", "shiba", "beagle"]],
    ["English name in English", '(locale: "en")', ["akita", "beagle", "shiba"]],
    ["English name, descending", '(locale: "en", sort: "desc")', ["shiba", "beagle", "akita"]],
  ])("orders a breed list by %s", async (_order, args, slugs) => {
    const breeds = (await listBreeds("slug", args)) as Array<{ slug: string }>;
    expect(breeds.map(({ slug }) => slug)).toEqual(slugs);
  });
});

describe("review state in a breed list", () => {
  it("returns isHumanReviewed and updatedAt in every breed list row", async () => {
    expect(await listBreeds("slug isHumanReviewed updatedAt")).toContainEqual({
      slug: "akita",
      isHumanReviewed: true,
      updatedAt: "2026-10-02",
    });
  });
});
