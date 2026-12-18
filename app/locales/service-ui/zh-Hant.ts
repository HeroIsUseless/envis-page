import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: '服務',
  hubMetaTitle: '服務',
  hubMetaDescription:
    'Envis 可在 macOS、Windows 與 Linux 上安裝、設定與隔離的執行環境、資料庫、伺服器及本機工具。',
  hubTitle: 'Envis 可以管理的服務',
  hubLede:
    'Envis 會安裝、設定並隔離專案所需的執行環境、資料庫、伺服器與本機工具。選擇一項服務，即可查看其面板可管理哪些項目，以及它如何融入環境。',
  hubRunnableTitle: '可執行的服務',
  hubRunnableDescription:
    '可執行的服務可以從 Envis 啟動、停止與重新啟動。它們在環境內各自擁有資料目錄、連接埠與設定。',
  hubToolchainTitle: '工具鏈服務',
  hubToolchainDescription:
    '工具鏈服務會由 Envis 安裝與設定，但不會以常駐程式形式執行。啟用環境時，會將其執行檔加入終端機的 PATH，並匯出相關的環境變數。',
  hubCategories: {
    Languages: '程式語言',
    Databases: '資料庫',
    Servers: '伺服器',
    'Custom & tools': '自訂與工具',
  },
  hubResources: '更多資源',
  serviceKindLabels: {
    Runnable: '可執行',
    Toolchain: '工具鏈',
  },
  service: '服務',
  category: '分類',
  type: '類型',
  updated: '更新時間',
  whatEnvisManages: 'Envis 管理的內容',
  configuration: '設定',
  gettingStarted: '開始使用',
  notes: '注意事項',
  faq: '常見問題',
  furtherReading: '延伸閱讀',
  relatedServices: '相關服務',
  allServices: '全部服務',
  versionDownloads: '舊版本下載',
  allVersionDownloads: '全部版本下載',
  docs: 'Envis 文件',
  guides: 'Envis 指南',
  corepackGuide: 'Corepack 指南',
  npmGuide: 'npm registry 指南',
}
