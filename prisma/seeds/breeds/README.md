# Breed Seed Files

Each breed lives in `prisma/seeds/breeds/<slug>/index.ts` and exports a single object with **`export default`**. The directory name must equal the breed's `slug` (the tests check this). Directories whose names start with `_` (such as [`_example`](./_example/index.ts)) are skipped by the loader, [`../breed.ts`](../breed.ts).

Fields not marked as required may be omitted. A single-value `*Slug` field set to `null` (or left out) creates no relation. Array fields default to `[]` in [`breed.ts`](../breed.ts) when omitted. The loader reads only the fields listed below (and an alias only `nameJa` and `nameEn`); a file with any other key, such as `id` or `media`, stops the seed with the file's name.

Images go in `<slug>/images/side.png` and `<slug>/images/front.png`; no other file names are used. At seed time [`../breed-media.ts`](../breed-media.ts) creates a `BreedMedia` row for each file that exists, pointing at `https://images.iiinu.io/breeds/<slug>/<view>.png`. Maintainers upload the files to the image host separately.

Breed files are executed by the seed loader, so they must contain plain data only. [`script/validate_seed_literal.mjs`](../../../script/validate_seed_literal.mjs) enforces this, and `prisma/seeds/__tests__/seed-integrity.test.ts` runs it over every committed breed.

## Adding or updating a breed

1. Copy [`_example/index.ts`](./_example/index.ts) to `prisma/seeds/breeds/<slug>/index.ts`, or edit the existing breed's file. Slugs are kebab-case ASCII: lowercase, accents removed, and anything other than letters, digits and single hyphens dropped (for example `golden-retriever`, `hamiltonstovare`).
2. Fill in the fields described below. Every bilingual text field comes as a `…Ja` / `…En` pair.
3. Use only slugs that exist in the master files (tables below). Unknown slugs fail the tests and the seed.
4. Set `isHumanReviewed: true` only after a person has checked the content against reliable sources.
5. Set `updatedAt` to the day of the change whenever the content of the entry changes.
6. Run `pnpm test` and `pnpm prisma:reset` to check that the data seeds cleanly, then open a pull request.

## Field order ([`_example/index.ts`](./_example/index.ts))

Keep fields in this order. The file in the repository is authoritative; this is a copy for reference.

```typescript
export default {
  nameJa: '［日本語の犬種名］',
  nameEn: '[English breed name]',
  kana: '［かな表記］',
  aliases: [],
  slug: 'breed-slug-kebab-case',

  minHeight: null,
  maxHeight: null,
  minWeight: null,
  maxWeight: null,
  lifeExpectancy: null,

  descriptionJa: null,
  descriptionEn: null,
  historyJa: null,
  historyEn: null,
  featuresJa: null,
  featuresEn: null,
  traitsJa: null,
  traitsEn: null,
  healthJa: null,
  healthEn: null,
  notesJa: null,
  notesEn: null,
  originJa: null,
  originEn: null,

  diseaseSlugs: [],

  sizeSlug: null,
  roleSlug: null,
  coatSlug: null,
  bodySlug: null,
  headSlug: null,
  legSlug: null,
  breedTypeSlug: 'unknown', // Required, except for legendary dogs. Pick a value from the breedTypeSlug table below.
  statusSlug: null,
  countrySlug: null,

  colorSlugs: ['unknown'],
  earSlugs: ['unknown'],
  eyeSlugs: ['unknown'],
  patternSlugs: ['unknown'],
  tailSlugs: ['unknown'],

  federationCynologiqueInternationaleSlug: null,
  fciNumber: null,
  fciProvisional: null,
  americanKennelClubSlug: null,
  australianNationalKennelCouncilSlug: null,
  canadianKennelClubSlug: null,
  theKennelClubSlug: null,
  newZealandKennelClubSlug: null,
  unitedKennelClubSlug: null,
  japanKennelClubSlug: null,

  isHumanReviewed: false,
  updatedAt: null, // Required. The day the content last changed (YYYY-MM-DD).
};
```

The placeholders `［日本語の犬種名］` and `［かな表記］` stand for the Japanese breed name and its kana reading.

## Field summary (same order as above)

