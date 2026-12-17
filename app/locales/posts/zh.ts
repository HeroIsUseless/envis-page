import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Node.js 版本、npm 与 Corepack 完整指南',
    description: '从 LTS 与 Current 的选择，到各大版本特性、npm registry、全局 prefix 和 Corepack，一次理清 Node.js 环境管理。',
    lede: '理解版本发布节奏、关键运行时能力，以及 npm 包究竟被下载到哪里。',
    keywords: ['Node.js 版本', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Envis 快速开始',
    description: '下载安装 Envis，创建第一个环境、添加服务并启动的入门指南。',
    lede: '三步上手 Envis：安装、创建环境、添加并启动服务。',
    keywords: ['Envis 快速开始', 'Envis 教程', '环境管理', '新建环境'],
  },
  'envis-intro': {
    title: 'Envis 使用介绍',
    description: '了解 Envis 是什么、解决什么问题，以及环境、服务与激活机制的工作方式。',
    lede: '通过一个可复现的环境来安装、组合和切换开发工具：认识 Envis 的核心概念和典型使用流程。',
    keywords: ['Envis 使用介绍', 'Envis 教程', '开发环境管理', '环境隔离', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Envis CLI 命令',
    description: 'envis use、list、refresh 等命令的完整终端用法、别名与示例。',
    lede: '在图形界面之外，用几条终端命令快速切换和查看 Envis 环境。',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', '终端命令'],
  },
  modules: {
    title: 'Envis 模块原理',
    description: '从环境隔离、服务生命周期到 CLI 与 IPC：拆解 Envis 的模块设计与运行机制。',
    lede: '理解 Envis 如何用「环境 → 服务 → 服务数据」组织隔离，如何通过 shell 配置块切换环境，以及 Rust 核心、前端与 CLI 的分工。',
    keywords: ['Envis 模块', 'Envis 原理', '环境隔离', 'Tauri', 'Rust', 'CLI'],
  },
}
