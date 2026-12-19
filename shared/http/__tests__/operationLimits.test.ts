import { envelop, useEngine, useSchema, useValidationRule } from "@envelop/core";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { readFileSync } from "fs";
import depthLimit from "graphql-depth-limit";
import { createRequire } from "module";
import { join } from "path";
import { describe, expect, it } from "vitest";
import { resolvers } from "../../schema/resolvers";
import { typeDefs } from "../../schema/typeDefs";
import { GRAPHQL_DEPTH_LIMIT } from "../graphqlServer";
import {
  GRAPHQL_MAX_ALIASES,
  GRAPHQL_MAX_FIELDS,
  measureDocument,
  OPERATION_LIMIT_ERROR_CODE,
  useOperationLimits,
} from "../operationLimits";

// Use the CommonJS graphql instance @graphql-tools built the schema with.
const graphql = createRequire(__filename)("graphql") as typeof import("graphql");
const schema = makeExecutableSchema({ typeDefs, resolvers });

const getEnveloped = envelop({
  plugins: [
    useEngine(graphql),
    useSchema(schema),
    useOperationLimits(graphql.GraphQLError),
    useValidationRule(depthLimit(GRAPHQL_DEPTH_LIMIT)),
  ],
});

/** Parses and validates like Yoga does; returns the errors. */
const check = (source: string): readonly { message: string; extensions?: unknown }[] => {
  const { parse, validate } = getEnveloped();
  try {
    return validate(schema, parse(source));
  } catch (error) {
    return [error as { message: string }];
  }
};

/** The largest document a known client sends (the breed discovery index). */
const DISCOVERY_INDEX_QUERY = /* GraphQL */ `
  query BreedsDiscoveryIndex($locale: String!, $filter: String) {
    breedsDiscoveryIndex(locale: $locale, filter: $filter) {
      breeds {
        ...BreedSummaryFields
      }
      kennelClubs {
        americanKennelClubs {
          id
          slug
          breedIds
        }
        australianNationalKennelCouncils {
          id
          slug
          breedIds
        }
        canadianKennelClubs {
          id
          slug
          breedIds
        }
        federationCynologiqueInternationales {
          id
          slug
          breedIds
        }
        japanKennelClubs {
          id
          slug
          breedIds
        }
        newZealandKennelClubs {
          id
          slug
          breedIds
        }
        theKennelClubs {
          id
          slug
          breedIds
        }
        unitedKennelClubs {
          id
          slug
          breedIds
        }
      }
      attributes {
        sizes {
          id
          slug
          name
          breedIds
        }
        countries {
          id
          slug
          name
          breedIds
        }
        roles {
          id
          slug
          name
          breedIds
        }
        colors {
          id
          slug
          name
          breedIds
        }
        patterns {
          id
          slug
          name
          breedIds
        }
        coats {
          id
          slug
          name
          breedIds
        }
        ears {
          id
          slug
          name
          breedIds
        }
        tails {
          id
          slug
          name
          breedIds
        }
        bodies {
          id
          slug
          name
          breedIds
        }
        heads {
          id
          slug
          name
          breedIds
        }
        legs {
          id
          slug
          name
          breedIds
        }
        statuses {
          id
          slug
          name
          breedIds
        }
        eyes {
          id
          slug
          name
          breedIds
        }
        breedTypes {
          id
          slug
          name
          breedIds
        }
      }
    }
  }
  fragment BreedSummaryFields on Breed {
    id
    slug
    name
    kana
    description
    isHumanReviewed
    minWeight
    maxWeight
    minHeight
    maxHeight
    size {
      name
      slug
    }
    country {
      name
      slug
    }
    role {
      name
      slug
    }
    media {
      ...BreedMediaFields
    }
  }
  fragment BreedMediaFields on BreedMedia {
    id
    type
    url
    alt
    altJa
    altEn
    order
  }
`;

/** Executable examples in docs/api.md (SDL and signature blocks are skipped). */
const docExamples = (): string[] => {
  const md = readFileSync(join(__dirname, "../../../docs/api.md"), "utf8");
  return [...md.matchAll(/```graphql\n([\s\S]*?)```/g)]
    .map((m) => m[1] ?? "")
    .flatMap((source) => {
      let doc;
      try {
        doc = graphql.parse(source);
      } catch {
        return [];
      }
      const operations = doc.definitions.filter((d) => d.kind === "OperationDefinition");
      if (operations.length !== doc.definitions.length) return [];
      // Blocks listing several separate anonymous queries are sent one at a time.
      return operations.map((d) => graphql.print(d));
    });
};

/** Distinct (unknown) field names, so only the total field count can trip a limit. */
const distinctFields = (count: number) =>
  Array.from({ length: count }, (_, i) => `field${i}`).join(" ");

