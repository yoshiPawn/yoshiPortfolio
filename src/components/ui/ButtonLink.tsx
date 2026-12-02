import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "outline" | "solid" | "holo";
};

const variants = {
  outline:
    "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
  solid:
    "border-charcoal bg-charcoal text-ivory hover:bg-transparent hover:text-charcoal",
  holo:
    "border-cyan/60 text-cyan hover:bg-cyan hover:text-holo-deep",
};

/** Hairline button. Inverts colour on hover. */
export function ButtonLink({ href, children, className, variant = "outline" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center gap-4 border px-6 py-3 text-label transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.25} />
    </Link>
  );
}
