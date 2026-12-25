import { seedMaster } from "./seed-master";

export const patterns = [
  {
    nameEn: "Unknown",
    nameJa: "不明",
    kana: "フメイ",
    slug: "unknown",
    descriptionJa: null,
    descriptionEn: null,
  },
  {
    nameEn: "Bicolor",
    nameJa: "バイカラー",
    kana: "バイカラー",
    slug: "bicolor",
    descriptionJa: "体が2つの異なる色で構成されるパターン。",
    descriptionEn: "A coat made up of two distinct colors.",
  },
  {
    nameEn: "Brindle",
    nameJa: "ブリンドル",
    kana: "ブリンドル",
    slug: "brindle",
    descriptionJa: "地色に、虎のような縞模様が入るパターン。",
    descriptionEn: "Dark, tiger-like stripes over a lighter base color.",
  },
  {
    nameEn: "Grizzle",
    nameJa: "グリズル",
    kana: "グリズル",
    slug: "grizzle",
    descriptionJa: "1本の毛の根元と先で色が異なり、全体がくすんだ色合いに見えるパターン。",
    descriptionEn:
      "Hairs with a different color at the root and the tip, giving the coat a grayed look.",
  },
  {
    nameEn: "Harlequin",
    nameJa: "ハーレクイン",
    kana: "ハーレクイン",
    slug: "harlequin",
    descriptionJa:
      "白地に、輪郭の不規則な黒い斑が散らばるパターン。主にグレート・デーンで見られる。",
    descriptionEn:
      "Irregular, torn-edged black patches on a white background, seen mainly in the Great Dane.",
  },
  {
    nameEn: "Mask",
    nameJa: "マスク",
    kana: "マスク",
    slug: "mask",
    descriptionJa: "顔、とくに口のまわりが、体のほかの部分より暗い色になるパターン。",
    descriptionEn: "A face, especially the muzzle, that is darker than the rest of the body.",
  },
  {
    nameEn: "Merle",
    nameJa: "マール",
    kana: "マール",
    slug: "merle",
    descriptionJa:
      "地色がまだらに薄まり、濃い色の斑が不規則に残るパターン。ダックスフンドでは「ダップル」と呼ばれる。",
    descriptionEn:
      "A base color diluted unevenly, with irregular patches of the full color left in it. Called dapple in Dachshunds.",
  },
  {
    nameEn: "Parti",
    nameJa: "パーティ",
    kana: "パーティ",
    slug: "parti",
    descriptionJa: "体の大部分が白く、そこにほかの色の斑が入るパターン。",
    descriptionEn: "A mostly white coat with patches of another color.",
  },
  {
    nameEn: "Roan",
    nameJa: "ローン",
    kana: "ローン",
    slug: "roan",
    descriptionJa: "白い毛と色のついた毛が混ざり合い、全体が淡い色合いに見えるパターン。",
    descriptionEn: "White and colored hairs mixed together, giving an overall lighter appearance.",
  },
  {
    nameEn: "Sable",
    nameJa: "セーブル",
    kana: "セーブル",
    slug: "sable",
    descriptionJa: "明るい色の毛の先だけが黒いパターン。",
    descriptionEn: "Light-colored hairs with black tips.",
  },
  {
    nameEn: "Saddle",
    nameJa: "サドル",
    kana: "サドル",
    slug: "saddle",
    descriptionJa: "背中から脇腹にかけて、馬の鞍をのせたように濃い色が広がるパターン。",
    descriptionEn: "A dark area over the back and sides, shaped like a saddle.",
  },
  {
    nameEn: "Solid",
    nameJa: "ソリッド",
    kana: "ソリッド",
    slug: "solid",
    descriptionJa: "体全体が一色のパターン。",
    descriptionEn: "A coat of a single color over the whole body.",
  },
  {
    nameEn: "Spot",
    nameJa: "スポット",
    kana: "スポット",
    slug: "spot",
    descriptionJa: "地色の上に、はっきりした斑点が散らばるパターン。",
    descriptionEn: "Distinct spots scattered over the base color.",
  },
  {
    nameEn: "Tan",
    nameJa: "タン",
    kana: "タン",
    slug: "tan",
    descriptionJa:
      "黒や茶色などの地色に、目の上、口のまわり、胸、足などへ黄褐色の模様が入るパターン。",
    descriptionEn:
      "A dark base color with tan markings above the eyes and on the muzzle, chest and legs.",
  },
  {
    nameEn: "Tricolor",
    nameJa: "トライカラー",
    kana: "トライカラー",
    slug: "tricolor",
    descriptionJa: "3つの色で構成されるパターン。黒、白、茶色の組み合わせが多い。",
    descriptionEn: "A coat made up of three colors, most often black, white and tan.",
  },
  {
    nameEn: "Tuxedo",
    nameJa: "タキシード",
    kana: "タキシード",
    slug: "tuxedo",
    descriptionJa: "体の大部分が黒などの濃い色で、胸や足先などが白いパターン。",
    descriptionEn: "A mostly black or dark coat with white on areas such as the chest and feet.",
  },
  {
    nameEn: "Piebald",
    nameJa: "パイボールド",
    kana: "パイボールド",
    slug: "piebald",
    descriptionJa: "白地に、輪郭のはっきりした大きな色の斑が入るパターン。",
    descriptionEn: "Large, clearly edged patches of color on a white background.",
  },
  {
    nameEn: "Ticked",
    nameJa: "ティッキング",
    kana: "ティッキング",
    slug: "ticked",
    descriptionJa: "白い部分に、細かい色の斑点が散らばるパターン。",
    descriptionEn: "Small flecks of color scattered over the white areas of the coat.",
  },
  {
    nameEn: "Other",
    nameJa: "その他",
    kana: "ソノタ",
    slug: "other",
    descriptionJa: null,
    descriptionEn: null,
  },
];

const seedPatterns = () => seedMaster("patterns", "pattern", patterns);

export default seedPatterns;
