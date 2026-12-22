# Iiinu Dog Breeds API reference

The Iiinu Dog Breeds API serves data on more than 1,000 dog breeds in English and Japanese.

---

## Overview

| Item | Value |
|---|---|
| Endpoint | `https://api.iiinu.io/graphql` |
| Protocol | GraphQL over HTTP (POST, or GET for queries) |
| CORS | All origins (`*`) |
| Query depth limit | 7 |
| Request body limit | 64 KiB |
| Query size limits | 2,000 tokens, 500 fields, 20 aliases, 20 repeats of one field name |

You fetch all data with GraphQL queries. There are no REST endpoints for data. `GET /health` returns `{"ok":true}` for uptime checks and doesn't read the database.

---

## Playground

The endpoint also serves an interactive GraphQL playground:

```
https://api.iiinu.io/graphql
```

Open it in a browser to browse the schema, run queries and read the generated documentation.

---

## Authentication

The API is public. You don't need a key or a token.

---

## Limits

### Rate Limiting

The API has no rate limit. Cloudflare serves it and caches the responses.

### Query Depth Limit

A query can nest at most 7 levels deep. A deeper query returns a GraphQL validation error.

```graphql
# depth = 4 — fine
query {
  breeds {           # 1
    colors {         # 2
      edges {        # 3
        node { name } # 4
      }
    }
  }
}
```

### Request Body Size

The server rejects a request body larger than 64 KiB with `413 Payload Too Large` before it parses the query.

### Query Size Limits

The server checks every document against these limits before it validates or runs it:

| Limit | Value | How it is counted |
|---|---|---|
| Tokens | 2,000 | Lexical tokens in the whole document |
| Fields | 500 | Field selections, counting a fragment's fields once per spread (and once if nothing spreads it) |
| Aliases | 20 | Aliased fields, counted the same way |
| Repeated fields | 20 | Fields with the same response name in one selection set, including those its fragments add and those merged from same-named parent fields |

The server also rejects a fragment that spreads itself, directly or through other fragments, and a document that defines two fragments with the same name. A document over a limit returns a GraphQL error with `extensions.code` set to `OPERATION_TOO_LARGE`. Over the token limit, you get a syntax error. Every query in this reference fits within these limits, and so does the full introspection query.

---

## Error Handling

### HTTP Errors

| Status | Condition | Response body |
|---|---|---|
| `404 Not Found` | Path other than `/`, `/health` and `/graphql` | `{ "error": "Not Found" }` |
| `413 Payload Too Large` | Request body over 64 KiB | `{ "error": "Payload Too Large" }` |

### GraphQL Errors

When a query is malformed or fails validation, the server returns an `errors` array. The status is HTTP 200 by default. It is 400 when the request sends `Accept: application/graphql-response+json`.

```json
{
  "errors": [
    {
      "message": "Cannot query field \"nonexistent\" on type \"Breed\". Did you mean \"notesEn\"?",
      "locations": [{ "line": 3, "column": 5 }],
      "extensions": { "code": "GRAPHQL_VALIDATION_FAILED" }
    }
  ]
}
```

A resource that doesn't exist returns `null` in `data`. This isn't an error:

```json
{ "data": { "breed": null } }
```

A server-side failure, such as a database error, returns an error with a generic message. It never returns empty data. The server doesn't cache responses that contain `errors`.

```json
{ "errors": [{ "message": "Unexpected error.", "path": ["breeds"] }], "data": null }
```

---

## Locale

All queries accept a `locale` argument (`"en"` or `"ja"`).

- With `locale: "ja"`, the locale-aware fields (`name`, `description` and the others) return Japanese.
- With `locale: "en"`, or with no `locale`, they return English.
- The fields with a language suffix (`nameEn`, `nameJa`, `descriptionEn` and the others) return their own language whatever the `locale`.
- `breeds` also sorts by `locale`: by `kana` for `"ja"` and by `nameEn` otherwise. The other list queries return rows in the order they were added and don't sort.

