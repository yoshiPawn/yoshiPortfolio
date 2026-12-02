import type { NavItem } from "@/types";

/* ==========================================================================
   Site-wide settings. Edit here to change titles, copy and navigation.
   ========================================================================== */

export const site = {
  name: "CREATIVE ARCHIVE",
  author: "yoshi_pawn",
  /** Set NEXT_PUBLIC_SITE_URL in the hosting environment once the domain is decided. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
