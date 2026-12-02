"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scroll and allow Esc while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-ivory/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-10">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} ホームへ`}>
            <span aria-hidden className="size-2 rotate-45 border border-charcoal transition-colors duration-300 group-hover:bg-charcoal" />
            <span className="text-display text-[0.95rem] tracking-[0.28em] md:text-base">{site.name}</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="メインナビゲーション" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex items-baseline gap-2 px-4 py-2 transition-colors duration-300",
                        active ? "text-charcoal" : "text-muted hover:text-charcoal",
                      )}
                    >
                      <span className="font-mono text-[0.625rem] text-antique">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-label text-[0.75rem]">{item.label}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-x-4 -bottom-px h-px origin-left bg-charcoal transition-transform duration-500 ease-[var(--ease-archive)]",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise contain the fixed panel. */}

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="メインナビゲーション"
            className="surface-paper fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-label px-6 pt-8 text-antique">MENU — メニュー</p>
            <ul className="mt-4 border-t border-line">
              {navItems.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    className="border-b border-line"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-16 items-center gap-4 px-6 py-4"
                    >
                      <span
                        aria-hidden
                        className={cn("size-2 rotate-45 border", active ? "border-rose bg-rose" : "border-charcoal")}
                      />
                      <span className="font-mono text-xs text-antique">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-display text-2xl">{item.label}</span>
                      <span className="ml-auto font-mincho text-sm text-muted">{item.labelJa}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
