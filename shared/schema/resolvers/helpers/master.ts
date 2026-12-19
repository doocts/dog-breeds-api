import type { PrismaClient } from "@prisma/client";
import type { SluggedRow } from "../../../types/domain";
import {
  FOREIGN_KEY_BY_PLURAL,
  MANY_TO_MANY_SINGULAR_BY_PLURAL,
  type ManyToManySingular,
  type MasterPlural,
} from "../../../types/masters";
import { toLocale, withLocale } from "../../../utils/locale";
import {
  type AnyDelegate,
  collectBreedIdsByForeignKey,
  delegateOf,
  findByIdOrSlug,
  findManyWithBreedIds,
  type LookupArgs,
  masterDelegate,
  unique,
} from "./delegates";
import { logFailure, lookupLogContext } from "./errorLog";
import { BREED_NESTED_INCLUDE, type RequestContext } from "./relations";
import { requestLoader } from "./requestLoader";

const toSlugRows = (rows: SluggedRow[]): SluggedRow[] =>
  rows.filter((row) => typeof row.slug === "string" && row.slug.length > 0);

const collectBreedIdsByManyToMany = async (
  prisma: PrismaClient,
  singular: ManyToManySingular,
  slugs: string[],
): Promise<Map<string, number[]>> => {
  const records = await findManyWithBreedIds(delegateOf<AnyDelegate>(prisma, singular), {
    slug: { in: slugs },
  });
  return new Map(
    records.flatMap((record) =>
      typeof record.slug === "string" && record.slug ? [[record.slug, record.breedIds]] : [],
    ),
  );
};

/** Breed ids per slug, or null for a master whose list carries no breeds (the kennel clubs). */
const collectBreedIdsBySlug = (
  prisma: PrismaClient,
  plural: MasterPlural,
  slugs: string[],
): Promise<Map<string, number[]>> | null => {
  const foreignKey = FOREIGN_KEY_BY_PLURAL[plural];
  if (foreignKey) return collectBreedIdsByForeignKey(prisma, foreignKey, slugs);

  const singular = MANY_TO_MANY_SINGULAR_BY_PLURAL[plural];
  if (singular) return collectBreedIdsByManyToMany(prisma, singular, slugs);

  return null;
};

/** Loads the breeds named in `breedIdsBySlug` and adds them, with their ids, to each row. */
const attachBreeds = async (
  prisma: PrismaClient,
  rows: SluggedRow[],
  breedIdsBySlug: Map<string, number[]>,
): Promise<SluggedRow[]> => {
  const allIds = unique([...breedIdsBySlug.values()].flat());
  const breedRows =
    allIds.length > 0
      ? await prisma.breed.findMany({
          where: { id: { in: allIds } },
          include: BREED_NESTED_INCLUDE,
        })
      : [];
  const breedById = new Map<number, SluggedRow>(breedRows.map((breed) => [breed.id, breed]));
  return rows.map((row) => {
    const ids = typeof row.slug === "string" ? (breedIdsBySlug.get(row.slug) ?? []) : [];
    return {
      ...row,
      breedIds: ids,
      _prefetchedBreeds: ids.map((id) => breedById.get(id)).filter((breed) => breed !== undefined),
    };
  });
};

const prefetchBreedIdsForMasters = async (
  prisma: PrismaClient,
  plural: MasterPlural,
  rows: SluggedRow[],
): Promise<SluggedRow[]> => {
  const slugs = unique(toSlugRows(rows).map((row) => row.slug));
  if (slugs.length === 0) return rows;

  const breedIdsBySlug = await collectBreedIdsBySlug(prisma, plural, slugs);
  return breedIdsBySlug ? attachBreeds(prisma, rows, breedIdsBySlug) : rows;
};

/** A master table's rows in `locale`, without their breeds. */
export const listMasterRows = async (
  prisma: PrismaClient,
  plural: MasterPlural,
  locale?: string,
): Promise<SluggedRow[]> => withLocale(await masterDelegate(prisma, plural).findMany(), locale);

export const listMasters = async (
  prisma: PrismaClient,
  plural: MasterPlural,
  locale?: string,
): Promise<SluggedRow[]> =>
  prefetchBreedIdsForMasters(prisma, plural, await listMasterRows(prisma, plural, locale));

export const getMaster = (
  prisma: PrismaClient,
  plural: MasterPlural,
  lookup: LookupArgs,
  locale?: string,
): Promise<SluggedRow | null> => {
  const delegate = masterDelegate(prisma, plural);
  return findByIdOrSlug(
    (id) => delegate.findUnique({ where: { id } }),
    (slug) => delegate.findFirst({ where: { slug } }),
    lookup,
    locale,
    (error) =>
      // The message keeps the function's former name: Sentry groups issues by it.
      console.error("[graphql][getEntity] lookup failed", {
        key: plural,
        ...lookupLogContext(lookup),
        error,
      }),
  );
};

/** The master a breed's foreign key names; the caller has checked that the key is set. */
export const getRelatedMaster = async (
  context: RequestContext,
  singular: string,
  foreignKeyValue: string,
  locale?: string,
): Promise<SluggedRow | null> => {
  const loader = requestLoader<SluggedRow | null>(
    context,
    `relatedMaster:${singular}`,
    (slugs) =>
      logFailure(
        // The message keeps the function's former name: Sentry groups issues by it.
        "[graphql][getRelatedEntity] failed",
        { field: singular, lookupField: "slug", foreignKeyValues: slugs.length },
        async () => {
          const rows = await delegateOf<AnyDelegate>(context.prisma, singular).findMany({
            where: { slug: { in: slugs } },
          });
          return new Map(rows.map((row) => [row.slug, row]));
        },
      ),
    () => null,
  );
  const row = await loader.load(foreignKeyValue);
  return row ? { ...row, locale: toLocale(locale) } : null;
};
