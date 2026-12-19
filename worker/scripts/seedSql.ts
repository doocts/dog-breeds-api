/** Pure helpers for turning SQLite rows into a D1 seed script. */

/** Tables that belong to SQLite or Prisma rather than to the app's data. */
function isBookkeepingTable(name: string): boolean {
  return name.startsWith("sqlite_") || name === "_prisma_migrations";
}

/**
 * Orders the database's tables for seeding: other tables, then Breed, then the other
 * "Breed*" tables, then implicit many-to-many join tables ("_BreedToX"), alphabetically
 * within each group. The seed runs with foreign keys off, so the order only keeps the
 * file readable; what matters is that every table is included, which is why the list
 * comes from the database instead of being written by hand.
 */
export function orderSeedTables(tableNames: string[]): string[] {
  const tables = tableNames.filter((name) => !isBookkeepingTable(name));
  const rank = (name: string) => {
    if (name.startsWith("_")) return 3;
    if (name === "Breed") return 1;
    if (name.startsWith("Breed")) return 2;
    return 0;
  };
  return [...tables].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

/**
 * Renders a SQLite value as a SQL expression on one line. A line break becomes char(10):
 * SQLite has no escape for it inside a string and would keep a "\n" as two characters.
 */
export function toSqlValue(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "boolean") return value ? "1" : "0";
  if (typeof value === "number") return String(value);
  return String(value)
    .split(/\r\n|\r|\n/)
    .map((line) => `'${line.replace(/'/g, "''")}'`)
    .join(" || char(10) || ");
}

/** One INSERT OR REPLACE statement for a row. */
export function toInsertSql(table: string, row: Record<string, unknown>): string {
  const cols = Object.keys(row)
    .map((c) => `"${c}"`)
    .join(", ");
  const vals = Object.values(row).map(toSqlValue).join(", ");
  return `INSERT OR REPLACE INTO "${table}" (${cols}) VALUES (${vals});`;
}
