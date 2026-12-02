import type { NavItem } from "@/types";

/**
 * Public URL of the site, resolved in this order:
 *  1. NEXT_PUBLIC_SITE_URL — set this when a custom domain is used
 *  2. VERCEL_PROJECT_PRODUCTION_URL — provided automatically by Vercel (no protocol)
 *  3. localhost for local development
 * Only server-side code (metadata, sitemap, robots) reads this value.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/* ==========================================================================
   Site-wide settings. Edit here to change titles, copy and navigation.
   ========================================================================== */

export const site = {
  name: "CREATIVE ARCHIVE",
  author: "yoshi_pawn",
  url: resolveSiteUrl(),
  tagline: "Creating Worlds Through Code and Design.",
  taglineJa: "技術とデザインで、世界を創り出す。",
  description:
    "yoshi_pawn のポートフォリオ。Unityによるゲーム制作と、Blenderによる3Dモデリング作品をまとめたアーカイブです。",
  locale: "ja_JP",
  /** Used in the footer. Static so the page can be fully prerendered. */
  copyrightYear: "2026",
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "HOME", labelJa: "ホーム" },
  { href: "/works", label: "WORKS", labelJa: "作品" },
  { href: "/about", label: "ABOUT", labelJa: "制作者" },
  { href: "/contact", label: "CONTACT", labelJa: "連絡先" },
];
