import type { FieldNode, GraphQLResolveInfo, SelectionSetNode } from "graphql";

/** The fields of a selection set, with those that come in through fragments. */
const fieldsOf = (
  selectionSet: SelectionSetNode | undefined,
  fragments: GraphQLResolveInfo["fragments"],
): FieldNode[] =>
  (selectionSet?.selections ?? []).flatMap((selection) => {
    if (selection.kind === "Field") return [selection];
    const fragment =
      selection.kind === "FragmentSpread" ? fragments[selection.name.value] : selection;
    return fieldsOf(fragment?.selectionSet, fragments);
  });

/**
 * Names of the fields a query selects under the resolved field, following `path` down.
 * `@skip` and `@include` are not evaluated, so a skipped field is listed too.
 */
export const selectedFieldNames = (
  info: Pick<GraphQLResolveInfo, "fieldNodes" | "fragments">,
  path: string[] = [],
): Set<string> => {
  const childrenOf = (nodes: readonly FieldNode[]) =>
    nodes.flatMap((node) => fieldsOf(node.selectionSet, info.fragments));
  const parents = path.reduce<readonly FieldNode[]>(
    (nodes, name) => childrenOf(nodes).filter((child) => child.name.value === name),
    info.fieldNodes,
  );
  return new Set(childrenOf(parents).map((child) => child.name.value));
};
