import Image from "next/image";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { profile } from "@/data/profile";

export function Introduction() {
  const rows = [
    ["NAME", profile.name],
    ["AFFILIATION", profile.affiliation],
    ["FIELD", "Unity / Blender"],
  ];
  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <SectionHeading id="intro-title" index="01" title="Introduction" titleJa="はじめに" />
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal variant="fade">
          <Frame as="figure" className="bg-paper p-3">
            <div className="surface-grid relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={profile.avatar.src}
                alt={profile.avatar.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>
            <figcaption className="text-label flex justify-between px-1 pt-3 text-muted">
              <span>FIG. 02 — AVATAR</span>
              <span>BLENDER</span>
            </figcaption>
          </Frame>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="font-mincho text-2xl leading-relaxed tracking-[0.12em] md:text-[1.75rem]">
              ものづくりが好きな、
              <br />
              電気工学科の学生です。
            </p>
          </Reveal>
          <Reveal delay={0.1} className="prose-ja mt-8 text-charcoal/90">
            {profile.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 border-t border-line">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] items-baseline border-b border-line py-3">
                  <dt className="text-label text-antique">{k}</dt>
                  <dd className="text-sm">{v}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/about" className="mt-10">
              ABOUT — 制作者について
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
