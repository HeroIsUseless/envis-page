import type { Locale } from './i18n'
import { getContentLocale } from './i18n'
import type { NodejsArticleContent } from './nodejs-types'
import { nodejs as zh } from '../locales/nodejs/zh'
import { nodejs as en } from '../locales/nodejs/en'
import { nodejs as ja } from '../locales/nodejs/ja'
import { nodejs as ko } from '../locales/nodejs/ko'
import { nodejs as ru } from '../locales/nodejs/ru'
import { nodejs as fr } from '../locales/nodejs/fr'
import { nodejs as pt } from '../locales/nodejs/pt'
import { nodejs as th } from '../locales/nodejs/th'
import { nodejs as zhHant } from '../locales/nodejs/zh-Hant'

const contents: Partial<Record<Locale, NodejsArticleContent>> = {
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

export function getNodejsArticle(locale: Locale): NodejsArticleContent {
  return contents[getContentLocale(locale)] ?? en
}
