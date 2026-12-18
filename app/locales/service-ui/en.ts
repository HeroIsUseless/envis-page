import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: 'Services',
  hubMetaTitle: 'Services',
  hubMetaDescription:
    'Runtimes, databases, servers, and local tooling Envis can install, configure, and isolate across macOS, Windows, and Linux.',
  hubTitle: 'Services Envis can manage',
  hubLede:
    'Envis installs, configures, and isolates the runtimes, databases, servers, and local tooling your projects need. Pick a service to see what its panel manages and how it fits into an environment.',
  hubRunnableTitle: 'Runnable services',
  hubRunnableDescription:
    'Runnable services can be started, stopped, and restarted from Envis. They keep their own data directory, port, and configuration inside the environment.',
  hubToolchainTitle: 'Toolchain services',
  hubToolchainDescription:
    'Toolchain services are installed and configured by Envis but do not run as a daemon. Activating the environment puts their binaries on the terminal PATH and exports the relevant environment variables.',
  hubCategories: {
    Languages: 'Languages',
    Databases: 'Databases',
    Servers: 'Servers',
    'Custom & tools': 'Custom & tools',
  },
  hubResources: 'More resources',
  serviceKindLabels: {
    Runnable: 'Runnable',
    Toolchain: 'Toolchain',
  },
  service: 'Service',
  category: 'Category',
  type: 'Type',
  updated: 'Updated',
  whatEnvisManages: 'What Envis manages',
  configuration: 'Configuration',
  gettingStarted: 'Getting started',
  notes: 'Notes',
  faq: 'Frequently asked questions',
  furtherReading: 'Further reading',
  relatedServices: 'Related services',
  allServices: 'All services',
  versionDownloads: 'Older version downloads',
  allVersionDownloads: 'All version downloads',
  docs: 'Envis documentation',
  guides: 'Envis guides',
  corepackGuide: 'Corepack guide',
  npmGuide: 'npm registry guide',
}
