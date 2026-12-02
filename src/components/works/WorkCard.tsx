import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArchiveImage } from "@/components/ui/ArchiveImage";
import { Frame } from "@/components/ui/Frame";
import { getCategory, UNSET } from "@/lib/works";
import { cn } from "@/lib/cn";
import type { Work } from "@/types";

type WorkCardProps = {
  work: Work;
  /** Position number shown on the card (01, 02 ...) */
  index: number;
  size?: "default" | "large";
  sizes?: string;
  headingLevel?: "h2" | "h3";
};

/**
 * Work card used on HOME (featured) and WORKS (grid). Whole card is a link.
 */
export function WorkCard({ work, index, size = "default", sizes, headingLevel: Heading = "h3" }: WorkCardProps) {
  const category = getCategory(work.category);
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group flex h-full flex-col bg-paper outline-offset-4 transition-colors duration-300"
    >
      <Frame className="flex h-full flex-col border-line transition-colors duration-300 group-hover:border-charcoal group-focus-visible:border-charcoal">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-[0.6875rem] text-antique">{String(index).padStart(2, "0")}</span>
          <span className="text-label text-muted">
            {category.code} — {work.id}
          </span>
        </div>

        {/* Image */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-stone",
            size === "large" ? "aspect-[4/3] lg:aspect-auto lg:min-h-[26rem] lg:flex-1" : "aspect-[16/10]",
          )}
        >
          <ArchiveImage
            image={work.thumbnail}
            sizes={sizes ?? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            hover
          />
          <span
            aria-hidden
            className="absolute right-3 top-3 flex size-8 items-center justify-center bg-paper/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <ArrowUpRight className="size-4" strokeWidth={1.25} />
          </span>
        </div>

        {/* Body */}
        <div className={cn("flex flex-col px-4 pb-5 pt-4", size !== "large" && "flex-1")}>
          <p className="text-label text-antique">{category.label}</p>
          <Heading className={cn("text-display mt-2 tracking-[0.14em]", size === "large" ? "text-2xl md:text-3xl" : "text-xl")}>
            {work.title}
          </Heading>
          {work.titleJa && <p className="mt-1 font-mincho text-sm text-muted">{work.titleJa}</p>}
          <p className="mb-4 mt-3 text-[0.8125rem] leading-relaxed text-muted">{work.summary}</p>

          <dl
            className={cn(
              "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-line/70 pt-3 font-mono text-[0.6875rem] tracking-[0.08em]",
              size === "large" ? "mt-4" : "mt-auto",
            )}
          >
            <dt className="text-antique">YEAR</dt>
            <dd className={work.year ? "" : "text-muted"}>{work.year ?? UNSET}</dd>
            <dt className="text-antique">TOOLS</dt>
            <dd>{work.software.join(" / ")}</dd>
          </dl>
        </div>
      </Frame>
    </Link>
  );
}