| # | Field | Type | Notes |
|:---:|---|---|---|
| 1 | `nameJa` | string | Required. |
| 2 | `nameEn` | string | Required. |
| 3 | `kana` | string \| null | |
| 4 | `aliases` | `{ nameJa?, nameEn? }[]` | May be empty. |
| 5 | `slug` | string | Required. kebab-case, used in URLs. |
| 6–9 | `minHeight` … `maxWeight` | number \| null | cm / kg. |
| 10 | `lifeExpectancy` | number \| null | Stored as `Int?` (years). |
| 11–24 | `descriptionJa` … `originEn` | string \| null | Long-text pairs. |
| 25 | `diseaseSlugs` | string[] | `slug` values from [`../disease.ts`](../disease.ts). |
| 26–34 | `sizeSlug` … `countrySlug` | string \| null | Must match a master `slug` exactly (`breedTypeSlug` is required except for legendary dogs; countries are in the country table). |
| 35–39 | `colorSlugs` / `earSlugs` / `eyeSlugs` / `patternSlugs` / `tailSlugs` | string[] | `slug` values from the multi-value tables below. |
| 40–42 | `federationCynologiqueInternationaleSlug`, `fciNumber`, `fciProvisional` | string \| null | The `Slug` connects to the FCI master; `fciNumber` / `fciProvisional` are scalar columns on `Breed`. |
| 43–49 | `americanKennelClubSlug` … `japanKennelClubSlug` | string \| null | Connects to each kennel club master by `slug`. |
| 50 | `isHumanReviewed` | boolean | [`Breed.isHumanReviewed`](../../schema.prisma), `@default(false)`. |
| 51 | `updatedAt` | string | Required. `YYYY-MM-DD`. |

---

## Basic information

| Field | Required | Description |
|---|:---:|---|
| `nameJa` | ✅ | Breed name in Japanese. Unique. |
| `nameEn` | ✅ | Breed name in English. Unique. |
| `kana` | | Kana reading of the breed name, used for sorting in the Japanese locale. |
| `aliases` | | Alternative names. Each item is `{ nameJa?: string; nameEn?: string }` (the type in [`breed.ts`](../breed.ts)). Use `[]` if there are none. |
| `slug` | ✅ | URL slug (for example `beagle`). Unique, kebab-case. |

Example of a bilingual alias: `aliases: [{ nameJa: '秋田犬', nameEn: 'Akita Inu' }]`.

---

## Size

| Field | Unit | Description |
|---|---|---|
| `minHeight` | cm | Minimum height at the withers |
| `maxHeight` | cm | Maximum height at the withers |
| `minWeight` | kg | Minimum weight |
| `maxWeight` | kg | Maximum weight |

---

## Life expectancy

| Field | Unit | Description |
|---|---|---|
| `lifeExpectancy` | years | Average life expectancy. `null` if unknown. |

---

## Text fields

Each pair holds Japanese (`Ja`) and English (`En`) text. All are optional (`null`). Aim for about 400 characters each, ending with punctuation, and do not include citations or footnote markers.

| `…Ja` | `…En` | Description |
|---|---|---|
| `descriptionJa` | `descriptionEn` | Overview of the breed. |
| `historyJa` | `historyEn` | History and origins. |
| `featuresJa` | `featuresEn` | Appearance and physical features. |
| `traitsJa` | `traitsEn` | Temperament and personality. |
| `healthJa` | `healthEn` | Health concerns and common conditions. |
| `notesJa` | `notesEn` | Additional notes (culture, anecdotes, etc.). |
| `originJa` | `originEn` | Place of origin as text, more specific than the `countrySlug` country where useful. |

---

## Diseases (`diseaseSlugs`)

| Field | Description |
|---|---|
| `diseaseSlugs` | Slugs of related diseases. Only `slug` values defined in [`../disease.ts`](../disease.ts) are allowed; an undefined slug fails the tests and the seed. Add a new disease to `disease.ts` first, and map synonyms to an existing slug. Use `[]` if there are none. |

---

## Single-value slug fields

These follow the text fields and `diseaseSlugs`, in the same order as [`_example/index.ts`](./_example/index.ts) (`sizeSlug` → … → `countrySlug`).

If the value is `null` or the key is omitted, [`breed.ts`](../breed.ts) creates no relation. Values must match the master's `slug` exactly. The tables list each master in the order of its `../<master>.ts` file.

### `sizeSlug` — [`../size.ts`](../size.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `giant` | Giant Breeds |
| `large` | Large Breeds |
| `medium` | Medium Breeds |
| `small` | Small Breeds |
| `toy` | Toy Breeds |

Choose the size from the weight: take the midpoint of `minWeight` and `maxWeight`, or the one of them that is set. Under 4 kg is `toy`, 4 to under 10 kg `small`, 10 to under 25 kg `medium`, 25 to under 45 kg `large`, and 45 kg or more `giant`. One scale for every breed keeps the sizes comparable; kennel clubs label only some breeds, and on scales of their own.

With no weight, use the size the American Kennel Club gives the breed in its breed list (XSmall → `toy`, Small → `small`, Medium → `medium`, Large → `large`, XLarge → `giant`), then the size on the breed's page at The Royal Kennel Club. With neither, keep the current value.

