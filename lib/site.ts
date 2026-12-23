import type { Metadata } from "next"

export const SITE_URL = "https://jq.dambox.ch"
export const SITE_NAME = "jq Playground"

export const MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=davidnussio.vscode-jq-playground"
export const GITHUB_URL = "https://github.com/davidnussio/vscode-jq-playground"
export const LAZY_URL = "https://github.com/davidnussio/lazyjq"
export const TRACE_URL = "https://github.com/davidnussio/jqtrace"
export const JQ_MANUAL_URL = "https://jqlang.org/manual/"
export const GOATCOUNTER_URL = "https://jq-playground.goatcounter.com/count"

// VS Code Marketplace figures (extensionquery API, 2026-12-23). The rating is
// published in JSON-LD, so keep it in sync with the Marketplace: update these
// numbers instead of rounding them up.
export const EXTENSION_STATS = {
  since: 2017,
  installs: "33,645",
  ratingValue: "4.7",
  ratingCount: 16,
  minVSCodeVersion: "1.100.0",
}

// Version bundled by the jq-wasm package used on /playground
export const JQ_WASM_VERSION = "1.8.2"

export const AUTHOR = {
  "@type": "Person",
  name: "David Nussio",
  url: "https://github.com/davidnussio",
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: SITE_NAME, url: path, title, description },
  }
}

export function breadcrumbs(...items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[SITE_NAME, ""] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE_URL + path,
    })),
  }
}
