import Database from "better-sqlite3";
import * as fs from "fs";
import * as path from "path";
import { describe, expect, it } from "vitest";
// The same check the content scripts run (via subprocess) before writing a seed file.
import { validateSeedSource } from "../../../script/validate_seed_literal.mjs";
import { IMAGES_PUBLIC_BASE } from "../breed-media";
import { coats } from "../coat";
import { colors } from "../color";
import { countries } from "../country";
import { diseases } from "../disease";
import { eyes } from "../eye";
import { kennelClubs } from "../kennel-club";
import { patterns } from "../pattern";
import { roles } from "../role";

const BREEDS_DIR = path.resolve(__dirname, "../breeds");
const MIGRATIONS_DIR = path.resolve(__dirname, "../../../worker/migrations");

const breedFiles = fs
  .readdirSync(BREEDS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(BREEDS_DIR, d.name, "index.ts"))
  .filter((file) => fs.existsSync(file));

const check = (source: string) => validateSeedSource(source, "sample.ts");

describe("validateSeedSource", () => {
  it("accepts plain data literals", () => {
    expect(
      check(`// comment
export default {
  slug: 'akita',
  'nameEn': "Akita",
  history: \`multi
line\`,
  fciNumber: '015a',
  minHeight: 58,
  delta: -1.5,
  isHumanReviewed: false,
  coatSlug: null,
  aliases: [{ nameJa: '秋田犬', nameEn: null }],
};`),
    ).toEqual([]);
    expect(check(`export const breed = { slug: 'x', tags: [] };`)).toEqual([]);
  });

  it.each([
    ["a call", `export default { slug: require('fs').readFileSync('/etc/passwd', 'utf8') };`],
    ["a template substitution", "export default { slug: `${process.env.SECRET}` };"],
    ["a computed key", `export default { ['slug']: 'x' };`],
    ["a spread", `export default { ...other };`],
    ["a shorthand property", `export default { slug };`],
    ["a method", `export default { slug() { return 'x'; } };`],
    ["an identifier value", `export default { slug: process };`],
    ["an arrow function", `export default { slug: () => 1 };`],
    ["negation of a string", `export default { n: -'1' };`],
    ["an import", `import fs from 'fs';\nexport default { slug: 'x' };`],
    ["an extra statement", `export default { slug: 'x' };\nfetch('https://evil.example');`],
    ["an escape from the object", `export default { slug: 'x' }; (() => {})(); ({ a: 1 });`],
    ["a non-const export", `export let breed = { slug: 'x' };`],
    ["a syntax error", `export default { slug: 'x' `],
    ["no export", `const x = { slug: 'x' };`],
    ["a malformed slug", `export default { slug: '1</script >x' };`],
    ["a malformed slug in a list", `export default { colorSlugs: ['red', 'Red Fox'] };`],
    ["an updatedAt that is not a date", `export default { updatedAt: '17/12/2026' };`],
    ["a malformed fciNumber", `export default { fciNumber: '12-a' };`],
    ["an fciNumber that is not padded to three digits", `export default { fciNumber: '97e' };`],
  ])("rejects %s", (_label, source) => {
    expect(check(source)).not.toEqual([]);
  });
});

describe("breed seed files", () => {
  it("finds the breed files", () => {
    expect(breedFiles.length).toBeGreaterThan(1000);
  });

  it("contain only data literals (no executable code)", () => {
    const failures = breedFiles.flatMap((file) =>
      validateSeedSource(fs.readFileSync(file, "utf-8"), file).map(
        (error: string) => `${path.relative(BREEDS_DIR, file)}: ${error}`,
      ),
    );
    expect(failures).toEqual([]);
  });
});

