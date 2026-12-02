import Link from "next/link";
import { ArrowRight, Box, Cpu, Gamepad2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { countByCategory } from "@/lib/works";

const disciplines = [
  {
    code: "D-01",
    icon: Gamepad2,
    title: "Game Development",
    titleJa: "ゲーム開発",
    tools: "UNITY / C#",
    body: "Unity で 2D シューティングゲームやコマンドゲームを制作してきました。現在はゲームシステムやギミックの実装に取り組んでいます。",
    status: "ACTIVE",
    href: "/works?category=game",
    linkLabel: "ゲーム作品を見る",
    count: countByCategory("game"),
  },
  {
    code: "D-02",
    icon: Box,
    title: "3D Modeling",
    titleJa: "3Dモデリング",
    tools: "BLENDER",
    body: "高校時代から Blender を使用。VRChat 向けのアバターをはじめ、機械や空間、小物など幅広いモデルを制作しています。",
    status: "ACTIVE",
    href: "/works?category=3d",
    linkLabel: "3D作品を見る",
    count: countByCategory("3d"),
  },
  {
    code: "D-03",
    icon: Cpu,
    title: "Electrical Engineering",
    titleJa: "電気工学・電子工作",
    tools: "UNIVERSITY STUDY",
    body: "大学の電気工学科で学んでいます。将来は、電子工作によるゲームコントローラーの制作に挑戦したいと考えています。",
    status: "IN STUDY",
    href: "/about#goals",
    linkLabel: "今後の目標を見る",
    count: null,
  },
];

export function Disciplines() {
  return (
    <section aria-labelledby="disciplines-title" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <SectionHeading id="disciplines-title" index="03" title="Disciplines" titleJa="制作分野" />
      <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
        {disciplines.map((d, i) => {
          const Icon = d.icon;
          return (
            <Reveal as="li" key={d.code} delay={0.08 * i} className="flex flex-col bg-ivory">
              <div className="flex items-center justify-between border-b border-line px-6 py-3">
                <span className="text-label text-antique">{d.code}</span>
                <span className="text-label flex items-center gap-2 text-muted">
                  <span aria-hidden className={`size-1.5 rounded-full ${d.status === "ACTIVE" ? "bg-teal" : "bg-antique"}`} />
                  {d.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-6 pb-7 pt-8">
                <Icon aria-hidden className="size-6 text-antique" strokeWidth={1} />
                <h3 className="text-display mt-6 text-2xl tracking-[0.14em]">{d.title}</h3>
                <p className="mt-1 font-mincho text-sm text-muted">{d.titleJa}</p>
                <p className="text-label mt-5 text-antique">{d.tools}</p>
                <p className="mt-3 text-sm leading-[1.95] text-charcoal/90">{d.body}</p>
                <Link
                  href={d.href}
                  className="group mt-auto flex min-h-11 items-center justify-between border-t border-line pt-5 text-sm transition-colors hover:text-teal"
                >
                  <span>
                    {d.linkLabel}
                    {d.count !== null && <span className="ml-2 font-mono text-xs text-muted">[{String(d.count).padStart(2, "0")}]</span>}
                  </span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