```graphql
# Locale-aware fields (recommended for display)
query {
  breeds(locale: "ja") {
    name        # returns nameJa
    description # returns descriptionJa
  }
}

# Fetch both languages at once
query {
  breeds {
    nameEn
    nameJa
  }
}
```

---

## ID Resolution

Every single-item query accepts a numeric `id` or a readable `slug`. Give one of them:

- `id` must be a decimal integer string such as `"1"` or `"42"` (no sign, spaces, leading zeros or decimals) and only matches by id. Anything else returns `null`.
- `slug` must match the stored slug exactly (lowercase, hyphenated, e.g. `"golden-retriever"`). It is never interpreted as an id, so `slug: "1"` does not return the row with id 1.
- If both are given, `id` is used.

```graphql
# Each of the following is a separate query:
query { breed(id: "1", locale: "en") { nameEn } }
query { breed(slug: "golden-retriever", locale: "en") { nameEn } }
query { size(slug: "large") { nameEn breeds { edges { node { nameEn } } } } }
query { disease(slug: "hip-dysplasia") { nameEn breeds { edges { node { nameEn } } } } }
```

If neither `id` nor `slug` is provided, the query returns `null`.

---

## Data Model

### Breed

The central type of the API.

#### Identity

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `slug` | `String` | URL-safe slug (e.g. `golden-retriever`) |
| `locale` | `String` | Locale used for computed fields in this response |
| `name` | `String` | Locale-aware breed name (`nameJa` when `locale:"ja"`, else `nameEn`) |
| `nameEn` | `String` | English name |
| `nameJa` | `String` | Japanese name |
| `kana` | `String` | Katakana reading, used to sort Japanese names |
| `isHumanReviewed` | `Boolean` | `true` once a person has checked the entry |
| `updatedAt` | `String` | Day the content last changed (`YYYY-MM-DD`) |

#### Text content (bilingual pairs)

Each content field has an `En` and `Ja` variant plus a locale-aware shortcut.

| Shortcut | `En` variant | `Ja` variant | Description |
|---|---|---|---|
| `description` | `descriptionEn` | `descriptionJa` | General overview |
| `history` | `historyEn` | `historyJa` | Breed history |
| `features` | `featuresEn` | `featuresJa` | Physical characteristics |
| `traits` | `traitsEn` | `traitsJa` | Temperament and personality |
| `health` | `healthEn` | `healthJa` | Health notes |
| `notes` | `notesEn` | `notesJa` | Miscellaneous notes |
| `origin` | `originEn` | `originJa` | Country / region of origin description |

A breed may not have every text yet. Then the `En` and `Ja` fields return `null`, and the shortcut returns an empty string.

#### Physical measurements

| Field | Type | Description |
|---|---|---|
| `minHeight` | `Float` | Minimum height (cm) |
| `maxHeight` | `Float` | Maximum height (cm) |
| `minWeight` | `Float` | Minimum weight (kg) |
| `maxWeight` | `Float` | Maximum weight (kg) |
| `lifeExpectancy` | `Float` | Typical life span (years) |

#### Attribute relations (many-to-one)

| Field | Type | Description |
|---|---|---|
| `size` | `Size` | Body size category, from the weight |
| `kennelClubSize` | `Size` | Size the American Kennel Club gives, or else The Royal Kennel Club; null when neither lists the breed |
| `country` | `Country` | Country of origin |
| `role` | `Role` | Breed purpose / working role |
| `coat` | `Coat` | Coat type |
| `body` | `Body` | Body type |
| `head` | `Head` | Head shape |
| `leg` | `Leg` | Leg type |
| `status` | `Status` | Whether the breed exists today: existent, rare, endangered, extinct, unidentified, or legendary for dogs of myth and folklore |
| `breedType` | `BreedType` | Purebred, landrace or designer cross. `null` for legendary dogs |

#### Many-to-many relations

