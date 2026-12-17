import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Node.js バージョン、npm、Corepack 完全ガイド',
    description: 'LTS か Current かの選択から、各メジャーバージョンの機能、npm registry、グローバル prefix、Corepack まで。Node.js 環境管理の実践的な全体像を解説します。',
    lede: 'リリースサイクル、主要なランタイム機能、そして npm パッケージが実際にどこへ保存されるのかを理解しましょう。',
    keywords: ['Node.js バージョン', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Envis クイックスタート',
    description: 'Envis のインストールから最初の環境の作成、サービスの追加までの入門ガイド。',
    lede: 'インストール、環境の作成、サービスの追加の 3 ステップで Envis を使い始めましょう。',
    keywords: ['Envis クイックスタート', 'Envis チュートリアル', '環境管理', '新しい環境'],
  },
  'envis-intro': {
    title: 'Envis の使い方',
    description: 'Envis とは何か、どんな課題を解決するのか、そして環境・サービス・有効化の仕組みを解説します。',
    lede: '再現可能な環境を通じて開発ツールをインストールし、組み合わせ、切り替える：Envis のコアコンセプトと典型的なワークフローを紹介します。',
    keywords: ['Envis ガイド', 'Envis チュートリアル', '開発環境管理', '環境分離', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Envis CLI コマンド',
    description: 'envis use、list、refresh などのコマンドの完全なターミナル利用法、エイリアス、使用例。',
    lede: 'GUI の枠を超えて、いくつかのターミナルコマンドで Envis 環境を切り替え、確認しましょう。',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', 'ターミナルコマンド'],
  },
  modules: {
    title: 'Envis の仕組み',
    description: '環境分離とサービスのライフサイクルから CLI と IPC まで：Envis がどのように組み立てられているかを紹介します。',
    lede: 'Envis が環境・サービス・サービスデータをどうモデル化しているか、シェルでの有効化の仕組み、そして Rust コア・GUI・CLI がどう分担しているかを解説します。',
    keywords: ['Envis アーキテクチャ', '環境分離', 'Tauri', 'Rust', 'CLI', 'モジュール'],
  },
}
