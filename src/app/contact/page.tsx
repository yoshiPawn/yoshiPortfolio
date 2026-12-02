import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactList } from "@/components/contact/ContactList";

const description = "yoshi_pawn への連絡先の一覧です。";

export const metadata: Metadata = pageMetadata({ title: "CONTACT", description, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHeader index="04" title="Contact" titleJa="連絡先" />
      <section aria-label="連絡先一覧" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <ContactList />
      </section>
    </>
  );
}
