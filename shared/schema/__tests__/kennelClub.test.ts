import { describe, expect, it } from "vitest";
import { executeQuery } from "./executeQuery";

const usa = { id: 1, slug: "usa", nameEn: "United States of America", nameJa: "アメリカ合衆国" };
const clubs = [
  {
    id: 1,
    slug: "akc",
    nameEn: "American Kennel Club",
    nameJa: "アメリカン・ケネル・クラブ",
    abbreviation: "AKC",
    countrySlug: "usa",
    country: usa,
  },
  {
    id: 4,
    slug: "fci",
    nameEn: "Fédération Cynologique Internationale",
    nameJa: "国際畜犬連盟",
    abbreviation: "FCI",
    countrySlug: null,
    country: null,
  },
];

type FindArgs = { where?: { id?: number; slug?: string }; include?: { country?: boolean } };

/** Rows as Prisma returns them: the country is there only when the query includes it. */
const read = ({ include }: FindArgs) =>
  clubs.map(({ country, ...club }) => (include?.country ? { ...club, country } : club));

const prisma = {
  kennelClub: {
    findMany: async (args: FindArgs = {}) => read(args),
    findUnique: async (args: FindArgs) =>
      read(args).find((club) => club.slug === args.where?.slug || club.id === args.where?.id) ??
      null,
  },
};

describe("kennel club queries", () => {
  it("lists every club with its abbreviation and its country in the requested locale", async () => {
    const data = await executeQuery(
      prisma,
      `{ kennelClubList(locale: "ja") { slug name abbreviation country { slug name } } }`,
    );
    expect(data.kennelClubList).toEqual([
      {
        slug: "akc",
        name: "アメリカン・ケネル・クラブ",
        abbreviation: "AKC",
        country: { slug: "usa", name: "アメリカ合衆国" },
      },
      { slug: "fci", name: "国際畜犬連盟", abbreviation: "FCI", country: null },
    ]);
  });

  it.each([`slug: "akc"`, `id: "1"`])("finds a club with its country by %s", async (lookup) => {
    const data = await executeQuery(
      prisma,
      `{ kennelClub(${lookup}, locale: "ja") { slug country { name } } }`,
    );
    expect(data.kennelClub).toEqual({ slug: "akc", country: { name: "アメリカ合衆国" } });
  });
});
