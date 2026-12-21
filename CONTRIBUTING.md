# Contributing to Iiinu Dog Breeds API

This page covers the local setup, the pull request workflow and the code standards.

---

## Getting started

```bash
git clone https://github.com/doocts/iiinu-dog-breeds-api.git
cd iiinu-dog-breeds-api
pnpm install
cp .env.example .env
pnpm prisma:generate
pnpm prisma:push
pnpm prisma:seed
pnpm start:dev
```

See [docs/getting-started.md](./docs/getting-started.md) for the full local setup guide.

---

## Workflow

1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b feat/my-feature
   ```
2. Make your change. Add a test when it catches a realistic bug (see Tests below).
3. Run the same checks as CI before you push:
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm build
   pnpm test
   pnpm test:worker
   ```
4. Open a pull request against `main`. Fill in the template and link the related issues.

---

## Code standards

- **Language**: Write code, comments and commit messages in English.
- **Naming**: Use `camelCase` for variables and functions, `PascalCase` for types, `UPPER_SNAKE_CASE` for constants and `kebab-case` for slugs and file names.
- **Style**: Biome formats the code (`pnpm format`). ESLint and `biome check` lint it (`pnpm lint`). Run `pnpm format` before you commit.
- **Comments**: Write a comment only to explain why the code doesn't take the obvious approach. Don't restate what the code does.
- **Tests**: Write a test when you can name the realistic bug it catches. Test behavior through public entry points, such as a GraphQL request through `app.request()` or an exported helper. You don't need a running server.
- **Two runtimes**: `src/` (Node.js) and `worker/` (Cloudflare Workers) share the GraphQL schema, the resolvers and the server settings in `shared/`. Change them once, in `shared/`. Only code for one runtime goes in `src/` or `worker/src/`: the database client, the response cache and start-up.
- **Schema changes**: After you edit `prisma/schema.prisma`, run `pnpm prisma:generate` at the root and `pnpm --dir worker prisma:generate`. Then update `shared/schema/typeDefs.ts` and the resolvers in `shared/schema/resolvers/`.
- **Master tables**: A table that breeds refer to, such as size, role or country, is one entry in `shared/types/masters.ts`. The GraphQL type, the queries and the resolvers come from that entry. `KennelClub` is the exception. It has no relation to `Breed`, so its type, query and resolver are written by hand. Don't add it to the registry.
- **Relation fields**: A list of breeds resolves each relation once per row. Load related rows through the per-request [DataLoader](https://github.com/graphql/dataloader) loaders in `shared/schema/resolvers/helpers/relations.ts`, made with `requestLoader` (or prefetch them for the whole list), never with one query per row. Give a new foreign key column on `Breed` an `@@index`, because the loaders filter on it.

---

## Breed data

To add or correct a breed, follow the [breed seed guide](./prisma/seeds/breeds/README.md). It describes every field, the allowed master slugs and the steps. Bilingual fields always come in pairs, such as `nameEn` and `nameJa`.

---

## Code of conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md). By taking part, you agree to follow it. Report violations to info@doocts.com.

---

## Reporting issues

- **Bug**: Use the [bug report](.github/ISSUE_TEMPLATE/bug_report.md) template.
- **Feature request**: Use the [feature request](.github/ISSUE_TEMPLATE/feature_request.md) template.
- **Security vulnerability**: Follow [SECURITY.md](./SECURITY.md). Don't open a public issue.
