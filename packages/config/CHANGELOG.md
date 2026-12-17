# @verdaccio/config

## 8.4.3

### Patch Changes

- a0e295d: Fix a `TypeError` when the default configuration file is created with `XDG_CONFIG_HOME` set while `HOME` and `XDG_DATA_HOME` are undefined. The storage location is left at its default in that case.
- @verdaccio/core@8.4.3

## 8.4.2

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2

## 8.4.1

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1

## 8.4.0

### Minor Changes

- 7ab1032: Pass the new web UI options to the UI theme, so registries on 6.x can use them.
  
  The web UI gained options that only work when the server forwards them to the browser. `@verdaccio/middleware` now forwards `web.footer` (markdown that replaces the footer message), `web.poweredBy` (`false` hides the "Powered by" link, markdown replaces it), `web.help` (markdown that replaces the welcome card of an empty registry, with `{{registryUrl}}` filled in) and `web.showPackageListToolbar` (the filter, scope and sort bar above the home page package list). On this line the toolbar stays off unless `showPackageListToolbar: true` is set, so the home page looks as before after an upgrade. `bun` joins the default `web.pkgManagers` list (`yarn`, `pnpm`, `npm`, `bun`); registries that set `pkgManagers` keep their own list.
  
  The options take effect with a `@verdaccio/ui-theme` release that implements them. The default `config.yaml` documents them as comments; nothing changes for registries that do not set them.

### Patch Changes

- 2bda24a: Update runtime dependencies to their latest minor and patch releases, with no change in behaviour for 6.x.
  
  `@verdaccio/config` now uses `js-yaml` 5.5.0, `@verdaccio/tarball` uses `tar-stream` 3.2.2, `@verdaccio/url` uses `validator` 13.15.35 and `@verdaccio/logger-prettify` uses `dayjs` 1.11.23. `@verdaccio/test-helper` moves to `body-parser` 1.20.9, `fs-extra` 11.4.1 and `supertest` 7.3.1. No major versions were bumped. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- @verdaccio/core@8.4.0

## 8.3.3

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3

## 8.3.2

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2

## 8.3.1

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1

## 8.3.0

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0

## 8.2.2

### Patch Changes

- 02413f4: Add an opt-in cache for successful legacy AES token authentication. Enable it with `server.legacyAuthCache.enabled: true`; when enabled, the default TTL is 15 seconds and concurrent requests for the same legacy bearer token share the same in-flight authentication result.
- Updated dependencies [4c0b6ba]
  - @verdaccio/core@8.2.2

## 8.2.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1

## 8.2.0

### Minor Changes

- 75e9dfa: feat: upgrade to TypeScript 7 and dual ESM/CommonJS builds

  - Upgrade the workspace compiler to TypeScript 7.0.2 (native compiler); type
    declarations are now emitted with `tsc --emitDeclarationOnly`.
  - Replace the Babel build pipeline with Vite (rolldown) library builds via a
    shared `vite.lib.config.mjs`; every package now ships both ESM (`.mjs`) and
    CommonJS (`.js`) outputs with `exports` maps in `package.json`.
  - Sources adjusted for ESM compatibility (`__dirname`/`require` shims,
    type-only re-exports, extension-full deep imports).
  - The plugin loader now supports ESM plugins: `require()` first, then a dynamic
    `import()` fallback with entry-point resolution for directory-based plugins
    (aligned with the loader on the main branch).
  - BREAKING: Node.js 22 is now the minimum supported version (`engines.node`
    `>=22` in every package).
  - BREAKING: the deprecated AES legacy signature
    (`aesEncryptDeprecated`/`aesDecryptDeprecated`/`generateRandomSecretKeyDeprecated`)
    has been removed from `@verdaccio/signature` and `@verdaccio/auth` — it relied
    on `crypto.createCipher`/`createDecipher`, which no longer exist in Node.js 22.
    The `security.api.migrateToSecureLegacySignature` startup migration
    (regenerating legacy 64-character secrets) is retained.

### Patch Changes

- Updated dependencies [75e9dfa]
  - @verdaccio/core@8.2.0

## 8.1.4

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/core@8.1.4

## 8.1.3

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/core@8.1.3

