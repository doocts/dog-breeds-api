/**
 * deploy.ts
 *
 * Deploys the Worker with CACHE_VERSION derived from the committed init SQL, seed SQL
 * and GraphQL schema, so a release that changes data or schema always starts from an
 * empty edge cache instead of the entries cached from the old data.
 * wrangler.toml's CACHE_VERSION is only the local-dev default.
 *
 * The deploy is tagged with the commit as SENTRY_RELEASE. When SENTRY_AUTH_TOKEN, SENTRY_ORG
 * and SENTRY_PROJECT are set, the source maps of the deployed bundle are uploaded to Sentry
 * for that release; without them the deploy goes ahead and nothing is uploaded.
 *
 * Usage (from the repository root): pnpm worker:deploy
 */
import { execFileSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { readCacheVersion } from "./releaseVersion";

const WORKER_DIR = path.join(__dirname, "..");

const run = (args: string[]) =>
  execFileSync("pnpm", ["exec", ...args], {
    cwd: WORKER_DIR,
    stdio: "inherit",
  });

const SENTRY_UPLOAD_VARIABLES = ["SENTRY_AUTH_TOKEN", "SENTRY_ORG", "SENTRY_PROJECT"] as const;

const version = readCacheVersion();
const release = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const bundleDir = fs.mkdtempSync(path.join(os.tmpdir(), "iiinu-api-bundle-"));

try {
  console.log(`>> CACHE_VERSION ${version}, SENTRY_RELEASE ${release}`);
  console.log(">> [1/3] Generating Prisma client...");
  run(["prisma", "generate", "--schema=../prisma/schema.prisma"]);
  console.log(">> [2/3] Deploying to Cloudflare Workers...");
  run([
    "wrangler",
    "deploy",
    "--outdir",
    bundleDir,
    "--var",
    `CACHE_VERSION:${version}`,
    "--var",
    `SENTRY_RELEASE:${release}`,
  ]);

  const missing = SENTRY_UPLOAD_VARIABLES.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    console.log(`>> [3/3] Skipping the Sentry source map upload (${missing.join(", ")} not set).`);
  } else {
    console.log(">> [3/3] Uploading source maps to Sentry...");
    run(["sentry-cli", "sourcemaps", "upload", "--release", release, bundleDir]);
  }
  console.log(">> Deploy complete.");
} finally {
  fs.rmSync(bundleDir, { recursive: true, force: true });
}
