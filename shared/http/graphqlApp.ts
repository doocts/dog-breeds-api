/**
 * The Hono app and GraphQL Yoga server that the Node (src/app.ts) and Workers
 * (worker/src/index.ts) runtimes both serve. Only types are imported here: each runtime
 * passes the libraries from its own node_modules, so graphql's realm checks and Hono's
 * HTTPException instanceof check see one copy of each package.
 */

import type { useValidationRule } from "@envelop/core";
import type { makeExecutableSchema } from "@graphql-tools/schema";
import type { PrismaClient } from "@prisma/client";
import type { GraphQLError } from "graphql";
import type depthLimit from "graphql-depth-limit";
import type { createYoga } from "graphql-yoga";
import type { Hono, MiddlewareHandler } from "hono";
import type { bodyLimit } from "hono/body-limit";
import type { cors } from "hono/cors";
import type { HTTPException } from "hono/http-exception";
import type { secureHeaders } from "hono/secure-headers";
import { resolvers } from "../schema/resolvers";
import { typeDefs } from "../schema/typeDefs";
import {
  GRAPHQL_CORS_OPTIONS,
  GRAPHQL_DEPTH_LIMIT,
  GRAPHQL_MAX_BODY_BYTES,
  GRAPHQL_PATH,
  GRAPHQL_YOGA_OPTIONS,
  HEALTH_BODY,
  HEALTH_PATH,
  INTERNAL_SERVER_ERROR_BODY,
  NOT_FOUND_BODY,
  PAYLOAD_TOO_LARGE_BODY,
  serviceInfo,
} from "./graphqlServer";
import { useOperationLimits } from "./operationLimits";

/** The library exports the app is built from, imported by each runtime. */
export type GraphqlAppLibraries = {
  Hono: typeof Hono;
  HTTPException: typeof HTTPException;
  bodyLimit: typeof bodyLimit;
  cors: typeof cors;
  secureHeaders: typeof secureHeaders;
  createYoga: typeof createYoga;
  makeExecutableSchema: typeof makeExecutableSchema;
  useValidationRule: typeof useValidationRule;
  depthLimit: typeof depthLimit;
  GraphQLError: typeof GraphQLError;
};

type GraphqlAppOptions<Bindings extends object> = {
  libraries: GraphqlAppLibraries;
  /** The runtime named by the root route. */
  runtime: Parameters<typeof serviceInfo>[0];
  /** The tag that opens the unexpected-error log line, such as "server" or "worker". */
  logTag: string;
  /** The Prisma client for one GraphQL request, given the runtime's bindings. */
  createPrisma: (bindings: Bindings) => PrismaClient;
  /** The runtime's response cache, run on the GraphQL path after the body limit. */
  responseCache: MiddlewareHandler;
};

export const createGraphqlApp = <Bindings extends object>({
  libraries,
  runtime,
  logTag,
  createPrisma,
  responseCache,
}: GraphqlAppOptions<Bindings>): Hono<{ Bindings: Bindings }> => {
  const { Hono, HTTPException, bodyLimit, cors, secureHeaders } = libraries;

  const yoga = libraries.createYoga<Bindings>({
    ...GRAPHQL_YOGA_OPTIONS,
    schema: libraries.makeExecutableSchema({ typeDefs, resolvers }),
    context: (bindings) => ({ prisma: createPrisma(bindings) }),
    plugins: [
      // Token, field and alias limits run before the built-in validation rules.
      useOperationLimits(libraries.GraphQLError),
      libraries.useValidationRule(libraries.depthLimit(GRAPHQL_DEPTH_LIMIT)),
    ],
  });

  const app = new Hono<{ Bindings: Bindings }>();

  app.use(secureHeaders());

  app.use(
    GRAPHQL_PATH,
    cors(GRAPHQL_CORS_OPTIONS),
    bodyLimit({
      maxSize: GRAPHQL_MAX_BODY_BYTES,
      onError: (c) => c.json(PAYLOAD_TOO_LARGE_BODY, 413),
    }),
    responseCache,
  );

  app.get(HEALTH_PATH, (c) => c.json(HEALTH_BODY));
  app.get("/", (c) => c.json(serviceInfo(runtime)));
  app.on(["GET", "POST"], GRAPHQL_PATH, (c) => yoga.fetch(c.req.raw, c.env));

  app.notFound((c) => c.json(NOT_FOUND_BODY, 404));

  app.onError((err, c) => {
    if (err instanceof HTTPException) return err.getResponse();
    console.error(`[${logTag}][${c.req.method}] ${c.req.path}`, err);
    return c.json(INTERNAL_SERVER_ERROR_BODY, 500);
  });

  return app;
};
