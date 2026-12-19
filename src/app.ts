import { useValidationRule } from "@envelop/core";
import { makeExecutableSchema } from "@graphql-tools/schema";
import type { PrismaClient } from "@prisma/client";
import { GraphQLError } from "graphql";
import depthLimit from "graphql-depth-limit";
import { createYoga } from "graphql-yoga";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { createGraphqlApp } from "../shared/http/graphqlApp";
import { responseCache } from "./middleware/responseCache";

/** The Node server's Hono app; src/main.ts serves it with the SQLite client. */
export const createApp = (prisma: PrismaClient) =>
  createGraphqlApp({
    libraries: {
      Hono,
      HTTPException,
      bodyLimit,
      cors,
      secureHeaders,
      createYoga,
      makeExecutableSchema,
      useValidationRule,
      depthLimit,
      GraphQLError,
    },
    runtime: "hono",
    logTag: "server",
    createPrisma: () => prisma,
    responseCache: responseCache(),
  });