## 8.1.2

### Patch Changes

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2

## 8.1.1

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/core@8.1.1

## 8.1.0

### Minor Changes

- a7bd788: Deprecate JavaScript config files. Loading a `.js` config now emits a `DeprecationWarning` — JS config support will be removed in the next major version. Migrate to YAML or use the `ConfigBuilder`.

### Patch Changes

- @verdaccio/core@8.1.0

## 8.0.0

### Minor Changes

- 6a4d6dd: feat: getListenAddress getConfigParsed methods
- 1ee9cae: feat(config): extend ConfigBuilder with methods for web, listen, https, publish, flags, notify, middlewares, filters, maxBodySize, userRateLimit, urlPrefix, and i18n

### Patch Changes

- 641b38c: feat: add package-filter plugin

  Backport the package-filter plugin from next-9 to the 8.x branch. This plugin implements the ManifestFilter interface to control which package versions are visible to consumers, supporting block/allow rules by scope, package name, version range, publish date, and minimum age.

- 0588605: chore: `keep_readmes` docs
- ba71932: chore(loader): fix types for plugin options
- a1a73e9: feat(logger): support redacting sensitive data
- 05f03b3: fix(config): avoid warning for multiple addresses
- bb478f2: chore: expose config utils
- b671a38: chore: add types for createConfigFolder
- 4adaa83: chore: fix typedocs warnings
- bf0e09a: fix: runtime dependency missing as explicit dependency
- 2fef671: chore(signature): remove duplicate code
- 3dd1959: fix: restore docker.yaml configuration file
- ca91b9a: fix: config builder `addLogger`
- 4296efb: fix: update dependencies
- Updated dependencies [64a7fc0]
- Updated dependencies [184632c]
- Updated dependencies [6a4d6dd]
- Updated dependencies [9509b63]
- Updated dependencies [f8a321f]
- Updated dependencies [13ff0d4]
- Updated dependencies [9350431]
- Updated dependencies [4296efb]
- Updated dependencies [df612fa]
- Updated dependencies [acb8a99]
- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0

## 8.0.0-next-8.38

### Minor Changes

- 1ee9cae: feat(config): extend ConfigBuilder with methods for web, listen, https, publish, flags, notify, middlewares, filters, maxBodySize, userRateLimit, urlPrefix, and i18n

### Patch Changes

- @verdaccio/core@8.0.0-next-8.38

## 8.0.0-next-8.37

### Patch Changes

- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37

## 8.0.0-next-8.36

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/core@8.0.0-next-8.36

## 8.0.0-next-8.35

### Patch Changes

- 641b38c: feat: add package-filter plugin

  Backport the package-filter plugin from next-9 to the 8.x branch. This plugin implements the ManifestFilter interface to control which package versions are visible to consumers, supporting block/allow rules by scope, package name, version range, publish date, and minimum age.

  - @verdaccio/core@8.0.0-next-8.35

## 8.0.0-next-8.34

### Patch Changes

- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34

## 8.0.0-next-8.33

### Patch Changes

- 3dd1959: fix: restore docker.yaml configuration file
  - @verdaccio/core@8.0.0-next-8.33

## 8.0.0-next-8.32

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32

## 8.0.0-next-8.31

### Minor Changes

- b5eccfc: feat: remove rematch refactor ui

### Patch Changes

- @verdaccio/core@8.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/core@8.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- @verdaccio/core@8.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- 3aff890: chore(deps): api, auth, cli, config, url
- b24f513: chore(lint): switch rules from jest to vitest
  - @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- b671a38: chore: add types for createConfigFolder
  - @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- 05f03b3: fix(config): avoid warning for multiple addresses
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21

## 8.0.0-next-8.20

### Minor Changes

- 6a4d6dd: feat: getListenAddress getConfigParsed methods

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- a1a73e9: feat(logger): support redacting sensitive data
- Updated dependencies [6a4d6dd]
  - @verdaccio/core@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- 626ae6a: feat: web v1 login backend (experimental)
