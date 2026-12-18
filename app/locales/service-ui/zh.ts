import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: '服务',
  hubMetaTitle: '服务',
  hubMetaDescription:
    'Envis 可在 macOS、Windows 和 Linux 上安装、配置并隔离的运行时、数据库、服务器与本地工具。',
  hubTitle: 'Envis 可以管理的服务',
  hubLede:
    'Envis 会安装、配置并隔离项目所需的运行时、数据库、服务器与本地工具。选择一项服务，即可查看其面板管理哪些内容，以及它如何融入环境。',
  hubRunnableTitle: '可运行的服务',
  hubRunnableDescription:
    '可运行的服务可以从 Envis 启动、停止和重启。它们在环境内拥有各自的数据目录、端口和配置。',
  hubToolchainTitle: '工具链服务',
  hubToolchainDescription:
    '工具链服务由 Envis 安装和配置，但不作为守护进程运行。启用环境时，会将其可执行文件加入终端的 PATH，并导出相关的环境变量。',
  hubCategories: {
    Languages: '编程语言',
    Databases: '数据库',
    Servers: '服务器',
    'Custom & tools': '自定义与工具',
  },
  hubResources: '更多资源',
  serviceKindLabels: {
    Runnable: '可运行',
    Toolchain: '工具链',
  },
  service: '服务',
  category: '分类',
  type: '类型',
  updated: '更新时间',
  whatEnvisManages: 'Envis 管理的内容',
  configuration: '配置',
  gettingStarted: '开始使用',
  notes: '注意事项',
  faq: '常见问题',
  furtherReading: '延伸阅读',
  relatedServices: '相关服务',
  allServices: '全部服务',
  versionDownloads: '旧版本下载',
  allVersionDownloads: '全部版本下载',
  docs: 'Envis 文档',
  guides: 'Envis 指南',
  corepackGuide: 'Corepack 指南',
  npmGuide: 'npm registry 指南',
}
