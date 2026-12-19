import { Prisma } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";
import {
  BREED_FOREIGN_KEY_FIELDS,
  BREED_SINGLE_RELATIONS,
  MANY_TO_MANY_SINGULARS,
  type ManyToManySingular,
  PLURAL_BY_MANY_TO_MANY_SINGULAR,
} from "../../shared/types/masters";
import { prisma } from "./client";

/** Keys in a breed data file that list the slugs of a many-to-many master, such as `colorSlugs`. */
const MANY_TO_MANY_SLUG_KEYS = MANY_TO_MANY_SINGULARS.map((singular) => `${singular}Slugs`);

/**
 * Breed columns a breed file sets directly. The id is the database's, and master foreign
 * keys are turned into `connect`s below.
 */
const COLUMN_KEYS = Object.values(Prisma.BreedScalarFieldEnum).filter(
  (key) => key !== "id" && !BREED_FOREIGN_KEY_FIELDS.includes(key),
);

/** Every key a breed file may hold. Anything else stops the seed. */
const BREED_FILE_KEYS = new Set<string>([
  ...COLUMN_KEYS,
  ...BREED_FOREIGN_KEY_FIELDS,
  ...MANY_TO_MANY_SLUG_KEYS,
  "aliases",
  "diseaseSlugs",
]);

const ALIAS_KEYS = new Set(["nameJa", "nameEn"]);

type Alias = { nameJa?: string | null; nameEn?: string | null };

const unknownKeys = (value: object, allowed: Set<string>): string[] =>
  Object.keys(value).filter((key) => !allowed.has(key));

/**
 * The prisma.breed.upsert arguments for one breed file's default export. Only known keys
 * are read: breed files are partly written by a model, and a stray key spread into the
 * upsert could set the id or write rows of another table (`media: { create: ... }`).
 */
export function breedUpsertArgs(file: string, breedData: Record<string, unknown>) {
  const stray = unknownKeys(breedData, BREED_FILE_KEYS);
  if (stray.length > 0)
    throw new Error(`Breed file ${file} has keys the seed does not load: ${stray.join(", ")}`);
  const aliases = (breedData.aliases ?? []) as Alias[];
  for (const alias of aliases) {
    const strayAliasKeys = unknownKeys(alias, ALIAS_KEYS);
    if (strayAliasKeys.length > 0)
      throw new Error(
        `Breed file ${file} has an alias with keys the seed does not load: ${strayAliasKeys.join(", ")}`,
      );
  }

  const columns = Object.fromEntries(
    COLUMN_KEYS.filter((key) => key in breedData).map((key) => [key, breedData[key]]),
  );
  const slugsOf = (key: string): string[] => (breedData[key] as string[] | undefined) ?? [];
  // Master foreign key slugs become `connect`s; Prisma rejects a raw foreign key next to
  // relation writes.
  const connectFields = Object.fromEntries(
    BREED_SINGLE_RELATIONS.map(({ singular, foreignKey }) => {
      const slug = breedData[foreignKey] as string | null | undefined;
      return [singular, slug ? { connect: { slug } } : undefined];
    }),
  );
  // `connect` adds to a new breed's relations; `set` replaces an existing breed's.
  const manyToManyFields = (operation: "connect" | "set") =>
    Object.fromEntries(
      MANY_TO_MANY_SINGULARS.map((singular: ManyToManySingular) => [
        PLURAL_BY_MANY_TO_MANY_SINGULAR[singular],
        { [operation]: slugsOf(`${singular}Slugs`).map((slug) => ({ slug })) },
      ]),
    );
  // Unknown disease slugs fail here; disease.ts is the only source of disease names.
  const diseaseConnect = slugsOf("diseaseSlugs").map((slug) => ({ slug }));

  return {
    where: { slug: breedData.slug as string },
    create: {
      ...columns,
      ...connectFields,
      ...manyToManyFields("connect"),
      aliases: { create: aliases },
      diseases: { connect: diseaseConnect },
    } as Prisma.BreedCreateInput,
    update: {
      ...columns,
      ...connectFields,
      ...manyToManyFields("set"),
      aliases: { deleteMany: {}, create: aliases },
      diseases: { set: diseaseConnect },
    } as Prisma.BreedUpdateInput,
  };
}

export async function seedBreeds() {
  const breedsDirectory = path.join(__dirname, "breeds");
  const breedFiles = fs.readdirSync(breedsDirectory).filter((entry) => {
    if (entry.startsWith("_")) return false;
    const entryPath = path.join(breedsDirectory, entry);
    return fs.statSync(entryPath).isDirectory() && fs.existsSync(path.join(entryPath, "index.ts"));
  });

  const total = breedFiles.length;
  console.log(`Seeding breeds (${total} files)...`);
  let count = 0;

  for (const [i, file] of breedFiles.entries()) {
    console.log(`[${i + 1}/${total}] ${file}`);
    const filePath = path.join(breedsDirectory, file, "index.ts");
    const breedModule = await import(filePath);
    const breedData = breedModule.default;

    if (!breedData) {
      throw new Error(`No breed data found in ${file}`);
    }

    const newBreed = await prisma.breed.upsert(breedUpsertArgs(file, breedData));
    console.log(`  ✓ ${newBreed.nameEn} (ID: ${newBreed.id})`);
    count++;
  }
  console.log(`Done: ${count} upserted.`);
}
