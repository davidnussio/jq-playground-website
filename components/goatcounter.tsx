"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { GOATCOUNTER_URL } from "@/lib/site"

declare global {
  interface Window {
    goatcounter?: {
      count?: (vars: { path: string; title: string; referrer: string }) => void
    }
  }
}

// Page views, counted by GoatCounter without cookies. It skips localhost, so a
// dev server counts nothing.
export function GoatCounter() {
  const pathname = usePathname()
  const lastPathname = useRef(pathname)

  // count.js counts the page it loads on. Client-side navigations are counted
  // here, with an explicit path because count.js would read the canonical link,
  // and no referrer because document.referrer still names the first one.
  useEffect(() => {
    if (lastPathname.current === pathname) return
    // Next.js may update <title> just after the navigation commits.
    const timer = setTimeout(() => {
      lastPathname.current = pathname
      window.goatcounter?.count?.({ path: pathname, title: document.title, referrer: "" })
    }, 100)
    return () => clearTimeout(timer)
  }, [pathname])

  return <Script src="https://gc.zgo.at/count.js" data-goatcounter={GOATCOUNTER_URL} />
}
