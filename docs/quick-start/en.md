# Envis Quick Start

A few steps are all it takes to create and run an isolated development environment with Envis.

## 1. Download and install

Download the installer for your platform from this site or from [GitHub Releases](https://github.com/xopenbeta/envis-app/releases), then open Envis.

## 2. Create an environment

On the home page, create an environment and give it a name that describes its purpose, such as `demo-app`. An environment is an isolated workspace with its own services and versions.

## 3. Add a service

Open the environment, add a service, and choose its type and version. For example, add Node.js 20:

* If that version is not downloaded yet, Envis downloads and installs it automatically.
* After installation, the service is added to the environment and activated by default.
* You can also activate or deactivate it later from the service panel.

## 4. Activate and use it in the terminal

Activating the environment writes its service paths and variables into the managed shell block. Open a new terminal and its Node.js, mysql, and other commands are ready to use:

```bash
node -v
npm -v
```

For services that should keep running in the background, such as MySQL, Redis, and Nginx, use the start, stop, and restart buttons in the service panel.

## Next steps

* [Using Envis](/blog/envis-intro/): understand environments and services, plus the complete workflow.
* [Envis CLI Commands](/blog/cli-commands/): switch and inspect environments from the terminal.
* [How Envis Works](/blog/modules/): learn how Envis is implemented and why.
