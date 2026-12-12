import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleDashed } from "lucide-react";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "./Gallery";
import { getAdjacentWorks, getPendingRecords } from "@/lib/works";
import type { Work } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Body of the work detail page. Only sections that have data are rendered;
 * section numbers are assigned in order of appearance.
 */
export function WorkSections({ work }: { work: Work }) {
  const sections: Array<{ key: string; title: string; titleJa: string; body: React.ReactNode }> = [];

  sections.push({
    key: "overview",
    title: "Overview",
    titleJa: "作品概要",
    body: <Overview work={work} />,
  });
  if (work.process.length > 0)
    sections.push({ key: "process", title: "Process", titleJa: "制作工程", body: <Process work={work} /> });
  if (work.gallery.length > 0)
    sections.push({
      key: "gallery",
      title: work.category === "game" ? "Screenshots" : "Gallery",
      titleJa: work.category === "game" ? "スクリーンショット" : "ギャラリー",
      body: <Gallery images={work.gallery} />,
    });
  if (work.videos.length > 0)
    sections.push({ key: "video", title: "Video", titleJa: "動画", body: <Videos work={work} /> });
  if (work.highlights.length > 0)
    sections.push({ key: "notes", title: "Technical Notes", titleJa: "技術的な工夫", body: <Highlights work={work} /> });
  if (work.challenges.length > 0)
    sections.push({ key: "challenges", title: "Challenges", titleJa: "課題と解決方法", body: <Challenges work={work} /> });

  const pending = getPendingRecords(work);

  return (
    <div className="surface-grid">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
        {sections.map((s, i) => (
          <section key={s.key} aria-labelledby={`sec-${s.key}`} className="mb-24 last:mb-0 md:mb-28">
            <SectionHeading id={`sec-${s.key}`} index={pad(i + 1)} title={s.title} titleJa={s.titleJa} />
            {s.body}
          </section>
        ))}

        {pending.length > 0 && <PendingRecords items={pending} />}
      </div>
      <WorkPager slug={work.slug} />
    </div>
  );
}

function Overview({ work }: { work: Work }) {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
      <Reveal className="prose-ja max-w-2xl">
        {work.description.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>
      {work.purpose && (
        <Reveal delay={0.1}>
          <Frame className="bg-surface px-6 py-6">
            <p className="text-label text-indigo">PURPOSE — 制作目的</p>
            <p className="prose-ja mt-3">{work.purpose}</p>
          </Frame>
        </Reveal>
      )}
    </div>
  );
}

function Process({ work }: { work: Work }) {
  return (
    <ol className="relative border-l border-line pl-8 md:pl-12">
      {work.process.map((step, i) => (
        <Reveal as="li" key={step.title} delay={0.05 * i} className="relative pb-12 last:pb-0">
          <span aria-hidden className="absolute -left-[2.3rem] top-1.5 size-2.5 rotate-45 border border-azure bg-surface md:-left-[3.3rem]" />
          <p className="text-label text-indigo">STEP {pad(i + 1)}</p>
          <h3 className="mt-2 font-mincho text-xl tracking-[0.1em]">{step.title}</h3>
          <p className="prose-ja mt-3 max-w-2xl text-ink/85">{step.description}</p>
          {step.image && (
            <Frame as="figure" className="mt-5 max-w-2xl bg-surface p-2">
              <div className="relative aspect-[16/10] bg-holo-deep">
                <Image src={step.image.src} alt={step.image.alt} fill sizes="(min-width: 768px) 42rem, 100vw" className="object-contain" />
              </div>
            </Frame>
          )}
        </Reveal>
      ))}
    </ol>
  );
}

function Videos({ work }: { work: Work }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {work.videos.map((v) => (
        <Reveal key={v.src}>
          <Frame as="figure" className="bg-surface p-2">
            <video
              controls
              playsInline
              preload="metadata"
              poster={v.poster}
              className="aspect-video w-full bg-holo-deep"
              aria-label={v.title}
            >
              <source src={v.src} type={v.type} />
              お使いのブラウザでは動画を再生できません。
            </video>
            <figcaption className="px-1 pt-2">
              <span className="text-label text-indigo">{v.title}</span>
              {v.caption && <span className="mt-1 block text-sm text-muted">{v.caption}</span>}
            </figcaption>
          </Frame>
        </Reveal>
      ))}
    </div>
  );
}

function Highlights({ work }: { work: Work }) {
  return (
    <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
      {work.highlights.map((h, i) => (
        <Reveal as="li" key={h.title} delay={0.06 * i} className="flex flex-col bg-surface px-6 py-7">
          <span className="font-mono text-[0.6875rem] text-indigo">T-{pad(i + 1)}</span>
          <h3 className="mt-3 font-mincho text-lg tracking-[0.06em]">{h.title}</h3>
          <p className="mt-3 text-sm leading-[1.95] text-ink/85">{h.description}</p>
        </Reveal>
      ))}
    </ul>
  );
}

function Challenges({ work }: { work: Work }) {
  return (
    <ul className="space-y-6">
      {work.challenges.map((c, i) => (
        <Reveal as="li" key={c.problem}>
          <Frame className="grid bg-surface md:grid-cols-2">
            <div className="border-b border-line px-6 py-6 md:border-b-0 md:border-r">
              <p className="text-label text-indigo">ISSUE {pad(i + 1)} — 課題</p>
              <p className="prose-ja mt-3">{c.problem}</p>
            </div>
            <div className="px-6 py-6">
              <p className="text-label text-indigo">SOLUTION — 解決方法</p>
              <p className="prose-ja mt-3">{c.solution}</p>
            </div>
          </Frame>
        </Reveal>
      ))}
    </ul>
  );
}

function PendingRecords({ items }: { items: string[] }) {
  return (
    <Reveal className="mt-24">
      <Frame className="border-dashed bg-surface/70 px-6 py-6 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <CircleDashed aria-hidden className="size-4 text-indigo" strokeWidth={1.25} />
          <p className="text-label text-indigo">PENDING RECORDS — 未登録データ</p>
        </div>
        <p className="mt-3 text-sm text-muted">以下の情報は現在準備中です。素材がそろいしだい追加します。</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item} className="border border-line px-3 py-1 font-mono text-[0.6875rem] tracking-[0.1em] text-muted">
              {item}
            </li>
          ))}
        </ul>
      </Frame>
    </Reveal>
  );
}

function WorkPager({ slug }: { slug: string }) {
  const adjacent = getAdjacentWorks(slug);
  if (!adjacent) return null;
  const items = [
    { dir: "PREV", work: adjacent.prev, icon: ArrowLeft },
    { dir: "NEXT", work: adjacent.next, icon: ArrowRight },
  ];
  return (
    <nav aria-label="前後の作品" className="border-t border-line bg-canvas">
      <div className="mx-auto grid max-w-7xl md:grid-cols-2">
        {items.map(({ dir, work, icon: Icon }, i) => (
          <Link
            key={dir}
            href={`/works/${work.slug}`}
            className={`group flex min-h-32 flex-col justify-center gap-2 px-5 py-8 transition-colors hover:bg-subtle/60 md:px-10 ${
              i === 1 ? "border-t border-line md:items-end md:border-l md:border-t-0 md:text-right" : ""
            }`}
          >
            <span className="text-label flex items-center gap-2 text-indigo">
              {i === 0 && <Icon aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.25} />}
              {dir} — {work.id}
              {i === 1 && <Icon aria-hidden className="size-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />}
            </span>
            <span className="text-display text-xl tracking-[0.14em] md:text-2xl">{work.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
