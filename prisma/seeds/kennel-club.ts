import { seedMaster } from "./seed-master";

/** One row per kennel club. Slugs match the club keys used in kennel club group URLs. */
export const kennelClubs = [
  {
    slug: "akc",
    abbreviation: "AKC",
    nameEn: "American Kennel Club",
    nameJa: "アメリカン・ケネル・クラブ",
    countrySlug: "usa",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "ankc",
    abbreviation: "ANKC",
    nameEn: "Australian National Kennel Council",
    nameJa: "オーストラリアン・ナショナル・ケネル・カウンシル",
    countrySlug: "australia",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "ckc",
    abbreviation: "CKC",
    nameEn: "Canadian Kennel Club",
    nameJa: "カナディアン・ケネル・クラブ",
    countrySlug: "canada",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "fci",
    abbreviation: "FCI",
    nameEn: "Fédération Cynologique Internationale",
    nameJa: "国際畜犬連盟",
    countrySlug: null,
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "jkc",
    abbreviation: "JKC",
    nameEn: "Japan Kennel Club",
    nameJa: "ジャパンケネルクラブ",
    countrySlug: "japan",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "nzkc",
    abbreviation: "NZKC",
    nameEn: "New Zealand Kennel Club",
    nameJa: "ニュージーランド・ケネル・クラブ",
    countrySlug: "new-zealand",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "kc",
    abbreviation: "KC",
    nameEn: "The Kennel Club",
    nameJa: "ザ・ケネルクラブ",
    countrySlug: "united-kingdom",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    slug: "ukc",
    abbreviation: "UKC",
    nameEn: "United Kennel Club",
    nameJa: "ユナイテッド・ケネル・クラブ",
    countrySlug: "usa",
    descriptionEn: null,
    descriptionJa: null,
  },
];

const seedKennelClubs = () => seedMaster("Kennel Clubs", "kennelClub", kennelClubs);

export default seedKennelClubs;
