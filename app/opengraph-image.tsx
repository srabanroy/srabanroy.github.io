import { ogCard, ogSize } from "@/components/og";
import { profile } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ kicker: profile.role, title: profile.headline, footer: "Melbourne, Victoria" });
}
