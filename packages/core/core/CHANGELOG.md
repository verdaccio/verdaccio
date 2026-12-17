# @verdaccio/core

## 8.4.3

No changes in this release.

## 8.4.2

### Patch Changes

- a9918ab: Update `minimatch` to 11.0.10 in the package access rules and in the package filter, with no change in behaviour for 6.x.
  
  The release fixes the upstream advisory GHSA-3924-r96c-gp9w, a low severity issue in the shared matcher cache of `minimatch` 11.0.6 to 11.0.9. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.

## 8.4.1

### Patch Changes

- 500c3f4: Update `minimatch` to 11.0.9 in the package access rules and in the package filter, with no change in behaviour for 6.x.
  
  `minimatch` 10 is covered by the upstream advisory GHSA-g3hv-75wg-m249, fixed in the 11 line. Version 11 removes the `makeRe` API that `@verdaccio/core` used to match a package name against the `packages` rules of the configuration, so that match now goes through the supported matching function. Patterns keep their meaning: matching stays case-insensitive and the first rule that matches still wins, which a compatibility test suite checks pattern by pattern against the previous results.
  
  `@verdaccio/package-filter` moves to the same version. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.

## 8.4.0

No changes in this release.

## 8.3.3

### Patch Changes

- 59595e9: Correct the input type of the shared password validator in the 8.x modules used by Verdaccio 6.x.
  
  TypeScript callers can pass unknown input directly to `validatePassword` without a type assertion. The validator continues to reject non-string values and apply the supplied password policy to strings, including permissive policies for checking existing credentials. No configuration changes are required.

## 8.3.2

### Patch Changes

- 28f36b8: Align package name validation with npm.
  
  `@verdaccio/core` now includes `validatePackageName`, which returns whether a name follows the npm package name rules for existing packages. `validatePackage` uses it, so it now also rejects names that start with an underscore, contain characters that are not URL-friendly, or use `@` without a scope. Names with capital letters, names longer than 214 characters and names that start with a hyphen remain valid, so existing packages can still be served. `validateName`, used for route parameters such as versions, dist-tags and tarball file names, does not change.
  
  `@verdaccio/local-storage-legacy` only provides storage for package names that are also valid directory names on every platform, and returns no storage for other names.
  
  Requests that use such names are rejected as invalid (HTTP 400) or not found (HTTP 404). Registry configuration does not need to change.

## 8.3.1

### Patch Changes

- 76550c1: Validate scoped names in `validateName` with the same rules as `validatePackage`.
  
  `validateName` checks the route parameters of the registry API, such as tarball file names, versions, dist-tags and tokens. A value that starts with `@` and contains `/` is now accepted only in the `@scope/name` form, with both the scope and the name passing the usual package name rules. Values that do not meet these rules are now rejected as invalid parameters (HTTP 400), as other invalid names already were. Regular names, `@scope/name` values and values without a separator behave as before. Registry configuration does not need to change.
- 9623b1b: Update the release tooling to Changesets CLI 3 and Changesets action v2.
  
  Update the pinned URI parsing dependency used by schema validation to the latest 3.x patch.

## 8.3.0

### Minor Changes

- dd58d20: Move the remaining `@verdaccio/utils` helpers into `@verdaccio/core`

  The author/gravatar helpers (`formatAuthor`, `addGravatarSupport`,
  `generateGravatarUrl`, `normalizeContributors`, `GENERIC_AVATAR`) now live in
  `@verdaccio/core` under a new `authorUtils` export, and `getLatestVersion` is
  available from `pkgUtils`. This lets the deprecated `@verdaccio/utils` package be
  retired, since every symbol it exposed now has a home in `@verdaccio/core`.

### Patch Changes

- dd58d20: Reject package names with extra path separators in `validatePackage`

  `validatePackage` split the name with a limit, which ignored any separators past
  the second segment and accepted non-canonical names such as `@scope/pkg/`. The
  name is now split on every separator and only one- or two-segment names are
  considered valid, so a package name has a single canonical form.

## 8.2.2

### Patch Changes

- 4c0b6ba: Update minimatch dependency.

## 8.2.1

### Patch Changes

- 38a00df: Match package names case-insensitively in `getMatchedPackagesSpec` so access, publish and unpublish rules apply consistently to every casing of a package name.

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

## 8.1.4

### Patch Changes

- 3724bd7: chore: trigger release

## 8.1.3

### Patch Changes

- dc48942: chore: trigger release
- 3d2f75c: fix: upgrade minimatch to 10.2.5 to resolve brace-expansion DoS advisories

  minimatch 7.4.9 depends on brace-expansion ^2.0.2, a range that has no patch
  for GHSA-mh99-v99m-4gvg (unbounded expansion length causing an out-of-memory
  crash, high severity) and resolved to a version also affected by
  GHSA-3jxr-9vmj-r5cp (exponential-time expansion of consecutive non-expanding
  `{}` groups, high severity). Only brace-expansion >=5.0.8 fixes both, so
  downstream consumers cannot heal through their own installs while minimatch 7
  is in the dependency tree. minimatch 10.2.5 depends on brace-expansion ^5.0.5
  and both packages already use the v9+ named-export API, so this is a drop-in
  upgrade.

