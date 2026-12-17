'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Check, Globe } from 'lucide-react'
import { localeConfigs, supportedLocales, type Locale } from '../lib/i18n'

interface LanguageSwitcherProps {
  locale: Locale
  label: string
}

function switchLocalePath(pathname: string | null, targetLocale: Locale) {
  if (!pathname) return `/${targetLocale}/`

  const segments = pathname.split('/').filter(Boolean)
  if (segments.length && (supportedLocales as readonly string[]).includes(segments[0])) {
    segments[0] = targetLocale
    return `/${segments.join('/')}${pathname.endsWith('/') ? '/' : ''}`
  }

  return `/${targetLocale}/`
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname()
  const current = localeConfigs[locale]

  return (
    <details className="group relative">
      <summary
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white [&::-webkit-details-marker]:hidden"
        aria-label={label}
        title={label}
      >
        <Globe className="h-4 w-4" />
        <span className="font-medium">{current.label}</span>
        <span className="text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
      </summary>
      <div className="absolute right-0 z-50 mt-2 max-h-[70vh] w-52 overflow-y-auto rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl dark:border-white/10 dark:bg-[#0b0b0b]">
        <ul>
          {supportedLocales.map((target) => (
            <li key={target}>
              <Link
                href={switchLocalePath(pathname, target)}
                hrefLang={localeConfigs[target].hreflang}
                lang={localeConfigs[target].htmlLang}
                aria-current={target === locale ? 'page' : undefined}
                className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs transition-colors ${
                  target === locale
                    ? 'bg-blue-50 font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5'
                }`}
              >
                <span>{localeConfigs[target].label}</span>
                {target === locale && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  )
}
