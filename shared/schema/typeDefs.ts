import {
  DISCOVERY_ATTRIBUTE_PLURALS,
  KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL,
  MASTERS,
  type Master,
} from "../types/masters";

// The master types, their queries, Breed relations and discovery keys are generated from
// the master registry; everything else is written out below. A snapshot test in
// shared/schema/__tests__ guards the resulting schema.

const LOCALIZED_FIELDS = `
    id: ID!
    slug: String
    name: String
    description: String
    nameEn: String
    nameJa: String
    descriptionEn: String
    descriptionJa: String`;

const connectionTypes = (node: string) => `
  type ${node}Edge {
    node: ${node}!
    cursor: String!
  }
  type ${node}Connection {
    edges: [${node}Edge!]!
    totalCount: Int!
  }`;

const masterType = (m: Master) => `
  type ${m.typeName} implements Localized {${LOCALIZED_FIELDS}${
    "hierarchical" in m ? "\n    parentId: ID" : ""
  }${"extraFields" in m ? m.extraFields : ""}
    breeds(locale: String): BreedConnection!${
      m.relation.kind === "kennelClubGroup"
        ? ""
        : "hierarchical" in m
          ? `
    breedIds(
      "Also count the breeds filed under every row below this one, such as a continent's countries."
      includeDescendants: Boolean = false
    ): [Int!]!`
          : "\n    breedIds: [Int!]!"
    }
  }`;

const isManyToMany = (m: Master) => m.relation.kind === "manyToMany";

const breedRelationFields = MASTERS.map((m) =>
  isManyToMany(m)
    ? `    ${m.plural}(locale: String): ${m.typeName}Connection!`
    : `    ${m.singular}: ${m.typeName}`,
).join("\n");

const masterQueries = MASTERS.map(
  (m) => `    ${m.plural}(locale: String): [${m.typeName}!]!
    ${m.singular}(id: ID, slug: String, locale: String): ${m.typeName}`,
).join("\n");

const fieldList = (keys: readonly string[], type: string) =>
  keys.map((key) => `    ${key}: ${type}`).join("\n");

export const typeDefs = /* GraphQL */ `
  ${["Breed", "Disease", ...MASTERS.filter(isManyToMany).map((m) => m.typeName)]
    .map(connectionTypes)
    .join("")}

  interface Localized {
    id: ID!
    name: String
    description: String
    nameEn: String
    nameJa: String
    descriptionEn: String
    descriptionJa: String
  }
${MASTERS.map(masterType).join("")}

  type Disease implements Localized {${LOCALIZED_FIELDS}
    "Katakana reading of nameJa, to sort Japanese names by: 緑内障 reads リョクナイショウ."
    kana: String
    sourceUrlEn: String
    sourceUrlJa: String
    "Title of the page at the sourceUrl of the same language, as the page gives it."
    sourceTitleEn: String
    sourceTitleJa: String
    "Name of the site or publication that page belongs to: Merck Veterinary Manual."
    sourceSiteNameEn: String
    sourceSiteNameJa: String
    breeds(locale: String): BreedConnection!
    breedIds: [Int!]!
  }

  "A kennel club itself. The per-club group lists stay on their own types."
  type KennelClub implements Localized {${LOCALIZED_FIELDS}
    abbreviation: String!
    "Null for an international federation such as the FCI."
    country(locale: String): Country
  }

  type BreedAlias {
    id: ID!
    nameEn: String
    nameJa: String
  }

  type Breed {
    id: ID!
    locale: String
    name: String
    description: String
    history: String
    features: String
    traits: String
    health: String
    notes: String
    origin: String
    nameEn: String
    nameJa: String
    kana: String
    slug: String
    isHumanReviewed: Boolean
    "The day the content of the entry last changed, as an ISO 8601 date (YYYY-MM-DD)."
    updatedAt: String
    descriptionEn: String
    descriptionJa: String
    historyEn: String
    historyJa: String
    featuresEn: String
    featuresJa: String
    traitsEn: String
    traitsJa: String
    healthEn: String
    healthJa: String
    notesEn: String
    notesJa: String
    originEn: String
    originJa: String
    minHeight: Float
    maxHeight: Float
    minWeight: Float
    maxWeight: Float
    lifeExpectancy: Float
${breedRelationFields}
    "The size the American Kennel Club gives the breed, or else The Royal Kennel Club. \`size\` comes from the weight instead. Null when neither club lists the breed."
    kennelClubSize: Size
    media: [BreedMedia!]!
    diseases(locale: String): DiseaseConnection!
    aliases: [BreedAlias!]!
  }

  type BreedMedia {
    id: ID!
    type: String!
    url: String!
    altJa: String
    altEn: String
    alt: String
    order: Int!
  }

  type BreedsDiscoveryAttribute {${LOCALIZED_FIELDS}
    breedIds: [Int!]!
  }

  type BreedsDiscoveryKennelClub {
    id: ID!
    slug: String
    name: String
    nameEn: String
    nameJa: String
    breedIds: [Int!]!
  }

  type BreedsDiscoveryKennelIndex {
${fieldList(Object.keys(KENNEL_CLUB_GROUP_FOREIGN_KEY_BY_PLURAL), "[BreedsDiscoveryKennelClub!]!")}
  }

  type BreedsDiscoveryAttributes {
${fieldList(DISCOVERY_ATTRIBUTE_PLURALS, "[BreedsDiscoveryAttribute!]!")}
  }

  type BreedsDiscoveryIndex {
    breeds: [Breed!]!
    kennelClubs: BreedsDiscoveryKennelIndex!
    attributes: BreedsDiscoveryAttributes!
  }

  type Query {
    breedsDiscoveryIndex(locale: String!, filter: String): BreedsDiscoveryIndex!
    breeds(locale: String, sort: String, filter: String): [Breed!]!
    breed(id: ID, slug: String, locale: String): Breed
    diseases(locale: String): [Disease!]!
    disease(id: ID, slug: String, locale: String): Disease
    kennelClubList(locale: String): [KennelClub!]!
    kennelClub(id: ID, slug: String, locale: String): KennelClub
${masterQueries}
  }
`;
