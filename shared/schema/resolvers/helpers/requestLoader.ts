import DataLoader from "dataloader";

/**
 * Per-request batching for relation fields with DataLoader: the keys that one turn of
 * execution asks for are loaded together, and each key once per request. A list of
 * breeds resolves a relation once per row, so without this a nested list costs one
 * query per row.
 */

/** Loaders of one request, created on first use and dropped with the request's context. */
const loadersByRequest = new WeakMap<object, Map<string, DataLoader<string, unknown>>>();

/**
 * The loader named `name` for this request. Keyed on the GraphQL context, which each
 * request gets anew; never on the Prisma client, which the Node server shares.
 * `loadMany` returns values by key; a key it leaves out gets `missing()`.
 */
export const requestLoader = <Value>(
  request: object,
  name: string,
  loadMany: (keys: string[]) => Promise<Map<string, Value>>,
  missing: () => Value,
): DataLoader<string, Value> => {
  let loaders = loadersByRequest.get(request);
  if (!loaders) {
    loaders = new Map();
    loadersByRequest.set(request, loaders);
  }
  let loader = loaders.get(name) as DataLoader<string, Value> | undefined;
  if (!loader) {
    loader = new DataLoader<string, Value>(async (keys) => {
      const values = await loadMany([...keys]);
      return keys.map((key) => values.get(key) ?? missing());
    });
    loaders.set(name, loader as DataLoader<string, unknown>);
  }
  return loader;
};
