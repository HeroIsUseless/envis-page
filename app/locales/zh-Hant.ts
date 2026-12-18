import type { Translations } from './zh'

export const zhHant: Translations = {
  seo: {
    title: "Envis - 更智慧的環境管理工具",
    description: "一款跨平台環境管理工具，讓開發環境切換像呼吸一樣自然。支援一鍵安裝、環境隔離、設定匯出，安全可靠。支援 10+ 種開發服務。",
    ogTitle: "Envis - 更智慧的環境管理工具",
    ogDescription: "一款跨平台環境管理工具，讓開發環境切換像呼吸一樣自然。支援一鍵安裝、環境隔離、設定匯出。",
    keywords: ["環境管理", "開發工具", "macOS", "Windows", "Linux", "跨平台", "版本管理", "Node.js", "Python", "Go", "Docker", "開發環境", "環境隔離", "設定管理"]
  },
  nav: {
    github: "GitHub",
    blog: "部落格",
    docs: "文件",
    download: "下載"
  },
  hero: {
    badge: "如果喜歡 Envis，去 GitHub 按個 Star",
    title: "你是否在安裝開發環境的時候\n感覺到痛苦？",
    subtitle: "Envis：一款跨平台環境管理工具，讓開發環境的安裝／切換像呼吸一樣自然",
    downloadBtn: "立即下載",
    sourceBtn: "檢視原始碼"
  },
  stats: {
    services: "支援服務",
    crossPlatform: "跨平台",
    platformSupport: "全平台支援",
    openSource: "開源",
    license: "GPL-3.0 授權條款"
  },
  why: {
    title: "為什麼選擇 Envis",
    description: "Envis 把安裝、隔離、切換與共享串成一個完整的工作流程。即使同時維護多套技術堆疊，環境依然清晰、可控、隨時可重現。",
    items: [
      { title: "快速安裝", desc: "服務、版本與相依套件依需求安裝，不再翻文件拼湊指令。", metric: "一鍵", label: "完成安裝" },
      { title: "切換環境", desc: "每個專案獨立保存版本組合，舊專案與新技術堆疊互不干擾。", metric: "0", label: "全域污染" },
      { title: "設定集中", desc: "執行狀態、系統資源與服務設定集中呈現，問題更容易定位。", metric: "10+", label: "服務統一管理" },
      { title: "分享環境", desc: "匯出完整的環境設定，在新裝置或團隊成員電腦上快速重現。", metric: "1 份", label: "設定跨裝置" }
    ]
  },
  features: {
    title: "核心特性",
    oneClickInstall: {
      title: "一鍵安裝",
      desc: "自動下載、設定、啟動服務程式"
    },
    isolation: {
      title: "環境隔離",
      desc: "多專案環境完全獨立，互不干擾"
    },
    export: {
      title: "設定匯出",
      desc: "支援一鍵匯出匯入環境設定"
    },
    secure: {
      title: "安全可靠",
      desc: "在本機執行，資料完全由你掌控"
    }
  },
  quickStart: {
    title: "快速開始",
    step1: {
      title: "建立",
      desc: "新增環境"
    },
    step2: {
      title: "設定",
      desc: "服務設定"
    },
    step3: {
      title: "執行",
      desc: "一鍵啟動"
    }
  },
  scenarios: {
    title: "使用情境",
    rapid: {
      title: "極速環境建置",
      desc: "開發新專案時，建置環境往往是最難的一環：下載困難、設定繁瑣、相依套件出錯。這時候就可以用 Envis 一鍵下載安裝服務程式，告別繁瑣的手動設定與相依套件排錯，讓專案立即進入可執行狀態"
    },
    switch: {
      title: "多專案無縫切換",
      desc: "多專案開發時，專案 A 需要 Node 14、Java 8、MySQL，而另一個專案需要 Node 20、Java 11、MariaDB，每次切換專案開發都要先切換一整串環境，相當麻煩；用 Envis 就能一鍵切換環境，輕鬆切換複雜的專案相依性。"
    },
    team: {
      title: "團隊環境標準化",
      desc: "每台電腦都要設定一遍環境，相當麻煩。Envis 支援匯出匯入環境設定，一鍵建置完全相同的環境，讓專案穩定執行。擺脫「在我電腦上可以執行」的困擾，確保所有團隊成員擁有一致的開發環境，保障專案在不同裝置上的穩定執行。"
    }
  },
  showcase: {
    eyebrow: "介面",
    title: "一套介面管好每個專案的開發環境",
    description: "不必在安裝程式、終端機、設定檔與系統設定之間來回切換。Envis 把環境的完整生命週期收進一個清晰的工作區。",
    items: [
      {
        number: "01",
        title: "為專案建立獨立環境",
        desc: "用一個名稱建立專屬工作區。每個專案擁有自己的服務組合與版本，不污染系統，也不影響其他專案。",
        image: "/docs/01_main/2.jpg",
        alt: "在 Envis 中建立新的隔離開發環境"
      },
      {
        number: "02",
        title: "依需求選擇服務與版本",
        desc: "從程式語言、資料庫到伺服器，依專案實際需求組合服務。已安裝的版本可以直接沿用，缺少的版本隨用隨下載。",
        image: "/docs/01_main/3.jpg",
        alt: "在 Envis 中選擇 Node.js 服務版本"
      },
      {
        number: "03",
        title: "細節設定依然完全可控",
        desc: "Registry、安裝前綴與執行參數都能個別設定。Envis 簡化重複工作，但不會藏起開發者真正需要的控制權。",
        image: "/docs/01_main/4.jpg",
        alt: "在 Envis 中設定 Node.js 環境參數"
      }
    ]
  },
  workflow: {
    eyebrow: "流程",
    title: "環境管理本就該這麼直接",
    description: "把高頻但容易出錯的環境操作，變成看得見、可重複使用、可搬移的四步流程。",
    items: [
      { title: "建立", desc: "依專案建立隔離工作區，不再弄亂全域環境。" },
      { title: "組合", desc: "自由新增語言、資料庫、伺服器與自訂服務。" },
      { title: "切換", desc: "保留多套版本設定，切換專案時一步到位。" },
      { title: "遷移", desc: "匯出完整設定，讓新裝置與團隊成員快速重現。" }
    ]
  },
  capabilities: {
    eyebrow: "能力",
    title: "為真實開發場景準備的細節",
    description: "從日常切換到團隊協作，常用能力都在同一個本機工具裡。",
    items: [
      { title: "多版本共存", desc: "同一服務保留多個版本，依環境獨立啟用。" },
      { title: "服務狀態總覽", desc: "執行、停止與安裝狀態一眼可見。" },
      { title: "系統資源監控", desc: "集中查看 CPU、記憶體、磁碟與網路狀態。" },
      { title: "快捷指令", desc: "把專案目錄、編輯器與常用指令放進環境。" },
      { title: "自訂服務", desc: "內建清單之外，也能接入自己的工具鏈。" },
      { title: "Hosts 管理", desc: "專案網域設定隨環境一起管理與切換。" },
      { title: "設定匯入匯出", desc: "重現環境不再依賴零散的口頭說明。" },
      { title: "本機優先", desc: "設定與專案資料留在裝置中，由你掌控。" }
    ]
  },
  audience: {
    eyebrow: "適用對象",
    title: "一個人更省事，一個團隊更一致",
    items: [
      { title: "多專案開發者", desc: "同時維護新舊專案，不再手動切換一長串相依套件。" },
      { title: "全端與獨立開發者", desc: "在一個介面組合前端、後端、資料庫與本機服務。" },
      { title: "研發團隊", desc: "共享可重現的環境設定，減少新人上手與協作成本。" }
    ]
  },
  faq: {
    eyebrow: "常見問題",
    title: "開始之前，你可能還想知道",
    items: [
      { question: "Envis 是免費的嗎？", answer: "是。Envis 是依 GPL-3.0 授權條款發布的開源專案，你可以免費下載和使用。" },
      { question: "支援哪些作業系統？", answer: "Envis 以 macOS、Windows 與 Linux 為目標建置。目前本頁面提供 macOS 通用安裝檔，其他平台版本請關注 GitHub Releases。" },
      { question: "它會修改我的全域環境嗎？", answer: "Envis 的核心目標是讓不同專案的服務與版本彼此隔離，盡量減少對系統全域環境的影響。" },
      { question: "可以管理哪些服務？", answer: "目前涵蓋常見程式語言、資料庫、伺服器、Hosts 與自訂服務，並會持續擴充。" },
      { question: "團隊如何使用 Envis？", answer: "將專案環境設定匯出並交給團隊成員匯入，即可更快建立一致的開發環境。" }
    ]
  },
  finalCta: {
    eyebrow: "開源 · 本機優先 · 跨平台",
    title: "把時間留給程式碼，而不是環境設定",
    description: "下載 Envis，建立你的第一個可重複使用的開發環境。",
    download: "下載 macOS 版",
    release: "查看 GitHub Releases"
  },
  footer: {
    copyright: "© 2025 Envis",
    openSource: "開源專案",
    github: "GitHub"
  },
  ui: {
    mainNav: "主導覽",
    footer: "頁尾",
    home: "首頁",
    blog: "部落格",
    docs: "文件",
    backToHome: "返回首頁",
    backToEnvisHome: "返回 Envis 首頁",
    allArticles: "全部文章",
    tutorial: "教學",
    article: "技術文章",
    tutorials: "教學",
    articles: "技術文章",
    blogEyebrow: "Envis Dev Notes",
    blogHeroTitle: "理解工具，也理解工具背後的系統",
    blogHeroDescription: "關於開發環境、執行環境、套件管理器與 Envis 實務的教學與技術文章。",
    blogTitle: "Envis 開發者部落格",
    blogDescription: "Envis 開發者部落格：分享開發環境、執行環境、套件管理器與工程實務，記錄 Envis 的設計思路、使用教學與版本更新。",
    articleCount: "{n} 篇",
    readTime: "約 {n} 分鐘",
    themeLight: "淺色",
    themeDark: "深色",
    switchToLight: "切換為淺色模式",
    switchToDark: "切換為深色模式",
    switchLanguage: "切換語言",
    language: "語言",
    docsEyebrow: "文件",
    docsTitle: "Envis 文件",
    docsDescription: "從安裝到原理：了解 Envis 的使用方法、命令列與模組設計。"
  }
}
