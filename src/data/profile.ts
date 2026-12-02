import type { ContactChannel } from "@/types";

/* ==========================================================================
   Creator profile. Only facts provided by the creator are written here.
   "experience" = 実際の経験 / "goals" = これからの目標 — keep them separate.
   ========================================================================== */

export const profile = {
  name: "yoshi_pawn",
  affiliation: "大学 電気工学科",
  role: "Game Developer / 3D Modeler",
  avatar: {
    src: "/images/profile/avatar.png",
    alt: "yoshi_pawn が Blender で制作したオリジナルアバター。水色の長い髪と青い服のキャラクター",
  },
  icon: {
    src: "/images/profile/icon.jpg",
    alt: "yoshi_pawn のアイコン。水色と青の四角形を組み合わせたひし形の図案",
  },

  /** HOME / ABOUT の短い紹介文 */
  intro: [
    "はじめまして、yoshi_pawn です。大学の電気工学科で学びながら、Blender による3Dモデリングと Unity によるゲーム制作に取り組んでいます。",
    "昔からものづくりが好きで、作った3Dモデルを使ってゲームを制作したいと考え、Unity にも取り組んでいます。",
  ],

  /** CREATIVE HISTORY — 実際の経験のみ */
  history: [
    {
      period: "高校時代",
      title: "Blender をはじめる",
      body: "部活動の先輩に教えてもらったことをきっかけに Blender を使いはじめました。",
    },
    {
      period: "これまで",
      title: "Unity でのゲーム制作",
      body: "作った3Dモデルを使ってゲームを作りたいと考え、Unity を学びはじめました。学習のために 2D シューティングゲームやコマンドゲームを制作しました。",
    },
    {
      period: "現在",
      title: "アバター制作とゲームシステムの実装",
      body: "VRChat 向けのアバター制作を続けています。キャラクターだけでなく、小物や空間など幅広い種類の3Dモデルを制作しています。Unity ではゲームシステムやギミックの実装に取り組んでいます。",
    },
  ],

  /**
   * SKILLS — 経験の内容を文章で記載（習熟度の数値化はしない）。
   * status: "practice" = 実際に使用している / "study" = 学習中
   */
  skills: [
    {
      code: "SK-01",
      name: "Blender",
      category: "3D MODELING",
      status: "practice" as const,
      detail:
        "高校時代から使用。VRChat 向けアバター、機械や小物、空間のモデルを制作しています。",
      items: ["モデリング", "リギング", "表情の制作", "マテリアル", "コンポジティング"],
      learning: ["UV展開", "テクスチャ", "ノーマルマップ"],
    },
    {
      code: "SK-02",
      name: "Unity",
      category: "GAME ENGINE",
      status: "practice" as const,
      detail:
        "2D シューティングゲームとコマンドゲームを制作。現在はゲームシステムやギミックの実装に取り組んでいます。",
      items: ["2D ゲーム制作", "ゲームシステムの実装"],
      learning: ["ギミックの実装", "3D ゲーム開発"],
    },
    {
      code: "SK-03",
      name: "C#",
      category: "PROGRAMMING",
      status: "practice" as const,
      detail: "Unity でのゲーム制作に使用しています。",
      items: ["Unity スクリプト"],
      learning: [],
    },
    {
      code: "SK-04",
      name: "電気工学",
      category: "ELECTRICAL ENGINEERING",
      status: "study" as const,
      detail: "大学の電気工学科で学んでいます。",
      /** 具体的な学習分野が決まったら追加してください（例：電気回路、電子回路 など） */
      items: [],
      learning: [],
    },
  ],

  /** PHILOSOPHY */
  philosophy: {
    headline: "世界観と雰囲気を、いちばん大切に。",
    body: [
      "ゲーム制作では、世界観や雰囲気を特に大切にしています。",
      "単に機能を実装するだけでなく、遊ぶ人がその作品から受け取る体験や印象全体を意識して制作しています。",
    ],
  },

  /** FUTURE GOALS — すべて「これからの目標」 */
  goals: [
    { code: "G-01", title: "3Dキャラクター制作", body: "ゲームに登場するキャラクターを Blender で制作する。" },
    { code: "G-02", title: "Unity による3Dゲーム開発", body: "自分で作った3Dモデルを使い、3Dゲームを Unity で制作する。" },
    { code: "G-03", title: "ゲームコントローラーの制作", body: "ゲームを操作するためのコントローラーを電子工作で制作する。" },
    {
      code: "G-04",
      title: "ソフトウェアとハードウェアの両立",
      body: "電気工学の知識とゲーム開発の経験を活かし、ソフトウェアとハードウェアの両方を扱える技術を身につける。",
    },
  ],

  vision:
    "将来は、電気工学の知識とゲーム開発の経験を活かし、幅広い技術を扱えるクリエイターを目指しています。ゲーム会社への就職も視野に入れています。",
};

export const skillStatusLabel = {
  practice: "IN USE",
  study: "STUDYING",
} as const;

/* ==========================================================================
   Contact channels. value: null = 未設定（架空の連絡先は記載しない）
   ========================================================================== */

export const contactChannels: ContactChannel[] = [
  { key: "email", label: "EMAIL", labelJa: "メールアドレス", value: null, href: null },
  { key: "github", label: "GITHUB", labelJa: "GitHub", value: null, href: null },
  { key: "x", label: "X / TWITTER", labelJa: "SNS", value: null, href: null },
  { key: "vrchat", label: "VRCHAT", labelJa: "VRChat", value: null, href: null },
];
