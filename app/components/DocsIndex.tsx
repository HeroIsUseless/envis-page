import Link from 'next/link'
import { ArrowRight, BookOpen, CalendarDays, Clock3 } from 'lucide-react'
import type { Locale } from '../lib/i18n'
import { getLocaleConfig, getTranslations, localePath } from '../lib/i18n'
import { formatReadTime, getPost } from '../lib/blog-posts'
import type { PostSlug } from '../lib/post-types'
import { BlogChrome } from './BlogChrome'

const DOC_SLUGS: PostSlug[] = ['envis-intro', 'cli-commands', 'modules']

export function DocsIndex({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const cfg = getLocaleConfig(locale)
  const docs = DOC_SLUGS.map((slug) => getPost(slug, locale))

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.ui.docsTitle,
    description: t.ui.docsDescription,
    url: `https://envis.app${localePath(locale, '/docs/')}`,
    inLanguage: cfg.htmlLang,
    isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: docs.length,
      itemListElement: docs.map((doc, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: doc.title,
        url: `https://envis.app${localePath(locale, `/blog/${doc.slug}/`)}`,
      })),
    },
  }

  return (
    <BlogChrome locale={locale} section="docs">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"><BookOpen className="h-4 w-4" />{t.ui.docsEyebrow}</div>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-gray-950 sm:text-6xl dark:text-white">{t.ui.docsTitle}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg dark:text-gray-400">{t.ui.docsDescription}</p>
        </header>

        <div className="mt-16 border-t border-gray-200 pt-8 dark:border-white/10">
          {docs.map((doc) => {
            const Icon = doc.icon
            return (
              <Link key={doc.slug} href={localePath(locale, `/blog/${doc.slug}/`)} className="group mt-5 flex items-center gap-5 rounded-lg border border-gray-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-[0_24px_70px_-38px_rgba(37,99,235,0.5)] sm:p-6 dark:border-white/10 dark:bg-[#0b0b0b] dark:hover:border-blue-500/40">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /><time dateTime={doc.date}>{doc.date}</time></span>
                    <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{formatReadTime(doc.readMinutes, locale)}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold text-gray-950 sm:text-xl dark:text-white">{doc.title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-gray-600 dark:text-gray-400">{doc.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-400" />
              </Link>
            )
          })}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </div>
    </BlogChrome>
  )
}
