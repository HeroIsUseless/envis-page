import type { Metadata } from 'next'

export function resourceMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}): Metadata {
  const url = `https://envis.app${path}`
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: { en: path, 'x-default': path },
    },
    openGraph: {
      type,
      locale: 'en_US',
      url,
      siteName: 'Envis',
      title,
      description,
      images: [
        {
          url: 'https://envis.app/opengraph-image/',
          width: 1200,
          height: 630,
          alt: 'Envis - Development Environment Manager',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://envis.app/opengraph-image/'],
    },
  }
}
