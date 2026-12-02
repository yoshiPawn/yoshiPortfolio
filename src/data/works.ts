import type { CategoryMeta, Work } from "@/types";

/* ==========================================================================
   WORKS DATA — すべての作品情報をここで一元管理します。

   ■ 作品を追加する
     1. 画像を public/images/<games|blender|process>/<slug>/ に置く
     2. 下の `works` 配列にオブジェクトを1つ追加する（型は src/types/index.ts）
     → 一覧・詳細ページ・HOME（featured: true の場合）に自動で反映されます。

   ■ 未確定の情報
     year / period / purpose は null、配列は [] のままにしてください。
     詳細ページで「未登録データ」として表示され、架空の情報は表示されません。
   ========================================================================== */

export const categories: CategoryMeta[] = [
  {
    key: "game",
    code: "GM",
    label: "GAME DEVELOPMENT",
    labelJa: "ゲーム開発",
    description: "Unity によるゲーム制作。ゲームシステムやギミックの実装。",
  },
  {
    key: "3d",
    code: "3D",
    label: "3D MODELING",
    labelJa: "3Dモデリング",
    description: "Blender によるキャラクター、機械、空間、小物のモデリング。",
  },
  {
    key: "other",
    code: "OT",
    label: "OTHER PROJECTS",
    labelJa: "その他",
    description: "電子工作など、ゲームと3D以外の制作。",
  },
];

