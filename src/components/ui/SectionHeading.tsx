import { cn } from "@/lib/cn";
import { DrawLine, Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  title: string;
  titleJa: string;
  id?: string;
  className?: string;
  tone?: "classic" | "holo";
  /** Heading level: sections on a page are h2 by default */
  level?: "h2" | "h3";
};

/**
 * Section heading: number label + English serif title + Japanese mincho subtitle,
 * followed by a self-drawing hairline.
 */
export function SectionHeading({
  index,
  title,
  titleJa,
  id,
  className,
  tone = "classic",
  level: Heading = "h2",
}: SectionHeadingProps) {
  const holo = tone === "holo";
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <Reveal className="flex flex-wrap items-end gap-x-6 gap-y-2">
        <span className={cn("text-label", holo ? "text-cyan" : "text-antique")}>{index}</span>
        <Heading id={id} className={cn("text-display text-3xl md:text-4xl", holo ? "text-holo-text" : "text-charcoal")}>
          {title}
        </Heading>
        <span className={cn("font-mincho text-sm tracking-[0.2em]", holo ? "text-holo-dim" : "text-muted")}>
          {titleJa}
        </span>
      </Reveal>
      <DrawLine className="mt-5" tone={tone} delay={0.15} />
    </div>
  );
}
