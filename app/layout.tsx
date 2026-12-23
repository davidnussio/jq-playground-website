import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { GoatCounter } from '@/components/goatcounter'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

import "./launch/overview.css"

export const viewport: Viewport = {
  themeColor: "#0b0f16",
  width: 'device-width',
  initialScale: 1,
}

// Page-level title, description, canonical and Open Graph live in each page.
// og:image and twitter:image come from the opengraph-image / twitter-image files.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: '%s | jq Playground',
  },
  applicationName: SITE_NAME,
  authors: [{ name: 'David Nussio', url: 'https://github.com/davidnussio' }],
  creator: 'David Nussio',
  publisher: 'David Nussio',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@davidnussio',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: {
      url: '/apple-icon.png',
      sizes: '180x180',
      type: 'image/png',
    },
  },
  category: 'developer tools',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <GoatCounter />
      </body>
    </html>
  )
}
