/**
 * sync-d1.ts
 *
 * Compares the local SQL files (the source of truth) with the dataVersion stored in D1,
 * and recreates the schema and reseeds only when they differ.
 *
 * Usage:
 *   tsx worker/scripts/sync-d1.ts --remote           # Sync the production D1 (if it differs)
 *   tsx worker/scripts/sync-d1.ts --remote --dry-run # Only report the difference
 *   tsx worker/scripts/sync-d1.ts --remote --yes     # Skip the confirmation prompt
 *   tsx worker/scripts/sync-d1.ts                    # Sync the local D1
 *
 * Production releases always go through `pnpm worker:release` (sync, then deploy.ts).
 * The reset and the load run as one transaction (d1Sync.ts), so the running Worker never
 * reads, or caches, the emptied tables between them.
 */

import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import * as readline from "readline";
import { applySync, type D1Client } from "./d1Sync";
import { MIGRATION_FILES } from "./migrations";
import { readDataVersion, readLocalDataVersion } from "./releaseVersion";

const WORKER_DIR = path.join(__dirname, "..");

function wranglerExec(cmd: string, opts: { json?: boolean } = {}): string {
  const full = `pnpm exec wrangler ${cmd}${opts.json ? " --json" : ""}`;
  // JSON queries capture stderr so a failure can be classified (readDataVersion).
  return execSync(full, {
    cwd: WORKER_DIR,
    encoding: "utf-8",
    // `d1 execute --file` prints a large report; the default 1 MiB buffer overflows (ENOBUFS).
    maxBuffer: 64 * 1024 * 1024,
    stdio: opts.json ? ["ignore", "pipe", "pipe"] : ["ignore", "pipe", "inherit"],
  });
}

function createD1Client(flag: string): D1Client {
  return {
    executeFile: (file) =>
      wranglerExec(`d1 execute DB ${flag} --file=${path.relative(WORKER_DIR, file)}`),
    // null only when _meta or its row is missing (the first sync). Authentication, network
    // and other failures throw, so the sync never goes on to DROP tables on a guess.
    readDataVersion: () =>
      readDataVersion(() =>
        wranglerExec(
          `d1 execute DB ${flag} --command "SELECT value FROM _meta WHERE key = 'dataVersion'"`,
          { json: true },
        ),
      ),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const isRemote = args.includes("--remote");
  const isDryRun = args.includes("--dry-run");
  const skipConfirm = args.includes("--yes");

  const flag = isRemote ? "--remote" : "--local";
  const target = isRemote ? "production D1 (--remote)" : "local D1 (--local)";

  for (const file of Object.values(MIGRATION_FILES)) {
    if (!fs.existsSync(file)) {
      console.error(`❌ File not found: ${file}`);
      console.error(`   Run pnpm worker:generate first.`);
      process.exit(1);
    }
  }

  const d1 = createD1Client(flag);
  const localVersion = readLocalDataVersion();
  const remoteVersion = d1.readDataVersion();

  console.log(`Target        : ${target}`);
  console.log(`Local version : ${localVersion}`);
  console.log(`DB version    : ${remoteVersion ?? "(not set, first sync)"}`);
  console.log("");

  if (localVersion === remoteVersion) {
    console.log("✅ No changes. Skipping the sync.");
    return;
  }

  const isFirstTime = remoteVersion === null;
  console.log(
    isFirstTime ? "🆕 Running the first-time setup." : "⚠️  The data differs. A sync is needed.",
  );
  console.log("");
  console.log("Plan:");
  console.log("  [1/3] 0000_meta.sql  — ensure the meta table");
  console.log("  [2/3] in one transaction:");
  console.log("        0001_init.sql  — recreate the schema (DROPs existing tables)");
  console.log("        0002_seed.sql  — load the data");
  console.log(`        replace dataVersion with ${localVersion} if breeds were loaded`);
  console.log("  [3/3] check dataVersion");
  console.log("");

  if (isDryRun) {
    console.log("🔍 Dry run: nothing was executed.");
    return;
  }

  if (isRemote && !skipConfirm) {
    const confirmed = await confirm(
      "This overwrites all data in the production D1. Continue? (yes/N): ",
    );
    if (!confirmed) {
      console.log("Aborted.");
      process.exit(0);
    }
  }

  applySync(d1, localVersion);

  console.log("");
  console.log(`✅ Sync complete (dataVersion: ${localVersion})`);
}

function confirm(question: string): Promise<boolean> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === "yes");
    });
  });
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
