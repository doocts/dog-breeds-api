import Database from "better-sqlite3";
import { describe, expect, it } from "vitest";
import { orderSeedTables, toSqlValue } from "../seedSql";

describe("orderSeedTables", () => {
  it("skips SQLite and Prisma bookkeeping tables", () => {
    expect(orderSeedTables(["sqlite_sequence", "_prisma_migrations", "Breed"])).toEqual(["Breed"]);
  });
});

describe("toSqlValue", () => {
  /** The value SQLite reads from a rendered literal. */
  const evaluate = (sql: string): unknown => {
    const db = new Database(":memory:");
    try {
      return db.prepare(`SELECT ${sql}`).pluck().get();
    } finally {
      db.close();
    }
  };

  it("renders nulls, booleans and numbers", () => {
    expect(toSqlValue(null)).toBe("NULL");
    expect(toSqlValue(undefined)).toBe("NULL");
    expect(toSqlValue(true)).toBe("1");
    expect(toSqlValue(2.5)).toBe("2.5");
  });

  it.each([
    ["quotes", "it's 'quoted'"],
    ["line breaks, also leading, repeated and trailing", "\na\n\nb\n"],
    ["a backslash followed by n", "C:\\new"],
    ["SQL", "'); DROP TABLE Breed; --\n' || char(10) || '"],
  ])("renders text with %s as a literal that SQLite reads back unchanged", (_label, text) => {
    expect(evaluate(toSqlValue(text))).toBe(text);
  });

  it("turns CRLF and CR line breaks into LF", () => {
    expect(evaluate(toSqlValue("a\r\nb\rc"))).toBe("a\nb\nc");
  });

  it("keeps a text with line breaks on one line of SQL", () => {
    expect(toSqlValue("a\r\nb\nc\rd")).not.toMatch(/[\r\n]/);
  });
});
