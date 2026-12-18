import type { Metadata } from 'next'
import type { LucideIcon } from 'lucide-react'
import { BookOpen, Layers3, Rocket, Terminal, TerminalSquare } from 'lucide-react'
import type { Locale } from './i18n'
import {
  alternatingLanguages,
  getContentLocale,
  getLocaleConfig,
  getTranslations,
  indexedLocales,
  localePath,
} from './i18n'
import type { PostKind, PostLocalized, PostSlug } from './post-types'
import { posts as postsZh } from '../locales/posts/zh'
import { posts as postsEn } from '../locales/posts/en'
import { posts as postsJa } from '../locales/posts/ja'
import { posts as postsKo } from '../locales/posts/ko'
import { posts as postsRu } from '../locales/posts/ru'
import { posts as postsFr } from '../locales/posts/fr'
import { posts as postsPt } from '../locales/posts/pt'
import { posts as postsTh } from '../locales/posts/th'
import { posts as postsZhHant } from '../locales/posts/zh-Hant'

export type PostMeta = {
  slug: PostSlug
  kind: PostKind
  date: string
  readMinutes: number
  icon: LucideIcon
  /** Directory under docs/ for posts whose body is a Markdown file. */
  contentDir?: string
}

export const POST_META: Record<PostSlug, PostMeta> = {
  'nodejs-versions': { slug: 'nodejs-versions', kind: 'article', date: '2026-09-04', readMinutes: 12, icon: TerminalSquare },
  'quick-start': { slug: 'quick-start', kind: 'tutorial', date: '2026-09-03', readMinutes: 3, icon: Rocket, contentDir: 'quick-start' },
  'envis-intro': { slug: 'envis-intro', kind: 'tutorial', date: '2026-09-02', readMinutes: 6, icon: BookOpen, contentDir: '01_main' },
  'cli-commands': { slug: 'cli-commands', kind: 'tutorial', date: '2026-09-01', readMinutes: 8, icon: Terminal, contentDir: '02_cli' },
  modules: { slug: 'modules', kind: 'tutorial', date: '2026-12-17', readMinutes: 10, icon: Layers3, contentDir: '03_modules' },
}

export const BLOG_POSTS: PostMeta[] = Object.values(POST_META)

const postTranslations: Partial<Record<Locale, Record<PostSlug, PostLocalized>>> = {
  zh: postsZh,
  en: postsEn,
  ja: postsJa,
  ko: postsKo,
  ru: postsRu,
  fr: postsFr,
  pt: postsPt,
  th: postsTh,
  'zh-Hant': postsZhHant,
}

export function getPostMeta(slug: PostSlug): PostMeta {
  return POST_META[slug]
}

export function getPost(slug: PostSlug, locale: Locale) {
  const meta = POST_META[slug]
  const contentLocale = getContentLocale(locale)
  const localized = postTranslations[contentLocale] ?? postTranslations.en
  return { ...meta, ...localized![slug] }
}

export function getPosts(locale: Locale) {
  return [...BLOG_POSTS]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((meta) => getPost(meta.slug, locale))
}

export function formatReadTime(minutes: number, locale: Locale) {
  return getTranslations(locale).ui.readTime.replace('{n}', String(minutes))
}

export function getPostUrl(slug: PostSlug, locale: Locale, absolute = false) {
  const path = `/blog/${slug}/`
  return absolute ? `https://envis.app${localePath(locale, path)}` : localePath(locale, path)
}

export function buildPostMetadata(slug: PostSlug, locale: Locale): Metadata {
  const post = getPost(slug, locale)
  const cfg = getLocaleConfig(locale)
  const iso = `${post.date}T00:00:00.000Z`
  const url = getPostUrl(slug, locale)
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: 'Envis Team' }],
    alternates: {
      canonical: url,
      languages: alternatingLanguages(`/blog/${slug}/`),
    },
    openGraph: {
      type: 'article',
      locale: cfg.ogLocale,
      alternateLocale: indexedLocales.filter((l) => l !== locale).map((l) => getLocaleConfig(l).ogLocale),
      url: `https://envis.app${url}`,
      siteName: 'Envis',
      title: post.title,
      description: post.description,
      publishedTime: iso,
      modifiedTime: iso,
      authors: ['Envis Team'],
      tags: post.keywords,
      images: ['https://envis.app/opengraph-image/'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['https://envis.app/opengraph-image/'],
    },
  }
}

export function buildPostStructuredData(slug: PostSlug, locale: Locale) {
  const post = getPost(slug, locale)
  const cfg = getLocaleConfig(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: cfg.htmlLang,
    mainEntityOfPage: getPostUrl(slug, locale, true),
    author: { '@type': 'Organization', name: 'Envis Team', url: 'https://envis.app' },
    publisher: {
      '@type': 'Organization',
      name: 'Envis',
      logo: { '@type': 'ImageObject', url: 'https://envis.app/app-icon.png' },
    },
    image: 'https://envis.app/opengraph-image/',
  }
}

export function buildPostBreadcrumbData(slug: PostSlug, locale: Locale) {
  const post = getPost(slug, locale)
  const t = getTranslations(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.ui.home,
        item: `https://envis.app${localePath(locale, '/')}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.nav.blog,
        item: `https://envis.app${localePath(locale, '/blog/')}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: getPostUrl(slug, locale, true),
      },
    ],
  }
}
