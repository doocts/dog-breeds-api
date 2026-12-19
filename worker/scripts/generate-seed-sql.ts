/**
 * generate-seed-sql.ts
 *
 * Reads the existing SQLite dev.db and generates a D1-compatible SQL seed file.
 * Output: worker/migrations/0002_seed.sql
 *
 * Usage:
 *   pnpm exec tsx worker/scripts/generate-seed-sql.ts
 */

import Database from "better-sqlite3";
import * as fs from "fs";
import * as path from "path";
import { buildD1SqlFile, MIGRATION_FILES } from "./migrations";
import { orderSeedTables, toInsertSql } from "./seedSql";

// Resolves the SQLite file from DATABASE_URL. A relative path may be written from the
// repository root or from prisma/ (where Prisma once resolved it), so the existing one wins.
function resolveDbPath(): string {
  const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
  const filePath = url.replace(/^file:/, "");
  if (path.isAbsolute(filePath)) return filePath;
  const fromRoot = path.resolve(process.cwd(), filePath);
  const fromPrisma = path.resolve(process.cwd(), "prisma", filePath);
  return [fromRoot, fromPrisma].find((candidate) => fs.existsSync(candidate)) ?? fromRoot;
}

const DB_PATH = resolveDbPath();

function main() {
  if (!fs.existsSync(DB_PATH)) {
    console.error(`❌ DB not found: ${DB_PATH}`);
    console.error("   Run: pnpm prisma:seed");
    process.exit(1);
  }

  const db = new Database(DB_PATH, { readonly: true });
  const tables = orderSeedTables(
    (
      db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as {
        name: string;
      }[]
    ).map((row) => row.name),
  );

  const lines: string[] = [];

  let totalRows = 0;

  for (const table of tables) {
    const rows = db.prepare(`SELECT * FROM "${table}"`).all() as Record<string, unknown>[];

    if (rows.length === 0) {
      console.log(`  ⚠️  ${table}: 0 rows (skipped)`);
      continue;
    }

    lines.push(`-- ${table} (${rows.length} rows)`);
    for (const row of rows) {
      lines.push(toInsertSql(table, row));
    }
    lines.push("");

    totalRows += rows.length;
    console.log(`  ✅ ${table}: ${rows.length} rows`);
  }

  const sql = buildD1SqlFile({
    kind: "seed file",
    notes: ["-- Source: prisma/dev.db"],
    body: lines,
  });
  fs.mkdirSync(path.dirname(MIGRATION_FILES.seed), { recursive: true });
  fs.writeFileSync(MIGRATION_FILES.seed, sql, "utf-8");

  db.close();

  console.log("");
  console.log(`✅ Generated: ${MIGRATION_FILES.seed}`);
  console.log(`   Total rows: ${totalRows}`);
  console.log("");
  console.log("Next steps:");
  console.log("  # Apply to the local D1");
  console.log("  cd worker && wrangler d1 execute DB --file=migrations/0002_seed.sql --local");
  console.log("");
  console.log("  # Apply to the production D1");
  console.log("  cd worker && wrangler d1 execute DB --file=migrations/0002_seed.sql --remote");
}

main();
