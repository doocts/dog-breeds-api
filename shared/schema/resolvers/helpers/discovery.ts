import type { PrismaClient } from "@prisma/client";
import type { SluggedRow } from "../../../types/domain";
import {
  BREED_FOREIGN_KEY_SELECT,
  DISCOVERY_ATTRIBUTE_PLURALS,
  FOREIGN_KEY_BY_PLURAL,
  KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL,
  MANY_TO_MANY_SINGULAR_BY_PLURAL,
  type MasterPlural,
} from "../../../types/masters";
import { withLocale } from "../../../utils/locale";
import { listBreeds } from "./breed";
import { findManyWithBreedIds, groupBreedIdsByForeignKey, masterDelegate } from "./delegates";
import { listMasterRows } from "./master";

const KENNEL_CLUB_GROUP_PLURALS = Object.keys(KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL) as Array<
  keyof typeof KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL
>;

type BreedForeignKeys = Array<{ id: number } & Record<string, unknown>>;

/** Rows with `breedIds`: the breeds whose `foreignKey` column holds the row's slug. */
const withForeignKeyBreedIds = (
  rows: SluggedRow[],
  breeds: BreedForeignKeys,
  foreignKey: string,
): SluggedRow[] => {
  const idsBySlug = groupBreedIdsByForeignKey(breeds, foreignKey);
  return rows.map((row) => ({
    ...row,
    breedIds: typeof row.slug === "string" ? (idsBySlug.get(row.slug) ?? []) : [],
  }));
};

/** A many-to-many master's rows with `breedIds`, read together with the join. */
const listManyToManyRowsWithBreedIds = async (
  prisma: PrismaClient,
  plural: MasterPlural,
  locale: string,
): Promise<SluggedRow[]> =>
  withLocale(await findManyWithBreedIds(masterDelegate(prisma, plural)), locale);

/**
 * The index needs only breed ids per master row. The foreign key masters share one query over
 * Breed's foreign key columns, so the cost does not grow with the number of masters.
 */
export const loadBreedsDiscoveryIndex = async (
  prisma: PrismaClient,
  locale: string,
  filter?: string | null,
  breedFields?: ReadonlySet<string>,
) => {
  const [breeds, breedForeignKeys, attributeRows, kennelRows] = await Promise.all([
    listBreeds(prisma, locale, undefined, filter ?? undefined, breedFields),
    prisma.breed.findMany({
      select: { id: true, ...BREED_FOREIGN_KEY_SELECT },
    }) as unknown as Promise<BreedForeignKeys>,
    Promise.all(
      DISCOVERY_ATTRIBUTE_PLURALS.map(
        async (plural) =>
          [
            plural,
            await (MANY_TO_MANY_SINGULAR_BY_PLURAL[plural]
              ? listManyToManyRowsWithBreedIds(prisma, plural, locale)
              : listMasterRows(prisma, plural, locale)),
          ] as const,
      ),
    ),
    Promise.all(
      KENNEL_CLUB_GROUP_PLURALS.map(
        async (plural) => [plural, await listMasterRows(prisma, plural, locale)] as const,
      ),
    ),
  ]);

  return {
    breeds,
    attributes: Object.fromEntries(
      attributeRows.map(([plural, rows]) => {
        const foreignKey = FOREIGN_KEY_BY_PLURAL[plural];
        return [
          plural,
          foreignKey ? withForeignKeyBreedIds(rows, breedForeignKeys, foreignKey) : rows,
        ];
      }),
    ) as Record<(typeof DISCOVERY_ATTRIBUTE_PLURALS)[number], SluggedRow[]>,
    kennelClubs: Object.fromEntries(
      kennelRows.map(([plural, rows]) => [
        plural,
        withForeignKeyBreedIds(
          rows,
          breedForeignKeys,
          KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL[plural],
        ),
      ]),
    ) as Record<(typeof KENNEL_CLUB_GROUP_PLURALS)[number], SluggedRow[]>,
  };
};
