import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomePage } from '../components/HomePage'
import { generateStructuredData } from '../lib/structured-data'
import {
  alternatingLanguages,
  getLocaleConfig,
  getTranslations,
  isLocale,
  localePath,
  supportedLocales,
} from '../lib/i18n'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const t = getTranslations(locale)
  const cfg = getLocaleConfig(locale)

  return {
    title: { absolute: t.seo.title },
    description: t.seo.description,
    keywords: t.seo.keywords,
    alternates: {
      canonical: localePath(locale, '/'),
      languages: alternatingLanguages('/'),
    },
    openGraph: {
      type: 'website',
      locale: cfg.ogLocale,
      alternateLocale: supportedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url: `https://envis.app${localePath(locale, '/')}`,
      siteName: 'Envis',
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      images: [
        {
          url: 'https://envis.app/opengraph-image',
          width: 1200,
          height: 630,
          alt: t.seo.ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      images: ['https://envis.app/opengraph-image'],
    },
  }
}

export default async function LocaleHomePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getTranslations(locale)
  const structuredData = generateStructuredData({ locale })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomePage locale={locale} t={t} />
    </>
  )
}
