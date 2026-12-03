import type { MetadataRoute } from 'next'
import { getAvailableTools } from '@/data/tools'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const toolRoutes: MetadataRoute.Sitemap = getAvailableTools().map((tool) => ({
    url: `${SITE_URL}/herramientas/${tool.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9
  }))

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${SITE_URL}/herramientas`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95
    },
    ...toolRoutes,
    {
      url: `${SITE_URL}/about-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9
    }
  ]
}
