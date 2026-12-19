import { seedMaster } from "./seed-master";

export const newZealandKennelClubs = [
  {
    nameEn: "Toys",
    slug: "toys",
    nameJa: "Toys",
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
    nameEn: "Gundogs",
    slug: "gundogs",
    nameJa: "Gundogs",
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
    nameEn: "Working",
    slug: "working",
    nameJa: "Working",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Utility",
    slug: "utility",
    nameJa: "Utility",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Non Sporting",
    slug: "non-sporting",
    nameJa: "Non Sporting",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedNewZealandKennelClubs = () =>
  seedMaster("New Zealand Kennel Clubs", "newZealandKennelClub", newZealandKennelClubs);

export default seedNewZealandKennelClubs;
