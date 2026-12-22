/**
 * Single registry of the master tables that describe breeds (sizes, coats, kennel clubs …).
 *
 * Adding a master: add the Prisma model, its seed and one entry here. The GraphQL type and
 * queries (typeDefs.ts) and every lookup the resolvers need (query names, Breed relations,
 * foreign keys, discovery keys, Prisma delegates) are derived from this list.
 */

export type MasterRelation =
  /** One kennel club's list of groups: one foreign key on Breed, no `breedIds` in the schema. */
  | { kind: "kennelClubGroup"; foreignKey: string }
  /** Attribute master with one foreign key on Breed; supports `breedIds` and discovery. */
  | { kind: "foreignKey"; foreignKey: string }
  /** Attribute master related through an implicit join table; supports `breedIds` and discovery. */
  | { kind: "manyToMany" };

type MasterDefinition = {
  /** GraphQL type name. */
  typeName: string;
  /** Query list field, e.g. `sizes`. */
  plural: string;
  /** Query single field, Breed relation field and Prisma model, e.g. `size`. */
  singular: string;
  relation: MasterRelation;
  /** Rows form a tree (exposes `parentId`). */
  hierarchical?: true;
  /** Rows hold color codes to draw a swatch with (exposes `hexCode` and `hexCodes`). */
  swatch?: true;
  /** GraphQL fields this type has beyond the shared ones. */
  extraFields?: string;
};

const KANA_FIELD = `
    "Katakana reading of nameJa, to sort Japanese names by: 牧羊犬 reads ボクヨウケン."
    kana: String`;

const HEX_CODE_FIELD = `
    "The first of hexCodes. Null when the name stands for no single color."
    hexCode: String`;

export const MASTERS = [
  {
    typeName: "AmericanKennelClub",
    plural: "americanKennelClubs",
    singular: "americanKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "americanKennelClubSlug" },
  },
  {
    typeName: "AustralianNationalKennelCouncil",
    plural: "australianNationalKennelCouncils",
    singular: "australianNationalKennelCouncil",
    relation: { kind: "kennelClubGroup", foreignKey: "australianNationalKennelCouncilSlug" },
  },
  {
    typeName: "CanadianKennelClub",
    plural: "canadianKennelClubs",
    singular: "canadianKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "canadianKennelClubSlug" },
  },
  {
    typeName: "FederationCynologiqueInternationale",
    plural: "federationCynologiqueInternationales",
    singular: "federationCynologiqueInternationale",
    relation: {
      kind: "kennelClubGroup",
      foreignKey: "federationCynologiqueInternationaleSlug",
    },
    hierarchical: true,
  },
  {
    typeName: "JapanKennelClub",
    plural: "japanKennelClubs",
    singular: "japanKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "japanKennelClubSlug" },
  },
  {
    typeName: "NewZealandKennelClub",
    plural: "newZealandKennelClubs",
    singular: "newZealandKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "newZealandKennelClubSlug" },
  },
  {
    typeName: "TheKennelClub",
    plural: "theKennelClubs",
    singular: "theKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "theKennelClubSlug" },
  },
  {
    typeName: "UnitedKennelClub",
    plural: "unitedKennelClubs",
    singular: "unitedKennelClub",
    relation: { kind: "kennelClubGroup", foreignKey: "unitedKennelClubSlug" },
  },
  {
    typeName: "Body",
    plural: "bodies",
    singular: "body",
    relation: { kind: "foreignKey", foreignKey: "bodySlug" },
  },
  {
    typeName: "Coat",
    plural: "coats",
    singular: "coat",
    relation: { kind: "foreignKey", foreignKey: "coatSlug" },
    extraFields: KANA_FIELD,
  },
  {
    typeName: "Country",
    plural: "countries",
    singular: "country",
    relation: { kind: "foreignKey", foreignKey: "countrySlug" },
    hierarchical: true,
    extraFields: `
    "ISO 3166-1 alpha-2 code, such as JP. Null for continents, regions, unknown and places without one."
    isoCode: String
    "Katakana reading of nameJa, to sort Japanese names by: 日本 reads ニホン."
    kana: String`,
  },
  {
    typeName: "Head",
    plural: "heads",
    singular: "head",
    relation: { kind: "foreignKey", foreignKey: "headSlug" },
  },
  {
    typeName: "Leg",
    plural: "legs",
    singular: "leg",
    relation: { kind: "foreignKey", foreignKey: "legSlug" },
  },
  {
    typeName: "Role",
    plural: "roles",
    singular: "role",
    relation: { kind: "foreignKey", foreignKey: "roleSlug" },
    hierarchical: true,
    extraFields: KANA_FIELD,
  },
  {
    typeName: "Size",
    plural: "sizes",
    singular: "size",
    relation: { kind: "foreignKey", foreignKey: "sizeSlug" },
  },
  {
    typeName: "Status",
    plural: "statuses",
    singular: "status",
    relation: { kind: "foreignKey", foreignKey: "statusSlug" },
  },
  {
    typeName: "BreedType",
    plural: "breedTypes",
    singular: "breedType",
    relation: { kind: "foreignKey", foreignKey: "breedTypeSlug" },
  },
  {
    typeName: "Color",
    plural: "colors",
    singular: "color",
    relation: { kind: "manyToMany" },
    swatch: true,
    extraFields: `${HEX_CODE_FIELD}
    "The colors the name lists, as #rrggbb in the order of the name (Black And Tan has two). Empty when the name stands for no single color."
    hexCodes: [String!]!${KANA_FIELD}`,
  },
  {
    typeName: "Ear",
    plural: "ears",
    singular: "ear",
    relation: { kind: "manyToMany" },
  },
  {
    typeName: "Eye",
    plural: "eyes",
    singular: "eye",
    relation: { kind: "manyToMany" },
    swatch: true,
    extraFields: `${HEX_CODE_FIELD}
    "The colors of the eye as #rrggbb, to draw a swatch with: two for eyes of different colors (heterochromia). Empty when the name stands for no single color."
    hexCodes: [String!]!`,
  },
  {
    typeName: "Pattern",
    plural: "patterns",
    singular: "pattern",
    relation: { kind: "manyToMany" },
    extraFields: KANA_FIELD,
  },
  {
    typeName: "Tail",
    plural: "tails",
    singular: "tail",
    relation: { kind: "manyToMany" },
  },
] as const satisfies readonly MasterDefinition[];

