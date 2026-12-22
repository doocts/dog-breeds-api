/**
 * Retries D1 queries that fail because the database is briefly overloaded. A burst of
 * uncached requests (right after a release empties the edge cache, or a crawler) can queue
 * more queries than D1 takes at once; Cloudflare recommends retrying those with backoff.
 * Only that error is retried: a bad query or a missing table fails the same way every time.
 */

/**
 * The start of the messages D1 gives when it sheds load ("D1 DB is overloaded. Requests queued for
 * too long." and "... Too many resources consumed within a 10 second window.").
 */
const OVERLOADED = "D1 DB is overloaded";

/** Attempts in all, the first included. */
const MAX_ATTEMPTS = 4;

/**
 * Waits before the 2nd to 4th attempt; each is stretched by up to half again so retries spread
 * out. D1 counts its limit over a 10-second window, so retries packed into a second only add to
 * the same window; these reach across most of it and, at 5.5 to 8.3 seconds in all, still end
 * well inside a 15-second client timeout.
 */
const BACKOFF_MS = [500, 1_500, 3_500];

/** Whether a text (an error message, or a whole logged report) mentions the overload. */
export function mentionsOverload(text: string): boolean {
  return text.includes(OVERLOADED);
}

function isOverloaded(error: unknown): boolean {
  return error instanceof Error && mentionsOverload(error.message);
}

type Sleep = (ms: number) => Promise<void>;

const sleep: Sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function retryOnOverload<T>(
  run: () => Promise<T>,
  wait: Sleep = sleep,
  random: () => number = Math.random,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (error) {
      if (attempt >= MAX_ATTEMPTS || !isOverloaded(error)) throw error;
      const base = BACKOFF_MS[attempt - 1] ?? BACKOFF_MS[BACKOFF_MS.length - 1] ?? 0;
      await wait(base * (1 + random() / 2));
    }
  }
}

type Options = { wait?: Sleep; random?: () => number };

/**
 * Wraps a D1 database (or session) so every statement it prepares retries its reads and runs
 * on overload. Prisma's D1 adapter only calls prepare().bind() and then raw() or run().
 */
export function withOverloadRetry(db: D1Database, options: Options = {}): D1Database {
  const retry = <T>(run: () => Promise<T>) => retryOnOverload(run, options.wait, options.random);

  const wrapStatement = (statement: D1PreparedStatement): D1PreparedStatement =>
    new Proxy(statement, {
      get(target, property, receiver) {
        const value = Reflect.get(target, property, receiver);
        if (typeof value !== "function") return value;
        if (property === "bind") {
          return (...values: unknown[]) => wrapStatement(target.bind(...values));
        }
        if (
          property === "raw" ||
          property === "all" ||
          property === "first" ||
          property === "run"
        ) {
          return (...args: unknown[]) =>
            retry(() => (value as (...a: unknown[]) => Promise<unknown>).apply(target, args));
        }
        return value.bind(target);
      },
    });

  return new Proxy(db, {
    get(target, property, receiver) {
      const value = Reflect.get(target, property, receiver);
      if (property === "prepare") {
        return (query: string) => wrapStatement(target.prepare(query));
      }
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}
