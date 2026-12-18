import type { Metadata } from 'next'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { NodejsArticle } from '../../../components/NodejsArticle'
import { TutorialArticle } from '../../../components/TutorialArticle'
import {
  BLOG_POSTS,
  POST_META,
  buildPostBreadcrumbData,
  buildPostMetadata,
  buildPostStructuredData,
  type PostMeta,
} from '../../../lib/blog-posts'
import { getContentLocale, isLocale, type Locale } from '../../../lib/i18n'
import type { PostSlug } from '../../../lib/post-types'

export const dynamicParams = false

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }))
}

function isPostSlug(value: string): value is PostSlug {
  return value in POST_META
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale) || !isPostSlug(slug)) return {}
  return buildPostMetadata(slug, locale)
}

async function loadMarkdown(dir: string, locale: Locale) {
  const contentLocale = getContentLocale(locale)
  try {
    return await fs.readFile(path.join(process.cwd(), 'docs', dir, `${contentLocale}.md`), 'utf8')
  } catch {
    try {
      return await fs.readFile(path.join(process.cwd(), 'docs', dir, 'en.md'), 'utf8')
    } catch {
      return 'Content is currently unavailable.'
    }
  }
}

export default async function LocalePostPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale) || !isPostSlug(slug)) notFound()

  const meta: PostMeta = POST_META[slug]
  const structuredData = buildPostStructuredData(slug, locale)

  if (slug === 'nodejs-versions') {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPostBreadcrumbData(slug, locale)) }} />
        <NodejsArticle locale={locale} />
      </>
    )
  }

  const markdown = await loadMarkdown(meta.contentDir ?? slug, locale)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPostBreadcrumbData(slug, locale)) }} />
      <TutorialArticle
        locale={locale}
        slug={slug}
        markdown={markdown}
        imageBase={meta.contentDir === '01_main' ? '/docs/01_main' : undefined}
      />
    </>
  )
}
