import { cn } from "@/lib/cn";

/** Small rectangular tag for software / technique names. */
export function Tag({
  children,
  tone = "classic",
  className,
}: {
  children: React.ReactNode;
  tone?: "classic" | "holo";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.12em]",
        tone === "holo" ? "border-cyan/35 text-cyan" : "border-line text-charcoal",
        className,
      )}
    >
      {children}
    </span>
  );
}