### `kennelClubSizeSlug` — [`../size.ts`](../size.ts)

The size a kennel club gives the breed, on the same scale as `sizeSlug`. Use the American Kennel Club's breed list (XSmall → `toy`, Small → `small`, Medium → `medium`, Large → `large`, XLarge → `giant`). If the AKC doesn't list the breed, use the size on its page at The Royal Kennel Club, and pick by the weight when the RKC's size spans two of ours. Leave the field out when neither club lists the breed. It can differ from `sizeSlug`, which follows the weight: the AKC calls the Pembroke Welsh Corgi small, while its weight makes it medium.

### `roleSlug` — [`../role.ts`](../role.ts)

Roles form a hierarchy; the parent `slug` corresponds to the master's `parentId`.

| `slug` | nameEn | Parent `slug` |
|---|---|---|
| `unknown` | Unknown | — |
| `work` | Working dogs | — |
| `hunt` | Hunting dogs | `work` |
| `hound` | Hounds | `hunt` |
| `sight` | Sighthound | `hound` |
| `grey` | Greyhound | `sight` |
| `scent` | Scenthound | `hound` |
| `lurcher` | Lurchers | `hunt` |
| `gun` | Gun dogs | `hunt` |
| `retriever` | Retrievers | `gun` |
| `setter` | Setters | `gun` |
| `spaniel` | Spaniels | `gun` |
| `pointer` | Pointers | `gun` |
| `water` | Water dogs | `gun` |
| `tree` | Treeing dogs | `hunt` |
| `feist` | Feists | `tree` |
| `terrier` | Terriers | `hunt` |
| `cur` | Curs | `hunt` |
| `dachshund` | Dachshund | `hunt` |
| `heeler` | Herding dogs | `work` |
| `sheep` | Sheep dogs | `heeler` |
| `cattle` | Cattle dogs | `heeler` |
| `sled` | Sled dog | `work` |
| `fight` | Fighting dog | — |
| `mastiff` | Mastiff | `fight` |
| `other` | Other | — |
| `companion` | Companion dogs | `other` |
| `guard` | Guard dogs | `work` |
| `livestock` | Livestock guardian dogs | `heeler` |

### `coatSlug` — [`../coat.ts`](../coat.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `curly` | Curly Coat |
| `double` | Double Coat |
| `hairless` | Hairless |
| `long` | Long Coat |
| `medium` | Medium Coat |
| `short` | Short Coat |
| `silky` | Silky Coat |
| `smooth` | Smooth Coat |
| `wire` | Wire Coat (Rough Coat) |
| `other` | Other |
| `corded` | Corded |
| `wavy` | Wavy |

### `bodySlug` — [`../body.ts`](../body.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `barrel` | Barrel-chested |
| `cobby` | Cobby build |
| `rectangular` | Rectangular build |
| `slab-side` | Slab-sided |
| `square` | Square build |
| `other` | Other |

### `headSlug` — [`../head.ts`](../head.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `brachycephalic` | Brachycephalic |
| `dolichocephalic` | Dolichocephalic |
| `mesocephalic` | Mesocephalic |
| `other` | Other |

### `legSlug` — [`../leg.ts`](../leg.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `long` | Long-legged |
| `moderate` | Moderate-legged |
| `short` | Short-legged |
| `other` | Other |

### `breedTypeSlug` — [`../breed-type.ts`](../breed-type.ts)

Required for every breed except legendary dogs (`statusSlug: "legendary"`), which are no kind of breed and keep `null`.

| `slug` | nameEn | When to use |
|---|---|---|
| `unknown` | Unknown | Only the name is recorded, so the kind of dog cannot be determined |
| `purebred` | Purebred | Has a breed standard or is a historically fixed breed (including extinct breeds) |
| `landrace` | Landrace | A regional or indigenous dog without a closed stud book |
| `designer-cross` | Designer Cross | A deliberate cross of two existing breeds; not a recognized breed |

### `statusSlug` — [`../status.ts`](../status.ts)

| `slug` | nameEn | When to use |
|---|---|---|
| `unknown` | Unknown | |
| `extinct` | Extinct | |
| `existent` | Existent | |
| `endangered` | Endangered | |
| `rare` | Rare | |
| `unidentified` | Unidentified | Recorded as a real dog, but nothing confirms that it exists or existed |
| `legendary` | Legendary | A dog from myth, folklore or legend (for example Cerberus). Leave `breedTypeSlug` as `null` |

### `countrySlug` — country of origin

Only `slug` values defined in the `countries` array of [`prisma/seeds/country.ts`](../country.ts) are valid. The table is in ascending `id` order (seed order). Rows without a parent are root nodes such as continents and "unknown".

