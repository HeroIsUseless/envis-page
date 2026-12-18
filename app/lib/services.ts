import languagesFile from './service-content-languages.json'
import platformFile from './service-content-platform.json'

export type ServiceCategory = 'Languages' | 'Databases' | 'Servers' | 'Custom & tools'
export type ServiceKind = 'Runnable' | 'Toolchain'

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceLink {
  label: string
  href: string
}

export interface ServiceContent {
  slug: string
  name: string
  category: ServiceCategory
  kind: ServiceKind
  metaTitle: string
  description: string
  h1: string
  lede: string
  overview: string[]
  manages: string[]
  configuration: string[]
  steps: string[]
  notes: string[]
  faq: ServiceFaq[]
}

export interface Service extends ServiceContent {
  versionSlug?: string
  links: ServiceLink[]
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Languages',
  'Databases',
  'Servers',
  'Custom & tools',
]

const rawServices: ServiceContent[] = [
  ...(languagesFile as { services: ServiceContent[] }).services,
  ...(platformFile as { services: ServiceContent[] }).services,
]

const VERSION_SLUGS: Record<string, string> = {
  nodejs: 'nodejs-14-apple-silicon',
  python: 'python-2-7-18',
  java: 'java-8',
  mysql: 'mysql-5-7-44',
  mariadb: 'mariadb-10-6-25',
  postgresql: 'postgresql-15-12',
  redis: 'redis-6-2-20',
}

const VERSION_LINK_LABELS: Record<string, string> = {
  nodejs: 'Node.js 14 on Apple Silicon downloads',
  python: 'Python 2.7.18 downloads',
  java: 'JDK 8 downloads',
  mysql: 'MySQL 5.7.44 downloads',
  mariadb: 'MariaDB 10.6.25 downloads',
  postgresql: 'PostgreSQL 15.12 downloads',
  redis: 'Redis 6.2.20 downloads',
}

const EXTRA_LINKS: Record<string, ServiceLink[]> = {
  nodejs: [
    { label: 'Node.js versions, npm, and Corepack guide', href: '/en/blog/nodejs-versions/' },
    { label: 'Corepack guide', href: '/guides/corepack/' },
    { label: 'npm registry guide', href: '/guides/npm-registry/' },
  ],
}

function linksFor(service: ServiceContent): ServiceLink[] {
  const links: ServiceLink[] = []
  const versionSlug = VERSION_SLUGS[service.slug]
  if (versionSlug) {
    links.push({
      label: VERSION_LINK_LABELS[service.slug] ?? 'Older version downloads',
      href: `/versions/${versionSlug}/`,
    })
  }
  if (EXTRA_LINKS[service.slug]) {
    links.push(...EXTRA_LINKS[service.slug])
  }
  links.push({ label: 'Envis documentation', href: '/en/docs/' })
  if (!versionSlug) {
    links.push({ label: 'Version downloads', href: '/versions/' })
  }
  return links
}

function plainText(value: string): string {
  return value.replace(/`/g, '')
}

export const SERVICES: Service[] = rawServices.map((service) => ({
  ...service,
  name: plainText(service.name),
  metaTitle: plainText(service.metaTitle),
  description: plainText(service.description),
  h1: plainText(service.h1),
  lede: plainText(service.lede),
  versionSlug: VERSION_SLUGS[service.slug],
  links: linksFor(service),
}))

// A guard so an incomplete content file fails the build instead of silently
// shipping a partial services section. The Envis app currently exposes 19
// user-facing ServiceType values.
if (SERVICES.length !== 19 || new Set(SERVICES.map((service) => service.slug)).size !== 19) {
  throw new Error(`Expected 19 services, found ${SERVICES.length} with ${new Set(SERVICES.map((service) => service.slug)).size} unique slugs`)
}

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug)
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return SERVICES.filter((service) => service.category === category)
}

export function getRelatedServices(service: Service, limit = 3): Service[] {
  return SERVICES.filter(
    (candidate) => candidate.category === service.category && candidate.slug !== service.slug
  ).slice(0, limit)
}
