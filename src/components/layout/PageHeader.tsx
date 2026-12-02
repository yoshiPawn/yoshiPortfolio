import { cn } from "@/lib/cn";
import { DrawLine, Reveal } from "@/components/ui/Reveal";

type PageHeaderProps = {
  index: string;
  title: string;
  titleJa: string;
  description?: string;
  surface?: "paper" | "grid";
  children?: React.ReactNode;
};

/** Title block shared by WORKS / ABOUT / CONTACT. */
export function PageHeader({ index, title, titleJa, description, surface = "paper", children }: PageHeaderProps) {
  return (
    <header className={cn("border-b border-line", surface === "paper" ? "surface-paper" : "surface-grid")}>
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 md:px-10 md:pb-16 md:pt-24">
        <Reveal>
          <p className="text-label text-antique">
            ARCHIVE <span aria-hidden>/</span> {index}
          </p>
          <h1 className="text-display mt-5 text-5xl md:text-7xl">{title}</h1>
          <p className="mt-4 font-mincho text-base tracking-[0.25em] text-muted">{titleJa}</p>
        </Reveal>
        <DrawLine className="mt-10" delay={0.2} />
        {description && (
          <Reveal delay={0.15}>
            <p className="prose-ja mt-8 max-w-2xl text-muted">{description}</p>
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
