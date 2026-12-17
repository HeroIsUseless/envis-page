# Envis 快速開始

只需幾個步驟，就能用 Envis 建立並執行一個隔離的開發環境。

## 1. 下載並安裝

從官網或 [GitHub Releases](https://github.com/xopenbeta/envis-app/releases) 下載對應平台的安裝檔。安裝完成後開啟 Envis。

## 2. 建立環境

在首頁點選新增環境，輸入一個能說明用途的名稱，例如 `demo-app`。環境代表一個獨立的工作區，擁有自己的服務與版本。

## 3. 新增服務

進入環境後點選新增服務，選擇服務類型與版本。例如新增 Node.js 20：

* 如果該版本尚未下載，Envis 會自動下載並安裝；
* 安裝完成後，服務會加入目前環境並預設啟用；
* 也可以稍後在服務面板中手動啟用或停用。

## 4. 啟用環境並在終端機使用

啟用環境後，Envis 會把環境中的服務路徑與變數寫入 shell 設定區塊。開啟新的終端機，就能直接使用該環境中的 Node.js、mysql 等命令：

```bash
node -v
npm -v
```

對於需要持續在背景執行的服務（例如 MySQL、Redis、Nginx），在服務面板中點選啟動、停止或重新啟動即可。

## 下一步

* [Envis 使用介紹](/blog/envis-intro/)：理解環境與服務的概念，以及完整的使用流程。
* [Envis CLI 命令](/blog/cli-commands/)：在終端機中切換與查看環境。
* [Envis 模組原理](/blog/modules/)：了解 Envis 的實作方式與設計取捨。
