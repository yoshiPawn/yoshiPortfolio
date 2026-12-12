import type { Metadata } from "next";
import { Frame } from "@/components/ui/Frame";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "RECORD NOT FOUND",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="surface-paper flex min-h-[70dvh] items-center">
      <div className="mx-auto w-full max-w-3xl px-5 py-24 md:px-10">
        <Frame className="bg-surface px-6 py-14 text-center md:px-14">
          <p className="text-label text-indigo">ERROR 404</p>
          <h1 className="text-display mt-5 text-4xl md:text-5xl">Record Not Found</h1>
          <p className="mt-4 font-mincho text-base tracking-[0.15em] text-muted">お探しの記録は見つかりませんでした。</p>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">
            URL が変更されたか、ページが削除された可能性があります。
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/">HOME</ButtonLink>
            <ButtonLink href="/works" variant="solid">
              WORKS
            </ButtonLink>
          </div>
        </Frame>
      </div>
    </section>
  );
}
