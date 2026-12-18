import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Boxes, Code2, Database, Server, Wrench } from 'lucide-react'
import { ResourceArticle } from '../../components/ResourceArticle'
import { ServiceChrome } from '../../components/ServiceChrome'
import {
  alternatingLanguages,
  fallbackLocales,
  getLocaleConfig,
  getTranslations,
  indexedLocales,
  isLocale,
  localePath,
} from '../../lib/i18n'
import { getServiceUi } from '../../lib/service-ui'
import {
  SERVICE_CATEGORIES,
  getServicesByCategory,
  type ServiceCategory,
} from '../../lib/services'

type Props = { params: Promise<{ locale: string }> }

const categoryIcons: Record<ServiceCategory, typeof Code2> = {
  Languages: Code2,
  Databases: Database,
  Servers: Server,
  'Custom & tools': Wrench,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const ui = getServiceUi(locale)
  const cfg = getLocaleConfig(locale)
  const canonical = localePath(locale, '/services/')
  const url = `https://envis.app${canonical}`

  return {
    title: ui.hubMetaTitle,
    description: ui.hubMetaDescription,
    alternates: {
      canonical,
      languages: alternatingLanguages('/services/'),
    },
    openGraph: {
      type: 'website',
      locale: cfg.ogLocale,
      alternateLocale: indexedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url,
      siteName: 'Envis',
      title: ui.hubMetaTitle,
      description: ui.hubMetaDescription,
      images: ['https://envis.app/opengraph-image/'],
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.hubMetaTitle,
      description: ui.hubMetaDescription,
      images: ['https://envis.app/opengraph-image/'],
    },
    robots: { index: !fallbackLocales.includes(locale), follow: true },
  }
}

export default async function LocaleServicesHubPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getTranslations(locale)
  const ui = getServiceUi(locale)
  const cfg = getLocaleConfig(locale)
  const { pathPrefix } = cfg
  const canonical = localePath(locale, '/services/')
  const url = `https://envis.app${canonical}`
  const ordered = SERVICE_CATEGORIES.flatMap((category) => getServicesByCategory(locale, category))

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': url,
        url,
        name: ui.hubTitle,
        description: ui.hubMetaDescription,
        inLanguage: cfg.htmlLang,
        isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: ordered.length,
          itemListElement: ordered.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.name,
            url: `https://envis.app${localePath(locale, `/services/${service.slug}/`)}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.ui.home, item: `https://envis.app${pathPrefix}/` },
          { '@type': 'ListItem', position: 2, name: ui.hubMetaTitle, item: url },
        ],
      },
    ],
  }

  return (
    <ServiceChrome locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        prose={false}
        eyebrow={<><Boxes className="h-4 w-4" />{ui.navServices}</>}
        title={ui.hubTitle}
        lede={ui.hubLede}
      >
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm leading-6 text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
          <p>{ui.hubRunnableDescription}</p>
          <p className="mt-2">{ui.hubToolchainDescription}</p>
        </div>

        {SERVICE_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category]
          const categoryServices = getServicesByCategory(locale, category)
          const headingId = `services-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`
          return (
            <section key={category} aria-labelledby={headingId}>
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h2 id={headingId} className="text-lg font-semibold text-gray-950 dark:text-white">{ui.hubCategories[category]}</h2>
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{categoryServices.length}</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {categoryServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`${pathPrefix}/services/${service.slug}/`}
                    className="group rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#0b0b0b] dark:hover:border-blue-500/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{service.name}</h3>
                        <span className="mt-1 inline-flex rounded-full border border-gray-200 px-2 py-0.5 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
                          {ui.serviceKindLabels[service.kind]}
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

        <section>
          <h2 className="text-lg font-semibold text-gray-950 dark:text-white">{ui.hubResources}</h2>
          <ul className="mt-3 text-sm leading-7">
            <li><Link href="/versions/" className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">{ui.allVersionDownloads}</Link></li>
            <li><Link href={`${pathPrefix}/docs/`} className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">{ui.docs}</Link></li>
            <li><Link href="/guides/" className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400">{ui.guides}</Link></li>
          </ul>
        </section>
      </ResourceArticle>
    </ServiceChrome>
  )
}
