import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt =
  "lazyjq — Explore JSON in your terminal with live jq filters.";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage({
    title: "lazyjq",
    subtitle: "Explore JSON in your terminal with live jq filters.",
    footer: ["Path completion", "History", "Live results"],
    badge: "jq.dambox.ch/lazyjq",
  });
}
