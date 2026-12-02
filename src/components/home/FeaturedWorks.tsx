import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WorkCard } from "@/components/works/WorkCard";
import type { Work } from "@/types";

export function FeaturedWorks({ works }: { works: Work[] }) {
  const [first, ...rest] = works;
  return (
    <section aria-labelledby="featured-title" className="surface-grid border-y border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="featured-title" index="02" title="Selected Works" titleJa="代表作品" />
        {first ? (
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal className="lg:row-span-2">
              <WorkCard work={first} index={1} size="large" sizes="(min-width: 1024px) 50vw, 100vw" />
            </Reveal>
            {rest.map((work, i) => (
              <Reveal key={work.slug} delay={0.1 * (i + 1)}>
                <WorkCard work={work} index={i + 2} sizes="(min-width: 1024px) 50vw, 100vw" />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-muted">代表作品は準備中です。</p>
        )}
        <div className="mt-12 flex justify-end">
          <ButtonLink href="/works" variant="solid">
            VIEW ALL WORKS — 作品一覧
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
