# Envis 使用介紹

Envis 是一款免費、開源的跨平台開發環境管理工具。它把開發工具的下載、安裝、設定、版本切換與啟動、停止集中在一處，讓每個專案都擁有一套獨立、可重現的環境。

![Envis 介面](./1.jpg)

## Envis 解決哪些問題

* 新專案建置環境很麻煩：下載困難、設定繁瑣、相依性衝突，常常要照著文件拼出一串命令。
* 多專案切換很麻煩：專案 A 需要 Node.js 14、Java 8、MySQL，專案 B 需要 Node.js 20、Java 11、MariaDB，每次切換專案都要重新調整一次環境。

Envis 的做法是引入「環境」與「服務」兩個概念：一個環境可以包含若干服務，啟用環境時，該環境下的所有服務會一起生效。

## 核心概念

**環境（Environment）** 是針對專案的工作區。每個環境都有自己的服務組合、版本與資料，啟用它不會影響其他環境。

**服務（Service）** 是環境中的一項工具或執行環境，例如 Node.js、Java、Python、MySQL、Redis、Nginx。服務分為兩類：

* **可執行服務**：可以直接在 Envis 中啟動、停止與重新啟動，例如 MySQL、PostgreSQL、Redis、Nginx。
* **工具鏈服務**：安裝並設定後，主要在終端機中使用，例如 Node.js、Java、Python、Rust、Go。

## 基本使用流程

### 1. 建立環境

開啟 Envis，在首頁點選新增環境，為它取一個能看出用途的名稱。不同專案最好使用不同的環境；同一組專案也可以共用同一個環境。

![建立環境](./2.jpg)

### 2. 新增服務

進入環境後點選新增服務，選擇服務類型與版本。例如為這個專案新增一個 Node.js 服務：

![新增服務](./3.jpg)

如果該版本尚未下載，Envis 會自動下載、解壓縮並完成安裝，然後把服務加入目前環境。安裝完成後，服務預設處於啟用狀態，也可以在服務面板中個別啟用或停用。

![啟用服務](./4.jpg)

### 3. 設定服務

進入服務面板後，可以透過介面修改版本、registry 位址、安裝前綴、連接埠、資料目錄與啟動參數等。以 Node.js 為例，可以一鍵切換 npm 來源，也可以設定 npm 的全域安裝前綴；Envis 會一併設定好對應的 PATH。

Node.js 14 沒有官方的 macOS ARM64 版本，在 Apple Silicon Mac 上 Envis 會顯示相容性提示。此時需要透過 Rosetta 2 執行 x64 終端機，具體做法請見《Node.js 版本、npm 與 Corepack 完整指南》。

### 4. 切換環境

在環境清單中點選啟用，即可切換到目標環境。Envis 會把目前環境記錄為最近使用的環境，並預設停用其他已啟用的環境，避免兩套環境同時爭用 PATH。也可以在設定中修改這兩項行為。

## 啟用時發生了什麼

Envis 不會持續修改全域 PATH，而是維護終端機設定檔中的一個受管理區塊（例如 `~/.zshrc`、`~/.bash_profile`，Windows 上則是 PowerShell 設定檔或 `envis_autorun.cmd`）。區塊以 `# BEGIN Envis Environment Block` 開始、以 `# END Envis Environment Block` 結束。

啟用環境時，Envis 會重寫這個區塊，把目前環境所有服務的可執行檔目錄加入 PATH，並寫入需要的環境變數、別名與工作目錄。停用環境時則清空區塊中的環境內容，但保留 Envis 的基礎命令設定。已經開啟的終端機需要重新載入設定（開啟新的終端機，或執行 `envis refresh`）才會取得新的環境。

這部分的具體實作請見《Envis 模組原理》。

## 軟體從哪裡下載

Envis 使用自行維護的軟體來源。每個服務的安裝檔由 GitHub Actions 自動建置，並發佈到對應的 GitHub Release（例如 `nodejs-archive`、`python-archive`）。因此即使某個舊版本官網已不再提供，只要軟體來源中仍有保留，就可以透過 Envis 安裝。

下載時會嘗試多個候選網址，失敗後自動改用下一個。部分服務還提供區域鏡像（例如 Node.js 的阿里雲、清華鏡像）。下載、驗證與解壓縮由 core 的下載管理員統一處理，前端只顯示進度。

## 匯出與分享環境

環境支援匯出為可攜的設定：只包含 registry／鏡像位址、服務類型與版本這類跨裝置有意義的資訊，本機路徑、資料目錄與資料庫密碼不會寫入。團隊成員匯入後可以取得相同的軟體組合，再依自己的裝置完成初始化與啟動。

## 支援的服務

目前涵蓋常見的語言、資料庫、伺服器與開發工具，包括 Node.js、Python、Java、Rust、Go、PHP、C# / .NET、NASM、MySQL、MariaDB、PostgreSQL、MongoDB、Redis、Nginx、Apache、Dnsmasq，以及自訂服務與 Hosts 管理。

接下來可以繼續閱讀 [Envis CLI 命令](/blog/cli-commands/) 與 [Envis 模組原理](/blog/modules/)。
