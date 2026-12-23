import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt = "jq Playground documentation — use jq in VS Code.";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage({
    title: "jq Playground Docs",
    subtitle: "Run, debug and configure jq in VS Code.",
    footer: ["Input sources", "Commands", "Configuration"],
    badge: "jq.dambox.ch/docs",
  });
}
