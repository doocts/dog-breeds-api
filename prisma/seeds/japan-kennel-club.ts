import { seedMaster } from "./seed-master";

export const japanKennelClubs = [
  {
    nameEn: "Group 1: Sheepdogs and Cattle Dogs",
    slug: "group-1-sheepdogs-and-cattle-dogs",
    nameJa: "グループ1：牧羊犬・牧畜犬",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 2: Pinscher and Schnauzer, Molossoid, Swiss Mountain Dogs",
    slug: "group-2-pinscher-and-schnauzer-molossoid-swiss-mountain-dogs",
    nameJa: "グループ2：ピンシャー・シュナウザー類、モロシャン類、スイス山岳犬・牧畜犬",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 3: Terriers",
    slug: "group-3-terriers",
    nameJa: "グループ3：テリア",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 4: Dachshunds",
    slug: "group-4-dachshunds",
    nameJa: "グループ4：ダックスフント",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 5: Spitz and Primitive Types",
    slug: "group-5-spitz-and-primitive-types",
    nameJa: "グループ5：スピッツ・プリミティブタイプ",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 6: Scenthounds and Related Breeds",
    slug: "group-6-scenthounds-and-related-breeds",
    nameJa: "グループ6：嗅覚ハウンド及び関連犬種",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 7: Pointing Dogs",
    slug: "group-7-pointing-dogs",
    nameJa: "グループ7：ポインター・セター",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 8: Retrievers, Flushing Dogs, Water Dogs",
    slug: "group-8-retrievers-flushing-dogs-water-dogs",
    nameJa: "グループ8：鳥猟犬",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 9: Companion and Toy Dogs",
    slug: "group-9-companion-and-toy-dogs",
    nameJa: "グループ9：コンパニオン・トイドッグ",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Group 10: Sighthounds",
    slug: "group-10-sighthounds",
    nameJa: "グループ10：視覚ハウンド",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedJapanKennelClubs = () =>
  seedMaster("Japan Kennel Clubs", "japanKennelClub", japanKennelClubs);

export default seedJapanKennelClubs;
