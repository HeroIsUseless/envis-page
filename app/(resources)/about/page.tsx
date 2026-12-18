import type { Metadata } from 'next'
import Link from 'next/link'
import { Info } from 'lucide-react'
import { ResourceArticle } from '../../components/ResourceArticle'
import { resourceMetadata } from '../../lib/resource-metadata'
import { LATEST_RELEASE_URL, LATEST_VERSION } from '../../lib/site'

export const metadata: Metadata = resourceMetadata({
  title: 'About Envis - Development Environment Manager',
  description: 'Envis is an open-source, cross-platform development environment manager for macOS, Windows, and Linux. Learn what it is, how it works, and why it exists.',
  path: '/about/',
})

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://envis.app/about/',
        url: 'https://envis.app/about/',
        name: 'About Envis',
        description: 'Envis is an open-source, cross-platform development environment manager for macOS, Windows, and Linux.',
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
        mainEntity: { '@id': 'https://envis.app/#organization' },
        about: { '@id': 'https://envis.app/#software' },
      },
      {
        '@type': 'Organization',
        '@id': 'https://envis.app/#organization',
        name: 'Envis',
        url: 'https://envis.app/',
        description: 'Envis is an open-source development environment manager.',
        logo: { '@type': 'ImageObject', url: 'https://envis.app/app-icon.png', width: 512, height: 512 },
        sameAs: ['https://github.com/xopenbeta/envis-app'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://envis.app/#software',
        name: 'Envis',
        description: 'A cross-platform development environment manager for macOS, Windows, and Linux.',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: ['macOS', 'Windows', 'Linux'],
        softwareVersion: LATEST_VERSION,
        downloadUrl: LATEST_RELEASE_URL,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        publisher: { '@id': 'https://envis.app/#organization' },
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        eyebrow={<><Info className="h-4 w-4" />About</>}
        title="About Envis"
        lede="Envis is an open-source, cross-platform development environment manager for macOS, Windows, and Linux. It helps developers install, isolate, and switch project tools and services without rebuilding their machine for every stack."
      >
        <dl className="grid gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm sm:grid-cols-4 dark:border-white/10 dark:bg-white/5">
          <div><dt className="font-semibold text-gray-950 dark:text-white">Latest release</dt><dd className="mt-1"><a href={LATEST_RELEASE_URL}>v{LATEST_VERSION}</a></dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">License</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">GPL-3.0</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">Platforms</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">macOS, Windows, Linux</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">Source</dt><dd className="mt-1"><a href="https://github.com/xopenbeta/envis-app">GitHub</a></dd></div>
        </dl>

        <section>
          <h2>Why Envis exists</h2>
          <p>
            Setting up a project usually means installing runtimes, finding the right database version, wiring environment variables, and hoping the commands you copied still work. Switching to a second project can require changing all of those tools again.
          </p>
          <p>
            Envis treats each project&apos;s toolchain as an <strong>environment</strong>: a workspace with its own services, versions, data, and ports. Activating an environment makes its tools available in the terminal, and leaving it does not change the environment for another project.
          </p>
        </section>

        <section>
          <h2>What Envis does</h2>
          <ul>
            <li><strong>One-click installation:</strong> downloads, extracts, and configures runtimes and services.</li>
            <li><strong>Environment isolation:</strong> each environment keeps its own service versions and data.</li>
            <li><strong>Service panels:</strong> start, stop, configure, and inspect services from one window.</li>
            <li><strong>Export and import:</strong> share a reproducible set of services with another machine or teammate.</li>
            <li><strong>CLI access:</strong> switch and inspect environments from a terminal with <code>envis use</code>, <code>envis list</code>, and <code>envis refresh</code>.</li>
            <li><strong>Local-first data:</strong> configuration and project data stay on your machine.</li>
          </ul>
        </section>

        <section>
          <h2>What it can manage</h2>
          <p>
            Envis supports development runtimes and local services such as Node.js, Python, Java, Rust, Go, PHP, C# / .NET, NASM, MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Nginx, Apache, Dnsmasq, custom services, Hosts entries, and local SSL certificates.
          </p>
          <p>
            Each service has a page covering its panel, configuration, and isolation model. Browse the <Link href="/en/services/">full list of supported services</Link>.
          </p>
          <p>
            The desktop app runs on macOS, Windows, and Linux. An Android terminal client is also available for connecting to your own host.
          </p>
        </section>

        <section>
          <h2>How it is built</h2>
          <p>
            Envis uses a Rust core with a thin React frontend wrapped by Tauri 2. The frontend calls typed IPC commands; the core owns configuration, environment state, service lifecycle, downloads, and shell integration. The CLI shares the same core, so a command-line switch and a GUI switch operate on the same environments.
          </p>
          <p>
            Read the <Link href="/en/blog/modules/">module principles</Link> for the architecture, or the <Link href="/en/docs/">documentation</Link> for day-to-day usage.
          </p>
        </section>

        <section>
          <h2>Open source</h2>
          <p>
            Envis is released under the GPL-3.0 license. The source, issue tracker, and release notes live in the <a href="https://github.com/xopenbeta/envis-app">xopenbeta/envis-app</a> repository.
          </p>
          <p>
            The current release is <a href={LATEST_RELEASE_URL}>v{LATEST_VERSION}</a>. Older runtimes that the software archive still provides are listed in the <Link href="/versions/">version downloads</Link> section.
          </p>
        </section>
      </ResourceArticle>
    </>
  )
}
