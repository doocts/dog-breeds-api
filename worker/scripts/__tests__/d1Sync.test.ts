import Database from "better-sqlite3";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { applySync, type D1Client } from "../d1Sync";
import { MIGRATION_FILES } from "../migrations";
import { readDataVersion } from "../releaseVersion";

/**
 * A D1 stand-in over SQLite. Like wrangler's `d1 execute --file`, each file runs in one
 * transaction, and only what it commits is visible to readers.
 */
const createLocalD1 = () => {
  const db = new Database(":memory:");
  const visibleBreedCounts: number[] = [];
  const breedCount = (): number | null => {
    try {
      return db.prepare(`SELECT COUNT(*) FROM "Breed"`).pluck().get() as number;
    } catch {
      return null;
    }
  };
  const run = (sql: string) => {
    db.exec("BEGIN");
    try {
      db.exec(sql);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    const count = breedCount();
    if (count !== null) visibleBreedCounts.push(count);
  };
  const client: D1Client = {
    executeFile: (file) => run(fs.readFileSync(file, "utf-8")),
    readDataVersion: () =>
      readDataVersion(() => {
        const rows = db.prepare(`SELECT value FROM _meta WHERE key = 'dataVersion'`).all();
        return JSON.stringify([{ results: rows }]);
      }),
  };
  return { client, breedCount, visibleBreedCounts };
};

const INIT = `DROP TABLE IF EXISTS "Breed";\nCREATE TABLE "Breed" ("slug" TEXT PRIMARY KEY NOT NULL);\n`;
const SEED = `INSERT INTO "Breed" ("slug") VALUES ('akita'), ('shiba');\n`;

let dir: string;
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "d1-sync-test-"));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const release = (seed: string) => {
  const write = (name: string, content: string) => {
    const file = path.join(dir, name);
    fs.writeFileSync(file, content);
    return file;
  };
  return {
    meta: MIGRATION_FILES.meta,
    init: write("init.sql", INIT),
    seed: write("seed.sql", seed),
  };
};

describe("applySync", () => {
  it("records the data version once the data is loaded", () => {
    const d1 = createLocalD1();
    applySync(d1.client, "aaaa", release(SEED));
    expect(d1.client.readDataVersion()).toBe("aaaa");
    expect(d1.breedCount()).toBe(2);
  });

  // The running Worker reads D1 throughout a release and caches what it reads for days, so
  // an empty Breed table must never be visible between the reset and the load.
  it("never lets a reader see the tables emptied by the schema reset", () => {
    const d1 = createLocalD1();
    applySync(d1.client, "aaaa", release(SEED));
    d1.visibleBreedCounts.length = 0;

    applySync(d1.client, "bbbb", release(`${SEED}INSERT INTO "Breed" ("slug") VALUES ('pug');\n`));

    expect(d1.visibleBreedCounts).not.toContain(0);
    expect(d1.breedCount()).toBe(3);
  });

  // A release skips the sync when D1 already claims its version, and the running Worker
  // keeps serving whatever D1 holds, so a failed load must not leave the new version behind
  // or take the old data away.
  it("keeps the old data and claims no new data version when the load fails part-way", () => {
    const d1 = createLocalD1();
    applySync(d1.client, "aaaa", release(SEED));

    expect(() =>
      applySync(d1.client, "bbbb", release(`${SEED}INSERT INTO "NoSuchTable" VALUES (1);\n`)),
    ).toThrow();

    expect(d1.breedCount()).toBe(2);
    expect(d1.client.readDataVersion()).not.toBe("bbbb");
  });

  it("refuses to record a data version for a load that left no breeds", () => {
    const d1 = createLocalD1();
    expect(() => applySync(d1.client, "aaaa", release(""))).toThrow(/dataVersion/);
    expect(d1.client.readDataVersion()).toBeNull();
  });

  // Otherwise re-releasing the old version would skip the sync and leave D1 empty.
  it("drops the old data version when a load that left no breeds replaces its data", () => {
    const d1 = createLocalD1();
    applySync(d1.client, "aaaa", release(SEED));

    expect(() => applySync(d1.client, "bbbb", release(""))).toThrow(/dataVersion/);

    expect(d1.breedCount()).toBe(0);
    expect(d1.client.readDataVersion()).toBeNull();
  });
});
