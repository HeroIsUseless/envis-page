import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Boxes, Code2, Database, Server, Wrench } from 'lucide-react'
import { ResourceArticle } from '../../components/ResourceArticle'
import { resourceMetadata } from '../../lib/resource-metadata'
import {
  SERVICE_CATEGORIES,
  getServicesByCategory,
  type ServiceCategory,
} from '../../lib/services'

export const metadata: Metadata = resourceMetadata({
  title: 'Services | Envis',
  description:
    'Runtimes, databases, servers, and local tooling Envis can install, configure, and isolate across macOS, Windows, and Linux.',
  path: '/services/',
})

const categoryIcons: Record<ServiceCategory, typeof Code2> = {
  Languages: Code2,
  Databases: Database,
  Servers: Server,
  'Custom & tools': Wrench,
}

export default function ServicesHubPage() {
  const ordered = SERVICE_CATEGORIES.flatMap((category) => getServicesByCategory(category))
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://envis.app/services/',
        url: 'https://envis.app/services/',
        name: 'Services Envis can manage',
        description:
          'Runtimes, databases, servers, and local tooling Envis can install, configure, and isolate.',
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: ordered.length,
          itemListElement: ordered.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.name,
            url: `https://envis.app/services/${service.slug}/`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://envis.app/services/#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://envis.app/en/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://envis.app/services/' },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        prose={false}
        eyebrow={<><Boxes className="h-4 w-4" />Services</>}
        title="Services Envis can manage"
        lede="Envis installs, configures, and isolates the runtimes, databases, servers, and local tooling your projects need. Pick a service to see what its panel manages and how it fits into an environment."
      >
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm leading-6 text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
          <p>
            <strong className="text-gray-950 dark:text-white">Runnable services</strong> can be started, stopped, and restarted from Envis. They keep their own data directory, port, and configuration inside the environment.
          </p>
          <p className="mt-2">
            <strong className="text-gray-950 dark:text-white">Toolchain services</strong> are installed and configured by Envis but do not run as a daemon. Activating the environment puts their binaries on the terminal PATH and exports the relevant environment variables.
          </p>
        </div>

        {SERVICE_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category]
          const services = getServicesByCategory(category)
          return (
            <section key={category} aria-labelledby={`services-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h2 id={`services-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`} className="text-lg font-semibold text-gray-950 dark:text-white">{category}</h2>
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{services.length}</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}/`}
                    className="group rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#0b0b0b] dark:hover:border-blue-500/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{service.name}</h3>
                        <span className="mt-1 inline-flex rounded-full border border-gray-200 px-2 py-0.5 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
                          {service.kind}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-400" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">{service.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}

        <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
          Looking for older runtime packages? See <Link href="/versions/" className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">version downloads</Link>. For setup details, read the <Link href="/en/docs/" className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">documentation</Link>, or browse the <Link href="/guides/" className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">guides</Link>.
        </p>
      </ResourceArticle>
    </>
  )
}
