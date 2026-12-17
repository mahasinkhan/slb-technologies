import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { industries, industryHref } from "@/lib/industries";
import { serviceHref, services } from "@/lib/services";
import { solutionHref, solutions } from "@/lib/solutions";

// Served at /sitemap.xml. Uses site.url from src/lib/content.ts, so set that to your live domain.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({ url: `${base}${serviceHref(s.slug)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...solutions.map((x) => ({ url: `${base}${solutionHref(x.slug)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${base}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...industries.map((i) => ({ url: `${base}${industryHref(i.slug)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
