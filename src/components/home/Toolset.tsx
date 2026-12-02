import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile, skillStatusLabel } from "@/data/profile";
import { cn } from "@/lib/cn";

/** Compact list of tools, built from the same data as the ABOUT skills section. */
export function Toolset() {
  return (
    <section aria-labelledby="toolset-title" className="border-t border-line bg-stone/50">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading id="toolset-title" index="04" title="Toolset" titleJa="使用技術" />
        <Reveal>
          <ul className="border-t border-charcoal/70">
            {profile.skills.map((skill) => (
              <li
                key={skill.code}
                className="grid gap-x-8 gap-y-2 border-b border-line py-5 md:grid-cols-[5rem_12rem_1fr_7rem] md:items-baseline"
              >
                <span className="text-label text-antique">{skill.code}</span>
                <span className="font-serif text-2xl tracking-[0.08em]">{skill.name}</span>
                <span className="text-sm leading-relaxed text-charcoal/85">{skill.detail}</span>
                <span
                  className={cn(
                    "text-label flex items-center gap-2 md:justify-end",
                    skill.status === "practice" ? "text-teal" : "text-antique",
                  )}
                >
                  <span aria-hidden className="size-1.5 rotate-45 bg-current" />
                  {skillStatusLabel[skill.status]}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
