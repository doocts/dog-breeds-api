/**
 * generate-init-sql.ts
 *
 * Generates worker/migrations/0001_init.sql from the current Prisma schema.
 * Prepends DROP TABLE IF EXISTS so it can be safely re-applied to an existing D1 database.
 *
 * Usage:
 *   pnpm exec tsx worker/scripts/generate-init-sql.ts
 */

import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { buildD1SqlFile, MIGRATION_FILES } from "./migrations";

const ROOT = path.join(__dirname, "../..");

// Derive DROP statements directly from the generated CREATE TABLE statements so
// the list never gets out of sync when Prisma schema tables change.
// PRAGMA foreign_keys = OFF means order doesn't matter, but we drop implicit
// Many-to-many junction tables first (prefixed "_") as a convention.
function buildDropStatements(createSql: string): string[] {
  const tableNames = [...createSql.matchAll(/^CREATE TABLE "([^"]+)"/gm)].flatMap(
    (m) => m[1] ?? [],
  );
  // Junction tables first, then regular tables (mirrors a safe foreign-key-aware order
  // even though foreign key enforcement is off during the reset).
  const sorted = [
    ...tableNames.filter((t) => t.startsWith("_")),
    ...tableNames.filter((t) => !t.startsWith("_")),
  ];
  return sorted.map((t) => `DROP TABLE IF EXISTS "${t}";`);
}

function main() {
  const createSql = execSync(
    "pnpm exec prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script",
    { cwd: ROOT, encoding: "utf-8" },
  );

  const sql = buildD1SqlFile({
    kind: "init file",
    body: [
      "-- Drop existing tables",
      ...buildDropStatements(createSql),
      "",
      "-- Recreate schema",
      createSql.trim(),
      "",
    ],
  });

  fs.mkdirSync(path.dirname(MIGRATION_FILES.init), { recursive: true });
  fs.writeFileSync(MIGRATION_FILES.init, sql, "utf-8");
  console.log(`✅ Generated: ${MIGRATION_FILES.init}`);
}

main();
