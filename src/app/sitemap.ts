import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { industries, industryHref } from "@/lib/industries";

// Served at /sitemap.xml. Uses site.url from src/lib/content.ts, so set that to your live domain.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...industries.map((i) => ({ url: `${base}${industryHref(i.slug)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
