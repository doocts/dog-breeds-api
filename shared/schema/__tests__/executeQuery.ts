import { makeExecutableSchema } from "@graphql-tools/schema";
import { createRequire } from "module";
import { resolvers } from "../resolvers";
import { typeDefs } from "../typeDefs";

// Execute with the same (CommonJS) graphql instance @graphql-tools built the schema with.
const { graphql } = createRequire(__filename)("graphql") as typeof import("graphql");
const schema = makeExecutableSchema({ typeDefs, resolvers });

/** Runs a query on the real schema with a fake Prisma client; throws on a GraphQL error. */
export const executeQuery = async (
  prisma: unknown,
  source: string,
): Promise<Record<string, unknown>> => {
  const { data, errors } = await graphql({ schema, source, contextValue: { prisma } });
  if (errors) throw new Error(errors.map((error) => error.message).join("\n"));
  return data as Record<string, unknown>;
};
