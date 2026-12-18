import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'
import { DajiAnalytics } from '../components/DajiAnalytics'
import { fallbackLocales, getLocaleConfig, getTranslations, isLocale, supportedLocales, type Locale } from '../lib/i18n'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

export const dynamicParams = false

export async function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const t = getTranslations(locale)
  return {
    metadataBase: new URL('https://envis.app'),
    title: {
      default: 'Envis',
      template: '%s | Envis',
    },
    description: t.seo.description,
    authors: [{ name: 'Envis Team', url: 'https://github.com/xopenbeta/envis-app' }],
    creator: 'Envis Team',
    publisher: 'Envis Team',
    robots: {
      index: !fallbackLocales.includes(locale),
      follow: true,
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const cfg = getLocaleConfig(locale as Locale)

  return (
    <html lang={cfg.htmlLang} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#3B82F6" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#030303" media="(prefers-color-scheme: dark)" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} font-inter antialiased`}>
        {children}
        <DajiAnalytics />
      </body>
    </html>
  )
}
