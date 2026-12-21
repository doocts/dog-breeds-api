![Iiinu API](./docs/logo.png)

<h1 align="center">Iiinu GraphQL API</h1>

<p align="center"><em>A public GraphQL API for dog breed data in English and Japanese.</em></p>

<div align="center">

[![Deploy](https://github.com/doocts/iiinu-dog-breeds-api/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/doocts/iiinu-dog-breeds-api/actions/workflows/deploy.yml)
[![Stars](https://img.shields.io/github/stars/doocts/iiinu-dog-breeds-api?style=flat-square)](https://github.com/doocts/iiinu-dog-breeds-api/stargazers)
[![Fork](https://img.shields.io/github/forks/doocts/iiinu-dog-breeds-api?style=flat-square)](https://github.com/doocts/iiinu-dog-breeds-api/fork)
[![Issues](https://img.shields.io/github/issues/doocts/iiinu-dog-breeds-api?style=flat-square)](https://github.com/doocts/iiinu-dog-breeds-api/issues/new)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg?style=flat-square)](./CODE_OF_CONDUCT.md)

</div>

## Overview

The Iiinu GraphQL API serves structured data on more than 1,000 dog breeds in English and Japanese. [iiinu.io](https://iiinu.io) is a demo site built on it.

The endpoint is `https://api.iiinu.io/graphql`. Open it in a browser for an interactive playground.

## Stack

| Layer | Technology |
|---|---|
| Runtime | [Hono](https://hono.dev/) on Node.js (local) and Cloudflare Workers (production) |
| GraphQL | [GraphQL Yoga](https://the-guild.dev/graphql/yoga-server) + [@graphql-tools/schema](https://the-guild.dev/graphql/tools) |
| ORM | [Prisma](https://www.prisma.io/) |
| Database | SQLite (local) and [Cloudflare D1](https://developers.cloudflare.com/d1/) (production) |

## Quick start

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

Then open the playground at `http://localhost:3000/graphql`. For the full setup, see [docs/getting-started.md](./docs/getting-started.md).

## Example query

```graphql
query {
  breeds(locale: "en", filter: "Shiba") {
    name
    description
    country { name }
    colors { edges { node { name } } }
  }
}
```

For every type and query, see the [API reference](./docs/api.md).

## Documentation

| Document | Description |
|---|---|
| [Getting started](./docs/getting-started.md) | Run the API and the Worker on your machine |
| [Database](./docs/database.md) | Reset and seed the local database |
| [API reference](./docs/api.md) | GraphQL types, queries and examples |
| [Contributing](./CONTRIBUTING.md) | Workflow, checks and code standards |

## Commands

```bash
pnpm start:dev          # Start the local server and restart it on changes
pnpm prisma:generate    # Generate the Prisma client
pnpm prisma:push        # Apply the schema to the local database
pnpm prisma:seed        # Load the seed data
pnpm prisma:reset       # Delete the local database, then push and seed again
pnpm lint               # ESLint and biome check
pnpm typecheck          # Type-check the Node side and the Worker
pnpm test               # Vitest (Node)
pnpm test:worker        # Vitest in workerd with a local D1
```

## License

[MIT](./LICENSE)
