import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DetailHero } from "@/components/works/detail/DetailHero";
import { WorkSections } from "@/components/works/detail/WorkSections";
import { DetailFallback } from "@/components/works/detail/DetailFallback";
import { getAllWorks, getWorkBySlug } from "@/lib/works";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

/** Every registered work is prerendered at build time. */
export function generateStaticParams() {
  return getAllWorks().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: "RECORD NOT FOUND" };
  const title = work.titleJa ? `${work.title}（${work.titleJa}）` : work.title;
  return pageMetadata({
    title,
    description: work.summary,
    path: `/works/${work.slug}`,
    type: "article",
    image: work.mainImage ? { url: work.mainImage.src, alt: work.mainImage.alt } : undefined,
  });
}

// `params` is awaited inside <Suspense> so navigation can show the shell instantly
// (Cache Components + Partial Prefetching).
async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();
  return (
    <>
      <DetailHero work={work} />
      <WorkSections work={work} />
    </>
  );
}

export default function WorkDetailPage({ params }: Props) {
  return (
    <article>
      <Suspense fallback={<DetailFallback />}>
        <WorkDetail params={params} />
      </Suspense>
    </article>
  );
}
