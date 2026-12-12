import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { profile, skillStatusLabel } from "@/data/profile";
import { cn } from "@/lib/cn";

export function CreativeHistory() {
  return (
    <section aria-labelledby="history-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="history-title" index="02" title="Creative History" titleJa="制作の歩み" />
        <ol className="grid gap-px border border-line bg-line md:grid-cols-3">
          {profile.history.map((item, i) => (
            <Reveal as="li" key={item.title} delay={0.08 * i} className="relative flex flex-col bg-canvas px-6 pb-8 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-label text-indigo">CHAPTER {String(i + 1).padStart(2, "0")}</span>
                <span className="font-mincho text-sm text-ink">{item.period}</span>
              </div>
              <span aria-hidden className="mt-5 block h-px w-10 bg-indigo" />
              <h3 className="mt-5 font-mincho text-xl tracking-[0.08em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-[2] text-ink/85">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="surface-grid border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="skills-title" index="03" title="Skills" titleJa="スキル" />
        <p className="-mt-4 mb-10 max-w-2xl text-sm text-muted">
          習熟度を数値で示すのではなく、実際に使った内容と、いま学んでいる内容を分けて記載しています。
        </p>
        <ul className="grid gap-6 md:grid-cols-2">
          {profile.skills.map((skill, i) => (
            <Reveal as="li" key={skill.code} delay={0.06 * i} className="h-full">
              <Frame className="flex h-full flex-col bg-surface">
                <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
                  <span className="text-label text-indigo">
                    {skill.code} — {skill.category}
                  </span>
                  <span
                    className={cn(
                      "text-label flex items-center gap-2",
                      skill.status === "practice" ? "text-indigo" : "text-muted",
                    )}
                  >
                    <span aria-hidden className={cn("size-1.5 rotate-45", skill.status === "practice" ? "bg-azure" : "bg-current")} />
                    {skillStatusLabel[skill.status]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
                  <h3 className="font-serif text-3xl tracking-[0.06em]">{skill.name}</h3>
                  <p className="mt-3 text-sm leading-[1.95] text-ink/90">{skill.detail}</p>
                  <dl className="mt-auto space-y-3 pt-6">
                    <div>
                      <dt className="text-label text-indigo">EXPERIENCE — 経験</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {skill.items.length > 0 ? (
                          skill.items.map((s) => <Tag key={s}>{s}</Tag>)
                        ) : (
                          <span className="font-mono text-xs text-muted">未設定</span>
                        )}
                      </dd>
                    </div>
                    {skill.learning.length > 0 && (
                      <div>
                        <dt className="text-label text-indigo">LEARNING — 学習中</dt>
                        <dd className="mt-2 flex flex-wrap gap-2">
                          {skill.learning.map((s) => (
                            <Tag key={s} className="border-dashed text-muted">
                              {s}
                            </Tag>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </Frame>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="surface-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="philosophy-title" index="04" title="Philosophy" titleJa="制作で大切にしていること" />
        <div className="grid gap-10 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
          <Reveal>
            <blockquote className="relative border-l border-indigo pl-6 md:pl-10">
              <p className="font-mincho text-2xl leading-[1.9] tracking-[0.12em] md:text-[2rem]">{profile.philosophy.headline}</p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.1} className="prose-ja text-ink/90">
            {profile.philosophy.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FutureGoals() {
  return (
    <section aria-labelledby="goals-title" id="goals" className="border-t border-line bg-subtle/50">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="goals-title" index="05" title="Future Goals" titleJa="これからの目標" />
        <p className="-mt-4 mb-10 text-sm text-muted">以下は、これから挑戦していきたい目標です。</p>
        <ol className="border-t border-indigo/70">
          {profile.goals.map((goal, i) => (
            <Reveal
              as="li"
              key={goal.code}
              delay={0.05 * i}
              className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[6rem_18rem_1fr] md:items-baseline"
            >
              <span className="text-label text-indigo">{goal.code}</span>
              <h3 className="font-mincho text-lg tracking-[0.08em]">{goal.title}</h3>
              <p className="text-sm leading-[1.95] text-ink/85">{goal.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12">
          <Frame className="bg-surface px-6 py-8 md:px-10">
            <p className="text-label text-indigo">VISION — 目指すクリエイター像</p>
            <p className="prose-ja mt-4 max-w-3xl">{profile.vision}</p>
          </Frame>
        </Reveal>
      </div>
    </section>
  );
}
