import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt =
  "jqtrace — Find the pipe that dropped your record.";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage({
    title: "jqtrace",
    subtitle: "Find the pipe that dropped your record.",
    footer: ["Visual jq debugger", "Runs in your browser", "Open source"],
    badge: "jq.dambox.ch/debugger",
  });
}
