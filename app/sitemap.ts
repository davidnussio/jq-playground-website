import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url: `${SITE_URL}/lazyjq`, changeFrequency:"monthly", priority:0.9},
    {url: `${SITE_URL}/vscode`, changeFrequency:'monthly',priority:0.9},
    {url: `${SITE_URL}/debugger`, changeFrequency:'monthly',priority:0.9},
    {
      url: SITE_URL,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/playground`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]
}
