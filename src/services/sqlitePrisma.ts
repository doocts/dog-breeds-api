import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";

/** Default SQLite database used by local development, seeding and scripts. */
const DEFAULT_SQLITE_URL = "file:./prisma/dev.db";

/** Prisma client for the local SQLite database (Node runtime, seeds and scripts). */
export function createSqlitePrisma(url: string = DEFAULT_SQLITE_URL): PrismaClient {
  const adapter = new PrismaBetterSqlite3({ url });
  return new PrismaClient({ adapter });
}
