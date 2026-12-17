# Envis 快速开始

只需几步，就能用 Envis 创建并运行一个隔离的开发环境。

## 1. 下载并安装

从官网或 [GitHub Releases](https://github.com/xopenbeta/envis-app/releases) 下载对应平台的安装包。安装完成后打开 Envis。

## 2. 创建环境

在首页点击新建环境，输入一个能说明用途的名称，例如 `demo-app`。环境代表一个独立的工作区，拥有自己的服务和版本。

## 3. 添加服务

进入环境后点击添加服务，选择服务类型和版本。比如添加 Node.js 20：

* 如果该版本还没有下载，Envis 会自动下载并安装；
* 安装完成后，服务会被加入当前环境并默认激活；
* 也可以稍后在服务面板里手动激活或停用它。

## 4. 激活环境并在终端使用

激活环境后，Envis 会把环境里的服务路径和变量写进 shell 配置块。新开一个终端，就能直接使用该环境里的 Node.js、mysql 等命令：

```bash
node -v
npm -v
```

对于需要在后台持续运行的服务（例如 MySQL、Redis、Nginx），在服务面板里点击启动、停止或重启即可。

## 下一步

* [Envis 使用介绍](/blog/envis-intro/)：理解环境和服务的概念，以及完整的使用流程。
* [Envis CLI 命令](/blog/cli-commands/)：在终端里切换和查看环境。
* [Envis 模块原理](/blog/modules/)：了解 Envis 的实现方式和设计取舍。
