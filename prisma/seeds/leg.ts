import { seedMaster } from "./seed-master";

export const legs = [
  {
    nameEn: "Unknown",
    nameJa: "不明",
    descriptionJa: null,
    descriptionEn: null,
    slug: "unknown",
  },
  {
    nameEn: "Long-legged",
    nameJa: "長い四肢",
    descriptionJa:
      "脚が長く、体に比べて長い脚を持つ犬種が該当する。グレイハウンドやサルーキなどのシップ・ドッグが含まれる。",
    descriptionEn:
      "Refers to dog breeds with long legs that are proportionally longer compared to their body. Includes sighthound breeds like Greyhounds and Salukis.",
    slug: "long",
  },
  {
    nameEn: "Moderate-legged",
    nameJa: "中程度の四肢",
    descriptionJa:
      "脚の長さが体に適度に調和している犬種が該当する。一般的な多くの犬種で見られる形状である。",
    descriptionEn:
      "Refers to dog breeds with legs of moderate length that are in proportion to their body. This shape is commonly seen in many dog breeds.",
    slug: "moderate",
  },
  {
    nameEn: "Short-legged",
    nameJa: "短い四肢",
    descriptionJa:
      "脚が短く、体に比べて短い脚を持つ犬種が該当する。ダックスフンドやコーギーなどの短足犬が含まれる。",
    descriptionEn:
      "Refers to dog breeds with short legs that are proportionally shorter compared to their body. Includes short-legged breeds like Dachshunds and Corgis.",
    slug: "short",
  },
  {
    nameEn: "Other",
    nameJa: "その他",
    descriptionJa: null,
    descriptionEn: null,
    slug: "other",
  },
];

const seedLegs = () => seedMaster("legs", "leg", legs);

export default seedLegs;
