"use client";

import { motion } from "motion/react";

/** Central visual: fades in and draws a single quiet scan line once. */
export function DetailVisual({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-x-2 h-px bg-cyan/60 shadow-[0_0_8px_rgba(105,191,192,0.6)]"
        initial={{ top: "2%", opacity: 0 }}
        animate={{ top: ["2%", "92%"], opacity: [0, 0.8, 0] }}
        transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
