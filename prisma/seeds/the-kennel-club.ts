import { seedMaster } from "./seed-master";

export const theKennelClubs = [
  {
    nameEn: "Gundog",
    slug: "gundog",
    nameJa: "Gundog",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Hound",
    slug: "hound",
    nameJa: "Hound",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Pastoral",
    slug: "pastoral",
    nameJa: "Pastoral",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Terrier",
    slug: "terrier",
    nameJa: "Terrier",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Toy",
    slug: "toy",
    nameJa: "Toy",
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
    nameEn: "Working",
    slug: "working",
    nameJa: "Working",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedTheKennelClubs = () => seedMaster("The Kennel Clubs", "theKennelClub", theKennelClubs);

export default seedTheKennelClubs;
