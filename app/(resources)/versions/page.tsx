import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Download, Layers3 } from 'lucide-react'
import { ResourceArticle } from '../../components/ResourceArticle'
import { resourceMetadata } from '../../lib/resource-metadata'
import { VERSION_PAGES } from '../../lib/version-pages'

export const metadata: Metadata = resourceMetadata({
  title: 'Legacy Version Downloads | Envis',
  description: 'Download legacy versions of Node.js, Python, Java, MySQL, Redis, MariaDB, and PostgreSQL from the Envis archives.',
  path: '/versions/',
})

export default function VersionsHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Envis legacy version downloads',
    description: 'Archive packages for older development runtimes and databases.',
    url: 'https://envis.app/versions/',
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: VERSION_PAGES.length,
      itemListElement: VERSION_PAGES.map((page, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${page.service} ${page.version}`,
        url: `https://envis.app/versions/${page.slug}/`,
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        prose={false}
        eyebrow={<><Layers3 className="h-4 w-4" />Version archive</>}
        title="Version downloads"
        lede="Older runtimes and databases that are still useful for legacy projects. Each page lists the platform packages, support status, installation notes, and direct archive links."
      >
        <p className="text-base leading-8 text-gray-700 dark:text-gray-300">
          These pages collect versions that the Envis software archive still provides. They are useful when a project needs an exact old release and you do not want to change a global toolchain. For current projects, prefer supported versions.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {VERSION_PAGES.map((page) => (
            <Link
              key={page.slug}
              href={`/versions/${page.slug}/`}
              className="group rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#0b0b0b] dark:hover:border-blue-500/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">{page.service}</p>
                  <h2 className="mt-1 text-lg font-semibold text-gray-950 dark:text-white">{page.version}</h2>
                </div>
                <Download className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-400">{page.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                View downloads <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </ResourceArticle>
    </>
  )
}
