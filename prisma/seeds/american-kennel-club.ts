import { seedMaster } from "./seed-master";

export const americanKennelClubs = [
  {
    nameEn: "Sporting Group",
    slug: "sporting-group",
    nameJa: "Sporting Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Hound Group",
    slug: "hound-group",
    nameJa: "Hound Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Working Group",
    slug: "working-group",
    nameJa: "Working Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Terrier Group",
    slug: "terrier-group",
    nameJa: "Terrier Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Toy Group",
    slug: "toy-group",
    nameJa: "Toy Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Non-Sporting Group",
    slug: "non-sporting-group",
    nameJa: "Non-Sporting Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Herding Group",
    slug: "herding-group",
    nameJa: "Herding Group",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Miscellaneous Class",
    slug: "miscellaneous-class",
    nameJa: "Miscellaneous Class",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Foundation Stock Service",
    slug: "foundation-stock-service",
    nameJa: "Foundation Stock Service",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedAmericanKennelClubs = () =>
  seedMaster("American Kennel Clubs", "americanKennelClub", americanKennelClubs);

export default seedAmericanKennelClubs;
