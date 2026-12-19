import { seedMaster } from "./seed-master";

export const statuses = [
  {
    nameEn: "Unknown",
    nameJa: "不明",
    slug: "unknown",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Extinct",
    nameJa: "絶滅",
    slug: "extinct",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Existent",
    nameJa: "生存",
    slug: "existent",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Endangered",
    nameJa: "絶滅危惧",
    slug: "endangered",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Rare",
    nameJa: "希少",
    slug: "rare",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Unidentified",
    nameJa: "未確認",
    slug: "unidentified",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedStatuses = () => seedMaster("statuses", "status", statuses);

export default seedStatuses;
