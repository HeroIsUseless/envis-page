import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Boxes, Download, Github, Layers3, Info } from 'lucide-react'
import { getTranslations } from '../lib/i18n'
import { LATEST_RELEASES_URL } from '../lib/site'
import { ThemeToggle } from './ThemeToggle'
import { TrackedLink } from './TrackedLink'

export function ResourceChrome({ children }: { children: React.ReactNode }) {
  const t = getTranslations('en')

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-gray-900 selection:bg-blue-500/20 dark:bg-[#050505] dark:text-white dark:selection:bg-white/20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.14),transparent_64%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.09),transparent_64%)]" />
      <nav className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur-xl dark:border-white/5 dark:bg-[#050505]/80" aria-label={t.ui.mainNav}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-8 sm:py-3">
          <Link href="/en/" className="flex shrink-0 items-center gap-2" aria-label="Back to Envis">
            <Image src="/app-icon.png" alt="Envis" width={28} height={28} className="h-7 w-7 rounded-lg" />
            <span className="font-semibold">Envis</span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-1 md:flex">
              <Link href="/en/docs/" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><BookOpen className="h-3.5 w-3.5" />Docs</Link>
              <Link href="/en/services/" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><Boxes className="h-3.5 w-3.5" />Services</Link>
              <Link href="/guides/" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><Layers3 className="h-3.5 w-3.5" />Guides</Link>
              <Link href="/versions/" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><Download className="h-3.5 w-3.5" />Versions</Link>
              <Link href="/about/" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"><Info className="h-3.5 w-3.5" />About</Link>
            </div>
            <ThemeToggle labels={{ light: t.ui.themeLight, dark: t.ui.themeDark, switchToLight: t.ui.switchToLight, switchToDark: t.ui.switchToDark }} />
            <a href="https://github.com/xopenbeta/envis-app" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white" title="GitHub" aria-label="GitHub"><Github className="h-4 w-4" /></a>
            <TrackedLink href={LATEST_RELEASES_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-600" aria-label="Download Envis" statTarget="resources-header">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </TrackedLink>
          </div>
        </div>
      </nav>
      <main className="relative z-10">{children}</main>
      <footer className="relative z-10 mx-auto flex max-w-7xl flex-col gap-3 border-t border-gray-200 px-5 py-8 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-white/5 dark:text-gray-400">
        <span>© 2026 Envis</span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/en/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Home</Link>
          <Link href="/en/docs/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Docs</Link>
          <Link href="/en/blog/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Blog</Link>
          <Link href="/en/services/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Services</Link>
          <Link href="/guides/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Guides</Link>
          <Link href="/versions/" className="transition-colors hover:text-gray-950 dark:hover:text-white">Versions</Link>
          <Link href="/about/" className="transition-colors hover:text-gray-950 dark:hover:text-white">About</Link>
        </div>
      </footer>
    </div>
  )
}
