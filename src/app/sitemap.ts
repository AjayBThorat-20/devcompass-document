import { MetadataRoute } from 'next'
import { docsNav } from '@/constants/docsNav'

// Derived from docsNav (the single source of truth for every top-level doc
// route) rather than a separately hand-maintained list, so a page added to
// the sidebar can't be forgotten here.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://devcompass.ajaythorat.com'
  const abs = (path: string) => `${baseUrl}${path}`

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...docsNav.map((section) => ({
      url: abs(section.href),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
