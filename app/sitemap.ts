import { MetadataRoute } from 'next'
import { POST_META } from './lib/blog-posts'
import { localePath, supportedLocales } from './lib/i18n'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://envis.app'
  const currentDate = new Date().toISOString()
  const posts = Object.values(POST_META)

  return supportedLocales.flatMap((locale) => {
    const home = {
      url: `${baseUrl}${localePath(locale, '/')}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    }
    const blog = {
      url: `${baseUrl}${localePath(locale, '/blog/')}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const docs = {
      url: `${baseUrl}${localePath(locale, '/docs/')}`,
      lastModified: currentDate,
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
