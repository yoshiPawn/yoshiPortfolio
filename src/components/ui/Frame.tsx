import { cn } from "@/lib/cn";

type FrameProps = {
  children: React.ReactNode;
  className?: string;
  /** "classic" = charcoal hairline, "holo" = cyan hairline */
  tone?: "classic" | "holo";
  /** Draws the outer hairline border in addition to the corner marks */
  bordered?: boolean;
  as?: "div" | "figure" | "section" | "article";
};

/**
 * Thin frame with four corner marks — the signature ornament of the archive.
 */
export function Frame({ children, className, tone = "classic", bordered = true, as: Tag = "div" }: FrameProps) {
  const corner = tone === "holo" ? "border-cyan/80" : "border-charcoal";
  const edge = tone === "holo" ? "border-cyan/25" : "border-line";
  return (
    <Tag className={cn("relative", bordered && "border", bordered && edge, className)}>
      <span aria-hidden className={cn("pointer-events-none absolute -left-px -top-px size-2.5 border-l border-t", corner)} />
      <span aria-hidden className={cn("pointer-events-none absolute -right-px -top-px size-2.5 border-r border-t", corner)} />
      <span aria-hidden className={cn("pointer-events-none absolute -bottom-px -left-px size-2.5 border-b border-l", corner)} />
      <span aria-hidden className={cn("pointer-events-none absolute -bottom-px -right-px size-2.5 border-b border-r", corner)} />
      {children}
    </Tag>
  );
}
