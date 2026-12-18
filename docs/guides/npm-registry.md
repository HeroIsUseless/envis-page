npm downloads packages from a **registry** and installs global packages under a **prefix**. Both settings are configurable, and both can change where your tools come from or where they live. This guide shows how to inspect and change them.

## What the npm registry is

The registry is the service npm talks to when it resolves and downloads packages. The public default is:

```text
https://registry.npmjs.org
```

Mirrors and private registries implement the same API. Common public mirrors include:

- npmmirror: `https://registry.npmmirror.com`
- Tencent Cloud: `https://mirrors.cloud.tencent.com/npm/`

A registry changes where packages are downloaded from. It does not change the Node.js runtime.

## Check and change the registry

```bash
npm config get registry
npm config set registry https://registry.npmjs.org/
```

You can also set it only for one command:

```bash
npm install --registry=https://registry.npmmirror.com
```

Or via environment variables:

```bash
export NPM_CONFIG_REGISTRY=https://registry.npmmirror.com
```

On Windows PowerShell:

```powershell
$env:NPM_CONFIG_REGISTRY = "https://registry.npmmirror.com"
```

The environment variable is useful for a terminal session or a CI job. Envis uses this variable when you switch the npm source from the Node.js service panel, so the setting applies to terminals opened in that environment.

### Where npm reads configuration

npm merges several sources. Common locations, from highest priority to lowest, include command-line flags, environment variables, the project `.npmrc`, the user `.npmrc`, and the global `npmrc`. The practical check is always the same:

```bash
npm config get registry
```

You can also list the effective configuration:

```bash
npm config list
```

## Local packages and the global prefix

A normal project install goes into the project's local `node_modules/`:

```bash
npm install
```

A global install goes somewhere else. Its location is controlled by the npm prefix:

```bash
npm config get prefix
npm root -g
```

On macOS and Linux, global packages usually live under:

```text
<prefix>/lib/node_modules/
```

and global executables are linked under:

```text
<prefix>/bin/
```

On Windows, packages usually live under:

```text
<prefix>\node_modules\
```

and executables are placed directly under:

```text
<prefix>\
```

Set the prefix for a session with:

```bash
export NPM_CONFIG_PREFIX="$HOME/.npm-global"
```

After changing the prefix, make sure the executable directory is on `PATH`. For the example above, add `$HOME/.npm-global/bin` on macOS/Linux. Envis configures the matching `PATH` entries when you change the prefix in the Node.js service panel.

## Global packages and module resolution

Do not expect `import` or `require` to search global `node_modules` by default. Node.js resolves modules from the current directory upward through parent `node_modules` folders. Global installs are mainly used to provide command-line tools, such as linters, generators, or package-manager shims.

If a project needs a package at runtime, install it locally and record it in `package.json`. Use `npm install --global` for tools you want to invoke from the terminal.

## Verify the setup

```bash
npm config get registry
npm config get prefix
npm root -g
which my-cli
```

On Windows, replace `which` with `where`. If a command is still not found, compare the `PATH` entry with the prefix and open a new terminal so the shell picks up the change.

For the wider runtime picture, read [Node.js versions, npm, and Corepack](/en/blog/nodejs-versions/). For package-manager pinning, see the [Corepack guide](/guides/corepack/).
