import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BookOpen, Download, Info } from 'lucide-react'
import { ResourceArticle } from '../../../components/ResourceArticle'
import { TrackedLink } from '../../../components/TrackedLink'
import { resourceMetadata } from '../../../lib/resource-metadata'
import { VERSION_PAGES, getRelatedVersions, getVersionPage } from '../../../lib/version-pages'

export const dynamicParams = false

const SERVICE_PAGE_SLUGS: Record<string, string> = {
  Python: 'python',
  Java: 'java',
  MySQL: 'mysql',
  Redis: 'redis',
  MariaDB: 'mariadb',
  PostgreSQL: 'postgresql',
  'Node.js': 'nodejs',
}

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return VERSION_PAGES.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = getVersionPage(slug)
  if (!page) return {}
  return resourceMetadata({
    title: page.metaTitle,
    description: page.description,
    path: `/versions/${page.slug}/`,
  })
}

export default async function VersionDetailPage({ params }: Props) {
  const { slug } = await params
  const page = getVersionPage(slug)
  if (!page) notFound()

  const related = getRelatedVersions(page)
  const url = `https://envis.app/versions/${page.slug}/`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: page.metaTitle,
        description: page.description,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'Envis', url: 'https://envis.app/' },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://envis.app/en/' },
          { '@type': 'ListItem', position: 2, name: 'Versions', item: 'https://envis.app/versions/' },
          { '@type': 'ListItem', position: 3, name: `${page.service} ${page.version}`, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ResourceArticle
        eyebrow={<><Download className="h-4 w-4" />{page.service} · {page.version}</>}
        title={page.h1}
        lede={page.lede}
        backHref="/versions/"
        backLabel="All versions"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">{page.status}</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Updated {page.dateModified}</span>
        </div>
        <p>{page.statusDetail}</p>

        <dl className="grid gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm sm:grid-cols-2 dark:border-white/10 dark:bg-white/5">
          <div><dt className="font-semibold text-gray-950 dark:text-white">Service</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{page.service}</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">Version</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{page.version}</dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">Source</dt><dd className="mt-1"><a href={page.sourceUrl} target="_blank" rel="noopener noreferrer">{page.sourceLabel}</a></dd></div>
          <div><dt className="font-semibold text-gray-950 dark:text-white">Status</dt><dd className="mt-1 text-gray-600 dark:text-gray-400">{page.status}</dd></div>
        </dl>

        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          </section>
        ))}

        <section>
          <h2>Available downloads</h2>
          <p>These are the packages used by the environment setup. Download a build directly if you want to inspect or install it outside Envis.</p>
          <div className="overflow-x-auto">
            <table className="min-w-[680px]">
              <thead>
                <tr><th>Platform</th><th>Architecture</th><th>File</th><th>Download</th></tr>
              </thead>
              <tbody>
                {page.downloads.map((download) => (
                  <tr key={download.url}>
                    <td>{download.platform}</td>
                    <td>{download.arch}</td>
                    <td><code>{download.filename}</code></td>
                    <td><TrackedLink href={download.url} target="_blank" rel="noopener noreferrer" statTarget={download.filename}>Download</TrackedLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {page.checksumsUrl && <p>Checksums: <a href={page.checksumsUrl} target="_blank" rel="noopener noreferrer">SHA256SUMS.txt</a></p>}
          {page.releaseUrl && <p>Archive release: <TrackedLink href={page.releaseUrl} target="_blank" rel="noopener noreferrer" statTarget={`release:${page.slug}`}>View all files</TrackedLink></p>}
        </section>

        <section>
          <h2>Install with Envis</h2>
          <ol>
            <li>Open Envis and create an environment for the project.</li>
            <li>Choose <strong>Add service</strong>, select {page.service}, and pick version {page.version}.</li>
            <li>Install it. Envis downloads the package, extracts it, and adds it to the environment.</li>
            <li>Activate the environment and use the new terminal session.</li>
          </ol>
          <p>Using Envis keeps this version separate from your global toolchain. The service can be removed or moved to another environment later.</p>
        </section>

        <section>
          <h2>Notes</h2>
          <ul>{page.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </section>

        <section id="faq">
          <h2>Frequently asked questions</h2>
          <div className="space-y-3">
            {page.faq.map((item) => (
              <details key={item.question} className="rounded-lg border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-gray-950 dark:text-white">{item.question}<Info className="h-4 w-4 shrink-0 text-gray-400" /></summary>
                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {page.links && (
          <section>
            <h2>Related guides</h2>
            <ul>{page.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
          </section>
        )}

        {related.length > 0 && (
          <section>
            <h2>Related versions</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}><Link href={`/versions/${item.slug}/`}>{item.service} {item.version} downloads</Link></li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2>More from Envis</h2>
          <ul>
            {SERVICE_PAGE_SLUGS[page.service] && <li><Link href={`/en/services/${SERVICE_PAGE_SLUGS[page.service]}/`}>{page.service} service page</Link></li>}
            <li><Link href="/en/docs/"><BookOpen className="mr-1 inline h-4 w-4" />Envis documentation</Link></li>
            <li><Link href="/en/blog/nodejs-versions/">Node.js versions, npm, and Corepack guide</Link></li>
            <li><Link href="/guides/">All Envis guides</Link></li>
          </ul>
        </section>
      </ResourceArticle>
    </>
  )
}
