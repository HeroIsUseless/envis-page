import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { ResourceChrome } from '../components/ResourceChrome'
import { DajiAnalytics } from '../components/DajiAnalytics'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://envis.app'),
  title: {
    default: 'Envis - Cross-Platform Development Environment Manager',
    template: '%s | Envis',
  },
  description: 'Envis is a cross-platform development environment manager for macOS, Windows, and Linux. Install, isolate, and switch project environments in one click.',
  authors: [{ name: 'Envis Team', url: 'https://github.com/xopenbeta/envis-app' }],
  creator: 'Envis Team',
  publisher: 'Envis Team',
  robots: {
    index: true,
    follow: true,
  },
}

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <ResourceChrome>{children}</ResourceChrome>
        <DajiAnalytics />
      </body>
    </html>
  )
}
