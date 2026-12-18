import { MetadataRoute } from 'next'
import { POST_META } from './lib/blog-posts'
import { indexedLocales, localePath } from './lib/i18n'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://envis.app'
  // Bump this when the site content changes. A per-build “now” timestamp makes
  // every URL look freshly updated on each deployment.
  const lastModified = '2026-12-18T00:00:00.000Z'
  const posts = Object.values(POST_META)

  return indexedLocales.flatMap((locale) => {
    const home = {
      url: `${baseUrl}${localePath(locale, '/')}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    }
    const blog = {
      url: `${baseUrl}${localePath(locale, '/blog/')}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const docs = {
      url: `${baseUrl}${localePath(locale, '/docs/')}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const postEntries = posts.map((post) => ({
      url: `${baseUrl}${localePath(locale, `/blog/${post.slug}/`)}`,
      lastModified: post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
    return [home, blog, docs, ...postEntries]
  })
}
