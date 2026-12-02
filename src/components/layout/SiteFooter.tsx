import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-stone">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[1.4fr_1fr_auto] md:px-10 md:py-16">
        <div>
          <p className="text-display text-2xl">{site.name}</p>
          <p className="mt-3 font-serif text-base italic text-muted">{site.tagline}</p>
          <p className="mt-1 font-mincho text-sm text-muted">{site.taglineJa}</p>
        </div>

        <nav aria-label="フッターナビゲーション">
          <p className="text-label mb-4 text-antique">INDEX</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <Link href={item.href} className="group inline-flex items-baseline gap-2 py-1 text-muted transition-colors hover:text-charcoal">
                  <span className="font-mono text-[0.625rem] text-antique">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-label text-[0.75rem]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-start md:justify-end">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 border border-charcoal px-4 text-label transition-colors hover:bg-charcoal hover:text-ivory"
          >
            <ArrowUp aria-hidden className="size-3.5" strokeWidth={1.25} />
            PAGE TOP
          </a>
        </div>
      </div>
      <div className="border-t border-line/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 md:px-10">
          <p className="text-label text-muted">
            © {site.copyrightYear} {site.author}
          </p>
          <p className="text-label text-antique">ARCHIVE SYSTEM — v1.0</p>
        </div>
      </div>
    </footer>
  );
}
