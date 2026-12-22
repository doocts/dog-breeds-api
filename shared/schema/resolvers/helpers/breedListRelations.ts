import type { PrismaClient } from "@prisma/client";
import type { LocalizedRow, SluggedRow } from "../../../types/domain";
import { BREED_SINGLE_RELATIONS } from "../../../types/masters";
import {
  type AnyDelegate,
  delegateOf,
  findManyWithBreedIds,
  groupBy,
  PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR,
} from "./delegates";

/** What a relation field of one breed holds. */
type RelationValue = (breed: SluggedRow) => unknown;

/** Breed field → Prisma model, for the relations that go through a join table. */
const BREED_MANY_TO_MANY_SINGULAR_BY_PLURAL: Record<string, string> = Object.fromEntries(
  Object.entries(PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR).map(([singular, plural]) => [
    plural,
    singular,
  ]),
);

/** Breed field → model, for the relations whose rows hold the breed's slug. */
const ONE_TO_MANY_MODELS: Record<string, string> = {
  media: "breedMedia",
  aliases: "breedAlias",
};

const loadSingle = async (delegate: AnyDelegate, foreignKey: string): Promise<RelationValue> => {
  const rows = new Map<unknown, SluggedRow>(
    (await delegate.findMany()).map((row) => [row.slug, row]),
  );
  return (breed) => rows.get(breed[foreignKey]) ?? null;
};

const loadManyToMany = async (delegate: AnyDelegate): Promise<RelationValue> => {
  const rows = await findManyWithBreedIds(delegate);
  const rowsByBreed = groupBy(
    rows.flatMap(({ breedIds, ...row }) => breedIds.map((id) => [id, row] as const)),
  );
  return (breed) => rowsByBreed.get(breed.id) ?? [];
};

const loadOneToMany = async (delegate: AnyDelegate<LocalizedRow>): Promise<RelationValue> => {
  const rows = await delegate.findMany({ orderBy: { id: "asc" } });
  const rowsByBreed = groupBy(rows.map((row) => [row.breedSlug, row] as const));
  return (breed) => rowsByBreed.get(breed.slug) ?? [];
};

/**
 * Reads the relations named in `fields` for a list of breeds and returns a function that adds
 * them to a breed row. Names that are not a relation are ignored.
 *
 * Prisma's own `select` of these relations passes the ids of the listed breeds, and D1 binds at
 * most 100 values per query, so the full list took about ten queries per relation. Reading each
 * table whole takes the same one or two queries however many breeds are listed.
 */
export const loadBreedListRelations = async (
  prisma: PrismaClient,
  fields: ReadonlySet<string>,
): Promise<(breed: SluggedRow) => SluggedRow> => {
  const loads: Array<[string, Promise<RelationValue>]> = [
    ...BREED_SINGLE_RELATIONS.filter(({ singular }) => fields.has(singular)).map(
      ({ singular, foreignKey, master }): [string, Promise<RelationValue>] => [
        singular,
        loadSingle(delegateOf(prisma, master), foreignKey),
      ],
    ),
    ...Object.entries(BREED_MANY_TO_MANY_SINGULAR_BY_PLURAL)
      .filter(([plural]) => fields.has(plural))
      .map(([plural, singular]): [string, Promise<RelationValue>] => [
        plural,
        loadManyToMany(delegateOf(prisma, singular)),
      ]),
    ...Object.entries(ONE_TO_MANY_MODELS)
      .filter(([field]) => fields.has(field))
      .map(([field, model]): [string, Promise<RelationValue>] => [
        field,
        loadOneToMany(delegateOf(prisma, model)),
      ]),
  ];
  const values = await Promise.all(
    loads.map(async ([field, load]) => [field, await load] as const),
  );
  return (breed) => ({
    ...breed,
    ...Object.fromEntries(values.map(([field, valueOf]) => [field, valueOf(breed)])),
  });
};
