import { seedMaster } from "./seed-master";

export const unitedKennelClubs = [
  {
    nameEn: "Companion Dog",
    slug: "companion-dog",
    nameJa: "Companion Dog",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Guardian Dog",
    slug: "guardian-dog",
    nameJa: "Guardian Dog",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Gun Dog",
    slug: "gun-dog",
    nameJa: "Gun Dog",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Herding Dog",
    slug: "herding-dog",
    nameJa: "Herding Dog",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Northern Breed",
    slug: "northern-breed",
    nameJa: "Northern Breed",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Scenthound",
    slug: "scenthound",
    nameJa: "Scenthound",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Sighthound and Pariah",
    slug: "sighthound-and-pariah",
    nameJa: "Sighthound and Pariah",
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
];

const seedUnitedKennelClubs = () =>
  seedMaster("United Kennel Clubs", "unitedKennelClub", unitedKennelClubs);

export default seedUnitedKennelClubs;
