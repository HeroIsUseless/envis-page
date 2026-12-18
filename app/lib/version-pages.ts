export interface VersionDownload {
  platform: string
  arch: string
  filename: string
  url: string
}

export interface VersionSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface VersionFaq {
  question: string
  answer: string
}

export interface VersionPage {
  slug: string
  service: string
  version: string
  h1: string
  metaTitle: string
  description: string
  lede: string
  status: string
  statusDetail: string
  sourceLabel: string
  sourceUrl: string
  releaseUrl?: string
  checksumsUrl?: string
  sections: VersionSection[]
  downloads: VersionDownload[]
  notes: string[]
  faq: VersionFaq[]
  related: string[]
  links?: { label: string; href: string }[]
  dateModified: string
}

function archiveDownload(repo: string, tag: string, filename: string, platform: string, arch: string): VersionDownload {
  return {
    platform,
    arch,
    filename,
    url: `https://github.com/xopenbeta/${repo}/releases/download/${tag}/${filename}`,
  }
}

const VERSION_PAGE_DATE = '2026-12-18'

export const VERSION_PAGES: VersionPage[] = [
  {
    slug: 'python-2-7-18',
    service: 'Python',
    version: '2.7.18',
    h1: 'Python 2.7.18 downloads for macOS, Windows, and Linux',
    metaTitle: 'Python 2.7.18 downloads for macOS, Windows and Linux | Envis',
    description: 'Download Python 2.7.18 archive packages for macOS, Windows, and Linux, or install the final Python 2.7 runtime in an isolated Envis environment.',
    lede: 'Python 2.7 reached end of life in 2020. These Envis archive packages keep the final 2.7 release available for legacy tooling, migrations, and reproducible old projects.',
    status: 'End of life',
    statusDetail: 'Python 2.7 reached end of life in January 2020. Python 2.7.18, released in April 2020, was the final 2.7 release.',
    sourceLabel: 'Envis Python archive',
    sourceUrl: 'https://github.com/xopenbeta/python-archive/releases/tag/v202604151330',
    releaseUrl: 'https://github.com/xopenbeta/python-archive/releases/tag/v202604151330',
    checksumsUrl: 'https://github.com/xopenbeta/python-archive/releases/download/v202604151330/SHA256SUMS.txt',
    sections: [
      {
        heading: 'Why keep Python 2.7 available',
        paragraphs: [
          'Some older scripts, build tools, and internal applications still declare Python 2.7. Installing the final 2.7 release in its own environment lets those projects keep working without changing the Python used by newer code.',
          'Envis packages Python 2.7.18 for macOS, Windows, and Linux so you do not have to hunt for a compatible upstream build. The environment stays isolated, and you can remove it when the migration is finished.',
        ],
      },
      {
        heading: 'Use it safely',
        paragraphs: [
          'Python 2.7 no longer receives security fixes. Keep Python 2.7 out of production paths that handle untrusted input, and plan a migration to Python 3. The Python 2.7 porting guide is a useful starting point for compatibility work.',
        ],
        bullets: [
          'Pin packages deliberately: modern releases often no longer support 2.7.',
          'Keep the interpreter inside a project environment rather than on your global PATH.',
          'Treat the archive as a legacy maintenance tool, not a long-term runtime.',
        ],
      },
    ],
    downloads: [
      archiveDownload('python-archive', 'v202604151330', 'python-2.7.18-macos-arm64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('python-archive', 'v202604151330', 'python-2.7.18-macos-x86_64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('python-archive', 'v202604151330', 'python-2.7.18-windows-x86_64.zip', 'Windows', 'x86_64'),
      archiveDownload('python-archive', 'v202604151330', 'python-2.7.18-linux-x86_64.tar.gz', 'Linux', 'x86_64'),
      archiveDownload('python-archive', 'v202604151330', 'python-2.7.18-linux-aarch64.tar.gz', 'Linux', 'arm64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not installers published by the Python Software Foundation.',
      'Python 2.7 reached end of life in January 2020 and receives no security updates.',
      'Verify the download against SHA256SUMS.txt before unpacking.',
    ],
    faq: [
      { question: 'Does Python 2.7.18 work on Apple Silicon?', answer: 'Yes. The Envis Python archive includes a macOS arm64 package for Python 2.7.18.' },
      { question: 'Is Python 2.7 still maintained?', answer: 'No. Python 2.7 reached end of life in 2020. Use it only for legacy projects that still depend on it.' },
    ],
    related: ['java-8', 'mysql-5-7-44'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'java-8',
    service: 'Java',
    version: '8 (JDK 8)',
    h1: 'JDK 8 downloads for macOS, Windows, and Linux',
    metaTitle: 'JDK 8 downloads for macOS, Windows and Linux | Envis',
    description: 'Download JDK 8 archive packages for macOS, Windows, and Linux, or keep Java 8 isolated in an Envis environment while other projects use newer JDKs.',
    lede: 'Java 8 is still common in legacy applications and build systems. Envis keeps a JDK 8 package available without changing the default JDK on your machine.',
    status: 'Legacy LTS',
    statusDetail: 'Java 8 is a long-term-support line, but support windows depend on the JDK distribution. Treat it as a legacy runtime for older projects.',
    sourceLabel: 'Envis Java archive',
    sourceUrl: 'https://github.com/xopenbeta/java-archive/releases/tag/build-11',
    releaseUrl: 'https://github.com/xopenbeta/java-archive/releases/tag/build-11',
    sections: [
      {
        heading: 'Why JDK 8 is still useful',
        paragraphs: [
          'Older applications, build plugins, and internal tools sometimes refuse to run on a newer JDK. Keeping a JDK 8 service in an isolated environment is simpler than changing the global Java installation every time you switch projects.',
          'Each Envis environment can carry its own Java version. You can keep Java 8 for a legacy job and use Java 17 or 21 for new work in a different environment.',
        ],
      },
      {
        heading: 'Check the distribution before relying on it',
        paragraphs: [
          'The Envis Java archive packages JDK 8 for macOS, Windows, and Linux. Java 8 itself is still a widely used LTS line, but update cadence and support vary by JDK distribution, so check the vendor policy that applies to you.',
        ],
      },
    ],
    downloads: [
      archiveDownload('java-archive', 'build-11', 'jdk-8-macos-aarch64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('java-archive', 'build-11', 'jdk-8-macos-x64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('java-archive', 'build-11', 'jdk-8-windows-x64.zip', 'Windows', 'x64'),
      archiveDownload('java-archive', 'build-11', 'jdk-8-linux-x64.tar.gz', 'Linux', 'x64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not installers from Oracle or another JDK vendor.',
      'Each archive has a companion .sha256 file in the release. Verify the download before unpacking.',
      'Java 8 support depends on the distribution. Check the relevant vendor update policy for production use.',
    ],
    faq: [
      { question: 'Does JDK 8 run on Apple Silicon?', answer: 'Yes. The Envis Java archive includes a macOS aarch64 package for JDK 8.' },
      { question: 'Can Envis run Java 8 and a newer JDK side by side?', answer: 'Yes. Each environment keeps its own service versions, so Java 8 can live in one environment while newer projects use a different JDK.' },
    ],
    related: ['python-2-7-18', 'mysql-5-7-44'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'mysql-5-7-44',
    service: 'MySQL',
    version: '5.7.44',
    h1: 'MySQL 5.7.44 downloads for macOS, Windows, and Linux',
    metaTitle: 'MySQL 5.7.44 downloads for macOS, Windows and Linux | Envis',
    description: 'Download MySQL 5.7.44 archive packages for macOS, Windows, and Linux, or run MySQL 5.7 in an isolated Envis environment alongside newer versions.',
    lede: 'MySQL 5.7 reached end of life in October 2023. Version 5.7.44 is the final 5.7 release and is still useful for maintaining older applications.',
    status: 'End of life',
    statusDetail: 'MySQL 5.7 reached end of life in October 2023. Version 5.7.44 was the final release in the 5.7 line.',
    sourceLabel: 'Envis MySQL archive',
    sourceUrl: 'https://github.com/xopenbeta/mysql-archive/releases/tag/v202606072209',
    releaseUrl: 'https://github.com/xopenbeta/mysql-archive/releases/tag/v202606072209',
    sections: [
      {
        heading: 'Why keep MySQL 5.7',
        paragraphs: [
          'Older applications may depend on MySQL 5.7 behavior, schemas, or authentication defaults. Keeping version 5.7.44 in its own environment lets you run those applications while newer projects use MySQL 8 or MariaDB.',
          'A separate Envis environment also means you can give each database its own port, data directory, and configuration instead of replacing a system-wide server.',
        ],
      },
      {
        heading: 'Treat 5.7 as legacy',
        paragraphs: [
          'Upstream support for MySQL 5.7 has ended. Do not expose a 5.7 instance to the public internet, and plan a migration to a supported release. Back up data before upgrading between major versions.',
        ],
      },
    ],
    downloads: [
      archiveDownload('mysql-archive', 'v202606072209', 'mysql-5.7.44-macos-arm64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('mysql-archive', 'v202606072209', 'mysql-5.7.44-macos-x86_64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('mysql-archive', 'v202606072209', 'mysql-5.7.44-windows-x86_64.zip', 'Windows', 'x86_64'),
      archiveDownload('mysql-archive', 'v202606072209', 'mysql-5.7.44-linux-x86_64.tar.gz', 'Linux', 'x86_64'),
      archiveDownload('mysql-archive', 'v202606072209', 'mysql-5.7.44-linux-arm64.tar.gz', 'Linux', 'arm64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not the official MySQL installer.',
      'Each archive has a companion .sha256 file in the release. Verify the download before unpacking.',
      'Envis downloads and extracts the service; database initialization and credentials are configured in the service panel.',
      'MySQL 5.7 no longer receives security updates from the vendor.',
    ],
    faq: [
      { question: 'Is MySQL 5.7 still supported?', answer: 'No. MySQL 5.7 reached end of life in October 2023. Use it only to maintain legacy systems.' },
      { question: 'Can Envis run MySQL 5.7 and MySQL 8 on different ports?', answer: 'Yes. Each environment has its own service data and port configuration.' },
    ],
    related: ['mariadb-10-6-25', 'postgresql-15-12'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'redis-6-2-20',
    service: 'Redis',
    version: '6.2.20',
    h1: 'Redis 6.2.20 downloads for macOS, Windows, and Linux',
    metaTitle: 'Redis 6.2.20 downloads for macOS, Windows and Linux | Envis',
    description: 'Download Redis 6.2.20 archive packages for macOS, Windows, and Linux, or run Redis 6.2 in isolation with Envis.',
    lede: 'Redis 6.2 is an older release line. These archive packages make it easy to reproduce legacy deployments without downgrading a global Redis install.',
    status: 'Legacy 6.2 line',
    statusDetail: 'Redis 6.2 is no longer the current stable line. Check the upstream support policy before using it in production.',
    sourceLabel: 'Envis Redis archive',
    sourceUrl: 'https://github.com/xopenbeta/redis-archive/releases/tag/v202604151139',
    releaseUrl: 'https://github.com/xopenbeta/redis-archive/releases/tag/v202604151139',
    sections: [
      {
        heading: 'Why use Redis 6.2.20',
        paragraphs: [
          'Some older applications and clients were tested against Redis 6.2. Keeping that version in its own environment avoids changing the Redis version used by the rest of your machine.',
          'Envis packages Redis 6.2.20 for macOS, Windows, and Linux, with separate binaries per platform and architecture.',
        ],
      },
      {
        heading: 'Prefer a supported line for new projects',
        paragraphs: [
          'Redis 6.2 is a legacy line. New projects should generally choose a current release unless they need exact compatibility with an existing deployment.',
        ],
      },
    ],
    downloads: [
      archiveDownload('redis-archive', 'v202604151139', 'redis-6.2.20-macos-arm64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('redis-archive', 'v202604151139', 'redis-6.2.20-macos-x86_64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('redis-archive', 'v202604151139', 'redis-6.2.20-windows-x86_64.zip', 'Windows', 'x86_64'),
      archiveDownload('redis-archive', 'v202604151139', 'redis-6.2.20-linux-x86_64.tar.gz', 'Linux', 'x86_64'),
      archiveDownload('redis-archive', 'v202604151139', 'redis-6.2.20-linux-arm64.tar.gz', 'Linux', 'arm64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not installers published by the Redis project.',
      'Check the upstream release notes and support policy before using Redis 6.2 in production.',
    ],
    faq: [
      { question: 'Does Redis 6.2.20 run on Apple Silicon?', answer: 'Yes. The Envis Redis archive includes a macOS arm64 package.' },
      { question: 'Should new projects use Redis 6.2?', answer: 'Usually no. Pick a current supported release unless you need compatibility with an older deployment.' },
    ],
    related: ['mysql-5-7-44', 'mariadb-10-6-25'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'mariadb-10-6-25',
    service: 'MariaDB',
    version: '10.6.25',
    h1: 'MariaDB 10.6.25 downloads for macOS, Windows, and Linux',
    metaTitle: 'MariaDB 10.6.25 downloads | Envis',
    description: 'Download MariaDB 10.6.25 archive packages for macOS, Windows, and Linux, or run MariaDB 10.6 in an isolated Envis environment.',
    lede: 'MariaDB 10.6 is an older long-term-support line. Envis packages version 10.6.25 so legacy schemas can keep running while other projects move to newer releases.',
    status: 'Older LTS line',
    statusDetail: 'MariaDB 10.6 is an older LTS line. Check MariaDB’s support policy before using it in production.',
    sourceLabel: 'Envis MariaDB archive',
    sourceUrl: 'https://github.com/xopenbeta/mariadb-archive/releases/tag/v202606201637',
    releaseUrl: 'https://github.com/xopenbeta/mariadb-archive/releases/tag/v202606201637',
    sections: [
      {
        heading: 'Why keep MariaDB 10.6',
        paragraphs: [
          'Applications built against MariaDB 10.6 may depend on its SQL behavior, storage engine defaults, or authentication model. Keeping version 10.6.25 in an isolated environment makes those applications reproducible without holding back the rest of your projects.',
          'Envis packages MariaDB 10.6.25 for macOS, Windows, and Linux. The current archive contains Linux x86_64 packages; see the downloads below for the exact platforms.',
        ],
      },
      {
        heading: 'Plan the upgrade path',
        paragraphs: [
          'MariaDB 10.6 is an older LTS line. Check the upstream support schedule, back up important data, and test migrations to a current release before relying on 10.6 for new work.',
        ],
      },
    ],
    downloads: [
      archiveDownload('mariadb-archive', 'v202606201637', 'mariadb-10.6.25-macos-arm64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('mariadb-archive', 'v202606201637', 'mariadb-10.6.25-macos-x86_64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('mariadb-archive', 'v202606201637', 'mariadb-10.6.25-windows-x86_64.tar.gz', 'Windows', 'x86_64'),
      archiveDownload('mariadb-archive', 'v202606201637', 'mariadb-10.6.25-linux-x86_64.tar.gz', 'Linux', 'x86_64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not the official MariaDB installer.',
      'Each archive has a companion .sha256 file in the release. Verify the download before unpacking.',
      'No Linux arm64 package is included in the current MariaDB 10.6.25 archive.',
    ],
    faq: [
      { question: 'Does MariaDB 10.6.25 run on Apple Silicon?', answer: 'Yes. The Envis archive includes a macOS arm64 package.' },
      { question: 'Is MariaDB 10.6 still supported?', answer: 'Check MariaDB’s current support schedule. 10.6 is an older LTS line, so treat it as a legacy choice for existing projects.' },
    ],
    related: ['mysql-5-7-44', 'postgresql-15-12'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'postgresql-15-12',
    service: 'PostgreSQL',
    version: '15.12',
    h1: 'PostgreSQL 15.12 downloads for macOS, Windows, and Linux',
    metaTitle: 'PostgreSQL 15.12 downloads — Envis',
    description: 'Download PostgreSQL 15.12 archive packages for macOS, Windows, and Linux, or run PostgreSQL 15 in an isolated Envis environment.',
    lede: 'PostgreSQL 15 is a supported previous major release. Envis packages version 15.12 for projects that need to stay on PostgreSQL 15.',
    status: 'Supported previous major',
    statusDetail: 'PostgreSQL 15 is still supported upstream, but newer major releases are available. Pin 15.12 when your project depends on the 15 series.',
    sourceLabel: 'Envis PostgreSQL archive',
    sourceUrl: 'https://github.com/xopenbeta/postgre-archive/releases/tag/v202606191521',
    releaseUrl: 'https://github.com/xopenbeta/postgre-archive/releases/tag/v202606191521',
    sections: [
      {
        heading: 'When to pin PostgreSQL 15',
        paragraphs: [
          'PostgreSQL 15 is a supported release series, but newer majors are available. Projects that rely on a 15.x database server can use Envis to keep the major version stable while development machines move forward.',
          'The archive includes packages for macOS, Windows, and Linux. Pick the build that matches your platform and architecture.',
        ],
      },
      {
        heading: 'Keep it isolated',
        paragraphs: [
          'Each Envis environment can run its own PostgreSQL version with its own data directory and port. That makes it practical to keep a 15.x service for one project while another project uses a newer major version.',
        ],
      },
    ],
    downloads: [
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-macos-arm64.tar.gz', 'macOS', 'Apple Silicon'),
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-macos-x86_64.tar.gz', 'macOS', 'Intel'),
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-windows-arm64.zip', 'Windows', 'arm64'),
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-windows-x86_64.zip', 'Windows', 'x86_64'),
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-linux-x86_64.tar.gz', 'Linux', 'x86_64'),
      archiveDownload('postgre-archive', 'v202606191521', 'postgresql-15.12-linux-arm64.tar.gz', 'Linux', 'arm64'),
    ],
    notes: [
      'These packages are maintained by the Envis project and are not the official PostgreSQL installer.',
      'Each archive has a companion .sha256 file in the release. Verify the download before unpacking.',
      'Check the upstream PostgreSQL versioning policy for the support window of the 15 series.',
    ],
    faq: [
      { question: 'Is PostgreSQL 15 still supported?', answer: 'Yes. PostgreSQL 15 is still a supported major series; check postgresql.org for the exact support window.' },
      { question: 'Can Envis run PostgreSQL 15 and a newer major version side by side?', answer: 'Yes. Each environment has its own service data, configuration, and port.' },
    ],
    related: ['mysql-5-7-44', 'mariadb-10-6-25'],
    dateModified: VERSION_PAGE_DATE,
  },
  {
    slug: 'nodejs-14-apple-silicon',
    service: 'Node.js',
    version: '14.21.3',
    h1: 'Node.js 14 on Apple Silicon: downloads and Rosetta setup',
    metaTitle: 'Node.js 14 on Apple Silicon | Envis',
    description: 'Node.js 14 has no official macOS ARM64 build. Learn how to run Node.js 14 on Apple Silicon with Rosetta 2 and install it with Envis.',
    lede: 'Node.js 14 reached end of life in April 2023. On Apple Silicon, the last 14.x release is available only as an x64 build, so it needs Rosetta 2.',
    status: 'End of life',
    statusDetail: 'Node.js 14 reached end of life on April 30, 2023. Node.js 14.21.3 is the final 14.x release.',
    sourceLabel: 'Official Node.js distribution',
    sourceUrl: 'https://nodejs.org/dist/v14.21.3/',
    releaseUrl: 'https://github.com/nodejs/Release',
    sections: [
      {
        heading: 'What Apple Silicon users need to know',
        paragraphs: [
          'Node.js 14 was released before Apple Silicon Macs were supported. There is no official macOS arm64 build for the 14.x line, so the macOS download is x64. On an M-series Mac it runs under Rosetta 2.',
          'Envis installs the x64 build on Apple Silicon and shows a compatibility warning. Use an x64 terminal session when you run Node.js 14, or use Envis to keep this legacy runtime inside its own environment.',
        ],
      },
      {
        heading: 'Run an x64 terminal with Rosetta 2',
        paragraphs: [
          'Open Finder → Applications → Utilities, select Terminal, and open Get Info. Enable “Open using Rosetta,” relaunch Terminal, and check the architecture before installing or running Node.js 14.',
        ],
        bullets: [
          'Apple Silicon: use the x64 macOS build and Rosetta 2.',
          'Intel Macs: use the x64 build directly.',
          'Windows and Linux: use the official v14.21.3 packages for your platform.',
        ],
      },
      {
        heading: 'Prefer a newer LTS for new projects',
        paragraphs: [
          'Node.js 14 no longer receives security updates. If you are starting a new project, choose a current LTS release. Keep Node.js 14 only for legacy code that cannot move yet.',
        ],
      },
    ],
    downloads: [
      { platform: 'macOS', arch: 'x64 (Intel, or Apple Silicon via Rosetta 2)', filename: 'node-v14.21.3-darwin-x64.tar.gz', url: 'https://nodejs.org/dist/v14.21.3/node-v14.21.3-darwin-x64.tar.gz' },
      { platform: 'Windows', arch: 'x64', filename: 'node-v14.21.3-win-x64.zip', url: 'https://nodejs.org/dist/v14.21.3/node-v14.21.3-win-x64.zip' },
      { platform: 'Linux', arch: 'x64', filename: 'node-v14.21.3-linux-x64.tar.gz', url: 'https://nodejs.org/dist/v14.21.3/node-v14.21.3-linux-x64.tar.gz' },
      { platform: 'Linux', arch: 'arm64', filename: 'node-v14.21.3-linux-arm64.tar.gz', url: 'https://nodejs.org/dist/v14.21.3/node-v14.21.3-linux-arm64.tar.gz' },
    ],
    notes: [
      'Node.js 14 has no official macOS arm64 build. The macOS package is x64 and requires Rosetta 2 on Apple Silicon.',
      'Node.js 14 reached end of life on April 30, 2023 and no longer receives security updates.',
      'These links point to the official Node.js distribution, not the Envis archive.',
    ],
    faq: [
      { question: 'Can I install Node.js 14 on an M1, M2, M3, or M4 Mac?', answer: 'Yes, using the x64 build through Rosetta 2. There is no official macOS arm64 build for Node.js 14.' },
      { question: 'Does Envis provide an ARM64 Node.js 14 build?', answer: 'No. Envis installs the x64 build on Apple Silicon and shows a compatibility warning.' },
    ],
    related: ['python-2-7-18', 'java-8'],
    links: [
      { label: 'Node.js versions, npm, and Corepack guide', href: '/en/blog/nodejs-versions/' },
      { label: 'Envis usage guide', href: '/en/blog/envis-intro/' },
    ],
    dateModified: VERSION_PAGE_DATE,
  },
]

export function getVersionPage(slug: string): VersionPage | undefined {
  return VERSION_PAGES.find((page) => page.slug === slug)
}

export function getRelatedVersions(page: VersionPage): VersionPage[] {
  return page.related
    .map((slug) => getVersionPage(slug))
    .filter((related): related is VersionPage => Boolean(related))
}