The table between the `COUNTRY_SLUG_TABLE_START` / `END` comments is generated from `country.ts` and lists each country's `nameEn`, `nameJa` and parent region. After changing the master, update `country.ts` and regenerate the table from the repository root:

```bash
pnpm exec tsx script/gen-country-readme-table.ts
```

<!-- COUNTRY_SLUG_TABLE_START -->

| `slug` | nameEn | nameJa | Parent `slug` |
|---|---|---|---|
| `unknown` | Unknown | 不明 | — |
| `africa-continent` | Africa Continent | アフリカ | — |
| `asia-continent` | Asia Continent | アジア | — |
| `australia-continent` | Australia Continent | オーストラリア大陸 | — |
| `europe-continent` | Europe Continent | ヨーロッパ | — |
| `north-america-continent` | North America Continent | 北アメリカ | — |
| `south-america-continent` | South America Continent | 南アメリカ | — |
| `north-africa` | North Africa | 北アフリカ | `africa-continent` |
| `west-africa` | West Africa | 西アフリカ | `africa-continent` |
| `central-africa` | Central Africa | 中央アフリカ地域 | `africa-continent` |
| `east-africa` | East Africa | 東アフリカ | `africa-continent` |
| `southern-africa` | Southern Africa | 南部アフリカ | `africa-continent` |
| `middle-east` | Middle East | 中東 | `asia-continent` |
| `east-asia` | East Asia | 東アジア | `asia-continent` |
| `southeast-asia` | Southeast Asia | 東南アジア | `asia-continent` |
| `south-asia` | South Asia | 南アジア | `asia-continent` |
| `central-asia` | Central Asia | 中央アジア | `asia-continent` |
| `west-europe` | Western Europe | 西ヨーロッパ | `europe-continent` |
| `central-europe` | Central Europe | 中央ヨーロッパ | `europe-continent` |
| `east-europe` | Eastern Europe | 東ヨーロッパ | `europe-continent` |
| `north-europe` | Northern Europe | 北ヨーロッパ | `europe-continent` |
| `south-europe` | Southern Europe | 南ヨーロッパ | `europe-continent` |
| `north-america` | North America | 北アメリカ地域 | `north-america-continent` |
| `central-america` | Central America | 中央アメリカ | `north-america-continent` |
| `caribbean` | Caribbean region | カリブ海地域 | `north-america-continent` |
| `andean` | Andean region | アンデス地域 | `south-america-continent` |
| `brazil-plata` | Brazil-Plata region | ブラジル・プラタ地域 | `south-america-continent` |
| `amazon` | Amazon basin region | アマゾン川流域 | `south-america-continent` |
| `afghanistan` | Afghanistan | アフガニスタン | `central-asia` |
| `albania` | Albania | アルバニア | `south-europe` |
| `algeria` | Algeria | アルジェリア | `north-africa` |
| `andorra` | Andorra | アンドラ | `south-europe` |
| `angola` | Angola | アンゴラ | `central-africa` |
| `antigua-barbuda` | Antigua and Barbuda | アンティグア・バーブーダ | `caribbean` |
| `argentina` | Argentina | アルゼンチン | `brazil-plata` |
| `armenia` | Armenia | アルメニア | `central-asia` |
| `australia` | Australia | オーストラリア | `australia-continent` |
| `austria` | Austria | オーストリア | `central-europe` |
| `azerbaijan` | Azerbaijan | アゼルバイジャン | `central-asia` |
| `bahamas` | Bahamas | バハマ | `caribbean` |
| `bahrain` | Bahrain | バーレーン | `middle-east` |
| `bangladesh` | Bangladesh | バングラデシュ | `south-asia` |
| `barbados` | Barbados | バルバドス | `caribbean` |
| `belarus` | Belarus | ベラルーシ | `east-europe` |
| `belgium` | Belgium | ベルギー | `west-europe` |
| `belize` | Belize | ベリーズ | `central-america` |
| `benin` | Benin | ベナン | `west-africa` |
| `bhutan` | Bhutan | ブータン | `south-asia` |
| `bolivia` | Bolivia (Plurinational State of) | ボリビア | `andean` |
| `bosnia-herzegovina` | Bosnia and Herzegovina | ボスニア・ヘルツェゴビナ | `south-europe` |
| `botswana` | Botswana | ボツワナ | `southern-africa` |
| `brazil` | Brazil | ブラジル | `brazil-plata` |
| `brunei` | Brunei Darussalam | ブルネイ | `east-asia` |
| `bulgaria` | Bulgaria | ブルガリア | `east-europe` |
| `burkina` | Burkina Faso | ブルキナファソ | `west-africa` |
| `burundi` | Burundi | ブルンジ | `central-africa` |
| `caboverde` | Cabo Verde | カーボベルデ | `west-africa` |
| `cambodia` | Cambodia | カンボジア | `southeast-asia` |
| `cameroon` | Cameroon | カメルーン | `central-africa` |
| `canada` | Canada | カナダ | `north-america` |
| `car` | Central African Republic | 中央アフリカ共和国 | `central-africa` |
| `chad` | Chad | チャド | `central-africa` |
| `chile` | Chile | チリ | `andean` |
| `china` | China | 中国 | `east-asia` |
| `colombia` | Colombia | コロンビア | `andean` |
| `comoros` | Comoros | コモロ | `central-africa` |
| `congo` | Congo | コンゴ共和国(ブラザビル) | `central-africa` |
| `costarica` | Costa Rica | コスタリカ | `central-america` |
| `ivorycoast` | Cote D'Ivoire | コートジボワール | `west-africa` |
| `croatia` | Croatia | クロアチア | `south-europe` |
| `cuba` | Cuba | キューバ | `caribbean` |
| `cyprus` | Cyprus | キプロス | `south-europe` |
| `czechia` | Czech Republic | チェコ | `central-europe` |
| `north-korea` | Democratic People's Republic of Korea | 北朝鮮 | `east-asia` |
| `dr-congo` | Democratic Republic of the Congo | コンゴ民主共和国 | `central-africa` |
| `denmark` | Denmark | デンマーク | `north-europe` |
| `djibouti` | Djibouti | ジブチ | `east-africa` |
| `dominica` | Dominica | ドミニカ国 | `caribbean` |
| `dominican-republic` | Dominican Republic | ドミニカ共和国 | `caribbean` |
| `ecuador` | Ecuador | エクアドル | `andean` |
| `egypt` | Egypt | エジプト | `north-africa` |
| `elsalvador` | El Salvador | エルサルバドル | `central-america` |
| `equatorial-guinea` | Equatorial Guinea | 赤道ギニア | `central-africa` |
| `eritrea` | Eritrea | エリトリア | `east-africa` |
| `estonia` | Estonia | エストニア | `north-europe` |
| `eswatini` | Eswatini | エスワティニ | `southern-africa` |
| `ethiopia` | Ethiopia | エチオピア | `east-africa` |
| `fiji` | Fiji | フィジー | `australia-continent` |
| `finland` | Finland | フィンランド | `north-europe` |
| `france` | France | フランス | `west-europe` |
| `gabon` | Gabon | ガボン | `central-africa` |
| `gambia` | Gambia (Republic of the) | ガンビア | `west-africa` |
| `georgia` | Georgia | ジョージア | `central-asia` |
| `germany` | Germany | ドイツ | `west-europe` |
| `ghana` | Ghana | ガーナ | `west-africa` |
| `greece` | Greece | ギリシャ | `south-europe` |
| `grenada` | Grenada | グレナダ | `caribbean` |
| `guatemala` | Guatemala | グアテマラ | `central-america` |
| `guinea` | Guinea | ギニア | `west-africa` |
| `guineabissau` | Guinea Bissau | ギニアビサウ | `west-africa` |
| `guyana` | Guyana | ガイアナ | `amazon` |
| `haiti` | Haiti | ハイチ | `caribbean` |
| `honduras` | Honduras | ホンジュラス | `central-america` |
| `hungary` | Hungary | ハンガリー | `central-europe` |
| `iceland` | Iceland | アイスランド | `north-europe` |
| `india` | India | インド | `south-asia` |
| `indonesia` | Indonesia | インドネシア | `southeast-asia` |
| `iran` | Iran(Islamic Republic of) | イラン | `middle-east` |
| `iraq` | Iraq | イラク | `middle-east` |
| `ireland` | Ireland | アイルランド | `north-europe` |
| `israel` | Israel | イスラエル | `middle-east` |
| `italy` | Italy | イタリア | `south-europe` |
| `jamaica` | Jamaica | ジャマイカ | `caribbean` |
| `japan` | Japan | 日本 | `east-asia` |
| `jordan` | Jordan | ヨルダン | `middle-east` |
| `kazakhstan` | Kazakhstan | カザフスタン | `central-asia` |
| `kenya` | Kenya | ケニア | `east-africa` |
| `kiribati` | Kiribati | キリバス | `australia-continent` |
| `kuwait` | Kuwait | クウェート | `middle-east` |
| `kyrgyzstan` | Kyrgyzstan | キルギス | `central-asia` |
| `laos` | Lao People's Democratic Republic | ラオス | `southeast-asia` |
| `latvia` | Latvia | ラトビア | `north-europe` |
| `lebanon` | Lebanon | レバノン | `middle-east` |
| `lesotho` | Lesotho | レソト | `southern-africa` |
| `liberia` | Liberia | リベリア | `west-africa` |
| `libya` | Libya | リビア | `north-africa` |
| `liechtenstein` | Liechtenstein | リヒテンシュタイン | `west-europe` |
| `lithuania` | Lithuania | リトアニア | `north-europe` |
| `luxembourg` | Luxembourg | ルクセンブルク | `west-europe` |
| `madagascar` | Madagascar | マダガスカル | `east-africa` |
| `malawi` | Malawi | マラウイ | `southern-africa` |
| `malaysia` | Malaysia | マレーシア | `southeast-asia` |
| `maldives` | Maldives | モルディブ | `south-asia` |
| `mali` | Mali | マリ | `west-africa` |
| `malta` | Malta | マルタ | `south-europe` |
| `marshall-islands` | Marshall Islands | マーシャル諸島 | `australia-continent` |
| `mauritania` | Mauritania | モーリタニア | `west-africa` |
| `mauritius` | Mauritius | モーリシャス | `southern-africa` |
| `mexico` | Mexico | メキシコ | `north-america` |
| `micronesia` | Micronesia(Federated States of) | ミクロネシア連邦 | `australia-continent` |
| `monaco` | Monaco | モナコ | `west-europe` |
| `mongolia` | Mongolia | モンゴル | `east-asia` |
| `montenegro` | Montenegro | モンテネグロ | `south-europe` |
| `morocco` | Morocco | モロッコ | `north-africa` |
| `mozambique` | Mozambique | モザンビーク | `southern-africa` |
| `myanmar` | Myanmar | ミャンマー (ビルマ) | `southeast-asia` |
| `namibia` | Namibia | ナミビア | `southern-africa` |
| `nauru` | Nauru | ナウル | `australia-continent` |
| `nepal` | Nepal | ネパール | `south-asia` |
| `netherlands` | Netherlands | オランダ | `west-europe` |
| `new-zealand` | New Zealand | ニュージーランド | `australia-continent` |
| `nicaragua` | Nicaragua | ニカラグア | `central-america` |
| `niger` | Niger | ニジェール | `west-africa` |
| `nigeria` | Nigeria | ナイジェリア | `west-africa` |
| `north-macedonia` | North Macedonia | 北マケドニア | `south-europe` |
| `norway` | Norway | ノルウェー | `north-europe` |
| `oman` | Oman | オマーン | `middle-east` |
| `pakistan` | Pakistan | パキスタン | `south-asia` |
| `palau` | Palau | パラオ | `australia-continent` |
| `panama` | Panama | パナマ | `central-america` |
| `papua-new-guinea` | Papua New Guinea | パプアニューギニア | `australia-continent` |
| `paraguay` | Paraguay | パラグアイ | `brazil-plata` |
| `peru` | Peru | ペルー | `andean` |
| `philippines` | Philippines | フィリピン | `southeast-asia` |
| `poland` | Poland | ポーランド | `central-europe` |
| `portugal` | Portugal | ポルトガル | `south-europe` |
| `qatar` | Qatar | カタール | `middle-east` |
| `korea` | Republic of Korea | 韓国 | `east-asia` |
| `moldova` | Republic of Moldova | モルドバ | `east-europe` |
| `romania` | Romania | ルーマニア | `east-europe` |
| `russia` | Russian Federation | ロシア | `east-europe` |
| `rwanda` | Rwanda | ルワンダ | `east-africa` |
| `saint-kitts` | Saint Kitts and Nevis | セントクリストファー・ネーヴィス | `caribbean` |
| `saint-lucia` | Saint Lucia | セントルシア | `caribbean` |
| `saint-vincent` | Saint Vincent and the Grenadines | セントビンセント及びグレナディーン諸島 | `caribbean` |
| `samoa` | Samoa | サモア | `australia-continent` |
| `sanmarino` | San Marino | サンマリノ | `south-europe` |
| `saotome-principe` | Sao Tome and Principe | サントメ・プリンシペ | `central-africa` |
| `saudiarabia` | Saudi Arabia | サウジアラビア | `middle-east` |
| `senegal` | Senegal | セネガル | `west-africa` |
| `serbia` | Serbia | セルビア | `south-europe` |
| `seychelles` | Seychelles | セーシェル | `southern-africa` |
| `sierraleone` | Sierra Leone | シエラレオネ | `west-africa` |
| `singapore` | Singapore | シンガポール | `southeast-asia` |
| `slovakia` | Slovakia | スロバキア | `central-europe` |
| `slovenia` | Slovenia | スロベニア | `south-europe` |
| `solomon-islands` | Solomon Islands | ソロモン諸島 | `australia-continent` |
| `somalia` | Somalia | ソマリア | `east-africa` |
| `south-africa` | South Africa | 南アフリカ | `southern-africa` |
| `south-sudan` | South Sudan | 南スーダン | `east-africa` |
| `spain` | Spain | スペイン | `south-europe` |
| `srilanka` | Sri Lanka | スリランカ | `south-asia` |
| `sudan` | Sudan | スーダン | `north-africa` |
| `suriname` | Suriname | スリナム | `amazon` |
| `sweden` | Sweden | スウェーデン | `north-europe` |
| `switzerland` | Switzerland | スイス | `west-europe` |
| `syria` | Syrian Arab Republic | シリア | `middle-east` |
| `tajikistan` | Tajikistan | タジキスタン | `central-asia` |
| `thailand` | Thailand | タイ | `southeast-asia` |
| `timor` | Timor-Leste | 東ティモール | `southeast-asia` |
| `togo` | Togo | トーゴ | `west-africa` |
| `tonga` | Tonga | トンガ | `australia-continent` |
| `trinidad-tobago` | Trinidad and Tobago | トリニダード・トバゴ | `caribbean` |
| `tunisia` | Tunisia | チュニジア | `north-africa` |
| `turkey` | Turkey | トルコ | `middle-east` |
| `turkmenistan` | Turkmenistan | トルクメニスタン | `central-asia` |
| `tuvalu` | Tuvalu | ツバル | `australia-continent` |
| `uganda` | Uganda | ウガンダ | `east-africa` |
| `ukraine` | Ukraine | ウクライナ | `east-europe` |
| `uae` | United Arab Emirates | アラブ首長国連邦 | `middle-east` |
| `united-kingdom` | United Kingdom | イギリス | `north-europe` |
| `tanzania` | United Republic of Tanzania | タンザニア | `east-africa` |
| `usa` | United States of America | アメリカ合衆国 | `north-america` |
| `uruguay` | Uruguay | ウルグアイ | `brazil-plata` |
| `uzbekistan` | Uzbekistan | ウズベキスタン | `central-asia` |
| `vanuatu` | Vanuatu | バヌアツ | `australia-continent` |
| `venezuela` | Venezuela (Bolivarian Republic of) | ベネズエラ | `andean` |
| `vietnam` | Viet Nam | ベトナム | `southeast-asia` |
| `yemen` | Yemen | イエメン | `middle-east` |
| `zambia` | Zambia | ザンビア | `southern-africa` |
| `zimbabwe` | Zimbabwe | ジンバブエ | `southern-africa` |
| `greenland` | Greenland | グリーンランド | `denmark` |
| `tibet` | Tibet | チベット | `china` |
| `taiwan` | Taiwan | 台湾 | `east-asia` |

