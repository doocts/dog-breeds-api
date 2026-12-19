/** The steps sync-d1.ts runs against D1, apart from wrangler so that they can be tested. */
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { MIGRATION_FILES } from "./migrations";

/** One D1 database, as `wrangler d1 execute` reaches it: each file runs as one transaction. */
export type D1Client = {
  executeFile: (file: string) => void;
  /** The stored dataVersion, or null on a first run (see readDataVersion). */
  readDataVersion: () => string | null;
};

type SyncFiles = Pick<typeof MIGRATION_FILES, "meta" | "init" | "seed">;

// The version is written into SQL below, so it must stay a plain hex hash.
const VERSION_PATTERN = /^[0-9a-f]+$/;

/**
 * Recreates the schema, loads the data and records `version` as D1's dataVersion.
 *
 * The reset, the load and the version change go to D1 as one file, which D1 runs as one
 * transaction: readers see the old data or the new, never the emptied tables between them,
 * and a failed load leaves the old data and its version in place. Inside that transaction
 * the old version is removed and the new one is written only when the load left breeds
 * behind, so a load that empties D1 never keeps a version a later release would skip on.
 */
export function applySync(d1: D1Client, version: string, files: SyncFiles = MIGRATION_FILES) {
  if (!VERSION_PATTERN.test(version)) throw new Error(`Invalid data version: ${version}`);

  console.log("[1/3] Ensuring the meta table...");
  d1.executeFile(files.meta);

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "iiinu-d1-sync-"));
  try {
    const release = path.join(workDir, "release.sql");
    fs.writeFileSync(
      release,
      [
        fs.readFileSync(files.init, "utf-8"),
        fs.readFileSync(files.seed, "utf-8"),
        `DELETE FROM _meta WHERE key = 'dataVersion';`,
        `INSERT INTO _meta (key, value) SELECT 'dataVersion', '${version}' WHERE EXISTS (SELECT 1 FROM "Breed");`,
        "",
      ].join("\n"),
    );
    console.log("[2/3] Recreating the schema and loading the data in one transaction...");
    d1.executeFile(release);
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }

  console.log("[3/3] Checking dataVersion...");
  const stored = d1.readDataVersion();
  if (stored !== version)
    throw new Error(
      `dataVersion is ${stored ?? "not set"} after the load, not ${version}: the load left no breeds.`,
    );
}