/** Runs `sql` on a database built from the committed D1 migrations. */
const queryD1Seed = (sql: string): unknown[] => {
  const db = new Database(":memory:");
  try {
    for (const file of ["0001_init.sql", "0002_seed.sql"])
      db.exec(fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf-8"));
    return db.prepare(sql).pluck().all();
  } finally {
    db.close();
  }
};

describe.each([
  ["coat colors", colors],
  ["eye colors", eyes],
])("%s", (_, values) => {
  it("carry #rrggbb codes unless the name stands for no color", () => {
    const withoutCode = values.filter((c) => c.hexCodes.length === 0);
    expect(withoutCode.map((c) => c.slug)).toEqual(["unknown", "other"]);
    const malformed = values.filter((c) => !c.hexCodes.every((h) => /^#[0-9a-f]{6}$/.test(h)));
    expect(malformed.map((c) => c.slug)).toEqual([]);
  });
});

describe("coat colors", () => {
  it("carry one code for each color a combined name lists", () => {
    const listed = (slug: string) => slug.split(/-and-|-/).length;
    const mismatched = colors.filter(
      (c) => /-and-/.test(c.slug) && c.hexCodes.length !== listed(c.slug),
    );
    expect(mismatched.map((c) => c.slug)).toEqual([]);
  });
});

describe("Japanese readings", () => {
  it.each([
    ["coats", coats],
    ["colors", colors],
    ["countries", countries],
    ["diseases", diseases],
    ["patterns", patterns],
    ["roles", roles],
  ] as const)("%s carry a katakana reading of every name, to sort Japanese names by", (_, rows) => {
    const unreadable = rows.filter((row: { kana: string }) => !/^[ァ-ヶー・]+$/.test(row.kana));
    expect(unreadable.map((row: { slug: string }) => row.slug)).toEqual([]);
  });
});

describe("countries", () => {
  const parentIds = new Set(countries.map((c) => c.parentId));
  const isRoot = (id: number | null) => countries.find((c) => c.id === id)?.parentId === null;
  // Continents and unknown sit at the root; a region is a root's child that has children.
  const isArea = (c: (typeof countries)[number]) =>
    c.parentId === null || (isRoot(c.parentId) && parentIds.has(c.id));

  it("give every country an ISO code and leave it off continents and regions", () => {
    const withoutCode = countries.filter((c) => c.isoCode === null).map((c) => c.slug);
    const expected = countries.filter((c) => isArea(c) || c.slug === "tibet").map((c) => c.slug);
    expect(withoutCode).toEqual(expected);
  });

  it("use distinct upper-case two-letter codes", () => {
    const codes = countries.flatMap((c) => (c.isoCode === null ? [] : [c.isoCode]));
    expect(codes.filter((code) => !/^[A-Z]{2}$/.test(code))).toEqual([]);
    expect(codes.filter((code, i) => codes.indexOf(code) !== i)).toEqual([]);
  });
});

describe("Disease sources", () => {
  it.each(["En", "Ja"] as const)("cite every %s source by its page title and site name", (lang) => {
    const incomplete = diseases.filter((d) => {
      const fields = [d[`sourceUrl${lang}`], d[`sourceTitle${lang}`], d[`sourceSiteName${lang}`]];
      return fields.some((f) => f == null) && fields.some((f) => f != null);
    });
    expect(incomplete.map((d) => d.slug)).toEqual([]);
  });
});

describe("URLs rendered as links", () => {
  const HTTPS = /^https:\/\/[^\s/?#]+\.[^\s/?#]+/;

  it("Disease source URLs are https in the seed source", () => {
    const urls = diseases.flatMap((d) =>
      [d.sourceUrlEn, d.sourceUrlJa].filter((u): u is string => u != null),
    );
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((u) => !HTTPS.test(u))).toEqual([]);
  });

  it("BreedMedia URLs are https in the seed source and the D1 seed", () => {
    expect(IMAGES_PUBLIC_BASE).toMatch(HTTPS);
    const urls = queryD1Seed("SELECT url FROM BreedMedia");
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((u) => !HTTPS.test(u as string))).toEqual([]);
  });
});

describe("master slugs", () => {
  // Slugs become URL path segments in API consumers, so they must be plain kebab-case.
  const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const SEEDS_DIR = path.join(__dirname, "..");

  const masterSeeds = fs
    .readdirSync(SEEDS_DIR)
    .filter((file) => file.endsWith(".ts"))
    .map((file) => ({ file, source: fs.readFileSync(path.join(SEEDS_DIR, file), "utf-8") }))
    .filter(({ source }) => source.includes("seedMaster("))
    .map(({ file, source }) => ({
      file,
      slugs: [...source.matchAll(/\bslug:\s*(["'])(.*?)\1/g)].map((match) => match[2] ?? ""),
    }));

  it("are found in every master seed file", () => {
    expect(masterSeeds.length).toBeGreaterThan(20);
    expect(masterSeeds.filter(({ slugs }) => slugs.length === 0)).toEqual([]);
  });

  it("are kebab-case in every master seed file", () => {
    const bad = masterSeeds.flatMap(({ file, slugs }) =>
      slugs.filter((slug) => !SLUG.test(slug)).map((slug) => `${file}: ${slug}`),
    );
    expect(bad).toEqual([]);
  });
});

describe("kennel club seed", () => {
  it("points every club that has a country at a seeded country slug", () => {
    const countrySlugs = new Set(countries.map((country) => country.slug));
    const missing = kennelClubs
      .filter((club) => club.countrySlug !== null && !countrySlugs.has(club.countrySlug))
      .map((club) => `${club.slug} -> ${club.countrySlug}`);
    expect(missing).toEqual([]);
  });
});
