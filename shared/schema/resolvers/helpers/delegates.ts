import type { Prisma, PrismaClient } from "@prisma/client";
import type { LocalizedRow, SluggedRow } from "../../../types/domain";
import {
  MASTERS,
  type MasterPlural,
  PLURAL_BY_MANY_TO_MANY_SINGULAR,
} from "../../../types/masters";
import { toLocale } from "../../../utils/locale";

export type AnyDelegate<Row extends LocalizedRow = SluggedRow> = {
  findMany: (args?: Record<string, unknown>) => Promise<Row[]>;
  findUnique: (args: { where: { id: number } }) => Promise<Row | null>;
  findFirst: (args: { where: Record<string, unknown> }) => Promise<Row | null>;
};

export type ManyToManyDelegate = {
  findUnique: (args: {
    where: { slug: string };
    include?: Record<string, unknown>;
    select?: Record<string, unknown>;
  }) => Promise<{
    breeds: Array<{ id: number } & Record<string, unknown>>;
  } | null>;
};

/** Prisma delegate by model name (`size` → prisma.size); one cast instead of one per model. */
export const delegateOf = <T>(prisma: PrismaClient, model: string): T =>
  (prisma as unknown as Record<string, unknown>)[model] as T;

const SINGULAR_BY_PLURAL = Object.fromEntries(MASTERS.map((m) => [m.plural, m.singular])) as Record<
  MasterPlural,
  string
>;

/** A master's delegate by its query list field (`sizes` → prisma.size). */
export const masterDelegate = <Row extends LocalizedRow = SluggedRow>(
  prisma: PrismaClient,
  plural: MasterPlural,
): AnyDelegate<Row> => delegateOf(prisma, SINGULAR_BY_PLURAL[plural]);

/**
 * Breed field holding the related rows, for every model joined to Breed through a join
 * table: the many-to-many masters and Disease, which has its own queries.
 */
export const PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR = {
  ...PLURAL_BY_MANY_TO_MANY_SINGULAR,
  disease: "diseases",
} as const;

export type BreedManyToManySingular = keyof typeof PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR;

export const unique = <T>(values: T[]): T[] => Array.from(new Set(values));

/** Values grouped by key, in the order they came. */
export const groupBy = <Key, Value>(
  entries: Iterable<readonly [Key, Value]>,
): Map<Key, Value[]> => {
  const groups = new Map<Key, Value[]>();
  for (const [key, value] of entries) {
    const group = groups.get(key);
    if (group) group.push(value);
    else groups.set(key, [value]);
  }
  return groups;
};

/**
 * Breed ids grouped by the slug in each breed's `foreignKey` column; breeds without one are
 * left out.
 */
export const groupBreedIdsByForeignKey = (
  breeds: Array<{ id: number } & Record<string, unknown>>,
  foreignKey: string,
): Map<string, number[]> =>
  groupBy(
    breeds.flatMap((breed) => {
      const slug = breed[foreignKey];
      return typeof slug === "string" ? [[slug, breed.id] as const] : [];
    }),
  );

export const collectBreedIdsByForeignKey = async (
  prisma: PrismaClient,
  foreignKey: string,
  slugs: string[],
): Promise<Map<string, number[]>> => {
  const rows = (await prisma.breed.findMany({
    where: { [foreignKey]: { in: slugs } } as Prisma.BreedWhereInput,
    select: { id: true, [foreignKey]: true } as unknown as Prisma.BreedSelect,
  })) as Array<{ id: number } & Record<string, unknown>>;
  return groupBreedIdsByForeignKey(rows, foreignKey);
};

/** Rows of a model joined to Breed through a join table, each with its breeds' ids. */
export const findManyWithBreedIds = async (
  delegate: AnyDelegate,
  where?: Record<string, unknown>,
): Promise<Array<SluggedRow & { breedIds: number[] }>> => {
  const rows = (await delegate.findMany({
    ...(where && { where }),
    include: { breeds: { select: { id: true } } },
  })) as Array<SluggedRow & { breeds: Array<{ id: number }> }>;
  return rows.map(({ breeds, ...row }) => ({ ...row, breedIds: breeds.map((b) => b.id) }));
};

/** The `id` and `slug` arguments of a singular lookup query, kept apart. */
export type LookupArgs = { id?: string | null; slug?: string | null };

/** Positive decimal integer without sign, whitespace, leading zero or fraction. */
const DECIMAL_ID = /^[1-9][0-9]{0,9}$/;

/**
 * Looks a row up by `id` when given (only a decimal integer can match), otherwise by
 * exact `slug`, and tags it with the locale. A slug is never parsed as an id. Database
 * errors propagate (after `onError`) so they surface as GraphQL errors, not "not found".
 */
export const findByIdOrSlug = async (
  findById: (id: number) => Promise<SluggedRow | null>,
  findBySlug: (slug: string) => Promise<SluggedRow | null>,
  { id, slug }: LookupArgs,
  locale?: string,
  onError?: (error: unknown) => void,
): Promise<SluggedRow | null> => {
  let lookup: Promise<SluggedRow | null>;
  if (id != null) {
    if (!DECIMAL_ID.test(id)) return null;
    lookup = findById(Number(id));
  } else if (slug != null) {
    lookup = findBySlug(slug);
  } else {
    return null;
  }
  const row = await lookup.catch((error: unknown) => {
    onError?.(error);
    throw error;
  });
  return row ? { ...row, locale: toLocale(locale) } : null;
};