- 2fef671: chore(signature): remove duplicate code
- b19ddca: fix(config): server settings
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- bb478f2: chore: expose config utils
- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- b3fa5df: fix: uplink processing order
- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- bf0e09a: fix: runtime dependency missing as explicit dependency
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- 0588605: chore: `keep_readmes` docs
- ca91b9a: fix: config builder `addLogger`
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- ba71932: chore(loader): fix types for plugin options
- 4adaa83: chore: fix typedocs warnings
- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/core@8.0.0-next-8.3
- @verdaccio/utils@8.1.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support
- c9962fe: feat: forbidden user interface
- f047cc8: refactor: auth with legacy sign support
- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- 10dd81f: feat: complete overhaul of web user interface
- 6e764e3: feat: add support for npm owner
- 8c10a3e: chore: improve debug code and refactor code
- a99a4bb: fix config builder erroring when passed partial config
- a05a7d8: fix(config): test runs on Windows
- c31aec8: fix: typo in config docs regarding check_owners
- 4d96324: chore(config): increase test coverage
- Updated dependencies [47f61c6]
- Updated dependencies [6e764e3]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- 8c10a3e: chore: improve debug code and refactor code
- a05a7d8: fix(config): test runs on Windows
- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20
- @verdaccio/utils@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- c31aec8: fix: typo in config docs regarding check_owners
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- 10dd81f: feat: complete overhaul of web user interface
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- 6e764e3: feat: add support for npm owner
- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/core@7.0.0-next-7.16
- @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Minor Changes

- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/core@7.0.0-next-7.14
- @verdaccio/utils@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- a99a4bb: fix config builder erroring when passed partial config
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12

## 7.0.0-next-7.11

### Minor Changes

- c9962fe: feat: forbidden user interface

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11
- @verdaccio/utils@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- 4d96324: chore(config): increase test coverage
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6

## 7.0.0-next.5

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/utils@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/utils@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/utils@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/utils@7.0.0-next.0

## 6.0.0

### Major Changes

