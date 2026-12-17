# @verdaccio/hooks

## 8.1.11

### Patch Changes

- @verdaccio/core@8.4.3
  - @verdaccio/logger@8.1.10

## 8.1.10

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2
  - @verdaccio/logger@8.1.9

## 8.1.9

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1
  - @verdaccio/logger@8.1.8

## 8.1.8

### Patch Changes

- @verdaccio/core@8.4.0
  - @verdaccio/logger@8.1.7

## 8.1.7

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3
  - @verdaccio/logger@8.1.6

## 8.1.6

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2
  - @verdaccio/logger@8.1.5

## 8.1.5

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1
  - @verdaccio/logger@8.1.4

## 8.1.4

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0
  - @verdaccio/logger@8.1.3

## 8.1.3

### Patch Changes

- Updated dependencies [4c0b6ba]
  - @verdaccio/core@8.2.2
  - @verdaccio/logger@8.1.2

## 8.1.2

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1
  - @verdaccio/logger@8.1.1

## 8.1.1

### Patch Changes

- 18c26da: fix: replace got-cjs with got in the notify webhook client

  The ESM build of `@verdaccio/hooks` 8.1.0 could not send notifications: the default
  import of the CommonJS `got-cjs` package resolved to the whole `module.exports` object
  under Node.js ESM interop, so every webhook call failed silently ("got is not a
  function" was caught and only logged). The notification client now uses the actively
  maintained `got` (v15) instead of the frozen `got-cjs` fork. Since `got` is ESM-only,
  it is loaded lazily through a dynamic `import()`, which works from both the ESM and
  CommonJS builds on every supported Node.js version.

  The success check now also validates the actual HTTP response status instead of a
  `statusCode` field parsed from the response body, and non-JSON success responses
  (e.g. Slack's plain `ok`) are no longer reported as failures.

## 8.1.0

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
  - @verdaccio/logger@8.1.0

## 8.0.6

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/core@8.1.4
  - @verdaccio/logger@8.0.5

## 8.0.5

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/core@8.1.3
  - @verdaccio/logger@8.0.4

## 8.0.4

### Patch Changes

- 0be3185: feat: add publish/unpublish hooks

  Port of https://github.com/verdaccio/verdaccio/pull/5920 to the 8.x line: the
  `notify` hook accepts a `publishType` (`publish` | `unpublish`) that is exposed
  to notification templates together with `publishedPackage`, and the `publisher`
  template object now exposes only `name`, `groups` and `real_groups` (never the
  remote user token).

## 8.0.3

### Patch Changes

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2
  - @verdaccio/logger@8.0.3

## 8.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/core@8.1.1
  - @verdaccio/logger@8.0.2

## 8.0.1

### Patch Changes

- @verdaccio/core@8.1.0
- @verdaccio/logger@8.0.1

## 8.0.0

### Patch Changes

- 758ad49: fix: notification packages bug #5439
- 4296efb: fix: update dependencies
- 95e6c8f: chore(deps): hooks, loaders, logger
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
  - @verdaccio/logger@8.0.0

## 8.0.0-next-8.38

### Patch Changes

- @verdaccio/core@8.0.0-next-8.38
- @verdaccio/logger@8.0.0-next-8.38

## 8.0.0-next-8.37

### Patch Changes

- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37
  - @verdaccio/logger@8.0.0-next-8.37

## 8.0.0-next-8.36

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/core@8.0.0-next-8.36
  - @verdaccio/logger@8.0.0-next-8.36

## 8.0.0-next-8.35

### Patch Changes

- @verdaccio/core@8.0.0-next-8.35
- @verdaccio/logger@8.0.0-next-8.35

## 8.0.0-next-8.34

### Patch Changes

- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34
  - @verdaccio/logger@8.0.0-next-8.34

## 8.0.0-next-8.33

### Patch Changes

- @verdaccio/core@8.0.0-next-8.33
- @verdaccio/logger@8.0.0-next-8.33

## 8.0.0-next-8.32

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32
- @verdaccio/logger@8.0.0-next-8.32

## 8.0.0-next-8.31

### Patch Changes

- @verdaccio/core@8.0.0-next-8.31
- @verdaccio/logger@8.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/logger@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/logger@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/logger@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/core@8.0.0-next-8.27
- @verdaccio/logger@8.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- 758ad49: fix: notification packages bug #5439
  - @verdaccio/core@8.0.0-next-8.26
  - @verdaccio/logger@8.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- @verdaccio/core@8.0.0-next-8.25
- @verdaccio/logger@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/logger@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- @verdaccio/core@8.0.0-next-8.23
- @verdaccio/logger@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/logger@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/logger@8.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- Updated dependencies [6a4d6dd]
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/logger@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- 95e6c8f: chore(deps): hooks, loaders, logger
- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/logger@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18
- @verdaccio/logger@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/logger@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/logger@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/logger@8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/logger@8.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/logger@8.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/logger@8.0.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- @verdaccio/core@8.0.0-next-8.11
- @verdaccio/logger@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- @verdaccio/core@8.0.0-next-8.10
- @verdaccio/logger@8.0.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/logger@8.0.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- @verdaccio/core@8.0.0-next-8.8
- @verdaccio/logger@8.0.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/logger@8.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/logger@8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/logger@8.0.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/logger@8.0.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/core@8.0.0-next-8.3
- @verdaccio/logger@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/logger@8.0.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/logger@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/logger@8.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [47f61c6]
- Updated dependencies [6e764e3]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/logger@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20
- @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- @verdaccio/core@7.0.0-next-7.19
- @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- @verdaccio/core@7.0.0-next-7.18
- @verdaccio/logger@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/logger@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.16
- @verdaccio/core@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/logger@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/core@7.0.0-next-7.14
- @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.13
- @verdaccio/core@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11
- @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- @verdaccio/core@7.0.0-next.6
- @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/logger@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/logger@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/logger@7.0.0-next.0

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

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 631abe1ac: feat: refactor logger
- b702ea363: abort search request support for proxy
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

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- aa763baec: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

- 45c03819e: refactor: render html middleware

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 65cb26cf3: refactor: migrate request to node-fetch at hooks package
- e381e4845: fix: improve legacy nodejs support
- 34f0f1101: Enable prerelease mode with **changesets**
- df0da3d69: Added core-js missing from dependencies though referenced in .js sources
- 0a6412ca9: refactor: got instead undici
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [292c0a37f]
- Updated dependencies [974cd8c19]
- Updated dependencies [ef88da3b4]
- Updated dependencies [43f32687c]
- Updated dependencies [a3a209b5e]
- Updated dependencies [459b6fa72]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [e75c0a3b9]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [631abe1ac]
- Updated dependencies [9718e0330]
- Updated dependencies [e367c3f1e]
- Updated dependencies [a1da11308]
- Updated dependencies [00d1d2a17]
- Updated dependencies [a610ef26b]
- Updated dependencies [b61f762d6]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [b78f35257]
- Updated dependencies [f859d2b1a]
- Updated dependencies [2c594910d]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [5167bb528]
- Updated dependencies [65f88b826]
- Updated dependencies [b3e8438f6]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [4b29d715b]
- Updated dependencies [68ea21214]
- Updated dependencies [8f43bf17d]
- Updated dependencies [b849128de]
  - @verdaccio/core@6.0.0
  - @verdaccio/logger@6.0.0

## 6.0.0-6-next.46

### Patch Changes

- e381e4845: fix: improve legacy nodejs support
  - @verdaccio/core@6.0.0-6-next.76
  - @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.45

### Patch Changes

- 0a6412ca9: refactor: got instead undici
- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/logger@6.0.0-6-next.43

## 6.0.0-6-next.44

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.43

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/logger@6.0.0-6-next.41

## 6.0.0-6-next.42

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.41

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.39
- @verdaccio/core@6.0.0-6-next.71

## 6.0.0-6-next.40

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38
- @verdaccio/core@6.0.0-6-next.70

## 6.0.0-6-next.39

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.38

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.37

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/logger@6.0.0-6-next.35

## 6.0.0-6-next.36

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/logger@6.0.0-6-next.34

## 6.0.0-6-next.35

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/logger@6.0.0-6-next.33

## 6.0.0-6-next.34

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/logger@6.0.0-6-next.32

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.32

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/logger@6.0.0-6-next.30

## 6.0.0-6-next.31

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61
- @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.30

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60
- @verdaccio/logger@6.0.0-6-next.28

## 6.0.0-6-next.29

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27
  - @verdaccio/core@6.0.0-6-next.59

## 6.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.27

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/logger@6.0.0-6-next.25

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/core@6.0.0-6-next.56
- @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.25

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/logger@6.0.0-6-next.23

## 6.0.0-6-next.24

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/logger@6.0.0-6-next.22

## 6.0.0-6-next.23

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/logger@6.0.0-6-next.21

## 6.0.0-6-next.22

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/logger@6.0.0-6-next.20

## 6.0.0-6-next.21

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/logger@6.0.0-6-next.19

## 6.0.0-6-next.20

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/logger@6.0.0-6-next.18

## 6.0.0-6-next.19

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/logger@6.0.0-6-next.17

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/logger@6.0.0-6-next.16

## 6.0.0-6-next.17

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/logger@6.0.0-6-next.15

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/logger@6.0.0-6-next.14

## 6.0.0-6-next.15

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/logger@6.0.0-6-next.13

## 6.0.0-6-next.14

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
  - @verdaccio/logger@6.0.0-6-next.12

## 6.0.0-6-next.13

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.8

## 6.0.0-6-next.9

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/logger@6.0.0-6-next.7

## 6.0.0-6-next.8

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- b702ea36: abort search request support for proxy
- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.6

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5

## 6.0.0-6-next.6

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
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.5

### Patch Changes

- df0da3d6: Added core-js missing from dependencies though referenced in .js sources

## 6.0.0-6-next.4

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/logger@6.0.0-6-next.4

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/logger@5.0.0-alpha.3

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
  - @verdaccio/logger@5.0.0-alpha.2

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

- ae52ba35: refactor: migrate request to node-fetch at hooks package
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
- Updated dependencies [add778d5]
- Updated dependencies [31af0164]
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1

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

- ae52ba352: refactor: migrate request to node-fetch at hooks package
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
- Updated dependencies [add778d55]
- Updated dependencies [31af01641]
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/logger@5.0.0-alpha.1
