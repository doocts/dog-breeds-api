import type { PrismaClient } from "@prisma/client";
import type { SluggedRow } from "../../../types/domain";
import type { MasterPlural } from "../../../types/masters";
import { groupBreedIdsByForeignKey, groupBy, masterDelegate } from "./delegates";

type TreeRow = SluggedRow & { parentId: number | null };

/** Breed ids under every row of one tree, per request: a list query asks for each of its rows. */
const cacheByRequest = new WeakMap<object, Map<MasterPlural, Promise<Map<number, number[]>>>>();

const loadSubtreeBreedIds = async (
  prisma: PrismaClient,
  plural: MasterPlural,
  foreignKey: string,
): Promise<Map<number, number[]>> => {
  const [rows, breeds] = await Promise.all([
    masterDelegate<TreeRow>(prisma, plural).findMany({
      select: { id: true, slug: true, parentId: true },
    }),
    prisma.breed.findMany({
      where: { [foreignKey]: { not: null } },
      select: { id: true, [foreignKey]: true },
    }) as unknown as Promise<Array<{ id: number } & Record<string, unknown>>>,
  ]);
  const ownBySlug = groupBreedIdsByForeignKey(breeds, foreignKey);
  const children = groupBy(
    rows.flatMap((row) => (row.parentId === null ? [] : [[row.parentId, row] as const])),
  );
  const subtree = new Map<number, number[]>();
  const collect = (row: TreeRow): number[] => {
    const known = subtree.get(row.id);
    if (known) return known;
    const ids = [
      ...new Set([
        ...(ownBySlug.get(row.slug) ?? []),
        ...(children.get(row.id) ?? []).flatMap(collect),
      ]),
    ].sort((a, b) => a - b);
    subtree.set(row.id, ids);
    return ids;
  };
  for (const row of rows) collect(row);
  return subtree;
};

/** Ids of the breeds filed under a row of a tree or under any row below it. */
export const resolveDescendantBreedIds = async (
  request: object,
  prisma: PrismaClient,
  plural: MasterPlural,
  foreignKey: string,
  id: number,
): Promise<number[]> => {
  const perRequest = cacheByRequest.get(request) ?? new Map();
  cacheByRequest.set(request, perRequest);
  if (!perRequest.has(plural))
    perRequest.set(plural, loadSubtreeBreedIds(prisma, plural, foreignKey));
  return (await perRequest.get(plural))?.get(id) ?? [];
};
