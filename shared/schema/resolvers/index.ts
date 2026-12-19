import type { GraphQLResolveInfo } from "graphql";
import type { LocalizedRow, SluggedRow } from "../../types/domain";
import { BREED_SINGLE_RELATIONS, isMasterOfKind, MASTERS, type Master } from "../../types/masters";
import { localize, toConnection, withLocale } from "../../utils/locale";
import { selectedFieldNames } from "../../utils/selectedFields";
import {
  getBreed,
  getDisease,
  getKennelClub,
  getMaster,
  getRelatedMaster,
  listBreeds,
  listDiseases,
  listKennelClubs,
  listMasters,
  loadBreedsDiscoveryIndex,
  type RequestContext,
  resolveBreedChildren,
  resolveBreedIdsByForeignKey,
  resolveBreedsByForeignKey,
  resolveBreedsField,
  resolveManyToManyFromBreed,
  resolveManyToManyToBreed,
  resolveManyToManyToBreedIds,
} from "./helpers";
import { BREED_LONG_TEXT_FIELDS } from "./helpers/breed";
import {
  type BreedManyToManySingular,
  PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR,
} from "./helpers/delegates";
import { resolveDescendantBreedIds } from "./helpers/descendants";

type LocaleArgs = {
  locale?: string;
};

type BreedArgs = LocaleArgs & {
  sort?: string;
  filter?: string;
};

type BreedsDiscoveryIndexArgs = {
  locale: string;
  filter?: string | null;
};

type IdArgs = LocaleArgs & {
  id?: string | null;
  slug?: string | null;
};

type Context = RequestContext;

/** The field's own `locale` argument, else the locale the parent row was loaded with. */
const localeOf = (row: LocalizedRow, args: LocaleArgs): string | undefined =>
  args.locale ?? row.locale;

/** Resolvers that pick the `xxxEn` / `xxxJa` column of each field by the row's locale. */
const localized = (...fields: string[]) =>
  Object.fromEntries(fields.map((field) => [field, (row: LocalizedRow) => localize(row, field)]));

/** `breedIds` of a discovery index row, which the index query always prefetches. */
const prefetchedBreedIds = (row: LocalizedRow): number[] =>
  Array.isArray(row.breedIds) ? (row.breedIds as number[]) : [];

/**
 * `breeds` / `breedIds` of a type whose list query prefetches both (see listMasters);
 * a row from a single lookup has neither and loads them here.
 */
const breedListResolvers = (
  loadBreeds: (context: Context, slug: string, locale?: string) => unknown,
  loadBreedIds: (context: Context, slug: string) => Promise<number[]>,
) => ({
  breeds: (row: SluggedRow, args: LocaleArgs, context: Context) => {
    const locale = localeOf(row, args);
    return resolveBreedsField(row, locale, () => loadBreeds(context, row.slug, locale));
  },
  breedIds: (row: SluggedRow, _args: unknown, context: Context) =>
    Array.isArray(row.breedIds) ? (row.breedIds as number[]) : loadBreedIds(context, row.slug),
});

/** `breeds` / `breedIds` of a type joined to Breed through a join table. */
const manyToManyBreedListResolvers = (singular: BreedManyToManySingular) =>
  breedListResolvers(
    (context, slug, locale) => resolveManyToManyToBreed(context, singular, slug, locale),
    (context, slug) => resolveManyToManyToBreedIds(context, singular, slug),
  );

/** A coat color's codes, kept in one column separated by spaces. */
const hexCodesOf = (row: LocalizedRow): string[] =>
  typeof row.hexCodes === "string" && row.hexCodes ? row.hexCodes.split(" ") : [];

const swatchResolvers = {
  hexCode: (row: LocalizedRow) => hexCodesOf(row)[0] ?? null,
  hexCodes: hexCodesOf,
};

const buildMasterResolvers = (master: Master) => {
  if (isMasterOfKind(master, "kennelClubGroup")) {
    const { foreignKey } = master.relation;
    return {
      ...localized("name", "description"),
      breeds: (row: SluggedRow, args: LocaleArgs, context: Context) =>
        resolveBreedsByForeignKey(context, foreignKey, row.slug, localeOf(row, args)),
    };
  }
  if (isMasterOfKind(master, "foreignKey")) {
    const { foreignKey } = master.relation;
    return {
      ...localized("name", "description"),
      ...breedListResolvers(
        (context, slug, locale) => resolveBreedsByForeignKey(context, foreignKey, slug, locale),
        (context, slug) => resolveBreedIdsByForeignKey(context, foreignKey, slug),
      ),
    };
  }
  return {
    ...localized("name", "description"),
    ...manyToManyBreedListResolvers(master.singular),
  };
};

