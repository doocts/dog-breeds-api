import { describe, expect, it, vi } from "vitest";
import { withOverloadRetry } from "../d1Retry";

const OVERLOADED = new Error("D1_ERROR: D1 DB is overloaded. Requests queued for too long.");

/** A D1 database whose statements answer raw() from the given script, one entry per call. */
function fakeDatabase(script: Array<Error | unknown[]>) {
  const raw = vi.fn(async () => {
    const next = script.shift();
    if (next instanceof Error) throw next;
    return next;
  });
  const statement = { bind: () => statement, raw };
  const db = { prepare: () => statement } as unknown as D1Database;
  const waits: number[] = [];
  const wait = async (ms: number) => {
    waits.push(ms);
  };
  return { db: withOverloadRetry(db, { wait, random: () => 0 }), raw, waits };
}

const read = (db: D1Database) => db.prepare("SELECT 1").bind(1).raw({ columnNames: true });

describe("withOverloadRetry", () => {
  it("answers a read that succeeds after D1 was overloaded twice", async () => {
    const { db, raw } = fakeDatabase([OVERLOADED, OVERLOADED, [["id"], [1]]]);
    await expect(read(db)).resolves.toEqual([["id"], [1]]);
    expect(raw).toHaveBeenCalledTimes(3);
  });

  it("waits longer before each retry, so an overloaded D1 can recover", async () => {
    const { db, waits } = fakeDatabase([OVERLOADED, OVERLOADED, OVERLOADED, [["id"], [1]]]);
    await read(db);
    expect(waits).toEqual([500, 1_500, 3_500]);
  });

  it("gives up after four overloaded attempts and passes the error on", async () => {
    const { db, raw } = fakeDatabase([
      OVERLOADED,
      OVERLOADED,
      OVERLOADED,
      OVERLOADED,
      [["id"], [1]],
    ]);
    await expect(read(db)).rejects.toBe(OVERLOADED);
    expect(raw).toHaveBeenCalledTimes(4);
  });

  it("does not retry other errors, which would fail the same way again", async () => {
    const noTable = new Error("D1_ERROR: no such table: Breed");
    const { db, raw } = fakeDatabase([noTable, [["id"], [1]]]);
    await expect(read(db)).rejects.toBe(noTable);
    expect(raw).toHaveBeenCalledTimes(1);
  });
});
