export type Locale = "ja" | "en";

/** A database row as the resolvers pass it on, tagged with the locale it was loaded for. */
export type LocalizedRow = {
  id: number;
  nameEn?: string | null;
  nameJa?: string | null;
  descriptionEn?: string | null;
  descriptionJa?: string | null;
  locale?: string;
  [key: string]: unknown;
};

/** A row of a model with a unique slug: Breed, Disease, KennelClub and every master. */
export type SluggedRow = LocalizedRow & { slug: string };

export type Connection<T> = {
  edges: Array<{ node: T; cursor: string }>;
  totalCount: number;
};
