import type { Metadata } from "next";
import { profile, siteUrl } from "./site";

// Search-result descriptions get cut off after ~155 characters. Keep whole sentences that fit,
// falling back to whole words with an ellipsis.
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= 60) return out.trim();
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

// One place that builds a page's title, description, canonical URL and social preview fields.
// Paths end in "/" to match the exported site's real URLs (trailingSlash: true).
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const desc = metaDescription(description);
  // Long titles skip the " · Sraban Roy" suffix so the useful part isn't cut off in results.
  const titleField = title.length > 48 ? { absolute: title } : title;
  return {
    title: titleField,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: desc,
      url: path,
      type,
      siteName: profile.name,
      locale: "en_AU",
      ...(publishedTime ? { publishedTime } : {}),
      // Pages without their own generated preview reuse the site-wide one.
      ...(type === "website" ? { images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }] } : {}),
    },
  };
}

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export const authorRef = { "@type": "Person", name: profile.name, url: absoluteUrl("/") };
