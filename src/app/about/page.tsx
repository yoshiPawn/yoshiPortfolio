import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusScreen } from "@/components/about/StatusScreen";
import { CreativeHistory, FutureGoals, Philosophy, Skills } from "@/components/about/AboutSections";
import { ButtonLink } from "@/components/ui/ButtonLink";

const description =
  "yoshi_pawn のプロフィール。大学の電気工学科で学びながら、Blender による3Dモデリングと Unity によるゲーム制作に取り組んでいます。";

export const metadata: Metadata = pageMetadata({ title: "ABOUT", description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHeader index="03" title="About" titleJa="制作者について" />
      <StatusScreen />
      <CreativeHistory />
      <Skills />
      <Philosophy />
      <FutureGoals />
      <div className="mx-auto flex max-w-7xl flex-wrap justify-end gap-4 px-5 py-16 md:px-10">
        <ButtonLink href="/works">WORKS — 作品一覧</ButtonLink>
        <ButtonLink href="/contact" variant="solid">
          CONTACT — 連絡先
        </ButtonLink>
      </div>
    </>
  );
}
