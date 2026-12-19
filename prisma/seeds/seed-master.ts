import { prisma } from "./client";

type Row = Record<string, unknown>;

/** The parts of a Prisma model delegate the master seeds use. */
type MasterDelegate = {
  upsert(args: { where: Row; create: Row; update: Row }): Promise<{ id: number; nameEn: string }>;
  findUnique(args: { where: Row }): Promise<{ id: number } | null>;
  update(args: { where: Row; data: Row }): Promise<unknown>;
};

type Options = {
  /**
   * Rows carry a local `id` and a `parentId` pointing at another row's local `id`.
   * Both are left out of the upsert; parents are linked in a second pass by slug.
   */
  hierarchical?: boolean;
};

/** Upserts a master table's rows (and, for trees, links each row to its parent). */
export async function seedMaster<T extends Row>(
  label: string,
  model: string,
  rows: T[],
  { hierarchical = false }: Options = {},
): Promise<void> {
  const delegate = (prisma as unknown as Record<string, MasterDelegate>)[model];
  if (!delegate) throw new Error(`No Prisma model named "${model}" to seed ${label} into.`);
  console.log(`Seeding ${label} (${rows.length})...`);
  let count = 0;
  for (const row of rows) {
    const data = hierarchical ? withoutTreeIds(row) : row;
    const saved = await delegate.upsert({
      where: { slug: row.slug },
      create: data,
      update: data,
    });
    console.log(`  ✓ ${saved.nameEn} (ID: ${saved.id})`);
    count++;
  }
  if (hierarchical) await linkParents(delegate, rows);
  console.log(`Done: ${count} upserted.`);
}

function withoutTreeIds(row: Row): Row {
  return Object.fromEntries(
    Object.entries(row).filter(([field]) => field !== "id" && field !== "parentId"),
  );
}

async function linkParents(delegate: MasterDelegate, rows: Row[]): Promise<void> {
  const slugById = new Map(rows.map((row) => [row.id, row.slug]));
  for (const row of rows) {
    if (row.parentId === null || row.parentId === undefined) continue;
    const parentSlug = slugById.get(row.parentId);
    if (parentSlug === undefined) {
      throw new Error(`Missing parent id ${row.parentId} for ${row.slug}`);
    }
    const parent = await delegate.findUnique({ where: { slug: parentSlug } });
    if (!parent) throw new Error(`Missing parent slug ${parentSlug}`);
    await delegate.update({
      where: { slug: row.slug },
      data: { parentId: parent.id },
    });
  }
}
