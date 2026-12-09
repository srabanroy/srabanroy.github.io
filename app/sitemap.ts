import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { caseStudies } from "@/content/work";
import { posts } from "@/content/journal";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1 },
    { url: `${siteUrl}/cv/`, lastModified: now, priority: 0.9 },
    { url: `${siteUrl}/samples/`, lastModified: now, priority: 0.8 },
    { url: `${siteUrl}/research/`, lastModified: now, priority: 0.7 },
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}/`, lastModified: now, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${siteUrl}/journal/${p.slug}/`, lastModified: new Date(p.date), priority: 0.5 })),
  ];
}
