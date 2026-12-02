import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { WorksBrowser } from "@/components/works/WorksBrowser";
import { categories } from "@/data/works";
import { getAllWorks } from "@/lib/works";

const description = "Unity によるゲーム開発、Blender による3Dモデリングなど、yoshi_pawn の制作作品の一覧です。";

export const metadata: Metadata = pageMetadata({ title: "WORKS", description, path: "/works" });

export default function WorksPage() {
  return (
    <>
      <PageHeader
        index="02"
        title="Works"
        titleJa="作品一覧"
        surface="grid"
        description="カテゴリーを選択して作品を絞り込めます。カードを選ぶと、制作工程や技術的な工夫をまとめた詳細ページへ移動します。"
      />
      <section aria-label="作品一覧" className="surface-grid">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 md:px-10 md:pb-32">
          <WorksBrowser works={getAllWorks()} categories={categories} />
        </div>
      </section>
    </>
  );
}
