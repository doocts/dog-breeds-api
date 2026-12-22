import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@prisma/client";
import { withOverloadRetry } from "./d1Retry";
import { referenceCacheExtension, referenceCacheFor } from "./referenceCache";

/**
 * A Prisma client that reads through a D1 session, so queries go to the nearest read replica
 * when read replication is on (and to the primary when it is off). The API never writes, so
 * no bookmark has to carry over between requests. Queries that hit a briefly overloaded
 * database are retried (d1Retry.ts), and the reference tables are read from memory once read
 * (referenceCache.ts) for as long as `cacheVersion`, the data version, stays the same.
 */
export function createPrisma(db: D1Database, cacheVersion: string): PrismaClient {
  // The adapter is typed for D1Database but only calls prepare(), which a session has too.
  const session = db.withSession("first-unconstrained") as unknown as D1Database;
  const prisma = new PrismaClient({ adapter: new PrismaD1(withOverloadRetry(session)) });
  // The extended client keeps PrismaClient's model methods; only its static type differs.
  return prisma.$extends(
    referenceCacheExtension(referenceCacheFor(cacheVersion)),
  ) as unknown as PrismaClient;
}
