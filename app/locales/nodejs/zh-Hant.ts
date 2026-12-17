import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js 與版本發佈通道',
    body: 'Node.js 是基於 Chrome V8 引擎的 JavaScript 執行環境，廣泛用於 Web 工具鏈、伺服器端應用程式與自動化任務。官網通常同時提供 LTS 與 Current 兩條發佈線。',
    ltsBody: 'Long Term Support，即長期支援版本，重視穩定性與安全性更新，適合正式環境。Envis 只提供 LTS 版本。',
    currentBody: '包含最新功能，更新更頻繁、生命週期更短，也更容易遇到相容性問題，適合體驗與測試。',
    note: 'Node.js 的發佈計畫可能調整。選擇版本時，請以官方 Releases 頁面標示的 LTS 狀態與維護期限為準，不要只依賴奇偶版本號。',
    schedule: '依照已公布的規劃，從 Node.js 27 開始將不再以奇偶主要版本區分 Current 與 LTS，改為每年 4 月發佈一個主要版本；版本號與年份對應，例如 Node.js 27 對應 2027 年、Node.js 28 對應 2028 年。實際發佈狀態仍應以官方計畫為準。',
  },
  releases: {
    heading: '從 Node.js 14 到 26',
    intro: 'Envis 提供 Node.js 14 至最新受支援的 LTS 版本；更早版本由於使用量較少不再提供。以下是各主要版本最值得注意的能力。',
    items: [
      { date: '2020 年 4 月', detail: '支援可選串連（?.）與空值合併（??）運算子；ES 模組支援大幅改善，不再需要 --experimental-modules 旗標。' },
      { date: '2021 年 4 月', detail: '提供官方 Apple Silicon 版本；導入 Corepack，用來管理 Yarn、pnpm 等套件管理員。' },
      { date: '2022 年 4 月', detail: '內建以 Undici 為基礎的 Fetch API，並支援 Web Streams API；建議使用 node: 協定引入內建模組；OpenSSL 升級至 3.0。' },
      { date: '2023 年 4 月', detail: 'Test Runner 進入穩定狀態；支援 Single Executable Applications（SEA）；Fetch API 與 WASI 預設啟用。' },
      { date: '2024 年 4 月', detail: '支援以 require() 載入同步 ESM 模組；Watch Mode（--watch）進入穩定狀態；加入 WebSocket 用戶端；V8 升級至 12.4。' },
      { date: '2025 年 5 月', detail: '內建 OpenSSL 3.5；支援 JSON 模組的 import attributes 語法；Test Runner 持續增強；V8 升級至 13.x。' },
      { date: '2026 年 5 月', detail: '帶來新一代 V8 與 JavaScript 語言能力，並持續移除已棄用的 API。實際特性與穩定性狀態應以 Node.js 官方發佈說明為準。' },
    ],
    appleTitle: 'Node.js 14 與 Apple Silicon',
    appleBody: 'Node.js 14 沒有官方 macOS ARM64 版本，Envis 提供的也是 x64 版本。在 Apple Silicon Mac 上需要透過 Rosetta 2 執行 x64 終端機：開啟「Finder → 應用程式 → 工具程式」，選擇「終端機」並開啟「取得簡介」，勾選「使用 Rosetta 開啟」，然後重新啟動終端機。Envis 偵測到這種組合時會顯示相容性警告。',
  },
  registry: {
    heading: 'npm registry：套件從哪裡下載',
    body: 'npm 是 Node.js 預設的套件管理員，會隨 Node.js 一併安裝。npm registry 是集中儲存與散佈 JavaScript 套件的平台。執行 `npm install <package>` 時，用戶端會從目前設定的 registry 下載套件。',
    official: '官方 registry：',
    npmmirror: 'npmmirror 鏡像：',
    tencent: '騰訊雲鏡像：',
    envBody: '環境變數 `NPM_CONFIG_REGISTRY` 可以暫時指定 registry；寫入終端機設定檔後會持續影響後續命令。Envis 透過這個變數提供視覺化的一鍵切換套件來源。',
  },
  packages: {
    heading: '本機套件、全域套件與模組解析',
    body: '專案相依套件會安裝在目前專案的 `node_modules/`。使用 `npm install -g <package>` 安裝的全域套件，其位置由 npm 的 prefix 設定決定。',
    macLinux: 'macOS / Linux 常見位置：',
    windows: 'Windows 常見位置：',
    nvm: '使用 nvm 時：',
    note: '不要把 npm 安裝位置與 Node.js 模組解析混為一談。一般的 import/require 會從目前目錄的 node_modules 開始，逐層往父目錄尋找，但預設不會搜尋全域 node_modules。全域安裝較適合提供命令列工具。',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX 與 PATH',
    body1: '環境變數 `NPM_CONFIG_PREFIX` 可以暫時指定 npm 全域安裝所使用的 prefix。macOS/Linux 的套件通常位於 `<prefix>/lib/node_modules/`，可執行檔連結位於 `<prefix>/bin/`；Windows 的套件位於 `<prefix>\\node_modules\\`，可執行檔位於 `<prefix>\\`。',
    body2: '改變 prefix 不會搬移 Node.js 本體。為了能直接在終端機呼叫全域套件提供的命令，macOS/Linux 需要將 `<prefix>/bin` 加入 PATH；Windows 則將 `<prefix>` 加入 PATH。透過 Envis 修改 prefix 時，這項 PATH 設定會自動完成。',
  },
  corepack: {
    heading: 'Corepack',
    body: 'Corepack 是隨部分 Node.js 版本提供的套件管理員代理工具，自 Node.js 16.9.0 開始引入。它讓專案透過 package.json 的 packageManager 欄位宣告 Yarn 或 pnpm 及其版本，再視需要準備正確版本，不必手動全域安裝。不同 Node.js 版本對 Corepack 的隨附與預設啟用狀態可能不同，使用前可執行 `corepack --version` 檢查。',
  },
}
