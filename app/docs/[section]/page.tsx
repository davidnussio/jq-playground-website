import Link from "next/link"
import { notFound } from "next/navigation"
import { docsSections } from "@/components/docs-sections"
import { JsonLd } from "@/components/json-ld"
import { Suite } from "@/components/suite"
import { cn } from "@/lib/utils"
import { breadcrumbs, pageMetadata } from "@/lib/site"

type Props = { params: Promise<{ section: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return docsSections.map(({ id }) => ({ section: id }))
}

async function findSection({ params }: Props) {
  const { section: id } = await params
  const index = docsSections.findIndex((section) => section.id === id)
  if (index < 0) notFound()
  return { section: docsSections[index], next: docsSections[index + 1] }
}

export async function generateMetadata(props: Props) {
  const { section } = await findSection(props)
  const metadata = pageMetadata(`/docs/${section.id}`, `${section.heading} | jq Playground`, section.description)
  // opengraph-image files are not inherited once a page sets its own openGraph
  return { ...metadata, openGraph: { ...metadata.openGraph, images: ["/docs/opengraph-image"] } }
}

export default async function DocsSectionPage(props: Props) {
  const { section, next } = await findSection(props)
  return (
    <Suite page="docs">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbs(["Documentation", "/docs"], [section.title, `/docs/${section.id}`]),
        }}
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-4 lg:py-14">
        <nav aria-label="Documentation">
          <Link href="/docs" className="text-sm font-medium text-muted-foreground hover:text-accent">
            Documentation
          </Link>
          <ul className="mt-3 flex flex-wrap gap-1 lg:flex-col">
            {docsSections.map(({ id, title, icon: Icon }) => (
              <li key={id}>
                <Link
                  href={`/docs/${id}`}
                  aria-current={id === section.id ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    id === section.id
                      ? "bg-accent/15 text-accent"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0 lg:col-span-3">
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{section.heading}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{section.description}</p>
          {section.subsections.length > 2 && (
            <ul aria-label="On this page" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {section.subsections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-accent hover:underline">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {section.subsections.map(({ id, title, content }) => (
            <section
              key={id}
              id={id}
              className="mt-8 rounded-xl border border-border bg-card p-5 [overflow-wrap:anywhere] sm:p-8"
            >
              <h2 className="mb-5 text-2xl font-bold">{title}</h2>
              {content}
            </section>
          ))}
          {next && (
            <p className="mt-8 text-right">
              <Link href={`/docs/${next.id}`} className="font-medium text-accent hover:underline">
                Next: {next.title} →
              </Link>
            </p>
          )}
        </article>
      </div>
    </Suite>
  )
}
