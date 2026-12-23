import { DocsLinks } from "@/components/docs-links"
import { JsonLd } from "@/components/json-ld"
import { Intro, Suite } from "@/components/suite"
import { breadcrumbs, pageMetadata } from "@/lib/site"

export const metadata = pageMetadata(
  "/docs",
  "jq Playground Documentation — jq in VS Code",
  "Documentation for the jq Playground extension: install jq in VS Code, choose an input source, run and debug filters, and configure the extension.",
)

export default function DocsPage() {
  return (
    <Suite page="docs">
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs(["Documentation", "/docs"]) }} />
      <Intro label="Documentation" title={<>Use jq <em>in VS Code.</em></>}>
        <p>Find a command, configure jq or choose an input source for your .jqpg notebooks.</p>
      </Intro>
      <div className="mx-auto max-w-5xl px-4 pb-20">
        <DocsLinks />
      </div>
    </Suite>
  )
}
