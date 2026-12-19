import type { Prisma, PrismaClient } from "@prisma/client";
import type { SluggedRow } from "../../../types/domain";
import { BREED_FOREIGN_KEY_SELECT } from "../../../types/masters";
import { toLocale, withLocale } from "../../../utils/locale";
import { loadBreedListRelations } from "./breedListRelations";
import { findByIdOrSlug, type LookupArgs } from "./delegates";
import { lookupLogContext } from "./errorLog";

/** Breed's own columns in every list row. */
const BREED_LIST_COLUMNS_SELECT = {
  id: true,
  nameEn: true,
  nameJa: true,
  kana: true,
  slug: true,
  descriptionEn: true,
  descriptionJa: true,
  isHumanReviewed: true,
  updatedAt: true,
  minWeight: true,
  maxWeight: true,
  minHeight: true,
  maxHeight: true,
  lifeExpectancy: true,
  ...BREED_FOREIGN_KEY_SELECT,
};

/** Texts with an `En` and a `Ja` column that a list row holds only when the query asks. */
export const BREED_LONG_TEXT_FIELDS = [
  "history",
  "features",
  "traits",
  "health",
  "notes",
  "origin",
];

/**
 * `select` entries for the long texts named in `fields`. They are most of a breed's data, so
 * reading them for every list would multiply what D1 reads.
 */
const longTextColumnsSelect = (fields: ReadonlySet<string>): Record<string, true> =>
  Object.fromEntries(
    BREED_LONG_TEXT_FIELDS.flatMap((field) =>
      [`${field}En`, `${field}Ja`]
        .filter((column) => fields.has(field) || fields.has(column))
        .map((column) => [column, true]),
    ),
  );

/** The breeds in `locale`, with the long texts and relations among `fields` (Breed field names). */
export const listBreeds = async (
  prisma: PrismaClient,
  locale?: string,
  sort?: string,
  filter?: string,
  fields: ReadonlySet<string> = new Set(),
): Promise<SluggedRow[]> => {
  const localeKey = toLocale(locale);
  const sortField: keyof Prisma.BreedOrderByWithRelationInput =
    localeKey === "ja" ? "kana" : "nameEn";
  const sortOrder: Prisma.SortOrder = sort === "desc" ? "desc" : "asc";
  const sanitizedFilter = filter?.trim().slice(0, 100);
  const where: Prisma.BreedWhereInput = sanitizedFilter
    ? {
        OR: [
          { nameEn: { contains: sanitizedFilter } },
          { nameJa: { contains: sanitizedFilter } },
          { descriptionEn: { contains: sanitizedFilter } },
          { descriptionJa: { contains: sanitizedFilter } },
        ],
      }
    : {};
  const [rows, addRelations] = await Promise.all([
    prisma.breed.findMany({
      where,
      orderBy: { [sortField]: sortOrder },
      select: { ...BREED_LIST_COLUMNS_SELECT, ...longTextColumnsSelect(fields) },
    }),
    loadBreedListRelations(prisma, fields),
  ]);
  return withLocale(rows.map(addRelations), locale);
};

export const getBreed = (
  prisma: PrismaClient,
  lookup: LookupArgs,
  locale?: string,
): Promise<SluggedRow | null> =>
  findByIdOrSlug(
    (id) => prisma.breed.findUnique({ where: { id } }),
    (slug) => prisma.breed.findUnique({ where: { slug } }),
    lookup,
    locale,
    (error) =>
      console.error("[graphql][getBreed] lookup failed", { ...lookupLogContext(lookup), error }),
  );
