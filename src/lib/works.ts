import { categories, works } from "@/data/works";
import type { CategoryMeta, Work, WorkCategory } from "@/types";

/* Data access helpers. Pages read works only through these functions. */

export function getAllWorks(): Work[] {
  return works;
}

export function getFeaturedWorks(limit = 3): Work[] {
  return works.filter((w) => w.featured).slice(0, limit);
}

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}

export function getCategory(key: WorkCategory): CategoryMeta {
  const meta = categories.find((c) => c.key === key);
  if (!meta) throw new Error(`Unknown category: ${key}`);
  return meta;
}

export function countByCategory(key: WorkCategory): number {
  return works.filter((w) => w.category === key).length;
}

/** Previous / next work in list order, wrapping around. */
export function getAdjacentWorks(slug: string): { prev: Work; next: Work } | null {
  const index = works.findIndex((w) => w.slug === slug);
  if (index === -1 || works.length < 2) return null;
  return {
    prev: works[(index - 1 + works.length) % works.length],
    next: works[(index + 1) % works.length],
  };
}

/** Lists the items of a work that are not registered yet (shown as a placeholder panel). */
export function getPendingRecords(work: Work): string[] {
  const pending: string[] = [];
  if (work.provisionalTitle) pending.push("正式タイトル");
  if (!work.year) pending.push("制作年");
  if (!work.period) pending.push("制作期間");
  if (!work.purpose) pending.push("制作目的");
  if (work.roles.length === 0) pending.push("担当箇所");
  if (work.process.length === 0) pending.push("制作工程");
  if (work.videos.length === 0) pending.push(work.category === "game" ? "プレイ動画" : "動画");
  if (work.highlights.length === 0) pending.push("技術的な工夫");
  if (work.challenges.length === 0) pending.push("制作上の課題と解決方法");
  return pending;
}

export const UNSET = "未設定";

export function displayValue(value: string | null | undefined): string {
  return value && value.trim() ? value : UNSET;
}
