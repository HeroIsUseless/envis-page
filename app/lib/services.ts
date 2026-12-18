import type { Locale } from './i18n'
import { getContentLocale, localePath } from './i18n'
import { getPost } from './blog-posts'
import { getServiceUi } from './service-ui'
import type {
  Service,
  ServiceCategory,
  ServiceContent,
  ServiceLink,
} from './service-types'
import languagesEn from './service-content-languages.json'
import platformEn from './service-content-platform.json'
import languagesZh from './service-content-languages-zh.json'
import platformZh from './service-content-platform-zh.json'
import languagesZhHant from './service-content-languages-zh-Hant.json'
import platformZhHant from './service-content-platform-zh-Hant.json'
import languagesJa from './service-content-languages-ja.json'
import platformJa from './service-content-platform-ja.json'
import languagesKo from './service-content-languages-ko.json'
import platformKo from './service-content-platform-ko.json'
import languagesRu from './service-content-languages-ru.json'
import platformRu from './service-content-platform-ru.json'
import languagesFr from './service-content-languages-fr.json'
import platformFr from './service-content-platform-fr.json'
import languagesPt from './service-content-languages-pt.json'
import platformPt from './service-content-platform-pt.json'
import languagesTh from './service-content-languages-th.json'
import platformTh from './service-content-platform-th.json'

export type { Service, ServiceCategory, ServiceContent, ServiceFaq, ServiceKind, ServiceLink, ServiceUi } from './service-types'

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Languages',
  'Databases',
  'Servers',
  'Custom & tools',
]

type RawContent = { languages: ServiceContent[]; platform: ServiceContent[] }

function raw(languages: unknown, platform: unknown): RawContent {
  return {
    languages: (languages as { services: ServiceContent[] }).services,
    platform: (platform as { services: ServiceContent[] }).services,
  }
}

const contentByLocale: Partial<Record<Locale, RawContent>> = {
  en: raw(languagesEn, platformEn),
  zh: raw(languagesZh, platformZh),
  'zh-Hant': raw(languagesZhHant, platformZhHant),
  ja: raw(languagesJa, platformJa),
  ko: raw(languagesKo, platformKo),
  ru: raw(languagesRu, platformRu),
  fr: raw(languagesFr, platformFr),
  pt: raw(languagesPt, platformPt),
  th: raw(languagesTh, platformTh),
}

const VERSION_SLUGS: Record<string, string> = {
  nodejs: 'nodejs-14-apple-silicon',
  python: 'python-2-7-18',
  java: 'java-8',
  mysql: 'mysql-5-7-44',
  mariadb: 'mariadb-10-6-25',
  postgresql: 'postgresql-15-12',
  redis: 'redis-6-2-20',
}

function plainText(value: string): string {
  return value.replace(/`/g, '')
}

function linksFor(locale: Locale, service: ServiceContent): ServiceLink[] {
  const ui = getServiceUi(locale)
  const links: ServiceLink[] = []
  const versionSlug = VERSION_SLUGS[service.slug]

  if (versionSlug) {
    links.push({ label: ui.versionDownloads, href: `/versions/${versionSlug}/` })
  }

  if (service.slug === 'nodejs') {
    const post = getPost('nodejs-versions', locale)
    links.push({
      label: post.title,
      href: localePath(locale, '/blog/nodejs-versions/'),
    })
    links.push({ label: ui.corepackGuide, href: '/guides/corepack/' })
    links.push({ label: ui.npmGuide, href: '/guides/npm-registry/' })
  }

  links.push({ label: ui.docs, href: localePath(locale, '/docs/') })
  if (!versionSlug) {
    links.push({ label: ui.allVersionDownloads, href: '/versions/' })
  }

  return links
}

function toService(locale: Locale, content: ServiceContent): Service {
  return {
    ...content,
    name: plainText(content.name),
    metaTitle: plainText(content.metaTitle),
    description: plainText(content.description),
    h1: plainText(content.h1),
    lede: plainText(content.lede),
    versionSlug: VERSION_SLUGS[content.slug],
    links: linksFor(locale, content),
  }
}

function rawContent(locale: Locale): RawContent {
  const content = contentByLocale[getContentLocale(locale)] ?? contentByLocale.en
  return content!
}

export function getServices(locale: Locale): Service[] {
  const content = rawContent(locale)
  return [...content.languages, ...content.platform].map((service) => toService(locale, service))
}

export function getService(locale: Locale, slug: string): Service | undefined {
  return getServices(locale).find((service) => service.slug === slug)
}

export function getServicesByCategory(locale: Locale, category: ServiceCategory): Service[] {
  return getServices(locale).filter((service) => service.category === category)
}

export function getRelatedServices(locale: Locale, service: Service, limit = 3): Service[] {
  return getServices(locale)
    .filter((candidate) => candidate.category === service.category && candidate.slug !== service.slug)
    .slice(0, limit)
}

// Fail the build if a locale's content file is incomplete. The Envis app
// currently exposes 19 user-facing ServiceType values.
for (const [locale, content] of Object.entries(contentByLocale)) {
  const all = [...content!.languages, ...content!.platform]
  if (all.length !== 19 || new Set(all.map((service) => service.slug)).size !== 19) {
    throw new Error(`Expected 19 services for ${locale}, found ${all.length} with ${new Set(all.map((service) => service.slug)).size} unique slugs`)
  }
}
