import { ogCard, ogSize } from "@/components/og";
import { getPost, posts } from "@/content/journal";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Journal post by Sraban Roy";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return ogCard({ kicker: "Journal", title: p?.title ?? "Sraban Roy", footer: "Business Analyst · Applied AI" });
}
