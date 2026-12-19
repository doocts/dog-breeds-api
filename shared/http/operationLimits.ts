/**
 * Cost limits for GraphQL documents, shared by the Node and Workers servers.
 * Runtime-neutral: only graphql / @envelop types are imported, and each runtime passes
 * its own GraphQLError so Yoga recognises (and does not mask) the errors.
 *
 * The depth limit alone admits documents that repeat or alias a cheap field thousands
 * of times; graphql's built-in validation rules are quadratic in such documents and
 * execution multiplies with every alias. These limits run before those rules.
 *
 * Measured on the largest real client documents (fields with fragment spreads
 * expanded / aliases / lexical tokens, rounded up):
 *   - the site's breed discovery index query: 133 / 0 / ~240
 *   - the site's breed detail query: 107 / 0 / ~215
 *   - the site's dynamic attribute and kennel-club queries: <= 10 / 0 / <= 50
 *   - every example in docs/api.md: <= 76 / 0 / <= 155
 *   - graphql's full introspection query (codegen, GraphiQL): 230 / 0 / ~190
 * The field limit leaves 3.7x headroom over the largest data query and 2.2x over
 * introspection; tokens have 8x headroom. No known client uses aliases, and none
 * repeats a field name more than twice where graphql merges fields.
 *
 * The field limit alone does not bound validation: OverlappingFieldsCanBeMerged
 * compares fields that share a response name pairwise, so 220 copies of
 * `breed(slug: "x") { id }` (440 fields) took about 200 ms to validate on a
 * developer laptop. With at most 20 repeats, the slowest documents found within all
 * the limits (200 distinct fragments spread in one selection set; 25 names repeated
 * 20 times each) validated in under 20 ms on the same machine.
 */

import type { Plugin } from "@envelop/core";
import type { DocumentNode, FieldNode, GraphQLError, SelectionSetNode } from "graphql";

/** Maximum lexical tokens per document, enforced by graphql's parser. */
const GRAPHQL_MAX_TOKENS = 2_000;

/** Maximum field selections per document, counting each fragment spread's fields. */
export const GRAPHQL_MAX_FIELDS = 500;

/** Maximum aliased fields per document, counting each fragment spread's fields. */
export const GRAPHQL_MAX_ALIASES = 20;

/**
 * Maximum fields sharing one response name where graphql merges them: one selection
 * set with its inline fragments and spreads, and the merged sub-selections of fields
 * that share a response name.
 */
export const GRAPHQL_MAX_REPEATED_FIELDS = 20;

export const OPERATION_LIMIT_ERROR_CODE = "OPERATION_TOO_LARGE";

export type DocumentCost = {
  fields: number;
  aliases: number;
  cyclic?: boolean;
  /** A fragment name defined more than once. */
  duplicateFragment?: string;
};

/**
 * Counts field selections and aliases in every operation and fragment of a document,
 * expanding a fragment once per spread. A fragment that no operation spreads is still
 * counted once, because graphql's rules validate it all the same. Each fragment is
 * measured once (memoised), so this is linear in the document size. Unknown spreads
 * count as nothing (graphql's own rules reject them); a fragment cycle sets `cyclic`,
 * because graphql-depth-limit would otherwise recurse through it until the stack
 * overflows. A fragment name defined twice sets `duplicateFragment`: only one of the
 * two could be measured by name, yet the rules validate both.
 */
export const measureDocument = (document: DocumentNode): DocumentCost => {
  const fragments = new Map<string, SelectionSetNode>();
  let duplicateFragment: string | undefined;
  for (const definition of document.definitions) {
    if (definition.kind !== "FragmentDefinition") continue;
    if (fragments.has(definition.name.value)) duplicateFragment ??= definition.name.value;
    fragments.set(definition.name.value, definition.selectionSet);
  }
  if (duplicateFragment) return { fields: 0, aliases: 0, duplicateFragment };
  const memo = new Map<string, DocumentCost>();
  const visiting = new Set<string>();
  let cyclic = false;

  const measureSelectionSet = (set: SelectionSetNode): DocumentCost => {
    let fields = 0;
    let aliases = 0;
    for (const selection of set.selections) {
      let cost: DocumentCost = { fields: 0, aliases: 0 };
      if (selection.kind === "Field") {
        fields += 1;
        if (selection.alias) aliases += 1;
        if (selection.selectionSet) cost = measureSelectionSet(selection.selectionSet);
      } else if (selection.kind === "InlineFragment") {
        cost = measureSelectionSet(selection.selectionSet);
      } else {
        cost = measureFragment(selection.name.value);
      }
      fields += cost.fields;
      aliases += cost.aliases;
    }
    return { fields, aliases };
  };

  const measureFragment = (name: string): DocumentCost => {
    const known = memo.get(name);
    if (known) return known;
    const set = fragments.get(name);
    if (visiting.has(name)) cyclic = true;
    if (!set || visiting.has(name)) return { fields: 0, aliases: 0 };
    visiting.add(name);
    const cost = measureSelectionSet(set);
    visiting.delete(name);
    memo.set(name, cost);
    return cost;
  };

  let fields = 0;
  let aliases = 0;
  const add = (cost: DocumentCost) => {
    fields += cost.fields;
    aliases += cost.aliases;
  };
  for (const definition of document.definitions) {
    if (definition.kind === "OperationDefinition")
      add(measureSelectionSet(definition.selectionSet));
  }
  // Fragments no operation reached; a fragment spread only by another of them may be
  // counted twice, which errs on the side of rejecting.
  for (const name of fragments.keys()) {
    if (!memo.has(name)) add(measureFragment(name));
  }
  return cyclic ? { fields, aliases, cyclic } : { fields, aliases };
};

