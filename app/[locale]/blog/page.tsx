import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogIndex } from '../../components/BlogIndex'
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
    title: { absolute: t.ui.blogTitle },
    description: t.ui.blogDescription,
    alternates: {
      canonical: localePath(locale, '/blog/'),
      languages: alternatingLanguages('/blog/'),
    },
    openGraph: {
      type: 'website',
      locale: cfg.ogLocale,
      alternateLocale: supportedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url: `https://envis.app${localePath(locale, '/blog/')}`,
      siteName: 'Envis',
      title: t.ui.blogTitle,
      description: t.ui.blogDescription,
      images: ['https://envis.app/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.ui.blogTitle,
      description: t.ui.blogDescription,
      images: ['https://envis.app/opengraph-image'],
    },
  }
}

export default async function LocaleBlogPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return <BlogIndex locale={locale} />
}