| Field | Type | Description |
|---|---|---|
| `colors(locale: String)` | `ColorConnection!` | Coat colors |
| `eyes(locale: String)` | `EyeConnection!` | Eye colors |
| `patterns(locale: String)` | `PatternConnection!` | Coat patterns |
| `ears(locale: String)` | `EarConnection!` | Ear shapes |
| `tails(locale: String)` | `TailConnection!` | Tail shapes |
| `diseases(locale: String)` | `DiseaseConnection!` | Associated health conditions |
| `aliases` | `[BreedAlias!]!` | Alternative names for this breed |

#### Kennel club registrations (many-to-one)

| Field | Type | Description |
|---|---|---|
| `americanKennelClub` | `AmericanKennelClub` | AKC group |
| `australianNationalKennelCouncil` | `AustralianNationalKennelCouncil` | ANKC group |
| `canadianKennelClub` | `CanadianKennelClub` | CKC group |
| `federationCynologiqueInternationale` | `FederationCynologiqueInternationale` | FCI group |
| `japanKennelClub` | `JapanKennelClub` | JKC group |
| `newZealandKennelClub` | `NewZealandKennelClub` | NZKC group |
| `theKennelClub` | `TheKennelClub` | KC (UK) group |
| `unitedKennelClub` | `UnitedKennelClub` | UKC group |

#### Media

| Field | Type | Description |
|---|---|---|
| `media` | `[BreedMedia!]!` | Images and videos for this breed |

---

### BreedMedia

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `type` | `String!` | `"IMAGE"` or `"VIDEO"` |
| `url` | `String!` | Absolute URL to the asset (served from Cloudflare R2) |
| `order` | `Int!` | Display order (0 = primary image: side view, 1 = front view) |
| `alt` | `String` | Locale-aware alt text |
| `altEn` | `String` | English alt text |
| `altJa` | `String` | Japanese alt text |

---

### Disease

Represents a health condition associated with one or more breeds.

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `slug` | `String` | URL-safe identifier (e.g. `hip-dysplasia`) |
| `nameEn` / `nameJa` | `String` | Bilingual name |
| `name` | `String` | Locale-aware name (English unless `locale` is `"ja"`) |
| `descriptionEn` / `descriptionJa` | `String` | Bilingual description |
| `description` | `String` | Locale-aware description |
| `sourceUrlEn` / `sourceUrlJa` | `String` | Source URL for the information |
| `sourceTitleEn` / `sourceTitleJa` | `String` | Title of the source page, as the page gives it |
| `sourceSiteNameEn` / `sourceSiteNameJa` | `String` | Name of the site or publication the source page belongs to |
| `breeds(locale: String)` | `BreedConnection!` | Breeds associated with this disease |
| `breedIds` | `[Int!]!` | IDs of associated breeds (for client-side filtering) |

---

### KennelClub

A kennel club itself, one row per club. The groups each club recognizes stay on their own types (`AmericanKennelClub`, `TheKennelClub`, …). The `slug` is the club's short key: `akc`, `ankc`, `ckc`, `fci`, `jkc`, `nzkc`, `kc`, `ukc`.

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `slug` | `String` | Club key (e.g. `akc`) |
| `abbreviation` | `String!` | Common abbreviation (e.g. `AKC`) |
| `nameEn` / `nameJa` | `String` | Bilingual name |
| `name` | `String` | Locale-aware name (English unless `locale` is `"ja"`) |
| `descriptionEn` / `descriptionJa` | `String` | Bilingual description |
| `description` | `String` | Locale-aware description |
| `country(locale: String)` | `Country` | Country the club belongs to; `null` for an international federation such as the FCI |

```graphql
query {
  kennelClubList(locale: "en") {
    slug
    abbreviation
    name
    country { slug name }
  }
}
```

---

### BreedAlias

Alternative names for a breed.

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `nameEn` | `String` | English alias |
| `nameJa` | `String` | Japanese alias |

Access via `breed { aliases { nameEn nameJa } }`.

---

### Connection Types

Many-to-many relations return a connection type, so cursor pagination can be added later.

```graphql
# All connection types share this structure:
type XxxConnection {
  edges: [XxxEdge!]!   # items
  totalCount: Int!      # total count (unaffected by future pagination)
}
type XxxEdge {
  node: Xxx!            # data payload
  cursor: String!       # opaque cursor — reserved for future pagination
}
```

