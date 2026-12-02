"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FolderOpen } from "lucide-react";
import { WorkCard } from "./WorkCard";
import { Frame } from "@/components/ui/Frame";
import { cn } from "@/lib/cn";
import type { CategoryMeta, Work, WorkCategory } from "@/types";

type Filter = "all" | WorkCategory;

type WorksBrowserProps = {
  works: Work[];
  categories: CategoryMeta[];
};

function isFilter(value: string | null, categories: CategoryMeta[]): value is Filter {
  return value === "all" || categories.some((c) => c.key === value);
}

/**
 * Category tabs + work grid. The selected category is mirrored to ?category=
 * so that links such as /works?category=game open the right tab.
 */
export function WorksBrowser({ works, categories }: WorksBrowserProps) {
  const [filter, setFilter] = useState<Filter>("all");

  // Read the initial category from the URL after mount (keeps the page static).
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (isFilter(param, categories)) setFilter(param);
  }, [categories]);

  const select = (next: Filter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  };

  const visible = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.category === filter)),
    [filter, works],
  );

  const tabs: Array<{ key: Filter; label: string; labelJa: string; count: number }> = [
    { key: "all", label: "ALL", labelJa: "すべて", count: works.length },
    ...categories.map((c) => ({
      key: c.key,
      label: c.label,
      labelJa: c.labelJa,
      count: works.filter((w) => w.category === c.key).length,
    })),
  ];

  const activeCategory = categories.find((c) => c.key === filter);

  return (
    <div>
      {/* Category selector */}
      <div role="group" aria-label="カテゴリーで絞り込み" className="grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
        {tabs.map((tab, i) => {
          const active = tab.key === filter;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={active}
              onClick={() => select(tab.key)}
              className={cn(
                "group relative flex min-h-20 flex-col items-start justify-between gap-2 border-b border-r border-line px-4 py-3 text-left transition-colors duration-300",
                active ? "bg-charcoal text-ivory" : "bg-paper text-charcoal hover:bg-stone/60",
              )}
            >
              <span className="flex w-full items-center justify-between">
                <span className={cn("font-mono text-[0.625rem]", active ? "text-ivory/60" : "text-antique")}>
                  {String(i).padStart(2, "0")}
                </span>
                <span className={cn("font-mono text-[0.6875rem]", active ? "text-ivory/80" : "text-muted")}>
                  [{String(tab.count).padStart(2, "0")}]
                </span>
              </span>
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rotate-45 transition-colors",
                    active ? "bg-rose" : "border border-line group-hover:border-charcoal",
                  )}
                />
                <span className="text-label text-[0.75rem]">{tab.label}</span>
              </span>
              <span className={cn("pl-4 font-mincho text-xs", active ? "text-ivory/70" : "text-muted")}>{tab.labelJa}</span>
            </button>
          );
        })}
      </div>

      {/* Status line */}
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
        <p className="text-sm text-muted">{activeCategory ? activeCategory.description : "すべてのカテゴリーの作品を表示しています。"}</p>
        <p className="text-label text-antique" aria-live="polite">
          SHOWING {String(visible.length).padStart(2, "0")} / {String(works.length).padStart(2, "0")} RECORDS
        </p>
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((work, i) => (
              <motion.li
                key={work.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.04 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <WorkCard work={work} index={i + 1} headingLevel="h2" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10">
          <Frame className="surface-grid flex flex-col items-center gap-4 px-6 py-20 text-center">
            <FolderOpen aria-hidden className="size-6 text-antique" strokeWidth={1} />
            <p className="text-label text-antique">NO RECORDS — {activeCategory?.label}</p>
            <p className="font-mincho text-lg">このカテゴリーの作品は準備中です。</p>
            <p className="max-w-md text-sm text-muted">制作が進みしだい、ここに追加していきます。</p>
          </Frame>
        </motion.div>
      )}
    </div>
  );
}
