import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Page-specific share image. Defaults to the site-wide /opengraph-image. */
  image?: { url: string; alt: string };
  type?: "website" | "article";
};

/**
 * Builds per-page metadata. A page-level `openGraph` object replaces the
 * root one entirely, so the default share image is set here explicitly.
 */
export function pageMetadata({ title, description, path, image, type = "website" }: PageMetaInput): Metadata {
  const ogImage = image ?? { url: "/opengraph-image", alt: `${site.name} — ${site.author}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: site.locale,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [ogImage.url],
    },
  };
}
