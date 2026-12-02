# CREATIVE ARCHIVE

yoshi_pawn のポートフォリオサイト。Next.js（App Router）/ TypeScript / Tailwind CSS / Motion / Lucide React。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 本番ビルド
npm run start   # 本番ビルドの確認
npm run lint
```

> 開発サーバーで変更が反映されないときは、一度 `npm run dev` を止めて再起動してください
> （日本語を含むフォルダパスでは、ファイル変更の検知が遅れることがあります）。

## 内容の更新場所

| 内容 | ファイル |
| --- | --- |
| 作品（追加・修正） | `src/data/works.ts` |
| プロフィール・スキル・目標・連絡先 | `src/data/profile.ts` |
| サイト名・キャッチコピー・ナビ | `src/data/site.ts` |
| 色・フォント・質感 | `src/app/globals.css`（`@theme`） |

### 作品を追加する

1. 画像を `public/images/<games|blender|process>/<slug>/` に置く
2. `src/data/works.ts` の `works` 配列にオブジェクトを追加する
3. 一覧・詳細ページ・サイトマップに自動で反映されます（HOME に出すには `featured: true`）

未確定の情報は `null` または `[]` のままにしてください。詳細ページの「未登録データ」欄に表示され、架空の情報は表示されません。

### 連絡先を公開する

`src/data/profile.ts` の `contactChannels` で `value` と `href` を設定します（例：`href: "mailto:..."`）。

### 動画

`public/videos/` に **MP4（H.264）** で置き、作品の `videos` に登録します。`.mov` はブラウザによって再生できないため変換してください。

## 公開時の設定

- Vercel では本番 URL を自動で使用します（OGP・サイトマップ・canonical）。独自ドメインを使う場合は、環境変数 `NEXT_PUBLIC_SITE_URL` にその URL を設定してください
- Vercel などの Node.js 対応ホスティングを想定（`src/proxy.ts` が存在しない作品 URL に 404 を返します）

## 構成

```
src/
  app/            ページ（/, /works, /works/[slug], /about, /contact, 404, OGP, sitemap, robots）
  components/
    layout/       フッター、ページ見出し、ページ遷移、Motion 設定
    navigation/   ヘッダー・モバイルメニュー
    home/ works/ about/ contact/   各ページの部品
    ui/           Frame・Reveal・SectionHeading・ButtonLink・ArchiveImage・Tag
  data/           works.ts / profile.ts / site.ts（一元管理）
  lib/            データ取得・メタデータ・アニメーション設定
  types/          型定義
public/images, public/videos
```
