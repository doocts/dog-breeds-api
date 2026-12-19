import type { LookupArgs } from "./delegates";

/** How much of a client-supplied slug a log line keeps. */
const LOGGED_SLUG_MAX_LENGTH = 100;

/**
 * Runs a database read and, if it fails, logs `message` with `context` before rethrowing,
 * so the error still reaches the client as a GraphQL error. The Worker forwards these logs
 * to Sentry, which groups issues by `message`, so keep each message stable.
 */
export const logFailure = async <T>(
  message: string,
  context: Record<string, unknown>,
  read: () => Promise<T>,
): Promise<T> => {
  try {
    return await read();
  } catch (error) {
    console.error(message, { ...context, error });
    throw error;
  }
};

/** The arguments of a failed id-or-slug lookup, safe to log. */
export const lookupLogContext = ({ id, slug }: LookupArgs) => ({
  id: id ?? null,
  slug: slug?.slice(0, LOGGED_SLUG_MAX_LENGTH) ?? null,
});