- 292c0a37f: feat!: replace deprecated request dependency by got

  This is a big refactoring of the core, fetching dependencies, improve code, more tests and better stability. This is essential for the next release, will take some time but would allow modularize more the core.

  ## Notes

  - Remove deprecated `request` by other `got`, retry improved, custom Agent ( got does not include it built-in)
  - Remove `async` dependency from storage (used by core) it was linked with proxy somehow safe to remove now
  - Refactor with promises instead callback wherever is possible
  - ~Document the API~
  - Improve testing, integration tests
  - Bugfix
  - Clean up old validations
  - Improve performance

  ## 💥 Breaking changes

  - Plugin API methods were callbacks based are returning promises, this will break current storage plugins, check documentation for upgrade.
  - Write Tarball, Read Tarball methods parameters change, a new set of options like `AbortController` signals are being provided to the `addAbortSignal` can be internally used with Streams when a request is aborted. eg: `addAbortSignal(signal, fs.createReadStream(pathName));`
  - `@verdaccio/streams` stream abort support is legacy is being deprecated removed
  - Remove AWS and Google Cloud packages for future refactoring [#2574](https://github.com/verdaccio/verdaccio/pull/2574).

- 459b6fa72: refactor: search v1 endpoint and local-database

  - refactor search `api v1` endpoint, improve performance
  - remove usage of `async` dependency https://github.com/verdaccio/verdaccio/issues/1225
  - refactor method storage class
  - create new module `core` to reduce the ammount of modules with utilities
  - use `undici` instead `node-fetch`
  - use `fastify` instead `express` for functional test

  ### Breaking changes

  - plugin storage API changes
  - remove old search endpoint (return 404)
  - filter local private packages at plugin level

  The storage api changes for methods `get`, `add`, `remove` as promise base. The `search` methods also changes and recieves a `query` object that contains all query params from the client.

  ```ts
  export interface IPluginStorage<T> extends IPlugin {
    add(name: string): Promise<void>;
    remove(name: string): Promise<void>;
    get(): Promise<any>;
    init(): Promise<void>;
    getSecret(): Promise<string>;
    setSecret(secret: string): Promise<any>;
    getPackageStorage(packageInfo: string): IPackageStorage;
    search(query: searchUtils.SearchQuery): Promise<searchUtils.SearchItem[]>;
    saveToken(token: Token): Promise<any>;
    deleteToken(user: string, tokenKey: string): Promise<any>;
    readTokens(filter: TokenFilter): Promise<Token[]>;
  }
  ```

- 9fc2e7961: feat(plugins): improve plugin loader

  ### Changes

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Avoid config collisions https://github.com/verdaccio/verdaccio/issues/928
  - https://github.com/verdaccio/verdaccio/issues/1394
  - `config.plugins` plugin path validations
  - Updated algorithm for plugin loader.
  - improved documentation (included dev)

  ## Features

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Custom prefix:

  ```
  // config.yaml
  server:
    pluginPrefix: mycompany
  middleware:
    audit:
        foo: 1
  ```

  This configuration will look up for `mycompany-audit` instead `Verdaccio-audit`.

  ## Breaking Changes

  ### sinopia plugins

  - `sinopia` fallback support is removed, but can be restored using `pluginPrefix`

  ### plugin filter

  - method rename `filter_metadata`->`filterMetadata`

  ### Plugin constructor does not merge configs anymore https://github.com/verdaccio/verdaccio/issues/928

  The plugin receives as first argument `config`, which represents the config of the plugin. Example:

  ```
  // config.yaml
  auth:
    plugin:
       foo: 1
       bar: 2

  export class Plugin<T> {
    public constructor(config: T, options: PluginOptions) {
      console.log(config);
      // {foo:1, bar: 2}
   }
  }
  ```

- 794af76c5: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

- 10aeb4f13: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- e367c3f1e: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

- 82cb0f2bf: feat!: config.logs throw an error, logging config not longer accept array or logs property

  ### 💥 Breaking change

  This is valid

  ```yaml
  log: { type: stdout, format: pretty, level: http }
  ```

  This is invalid

  ```yaml
  logs: { type: stdout, format: pretty, level: http }
  ```

  or

  ```yaml
  logs:
    - [{ type: stdout, format: pretty, level: http }]
  ```

- 8f43bf17d: feat: node api new structure based on promise

  ```js
  import { runServer } from "@verdaccio/node-api";
  // or
  import { runServer } from "verdaccio";

  const app = await runServer(); // default configuration
  const app = await runServer("./config/config.yaml");
  const app = await runServer({ configuration });
  app.listen(4000, (event) => {
    // do something
  });
  ```

  ### Breaking Change

  If you are using the node-api, the new structure is Promise based and less arguments.

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 1b217fd34: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

- d167f92e1: chore: rollback yaml dep support old nodejs versions
- ddb6a2239: feat: signature package
- b61f762d6: feat: add server rate limit protection to all request

  To modify custom values, use the server settings property.

  ```markdown
  server:

  ## https://www.npmjs.com/package/express-rate-limit#configuration-options

  rateLimit:
  windowMs: 1000
  max: 10000
  ```

  The values are intended to be high, if you want to improve security of your server consider
  using different values.

- d43894e8f: feat: rework web header for mobile, add new settings and raw manifest button

  ### New set of variables to hide features

  Add set of new variables that allow hide different parts of the UI, buttons, footer or download tarballs. _All are
  enabled by default_.

  ```yaml
  # login: true <-- already exist but worth the reminder
  # showInfo: true
  # showSettings: true
  # In combination with darkMode you can force specific theme
  # showThemeSwitch: true
  # showFooter: true
  # showSearch: true
  # showDownloadTarball: true
  ```

  > If you disable `showThemeSwitch` and force `darkMode: true` the local storage settings would be
  > ignored and force all themes to the one in the configuration file.

  Future could be extended to

  ### Raw button to display manifest package

  A new experimental feature (enabled by default), button named RAW to be able navigate on the package manifest directly on the ui, kudos to [react-json-view](https://www.npmjs.com/package/react-json-view) that allows an easy integration, not configurable yet until get more feedback.

  ```yaml
  showRaw: true
  ```

  #### Rework header buttons

  - The header has been rework, the mobile was not looking broken.
  - Removed info button in the header and moved to a dialog
  - Info dialog now contains more information about the project, license and the aid content for Ukrania now is inside of the info modal.
  - Separate settings and info to avoid collapse too much info (for mobile still need some work)

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- aa763baec: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

- 16e38df8a: feat: trustProxy property
- dc571aabd: feat: add forceEnhancedLegacySignature
- 62c24b632: feat: add passwordValidationRegex property
- d08fe29d9: feat(web): add a config item to web，let the developer can select whet……her enable the html cache
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

- 4b29d715b: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

- 45c03819e: refactor: render html middleware

### Patch Changes

- 679c19c1b: Respect the `changePassword` configuration flag to enable changing the password through the web API.

  > **Note**
  > This feature is still experimental and not fully supported in the default web application.

- 9718e0330: fix: build targets for 5x modules
- 1810ed0d8: Feature

  - add option to set storage from environment variable VERDACCIO_STORAGE_PATH

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1681

- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [292c0a37f]
- Updated dependencies [a1986e098]
- Updated dependencies [974cd8c19]
- Updated dependencies [a828271d6]
- Updated dependencies [ef88da3b4]
- Updated dependencies [43f32687c]
- Updated dependencies [a3a209b5e]
- Updated dependencies [459b6fa72]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [9718e0330]
- Updated dependencies [e367c3f1e]
- Updated dependencies [a1da11308]
- Updated dependencies [d2c65da9c]
- Updated dependencies [00d1d2a17]
- Updated dependencies [a610ef26b]
- Updated dependencies [648575aa4]
- Updated dependencies [b61f762d6]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [f859d2b1a]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [5167bb528]
- Updated dependencies [f86c31ed0]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [b849128de]
  - @verdaccio/core@6.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.76

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/utils@6.0.0-6-next.44

## 6.0.0-6-next.75

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/utils@6.0.0-6-next.43

## 6.0.0-6-next.74

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/utils@6.0.0-6-next.42

## 6.0.0-6-next.73

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/utils@6.0.0-6-next.41

## 6.0.0-6-next.72

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/utils@6.0.0-6-next.40

## 6.0.0-6-next.71

### Patch Changes

- 679c19c1b: Respect the `changePassword` configuration flag to enable changing the password through the web API.

  > **Note**
  > This feature is still experimental and not fully supported in the default web application.

  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.70

### Patch Changes

- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.69

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/utils@6.0.0-6-next.37

## 6.0.0-6-next.68

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/utils@6.0.0-6-next.36

## 6.0.0-6-next.67

### Minor Changes

- 16e38df8: feat: trustProxy property

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/utils@6.0.0-6-next.35

## 6.0.0-6-next.66

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.65

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/utils@6.0.0-6-next.33

## 6.0.0-6-next.64

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/utils@6.0.0-6-next.32

## 6.0.0-6-next.63

### Minor Changes

- ddb6a223: feat: signature package
- dc571aab: feat: add forceEnhancedLegacySignature

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/utils@6.0.0-6-next.31

## 6.0.0-6-next.62

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.61

### Minor Changes

- d167f92e: chore: rollback yaml dep support old nodejs versions

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61
- @verdaccio/utils@6.0.0-6-next.29

## 6.0.0-6-next.60

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60
- @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.59

### Patch Changes

- @verdaccio/core@6.0.0-6-next.59
- @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.58

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/utils@6.0.0-6-next.26

## 6.0.0-6-next.57

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.56

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.56

## 6.0.0-6-next.55

### Patch Changes

- 9718e033: fix: build targets for 5x modules
- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/utils@6.0.0-6-next.23

## 6.0.0-6-next.54

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/utils@6.0.0-6-next.22

## 6.0.0-6-next.53

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.52

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.51

### Minor Changes

- 4b29d715: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.50

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.49

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.48

### Major Changes

- 9fc2e796: feat(plugins): improve plugin loader

  ### Changes

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Avoid config collisions https://github.com/verdaccio/verdaccio/issues/928
  - https://github.com/verdaccio/verdaccio/issues/1394
  - `config.plugins` plugin path validations
  - Updated algorithm for plugin loader.
  - improved documentation (included dev)

  ## Features

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Custom prefix:

  ```
  // config.yaml
  server:
    pluginPrefix: mycompany
  middleware:
    audit:
        foo: 1
  ```

  This configuration will look up for `mycompany-audit` instead `Verdaccio-audit`.

  ## Breaking Changes

  ### sinopia plugins

  - `sinopia` fallback support is removed, but can be restored using `pluginPrefix`

  ### plugin filter

  - method rename `filter_metadata`->`filterMetadata`

  ### Plugin constructor does not merge configs anymore https://github.com/verdaccio/verdaccio/issues/928

  The plugin receives as first argument `config`, which represents the config of the plugin. Example:

  ```
  // config.yaml
  auth:
    plugin:
       foo: 1
       bar: 2

  export class Plugin<T> {
    public constructor(config: T, options: PluginOptions) {
      console.log(config);
      // {foo:1, bar: 2}
   }
  }
  ```

### Minor Changes

- 62c24b63: feat: add passwordValidationRegex property

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/utils@6.0.0-6-next.16

## 6.0.0-6-next.47

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.17

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/utils@6.0.0-6-next.14

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/utils@6.0.0-6-next.13

## 6.0.0-6-next.15

### Major Changes

- 292c0a37: feat!: replace deprecated request dependency by got

  This is a big refactoring of the core, fetching dependencies, improve code, more tests and better stability. This is essential for the next release, will take some time but would allow modularize more the core.

  ## Notes

  - Remove deprecated `request` by other `got`, retry improved, custom Agent ( got does not include it built-in)
  - Remove `async` dependency from storage (used by core) it was linked with proxy somehow safe to remove now
  - Refactor with promises instead callback wherever is possible
  - ~Document the API~
  - Improve testing, integration tests
  - Bugfix
  - Clean up old validations
  - Improve performance

  ## 💥 Breaking changes

  - Plugin API methods were callbacks based are returning promises, this will break current storage plugins, check documentation for upgrade.
  - Write Tarball, Read Tarball methods parameters change, a new set of options like `AbortController` signals are being provided to the `addAbortSignal` can be internally used with Streams when a request is aborted. eg: `addAbortSignal(signal, fs.createReadStream(pathName));`
  - `@verdaccio/streams` stream abort support is legacy is being deprecated removed
  - Remove AWS and Google Cloud packages for future refactoring [#2574](https://github.com/verdaccio/verdaccio/pull/2574).

### Patch Changes

- Updated dependencies [292c0a37]
- Updated dependencies [a3a209b5]
- Updated dependencies [00d1d2a1]
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.14

### Minor Changes

- d43894e8: feat: rework web header for mobile, add new settings and raw manifest button

  ### New set of variables to hide features

  Add set of new variables that allow hide different parts of the UI, buttons, footer or download tarballs. _All are
  enabled by default_.

  ```yaml
  # login: true <-- already exist but worth the reminder
  # showInfo: true
  # showSettings: true
  # In combination with darkMode you can force specific theme
  # showThemeSwitch: true
  # showFooter: true
  # showSearch: true
  # showDownloadTarball: true
  ```

  > If you disable `showThemeSwitch` and force `darkMode: true` the local storage settings would be
  > ignored and force all themes to the one in the configuration file.

  Future could be extended to

  ### Raw button to display manifest package

  A new experimental feature (enabled by default), button named RAW to be able navigate on the package manifest directly on the ui, kudos to [react-json-view](https://www.npmjs.com/package/react-json-view) that allows an easy integration, not configurable yet until get more feedback.

  ```yaml
  showRaw: true
  ```

  #### Rework header buttons

  - The header has been rework, the mobile was not looking broken.
  - Removed info button in the header and moved to a dialog
  - Info dialog now contains more information about the project, license and the aid content for Ukrania now is inside of the info modal.
  - Separate settings and info to avoid collapse too much info (for mobile still need some work)

- d08fe29d: feat(web): add a config item to web，let the developer can select whet……her enable the html cache

### Patch Changes

- @verdaccio/core@6.0.0-6-next.5

## 6.0.0-6-next.13

### Major Changes

- 82cb0f2b: feat!: config.logs throw an error, logging config not longer accept array or logs property

  ### 💥 Breaking change

  This is valid

  ```yaml
  log: { type: stdout, format: pretty, level: http }
  ```

  This is invalid

  ```yaml
  logs: { type: stdout, format: pretty, level: http }
  ```

  or

  ```yaml
  logs:
    - [{ type: stdout, format: pretty, level: http }]
  ```

### Minor Changes

- 5167bb52: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/utils@6.0.0-6-next.11

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/utils@6.0.0-6-next.8

## 6.0.0-6-next.9

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.8

### Major Changes

- 459b6fa7: refactor: search v1 endpoint and local-database

  - refactor search `api v1` endpoint, improve performance
  - remove usage of `async` dependency https://github.com/verdaccio/verdaccio/issues/1225
  - refactor method storage class
  - create new module `core` to reduce the ammount of modules with utilities
  - use `undici` instead `node-fetch`
  - use `fastify` instead `express` for functional test

  ### Breaking changes

  - plugin storage API changes
  - remove old search endpoint (return 404)
  - filter local private packages at plugin level

  The storage api changes for methods `get`, `add`, `remove` as promise base. The `search` methods also changes and recieves a `query` object that contains all query params from the client.

  ```ts
  export interface IPluginStorage<T> extends IPlugin {
    add(name: string): Promise<void>;
    remove(name: string): Promise<void>;
    get(): Promise<any>;
    init(): Promise<void>;
    getSecret(): Promise<string>;
    setSecret(secret: string): Promise<any>;
    getPackageStorage(packageInfo: string): IPackageStorage;
    search(query: searchUtils.SearchQuery): Promise<searchUtils.SearchItem[]>;
    saveToken(token: Token): Promise<any>;
    deleteToken(user: string, tokenKey: string): Promise<any>;
    readTokens(filter: TokenFilter): Promise<Token[]>;
  }
  ```

### Patch Changes

- Updated dependencies [459b6fa7]
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/utils@6.0.0-6-next.6

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5

## 6.0.0-6-next.6

### Minor Changes

- 1b217fd3: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

## 6.0.0-6-next.5

### Patch Changes

- 1810ed0d: Feature

  - add option to set storage from environment variable VERDACCIO_STORAGE_PATH

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1681

- Updated dependencies [648575aa]
  - @verdaccio/utils@6.0.0-6-next.4

## 6.0.0-6-next.4

### Major Changes

- 5c5057fc: feat: node api new structure based on promise

  ```js
  import { runServer } from "@verdaccio/node-api";
  // or
  import { runServer } from "verdaccio";

  const app = await runServer(); // default configuration
  const app = await runServer("./config/config.yaml");
  const app = await runServer({ configuration });
  app.listen(4000, (event) => {
    // do something
  });
  ```

  ### Breaking Change

  If you are using the node-api, the new structure is Promise based and less arguments.

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.3

## 5.0.0-alpha.2

### Minor Changes

- 54c58d1e: feat: add server rate limit protection to all request

  To modify custom values, use the server settings property.

  ```markdown
  server:

  ## https://www.npmjs.com/package/express-rate-limit#configuration-options

  rateLimit:
  windowMs: 1000
  max: 10000
  ```

  The values are intended to be high, if you want to improve security of your server consider
  using different values.

### Patch Changes

- Updated dependencies [54c58d1e]
  - @verdaccio/commons-api@10.0.0-alpha.2
  - @verdaccio/utils@5.0.0-alpha.2

## 5.0.0-alpha.1

### Major Changes

- d87fa026: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- da1ee9c8: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

### Minor Changes

- 26b494cb: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

### Patch Changes

- b57b4338: Enable prerelease mode with **changesets**
- 31af0164: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [d87fa026]
- Updated dependencies [da1ee9c8]
- Updated dependencies [26b494cb]
- Updated dependencies [b57b4338]
- Updated dependencies [31af0164]
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1

## 5.0.0-alpha.1

### Major Changes

- d87fa0268: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- da1ee9c82: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

### Minor Changes

- 26b494cbd: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

### Patch Changes

- b57b43388: Enable prerelease mode with **changesets**
- 31af01641: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [d87fa0268]
- Updated dependencies [da1ee9c82]
- Updated dependencies [26b494cbd]
- Updated dependencies [b57b43388]
- Updated dependencies [31af01641]
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/utils@5.0.0-alpha.1
