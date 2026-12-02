"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type HoloPanelProps = {
  title: string;
  code?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Direction the panel drifts in from */
  from?: "left" | "right" | "bottom";
};

/** Translucent data panel used around the main visual on the work detail page. */
export function HoloPanel({ title, code, children, className, delay = 0, from = "bottom" }: HoloPanelProps) {
  const offset = from === "left" ? { x: -12 } : from === "right" ? { x: 12 } : { y: 12 };
  return (
    <motion.section
      aria-label={title}
      className={cn("relative border border-cyan/25 bg-holo-panel/55 backdrop-blur-[2px]", className)}
      initial={{ opacity: 0, ...offset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <span aria-hidden className="absolute -left-px -top-px h-px w-6 bg-cyan" />
      <span aria-hidden className="absolute -left-px -top-px h-6 w-px bg-cyan" />
      <header className="flex items-center justify-between border-b border-cyan/20 px-4 py-2.5">
        <h2 className="text-label flex items-center gap-2 text-cyan">
          <span aria-hidden className="size-1 bg-cyan" />
          {title}
        </h2>
        {code && <span className="font-mono text-[0.625rem] text-holo-dim">{code}</span>}
      </header>
      <div className="px-4 py-4">{children}</div>
    </motion.section>
  );
}

/** Key/value row inside a HoloPanel. */
export function HoloRow({ label, value, muted = false }: { label: string; value: React.ReactNode; muted?: boolean }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 border-b border-cyan/10 py-2 last:border-b-0">
      <dt className="font-mono text-[0.625rem] tracking-[0.18em] text-holo-dim">{label}</dt>
      <dd className={cn("font-mono text-xs tracking-[0.06em]", muted ? "text-holo-dim/70" : "text-holo-text")}>{value}</dd>
    </div>
  );
}
