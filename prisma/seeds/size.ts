import { seedMaster } from "./seed-master";

export const sizes = [
  {
    nameEn: "Unknown",
    nameJa: "不明",
    slug: "unknown",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    nameEn: "Giant Breeds",
    nameJa: "超大型犬",
    slug: "giant",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    nameEn: "Large Breeds",
    nameJa: "大型犬",
    slug: "large",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    nameEn: "Medium Breeds",
    nameJa: "中型犬",
    slug: "medium",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    nameEn: "Small Breeds",
    nameJa: "小型犬",
    slug: "small",
    descriptionEn: null,
    descriptionJa: null,
  },
  {
    nameEn: "Toy Breeds",
    nameJa: "超小型犬",
    slug: "toy",
    descriptionEn: null,
    descriptionJa: null,
  },
];

const seedSizes = () => seedMaster("sizes", "size", sizes);

export default seedSizes;
