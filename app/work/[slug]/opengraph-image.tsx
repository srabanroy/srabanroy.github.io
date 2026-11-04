import { ogCard, ogSize } from "@/components/og";
import { caseStudies, getCase } from "@/content/work";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project or case note by Sraban Roy";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  return ogCard({ kicker: c?.kicker ?? "Work", title: c?.title ?? "Sraban Roy", footer: "Business Analyst · Applied AI" });
}