<!-- COUNTRY_SLUG_TABLE_END -->

---

## Multi-value slug fields

In [`breed.ts`](../breed.ts), `colorSlugs`, `earSlugs`, `eyeSlugs`, `patternSlugs` and `tailSlugs` default to an empty array when omitted. Each element must match a master `slug` exactly.

### `colorSlugs` — [`../color.ts`](../color.ts)

The master has around 160 colors, including combinations such as `black-and-tan`, `blue-merle` or `liver-roan`; see [`../color.ts`](../color.ts) for the full list. The base colors are:

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `black` | Black |
| `blue` | Blue |
| `brown` | Brown (Chocolate) |
| `cream` | Cream |
| `fawn` | Fawn |
| `gold` | Gold |
| `silver` | Silver (Grey) |
| `red` | Red |
| `tan` | Tan |
| `white` | White |
| `yellow` | Yellow |
| `other` | Other |

### `earSlugs` — [`../ear.ts`](../ear.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `bat` | Bat Ears |
| `butterfly` | Butterfly Ears |
| `button` | Button Ears |
| `candle-flame` | Candle Flame Ears |
| `crapped` | Cropped Ears |
| `drop` | Drop or Pendant Ears |
| `folded` | Folded Ears |
| `pendant` | Pendant Ears |
| `prick` | Prick or Erect Ears |
| `rose` | Rose Ears |
| `semi-prick` | Semi-prick or Semi-erect Ears |
| `other` | Other |

