# Envis CLI 命令

除了圖形介面之外，Envis 還提供一組終端機命令，方便在 shell 中啟用、查看與重新載入環境。

如果直接執行 `envis` 或 `ev` 而不帶參數，程式仍會照常啟動桌面 GUI；只有帶上命令參數時，才會進入 CLI 分支。

## 命令總覽

| 命令 | 說明 |
| --- | --- |
| `envis use <環境名稱或環境 ID>` | 啟用指定環境。優先以環境 ID 精確比對，找不到時再以環境名稱精確比對；啟用時會停用其他已啟用的環境。 |
| `envis list` / `envis ls` | 列出所有環境，並用 `*` 標記目前啟用的環境。顯示環境名稱與環境 ID 的前 8 個字元。 |
| `envis refresh` / `envis rs` | 重新載入目前 shell 中的 Envis 環境設定。命令本身不會執行額外操作，重新載入由 shell wrapper 完成。 |
| `envis --help` / `envis -h` | 輸出說明資訊。 |
| `envis --version` / `envis -v` | 輸出目前版本號。 |
| `envis --complete-use` | 內部命令，輸出所有環境名稱（每行一個），供 shell 自動補全使用。 |

## 別名與簡寫

Envis 為常用命令提供簡化寫法：

* `ev` 是 `envis` 的簡化入口
* `ls` 是 `list` 的別名
* `rs` 是 `refresh` 的別名
* `-h` 是 `--help` 的簡寫
* `-v` 是 `--version` 的簡寫

因此下列寫法彼此等價：

```bash
envis list
ev list
envis ls
ev ls
```

## shell 整合

Envis 啟動時會把自己的命令、別名與補全寫入 shell 設定檔中的受管理區塊。開啟新的終端機後即可直接使用 `envis` 與 `ev`，也可以用 Tab 補全環境名稱。

如果在已經開啟的終端機中執行過修改環境的操作，但終端機仍使用舊的環境變數，可以執行：

```bash
envis refresh
```

命令本身是 no-op；shell wrapper 偵測到它成功結束後，會立刻重新載入終端機設定。

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

會輸出 CLI 的用法、可用命令與範例。

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

會輸出目前版本號，格式類似：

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

`use` 必須明確提供環境名稱或環境 ID；缺少參數會直接報錯並提示：

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

執行成功後會輸出「正在啟用環境」與「成功啟用環境」的提示；如果目標環境不存在或切換失敗，命令會報錯結束。

環境切換成功後，Envis 會把目前環境記錄為「最近使用的環境」，以便 UI 下次啟動時恢復狀態。

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

範例輸出：

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

其中 `*` 表示該環境目前處於啟用狀態。

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

這個命令主要用於 shell 整合。當 shell wrapper 偵測到它成功結束後，會自動重新載入終端機設定，讓目前的工作階段立即取得最新的環境變數與 PATH。

## `envis --complete-use`

內部使用的隱藏命令，用於 shell 的 Tab 補全：

```bash
envis --complete-use
ev --complete-use
```

它會靜默輸出所有環境名稱，每行一個；初始化失敗時也不會主動列印錯誤訊息。
