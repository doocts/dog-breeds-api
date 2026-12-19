import { seedMaster } from "./seed-master";

export const breedTypes = [
  {
    slug: "unknown",
    nameEn: "Unknown",
    nameJa: "不明",
    descriptionEn: "Too little is recorded about the dog to tell what kind of breed it was.",
    descriptionJa: "記録がほとんどなく、どのような種類の犬だったのか分からないものです。",
  },
  {
    slug: "purebred",
    nameEn: "Purebred",
    nameJa: "純血種",
    descriptionEn:
      "A breed with a fixed type maintained by controlled breeding, usually with a written standard.",
    descriptionJa: "計画的な繁殖によって姿や性質が固定され、多くは犬種標準をもつ犬種です。",
  },
  {
    slug: "landrace",
    nameEn: "Landrace",
    nameJa: "在来犬",
    descriptionEn:
      "A regional dog population shaped mainly by local use and environment rather than a closed studbook.",
    descriptionJa: "閉鎖的な血統登録よりも、土地の用途や環境によって形づくられてきた地域の犬です。",
  },
  {
    slug: "designer-cross",
    nameEn: "Designer Cross",
    nameJa: "デザイナークロス",
    descriptionEn:
      "A deliberate cross between two established breeds. It is not a formally recognised breed.",
    descriptionJa:
      "既存の2犬種を意図的に掛け合わせたミックスで、正式な犬種としては認められていません。",
  },
  {
    slug: "legendary",
    nameEn: "Legendary",
    nameJa: "空想",
    descriptionEn: "A dog known from myth, folklore or legend rather than as a real breed.",
    descriptionJa: "実在の犬種ではなく、神話や民間伝承、伝説の中で語られてきた犬です。",
  },
];

const seedBreedTypes = () => seedMaster("breed types", "breedType", breedTypes);

export default seedBreedTypes;
