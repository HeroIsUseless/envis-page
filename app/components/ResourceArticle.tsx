import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface ResourceArticleProps {
  title: string
  lede?: string
  eyebrow?: React.ReactNode
  backHref?: string
  backLabel?: string
  prose?: boolean
  children: React.ReactNode
}

export function ResourceArticle({ title, lede, eyebrow, backHref, backLabel, prose = true, children }: ResourceArticleProps) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
      {backHref && (
        <Link href={backHref} className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          {backLabel ?? 'Back'}
        </Link>
      )}
      <header className={`${backHref ? 'mt-10' : ''} border-b border-gray-200 pb-10 dark:border-white/10`}>
        {eyebrow && <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">{eyebrow}</div>}
        <h1 className="mt-5 text-4xl font-semibold leading-tight text-gray-950 sm:text-5xl lg:text-6xl dark:text-white">{title}</h1>
        {lede && <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-400">{lede}</p>}
      </header>
      <div className={prose ? "prose-area mt-12 space-y-8 text-base leading-8 text-gray-700 dark:text-gray-300" : "mt-12 space-y-8 text-base leading-8 text-gray-700 dark:text-gray-300"}>{children}</div>
    </article>
  )
}
