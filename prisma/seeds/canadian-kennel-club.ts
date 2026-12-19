import { seedMaster } from "./seed-master";

export const canadianKennelClubs = [
  {
    nameEn: "Sporting Dogs",
    slug: "sporting-dogs",
    nameJa: "Sporting Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Hounds",
    slug: "hounds",
    nameJa: "Hounds",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Working Dogs",
    slug: "working-dogs",
    nameJa: "Working Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Terriers",
    slug: "terriers",
    nameJa: "Terriers",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Toy Dogs",
    slug: "toy-dogs",
    nameJa: "Toy Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Non-Sporting Dogs",
    slug: "non-sporting-dogs",
    nameJa: "Non-Sporting Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Herding Dogs",
    slug: "herding-dogs",
    nameJa: "Herding Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Miscellaneous & Other Breeds",
    slug: "miscellaneous-and-other-breeds",
    nameJa: "Miscellaneous & Other Breeds",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedCanadianKennelClubs = () =>
  seedMaster("Canadian Kennel Clubs", "canadianKennelClub", canadianKennelClubs);

export default seedCanadianKennelClubs;
