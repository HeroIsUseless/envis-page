import { en } from '../locales/en'
import { zh, type Translations } from '../locales/zh'
import { ja } from '../locales/ja'
import { ko } from '../locales/ko'
import { ru } from '../locales/ru'
import { fr } from '../locales/fr'
import { pt } from '../locales/pt'
import { th } from '../locales/th'
import { zhHant } from '../locales/zh-Hant'

/**
 * Site locales. Mirrors the languages the reader app ships:
 * zh / zh-Hant / en / ja / ko / ru / fr / pt / th / bo / ug.
 *
 * `bo` (Tibetan) and `ug` (Uyghur) follow the reader repo's convention and
 * currently fall back to English until native translations are provided.
 */
export const supportedLocales = [
  'zh',
  'zh-Hant',
  'en',
  'ja',
  'ko',
  'ru',
  'fr',
  'pt',
  'th',
  'bo',
  'ug',
] as const

export type Locale = (typeof supportedLocales)[number]

export const defaultLocale: Locale = 'en'

export function isLocale(value: string): value is Locale {
  return (supportedLocales as readonly string[]).includes(value)
}

/** Locales that currently render the English fallback (same policy as reader). */
export const fallbackLocales: readonly Locale[] = ['bo', 'ug']

export function getContentLocale(locale: Locale): Locale {
  return fallbackLocales.includes(locale) ? 'en' : locale
}

/** Locales that should be indexed and included in hreflang/sitemap. */
export const indexedLocales = supportedLocales.filter(
  (locale) => !fallbackLocales.includes(locale),
) as Locale[]

const translations: Partial<Record<Locale, Translations>> = {
  zh,
  en,
  ja,
  ko,
  ru,
  fr,
  pt,
  th,
  'zh-Hant': zhHant,
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? en
}

export interface LocaleConfig {
  label: string
  htmlLang: string
  hreflang: string
  ogLocale: string
  pathPrefix: string
}

export const localeConfigs: Record<Locale, LocaleConfig> = {
  zh: { label: '简体中文', htmlLang: 'zh-CN', hreflang: 'zh-CN', ogLocale: 'zh_CN', pathPrefix: '/zh' },
  'zh-Hant': { label: '繁體中文', htmlLang: 'zh-TW', hreflang: 'zh-TW', ogLocale: 'zh_TW', pathPrefix: '/zh-Hant' },
  en: { label: 'English', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US', pathPrefix: '/en' },
  ja: { label: '日本語', htmlLang: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', pathPrefix: '/ja' },
  ko: { label: '한국어', htmlLang: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', pathPrefix: '/ko' },
  ru: { label: 'Русский', htmlLang: 'ru', hreflang: 'ru', ogLocale: 'ru_RU', pathPrefix: '/ru' },
  fr: { label: 'Français', htmlLang: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', pathPrefix: '/fr' },
  pt: { label: 'Português', htmlLang: 'pt', hreflang: 'pt', ogLocale: 'pt_BR', pathPrefix: '/pt' },
  th: { label: 'ไทย', htmlLang: 'th', hreflang: 'th', ogLocale: 'th_TH', pathPrefix: '/th' },
  bo: { label: 'བོད་ཡིག', htmlLang: 'bo', hreflang: 'bo', ogLocale: 'bo_CN', pathPrefix: '/bo' },
  ug: { label: 'ئۇيغۇرچە', htmlLang: 'ug', hreflang: 'ug', ogLocale: 'ug_CN', pathPrefix: '/ug' },
}

export function getLocaleConfig(locale: Locale): LocaleConfig {
  return localeConfigs[locale]
}

export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${localeConfigs[locale].pathPrefix}${normalized}`
}

/** hreflang map for a site path such as '/', '/blog/' or '/blog/cli-commands/'. */
export function alternatingLanguages(path = '/'): Record<string, string> {
  const normalized = path.startsWith('/') ? path : `/${path}`
  const languages: Record<string, string> = {}
  for (const locale of indexedLocales) {
    languages[localeConfigs[locale].hreflang] = localePath(locale, normalized)
  }
  languages['x-default'] = localePath(defaultLocale, normalized)
  return languages
}

/** Make a site-absolute href locale-aware. External, anchor and mail links are untouched. */
export function localizeHref(locale: Locale, href: string): string {
  if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return href
  }
  if (!href.startsWith('/')) return href

  const firstSegment = href.split('/')[1]
  if (firstSegment && (supportedLocales as readonly string[]).includes(firstSegment)) {
    return href
  }

  return localePath(locale, href)
}