## 8.1.2

### Patch Changes

- 589dd52: fix: enforce generated npm token metadata

  Generated npm tokens (`POST /-/npm/v1/tokens`) stored their `readonly` and
  `cidr_whitelist` restrictions but never enforced them, and deleting a token did
  not revoke it for the package APIs. A token marked read-only or pinned to a CIDR
  range could still publish packages and change dist-tags, and a deleted token
  remained usable.

  Generated tokens now embed a server-issued key (in the JWT claim, or in the
  encrypted legacy AES payload), and a new `enforceGeneratedTokenMetadata`
  middleware looks that key up on each request and rejects the token when it is
  missing/revoked, used outside its CIDR whitelist, or used for a write while
  read-only. Enforcement applies to both AES and JWT API-token modes.

  Note: tokens issued before upgrading carry no key and are not retroactively
  constrained — regenerate them to apply the restrictions. Web UI enforcement of
  generated-token metadata is tracked as a follow-up.

## 8.1.1

### Patch Changes

- f33d1d6: chore: trusted publisher release

## 8.1.0

## 8.0.0

### Minor Changes

- 6a4d6dd: feat: getListenAddress getConfigParsed methods

### Patch Changes

- 64a7fc0: chore(core): typing, naming, and docs of parameters
- 184632c: chore: fix links to docs
- 9509b63: chore(core): http status codes
- f8a321f: fix: restore minimatch major version
- 13ff0d4: replace deprecated `pseudoRandomBytes` with `randomBytes` from `node:crypto`
- 9350431: chore(deps): clean up core modules
- 4296efb: fix: update dependencies
- df612fa: chore(middleware): move ui-options to external script
- acb8a99: chore(core): move more utils to core
- 96d2f0f: fix(core): remove `lodash` from a dependency

## 8.0.0-next-8.38

## 8.0.0-next-8.37

### Patch Changes

- df612fa: chore(middleware): move ui-options to external script

## 8.0.0-next-8.36

### Patch Changes

- 4296efb: fix: update dependencies

## 8.0.0-next-8.35

## 8.0.0-next-8.34

### Patch Changes

- 13ff0d4: replace deprecated `pseudoRandomBytes` with `randomBytes` from `node:crypto`

## 8.0.0-next-8.33

## 8.0.0-next-8.32

## 8.0.0-next-8.31

## 8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- 4edcae8: chore: replacing require('package.json')
- 184632c: chore: fix links to docs

## 8.0.0-next-8.28

## 8.0.0-next-8.27

## 8.0.0-next-8.26

## 8.0.0-next-8.25

## 8.0.0-next-8.24

## 8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- 60ef8ff: fix(storage): check_owners with anonymous access

## 8.0.0-next-8.21

### Patch Changes

- f8a321f: fix: restore minimatch major version

## 8.0.0-next-8.20

### Minor Changes

- 6a4d6dd: feat: getListenAddress getConfigParsed methods

## 8.0.0-next-8.19

### Patch Changes

- 9350431: chore(deps): clean up core modules

## 8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- 96d2f0f: fix(core): remove `lodash` from a dependency

## 8.0.0-next-8.16

### Patch Changes

- 9509b63: chore(core): http status codes
- 626ae6a: feat: web v1 login backend (experimental)
- acb8a99: chore(core): move more utils to core
- b19ddca: fix(config): server settings

## 8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils

## 8.0.0-next-8.13

### Patch Changes

- 2eb8cc2: fix: handling for uplink timeouts
- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files

## 8.0.0-next-8.12

### Patch Changes

- 95ac124: chore: add package parameter to storage plugin interface

## 8.0.0-next-8.11

## 8.0.0-next-8.10

## 8.0.0-next-8.9

## 8.0.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- 589ea7f: chore: move tarball utils to core

## 8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- 64a7fc0: chore(core): typing, naming, and docs of parameters
- 5cbee6f: fix: unpublish a package on storage package
- a049bba: chore(tests): temp folder naming

## 8.0.0-next-8.4

### Patch Changes

- 48aa89f: chore: request header constants
- 58e0d95: fix(middleware): error 404 when getting scoped tarballs

## 8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

## 8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support
- f047cc8: refactor: auth with legacy sign support
- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- 6e764e3: feat: add support for npm owner
- 7c9f3cf: chore: improve startup logging

## 7.0.0-next-8.21

### Patch Changes

- 7c9f3cf: chore: improve startup logging

## 7.0.0-next-7.20

## 7.0.0-next-7.19

## 7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- 6e764e3: feat: add support for npm owner

## 7.0.0-next-7.16

## 7.0.0-next-7.15

### Minor Changes

- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

