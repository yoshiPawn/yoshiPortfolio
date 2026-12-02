import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllWorks } from "@/lib/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/works", "/about", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    priority: path === "" ? 1 : 0.8,
  }));
  const works = getAllWorks().map((work) => ({
    url: `${site.url}/works/${work.slug}`,
    priority: 0.6,
  }));
  return [...pages, ...works];
}