describe("useOperationLimits", () => {
  it("stops parsing a document that repeats a field 1000 times at the token limit", () => {
    const errors = check(`{ ${"breeds { id } ".repeat(1000)}}`);
    expect(errors).toHaveLength(1);
    expect(errors[0]?.message).toMatch(/tokens/);
  });

  it("rejects 200 aliases before the built-in rules run", () => {
    const aliases = Array.from({ length: 200 }, (_, i) => `a${i}: breeds { id }`);
    // The built-in rules would add an error of their own for the unknown field.
    const errors = check(`{ unknownField ${aliases.join(" ")} }`);
    expect(errors).toHaveLength(1);
    expect(errors[0]?.message).toMatch(/aliases/);
    expect(errors[0]?.extensions).toMatchObject({
      code: OPERATION_LIMIT_ERROR_CODE,
    });
  });

  it("adds up the aliases of nested selections and fragments", () => {
    const aliases = (prefix: string, count: number) =>
      Array.from({ length: count }, (_, i) => `${prefix}${i}: id`).join(" ");
    const errors = check(
      `{ breeds { ${aliases("nested", 11)} ...F } } fragment F on Breed { ${aliases("inFragment", 10)} }`,
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]?.message).toMatch(/21 aliases/);
  });

  it("counts fragment fields once per spread", () => {
    const fragment = "fragment F on Breed { id slug name nameEn nameJa }";
    const spreads = "...F ".repeat(150);
    const doc = graphql.parse(`{ breeds { ${spreads} } } ${fragment}`);
    expect(measureDocument(doc)).toEqual({ fields: 751, aliases: 0 });
    const errors = check(`{ breeds { ${spreads} } } ${fragment}`);
    expect(errors[0]?.message).toMatch(/fields/);
  });

  it("measures nested fragment spreads in linear time", () => {
    // Each level doubles the expanded size; without memoisation the walk would never end.
    const levels = Array.from(
      { length: 40 },
      (_, i) => `fragment L${i} on Breed { ...L${i + 1} ...L${i + 1} }`,
    );
    const doc = graphql.parse(
      `{ breeds { ...L0 } } ${levels.join(" ")} fragment L40 on Breed { id }`,
    );
    expect(measureDocument(doc).fields).toBe(1 + 2 ** 40);
    expect(check(graphql.print(doc))[0]?.message).toMatch(/fields/);
  });

  it("rejects cyclic fragments before the depth rule recurses into them", () => {
    const errors = check(
      "{ breeds { ...A } } fragment A on Breed { id ...B } fragment B on Breed { ...A }",
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]?.message).toMatch(/spreads itself/);
  });

  it("counts the fields of a fragment that no operation spreads", () => {
    const errors = check(
      `{ __typename } fragment F on Breed { ${distinctFields(GRAPHQL_MAX_FIELDS + 1)} }`,
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]?.extensions).toMatchObject({ code: OPERATION_LIMIT_ERROR_CODE });
  });

  it("rejects a second fragment with the same name before it can hide an oversized one", () => {
    const errors = check(
      `{ breed(slug: "x") { ...F } } fragment F on Breed { ${distinctFields(GRAPHQL_MAX_FIELDS + 1)} } fragment F on Breed { id }`,
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]?.extensions).toMatchObject({ code: OPERATION_LIMIT_ERROR_CODE });
  });

  it("rejects one response name repeated 220 times in a selection set within the field limit", () => {
    const errors = check(`{ ${'breed(slug: "x") { id } '.repeat(220)}}`);
    expect(errors).toHaveLength(1);
    expect(errors[0]?.extensions).toMatchObject({ code: OPERATION_LIMIT_ERROR_CODE });
  });

  it("counts a response name across the fragments merged into one selection set", () => {
    const fragment = (name: string) => `fragment ${name} on Breed { ${"slug ".repeat(11)}}`;
    const errors = check(
      `{ breed(slug: "x") { ...A ... on Breed { ...B } } } ${fragment("A")} ${fragment("B")}`,
    );
    expect(errors).toHaveLength(1);
    expect(errors[0]?.extensions).toMatchObject({ code: OPERATION_LIMIT_ERROR_CODE });
  });

  it("admits the largest known client document with headroom", () => {
    expect(check(DISCOVERY_INDEX_QUERY)).toEqual([]);
    const cost = measureDocument(graphql.parse(DISCOVERY_INDEX_QUERY));
    expect(cost.fields * 3).toBeLessThan(GRAPHQL_MAX_FIELDS);
    expect(cost.aliases).toBeLessThan(GRAPHQL_MAX_ALIASES);
  });

  it("admits the full introspection query", () => {
    const query = graphql.getIntrospectionQuery({
      descriptions: true,
      specifiedByUrl: true,
      directiveIsRepeatable: true,
      schemaDescription: true,
      inputValueDeprecation: true,
    });
    expect(check(query)).toEqual([]);
  });

  it("admits every query example in docs/api.md", () => {
    const examples = docExamples();
    expect(examples.length).toBeGreaterThan(8);
    for (const source of examples) {
      expect({ source, errors: check(source) }).toEqual({
        source,
        errors: [],
      });
    }
  });
});
