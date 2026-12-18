import type { Metadata } from 'next'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { BookOpen } from 'lucide-react'
import { ResourceArticle } from '../../../components/ResourceArticle'
import { resourceMetadata } from '../../../lib/resource-metadata'
import { GUIDES, getGuide } from '../../../lib/guides'

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  return resourceMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/guides/${guide.slug}/`,
    type: 'article',
  })
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()
  const markdown = await fs.readFile(path.join(process.cwd(), 'docs', 'guides', `${guide.slug}.md`), 'utf8')
  const url = `https://envis.app/guides/${guide.slug}/`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': url,
        headline: guide.title,
        description: guide.description,
        datePublished: guide.date,
        dateModified: guide.date,
        inLanguage: 'en',
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'Envis Team', url: 'https://envis.app/' },
        publisher: { '@type': 'Organization', name: 'Envis', url: 'https://envis.app/' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://envis.app/en/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://envis.app/guides/' },
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        eyebrow={<><BookOpen className="h-4 w-4" />Guide · {guide.date} · {guide.readMinutes} min read</>}
        title={guide.title}
        lede={guide.lede}
        backHref="/guides/"
        backLabel="All guides"
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </ResourceArticle>
    </>
  )
}
