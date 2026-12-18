# Using Envis

Envis is a free, open-source, cross-platform development environment manager. It brings downloading, installing, configuring, switching versions, and starting or stopping developer tools into one place, so every project gets an isolated and reproducible environment.

![Envis interface](./1.jpg)

## What Envis solves

* Setting up a new project is painful: downloads fail, configuration is fiddly, dependencies conflict, and you end up stitching commands together from documentation.
* Switching between projects is painful: project A needs Node.js 14, Java 8, and MySQL, while project B needs Node.js 20, Java 11, and MariaDB. Every switch means reconfiguring the environment.

Envis introduces two concepts: **environments** and **services**. An environment can contain several services, and activating the environment makes all of its services available together.

## Core concepts

An **environment** is a workspace for a project. It owns its own set of services, versions, and data, and activating it does not affect other environments.

A **service** is a tool or runtime inside an environment, such as Node.js, Java, Python, MySQL, Redis, or Nginx. Services fall into two groups:

* **Runnable services** can be started, stopped, and restarted directly in Envis, for example MySQL, PostgreSQL, Redis, and Nginx.
* **Toolchain services** are installed and configured in Envis but used mainly from the terminal, for example Node.js, Java, Python, Rust, and Go.

## Basic workflow

### 1. Create an environment

Open Envis and create an environment from the home page. Give it a name that describes its purpose. Different projects should usually use different environments, while related projects can share one.

![Create an environment](./2.jpg)

### 2. Add a service

Open the environment and add a service. Choose the service type and version. For example, add a Node.js service to this project:

![Add a service](./3.jpg)

If that version has not been downloaded yet, Envis downloads, extracts, and installs it automatically, then adds it to the current environment. New services are activated by default, and you can toggle activation from the service panel.

![Activate a service](./4.jpg)

### 3. Configure the service

From the service panel you can change the version, registry, install prefix, port, data directory, and startup options visually. For Node.js, for example, you can switch npm registries with one click and set the global install prefix; Envis configures the matching PATH entries as well.

Node.js 14 has no official macOS ARM64 build, and Envis shows a compatibility warning on Apple Silicon Macs. In that case run an x64 terminal through Rosetta 2. See the Node.js article for details.

### 4. Switch environments

Activate an environment from the list to switch to it. Envis records the environment as the most recently used one and, by default, deactivates other active environments so two sets of tools do not compete for PATH. Both behaviors can be changed in settings.

## What happens when you activate

Envis does not permanently edit your global PATH. Instead it maintains a managed block in your shell profile, such as `~/.zshrc` or `~/.bash_profile` on macOS/Linux, or the PowerShell profile / `envis_autorun.cmd` on Windows. The block starts with `# BEGIN Envis Environment Block` and ends with `# END Envis Environment Block`.

Activating an environment rewrites that block with the executable directories of all services in the environment, along with the required environment variables, aliases, and working directory. Deactivating clears the environment contents from the block while keeping Envis's own command setup. Terminals that are already open need to reload their configuration (open a new terminal or run `envis refresh`) before they see the new environment.

See [How Envis Works](/blog/modules/) for the implementation details.

## Where downloads come from

Envis maintains its own software source. Install packages for each service are built by GitHub Actions and published to dedicated GitHub Releases (for example `nodejs-archive` and `python-archive`). That means old versions that are no longer offered by the vendor can still be installed as long as the archive keeps them.

Downloads try several candidate URLs and fall back to the next one on failure. Some services also have regional mirrors, such as Aliyun and TUNA mirrors for Node.js. Downloading, verification, and extraction are handled by the core download manager; the frontend only displays progress.

## Exporting and sharing environments

Environments can be exported as portable configuration. Only information meaningful across machines is kept, such as repository/mirror URLs, service types, and versions; local paths, data directories, and database passwords are excluded. Teammates can import the file to get the same set of tools, then initialize and start them on their own machines.

## Supported services

Envis covers common languages, databases, servers, and developer tools, including Node.js, Python, Java, Rust, Go, PHP, C# / .NET, NASM, MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Nginx, Apache, Dnsmasq, custom services, and Hosts management.

Next, read [Envis CLI Commands](/blog/cli-commands/) and [How Envis Works](/blog/modules/).
