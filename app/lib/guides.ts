export interface GuideMeta {
  slug: string
  title: string
  metaTitle: string
  description: string
  lede: string
  date: string
  readMinutes: number
}

export const GUIDES: GuideMeta[] = [
  {
    slug: 'corepack',
    title: 'Corepack: manage pnpm and Yarn with Node.js',
    metaTitle: 'Corepack: pnpm and Yarn versions | Envis',
    description: 'Learn what Corepack is, how to enable it, and how to pin pnpm or Yarn with the packageManager field. Includes Node.js 25+ notes.',
    lede: 'Corepack can select the package manager version declared by a project. Learn how to enable it, pin pnpm or Yarn, and handle Node.js 25 and later, where Corepack is no longer bundled.',
    date: '2026-12-18',
    readMinutes: 4,
  },
  {
    slug: 'npm-registry',
    title: 'npm registry and global prefix: where npm packages go',
    metaTitle: 'npm registry and prefix guide | Envis',
    description: 'Understand the npm registry, .npmrc, NPM_CONFIG_REGISTRY, the global prefix, NPM_CONFIG_PREFIX, and where global npm packages live.',
    lede: 'A practical map of npm package sources, registry configuration, and global install locations across macOS, Windows, and Linux.',
    date: '2026-12-18',
    readMinutes: 5,
  },
]

export function getGuide(slug: string): GuideMeta | undefined {
  return GUIDES.find((guide) => guide.slug === slug)
}
