# Envis 使用介绍

Envis 是一款开源免费的跨平台开发环境管理器。它把开发工具的下载、安装、配置、版本切换和启停收进一个地方，让每个项目都拥有一套独立、可复现的环境。

![Envis 界面](./1.jpg)

## Envis 解决什么问题

* 新项目搭环境麻烦：下载困难、配置繁琐、依赖冲突，常常要照着文档拼一串命令。
* 多项目切换麻烦：项目 A 需要 Node.js 14、Java 8、MySQL，项目 B 需要 Node.js 20、Java 11、MariaDB，每次切项目都要重新改一遍环境。

Envis 的做法是引入「环境」和「服务」两个概念：一个环境里可以有若干服务，激活环境时，环境下的所有服务会一起生效。

## 核心概念

**环境（Environment）** 是面向项目的工作区。每个环境有自己的服务组合、版本和数据，激活它不会影响其他环境。

**服务（Service）** 是环境里的一个工具或运行时，例如 Node.js、Java、Python、MySQL、Redis、Nginx。服务分成两类：

* **可运行服务**：可以直接在 Envis 里启动、停止和重启，例如 MySQL、PostgreSQL、Redis、Nginx。
* **工具链服务**：安装并配置后，主要在终端里使用，例如 Node.js、Java、Python、Rust、Go。

## 基本使用流程

### 1. 创建环境

打开 Envis，在首页点击新建环境，为它取一个能看懂用途的名字。不同项目最好使用不同的环境；同一套项目也可以共用同一个环境。

![创建环境](./2.jpg)

### 2. 添加服务

进入环境后点击添加服务，选择服务类型和版本。例如为这个项目添加一个 Node.js 服务：

![创建服务](./3.jpg)

如果该版本还没有下载，Envis 会自动下载、解压并完成安装，然后把服务加入当前环境。安装完成后服务默认处于激活状态，也可以在服务面板里单独开启或关闭激活。

![激活服务](./4.jpg)

### 3. 配置服务

进入服务面板后，可以可视化地修改版本、仓库地址、安装前缀、端口、数据目录和启动参数等。以 Node.js 为例，可以一键切换 npm 源，也可以设置 npm 的全局安装前缀；Envis 会把对应的 PATH 一并配置好。

Node.js 14 没有官方的 macOS ARM64 构建，在 Apple Silicon Mac 上 Envis 会给出兼容性提示。此时需要通过 Rosetta 2 运行 x64 终端，具体做法见《Node.js 版本、npm 与 Corepack 完整指南》。

### 4. 切换环境

在环境列表里点击激活，即可切换到目标环境。Envis 会把当前环境记录为最近使用环境，并默认停用其他已激活环境，避免两套环境同时抢占 PATH。也可以在设置里修改这两个行为。

## 激活时发生了什么

Envis 不会常驻修改全局 PATH，而是维护终端配置文件里的一个托管块（例如 `~/.zshrc`、`~/.bash_profile`，Windows 上是 PowerShell 配置或 `envis_autorun.cmd`）。块以 `# BEGIN Envis Environment Block` 开始、以 `# END Envis Environment Block` 结束。

激活环境时，Envis 会重写这个块，把当前环境所有服务的可执行文件目录加入 PATH，并写入需要的环境变量、别名和工作目录。停用环境时则清空块中的环境内容，但保留 Envis 的基础命令配置。已经打开的终端需要重新加载配置（新开终端，或执行 `envis refresh`）才会拿到新的环境。

这部分的具体实现见《Envis 模块原理》。

## 软件从哪里下载

Envis 使用自己维护的软件源。每个服务的安装包由 GitHub Actions 自动构建，并发布到对应的 GitHub Release（例如 `nodejs-archive`、`python-archive`）。因此即使某个旧版本官网已经不再提供，只要软件源里还保留着，就可以在 Envis 里安装。

下载时会尝试多个候选地址，失败后自动换下一个。部分服务还提供国内镜像（如 Node.js 的阿里云、清华镜像）。下载、校验和解压由 core 的下载管理器统一处理，前端只展示进度。

## 导出与分享环境

环境支持导出为可移植的配置：只包含仓库/镜像地址、服务类型和版本这类跨机器有意义的信息，本地路径、数据目录和数据库密码不会写进去。团队成员导入后可以得到相同的软件组合，再按自己的机器完成初始化和启动。

## 支持的服务

目前覆盖常见的语言、数据库、服务器和开发工具，包括 Node.js、Python、Java、Rust、Go、PHP、C# / .NET、NASM、MySQL、MariaDB、PostgreSQL、MongoDB、Redis、Nginx、Apache、Dnsmasq，以及自定义服务和 Hosts 管理。

接下来可以继续阅读 [Envis CLI 命令](/blog/cli-commands/) 和 [Envis 模块原理](/blog/modules/)。
