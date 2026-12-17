# Envis CLI Commands

Besides the GUI, Envis provides a small set of terminal commands for activating, inspecting, and refreshing environments from your shell.

Running `envis` or `ev` with no arguments still launches the desktop GUI. The CLI branch only runs when a subcommand is supplied.

## Command overview

| Command | Description |
| --- | --- |
| `envis use <name-or-id>` | Activates the given environment. Matches by environment ID first, then by exact environment name; activation deactivates other active environments. |
| `envis list` / `envis ls` | Lists all environments and marks the active one with `*`. Shows the name and the first 8 characters of the ID. |
| `envis refresh` / `envis rs` | Refreshes Envis environment configuration in the current shell. The command itself is a no-op; the shell wrapper performs the reload. |
| `envis --help` / `envis -h` | Prints help. |
| `envis --version` / `envis -v` | Prints the current version. |
| `envis --complete-use` | Internal command that prints all environment names, one per line, for shell completion. |

## Aliases and shortcuts

Envis shortens a few frequently used commands:

* `ev` is a shorter entry point for `envis`
* `ls` is an alias for `list`
* `rs` is an alias for `refresh`
* `-h` is short for `--help`
* `-v` is short for `--version`

These forms are all equivalent:

```bash
envis list
ev list
envis ls
ev ls
```

## Shell integration

When Envis starts, it writes its commands, aliases, and completion into a managed block in your shell profile. After opening a new terminal you can use `envis` and `ev` directly, and Tab-complete environment names.

If an environment was changed while a terminal was already open, refresh that shell with:

```bash
envis refresh
```

The command itself is a no-op. The shell wrapper notices the successful exit and reloads the terminal configuration so the current session gets the latest environment variables and PATH.

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

Prints CLI usage, available commands, and examples.

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

Prints the version, for example:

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

`use` requires an environment name or ID. Missing the argument produces an error:

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

On success it prints activation messages. If the target environment does not exist or switching fails, the command exits with an error.

After a successful switch, Envis records the environment as the most recently used one so the UI can restore it on the next start.

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

Example output:

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

The `*` marks the active environment.

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

This command exists for shell integration. When the wrapper sees it exit successfully, it reloads the shell configuration so the current session picks up the latest environment variables and PATH.

## `envis --complete-use`

An internal command used for shell tab completion:

```bash
envis --complete-use
ev --complete-use
```

It silently prints all environment names, one per line, and does not print errors if initialization fails.
