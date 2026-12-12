import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/data/site";

/** Brand-colored footer: indigo band with aqua / ice accents. */
export function SiteFooter() {
  return (
    <footer className="bg-indigo text-surface">
      <span aria-hidden className="block h-px bg-gradient-to-r from-azure via-aqua to-ice" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[1.4fr_1fr_auto] md:px-10 md:py-16">
        <div>
          <p className="text-display text-2xl">{site.name}</p>
          <p className="mt-3 font-serif text-base italic text-ice">{site.tagline}</p>
          <p className="mt-1 font-mincho text-sm text-surface/75">{site.taglineJa}</p>
        </div>

        <nav aria-label="フッターナビゲーション">
          <p className="text-label mb-4 text-aqua">INDEX</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-baseline gap-2 py-1 text-surface/80 transition-colors hover:text-aqua"
                >
                  <span className="font-mono text-[0.625rem] text-ice/70">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-label text-[0.75rem]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-start md:justify-end">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 border border-ice/60 px-4 text-label text-ice transition-colors hover:border-aqua hover:bg-aqua hover:text-indigo"
          >
            <ArrowUp aria-hidden className="size-3.5" strokeWidth={1.25} />
            PAGE TOP
          </a>
        </div>
      </div>
      <div className="border-t border-surface/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 md:px-10">
          <p className="text-label text-surface/70">
            © {site.copyrightYear} {site.author}
          </p>
          <p className="text-label text-ice/80">ARCHIVE SYSTEM — v1.0</p>
        </div>
      </div>
    </footer>
  );
}
