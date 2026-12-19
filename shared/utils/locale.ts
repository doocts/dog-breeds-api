import type { Connection, Locale, LocalizedRow } from "../types/domain";

export const toLocale = (locale?: string): Locale => (locale === "ja" ? "ja" : "en");

export const localize = (row: LocalizedRow, field: string, locale?: string): string => {
  const resolvedLocale = toLocale(locale ?? row.locale);
  const value = resolvedLocale === "ja" ? row[`${field}Ja`] : row[`${field}En`];
  return (value as string | null | undefined) ?? "";
};

export const withLocale = <Row extends LocalizedRow>(
  rows: Row[],
  locale?: string,
): Array<Row & { locale: Locale }> => rows.map((row) => ({ ...row, locale: toLocale(locale) }));

export const toConnection = <T>(nodes: T[]): Connection<T> => ({
  edges: nodes.map((node, index) => ({
    node,
    cursor: String((node as { id?: unknown }).id ?? index),
  })),
  totalCount: nodes.length,
});