/**
 * The largest number of fields that graphql's OverlappingFieldsCanBeMerged rule would
 * compare pairwise under one response name. Fields are grouped the way the rule merges
 * them: through inline fragments and spreads, then into the combined sub-selections of
 * each group. Every operation and fragment definition is a starting point, since the
 * rule validates each. Run it only on a document within the field limit: it expands
 * fragments per spread. A spread already being expanded is skipped (graphql rejects
 * the cycle).
 */
export const maxRepeatedFields = (document: DocumentNode): number => {
  const fragments = new Map<string, SelectionSetNode>();
  for (const definition of document.definitions) {
    if (definition.kind === "FragmentDefinition")
      fragments.set(definition.name.value, definition.selectionSet);
  }

  const group = (
    set: SelectionSetNode,
    groups: Map<string, FieldNode[]>,
    expanding: Set<string>,
  ): void => {
    for (const selection of set.selections) {
      if (selection.kind === "Field") {
        const name = selection.alias?.value ?? selection.name.value;
        const fields = groups.get(name);
        if (fields) fields.push(selection);
        else groups.set(name, [selection]);
      } else if (selection.kind === "InlineFragment") {
        group(selection.selectionSet, groups, expanding);
      } else {
        const name = selection.name.value;
        const fragment = fragments.get(name);
        if (!fragment || expanding.has(name)) continue;
        expanding.add(name);
        group(fragment, groups, expanding);
        expanding.delete(name);
      }
    }
  };

  const measure = (sets: readonly SelectionSetNode[]): number => {
    const groups = new Map<string, FieldNode[]>();
    for (const set of sets) group(set, groups, new Set());
    let max = 0;
    for (const fields of groups.values()) {
      max = Math.max(max, fields.length);
      const children = fields.flatMap((field) => (field.selectionSet ? [field.selectionSet] : []));
      if (children.length > 0) max = Math.max(max, measure(children));
    }
    return max;
  };

  let max = 0;
  for (const definition of document.definitions) {
    if (definition.kind === "OperationDefinition" || definition.kind === "FragmentDefinition")
      max = Math.max(max, measure([definition.selectionSet]));
  }
  return max;
};

/** Message for a document over the limits, or null when it is within them. */
const operationLimitViolation = ({
  fields,
  aliases,
  cyclic,
  duplicateFragment,
}: DocumentCost): string | null => {
  if (duplicateFragment) return `Query defines the fragment "${duplicateFragment}" more than once.`;
  if (cyclic) return "Query contains a fragment that spreads itself.";
  if (fields > GRAPHQL_MAX_FIELDS)
    return `Query selects ${fields} fields; the limit is ${GRAPHQL_MAX_FIELDS}.`;
  if (aliases > GRAPHQL_MAX_ALIASES)
    return `Query uses ${aliases} aliases; the limit is ${GRAPHQL_MAX_ALIASES}.`;
  return null;
};

type GraphQLErrorClass = new (
  message: string,
  options?: { extensions?: Record<string, unknown> },
) => GraphQLError;

/**
 * Envelop plugin that caps tokens at parse time and field/alias counts before the
 * built-in validation rules run. Pass the runtime's own `GraphQLError` class.
 */
export const useOperationLimits = (GraphQLErrorCtor: GraphQLErrorClass): Plugin => ({
  onParse({ parseFn, setParseFn }) {
    setParseFn((source, options) => parseFn(source, { ...options, maxTokens: GRAPHQL_MAX_TOKENS }));
  },
  onValidate({ params, setResult }) {
    let message = operationLimitViolation(measureDocument(params.documentAST));
    if (!message) {
      const repeated = maxRepeatedFields(params.documentAST);
      if (repeated > GRAPHQL_MAX_REPEATED_FIELDS)
        message = `Query selects one field name ${repeated} times in the same place; the limit is ${GRAPHQL_MAX_REPEATED_FIELDS}.`;
    }
    if (message)
      setResult([
        new GraphQLErrorCtor(message, {
          extensions: { code: OPERATION_LIMIT_ERROR_CODE },
        }),
      ]);
  },
});
