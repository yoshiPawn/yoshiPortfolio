import Image from "next/image";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

/** Profile laid out like a character status screen. */
export function StatusScreen() {
  const rows: Array<[string, string, string]> = [
    ["NAME", "活動名", profile.name],
    ["AFFILIATION", "所属", profile.affiliation],
    ["CLASS", "分野", profile.role],
    ["MAIN TOOLS", "使用ツール", "Unity / Blender / C#"],
    ["CURRENT", "現在の活動", "VRChat 向けアバター制作、ゲームシステム・ギミックの実装"],
  ];
  return (
    <section aria-labelledby="profile-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <Reveal>
        <Frame className="bg-paper">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-8">
            <h2 id="profile-title" className="text-label text-charcoal">
              01 — PROFILE <span className="ml-2 font-mincho normal-case tracking-[0.15em] text-muted">プロフィール</span>
            </h2>
            <span className="text-label flex items-center gap-2 text-teal">
              <span aria-hidden className="size-1.5 rounded-full bg-teal" />
              ACTIVE
            </span>
          </div>

          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <figure className="surface-grid relative border-b border-line md:border-b-0 md:border-r">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={profile.avatar.src}
                  alt={profile.avatar.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-contain object-bottom"
                  preload
                  loading="eager"
                />
              </div>
              <figcaption className="text-label absolute left-4 top-4 text-antique">AVATAR / SELF-MADE</figcaption>
            </figure>

            <div className="flex flex-col px-5 py-8 md:px-10 md:py-10">
              <p className="text-display text-4xl tracking-[0.12em] md:text-5xl">{profile.name}</p>
              <p className="mt-2 font-mincho text-sm tracking-[0.2em] text-muted">{profile.affiliation}</p>

              <dl className="mt-8 border-t border-charcoal/60">
                {rows.map(([en, ja, value]) => (
                  <div key={en} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="flex items-baseline gap-2">
                      <span className="text-label text-antique">{en}</span>
                      <span className="text-xs text-muted">{ja}</span>
                    </dt>
                    <dd className="text-sm">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="prose-ja mt-8 text-charcoal/90">
                {profile.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Frame>
      </Reveal>
    </section>
  );
}
