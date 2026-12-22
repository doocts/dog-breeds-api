import { env } from "cloudflare:test";
import { beforeAll, describe, expect, it } from "vitest";
import { app } from "../src/index";

type CountedRun = { data: Record<string, unknown>; queries: number };

let runs = 0;

/** Sends `query` to the app on the local D1 and counts the statements it prepares. */
const runCounted = async (query: string, version?: string): Promise<CountedRun> => {
  let queries = 0;
  const countingDb = {
    withSession: (constraint: D1SessionConstraint) => {
      const session = env.DB.withSession(constraint);
      return {
        prepare: (sql: string) => {
          queries += 1;
          return session.prepare(sql);
        },
      };
    },
  };
  runs += 1;
  const response = await app.request(
    "/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    },
    // A version of its own keeps each run out of the response cache and the reference cache.
    { ...env, DB: countingDb as unknown as D1Database, CACHE_VERSION: version ?? `run-${runs}` },
  );
  const body = await response.json<{ data: Record<string, unknown>; errors?: unknown }>();
  expect(body.errors).toBeUndefined();
  return { data: body.data, queries };
};

/** A fragment, as clients write it: the relations must be found through it. */
const RELATIONS = `fragment Relations on Breed {
  size { slug } kennelClubSize { slug } country { slug } role { slug } body { slug }
  media { url } aliases { nameEn } diseases { edges { node { slug name } } }
  colors { edges { node { slug } } } ears { totalCount } eyes { totalCount }
  patterns { totalCount } tails { totalCount }
}`;

const QUERIES = {
  breeds: `{ breeds { slug ...Relations } } ${RELATIONS}`,
  breedsDiscoveryIndex: `{
    breedsDiscoveryIndex(locale: "en") {
      breeds { slug ...Relations }
      attributes { colors { slug breedIds } countries { slug breedIds } }
    }
  } ${RELATIONS}`,
};

const before: Record<string, number> = {};

beforeAll(async () => {
  for (const [name, query] of Object.entries(QUERIES)) {
    before[name] = (await runCounted(query)).queries;
  }
  // More breeds than the values one D1 query can bind (100), so a list of ids would be split.
  const statements: D1PreparedStatement[] = [
    env.DB.prepare(
      `INSERT INTO "Body" (id, nameEn, nameJa, slug) VALUES (1, 'Square', '四角', 'square')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Size" (id, nameEn, nameJa, slug) VALUES (2, 'Medium', '中型', 'medium')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Disease" (id, nameEn, nameJa, slug) VALUES (1, 'Hip dysplasia', '股関節形成不全', 'hip-dysplasia')`,
    ),
  ];
  for (let id = 1001; id <= 1300; id++) {
    const slug = `breed-${id}`;
    statements.push(
      env.DB.prepare(
        `INSERT INTO "Breed" (id, nameEn, nameJa, slug, countrySlug, sizeSlug, kennelClubSizeSlug, bodySlug)
         VALUES (?, ?, ?, ?, 'japan', 'small', 'medium', 'square')`,
      ).bind(id, slug, slug, slug),
      env.DB.prepare(`INSERT INTO "_BreedToColor" ("A", "B") VALUES (?, 1)`).bind(id),
      env.DB.prepare(`INSERT INTO "BreedAlias" (nameEn, breedSlug) VALUES (?, ?)`).bind(
        `Alias ${id}`,
        slug,
      ),
      env.DB.prepare(
        `INSERT INTO "BreedMedia" (breedSlug, type, url, "order") VALUES (?, 'IMAGE', ?, 1)`,
      ).bind(slug, `${slug}/second`),
      env.DB.prepare(
        `INSERT INTO "BreedMedia" (breedSlug, type, url, "order") VALUES (?, 'IMAGE', ?, 0)`,
      ).bind(slug, `${slug}/first`),
    );
  }
  statements.push(env.DB.prepare(`INSERT INTO "_BreedToDisease" ("A", "B") VALUES (1299, 1)`));
  await env.DB.batch(statements);
});

describe("database queries of a breed list", () => {
  // Regression: a list of 1,038 breeds took 151 queries, and D1 was overloaded on 2026-12-10.
  it.each(["breeds", "breedsDiscoveryIndex"] as const)(
    "%s sends as many queries for 303 breeds as for 3",
    async (name) => {
      expect((await runCounted(QUERIES[name])).queries).toBe(before[name]);
    },
  );

  it("reads the reference tables from memory while the data version stays the same", async () => {
    const first = await runCounted(QUERIES.breedsDiscoveryIndex, "kept");
    // Another operation name gives another response cache key, so the request reaches D1.
    const again = await runCounted(`query Again ${QUERIES.breedsDiscoveryIndex}`, "kept");
    expect(again.data).toEqual(first.data);
    expect(again.queries).toBeLessThan(first.queries);
  });

  it("reads only the breeds when no relation is asked for", async () => {
    const { data, queries } = await runCounted("{ breeds { slug name } }");
    expect(data.breeds).toHaveLength(303);
    expect(queries).toBe(1);
  });

  it("gives each breed its own relations", async () => {
    const { data } = await runCounted(QUERIES.breeds);
    const breeds = data.breeds as Array<{ slug: string }>;
    expect(breeds.find((breed) => breed.slug === "breed-1299")).toEqual({
      slug: "breed-1299",
      size: { slug: "small" },
      kennelClubSize: { slug: "medium" },
      country: { slug: "japan" },
      role: null,
      body: { slug: "square" },
      media: [{ url: "breed-1299/first" }, { url: "breed-1299/second" }],
      aliases: [{ nameEn: "Alias 1299" }],
      diseases: { edges: [{ node: { slug: "hip-dysplasia", name: "Hip dysplasia" } }] },
      colors: { edges: [{ node: { slug: "black" } }] },
      ears: { totalCount: 0 },
      eyes: { totalCount: 0 },
      patterns: { totalCount: 0 },
      tails: { totalCount: 0 },
    });
    expect(breeds.find((breed) => breed.slug === "poodle")).toMatchObject({
      size: null,
      kennelClubSize: null,
      media: [],
      aliases: [],
      diseases: { edges: [] },
      colors: { edges: [] },
    });
  });
});
