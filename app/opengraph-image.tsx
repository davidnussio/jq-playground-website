import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt =
  "jq Playground — Explore JSON in VS Code, your browser and the terminal.";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage({
    title: "jq Playground",
    subtitle: "Explore JSON in VS Code, your browser and the terminal.",
    footer: ["VS Code", "jqtrace", "lazyjq"],
    badge: "jq.dambox.ch",
  });
}
