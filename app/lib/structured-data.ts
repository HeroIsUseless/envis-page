import type { Locale } from './i18n'
import { getLocaleConfig, getTranslations, localePath } from './i18n'
import { LATEST_RELEASE_URL, LATEST_VERSION } from './site'

interface StructuredDataConfig {
  locale: Locale
}

export function generateStructuredData({ locale }: StructuredDataConfig) {
  const t = getTranslations(locale)
  const cfg = getLocaleConfig(locale)
  const baseUrl = 'https://envis.app'
  const localeUrl = `https://envis.app${localePath(locale, '/')}`
  const featureList = [
    t.features.oneClickInstall,
    t.features.isolation,
    t.features.export,
    t.features.secure,
  ].map((feature) => `${feature.title}: ${feature.desc}`)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${baseUrl}/#software`,
        "name": "Envis",
        "description": t.seo.description,
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": ["macOS", "Windows", "Linux"],
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "downloadUrl": "https://github.com/xopenbeta/envis-app/releases",
        "softwareVersion": LATEST_VERSION,
        "releaseNotes": LATEST_RELEASE_URL,
        "screenshot": `${baseUrl}/opengraph-image/`,
        "featureList": featureList,
        "keywords": t.seo.keywords.join(','),
        "inLanguage": cfg.htmlLang,
        "author": {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          "name": "Envis Team",
          "url": "https://github.com/xopenbeta/envis-app"
        },
        "publisher": {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`
        }
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        "url": baseUrl,
        "name": "Envis",
        "alternateName": t.seo.title,
        "description": t.seo.description,
        "inLanguage": cfg.htmlLang,
        "publisher": {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`
        }
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        "name": "Envis",
        "url": baseUrl,
        "logo": {
          "@type": "ImageObject",
          "url": `${baseUrl}/app-icon.png`,
          "width": 512,
          "height": 512
        },
        "sameAs": [
          "https://github.com/xopenbeta/envis-app"
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${localeUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": t.ui.home,
            "item": localeUrl
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${localeUrl}#webpage`,
        "url": localeUrl,
        "name": t.seo.title,
        "description": t.seo.description,
        "inLanguage": cfg.htmlLang,
        "isPartOf": {
          "@type": "WebSite",
          "@id": `${baseUrl}/#website`
        },
        "about": {
          "@type": "SoftwareApplication",
          "@id": `${baseUrl}/#software`
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "@id": `${localeUrl}#breadcrumb`
        }
      }
    ]
  }
}