### `eyeSlugs` — [`../eye.ts`](../eye.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `black` | Black |
| `blue` | Blue |
| `brown` | Brown |
| `green` | Green |
| `grey` | Grey |
| `other` | Other |
| `amber` | Amber |
| `blue-gray` | Blue Gray |
| `chestnut` | Chestnut |
| `dark-brown` | Dark Brown |
| `gold` | Gold |
| `hazel` | Hazel |
| `heterochromia` | Heterochromia |
| `liver` | Liver |
| `opal` | Opal |
| `orange` | Orange |
| `red-brown` | Red Brown |
| `yellow` | Yellow |

### `patternSlugs` — [`../pattern.ts`](../pattern.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `bicolor` | Bicolor |
| `brindle` | Brindle |
| `grizzle` | Grizzle |
| `harlequin` | Harlequin |
| `mask` | Mask |
| `merle` | Merle |
| `parti` | Parti |
| `roan` | Roan |
| `sable` | Sable |
| `saddle` | Saddle |
| `solid` | Solid |
| `spot` | Spot |
| `tan` | Tan |
| `tricolor` | Tricolor |
| `tuxedo` | Tuxedo |
| `piebald` | Piebald |
| `ticked` | Ticked |
| `other` | Other |

### `tailSlugs` — [`../tail.ts`](../tail.ts)

