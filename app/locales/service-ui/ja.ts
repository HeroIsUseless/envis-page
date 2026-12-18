import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: "サービス",
  hubMetaTitle: "サービス",
  hubMetaDescription:
    "Envis が macOS、Windows、Linux でインストール、設定、分離できるランタイム、データベース、サーバー、ローカルツール。",
  hubTitle: "Envis で管理できるサービス",
  hubLede:
    "Envis は、プロジェクトに必要なランタイム、データベース、サーバー、ローカルツールをインストール、設定、分離します。サービスを選ぶと、そのパネルが管理する内容と、環境にどのように組み込まれるかを確認できます。",
  hubRunnableTitle: "実行可能なサービス",
  hubRunnableDescription:
    "実行可能なサービスは、Envis から開始、停止、再起動できます。それぞれ独自のデータディレクトリ、ポート、設定を環境内に保持します。",
  hubToolchainTitle: "ツールチェーンサービス",
  hubToolchainDescription:
    "ツールチェーンサービスは Envis によってインストール、設定されますが、デーモンとしては実行されません。環境を有効にすると、そのバイナリがターミナルの PATH に追加され、関連する環境変数がエクスポートされます。",
  hubCategories: {
    Languages: "言語",
    Databases: "データベース",
    Servers: "サーバー",
    'Custom & tools': "カスタムとツール",
  },
  hubResources: "その他のリソース",
  serviceKindLabels: {
    Runnable: "実行可能",
    Toolchain: "ツールチェーン",
  },
  service: "サービス",
  category: "カテゴリ",
  type: "タイプ",
  updated: "更新日",
  whatEnvisManages: "Envis が管理する内容",
  configuration: "設定",
  gettingStarted: "はじめに",
  notes: "補足",
  faq: "よくある質問",
  furtherReading: "関連資料",
  relatedServices: "関連サービス",
  allServices: "すべてのサービス",
  versionDownloads: "旧バージョンのダウンロード",
  allVersionDownloads: "すべてのバージョンのダウンロード",
  docs: "Envis ドキュメント",
  guides: "Envis ガイド",
  corepackGuide: "Corepack ガイド",
  npmGuide: "npm registry ガイド",
}
