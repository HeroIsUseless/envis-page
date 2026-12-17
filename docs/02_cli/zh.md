# Envis CLI 命令

除了图形界面之外，Envis 还提供了一组终端命令，方便在 shell 里激活、查看和刷新环境。

如果直接运行 `envis` 或 `ev` 而不带参数，程序会继续按桌面应用方式启动 GUI；只有带上命令参数时，才会走 CLI 分支。

## 命令总览

| 命令 | 说明 |
| --- | --- |
| `envis use <环境名或环境 ID>` | 激活指定环境。优先按环境 ID 精确匹配，找不到时再按环境名称精确匹配；激活时会停用其他已激活环境。 |
| `envis list` / `envis ls` | 列出所有环境，并用 `*` 标记当前激活的环境。显示环境名称和环境 ID 的前 8 位。 |
| `envis refresh` / `envis rs` | 刷新当前 shell 中的 Envis 环境配置。命令本体不做额外操作，重新加载由 shell wrapper 完成。 |
| `envis --help` / `envis -h` | 输出帮助信息。 |
| `envis --version` / `envis -v` | 输出当前版本号。 |
| `envis --complete-use` | 内部命令，输出所有环境名称（每行一个），供 shell 自动补全使用。 |

## 别名与简写

Envis 对高频命令做了简化：

* `ev` 是 `envis` 的简化入口
* `ls` 是 `list` 的别名
* `rs` 是 `refresh` 的别名
* `-h` 是 `--help` 的简写
* `-v` 是 `--version` 的简写

因此下面这些写法是等价的：

```bash
envis list
ev list
envis ls
ev ls
```

## shell 集成

Envis 启动时会把自己的命令、别名和补全写入 shell 配置中的托管块。打开新终端后可以直接使用 `envis` 和 `ev`，也可以用 Tab 补全环境名称。

如果已经打开的终端里执行了修改环境的操作，但当前终端仍然使用旧的环境变量，可以执行：

```bash
envis refresh
```

命令本身是 no-op；shell wrapper 检测到它成功退出后，会立刻重新加载终端配置。

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

会输出 CLI 的用法、可用命令和示例。

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

会输出当前版本号，格式类似：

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

`use` 必须显式提供环境名或环境 ID；缺少参数会直接报错并提示：

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

执行成功后会输出“正在激活环境”和“成功激活环境”的提示；如果目标环境不存在或切换失败，命令会报错退出。

环境切换成功后，Envis 会把当前环境记录为“最近使用环境”，以便 UI 下次启动时恢复状态。

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

示例输出：

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

其中 `*` 表示该环境当前处于激活状态。

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

这个命令主要给 shell 集成使用。当 shell wrapper 检测到它成功退出后，会自动重新加载终端配置，让当前会话立即拿到最新的环境变量和 PATH。

## `envis --complete-use`

内部使用的隐式命令，用于 shell tab 补全：

```bash
envis --complete-use
ev --complete-use
```

它会静默输出所有环境名称，每行一个；初始化失败时也不会主动打印错误信息。
