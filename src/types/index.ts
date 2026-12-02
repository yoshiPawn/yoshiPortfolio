/* ==========================================================================
   Shared types for site, profile and works data.
   ========================================================================== */

export type WorkCategory = "game" | "3d" | "other";

/** An image stored in /public. Replace `src` to swap the asset. */
export type MediaImage = {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position used when the image is cropped, e.g. "50% 20%" */
  position?: string;
};

/** A video stored in /public/videos. */
export type MediaVideo = {
  src: string;
  /** MIME type, e.g. "video/mp4" */
  type: string;
  title: string;
  poster?: string;
  caption?: string;
};

export type ProcessStep = {
  title: string;
  description: string;
  image?: MediaImage;
};

export type TechNote = {
  title: string;
  description: string;
};

export type Challenge = {
  problem: string;
  solution: string;
};

/**
 * One work entry. To add a work, append an object to `src/data/works.ts`.
 * Unknown values stay `null` / empty arrays and are shown as "未設定" or
 * listed in the "pending records" panel instead of being invented.
 */
export type Work = {
  /** Display ID, e.g. "W-001" */
  id: string;
  /** URL segment: /works/[slug] */
  slug: string;
  title: string;
  /** Short Japanese subtitle */
  titleJa?: string;
  /** Set true when the title is provisional (正式タイトル未定) */
  provisionalTitle?: boolean;
  category: WorkCategory;
  year: string | null;
  period: string | null;
  /** Shown on HOME as a representative work */
  featured?: boolean;
  thumbnail: MediaImage | null;
  mainImage: MediaImage | null;
  /** One-line description used on cards */
  summary: string;
  /** Overview paragraphs */
  description: string[];
  purpose: string | null;
  software: string[];
  roles: string[];
  techniques: string[];
  process: ProcessStep[];
  gallery: MediaImage[];
  videos: MediaVideo[];
  highlights: TechNote[];
  challenges: Challenge[];
};

export type CategoryMeta = {
  key: WorkCategory;
  code: string;
  label: string;
  labelJa: string;
  description: string;
};

export type NavItem = {
  href: string;
  label: string;
  labelJa: string;
};

export type ContactChannel = {
  key: string;
  label: string;
  labelJa: string;
  /** null = 未設定 */
  value: string | null;
  /** Link target (mailto:, https://). null = not linked */
  href: string | null;
};
