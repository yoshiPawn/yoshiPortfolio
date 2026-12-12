import { ArrowUpRight, AtSign, Code2, Glasses, Mail } from "lucide-react";
import { Frame } from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { contactChannels } from "@/data/profile";
import { UNSET } from "@/lib/works";
import { cn } from "@/lib/cn";

const icons: Record<string, typeof Mail> = {
  email: Mail,
  github: Code2,
  x: AtSign,
  vrchat: Glasses,
};

/** Contact channels. Channels without a value are shown as 未設定 and are not linked. */
export function ContactList() {
  const hasAny = contactChannels.some((c) => c.value);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
      <Reveal>
        <p className="font-mincho text-xl leading-relaxed tracking-[0.1em] md:text-2xl">
          制作やお仕事に関するご連絡は、
          <br className="hidden md:block" />
          以下の連絡先からお願いします。
        </p>
        {!hasAny && (
          <p className="mt-6 text-sm leading-relaxed text-muted">
            現在、公開している連絡先を準備中です。準備ができしだい、このページに掲載します。
          </p>
        )}
      </Reveal>

      <Reveal delay={0.1}>
        <Frame className="bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
            <span className="text-label text-indigo">CHANNELS</span>
            <span className="font-mono text-[0.6875rem] text-muted">
              {String(contactChannels.filter((c) => c.value).length).padStart(2, "0")} / {String(contactChannels.length).padStart(2, "0")} ACTIVE
            </span>
          </div>
          <ul>
            {contactChannels.map((channel) => {
              const Icon = icons[channel.key] ?? Mail;
              const content = (
                <>
                  <Icon aria-hidden className="size-4 shrink-0 text-indigo" strokeWidth={1.25} />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="text-label w-32 shrink-0">{channel.label}</span>
                    <span className={cn("truncate text-sm", !channel.value && "text-muted")}>
                      {channel.value ?? UNSET}
                    </span>
                  </span>
                  {channel.href ? (
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} />
                  ) : (
                    <span className="font-mono text-[0.625rem] tracking-[0.18em] text-muted">NOT SET</span>
                  )}
                </>
              );
              return (
                <li key={channel.key} className="border-b border-line last:border-b-0">
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex min-h-16 items-center gap-4 px-5 py-4 transition-colors hover:bg-subtle/60"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex min-h-16 items-center gap-4 px-5 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Frame>
      </Reveal>
    </div>
  );
}
