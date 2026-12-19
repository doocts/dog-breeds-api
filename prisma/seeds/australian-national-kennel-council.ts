import { seedMaster } from "./seed-master";

export const australianNationalKennelCouncils = [
  {
    nameEn: "Group 1 - Toys",
    slug: "group-1-toys",
    nameJa: "Group 1 - Toys",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 2 - Terriers",
    slug: "group-2-terriers",
    nameJa: "Group 2 - Terriers",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 3 - Gundogs",
    slug: "group-3-gundogs",
    nameJa: "Group 3 - Gundogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 4 - Hounds",
    slug: "group-4-hounds",
    nameJa: "Group 4 - Hounds",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 5 - Working Dogs",
    slug: "group-5-working-dogs",
    nameJa: "Group 5 - Working Dogs",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 6 - Utility",
    slug: "group-6-utility",
    nameJa: "Group 6 - Utility",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 7 - Non Sporting",
    slug: "group-7-non-sporting",
    nameJa: "Group 7 - Non Sporting",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedAustralianNationalKennelCouncils = () =>
  seedMaster(
    "Australian National Kennel Councils",
    "australianNationalKennelCouncil",
    australianNationalKennelCouncils,
  );

export default seedAustralianNationalKennelCouncils;
