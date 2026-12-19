/** The committed SQL files that build the D1 database, and the frame they share. */
import * as path from "path";

const MIGRATIONS_DIR = path.join(__dirname, "..", "migrations");

export const MIGRATION_FILES = {
  /** Creates the _meta table that records which data version D1 holds. */
  meta: path.join(MIGRATIONS_DIR, "0000_meta.sql"),
  /** Drops and recreates every table (generate-init-sql.ts). */
  init: path.join(MIGRATIONS_DIR, "0001_init.sql"),
  /** Inserts every row of the local SQLite database (generate-seed-sql.ts). */
  seed: path.join(MIGRATIONS_DIR, "0002_seed.sql"),
};

type D1SqlFile = {
  /** What the file is, as in "seed file". */
  kind: string;
  /** Further comment lines, such as where the data came from. */
  notes?: string[];
  /** Statements to run with foreign key checks deferred. */
  body: string[];
};

/** A generated D1 SQL file: header comments, the foreign key pragmas, then the statements. */
export function buildD1SqlFile({ kind, notes = [], body }: D1SqlFile): string {
  return [
    `-- Auto-generated ${kind} for Cloudflare D1`,
    ...notes,
    "",
    "PRAGMA foreign_keys = OFF;",
    // D1 runs a file in one transaction, where foreign_keys = OFF is ignored. Deferring
    // the checks to commit lets tables drop and rows load in any order.
    "PRAGMA defer_foreign_keys = ON;",
    "",
    ...body,
    "PRAGMA foreign_keys = ON;",
  ].join("\n");
}
