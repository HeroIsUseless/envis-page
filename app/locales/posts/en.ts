import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Node.js Versions, npm, and Corepack: A Guide',
    description: 'From choosing LTS or Current to major releases, npm registries, the global prefix, and Corepack: a practical map of Node.js environment management.',
    lede: 'Understand the release cadence, key runtime capabilities, and where npm packages actually go.',
    keywords: ['Node.js versions', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Envis Quick Start',
    description: 'A getting-started guide to installing Envis, creating your first environment, and adding services.',
    lede: 'Get started with Envis in three steps: install, create an environment, and add services.',
    keywords: ['Envis quick start', 'Envis tutorial', 'environment management', 'new environment'],
  },
  'envis-intro': {
    title: 'Using Envis',
    description: 'What Envis is, the problems it solves, and how environments, services, and activation work.',
    lede: 'Install, compose, and switch development tools through a reproducible environment: the core concepts and typical workflow of Envis.',
    keywords: ['Envis guide', 'Envis tutorial', 'dev environment management', 'environment isolation', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Envis CLI Commands',
    description: 'Complete terminal usage for envis use, list, refresh, and related commands, with aliases and examples.',
    lede: 'Beyond the GUI, switch and inspect Envis environments with a handful of terminal commands.',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', 'terminal commands'],
  },
  modules: {
    title: 'How Envis Works',
    description: 'From environment isolation and service lifecycles to the CLI and IPC: a tour of how Envis is put together.',
    lede: 'Learn how Envis models environments, services, and service data; how shell activation works; and how the Rust core, GUI, and CLI fit together.',
    keywords: ['Envis architecture', 'environment isolation', 'Tauri', 'Rust', 'CLI', 'modules'],
  },
}
