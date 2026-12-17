export type PostKind = 'tutorial' | 'article'

export type PostSlug = 'nodejs-versions' | 'quick-start' | 'envis-intro' | 'cli-commands' | 'modules'

export interface PostLocalized {
  title: string
  description: string
  lede: string
  keywords: string[]
}
