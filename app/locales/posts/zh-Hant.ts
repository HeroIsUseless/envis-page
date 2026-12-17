import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Node.js 版本、npm 與 Corepack 完整指南',
    description: '從 LTS 與 Current 的選擇，到各主要版本特性、npm registry、全域 prefix 與 Corepack，一次釐清 Node.js 環境管理。',
    lede: '理解版本發佈節奏、關鍵執行環境能力，以及 npm 套件究竟會被下載到哪裡。',
    keywords: ['Node.js 版本', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Envis 快速開始',
    description: '下載安裝 Envis、建立第一個環境、新增服務並啟動的入門指南。',
    lede: '三步上手 Envis：安裝、建立環境、新增並啟動服務。',
    keywords: ['Envis 快速開始', 'Envis 教學', '環境管理', '新增環境'],
  },
  'envis-intro': {
    title: 'Envis 使用介紹',
    description: '了解 Envis 是什麼、解決哪些問題，以及環境、服務與啟用機制的運作方式。',
    lede: '透過可重現的環境來安裝、組合與切換開發工具：認識 Envis 的核心概念與典型使用流程。',
    keywords: ['Envis 使用介紹', 'Envis 教學', '開發環境管理', '環境隔離', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Envis CLI 命令',
    description: 'envis use、list、refresh 等命令的完整終端機用法、別名與範例。',
    lede: '在圖形介面之外，用幾條終端機命令快速切換與查看 Envis 環境。',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', '終端機命令'],
  },
  modules: {
    title: 'Envis 模組原理',
    description: '從環境隔離、服務生命週期到 CLI 與 IPC：拆解 Envis 的模組設計與運作機制。',
    lede: '理解 Envis 如何用「環境 → 服務 → 服務資料」組織隔離、如何透過 shell 設定區塊切換環境，以及 Rust 核心、前端與 CLI 的分工。',
    keywords: ['Envis 模組', 'Envis 原理', '環境隔離', 'Tauri', 'Rust', 'CLI'],
  },
}
