import Link from 'next/link'
import { ArrowLeft, CalendarDays, Clock3, Info, TerminalSquare } from 'lucide-react'
import type { Locale } from '../lib/i18n'
import { getLocaleConfig, getTranslations } from '../lib/i18n'
import { formatReadTime, getPost } from '../lib/blog-posts'
import { getNodejsArticle } from '../lib/nodejs-content'
import { NODEJS_RELEASE_LINES } from '../lib/nodejs-release-lines'
import { BlogChrome } from './BlogChrome'

const NODE_VERSIONS = ['v14.0.0', 'v16.0.0', 'v18.0.0', 'v20.0.0', 'v22.0.0', 'v24.0.0', 'v26.0.0']

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md border border-gray-200 bg-gray-100 px-1.5 py-0.5 font-mono text-[0.88em] text-gray-800 dark:border-white/10 dark:bg-white/10 dark:text-gray-200">{children}</code>
}

/** Render `inline code` spans from a translated string. */
function RichText({ text }: { text: string }) {
  const parts = text.split('`')
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <Code key={index}>{part}</Code> : <span key={index}>{part}</span>
      )}
    </>
  )
}

export function NodejsArticle({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { pathPrefix } = getLocaleConfig(locale)
  const post = getPost('nodejs-versions', locale)
  const content = getNodejsArticle(locale)
  const releases = content.releases.items.map((item, index) => ({
    ...item,
    version: NODE_VERSIONS[index] ?? '',
  }))

  return (
    <BlogChrome locale={locale}>
      <article className="mx-auto max-w-4xl px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
        <Link href={`${pathPrefix}/blog/`} className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><ArrowLeft className="h-4 w-4" />{t.ui.allArticles}</Link>
        <header className="mt-10 border-b border-gray-200 pb-10 dark:border-white/10">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"><TerminalSquare className="h-4 w-4" />Node.js</div>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-gray-950 sm:text-6xl dark:text-white">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-400">{post.lede}</p>
          <div className="mt-7 flex flex-wrap gap-5 text-xs text-gray-500 dark:text-gray-400"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /><time dateTime={post.date}>{post.date}</time></span><span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{formatReadTime(post.readMinutes, locale)}</span></div>
        </header>

        <div className="prose-area mt-12 space-y-12 text-base leading-8 text-gray-700 dark:text-gray-300">
          <section id="current-release-lines">
            <h2>{content.releaseTable.heading}</h2>
            <p><RichText text={content.releaseTable.intro} /></p>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-[640px]">
                <thead>
                  <tr>
                    <th>{content.releaseTable.versionColumn}</th>
                    <th>{content.releaseTable.statusColumn}</th>
                    <th>{content.releaseTable.releasedColumn}</th>
                    <th>{content.releaseTable.ltsColumn}</th>
                    <th>{content.releaseTable.eolColumn}</th>
                  </tr>
                </thead>
                <tbody>
                  {NODEJS_RELEASE_LINES.map((line) => (
                    <tr key={line.version}>
                      <td><Code>{line.version}</Code></td>
                      <td>{{ activeLts: content.releaseTable.activeLts, maintenanceLts: content.releaseTable.maintenanceLts, current: content.releaseTable.current, endOfLife: content.releaseTable.endOfLife }[line.status]}</td>
                      <td>{line.released}</td>
                      <td>{line.lts}</td>
                      <td>{line.eol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">{content.releaseTable.note} <a href="https://github.com/nodejs/Release">github.com/nodejs/Release</a></p>
          </section>
          <section>
            <h2>{content.intro.heading}</h2>
            <p>{content.intro.body}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/10"><h3 className="text-base font-semibold text-emerald-800 dark:text-emerald-300">LTS</h3><p className="mt-2 text-sm leading-6">{content.intro.ltsBody}</p></div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-500/20 dark:bg-blue-500/10"><h3 className="text-base font-semibold text-blue-800 dark:text-blue-300">Current</h3><p className="mt-2 text-sm leading-6">{content.intro.currentBody}</p></div>
            </div>
            <aside className="mt-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200"><Info className="mt-0.5 h-5 w-5 shrink-0" /><p>{content.intro.note}</p></aside>
            <p>{content.intro.schedule}</p>
          </section>

          <section>
            <h2>{content.releases.heading}</h2>
            <p>{content.releases.intro}</p>
            <div className="mt-7 border-l border-gray-200 dark:border-white/10">
              {releases.map((release) => <div key={release.version} className="relative pb-8 pl-7 last:pb-0"><span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full border-2 border-white bg-blue-500 dark:border-[#050505]" /><div className="flex flex-wrap items-baseline gap-x-3"><h3 className="text-lg font-semibold text-gray-950 dark:text-white">{release.version}</h3><span className="text-xs text-gray-500">{release.date}</span></div><p className="mt-2 text-sm leading-7">{release.detail}</p></div>)}
            </div>
            <div className="mt-7 rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/5"><h3 className="text-base font-semibold text-gray-950 dark:text-white">{content.releases.appleTitle}</h3><p className="mt-3 text-sm leading-7">{content.releases.appleBody}</p></div>
          </section>

          <section>
            <h2>{content.registry.heading}</h2>
            <p><RichText text={content.registry.body} /></p>
            <ul>
              <li>{content.registry.official}<a href="https://registry.npmjs.org" target="_blank" rel="noopener noreferrer">https://registry.npmjs.org</a></li>
              <li>{content.registry.npmmirror}<a href="https://registry.npmmirror.com" target="_blank" rel="noopener noreferrer">https://registry.npmmirror.com</a></li>
              <li>{content.registry.tencent}<a href="https://mirrors.cloud.tencent.com/npm/" target="_blank" rel="noopener noreferrer">https://mirrors.cloud.tencent.com/npm/</a></li>
            </ul>
            <p><RichText text={content.registry.envBody} /></p>
          </section>

          <section>
            <h2>{content.packages.heading}</h2>
            <p><RichText text={content.packages.body} /></p>
            <ul>
              <li>{content.packages.macLinux}<Code>/usr/local/lib/node_modules/</Code></li>
              <li>{content.packages.windows}<Code>%APPDATA%\npm\node_modules\</Code></li>
              <li>{content.packages.nvm}<Code>~/.nvm/versions/node/&lt;version&gt;/lib/node_modules/</Code></li>
            </ul>
            <aside className="mt-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-200"><Info className="mt-0.5 h-5 w-5 shrink-0" /><p>{content.packages.note}</p></aside>
          </section>

          <section>
            <h2>{content.prefix.heading}</h2>
            <p><RichText text={content.prefix.body1} /></p>
            <p><RichText text={content.prefix.body2} /></p>
          </section>

          <section>
            <h2>{content.corepack.heading}</h2>
            <p><RichText text={content.corepack.body} /></p>
          </section>

          {locale === 'en' && (
            <section>
              <h2>Related guides</h2>
              <ul>
                <li><Link href="/en/services/nodejs/">Node.js service page</Link></li>
                <li><Link href="/guides/corepack/">Corepack: manage pnpm and Yarn with Node.js</Link></li>
                <li><Link href="/guides/npm-registry/">npm registry and global prefix</Link></li>
                <li><Link href="/versions/nodejs-14-apple-silicon/">Node.js 14 on Apple Silicon</Link></li>
                <li><Link href="/versions/">All legacy version downloads</Link></li>
              </ul>
            </section>
          )}
        </div>
      </article>
    </BlogChrome>
  )
}
