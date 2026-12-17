# How Envis Works

This article opens up the internals of Envis: how environments are isolated, how services are installed and activated, and what the CLI and frontend each own. The goal is to make it easy to know where to look when reading the source or debugging a problem.

## Layers

Envis is a Rust core with a thin frontend. The frontend never touches the filesystem or spawns processes directly; privileged operations go through typed IPC wrappers into Tauri commands, and the core does the work.

```text
┌─────────────────────────────────────────────────────────┐
│ React UI        src/pc/**   ·   src/mobile/**           │
│   Jotai state · i18next · Tailwind tokens · Radix UI    │
├─────────────────────────────────────────────────────────┤
│ IPC layer       src/pc/ipc/** (typed invoke wrappers)   │
├─────────────────────────────────────────────────────────┤
│ Tauri commands  src-tauri/crates/envis-gui/**           │
│   windows · tray · updater · dialogs · processes        │
├─────────────────────────────────────────────────────────┤
│ envis-core      src-tauri/crates/envis-core/**          │
│   manager/** · services/** · builders/** · types/**     │
└─────────────────────────────────────────────────────────┘
```

The CLI is a fourth entry point: `envis-cli` inspects command-line arguments before the GUI starts, initializes only the managers it needs, and exits. `envis use` and activation in the GUI share the same core logic.

## Core data model

Three layers model the data:

* **Environment**: one environment, with its name, ID, ordering, timestamps, and so on.
* **ServiceData**: one concrete service instance in an environment, holding the service type, version, status, and configurable metadata (registry, port, paths, and more).
* **Service**: the implementation for a service type, responsible for downloading, installing, configuring, starting, and stopping, plus the data operations its panel needs.

The relationship is roughly `Environment → ServiceData → Service`. A service only knows how to operate programs of its type; an environment only stores its own service data. Managers connect the two so they do not reference each other circularly.

## Environment isolation

Isolation happens in two places:

1. **Program files are stored once per service type and version**: `<envisFolder>/services/<serviceType>/<version>/`. Several environments can reuse the same version without downloading it again.
2. **Each environment owns its service data**: `<envisFolder>/envs/<environmentId>/<serviceType>/<version>/` contains `service.json` plus that environment's data directory, logs, and configuration. Deleting an environment does not affect others or leave shared state behind.

The default `<envisFolder>` is `.envis` under the user's home directory, and it can be moved to another disk in settings.

## Activation and the managed shell block

Switching environments is ultimately about changing the environment variables and PATH that the terminal sees. Envis's `ShellManager` maintains a marked block in `~/.zshrc`, `~/.bash_profile`, or the PowerShell profile / `envis_autorun.cmd` on Windows:

```text
# BEGIN Envis Environment Block
...
# END Envis Environment Block
```

When an environment is activated, the core regenerates the block with PATH entries, environment variables, aliases, and working directories for every service in the environment. It also writes the `envis` / `ev` commands, shell functions, and completion scripts. Deactivation removes only the environment content and keeps Envis's own command setup.

Because the block has fixed start and end markers, Envis can safely rewrite it repeatedly without guessing at the rest of your shell profile. That is also why legacy markers written by older versions are still recognized and migrated.

## Service modules

Service types are defined in the `types` module of `envis-core`, and each service has its own module — `nodejs`, `python`, `mysql`, `redis`, and so on. They implement a shared `ServiceLifecycle` trait and expose service-specific data operations for their panels.

Each service module is responsible for:

* constructing download URLs and candidate mirrors;
* downloading, extracting, verifying, and installing;
* deriving installed versions, running state, and availability;
* generating start/stop commands and configuration files;
* providing the service-specific data operations the frontend calls.

**Installation state is derived.** The core decides which versions are installed and which services are running from the program directories on disk, service data, and probes. It is not stored in the frontend. So even if a folder is edited outside the UI, reopening the app still shows the true state.

## Downloads and the software source

The software source is maintained in separate GitHub repositories (for example `nodejs-archive` and `python-archive`). GitHub Actions builds archives for each version and uploads them to GitHub Releases.

The download manager handles these tasks:

* preparing several candidate URLs per package and falling back in order;
* supporting proxy settings and concurrent downloads;
* reporting progress, speed, cancellation, and errors;
* extracting into `services/` when a download completes.

Some services prefer regional mirrors. Node.js, for example, tries Aliyun and TUNA addresses before falling back to the official source.

## Configuration and import/export

Application settings are persisted to `.envis.json` by `AppConfigManager`: envisFolder, proxy mode, whether to activate the last used environment on startup, whether activating an environment deactivates others, whether to stop all services on exit, the terminal program, and more. UI-level preferences such as theme, language, and AI provider stay in frontend local storage.

Environment export keeps only information that is meaningful across machines: service type, version, registry/mirror URLs, and similar fields. Local paths, data directories, database passwords, and fields that only make sense after initialization are excluded. Import only creates the environment and its ServiceData; it does not trigger downloads or initialization. Teammates therefore still initialize services on their own machines.

## Frontend

The desktop and mobile clients share design tokens and base components but have separate entry points:

* **Desktop**: React + Vite, Tauri 2 shell, Jotai state, Radix UI primitives, i18next.
* **Mobile**: an Android terminal client that connects to your own host, reusing the design system and release process.

Pages call the core through commands wrapped in `src/pc/ipc`. A page's state usually comes from a combination of commands; the core returns structured results and the frontend only renders them.

## The CLI/GUI boundary

`envis-cli` is a separate crate, so the command line does not pull in Tauri. It does three things:

1. parse arguments;
2. initialize AppConfigManager / EnvironmentManager / ShellManager only as needed;
3. call a handler to print or change environment state.

`envis list` therefore does not start the desktop app, and `envis use` can switch environments without opening the GUI. Both share the core's state files and shell block format, so after switching from either side, the other sees the same environment.

## Why it is designed this way

* **Keep complex operations in the core**: the GUI, CLI, and future clients share one set of rules, so nothing diverges into “works in the UI, not on the command line”.
* **States are derived**: disk contents and service data are the source of truth; the frontend only displays the result.
* **Isolation first**: each environment keeps its own services and data, and switching or deleting leaves as little residue as possible.
* **Shareable without leaking local data**: import/export focuses on reproducible software combinations.
