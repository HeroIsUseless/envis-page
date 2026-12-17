import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DocsIndex } from '../../components/DocsIndex'
import {
  alternatingLanguages,
  getLocaleConfig,
  getTranslations,
  isLocale,
  localePath,
  supportedLocales,
} from '../../lib/i18n'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const t = getTranslations(locale)
  const cfg = getLocaleConfig(locale)

  return {
    title: { absolute: t.ui.docsTitle },
    description: t.ui.docsDescription,
    alternates: {
      canonical: localePath(locale, '/docs/'),
      languages: alternatingLanguages('/docs/'),
    },
    openGraph: {
      type: 'website',
      locale: cfg.ogLocale,
      alternateLocale: supportedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url: `https://envis.app${localePath(locale, '/docs/')}`,
      siteName: 'Envis',
      title: t.ui.docsTitle,
      description: t.ui.docsDescription,
      images: ['https://envis.app/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.ui.docsTitle,
      description: t.ui.docsDescription,
      images: ['https://envis.app/opengraph-image'],
    },
  }
}

export default async function LocaleDocsPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return <DocsIndex locale={locale} />
}
