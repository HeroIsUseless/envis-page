import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { ResourceArticle } from '../../components/ResourceArticle'
import { resourceMetadata } from '../../lib/resource-metadata'
import { GUIDES } from '../../lib/guides'

export const metadata: Metadata = resourceMetadata({
  title: 'Guides | Envis',
  description: 'Practical guides for Node.js toolchains, package managers, and development environments.',
  path: '/guides/',
})

export default function GuidesHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Envis guides',
    description: 'Practical guides for Node.js toolchains, package managers, and development environments.',
    url: 'https://envis.app/guides/',
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: GUIDES.length,
      itemListElement: GUIDES.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.title,
        url: `https://envis.app/guides/${guide.slug}/`,
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        prose={false}
        eyebrow={<><BookOpen className="h-4 w-4" />Guides</>}
        title="Envis Guides"
        lede="Practical walkthroughs for the toolchain details behind development environments: package managers, registries, and version selection."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}/`} className="group rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#0b0b0b] dark:hover:border-blue-500/40">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-gray-950 dark:text-white">{guide.title}</h2>
                <ArrowRight className="h-4 w-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-400" />
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">{guide.description}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                <span>{guide.date}</span>
                <span>·</span>
                <span>{guide.readMinutes} min read</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
          Looking for older runtime downloads? See <Link href="/versions/">version downloads</Link>. For the product basics, start with the <Link href="/en/docs/">documentation</Link>.
        </p>
      </ResourceArticle>
    </>
  )
}