export type Master = (typeof MASTERS)[number];
type MasterOfKind<K extends MasterRelation["kind"]> = Extract<Master, { relation: { kind: K } }>;

export type MasterPlural = Master["plural"];

/** The masters joined to Breed through a join table. */
export type ManyToManySingular = MasterOfKind<"manyToMany">["singular"];

export const isMasterOfKind = <K extends MasterRelation["kind"]>(
  master: Master,
  kind: K,
): master is MasterOfKind<K> => master.relation.kind === kind;

const byKind = <K extends MasterRelation["kind"]>(kind: K): MasterOfKind<K>[] =>
  MASTERS.filter((m) => isMasterOfKind(m, kind));

/**
 * Single-value relations on Breed: relation field, the foreign key column, which holds the
 * related row's slug, and the master (Prisma model) it reads.
 */
export const BREED_SINGLE_RELATIONS: Array<{
  singular: string;
  foreignKey: string;
  master: string;
}> = [
  ...[...byKind("kennelClubGroup"), ...byKind("foreignKey")].map((m) => ({
    singular: m.singular,
    foreignKey: m.relation.foreignKey,
    master: m.singular,
  })),
  // A second relation to Size: the size the kennel clubs give, next to `size` from the weight.
  // Size's `breeds` and `breedIds` follow `size` only.
  { singular: "kennelClubSize", foreignKey: "kennelClubSizeSlug", master: "size" },
];

/** Every foreign key column on Breed that points at a master. */
export const BREED_FOREIGN_KEY_FIELDS: string[] = BREED_SINGLE_RELATIONS.map((r) => r.foreignKey);

/** Prisma `select` entries for every master foreign key column on Breed. */
export const BREED_FOREIGN_KEY_SELECT: Record<string, true> = Object.fromEntries(
  BREED_FOREIGN_KEY_FIELDS.map((foreignKey) => [foreignKey, true]),
);

/** Attribute masters with a foreign key on Breed: plural → foreign key column. */
export const FOREIGN_KEY_BY_PLURAL: Partial<Record<MasterPlural, string>> = Object.fromEntries(
  byKind("foreignKey").map((m) => [m.plural, m.relation.foreignKey]),
);

/** Many-to-many attribute masters: plural → singular. */
export const MANY_TO_MANY_SINGULAR_BY_PLURAL: Partial<Record<MasterPlural, ManyToManySingular>> =
  Object.fromEntries(byKind("manyToMany").map((m) => [m.plural, m.singular]));

export const MANY_TO_MANY_SINGULARS: ManyToManySingular[] = byKind("manyToMany").map(
  (m) => m.singular,
);

/** Many-to-many attribute masters: singular → plural, the Breed field holding the related rows. */
export const PLURAL_BY_MANY_TO_MANY_SINGULAR = Object.fromEntries(
  byKind("manyToMany").map((m) => [m.singular, m.plural]),
) as Record<ManyToManySingular, MasterOfKind<"manyToMany">["plural"]>;

/** Attribute masters listed in the breeds discovery index. */
export const DISCOVERY_ATTRIBUTE_PLURALS = [...byKind("foreignKey"), ...byKind("manyToMany")].map(
  (m) => m.plural,
) as Array<MasterOfKind<"foreignKey" | "manyToMany">["plural"]>;

/** Kennel club group lists in the discovery index: plural → foreign key column on Breed. */
export const KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL = Object.fromEntries(
  byKind("kennelClubGroup").map((m) => [m.plural, m.relation.foreignKey]),
) as Record<MasterOfKind<"kennelClubGroup">["plural"], string>;
