import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const gates = [
  {
    href: "/works",
    index: "→ 02",
    title: "Works",
    titleJa: "作品一覧",
    body: "ゲーム開発と3Dモデリングの作品を、カテゴリーごとに閲覧できます。",
  },
  {
    href: "/about",
    index: "→ 03",
    title: "About",
    titleJa: "制作者について",
    body: "これまでの制作活動、スキル、制作で大切にしていること、将来の目標。",
  },
];

export function Gateway() {
  return (
    <section aria-label="ページへのリンク" className="surface-paper border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-px bg-line px-0 md:grid-cols-2">
        {gates.map((g, i) => (
          <Reveal key={g.href} delay={0.1 * i} className="bg-canvas">
            <Link
              href={g.href}
              className="group relative flex min-h-72 flex-col justify-between overflow-hidden px-5 py-12 transition-colors duration-500 hover:text-surface md:px-10 md:py-16"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-indigo transition-transform duration-700 ease-[var(--ease-archive)] group-hover:scale-y-100"
              />
              <span className="text-label relative text-indigo transition-colors duration-500 group-hover:text-aqua">{g.index}</span>
              <span className="relative mt-10 block">
                <span className="text-display block text-5xl md:text-6xl">{g.title}</span>
                <span className="mt-3 block font-mincho text-sm tracking-[0.2em] opacity-70">{g.titleJa}</span>
                <span className="mt-6 flex items-end justify-between gap-6">
                  <span className="max-w-sm text-sm leading-relaxed opacity-80">{g.body}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-6 shrink-0 transition-transform duration-500 group-hover:translate-x-2"
                    strokeWidth={1}
                  />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
