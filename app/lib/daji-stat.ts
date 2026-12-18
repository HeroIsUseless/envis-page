// 官网埋点：匿名 PV / 下载点击，上报给 daji 的 /api/statistic。
//
// 接口和事件码见 daji 仓库 docs/STATISTIC.md：
//   app = 3（Envis 官网 envis.app）、os = 0（网页端）
//   operation 5 = 页面浏览（PV）、6 = 点击下载按钮、7 = 点击应用商店链接
//
// 与 readerlanding 的 daji-stat 一样：POST + query 参数（没有 body 和自定义头），
// 浏览器不会先发 OPTIONS 预检；点击时带 keepalive，页面马上跳走也能发出去。
// 失败一律静默；开发模式不上报。deviceid 只存在本机 localStorage，不是硬件指纹。
const STAT_URL =
  process.env.NEXT_PUBLIC_DAJI_STAT_URL || 'https://daji.chat/api/statistic'

const APP_ENVIS_SITE = 3
const OS_WEB = 0
const OP_PAGEVIEW = 5
const OP_DOWNLOAD = 6
const OP_STORE = 7

const DEVICE_KEY = 'envis-website-did'

// 与 app/lib/i18n.ts 的 supportedLocales 保持一致；这里不 import i18n，
// 避免把全部语言包的翻译打进资源区的客户端 bundle。
const LOCALE_SEGMENTS = new Set([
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
])
let memoryDeviceId = ''

function randomId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function getDeviceId(): string {
  try {
    const saved = window.localStorage.getItem(DEVICE_KEY)
    if (saved) return saved
    const id = randomId()
    window.localStorage.setItem(DEVICE_KEY, id)
    return id
  } catch {
    if (!memoryDeviceId) memoryDeviceId = randomId()
    return memoryDeviceId
  }
}

function langOf(pathname: string): string {
  const segment = pathname.split('/')[1] ?? ''
  // 官网的英文资源区（/about、/versions、/guides）没有语言段，按英文上报。
  return LOCALE_SEGMENTS.has(segment) ? segment : 'en'
}

function currentPath(): string {
  return typeof window === 'undefined' ? '' : window.location.pathname
}

function send(operation: number, extra: Record<string, string>): void {
  if (process.env.NODE_ENV === 'development') return
  if (typeof window === 'undefined') return
  try {
    const params = new URLSearchParams({
      deviceid: getDeviceId(),
      username: '',
      operation: String(operation),
      os: String(OS_WEB),
      app: String(APP_ENVIS_SITE),
      version: '',
      extra: JSON.stringify(extra),
    })
    void fetch(`${STAT_URL}?${params.toString()}`, {
      method: 'POST',
      keepalive: true,
    }).catch(() => {
      // 网络失败时静默丢弃，不能影响页面功能。
    })
  } catch {
    // localStorage / URLSearchParams 等异常也不影响页面。
  }
}

/** 页面浏览（PV）。每次页面加载或客户端路由切换上报一次。 */
export function trackPageview(pathname: string): void {
  if (typeof window === 'undefined') return
  send(OP_PAGEVIEW, {
    path: pathname,
    lang: langOf(pathname),
    host: window.location.host,
  })
}

/** 桌面下载按钮（安装包 / 产品页）点击。 */
export function trackDownloadClick(target: string): void {
  const path = currentPath()
  send(OP_DOWNLOAD, { path, lang: langOf(path), target })
}

/** iOS / Android 应用商店链接点击（官网目前没有商店链接，预留）。 */
export function trackStoreClick(target: string): void {
  const path = currentPath()
  send(OP_STORE, { path, lang: langOf(path), target })
}
