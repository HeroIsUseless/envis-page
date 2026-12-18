import type { Locale } from './i18n'
import type { ServiceUi } from './service-types'
import { serviceUi as en } from '../locales/service-ui/en'
import { serviceUi as zh } from '../locales/service-ui/zh'
import { serviceUi as zhHant } from '../locales/service-ui/zh-Hant'
import { serviceUi as ja } from '../locales/service-ui/ja'
import { serviceUi as ko } from '../locales/service-ui/ko'
import { serviceUi as ru } from '../locales/service-ui/ru'
import { serviceUi as fr } from '../locales/service-ui/fr'
import { serviceUi as pt } from '../locales/service-ui/pt'
import { serviceUi as th } from '../locales/service-ui/th'

const uiByLocale: Partial<Record<Locale, ServiceUi>> = {
  en,
  zh,
  'zh-Hant': zhHant,
  ja,
  ko,
  ru,
  fr,
  pt,
  th,
}

export function getServiceUi(locale: Locale): ServiceUi {
  return uiByLocale[locale] ?? en
}