## 7.0.0-next-7.14

## 7.0.0-next-7.13

## 7.0.0-next-7.12

## 7.0.0-next-7.11

## 7.0.0-next-7.10

## 7.0.0-next-7.9

## 7.0.0-next-7.8

## 7.0.0-next-7.7

## 7.0.0-next.6

## 7.0.0-next.5

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

## 7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

## 7.0.0-next.2

## 7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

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

- a3a209b5e: feat: migrate to pino.js 8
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

### Minor Changes

- 974cd8c19: fix: startup messages improved and logs support on types
- ef88da3b4: feat: improve support for fs promises older nodejs
- 24b9be020: refactor: improve docker image build with strict dependencies and prod build
- 00d1d2a17: chore: env variable for launch fastify

  - Update fastify to major release `v4.3.0`
  - Update CLI launcher

  via CLI

  ```
  VERDACCIO_SERVER=fastify verdaccio
  ```

  with docker

  ```
  docker run -it --rm --name verdaccio \
    -e "VERDACCIO_SERVER=8080" -p 8080:8080 \
    -e "VERDACCIO_SERVER=fastify" \
    verdaccio/verdaccio
  ```

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- 16e38df8a: feat: trustProxy property
- dc571aabd: feat: add forceEnhancedLegacySignature
- 6c1eb021b: feat: use warning codes for deprecation warnings
- 62c24b632: feat: add passwordValidationRegex property
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

- c9d1af0e5: feat: async bcrypt hash
- 4b29d715b: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

### Patch Changes

- 43f32687c: fix: abbreviated headers handle quality values
- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- 9718e0330: fix: build targets for 5x modules
- a1da11308: fix: minor typo on warning message
- 378e907d5: fix(core): fix `isObject` function.`isObject(true)` should return false.
- f859d2b1a: fix: official package "-" cannot be synced
- 0a6412ca9: refactor: got instead undici
- b849128de: fix: handle upload scoped tarball

## 6.0.0-6-next.76

## 6.0.0-6-next.75

### Patch Changes

- 0a6412ca9: refactor: got instead undici

## 6.0.0-6-next.74

## 6.0.0-6-next.73

### Patch Changes

- f859d2b1a: fix: official package "-" cannot be synced

## 6.0.0-6-next.72

## 6.0.0-6-next.71

## 6.0.0-6-next.70

## 6.0.0-6-next.69

### Minor Changes

- c9d1af0e: feat: async bcrypt hash

## 6.0.0-6-next.68

## 6.0.0-6-next.67

### Minor Changes

- 16e38df8: feat: trustProxy property

## 6.0.0-6-next.66

## 6.0.0-6-next.65

### Patch Changes

- a1da1130: fix: minor typo on warning message

## 6.0.0-6-next.64

### Minor Changes

- 974cd8c1: fix: startup messages improved and logs support on types

## 6.0.0-6-next.63

### Minor Changes

- dc571aab: feat: add forceEnhancedLegacySignature

## 6.0.0-6-next.62

### Patch Changes

- 378e907d: fix(core): fix `isObject` function.`isObject(true)` should return false.

## 6.0.0-6-next.61

## 6.0.0-6-next.60

## 6.0.0-6-next.59

## 6.0.0-6-next.58

## 6.0.0-6-next.57

## 6.0.0-6-next.56

## 6.0.0-6-next.55

### Patch Changes

- 9718e033: fix: build targets for 5x modules

## 6.0.0-6-next.54

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

## 6.0.0-6-next.53

## 6.0.0-6-next.52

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

## 6.0.0-6-next.50

## 6.0.0-6-next.49

## 6.0.0-6-next.48

### Minor Changes

- 62c24b63: feat: add passwordValidationRegex property

### Patch Changes

- 43f32687: fix: abbreviated headers handle quality values

## 6.0.0-6-next.47

## 6.0.0-6-next.8

### Patch Changes

- b849128d: fix: handle upload scoped tarball

## 6.0.0-6-next.7

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage

## 6.0.0-6-next.6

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

- a3a209b5: feat: migrate to pino.js 8

### Minor Changes

- 00d1d2a1: chore: env variable for launch fastify

  - Update fastify to major release `v4.3.0`
  - Update CLI launcher

  via CLI

  ```
  VERDACCIO_SERVER=fastify verdaccio
  ```

  with docker

  ```
  docker run -it --rm --name verdaccio \
    -e "VERDACCIO_SERVER=8080" -p 8080:8080 \
    -e "VERDACCIO_SERVER=fastify" \
    verdaccio/verdaccio
  ```

## 6.0.0-6-next.5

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

## 6.0.0-6-next.4

### Minor Changes

- 24b9be02: refactor: improve docker image build with strict dependencies and prod build

## 6.0.0-6-next.3

### Minor Changes

- 6c1eb021: feat: use warning codes for deprecation warnings

## 6.0.0-6-next.2

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

## 6.0.0-6-next.1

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
