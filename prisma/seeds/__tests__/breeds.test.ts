import * as fs from "fs";
import * as path from "path";
import { describe, expect, it } from "vitest";
import { BREED_FOREIGN_KEY_FIELDS } from "../../../shared/types/masters";
import { americanKennelClubs } from "../american-kennel-club";
import { australianNationalKennelCouncils } from "../australian-national-kennel-council";
import { bodies } from "../body";
import { breedTypes } from "../breed-type";
import { canadianKennelClubs } from "../canadian-kennel-club";
import { coats } from "../coat";
import { colors } from "../color";
import { countries } from "../country";
import { diseases } from "../disease";
import { ears } from "../ear";
import { eyes } from "../eye";
import { federationCynologiqueInternationales } from "../federation-cynologique-internationale";
import { heads } from "../head";
import { japanKennelClubs } from "../japan-kennel-club";
import { legs } from "../leg";
import { newZealandKennelClubs } from "../new-zealand-kennel-club";
import { patterns } from "../pattern";
import { roles } from "../role";
import { sizes } from "../size";
import { statuses } from "../status";
import { tails } from "../tail";
import { theKennelClubs } from "../the-kennel-club";
import { unitedKennelClubs } from "../united-kennel-club";
import { KNOWN_ALIAS_OVERLAPS } from "./known-alias-overlaps";

type BreedFile = Record<string, unknown> & {
  slug: string;
  nameJa: string;
  nameEn: string;
  aliases?: { nameJa?: string | null; nameEn?: string | null }[];
};

const normalizeName = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[\s・=＝\-‐'’.,()（）]/g, "");

const BREEDS_DIR = path.join(__dirname, "..", "breeds");
const dirs = fs
  .readdirSync(BREEDS_DIR)
  .filter((d) => !d.startsWith("_") && fs.existsSync(path.join(BREEDS_DIR, d, "index.ts")));

const slugSet = (rows: { slug: string }[]) => new Set(rows.map((r) => r.slug));

const SINGLE_SLUG_FIELDS: Record<string, Set<string>> = {
  breedTypeSlug: slugSet(breedTypes),
  statusSlug: slugSet(statuses),
  sizeSlug: slugSet(sizes),
  kennelClubSizeSlug: slugSet(sizes),
  roleSlug: slugSet(roles),
  coatSlug: slugSet(coats),
  bodySlug: slugSet(bodies),
  headSlug: slugSet(heads),
  legSlug: slugSet(legs),
  countrySlug: slugSet(countries),
  americanKennelClubSlug: slugSet(americanKennelClubs),
  australianNationalKennelCouncilSlug: slugSet(australianNationalKennelCouncils),
  canadianKennelClubSlug: slugSet(canadianKennelClubs),
  japanKennelClubSlug: slugSet(japanKennelClubs),
  federationCynologiqueInternationaleSlug: slugSet(federationCynologiqueInternationales),
  newZealandKennelClubSlug: slugSet(newZealandKennelClubs),
  theKennelClubSlug: slugSet(theKennelClubs),
  unitedKennelClubSlug: slugSet(unitedKennelClubs),
};

const MULTI_SLUG_FIELDS: Record<string, Set<string>> = {
  diseaseSlugs: slugSet(diseases),
  colorSlugs: slugSet(colors),
  earSlugs: slugSet(ears),
  eyeSlugs: slugSet(eyes),
  patternSlugs: slugSet(patterns),
  tailSlugs: slugSet(tails),
};

describe("breed seed files", async () => {
  const breeds = await Promise.all(
    dirs.map(async (dir) => ({
      dir,
      data: (await import(path.join(BREEDS_DIR, dir, "index.ts"))).default as BreedFile,
    })),
  );

  it("use the directory name as slug", () => {
    for (const { dir, data } of breeds) expect(data.slug, dir).toBe(dir);
  });

  it("have unique nameJa and nameEn", () => {
    for (const key of ["nameJa", "nameEn"] as const) {
      const seen = new Map<string, string>();
      for (const { dir, data } of breeds) {
        expect(seen.get(data[key]), `${key} "${data[key]}" in ${dir}`).toBe(undefined);
        seen.set(data[key], dir);
      }
    }
  });

  it("check every master foreign key column on Breed against its master", () => {
    expect(Object.keys(SINGLE_SLUG_FIELDS).sort()).toEqual([...BREED_FOREIGN_KEY_FIELDS].sort());
  });

  it("reference existing master slugs", () => {
    for (const { dir, data } of breeds) {
      for (const [field, allowed] of Object.entries(SINGLE_SLUG_FIELDS)) {
        const value = data[field] as string | null | undefined;
        if (value != null) expect(allowed.has(value), `${dir}.${field}=${value}`).toBe(true);
      }
      for (const [field, allowed] of Object.entries(MULTI_SLUG_FIELDS)) {
        for (const value of (data[field] as string[] | undefined) ?? [])
          expect(allowed.has(value), `${dir}.${field}=${value}`).toBe(true);
      }
    }
  });

  it("do not use another breed's primary name as an alias", () => {
    const primaryOwner = new Map<string, string>();
    for (const { dir, data } of breeds)
      for (const name of [data.nameJa, data.nameEn]) primaryOwner.set(normalizeName(name), dir);
    const overlaps: string[] = [];
    const seen = new Set<string>();
    for (const { dir, data } of breeds)
      for (const alias of data.aliases ?? [])
        for (const name of [alias.nameJa, alias.nameEn]) {
          if (!name) continue;
          const owner = primaryOwner.get(normalizeName(name));
          const key = `${dir} -> ${owner}: ${name}`;
          if (!owner || owner === dir) continue;
          seen.add(key);
          if (!KNOWN_ALIAS_OVERLAPS.has(key)) overlaps.push(key);
        }
    expect(overlaps).toEqual([]);
    // Entries whose overlap is gone (merged or fixed) must leave the allowlist.
    expect([...KNOWN_ALIAS_OVERLAPS].filter((k) => !seen.has(k))).toEqual([]);
  });

  it("set breedTypeSlug, except for legendary dogs, which are no kind of breed", () => {
    for (const { dir, data } of breeds)
      expect((data.breedTypeSlug ?? null) === null, dir).toBe(data.statusSlug === "legendary");
  });

  it("set updatedAt", () => {
    for (const { dir, data } of breeds) expect(data.updatedAt ?? null, dir).not.toBe(null);
  });

  it("do not guess a breed type for dogs known only by name", () => {
    const unknown = (v: unknown) => v == null || v === "unknown";
    for (const { dir, data } of breeds) {
      const nameOnly =
        data.statusSlug === "unidentified" && unknown(data.countrySlug) && unknown(data.roleSlug);
      if (nameOnly) expect(data.breedTypeSlug, dir).toBe("unknown");
    }
  });

  it("keep aliases as objects with at least one name", () => {
    for (const { dir, data } of breeds)
      for (const alias of data.aliases ?? [])
        expect(Boolean(alias.nameJa || alias.nameEn), dir).toBe(true);
  });
});
