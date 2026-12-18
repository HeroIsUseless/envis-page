import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Code2, Database, Info, Server, Wrench } from 'lucide-react'
import { ResourceArticle } from '../../../components/ResourceArticle'
import { ServiceChrome } from '../../../components/ServiceChrome'
import {
  alternatingLanguages,
  fallbackLocales,
  getLocaleConfig,
  getTranslations,
  indexedLocales,
  isLocale,
  localePath,
} from '../../../lib/i18n'
import { getServiceUi } from '../../../lib/service-ui'
import {
  getRelatedServices,
  getService,
  getServices,
  type ServiceCategory,
  type ServiceFaq,
} from '../../../lib/services'

export const dynamicParams = false

type Props = { params: Promise<{ locale: string; slug: string }> }

const categoryIcons: Record<ServiceCategory, typeof Code2> = {
  Languages: Code2,
  Databases: Database,
  Servers: Server,
  'Custom & tools': Wrench,
}

const UPDATED = '2026-12-18'
const UPDATED_ISO = `${UPDATED}T00:00:00.000Z`

export function generateStaticParams() {
  return getServices('en').map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const service = getService(locale, slug)
  if (!service) return {}

  const cfg = getLocaleConfig(locale)
  const canonical = localePath(locale, `/services/${service.slug}/`)
  const url = `https://envis.app${canonical}`

  return {
    title: service.metaTitle,
    description: service.description,
    alternates: {
      canonical,
      languages: alternatingLanguages(`/services/${service.slug}/`),
    },
    openGraph: {
      type: 'article',
      locale: cfg.ogLocale,
      alternateLocale: indexedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url,
      siteName: 'Envis',
      title: service.metaTitle,
      description: service.description,
      publishedTime: UPDATED_ISO,
      modifiedTime: UPDATED_ISO,
      images: ['https://envis.app/opengraph-image/'],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.description,
      images: ['https://envis.app/opengraph-image/'],
    },
    robots: { index: !fallbackLocales.includes(locale), follow: true },
  }
}

function RichText({ text }: { text: string }) {
  const parts = text.split('`')
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code key={index} className="rounded-md border border-gray-200 bg-gray-100 px-1.5 py-0.5 font-mono text-[0.88em] text-gray-800 dark:border-white/10 dark:bg-white/10 dark:text-gray-200">{part}</code>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  )
}

function FaqItem({ item }: { item: ServiceFaq }) {
  return (
    <details className="rounded-lg border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-gray-950 dark:text-white">
        <RichText text={item.question} />
        <Info className="h-4 w-4 shrink-0 text-gray-400" />
      </summary>
      <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
        <RichText text={item.answer} />
      </p>
    </details>
  )
}

export default async function LocaleServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const service = getService(locale, slug)
  if (!service) notFound()

  const t = getTranslations(locale)
  const ui = getServiceUi(locale)
  const cfg = getLocaleConfig(locale)
  const { pathPrefix } = cfg
  const Icon = categoryIcons[service.category]
  const related = getRelatedServices(locale, service)
  const canonical = localePath(locale, `/services/${service.slug}/`)
  const url = `https://envis.app${canonical}`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': url,
        url,
        headline: service.h1,
        description: service.description,
        datePublished: UPDATED,
        dateModified: UPDATED,
        inLanguage: cfg.htmlLang,
        mainEntityOfPage: url,
        isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
        author: { '@type': 'Organization', name: 'Envis Team', url: 'https://envis.app' },
        publisher: {
          '@type': 'Organization',
          name: 'Envis',
          logo: { '@type': 'ImageObject', url: 'https://envis.app/app-icon.png' },
        },
        image: 'https://envis.app/opengraph-image/',
        about: { '@type': 'Thing', name: service.name },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.ui.home, item: `https://envis.app${pathPrefix}/` },
          { '@type': 'ListItem', position: 2, name: ui.hubMetaTitle, item: `https://envis.app${pathPrefix}/services/` },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: service.faq.map((item) => ({
          '@type': 'Question',
          name: item.question.replace(/`/g, ''),
          acceptedAnswer: { '@type': 'Answer', text: item.answer.replace(/`/g, '') },
        })),
      },
    ],
  }

  return (
    <ServiceChrome locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        eyebrow={<><Icon className="h-4 w-4" />{ui.hubCategories[service.category]} · {ui.serviceKindLabels[service.kind]}</>}
        title={service.h1}
        lede={service.lede}
        backHref={`${pathPrefix}/services/`}
        backLabel={ui.allServices}
      >
        <dl className="grid gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm sm:grid-cols-4 dark:border-white/10 dark:bg-white/5">
          <div><dt className="font-semibold text-gray-950 dark:text-white">{ui.service}</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{service.name}</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">{ui.category}</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{ui.hubCategories[service.category]}</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">{ui.type}</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{ui.serviceKindLabels[service.kind]}</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">{ui.updated}</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{UPDATED}</dd></div>
        </dl>

        {service.overview.map((paragraph) => (
          <p key={paragraph}><RichText text={paragraph} /></p>
        ))}

        <section>
          <h2>{ui.whatEnvisManages}</h2>
          <ul>
            {service.manages.map((item) => <li key={item}><RichText text={item} /></li>)}
          </ul>
        </section>

        <section>
          <h2>{ui.configuration}</h2>
          <ul>
            {service.configuration.map((item) => <li key={item}><RichText text={item} /></li>)}
          </ul>
        </section>

        <section>
          <h2>{ui.gettingStarted}</h2>
          <ol>
            {service.steps.map((item) => <li key={item}><RichText text={item} /></li>)}
          </ol>
        </section>

        <section>
          <h2>{ui.notes}</h2>
          <ul>
            {service.notes.map((item) => <li key={item}><RichText text={item} /></li>)}
          </ul>
        </section>

        <section id="faq">
          <h2>{ui.faq}</h2>
          <div className="space-y-3">
            {service.faq.map((item) => <FaqItem key={item.question} item={item} />)}
          </div>
        </section>

        <section>
          <h2>{ui.furtherReading}</h2>
          <ul>
            {service.links.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section>
            <h2>{ui.relatedServices}</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`${pathPrefix}/services/${item.slug}/`}>{item.name}</Link> — {item.description}
                </li>
              ))}
            </ul>
          </section>
        )}
      </ResourceArticle>
    </ServiceChrome>
  )
}
