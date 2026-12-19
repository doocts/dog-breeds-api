import {
  type CloudflareOptions,
  captureConsoleIntegration,
  type ErrorEvent,
} from "@sentry/cloudflare";
import { mentionsOverload } from "./d1Retry";

/** The Worker bindings (variables and secrets) the error reporting reads. All are optional. */
export type MonitoringBindings = {
  /** Sentry DSN. Without it nothing is sent, which is the case for local development and forks. */
  SENTRY_DSN?: string;
  /** The Sentry environment, such as "production" or "staging". */
  SENTRY_ENVIRONMENT?: string;
  /** The deployed commit, set by scripts/deploy.ts; matches the source maps uploaded for it. */
  SENTRY_RELEASE?: string;
};

/**
 * Sentry options for the Worker: errors only, no tracing and no personal data. The app catches
 * its own failures and logs them with console.error (see createGraphqlApp), so those lines are what
 * gets sent. Of the request, only the method, the path and the User-Agent are kept.
 */
export function sentryOptions(bindings: MonitoringBindings): CloudflareOptions {
  const dsn = bindings.SENTRY_DSN || undefined;
  return {
    dsn,
    enabled: dsn !== undefined,
    environment: bindings.SENTRY_ENVIRONMENT || "production",
    release: bindings.SENTRY_RELEASE || undefined,
    tracesSampleRate: 0,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: { request: { allow: ["User-Agent"] }, response: false },
      httpBodies: [],
      urlQueryParams: false,
    },
    integrations: [captureConsoleIntegration({ levels: ["error"] })],
    // The resolvers log { context, error }; at the default depth of 3 the error inside the
    // console arguments is cut to "[PrismaClientKnownRequestError]" and its message is lost.
    normalizeDepth: 5,
    beforeSend: groupOverloads,
    // Breadcrumbs would carry every console line and every request the Worker made.
    beforeBreadcrumb: () => null,
  };
}

/** One Sentry issue for every report of an overloaded D1, whichever route it was logged by. */
export const D1_OVERLOADED_FINGERPRINT = ["d1-overloaded"];

/**
 * A single overload is reported several times (the D1 adapter's own log, GraphQL Yoga's log of
 * the failed field for each model, the resolver's lookup log), and each would open an issue of
 * its own. They are grouped under one fingerprint so a burst reads as one incident.
 */
export function groupOverloads(event: ErrorEvent): ErrorEvent {
  const text = JSON.stringify([event.message, event.exception?.values, event.extra]);
  if (mentionsOverload(text)) event.fingerprint = D1_OVERLOADED_FINGERPRINT;
  return event;
}
