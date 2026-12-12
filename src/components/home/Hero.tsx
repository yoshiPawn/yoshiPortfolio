"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Frame } from "@/components/ui/Frame";
import { ArchiveImage } from "@/components/ui/ArchiveImage";
import { site } from "@/data/site";
import { profile } from "@/data/profile";
import { easeArchive, fadeUp, stagger } from "@/lib/motion";
import type { Work } from "@/types";

const menu = [
  { href: "/works", label: "WORKS", labelJa: "作品を見る" },
  { href: "/about", label: "ABOUT", labelJa: "制作者について" },
  { href: "/contact", label: "CONTACT", labelJa: "連絡先" },
];

type HeroProps = {
  visual: Work;
  totalWorks: number;
};

export function Hero({ visual, totalWorks }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="surface-paper relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-12 md:px-10 lg:min-h-[calc(100dvh-4.5rem-4rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-16">
        {/* Title column */}
        <motion.div variants={stagger(0.1, 0.12)} initial="hidden" animate="visible">
          <motion.p variants={fadeUp} className="text-label text-indigo">
            ARCHIVE No.001 — PORTFOLIO OF {site.author.toUpperCase()}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="text-display mt-6 text-[3.25rem] leading-[0.95] sm:text-7xl xl:text-[6.5rem]"
          >
            Creative
            <br />
            Archive
          </motion.h1>

          <motion.span
            aria-hidden
            className="mt-8 block h-px w-full max-w-md origin-left bg-indigo/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.5, ease: easeArchive }}
          />

          <motion.p variants={fadeUp} className="mt-6 font-serif text-xl italic text-ink md:text-2xl">
            {site.tagline}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-2 font-mincho text-base tracking-[0.18em] text-muted">
            {site.taglineJa}
          </motion.p>

          {/* Game-menu style navigation */}
          <motion.nav variants={fadeUp} aria-label="ヒーローメニュー" className="mt-10 max-w-md">
            <ul className="border-t border-line">
              {menu.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    className="group relative flex min-h-14 items-center gap-4 overflow-hidden px-3 py-3 transition-colors duration-300 hover:text-surface focus-visible:text-surface"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 -z-0 origin-left scale-x-0 bg-indigo transition-transform duration-500 ease-[var(--ease-archive)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    <span
                      aria-hidden
                      className="relative size-2 rotate-45 border border-current opacity-40 transition-opacity group-hover:bg-aqua group-hover:border-aqua group-focus-visible:bg-aqua group-focus-visible:border-aqua group-focus-visible:opacity-100 group-hover:opacity-100"
                    />
                    <span className="text-label relative text-[0.8rem]">{item.label}</span>
                    <span className="relative ml-auto font-mincho text-sm opacity-70">{item.labelJa}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.p variants={fadeUp} className="text-label mt-8 text-muted">
            {profile.name} <span className="text-line">/</span> {profile.role}
          </motion.p>
        </motion.div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: easeArchive }}
        >
          <div className="text-label mb-3 flex justify-between text-indigo">
            <span>FIG. 01 — SELECTED RECORD</span>
            <span>{visual.id}</span>
          </div>
          <Link href={`/works/${visual.slug}`} className="group block" aria-label={`${visual.title}（${visual.titleJa}）の詳細を見る`}>
            <Frame as="figure" className="bg-indigo p-2 md:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ArchiveImage image={visual.mainImage} sizes="(min-width: 1024px) 55vw, 100vw" preload hover />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-1 pb-1 pt-3 text-surface/80">
                <span className="text-display text-sm tracking-[0.25em]">{visual.title}</span>
                <span className="text-label text-surface/60">{visual.software.join(" / ")}</span>
              </figcaption>
            </Frame>
          </Link>
          <div className="text-label mt-3 flex justify-between text-muted">
            <span>{visual.titleJa}</span>
            <span>
              {String(totalWorks).padStart(2, "0")} RECORDS
            </span>
          </div>
        </motion.div>
      </div>

      {/* Status strip */}
      <div className="border-t border-line bg-surface/60">
        <div className="mx-auto flex max-w-7xl items-stretch px-5 md:px-10">
          <dl className="grid flex-1 grid-cols-3 divide-x divide-line md:max-w-3xl md:border-r md:border-line">
            {[
              ["FIELD", "GAME / 3D"],
              ["TOOLS", "UNITY · BLENDER · C#"],
              ["STUDY", "ELECTRICAL ENG."],
            ].map(([k, v]) => (
              <div key={k} className="flex min-h-16 flex-col justify-center gap-0.5 px-3 py-3 first:pl-0 md:px-5">
                <dt className="text-label text-indigo">{k}</dt>
                <dd className="font-mono text-[0.6875rem] leading-snug tracking-[0.08em] md:text-xs">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="ml-auto hidden items-center gap-2 md:flex">
            <span className="text-label text-muted">SCROLL</span>
            <motion.span
              aria-hidden
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="size-3.5 text-muted" strokeWidth={1.25} />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
