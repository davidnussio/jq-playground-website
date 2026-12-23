import Link from "next/link"
import { docsSections } from "@/components/docs-sections"

export function DocsLinks() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docsSections.map((section) => (
        <li key={section.id}>
          <Link
            href={`/docs/${section.id}`}
            className="block h-full rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
          >
            <span className="flex items-center gap-2 font-semibold">
              <section.icon className="h-4 w-4 text-accent" aria-hidden="true" />
              {section.title}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{section.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
