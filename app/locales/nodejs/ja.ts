import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js とリリースライン',
    body: 'Node.js は Chrome の V8 エンジン上に構築された JavaScript ランタイムです。Web ツール、サーバーアプリケーション、自動化などで広く使われています。公式サイトでは通常、LTS と Current の 2 つのリリースラインが提供されています。',
    ltsBody: 'Long Term Support（長期サポート）リリースは安定性とセキュリティ更新を重視しており、本番環境に推奨されます。Envis は LTS リリースのみを提供します。',
    currentBody: 'Current は新機能をより早く提供しますが、更新が頻繁でライフサイクルが短く、互換性への対応が必要になる場合があります。評価やテストに適しています。',
    note: 'Node.js のリリーススケジュールは変更される可能性があります。バージョン番号の偶奇だけに頼らず、公式の Releases ページに記載された LTS ステータスとメンテナンス期限に基づいてリリースを選択してください。',
    schedule: '発表済みの計画では、Node.js 27 以降、Current と LTS を区別する奇数・偶数の区別がなくなります。毎年 4 月に 1 つのメジャーリリースが予定され、メジャー番号は年と対応します：2027 年に Node.js 27、2028 年に Node.js 28、以降も同様です。最終的なステータスは必ず公式スケジュールで確認してください。',
  },
  releases: {
    heading: 'Node.js 14 から 26 まで',
    intro: 'Envis は Node.js 14 から最新のサポート対象 LTS リリースまでを提供しています。使用率が低いため、より古いリリースは省いています。各メジャーラインの注目すべき機能は次のとおりです。',
    items: [
      { date: '2020 年 4 月', detail: 'オプショナルチェーン（?.）と Null 合体演算子（??）を追加。ES モジュールのサポートが大幅に改善され、--experimental-modules フラグが不要になりました。' },
      { date: '2021 年 4 月', detail: '公式の Apple Silicon ビルドを追加し、Yarn や pnpm などのパッケージマネージャーを管理する Corepack を導入しました。' },
      { date: '2022 年 4 月', detail: 'Undici ベースの Fetch API と Web Streams API を組み込み、node: プロトコルによる組み込みモジュールの参照を推奨し、OpenSSL 3.0 に移行しました。' },
      { date: '2023 年 4 月', detail: 'テストランナーを安定化し、Single Executable Applications（SEA）を追加、Fetch と WASI をデフォルトで有効にしました。' },
      { date: '2024 年 4 月', detail: '同期 ESM の require() をサポートし、Watch Mode（--watch）を安定化、WebSocket クライアントを導入し、V8 12.4 にアップグレードしました。' },
      { date: '2025 年 5 月', detail: 'OpenSSL 3.5 を組み込み、JSON モジュールの import attributes をサポートし、テストランナーを拡充し、V8 13.x にアップグレードしました。' },
      { date: '2026 年 5 月', detail: '新しい V8 世代と JavaScript 言語機能を引き続き取り込み、非推奨 API を削除しました。正確な機能と安定性レベルについては、公式リリースノートを参照してください。' },
    ],
    appleTitle: 'Apple Silicon 上の Node.js 14',
    appleBody: 'Node.js 14 には公式の macOS ARM64 ビルドがないため、Envis は x64 ビルドを提供しています。Apple Silicon Mac では、Rosetta 2 経由で x64 のターミナルを実行してください：Finder → アプリケーション → ユーティリティ を開き、ターミナルの「情報を見る」を開いて「Rosetta を使用して開く」を有効にし、ターミナルを再起動します。Envis はこの組み合わせを検出すると互換性の警告を表示します。',
  },
  registry: {
    heading: 'npm registry：パッケージはどこから来るのか',
    body: 'npm は Node.js とともにインストールされるデフォルトのパッケージマネージャーです。npm registry は JavaScript パッケージを配布する中央サービスです。`npm install <package>` を実行すると、クライアントは設定された registry からパッケージをダウンロードします。',
    official: '公式 registry：',
    npmmirror: 'npmmirror：',
    tencent: 'Tencent Cloud ミラー：',
    envBody: '環境変数 `NPM_CONFIG_REGISTRY` は一時的に registry を選択します。シェルプロファイルに設定すると、以降のコマンドにも適用されます。Envis はこの変数を使って、ワンクリックでの registry 切り替えを提供します。',
  },
  packages: {
    heading: 'ローカルパッケージ、グローバルパッケージ、モジュール解決',
    body: 'プロジェクトの依存関係は現在のプロジェクトの `node_modules/` にインストールされます。`npm install -g <package>` でインストールされたパッケージは、npm の prefix 設定によって決まるグローバルな場所に置かれます。',
    macLinux: '一般的な macOS/Linux の場所：',
    windows: '一般的な Windows の場所：',
    nvm: 'nvm を使用する場合：',
    note: 'npm のインストール場所と Node.js のモジュール解決を混同しないでください。通常の import/require は現在のディレクトリから親ディレクトリへと node_modules を検索しますが、デフォルトではグローバルの node_modules を検索しません。グローバルインストールは主にコマンドラインツールに便利です。',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX と PATH',
    body1: '環境変数 `NPM_CONFIG_PREFIX` は、npm のグローバルインストールに使われる prefix を一時的に変更します。macOS/Linux では、パッケージは通常 `<prefix>/lib/node_modules/` に、実行ファイルのリンクは `<prefix>/bin/` に置かれます。Windows では、パッケージは `<prefix>\\node_modules\\` に、実行ファイルは `<prefix>\\` に直接置かれます。',
    body2: 'prefix を変更しても Node.js のランタイム本体は移動しません。グローバルにインストールされたコマンドを直接呼び出すには、macOS/Linux では `<prefix>/bin` を PATH に追加し、Windows では `<prefix>` を追加します。Envis で prefix を視覚的に変更すると、PATH の更新は自動で行われます。',
  },
  corepack: {
    heading: 'Corepack',
    body: 'Corepack は一部の Node.js リリースに同梱されているパッケージマネージャーのプロキシで、Node.js 16.9.0 で導入されました。プロジェクトは package.json の packageManager フィールドで Yarn や pnpm とそのバージョンを宣言でき、Corepack は手動でグローバルインストールしなくてもそのバージョンを準備します。同梱状況やデフォルトの有効化状態は Node.js のリリースによって異なるため、依存する前に `corepack --version` で確認してください。',
  },
}
