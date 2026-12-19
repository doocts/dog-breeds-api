import { makeExecutableSchema } from "@graphql-tools/schema";
import { createRequire } from "module";
import { describe, expect, it } from "vitest";
import { resolvers } from "../resolvers";
import { typeDefs } from "../typeDefs";

const schema = makeExecutableSchema({ typeDefs, resolvers });
// Print with the same (CommonJS) graphql instance that @graphql-tools built the schema with.
const { lexicographicSortSchema, printSchema } = createRequire(__filename)(
  "graphql",
) as typeof import("graphql");
const resolverMap = resolvers as unknown as Record<string, Record<string, unknown>>;

// Duck-typed on purpose: @graphql-tools and the test can load different copies of
// `graphql` (ESM vs CJS), which makes graphql's instanceof-based guards throw.
type ObjectTypeLike = {
  name: string;
  getFields: () => Record<string, { name: string; type: unknown }>;
  getInterfaces: () => { name: string }[];
};
const isObjectTypeLike = (t: unknown): t is ObjectTypeLike =>
  typeof (t as ObjectTypeLike).getInterfaces === "function";
const namedTypeOf = (type: unknown): unknown => {
  let current = type as { ofType?: unknown };
  while (current.ofType) current = current.ofType as { ofType?: unknown };
  return current;
};

const objectTypes: ObjectTypeLike[] = (Object.values(schema.getTypeMap()) as unknown[])
  .filter(isObjectTypeLike)
  .filter((t) => !t.name.startsWith("__"));
const localizedTypes = objectTypes.filter((t) =>
  t.getInterfaces().some((i) => i.name === "Localized"),
);

describe("GraphQL schema", () => {
  it("builds from the shared typeDefs and resolvers", () => {
    expect(localizedTypes.length).toBeGreaterThan(20);
  });

  it("resolves name, description, breeds and (where declared) breedIds on every Localized type", () => {
    const missing: string[] = [];
    for (const type of localizedTypes) {
      const fields = type.getFields();
      for (const field of ["name", "description", "breeds", "breedIds"]) {
        if (fields[field] && !resolverMap[type.name]?.[field])
          missing.push(`${type.name}.${field}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("has a resolver for every Query field", () => {
    const queryFields = Object.keys(schema.getQueryType()?.getFields() ?? {});
    expect(queryFields.filter((f) => !resolverMap.Query?.[f])).toEqual([]);
  });

  it("has a resolver for every relation field on Breed", () => {
    const breed = schema.getType("Breed") as unknown as ObjectTypeLike;
    const relationFields = Object.values(breed.getFields())
      .filter((f) => isObjectTypeLike(namedTypeOf(f.type)))
      .map((f) => f.name);
    expect(relationFields.filter((f) => !resolverMap.Breed?.[f])).toEqual([]);
  });

  it("keeps the public schema unchanged (ignoring declaration order)", () => {
    expect(printSchema(lexicographicSortSchema(schema))).toMatchSnapshot();
  });
});
