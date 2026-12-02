import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { FeaturedWorks } from "@/components/home/FeaturedWorks";
import { Disciplines } from "@/components/home/Disciplines";
import { Toolset } from "@/components/home/Toolset";
import { Gateway } from "@/components/home/Gateway";
import { getAllWorks, getFeaturedWorks, getWorkBySlug } from "@/lib/works";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.author}` },
  alternates: { canonical: "/" },
};

/** Work used as the hero visual. Change the slug to swap it. */
const HERO_WORK_SLUG = "mech-hand";

export default function HomePage() {
  const featured = getFeaturedWorks(3);
  const heroWork = getWorkBySlug(HERO_WORK_SLUG) ?? featured[0];
  return (
    <>
      <Hero visual={heroWork} totalWorks={getAllWorks().length} />
      <Introduction />
      <FeaturedWorks works={featured} />
      <Disciplines />
      <Toolset />
      <Gateway />
    </>
  );
}