| `slug` | nameEn |
|---|---|
| `unknown` | Unknown |
| `bloom` | Bloom Tail |
| `bob` | Bobtail |
| `brush` | Brush Tail |
| `crank` | Crank Tail |
| `curl` | Curled Tail |
| `curly` | Curly Tail or Corkscrew Tail |
| `dock` | Docked Tail |
| `bouble` | Double Curled Tail |
| `drop` | Drop Tail |
| `fan` | Fan Tail |
| `flagpole` | Flagpole Tail |
| `gay` | Gay Tail |
| `hook` | Hook Tail |
| `key` | Key Tail |
| `kink` | Kink Tail |
| `otter` | Otter Tail |
| `pot` | Pot Hook Tail |
| `pump` | Pump handle Tail |
| `rais` | Raised Tail |
| `rat` | Rat Tail |
| `ring` | Ring Tail |
| `saber` | Saber Tail |
| `screw` | Screw Tail |
| `sickle` | Sickle Tail |
| `squirrel` | Squirrel Tail |
| `stem` | Stern Tail |
| `straight` | Straight Tail |
| `whip` | Whip Tail |
| `other` | Other |
| `plume` | Plume Tail |

---

## Kennel clubs

All optional (`null`). [`breed.ts`](../breed.ts) connects a `*Slug` only when it is truthy; the value must match the master's `slug` exactly. For the FCI, `fciNumber` and `fciProvisional` are scalar columns on `Breed`.

