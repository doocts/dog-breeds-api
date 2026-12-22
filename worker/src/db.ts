import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@prisma/client";
import { withOverloadRetry } from "./d1Retry";

/**
 * A Prisma client that reads through a D1 session, so queries go to the nearest read replica
 * when read replication is on (and to the primary when it is off). The API never writes, so
 * no bookmark has to carry over between requests. Queries that hit a briefly overloaded
 * database are retried (d1Retry.ts).
 */
export function createPrisma(db: D1Database): PrismaClient {
  // The adapter is typed for D1Database but only calls prepare(), which a session has too.
  const session = db.withSession("first-unconstrained") as unknown as D1Database;
  return new PrismaClient({ adapter: new PrismaD1(withOverloadRetry(session)) });
}
