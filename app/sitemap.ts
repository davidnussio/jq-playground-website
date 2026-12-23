import type { MetadataRoute } from "next"
import { docsSections } from "@/components/docs-sections"
import { SITE_URL } from "@/lib/site"

const paths = [
  "",
  "/vscode",
  "/jqtrace",
  "/lazyjq",
  "/playground",
  "/debugger/index.html",
  "/docs",
  ...docsSections.map(({ id }) => `/docs/${id}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: SITE_URL + path }))
}
