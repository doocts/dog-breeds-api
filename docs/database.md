# Database

Local development uses SQLite through Prisma. Production uses Cloudflare D1 and loads the same data from SQL that `pnpm worker:generate` writes. The schema is in `prisma/schema.prisma`.

## Commands

| Command | What it does |
|---|---|
| `pnpm prisma:generate` | Generate the Prisma client. Run it after you install and after every schema change. |
| `pnpm prisma:push` | Apply `schema.prisma` to `prisma/dev.db` |
| `pnpm prisma:seed` | Load the seed data into `prisma/dev.db` |
| `pnpm prisma:reset` | Delete `prisma/dev.db`, then push the schema and seed again |

## Reset the database

```bash
pnpm prisma:reset
```

The command runs these steps:

1. Delete `prisma/dev.db`.
2. Run `prisma db push` to create the tables.
3. Run `tsx prisma/seeds/seed.ts` to load the seed data.

## Change the schema

After you edit `prisma/schema.prisma`, generate both Prisma clients and apply the schema:

```bash
pnpm prisma:generate
pnpm --dir worker prisma:generate
pnpm prisma:push
```

`prisma:push` doesn't generate the client. If a change drops data, such as a removed column, Prisma stops and warns you. To apply it anyway, run `pnpm exec prisma db push --accept-data-loss`.

## Seed data

`prisma/seeds/seed.ts` loads the tables in this order, so each row can refer to rows loaded before it:

1. Attribute tables: colors, patterns, sizes, statuses, breed types, roles, countries, kennel clubs, coats, ears, eyes, heads, legs, tails and bodies
2. Kennel club groups: AKC, ANKC, CKC, FCI, NZKC, KC, UKC and JKC
3. Diseases
4. Breeds, with their aliases and their links to colors, ears, eyes, patterns, tails and diseases
5. Breed media, one row for each image file next to a breed

Each breed is a folder, `prisma/seeds/breeds/<slug>/index.ts`, whose default export holds the breed's data:

```typescript
// prisma/seeds/breeds/shiba-inu/index.ts
export default {
  nameEn: "Shiba Inu",
  nameJa: "柴犬",
  slug: "shiba-inu",
  // ...
};
```

The loader skips folders whose names start with `_`, such as `_example`. To add or edit a breed, follow the [breed seed guide](../prisma/seeds/breeds/README.md).

## Data model

```
Breed
 ├── Size, Country, Role, Coat, Body, Head, Leg, Status, BreedType   (many-to-one)
 ├── one group in each kennel club: AKC, ANKC, CKC, FCI, NZKC, KC, UKC, JKC   (many-to-one)
 ├── Color[], Ear[], Eye[], Pattern[], Tail[], Disease[]   (many-to-many)
 ├── BreedAlias[]   (one-to-many)
 └── BreedMedia[]   (one-to-many, type IMAGE or VIDEO)

KennelClub   (one row per club, with its Country; no relation to Breed)
```
