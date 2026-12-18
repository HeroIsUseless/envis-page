import { MetadataRoute } from 'next'
import { POST_META } from './lib/blog-posts'
import { indexedLocales, localePath } from './lib/i18n'
import { GUIDES } from './lib/guides'
import { VERSION_PAGES } from './lib/version-pages'
import { getServices } from './lib/services'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://envis.app'
  const contentDate = '2026-12-18T00:00:00.000Z'
  const posts = Object.values(POST_META)

  const localized = indexedLocales.flatMap((locale) => {
    const home = {
      url: `${baseUrl}${localePath(locale, '/')}`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    }
    const blog = {
      url: `${baseUrl}${localePath(locale, '/blog/')}`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const docs = {
      url: `${baseUrl}${localePath(locale, '/docs/')}`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const postEntries = posts.map((post) => ({
      url: `${baseUrl}${localePath(locale, `/blog/${post.slug}/`)}`,
      lastModified: post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
    const serviceHub = {
      url: `${baseUrl}${localePath(locale, '/services/')}`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }
    const serviceEntries = getServices(locale).map((service) => ({
      url: `${baseUrl}${localePath(locale, `/services/${service.slug}/`)}`,
      lastModified: contentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
    return [home, blog, docs, ...postEntries, serviceHub, ...serviceEntries]
  })

  const resources = [
    {
      url: `${baseUrl}/about/`,
      lastModified: contentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/versions/`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...VERSION_PAGES.map((page) => ({
      url: `${baseUrl}/versions/${page.slug}/`,
      lastModified: `${page.dateModified}T00:00:00.000Z`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/guides/`,
      lastModified: contentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...GUIDES.map((guide) => ({
      url: `${baseUrl}/guides/${guide.slug}/`,
      lastModified: `${guide.date}T00:00:00.000Z`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  return [...localized, ...resources]
}
