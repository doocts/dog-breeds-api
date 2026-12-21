# Getting started

This guide sets up the API on your machine. You run it on Node.js with a local SQLite database, directly or in Docker, and you can also run the Cloudflare Worker with a local D1 database.

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | 26 or later (the version in `.nvmrc`) |
| pnpm | The version in the `packageManager` field of `package.json` |
| Git | Any |

If you use [nvm](https://github.com/nvm-sh/nvm), switch to the version in `.nvmrc`:

```bash
nvm use
```

Node.js 25 and later don't include corepack. Install pnpm with `npm install --global corepack && corepack enable`, or follow [pnpm's installation guide](https://pnpm.io/installation).

## Install

```bash
git clone https://github.com/doocts/iiinu-dog-breeds-api.git
cd iiinu-dog-breeds-api
pnpm install
```

## Set the environment variables

```bash
cp .env.example .env
```

The defaults work as they are. `DATABASE_URL` points at `prisma/dev.db`, and `PORT` is `3000`.

## Set up the database

```bash
pnpm prisma:generate   # Generate the Prisma client
pnpm prisma:push       # Create the tables from the schema
pnpm prisma:seed       # Load the seed data
```

The seed loads every breed in `prisma/seeds/breeds/` and takes about half a minute.

## Start the server

```bash
pnpm start:dev
```

The server listens on `http://localhost:3000` and restarts when you change a file. Open `http://localhost:3000/graphql` in a browser for the playground, and run this query to check it:

```graphql
query {
  breeds(locale: "en", filter: "Shiba") {
    name
    description
  }
}
```

## Run with Docker

If you'd rather not install Node.js and pnpm, run the server in a container. You need Docker with Compose.

```bash
docker compose up
```

The first run builds the image. Each start creates the tables and seeds the database, which takes about a minute, and then the server listens on `http://localhost:3000`, reachable from your machine only. It restarts when you change a file.

The container gets its settings from `docker-compose.yml`, so you don't need a `.env` file, and it can't read one you have. Its database lives inside the container and is seeded from your checkout, so a change to the schema or the seed data takes effect on the next `docker compose up`. To start from an empty database, remove the container first:

```bash
docker compose down
```

After you change the dependencies, rebuild the image with `docker compose build`.

This setup is for local development. Production runs on Cloudflare Workers.

## Run the Worker locally

Production runs on Cloudflare Workers with D1. To try the same code locally, load the committed SQL into a local D1 database, then start Wrangler:

```bash
pnpm exec tsx worker/scripts/sync-d1.ts   # Load worker/migrations into a local D1
pnpm worker:dev                           # http://localhost:8787/graphql
```

The local D1 database lives in `worker/.wrangler/`, which Git ignores. You don't need a Cloudflare account for these steps. After you change the seed data, run `pnpm worker:generate` to rewrite the SQL in `worker/migrations/`, then sync again.

## Project structure

```
.
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── dev.db               # Local SQLite database (ignored by Git)
│   └── seeds/
│       ├── seed.ts          # Seed entry point
│       └── breeds/          # One folder per breed
├── shared/                  # Code both runtimes use
│   ├── http/                # GraphQL server, query limits, cache rules
│   ├── schema/
│   │   ├── typeDefs.ts      # GraphQL type definitions
│   │   └── resolvers/       # GraphQL resolvers
│   ├── types/               # Domain types and the master table registry
│   └── utils/               # Locale and field selection helpers
├── src/                     # Node.js runtime (local development)
│   ├── main.ts              # Server entry point
│   ├── app.ts               # Hono app
│   ├── config/              # Environment variables
│   ├── middleware/          # Response cache
│   └── services/            # Prisma client
├── worker/                  # Cloudflare Workers runtime (production)
│   ├── src/                 # Worker entry point, D1 client, monitoring
│   ├── scripts/             # SQL generation, D1 sync, deploy
│   └── migrations/          # Generated schema and seed SQL
└── script/                  # Seed validation and documentation helpers
```

## Next steps

- [API reference](./api.md): every type and query, with examples
- [Database](./database.md): reset the local database and add seed data
- [Contributing](../CONTRIBUTING.md): workflow and checks
