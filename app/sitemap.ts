import type { MetadataRoute } from "next";
import { categories } from "@/site.config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const work = categories.flatMap((c) => [`/work/${c.slug}`, ...c.projects.map((p) => `/work/${c.slug}/${p.slug}`)]);
  const paths = ["/", ...work, "/about", "/contact"];
  return paths.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
