import { seedMaster } from "./seed-master";

export const heads = [
  {
    nameEn: "Unknown",
    nameJa: "不明",
    descriptionJa: null,
    descriptionEn: null,
    slug: "unknown",
  },
  {
    nameEn: "Brachycephalic",
    nameJa: "ブラキセファリック",
    descriptionJa:
      "頭が幅広く、顔が短くて平らな形状を持つ犬種が該当する。フレンチ・ブルドッグやボストン・テリアなどが含まれる。",
    descriptionEn:
      "Refers to dog breeds with a wide head, short muzzle, and flat face. Includes breeds like French Bulldogs and Boston Terriers.",
    slug: "brachycephalic",
  },
  {
    nameEn: "Dolichocephalic",
    nameJa: "ドリコセファリック",
    descriptionJa:
      "頭が長く、狭くて細長い形状を持つ犬種が該当する。グレイハウンドやボルゾイなどのシップ・ドッグの一部が含まれる。",
    descriptionEn:
      "Refers to dog breeds with a long, narrow, and elongated head shape. Includes some sighthound breeds like Greyhounds and Borzois.",
    slug: "dolichocephalic",
  },
  {
    nameEn: "Mesocephalic",
    nameJa: "メソセファリック",
    descriptionJa:
      "頭の形状が中間的で、幅と長さがバランス良く調和している犬種が該当する。一般的な多くの犬種で見られる形状である。",
    descriptionEn:
      "Refers to dog breeds with a medium head shape where width and length are balanced and harmonious. This shape is seen in many common breeds.",
    slug: "mesocephalic",
  },
  {
    nameEn: "Other",
    nameJa: "その他",
    descriptionJa: null,
    descriptionEn: null,
    slug: "other",
  },
];

const seedHeads = () => seedMaster("heads", "head", heads);

export default seedHeads;
