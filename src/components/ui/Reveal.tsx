"use client";

import { motion } from "motion/react";
import { fadeIn, fadeUp, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade";
  as?: "div" | "section" | "li" | "article";
};

/** Fades content in once when it scrolls into view. Respects reduced motion via MotionConfig. */
export function Reveal({ children, className, delay = 0, variant = "up", as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={variant === "up" ? fadeUp : fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

/** A hairline that draws itself from left to right. */
export function DrawLine({
  className,
  delay = 0,
  tone = "classic",
}: {
  className?: string;
  delay?: number;
  tone?: "classic" | "holo";
}) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left ${tone === "holo" ? "bg-cyan/50" : "bg-line"} ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