| Field | Stored as | Master |
|---|---|---|
| `federationCynologiqueInternationaleSlug` | Connects to `FederationCynologiqueInternationale` by `slug` | [`../federation-cynologique-internationale.ts`](../federation-cynologique-internationale.ts) |
| `fciNumber` | `String?` on `Breed`. Three digits plus the variety letter of the FCI nomenclature, such as `"097e"`; `null` for a breed the FCI does not list | — |
| `fciProvisional` | `String?` on `Breed`. `"true"` while the FCI recognizes the breed only provisionally, otherwise `null` | — |
| `americanKennelClubSlug` | Connects to `AmericanKennelClub` by `slug` | [`../american-kennel-club.ts`](../american-kennel-club.ts) |
| `australianNationalKennelCouncilSlug` | Connects to `AustralianNationalKennelCouncil` | [`../australian-national-kennel-council.ts`](../australian-national-kennel-council.ts) |
| `canadianKennelClubSlug` | Connects to `CanadianKennelClub` | [`../canadian-kennel-club.ts`](../canadian-kennel-club.ts) |
| `theKennelClubSlug` | Connects to `TheKennelClub` | [`../the-kennel-club.ts`](../the-kennel-club.ts) |
| `newZealandKennelClubSlug` | Connects to `NewZealandKennelClub` | [`../new-zealand-kennel-club.ts`](../new-zealand-kennel-club.ts) |
| `unitedKennelClubSlug` | Connects to `UnitedKennelClub` | [`../united-kennel-club.ts`](../united-kennel-club.ts) |
| `japanKennelClubSlug` | Connects to `JapanKennelClub` | [`../japan-kennel-club.ts`](../japan-kennel-club.ts) |

---

## Other

| Field | Required | Description |
|---|:---:|---|
| `isHumanReviewed` | | Boolean on `Breed`, [`@default(false)`](../../schema.prisma). If the key is omitted, `breed.ts` leaves it unset and new rows get the database default `false`. Set it to `true` only after a person has reviewed the content. |
| `updatedAt` | ✅ | The day the content of this entry last changed, as `YYYY-MM-DD`. It is written by hand because every seed run rewrites all rows, so a database timestamp would claim that every breed changed. Leave it alone for changes of format only. |
