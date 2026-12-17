import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js and its release lines',
    body: 'Node.js is a JavaScript runtime built on Chrome’s V8 engine. It is widely used for web tooling, server applications, and automation. The official site normally offers both LTS and Current release lines.',
    ltsBody: 'Long Term Support releases prioritize stability and security updates and are the recommended choice for production. Envis only provides LTS releases.',
    currentBody: 'Current delivers new features sooner, updates more frequently, has a shorter lifetime, and may require more compatibility work. It is best for evaluation and testing.',
    note: 'The Node.js release schedule can change. Choose releases by the LTS status and maintenance dates on the official Releases page rather than relying on version-number parity alone.',
    schedule: 'Under the announced plan, Node.js 27 ends the odd/even distinction between Current and LTS. One major release is planned each April, with major numbers aligned to years: Node.js 27 in 2027, Node.js 28 in 2028, and so on. Always confirm the final status against the official schedule.',
  },
  releases: {
    heading: 'From Node.js 14 to 26',
    intro: 'Envis provides Node.js 14 through the latest supported LTS release. Older releases are omitted because of low usage. These are the notable capabilities in each major line.',
    items: [
      { date: 'April 2020', detail: 'Added optional chaining (?.) and nullish coalescing (??), with substantially improved ES module support and no need for the --experimental-modules flag.' },
      { date: 'April 2021', detail: 'Added official Apple Silicon builds and introduced Corepack for managing package managers such as Yarn and pnpm.' },
      { date: 'April 2022', detail: 'Included the Undici-based Fetch API and Web Streams API, encouraged the node: protocol for built-ins, and moved to OpenSSL 3.0.' },
      { date: 'April 2023', detail: 'Stabilized the test runner, added Single Executable Applications (SEA), and enabled Fetch and WASI by default.' },
      { date: 'April 2024', detail: 'Added support for require() of synchronous ESM, stabilized Watch Mode (--watch), introduced a WebSocket client, and upgraded to V8 12.4.' },
      { date: 'May 2025', detail: 'Included OpenSSL 3.5, supported import attributes for JSON modules, expanded the test runner, and upgraded to V8 13.x.' },
      { date: 'May 2026', detail: 'Continued with a newer V8 generation and JavaScript language features while removing deprecated APIs. Consult the official release notes for exact features and stability levels.' },
    ],
    appleTitle: 'Node.js 14 on Apple Silicon',
    appleBody: 'Node.js 14 has no official macOS ARM64 build, so Envis provides the x64 build. On an Apple Silicon Mac, run an x64 Terminal through Rosetta 2: open Finder → Applications → Utilities, open Get Info for Terminal, enable “Open using Rosetta,” and relaunch Terminal. Envis displays a compatibility warning when it detects this combination.',
  },
  registry: {
    heading: 'npm registry: where packages come from',
    body: 'npm is the default package manager installed with Node.js. The npm registry is a central service for distributing JavaScript packages. When you run `npm install <package>`, the client downloads packages from the configured registry.',
    official: 'Official registry: ',
    npmmirror: 'npmmirror: ',
    tencent: 'Tencent Cloud mirror: ',
    envBody: 'The environment variable `NPM_CONFIG_REGISTRY` temporarily selects a registry. Setting it in your shell profile makes it apply to later commands. Envis uses this variable to provide one-click registry switching.',
  },
  packages: {
    heading: 'Local packages, global packages, and module resolution',
    body: 'Project dependencies are installed in the current project’s `node_modules/`. Packages installed with `npm install -g <package>` go to a global location determined by npm’s prefix setting.',
    macLinux: 'Common macOS/Linux location: ',
    windows: 'Common Windows location: ',
    nvm: 'With nvm: ',
    note: 'Do not confuse npm installation locations with Node.js module resolution. A normal import/require searches node_modules from the current directory upward through parent directories, but it does not search global node_modules by default. Global installs are mainly useful for command-line tools.',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX and PATH',
    body1: 'The environment variable `NPM_CONFIG_PREFIX` temporarily changes the prefix used for global npm installs. On macOS/Linux, packages normally go under `<prefix>/lib/node_modules/` and executable links go under `<prefix>/bin/`. On Windows, packages go under `<prefix>\\node_modules\\` and executables go directly under `<prefix>\\`.',
    body2: 'Changing the prefix does not move the Node.js runtime. To invoke globally installed commands directly, add `<prefix>/bin` to PATH on macOS/Linux, or add `<prefix>` on Windows. Envis updates PATH automatically when you change the prefix visually.',
  },
  corepack: {
    heading: 'Corepack',
    body: 'Corepack is a package-manager proxy distributed with some Node.js releases and was introduced in Node.js 16.9.0. A project can declare Yarn or pnpm and its version through the packageManager field in package.json, and Corepack prepares that version without a manual global install. Bundling and default activation vary by Node.js release, so check it with `corepack --version` before relying on it.',
  },
}
