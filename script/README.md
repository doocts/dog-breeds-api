# script/

Run these scripts from the repository root.

| Script | What it does |
|---|---|
| [validate_seed_literal.mjs](#validate_seed_literalmjs) | Checks that a breed seed file contains data only |
| [gen-country-readme-table.ts](#gen-country-readme-tablets) | Regenerates the country table in the breed seed guide |

You add or edit a breed by hand. See [prisma/seeds/breeds/README.md](../prisma/seeds/breeds/README.md).

## validate_seed_literal.mjs

The seed loader runs breed seed files as code, so a file must contain data only. This script checks that a file holds only `export default { ... }` or `export const x = { ... }` object literals. Values can be strings, numbers, booleans, null, arrays and nested objects. It also checks that slug and `fciNumber` values are well formed. `prisma/seeds/__tests__/seed-integrity.test.ts` runs it over every committed breed.

```bash
node script/validate_seed_literal.mjs prisma/seeds/breeds/akita/index.ts
```

## gen-country-readme-table.ts

This script regenerates the country table in [prisma/seeds/breeds/README.md](../prisma/seeds/breeds/README.md) from `prisma/seeds/country.ts`. The table sits between the `COUNTRY_SLUG_TABLE_START` and `COUNTRY_SLUG_TABLE_END` comments. Run it after you change the country master.

```bash
pnpm exec tsx script/gen-country-readme-table.ts
```
