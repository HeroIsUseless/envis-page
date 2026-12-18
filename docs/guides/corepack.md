Corepack is a small proxy that lets a project declare which package manager and version it expects. Instead of installing pnpm or Yarn globally, you enable Corepack and let it read the project's configuration.

## Is Corepack installed?

Node.js used to bundle Corepack, but **Node.js 25 and later no longer distribute it**. On Node.js 25+, install it yourself:

```bash
npm install --global corepack@latest
corepack --version
```

Older Node.js releases may already include it. Check with `corepack --version` before installing anything.

## Enable the shims

Enable the package managers you use:

```bash
corepack enable
# or just one:
corepack enable pnpm
corepack enable yarn
```

This creates small shims next to the active Node.js binary. When you run `pnpm` or `yarn`, Corepack reads the project's `packageManager` field, downloads the pinned version if needed, and runs it.

To remove the shims:

```bash
corepack disable
```

## Pin a package manager in package.json

Add a `packageManager` field to the project root:

```json
{
  "packageManager": "pnpm@10.0.0"
}
```

The field tells Corepack which manager and version to use. A common workflow is to let Corepack update both the field and local cache:

```bash
corepack use pnpm@latest
```

Commit `packageManager` so everyone on the project resolves the same version. You do not need a global pnpm install for the project to work.

## Check what the shim will run

```bash
pnpm --version
corepack pnpm --version
```

The first command goes through the Corepack shim. The second invokes Corepack explicitly and is useful when debugging PATH or shim problems.

## Corepack in Envis environments

Envis can keep a different Node.js version in every environment. Because Corepack shims live next to the active Node.js binary, enable Corepack while that environment is active:

```bash
envis use my-project
node -v
corepack --version
corepack enable pnpm
```

That way the shim belongs to this environment's Node.js rather than a global installation. If another environment uses a different Node.js version, enable Corepack there as well.

## Practical notes

- Corepack is marked experimental by Node.js. Pin your package manager and review changes after upgrading Corepack.
- Corepack downloads package-manager versions from the npm registry. Registry and proxy settings affect it too; see [npm registry and global prefix](/guides/npm-registry/).
- If `corepack enable` fails after installing Node.js 25 or later, install Corepack first with `npm install --global corepack@latest`.
- To keep the environment reproducible, commit `packageManager` and the lockfile.

For the runtime side of this setup, see [Node.js versions, npm, and Corepack](/en/blog/nodejs-versions/). For the official specification, see the [Node.js Corepack documentation](https://nodejs.org/api/corepack.html).
