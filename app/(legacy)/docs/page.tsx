import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Envis Docs Entry',
  description: 'Legacy docs entry that redirects to the blog.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/zh/docs/',
  },
}

export default function DocsEntryPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center">
      <script
        dangerouslySetInnerHTML={{
          __html:
            "const l=['zh','zh-Hant','en','ja','ko','ru','fr','pt','th','bo','ug'];const p=new URLSearchParams(window.location.search);const q=p.get('lang');window.location.replace('/'+(l.includes(q)?q:'zh')+'/docs/');",
        }}
      />
      <div>
        <h1 className="text-2xl font-semibold mb-4">Envis Blog</h1>
        <p className="text-sm text-gray-600 mb-5">Redirecting to the docs...</p>
        <Link className="text-blue-600 hover:text-blue-700" href="/zh/docs/">
          Go to the docs
        </Link>
      </div>
    </main>
  )
}
