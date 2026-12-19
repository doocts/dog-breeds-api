/**
 * Version helpers for the release scripts (sync-d1.ts, deploy.ts). They read files but never
 * run wrangler, so they can be unit-tested.
 */
import { createHash } from "crypto";
import * as fs from "fs";
import * as path from "path";
import { MIGRATION_FILES } from "./migrations";

const REPO_ROOT = path.join(__dirname, "..", "..");

/** Source trees whose code decides what a response looks like (schema, resolvers, HTTP layer). */
const CODE_DIRS = ["shared", "worker/src"];

type CacheVersionInputs = { init: string; seed: string; code: string };

/** First 16 hex characters of the content's sha256: the form both versions take. */
const shortHash = (content: string): string =>
  createHash("sha256").update(content).digest("hex").slice(0, 16);

/**
 * Response-cache version: first 16 hex chars of sha256(init SQL + seed SQL + response code).
 * Derived from committed files, so every release that changes data, schema, resolvers or
 * the HTTP layer orphans the edge cache without editing wrangler.toml.
 */
export const computeCacheVersion = ({ init, seed, code }: CacheVersionInputs): string =>
  shortHash(init + seed + code);

/** Repository-relative .ts files under CODE_DIRS, excluding tests, in a stable order. */
export const listCodeInputs = (): string[] => {
  const files: string[] = [];
  const walk = (rel: string) => {
    for (const entry of fs.readdirSync(path.join(REPO_ROOT, rel), {
      withFileTypes: true,
    })) {
      const child = `${rel}/${entry.name}`;
      if (entry.isDirectory()) {
        if (entry.name !== "__tests__" && entry.name !== "node_modules") walk(child);
      } else if (/\.ts$/.test(entry.name) && !/\.(test|spec)\.ts$/.test(entry.name)) {
        files.push(child);
      }
    }
  };
  CODE_DIRS.forEach(walk);
  return files.sort();
};

/** computeCacheVersion over the files in the working tree. */
export const readCacheVersion = (): string =>
  computeCacheVersion({
    init: fs.readFileSync(MIGRATION_FILES.init, "utf-8"),
    seed: fs.readFileSync(MIGRATION_FILES.seed, "utf-8"),
    code: listCodeInputs()
      .map((file) => `${file}\n${fs.readFileSync(path.join(REPO_ROOT, file), "utf-8")}`)
      .join("\n"),
  });

/**
 * The data version of the committed init and seed SQL: what D1's _meta.dataVersion holds
 * once sync-d1.ts has applied them. The formula must not change, or every D1 would look
 * out of date and be rebuilt.
 */
export const readLocalDataVersion = (): string =>
  shortHash(
    fs.readFileSync(MIGRATION_FILES.init, "utf-8") + fs.readFileSync(MIGRATION_FILES.seed, "utf-8"),
  );

/** Reading the D1 data version failed for a reason other than a first run. */
export class D1VersionLookupError extends Error {
  override name = "D1VersionLookupError";
}

const MISSING_META_TABLE = /no such table:\s*"?_meta"?/i;

/** Everything an execSync failure printed, for classifying it. */
const failureOutput = (error: unknown): string => {
  const e = error as { message?: unknown; stdout?: unknown; stderr?: unknown };
  return [e?.message, e?.stdout, e?.stderr]
    .map((part) => (part == null ? "" : String(part)))
    .join("\n");
};

/**
 * Reads `dataVersion` from D1's `_meta` table using `runQuery` (a wrangler
 * `d1 execute --json` call). Returns null only for a genuine first run (no `_meta`
 * table or no row); any other failure (auth, network, missing wrangler, unparseable
 * output) throws, so the caller never proceeds to the destructive DROP on a guess.
 */
export const readDataVersion = (runQuery: () => string): string | null => {
  let stdout: string;
  try {
    stdout = runQuery();
  } catch (error) {
    const output = failureOutput(error);
    if (MISSING_META_TABLE.test(output)) return null;
    const firstLine =
      output
        .split("\n")
        .map((line) => line.trim())
        .find(Boolean) ?? "unknown error";
    throw new D1VersionLookupError(
      `Could not read dataVersion from D1 (${firstLine}). Aborting before any change.`,
    );
  }
  let rows: unknown;
  try {
    rows = (JSON.parse(stdout) as Array<{ results?: unknown }>)?.[0]?.results;
  } catch {
    throw new D1VersionLookupError(
      "Could not parse the dataVersion query output from wrangler. Aborting before any change.",
    );
  }
  if (!Array.isArray(rows))
    throw new D1VersionLookupError(
      "Unexpected dataVersion query output from wrangler. Aborting before any change.",
    );
  const value = (rows[0] as { value?: unknown } | undefined)?.value;
  return typeof value === "string" ? value : null;
};
