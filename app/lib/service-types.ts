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

/** UI copy for the localized /services/ hub and detail pages. */
export interface ServiceUi {
  navServices: string
  hubMetaTitle: string
  hubMetaDescription: string
  hubTitle: string
  hubLede: string
  hubRunnableTitle: string
  hubRunnableDescription: string
  hubToolchainTitle: string
  hubToolchainDescription: string
  hubCategories: Record<ServiceCategory, string>
  hubResources: string
  serviceKindLabels: Record<ServiceKind, string>
  service: string
  category: string
  type: string
  updated: string
  whatEnvisManages: string
  configuration: string
  gettingStarted: string
  notes: string
  faq: string
  furtherReading: string
  relatedServices: string
  allServices: string
  versionDownloads: string
  allVersionDownloads: string
  docs: string
  guides: string
  corepackGuide: string
  npmGuide: string
}