Available connection types: `BreedConnection`, `ColorConnection`, `DiseaseConnection`, `EarConnection`, `EyeConnection`, `PatternConnection`, `TailConnection`.

Read the items from `edges[].node`. The API doesn't paginate yet, so a connection always returns every match. `cursor` is there for later use.

---

### Localized Interface

The attribute types (Size, Color, Country and the others), the kennel club group types, `Disease` and `KennelClub` implement the `Localized` interface:

| Field | Type | Description |
|---|---|---|
| `id` | `ID!` | Numeric ID |
| `name` | `String` | Locale-aware name |
| `nameEn` | `String` | English name |
| `nameJa` | `String` | Japanese name |
| `description` | `String` | Locale-aware description |
| `descriptionEn` | `String` | English description |
| `descriptionJa` | `String` | Japanese description |

The attribute types and kennel club group types also have these fields:

| Field | Type | Description |
|---|---|---|
| `slug` | `String` | URL-safe slug |
| `breeds(locale: String)` | `BreedConnection!` | Breeds filed under this row |
| `breedIds` | `[Int!]!` | IDs of the breeds filed under this row |

Kennel club group types don't have `breedIds`. It's on the attribute types: Body, Coat, Color, Country, Ear, Eye, Head, Leg, Pattern, Role, Size, Status, BreedType and Tail. Use it to filter breeds on the client. See [BreedsDiscoveryIndex](#breedsdiscoveryindex).

`Color` also has `hexCodes: [String!]!`, the colors its name lists as `#rrggbb` in the order of the name, to draw a swatch with: Black And Tan has two, Black White And Tan three. `hexCode: String` is the first of them. Both are empty (`[]` and `null`) for `unknown` and `other`.

`Eye` has the same `hexCodes` and `hexCode`, for the color of the eye. Heterochromia has two, blue and brown. Both are empty for `unknown` and `other`.

`Country` also has `isoCode: String`, its ISO 3166-1 alpha-2 code in upper case (`JP`, `GB`), to draw a flag with or to join other country data. It is `null` for `unknown`, the continents, the regions, and places that have no code of their own, such as Tibet.

`Country`, `Role`, `Color`, `Pattern`, `Coat` and `Disease` also have `kana: String`, the katakana reading of `nameJa`, like a breed's `kana`. Sort Japanese names by it: a name such as 日本 (ニホン) or 牧羊犬 (ボクヨウケン) does not sort by its characters. A name with another in brackets, such as レトリバー（回収犬）, reads as the name before the brackets.

Some attribute types have an additional `parentId: ID` for hierarchical data:

| Type | `parentId` meaning |
|---|---|
| `Country` | Parent country (e.g. England → United Kingdom) |
| `Role` | Parent role category |
| `FederationCynologiqueInternationale` | Parent FCI group |

On `Country` and `Role`, `breedIds(includeDescendants: true)` also returns the breeds filed under every row below, so a continent lists the breeds of its regions and countries: `country(slug: "asia-continent") { breedIds(includeDescendants: true) }`. Without the argument, `breedIds` keeps to the breeds filed under the row itself, which for a continent or a region is usually none.

---

### BreedsDiscoveryIndex

The `breedsDiscoveryIndex` query returns this type. It holds everything a breed filter UI needs, in one request.

```graphql
type BreedsDiscoveryIndex {
  breeds: [Breed!]!                          # All (or filtered) breeds
  kennelClubs: BreedsDiscoveryKennelIndex!   # Each club's breed groups with breedIds
  attributes: BreedsDiscoveryAttributes!     # All attribute groups with breedIds
}

type BreedsDiscoveryKennelIndex {
  americanKennelClubs:                [BreedsDiscoveryKennelClub!]!
  australianNationalKennelCouncils:   [BreedsDiscoveryKennelClub!]!
  canadianKennelClubs:                [BreedsDiscoveryKennelClub!]!
  federationCynologiqueInternationales: [BreedsDiscoveryKennelClub!]!
  japanKennelClubs:                   [BreedsDiscoveryKennelClub!]!
  newZealandKennelClubs:              [BreedsDiscoveryKennelClub!]!
  theKennelClubs:                     [BreedsDiscoveryKennelClub!]!
  unitedKennelClubs:                  [BreedsDiscoveryKennelClub!]!
}

type BreedsDiscoveryKennelClub {
  id: ID!
  slug: String
  name: String     # locale-aware
  nameEn: String
  nameJa: String
  breedIds: [Int!]!
}

type BreedsDiscoveryAttributes {
  bodies:     [BreedsDiscoveryAttribute!]!
  coats:      [BreedsDiscoveryAttribute!]!
  colors:     [BreedsDiscoveryAttribute!]!
  countries:  [BreedsDiscoveryAttribute!]!
  ears:       [BreedsDiscoveryAttribute!]!
  eyes:       [BreedsDiscoveryAttribute!]!
  heads:      [BreedsDiscoveryAttribute!]!
  legs:       [BreedsDiscoveryAttribute!]!
  patterns:   [BreedsDiscoveryAttribute!]!
  roles:      [BreedsDiscoveryAttribute!]!
  sizes:      [BreedsDiscoveryAttribute!]!
  statuses:   [BreedsDiscoveryAttribute!]!
  breedTypes: [BreedsDiscoveryAttribute!]!
  tails:      [BreedsDiscoveryAttribute!]!
}

type BreedsDiscoveryAttribute {
  id: ID!
  slug: String
  name: String     # locale-aware
  nameEn: String
  nameJa: String
  description: String
  descriptionEn: String
  descriptionJa: String
  breedIds: [Int!]!
}
```

Fetch `breedsDiscoveryIndex` once when the page loads, and keep `breeds` and the `breedIds` lists in local state. When the user picks a filter, such as the medium size, intersect the breed IDs on the client. You don't need another request.

---

## Queries

### Quick Reference

| Query | Returns | Description |
|---|---|---|
| `breedsDiscoveryIndex(locale!, filter)` | `BreedsDiscoveryIndex!` | All breeds + full attribute/kennel club index in one request |
| `breeds(locale, sort, filter)` | `[Breed!]!` | List of all breeds |
| `breed(id, slug, locale)` | `Breed` | Single breed by numeric ID or slug |
| `diseases(locale)` | `[Disease!]!` | All diseases |
| `disease(id, slug, locale)` | `Disease` | Single disease by ID or slug |
| `kennelClubList(locale)` | `[KennelClub!]!` | All kennel clubs, each with its country |
| `kennelClub(id, slug, locale)` | `KennelClub` | Single kennel club by ID or slug (e.g. `akc`) |
| `sizes(locale)` | `[Size!]!` | All size categories |
| `size(id, slug, locale)` | `Size` | Single size by ID or slug |
| `countries(locale)` | `[Country!]!` | All countries |
| `country(id, slug, locale)` | `Country` | Single country by ID or slug |
| `roles(locale)` | `[Role!]!` | All roles |
| `role(id, slug, locale)` | `Role` | Single role by ID or slug |
| `coats(locale)` | `[Coat!]!` | All coat types |
| `coat(id, slug, locale)` | `Coat` | Single coat type by ID or slug |
| `colors(locale)` | `[Color!]!` | All colors |
| `color(id, slug, locale)` | `Color` | Single color by ID or slug |
| `eyes(locale)` | `[Eye!]!` | All eye colors |
| `eye(id, slug, locale)` | `Eye` | Single eye color by ID or slug |
| `patterns(locale)` | `[Pattern!]!` | All coat patterns |
| `pattern(id, slug, locale)` | `Pattern` | Single pattern by ID or slug |
| `ears(locale)` | `[Ear!]!` | All ear shapes |
| `ear(id, slug, locale)` | `Ear` | Single ear shape by ID or slug |
| `tails(locale)` | `[Tail!]!` | All tail shapes |
| `tail(id, slug, locale)` | `Tail` | Single tail shape by ID or slug |
| `bodies(locale)` | `[Body!]!` | All body types |
| `body(id, slug, locale)` | `Body` | Single body type by ID or slug |
| `heads(locale)` | `[Head!]!` | All head shapes |
| `head(id, slug, locale)` | `Head` | Single head shape by ID or slug |
| `legs(locale)` | `[Leg!]!` | All leg types |
| `leg(id, slug, locale)` | `Leg` | Single leg type by ID or slug |
| `statuses(locale)` | `[Status!]!` | All status values (`unknown`, `extinct`, `existent`, `endangered`, `rare`, `unidentified`, `legendary`) |
| `status(id, slug, locale)` | `Status` | Single status by ID or slug |
| `breedTypes(locale)` | `[BreedType!]!` | All breed types (`unknown`, `purebred`, `landrace`, `designer-cross`) |
| `breedType(id, slug, locale)` | `BreedType` | Single breed type by ID or slug |
| `americanKennelClubs(locale)` | `[AmericanKennelClub!]!` | All AKC groups |
| `americanKennelClub(id, slug, locale)` | `AmericanKennelClub` | Single AKC group by ID or slug |
| `australianNationalKennelCouncils(locale)` | `[AustralianNationalKennelCouncil!]!` | All ANKC groups |
| `australianNationalKennelCouncil(id, slug, locale)` | `AustralianNationalKennelCouncil` | Single ANKC group |
| `canadianKennelClubs(locale)` | `[CanadianKennelClub!]!` | All CKC groups |
| `canadianKennelClub(id, slug, locale)` | `CanadianKennelClub` | Single CKC group |
| `federationCynologiqueInternationales(locale)` | `[FederationCynologiqueInternationale!]!` | All FCI groups |
| `federationCynologiqueInternationale(id, slug, locale)` | `FederationCynologiqueInternationale` | Single FCI group |
| `japanKennelClubs(locale)` | `[JapanKennelClub!]!` | All JKC groups |
| `japanKennelClub(id, slug, locale)` | `JapanKennelClub` | Single JKC group |
| `newZealandKennelClubs(locale)` | `[NewZealandKennelClub!]!` | All NZKC groups |
| `newZealandKennelClub(id, slug, locale)` | `NewZealandKennelClub` | Single NZKC group |
| `theKennelClubs(locale)` | `[TheKennelClub!]!` | All KC (UK) groups |
| `theKennelClub(id, slug, locale)` | `TheKennelClub` | Single KC group |
| `unitedKennelClubs(locale)` | `[UnitedKennelClub!]!` | All UKC groups |
| `unitedKennelClub(id, slug, locale)` | `UnitedKennelClub` | Single UKC group |

### breeds / breed

```graphql
query {
  breeds(
    locale: String   # "en" (default) | "ja"
    sort:   String   # "asc" (default) | "desc"
    filter: String   # keyword search — see below
  ): [Breed!]!
}

query {
  breed(
    id:     ID       # numeric ID ("42") — provide id OR slug
    slug:   String   # human-readable slug ("shiba-inu")
    locale: String
  ): Breed           # null if not found; null if neither id nor slug provided
}
```

`filter` matches a substring of `nameEn`, `nameJa`, `descriptionEn` or `descriptionJa`. The server trims it and uses its first 100 characters. The match ignores case for ASCII letters only.

### breedsDiscoveryIndex

```graphql
query {
  breedsDiscoveryIndex(
    locale: String!  # required — "en" | "ja"
    filter: String   # optional keyword filter (same as breeds.filter)
  ): BreedsDiscoveryIndex!
}
```

### Master data (attribute types)

```graphql
# List
query { sizes(locale: String):    [Size!]!    }
query { countries(locale: String): [Country!]! }
query { roles(locale: String):    [Role!]!    }
query { coats(locale: String):    [Coat!]!    }
query { colors(locale: String):   [Color!]!   }
query { eyes(locale: String):     [Eye!]!     }
query { patterns(locale: String): [Pattern!]! }
query { ears(locale: String):     [Ear!]!     }
query { tails(locale: String):    [Tail!]!    }
query { bodies(locale: String):   [Body!]!    }
query { heads(locale: String):    [Head!]!    }
query { legs(locale: String):     [Leg!]!     }
query { statuses(locale: String): [Status!]!  }
query { breedTypes(locale: String): [BreedType!]!  }

# Single item — provide id OR slug
query { size(id: ID, slug: String, locale: String):    Size    }
query { country(id: ID, slug: String, locale: String): Country }
# ... same pattern for all types above
```

### Kennel club queries

```graphql
# List
query { americanKennelClubs(locale: String):                [AmericanKennelClub!]!                }
query { australianNationalKennelCouncils(locale: String):   [AustralianNationalKennelCouncil!]!   }
query { canadianKennelClubs(locale: String):                [CanadianKennelClub!]!                }
query { federationCynologiqueInternationales(locale: String): [FederationCynologiqueInternationale!]! }
query { japanKennelClubs(locale: String):                   [JapanKennelClub!]!                  }
query { newZealandKennelClubs(locale: String):              [NewZealandKennelClub!]!              }
query { theKennelClubs(locale: String):                     [TheKennelClub!]!                    }
query { unitedKennelClubs(locale: String):                  [UnitedKennelClub!]!                 }

# Single item — provide id OR slug
query { americanKennelClub(id: ID, slug: String, locale: String):                AmericanKennelClub                }
query { australianNationalKennelCouncil(id: ID, slug: String, locale: String):   AustralianNationalKennelCouncil   }
query { canadianKennelClub(id: ID, slug: String, locale: String):                CanadianKennelClub                }
query { federationCynologiqueInternationale(id: ID, slug: String, locale: String): FederationCynologiqueInternationale }
query { japanKennelClub(id: ID, slug: String, locale: String):                   JapanKennelClub                  }
query { newZealandKennelClub(id: ID, slug: String, locale: String):              NewZealandKennelClub              }
query { theKennelClub(id: ID, slug: String, locale: String):                     TheKennelClub                    }
query { unitedKennelClub(id: ID, slug: String, locale: String):                  UnitedKennelClub                 }
```

---

## Query Examples

### Breed list page

```graphql
query BreedList($locale: String) {
  breeds(locale: $locale) {
    id
    slug
    name
    description
    minWeight
    maxWeight
    minHeight
    maxHeight
    size { name slug }
    country { name slug }
    role { name slug }
    colors {
      edges { node { name slug } }
    }
    media { url type order }
  }
}
```

### Breed detail page

```graphql
query BreedDetail($id: ID!, $locale: String) {
  breed(id: $id, locale: $locale) {
    id
    slug
    isHumanReviewed
    updatedAt
    name
    nameEn
    nameJa
    kana
    description
    history
    features
    traits
    health
    notes
    minWeight
    maxWeight
    minHeight
    maxHeight
    size { name }
    country { name slug }
    role { name }
    coat { name }
    ears { edges { node { name } } }
    tails { edges { node { name } } }
    body { name }
    head { name }
    leg { name }
    status { name slug }
    colors {
      edges { node { name slug } }
      totalCount
    }
    eyes {
      edges { node { name slug } }
      totalCount
    }
    patterns {
      edges { node { name slug } }
      totalCount
    }
    americanKennelClub { name slug }
    federationCynologiqueInternationale { name slug }
    japanKennelClub { name slug }
    theKennelClub { name slug }
    media { id url type order alt }
  }
}
```

### Breed search

```graphql
query SearchBreeds($filter: String, $locale: String) {
  breeds(filter: $filter, locale: $locale) {
    id
    slug
    name
  }
}
```

### Breed discovery page (filter UI)

This query fetches everything a filterable breed list needs, in one request:

```graphql
query BreedsDiscovery($locale: String!) {
  breedsDiscoveryIndex(locale: $locale) {
    breeds {
      id
      slug
      name
      media { url order }
    }
    attributes {
      sizes    { id slug name breedIds }
      roles    { id slug name breedIds }
      coats    { id slug name breedIds }
      colors   { id slug name breedIds }
      countries { id slug name breedIds }
    }
    kennelClubs {
      americanKennelClubs  { id slug name breedIds }
      japanKennelClubs     { id slug name breedIds }
    }
  }
}
```

When the user picks a filter, intersect the `breedIds` lists, then filter the local `breeds` array. You don't need another request.

### Reverse lookup: breeds by attribute

```graphql
# All breeds with a specific color
query BreedsByColor($colorId: ID!, $locale: String) {
  color(id: $colorId, locale: $locale) {
    name
    breeds(locale: $locale) {
      edges { node { id slug name } }
      totalCount
    }
  }
}

# All breeds sorted by kana (Japanese reading order)
query BreedsByKana {
  breeds(locale: "ja", sort: "asc") {
    id
    nameJa
    kana
  }
}
```

### Disease lookup

```graphql
# All diseases
query { diseases(locale: "en") { nameEn slug } }

# Single disease by slug
query {
  disease(slug: "hip-dysplasia", locale: "en") {
    nameEn
    description
    breeds(locale: "en") {
      edges { node { id slug name } }
      totalCount
    }
  }
}

# Breed diseases and aliases
query {
  breed(slug: "golden-retriever", locale: "en") {
    nameEn
    diseases(locale: "en") {
      edges { node { nameEn slug } }
    }
    aliases { nameEn nameJa }
  }
}
```

### Fetch master data (for filter dropdowns)

```graphql
query MasterData($locale: String) {
  sizes(locale: $locale)    { id name slug }
  countries(locale: $locale) { id name slug }
  roles(locale: $locale)    { id name slug }
  coats(locale: $locale)    { id name slug }
  colors(locale: $locale)   { id name slug }
  patterns(locale: $locale) { id name slug }
}
```

---

## Making Requests

Send a query with HTTP POST and a JSON body. A query also works with GET and a `query` URL parameter. The server caches successful results for both methods until the data changes and marks an answer from the cache with `X-Cache: HIT`. Other URL parameters, such as a cache buster, don't change the cache key. The `Accept` header does, because it decides whether the response is `application/json` or `application/graphql-response+json`.

```typescript
const response = await fetch('https://api.iiinu.io/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    query: `
      query BreedDetail($locale: String) {
        breed(slug: "golden-retriever", locale: $locale) {
          id
          slug
          name
        }
      }
    `,
    variables: { locale: 'en' },
  }),
});

const { data, errors } = await response.json();
```

### Next.js App Router example

```typescript
// app/breeds/page.tsx
async function getBreeds(locale: string) {
  const res = await fetch('https://api.iiinu.io/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `query($locale: String) { breeds(locale: $locale) { id slug name } }`,
      variables: { locale },
    }),
    next: { revalidate: 3600 },
  });
  const { data } = await res.json();
  return data.breeds;
}
```

---

## Schema Introspection

The endpoint supports standard GraphQL introspection. Use it to read the schema from code or to generate TypeScript types.

```graphql
# Fetch all type names
query {
  __schema {
    types { name kind }
  }
}

# Inspect a specific type
query {
  __type(name: "Breed") {
    fields { name type { name kind } }
  }
}
```

With a tool like [GraphQL Code Generator](https://the-guild.dev/graphql/codegen):

```bash
npx graphql-code-generator --schema https://api.iiinu.io/graphql
```

---

## Notes

- **CORS**: Browsers can send GraphQL requests from any origin.
- **Pagination**: Every list query returns all its rows. Narrow the results on the server with `filter`, or fetch `breedsDiscoveryIndex` and filter by `breedIds` on the client.
- **Missing values**: Many fields can be `null`. A breed may not have every text or measurement yet.
- **Data quality**: AI wrote some of the data, and people are reviewing it. `isHumanReviewed` on `Breed` is `true` once a person has checked the entry.
- **Update date**: `updatedAt` on `Breed` is the day the content last changed, as an ISO 8601 date (`YYYY-MM-DD`).
