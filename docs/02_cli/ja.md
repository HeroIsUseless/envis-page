# Envis CLI コマンド

GUI に加えて、Envis はシェルから環境を有効化、確認、更新するための少数のターミナルコマンドを提供します。

引数なしで `envis` または `ev` を実行すると、デスクトップ GUI が起動します。CLI ブランチが実行されるのはサブコマンドが指定された場合だけです。

## コマンド一覧

| コマンド | 説明 |
| --- | --- |
| `envis use <name-or-id>` | 指定した環境を有効化します。環境 ID で先に一致を探し、次に環境名の完全一致で探します。有効化すると他の有効な環境は無効化されます。 |
| `envis list` / `envis ls` | すべての環境を一覧表示し、有効な環境に `*` を付けます。名前と ID の先頭 8 文字を表示します。 |
| `envis refresh` / `envis rs` | 現在のシェルで Envis の環境設定を更新します。コマンド自体は何も行わず、再読み込みはシェルのラッパーが実行します。 |
| `envis --help` / `envis -h` | ヘルプを表示します。 |
| `envis --version` / `envis -v` | 現在のバージョンを表示します。 |
| `envis --complete-use` | シェル補完用に、すべての環境名を 1 行に 1 つずつ出力する内部コマンド。 |

## エイリアスとショートカット

Envis はよく使うコマンドをいくつか短縮しています：

* `ev` は `envis` の短いエントリーポイント
* `ls` は `list` のエイリアス
* `rs` は `refresh` のエイリアス
* `-h` は `--help` の短縮形
* `-v` は `--version` の短縮形

これらの形式はすべて同等です：

```bash
envis list
ev list
envis ls
ev ls
```

## シェル統合

Envis が起動すると、シェルプロファイルの管理ブロックにコマンド、エイリアス、補完を書き込みます。新しいターミナルを開くと、`envis` と `ev` を直接使用でき、環境名を Tab で補完できます。

すでにターミナルを開いている間に環境が変更された場合は、そのシェルを次のコマンドで更新します：

```bash
envis refresh
```

コマンド自体は何も行いません。シェルのラッパーが正常終了を検知し、ターミナル設定を再読み込みして、現在のセッションに最新の環境変数と PATH を反映します。

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

CLI の使い方、利用可能なコマンド、使用例を表示します。

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

バージョンを表示します。例：

```text
Envis version <version>
```

## `envis use`

```bash
envis use my-project
envis use 2f4c7e91
ev use my-project
ev use 2f4c7e91
```

`use` には環境名または ID が必要です。引数を省略するとエラーが発生します：

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

成功すると有効化のメッセージを表示します。対象の環境が存在しない場合や切り替えに失敗した場合、コマンドはエラーで終了します。

切り替えに成功すると、Envis はその環境を最後に使用した環境として記録し、次回起動時に UI が復元できるようにします。

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

出力例：

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

`*` は有効な環境を示します。

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

このコマンドはシェル統合のために存在します。ラッパーが正常終了を確認すると、シェル設定を再読み込みし、現在のセッションが最新の環境変数と PATH を取得できるようにします。

## `envis --complete-use`

シェルの Tab 補完用の内部コマンド：

```bash
envis --complete-use
ev --complete-use
```

初期化に失敗してもエラーを表示せず、すべての環境名を 1 行に 1 つずつ出力します。