/** A tree's `breedIds` can also gather the breeds of the rows below (`includeDescendants`). */
const buildTreeAwareResolvers = (master: Master) => {
  const base = buildMasterResolvers(master);
  if (!("hierarchical" in master) || master.relation.kind !== "foreignKey" || !("breedIds" in base))
    return base;
  const { foreignKey } = master.relation;
  return {
    ...base,
    breedIds: (row: SluggedRow, args: { includeDescendants?: boolean }, context: Context) =>
      args.includeDescendants
        ? resolveDescendantBreedIds(context, context.prisma, master.plural, foreignKey, row.id)
        : base.breedIds(row, args, context),
  };
};

export const resolvers = {
  Query: {
    breedsDiscoveryIndex: (
      _: unknown,
      args: BreedsDiscoveryIndexArgs,
      context: Context,
      info: GraphQLResolveInfo,
    ) =>
      loadBreedsDiscoveryIndex(
        context.prisma,
        args.locale,
        args.filter,
        selectedFieldNames(info, ["breeds"]),
      ),
    breeds: (_: unknown, args: BreedArgs, context: Context, info: GraphQLResolveInfo) =>
      listBreeds(context.prisma, args.locale, args.sort, args.filter, selectedFieldNames(info)),
    breed: (_: unknown, args: IdArgs, context: Context) =>
      getBreed(context.prisma, args, args.locale),
    diseases: (_: unknown, args: LocaleArgs, context: Context) =>
      listDiseases(context.prisma, args.locale),
    disease: (_: unknown, args: IdArgs, context: Context) =>
      getDisease(context.prisma, args, args.locale),
    kennelClubList: (_: unknown, args: LocaleArgs, context: Context) =>
      listKennelClubs(context.prisma, args.locale),
    kennelClub: (_: unknown, args: IdArgs, context: Context) =>
      getKennelClub(context.prisma, args, args.locale),
    ...Object.fromEntries(
      MASTERS.flatMap((master) => [
        [
          master.plural,
          (_: unknown, args: LocaleArgs, context: Context) =>
            listMasters(context.prisma, master.plural, args.locale),
        ],
        [
          master.singular,
          (_: unknown, args: IdArgs, context: Context) =>
            getMaster(context.prisma, master.plural, args, args.locale),
        ],
      ]),
    ),
  },
  Breed: {
    ...localized("name", "description", ...BREED_LONG_TEXT_FIELDS),
    ...Object.fromEntries(
      Object.entries(PLURAL_BY_BREED_MANY_TO_MANY_SINGULAR).map(([singular, plural]) => [
        plural,
        (row: SluggedRow, args: LocaleArgs, context: Context) => {
          const locale = localeOf(row, args);
          if (Array.isArray(row[plural]))
            return toConnection(withLocale(row[plural] as LocalizedRow[], locale));
          return resolveManyToManyFromBreed(
            context,
            singular as BreedManyToManySingular,
            row.slug,
            locale,
          );
        },
      ]),
    ),
    media: (row: SluggedRow, _args: unknown, context: Context) => {
      if (Array.isArray(row.media)) {
        return (row.media as { order: number }[]).slice().sort((a, b) => a.order - b.order);
      }
      return resolveBreedChildren(context, "breedMedia", row.slug);
    },
    aliases: (row: SluggedRow, _args: unknown, context: Context) => {
      if (Array.isArray(row.aliases)) return row.aliases;
      return resolveBreedChildren(context, "breedAlias", row.slug);
    },
    ...Object.fromEntries(
      BREED_SINGLE_RELATIONS.map((relation) => [
        relation.singular,
        async (row: LocalizedRow, _args: LocaleArgs, context: Context) => {
          if (row[relation.singular])
            return { ...(row[relation.singular] as LocalizedRow), locale: row.locale };
          const foreignKeyValue = row[relation.foreignKey] as string | null | undefined;
          if (!foreignKeyValue) return null;
          return getRelatedMaster(context, relation.singular, foreignKeyValue, row.locale);
        },
      ]),
    ),
  },
  BreedMedia: {
    ...localized("alt"),
  },
  BreedsDiscoveryAttribute: {
    ...localized("name", "description"),
    breedIds: prefetchedBreedIds,
  },
  BreedsDiscoveryKennelClub: {
    ...localized("name"),
    breedIds: prefetchedBreedIds,
  },
  ...Object.fromEntries(
    MASTERS.map((master) => [
      master.typeName,
      { ...buildTreeAwareResolvers(master), ...("swatch" in master ? swatchResolvers : {}) },
    ]),
  ),
  KennelClub: {
    ...localized("name", "description"),
    country: (row: LocalizedRow, args: LocaleArgs) => {
      const country = row.country as LocalizedRow | null | undefined;
      return country ? { ...country, locale: localeOf(row, args) } : null;
    },
  },
  Disease: {
    ...localized("name", "description"),
    ...manyToManyBreedListResolvers("disease"),
  },
};