export const works: Work[] = [
  /* ------------------------------------------------------------------ 3D */
  {
    id: "W-001",
    slug: "vrc-avatar",
    title: "YOSHI_PAWN AVATAR",
    titleJa: "オリジナル VRChat アバター",
    category: "3d",
    year: null,
    period: null,
    featured: true,
    thumbnail: {
      src: "/images/blender/vrc-avatar/main.png",
      alt: "水色の長い髪と青い服のオリジナルアバターが、ウインクしながら座っているポーズ",
      position: "50% 18%",
    },
    mainImage: {
      src: "/images/blender/vrc-avatar/main.png",
      alt: "水色の長い髪と青い服のオリジナルアバターが、ウインクしながら座っているポーズ",
    },
    summary: "自分の VRChat アバターを自作したいと考えて制作した、オリジナルキャラクター。",
    description: [
      "VRChat で使用するために制作した、自分自身のオリジナルアバターです。",
      "アイコンのイメージを服や髪の色に反映し、ウインクなどの表情も制作しました。モーションをさせるためにリギングも行っています。",
    ],
    purpose: "自分の VRChat アバターを自作してみたいと考え、制作しました。",
    software: ["Blender"],
    roles: ["モデリング", "表情の制作", "リギング"],
    techniques: ["キャラクターモデリング", "表情の制作", "リギング", "配色設計"],
    process: [],
    gallery: [
      {
        src: "/images/blender/vrc-avatar/main.png",
        alt: "オリジナルアバターの全身",
        caption: "全身 — ウインクの表情",
      },
      {
        src: "/images/profile/icon.jpg",
        alt: "水色と青の四角形を組み合わせたひし形のアイコン",
        caption: "配色の元になったアイコン",
      },
    ],
    videos: [],
    highlights: [
      {
        title: "アイコンから配色を設計",
        description: "自分のアイコンのイメージを、服と髪の色に反映しました。",
      },
      {
        title: "表情の制作",
        description: "ウインクなど、アバターとして使うための表情を制作しました。",
      },
      {
        title: "リギング",
        description: "モーションをさせるために、モデルにリギングを行いました。",
      },
    ],
    challenges: [],
  },
  {
    id: "W-002",
    slug: "mech-hand",
    title: "HAND",
    titleJa: "機械の手とエフェクト",
    category: "3d",
    year: null,
    period: null,
    featured: true,
    thumbnail: {
      src: "/images/blender/mech-hand/render.png",
      alt: "シアンの発光ラインを持つ黒い機械の手が、青い電撃をまとった球体をつかんでいるレンダリング画像",
    },
    mainImage: {
      src: "/images/blender/mech-hand/render.png",
      alt: "シアンの発光ラインを持つ黒い機械の手が、青い電撃をまとった球体をつかんでいるレンダリング画像",
    },
    summary: "かっこいい機械とエフェクトを作りたいと考えて制作した、機械の手の作品。",
    description: [
      "機械の手と、光を放つエフェクトを組み合わせた作品です。",
      "マテリアルのエミッションとコンポジティングのグレアを使い、未来的に発光する機械を表現しました。",
    ],
    purpose: "かっこいい機械とエフェクトを作ってみたいと考え、制作しました。",
    software: ["Blender"],
    roles: ["モデリング", "マテリアル", "エフェクト", "コンポジティング"],
    techniques: ["エミッション", "グレア（コンポジティング）", "アルファのグラデーション"],
    process: [
      {
        title: "モデリング",
        description: "機械の手の形状を制作した段階のモデルです。",
        image: {
          src: "/images/blender/mech-hand/model.png",
          alt: "グレー背景に置かれた、シアンのラインが入った黒い機械の手のモデル",
        },
      },
      {
        title: "マテリアルとエフェクト",
        description:
          "エミッションの値を調整して発光させ、アルファ値にグラデーションを使って徐々に透明になる表現を加えました。",
      },
      {
        title: "コンポジティング",
        description: "コンポジティングのグレア機能を使い、光のにじみを加えて仕上げました。",
        image: {
          src: "/images/blender/mech-hand/render.png",
          alt: "完成したレンダリング画像",
        },
      },
    ],
    gallery: [
      {
        src: "/images/blender/mech-hand/render.png",
        alt: "完成したレンダリング画像",
        caption: "レンダリング",
      },
      {
        src: "/images/blender/mech-hand/model.png",
        alt: "機械の手のモデル単体",
        caption: "モデル単体",
      },
    ],
    videos: [
      {
        src: "/videos/showcase/core.mp4",
        type: "video/mp4",
        title: "CORE",
        caption: "機械の手がつかんでいる球体（コア）の映像。",
      },
    ],
    highlights: [
      {
        title: "エミッションによる発光",
        description: "マテリアルのエミッションの値を変え、未来的な光を放つ機械にしました。",
      },
      {
        title: "グレアで光をにじませる",
        description: "Blender のコンポジティングにあるグレア機能を使いました。",
      },
      {
        title: "だんだん透明になる表現",
        description: "マテリアルのアルファ値にグラデーションを用い、徐々に透明になるようにしました。",
      },
    ],
    challenges: [],
  },
  {
    id: "W-003",
    slug: "cyber-washitsu",
    title: "CYBERPUNK WASHITSU",
    titleJa: "サイバーパンク和室",
    category: "3d",
    year: null,
    period: null,
    featured: true,
    thumbnail: {
      src: "/images/blender/cyber-washitsu/main.png",
      alt: "瓦屋根と発光するラインを持つ、サイバーパンク風の和室の建物",
    },
    mainImage: {
      src: "/images/blender/cyber-washitsu/main.png",
      alt: "瓦屋根と発光するラインを持つ、サイバーパンク風の和室の建物",
    },
    summary: "所属団体の VRChat 用ブースのために制作した、サイバーパンク風の和室。",
    description: [
      "所属団体の VRChat 用ブースのために制作した、サイバーパンク風の和室です。",
      "テクスチャやノーマルマップ、UV展開を学びながら制作しました。",
    ],
    purpose: "所属団体の VRChat 用ブースとして使うために制作しました。",
    software: ["Blender"],
    roles: ["モデリング", "UV展開", "テクスチャ"],
    techniques: ["UV展開", "テクスチャ", "ノーマルマップ"],
    process: [],
    gallery: [
      {
        src: "/images/blender/cyber-washitsu/main.png",
        alt: "サイバーパンク風の和室の全体",
        caption: "全体",
      },
    ],
    videos: [],
    highlights: [
      {
        title: "UV展開・テクスチャ・ノーマルマップ",
        description: "これらの技術を、この作品の制作を通して学びながら取り入れました。",
      },
    ],
    challenges: [],
  },
  {
    id: "W-004",
    slug: "character-head",
    title: "CHARACTER HEAD",
    titleJa: "キャラクター頭部の制作過程",
    category: "3d",
    year: null,
    period: null,
    thumbnail: {
      src: "/images/process/character-head/process.png",
      alt: "キャラクターの頭部が、粗い形から色の付いた状態になるまでの3段階",
    },
    mainImage: {
      src: "/images/process/character-head/process.png",
      alt: "キャラクターの頭部が、粗い形から色の付いた状態になるまでの3段階",
    },
    summary: "キャラクターの頭部を制作する過程を、段階ごとに並べた記録。",
    description: [
      "キャラクターの頭部の制作過程です。",
      "画像は左から、大まかな形の段階、形を整えた段階、色を付けた段階を並べています。",
    ],
    purpose: null,
    software: ["Blender"],
    roles: ["モデリング"],
    techniques: ["キャラクターモデリング"],
    process: [
      { title: "大まかな形", description: "頭部の大まかな形を作った段階。" },
      { title: "形の調整", description: "形を整え、目や口の位置を作り込んだ段階。" },
      { title: "色付け", description: "肌や頬などの色を付けた段階。" },
    ],
    gallery: [],
    videos: [],
    highlights: [],
    challenges: [],
  },
  {
    id: "W-005",
    slug: "props",
    title: "PROP COLLECTION",
    titleJa: "小物・機械モデル集",
    category: "3d",
    year: null,
    period: null,
    thumbnail: {
      src: "/images/blender/props/neo-pc.png",
      alt: "白と黒の曲面パーツに囲まれた、内部が見える未来的なPCのモデル",
    },
    mainImage: {
      src: "/images/blender/props/neo-pc.png",
      alt: "白と黒の曲面パーツに囲まれた、内部が見える未来的なPCのモデル",
    },
    summary: "キャラクター以外の、機械や家具などのモデルをまとめたコレクション。",
    description: [
      "キャラクターだけでなく、幅広い種類の3Dモデルを制作しています。",
      "ここでは、機械や家具、武器などのモデルをまとめて掲載しています。",
    ],
    purpose: null,
    software: ["Blender"],
    roles: ["モデリング"],
    techniques: ["モデリング", "マテリアル"],
    process: [],
    gallery: [
      { src: "/images/blender/props/neo-pc.png", alt: "未来的なPCのモデル", caption: "NeoPC" },
      { src: "/images/blender/props/hmd.png", alt: "白いフレームと水色のパーツでできた頭部装着型デバイスのモデル", caption: "HMD" },
      { src: "/images/blender/props/sofa.png", alt: "布の質感を持つ3人掛けソファのモデル", caption: "Sofa" },
      { src: "/images/blender/props/table-light.png", alt: "金属質の細い支柱を持つテーブルライトのモデル", caption: "Table Light" },
      { src: "/images/blender/props/rifle.png", alt: "木製の銃床と金属の銃身を持つ銃のモデル", caption: "銃（タイトル未設定）" },
      { src: "/images/blender/props/katana.png", alt: "青い柄の刀のモデル", caption: "刀（タイトル未設定）" },
      { src: "/images/blender/props/cube.png", alt: "中心に青い光を持つ、分割された立方体のモデル", caption: "キューブ（タイトル未設定）" },
    ],
    videos: [],
    highlights: [],
    challenges: [],
  },

  /* ---------------------------------------------------------------- GAME */
  {
    id: "W-006",
    slug: "shooting-2d",
    title: "2D SHOOTING GAME",
    titleJa: "2D シューティングゲーム",
    provisionalTitle: true,
    category: "game",
    year: null,
    period: null,
    thumbnail: {
      src: "/images/games/shooting-2d/screen-01.png",
      alt: "星空を背景に、左下の自機から白いレーザーが放たれ、スコアが表示されているゲーム画面",
    },
    mainImage: {
      src: "/images/games/shooting-2d/screen-01.png",
      alt: "星空を背景に、左下の自機から白いレーザーが放たれ、スコアが表示されているゲーム画面",
    },
    summary: "Unity の学習のために制作した 2D シューティングゲーム。",
    description: ["Unity の学習のために制作した 2D シューティングゲームです。"],
    purpose: "Unity でのゲーム制作を学ぶために制作しました。",
    software: ["Unity", "C#"],
    roles: [],
    techniques: [],
    process: [],
    gallery: [
      {
        src: "/images/games/shooting-2d/screen-01.png",
        alt: "ゲームプレイ画面",
        caption: "ゲーム画面",
      },
    ],
    videos: [],
    highlights: [],
    challenges: [],
  },
  {
    id: "W-007",
    slug: "command-battle",
    title: "COMMAND BATTLE GAME",
    titleJa: "コマンドゲーム",
    provisionalTitle: true,
    category: "game",
    year: null,
    period: null,
    thumbnail: {
      src: "/images/games/command-battle/screen-01.png",
      alt: "黒い背景に白い線で描かれた敵と、「たたかう」「アイテム」「にげる」のコマンドが表示されたバトル画面",
    },
    mainImage: {
      src: "/images/games/command-battle/screen-01.png",
      alt: "黒い背景に白い線で描かれた敵と、「たたかう」「アイテム」「にげる」のコマンドが表示されたバトル画面",
    },
    summary: "Unity の学習のために制作した、コマンド選択式のバトルゲーム。",
    description: [
      "Unity の学習のために制作したコマンドゲームです。",
      "「たたかう」「アイテム」「にげる」のコマンドを選んで、敵と戦う形式です。",
    ],
    purpose: "Unity でのゲーム制作を学ぶために制作しました。",
    software: ["Unity", "C#"],
    roles: [],
    techniques: [],
    process: [],
    gallery: [
      {
        src: "/images/games/command-battle/screen-01.png",
        alt: "バトル画面",
        caption: "バトル画面",
      },
    ],
    videos: [],
    highlights: [],
    challenges: [],
  },
];
