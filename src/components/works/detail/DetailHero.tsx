import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ArchiveImage } from "@/components/ui/ArchiveImage";
import { Frame } from "@/components/ui/Frame";
import { Tag } from "@/components/ui/Tag";
import { HoloPanel, HoloRow } from "./HoloPanel";
import { DetailVisual } from "./DetailVisual";
import { displayValue, getCategory, UNSET } from "@/lib/works";
import type { Work } from "@/types";

/** Unity works read as a game database, Blender works as a model analysis screen. */
export function analysisMode(work: Work) {
  return work.category === "game"
    ? { label: "GAME DATABASE", labelJa: "ゲームデータベース", code: "DB" }
    : work.category === "3d"
      ? { label: "MODEL ANALYSIS", labelJa: "モデル解析", code: "MA" }
      : { label: "PROJECT RECORD", labelJa: "プロジェクト記録", code: "PR" };
}

export function DetailHero({ work }: { work: Work }) {
  const category = getCategory(work.category);
  const mode = analysisMode(work);

  return (
    <section aria-labelledby="work-title" className="surface-holo relative overflow-hidden text-holo-text">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-8 md:px-10 md:pb-20 md:pt-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan/20 pb-4">
          <Link
            href="/works"
            className="group inline-flex min-h-11 items-center gap-2 text-label text-holo-dim transition-colors hover:text-cyan"
          >
            <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.25} />
            BACK TO WORKS
          </Link>
          <p className="text-label text-holo-dim">
            {mode.label} <span className="text-cyan/50">{"//"}</span> {work.id}
          </p>
        </div>

        {/* Title */}
        <div className="mt-10 md:mt-14">
          <p className="text-label text-cyan">
            {category.label} — {mode.labelJa}
          </p>
          <h1 id="work-title" className="text-display mt-4 text-4xl text-holo-text md:text-6xl">
            {work.title}
          </h1>
          {work.titleJa && (
            <p className="mt-3 font-mincho text-base tracking-[0.2em] text-holo-dim">
              {work.titleJa}
              {work.provisionalTitle && <span className="ml-3 font-mono text-[0.625rem] tracking-[0.18em] text-cyan/70">[ 仮題 ]</span>}
            </p>
          )}
        </div>

        {/* Analysis layout: panels around a central visual */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)_15rem] lg:gap-6">
          <HoloPanel title="SPEC" code={`${mode.code}-01`} from="left" delay={0.25} className="order-2 lg:order-1">
            <dl>
              <HoloRow label="ID" value={work.id} />
              <HoloRow label="CATEGORY" value={category.code} />
              <HoloRow label="YEAR" value={displayValue(work.year)} muted={!work.year} />
              <HoloRow label="PERIOD" value={displayValue(work.period)} muted={!work.period} />
              <HoloRow label="IMAGES" value={String(work.gallery.length).padStart(2, "0")} />
              <HoloRow label="VIDEOS" value={String(work.videos.length).padStart(2, "0")} />
            </dl>
          </HoloPanel>

          <div className="order-1 lg:order-2">
            <DetailVisual>
              <Frame tone="holo" as="figure" className="bg-holo-deep/70 p-2">
                <div className="relative aspect-[16/10] w-full">
                  <ArchiveImage
                    image={work.mainImage}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    fit="contain"
                    tone="holo"
                    preload
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-cyan/15 px-2 pt-2 font-mono text-[0.625rem] tracking-[0.18em] text-holo-dim">
                  <span>FIG. MAIN</span>
                  <span>{work.software.join(" / ").toUpperCase()}</span>
                </figcaption>
              </Frame>
            </DetailVisual>
          </div>

          <div className="order-3 flex flex-col gap-5">
            <HoloPanel title="TOOLS" code={`${mode.code}-02`} from="right" delay={0.35}>
              <div className="flex flex-wrap gap-2">
                {work.software.map((s) => (
                  <Tag key={s} tone="holo">
                    {s}
                  </Tag>
                ))}
              </div>
            </HoloPanel>
            <HoloPanel title="ROLE" code={`${mode.code}-03`} from="right" delay={0.45}>
              {work.roles.length > 0 ? (
                <ul className="space-y-1.5 text-sm">
                  {work.roles.map((r) => (
                    <li key={r} className="flex items-center gap-2">
                      <span aria-hidden className="size-1 rotate-45 bg-cyan/70" />
                      {r}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-xs text-holo-dim/70">{UNSET}</p>
              )}
            </HoloPanel>
          </div>
        </div>

        {/* Techniques strip */}
        {work.techniques.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-cyan/15 pt-5">
            <span className="text-label mr-2 text-holo-dim">TECHNIQUES</span>
            {work.techniques.map((t) => (
              <Tag key={t} tone="holo">
                {t}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
