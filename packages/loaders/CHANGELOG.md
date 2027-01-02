# @verdaccio/loaders

## 9.0.0-next-9.54

### Patch Changes

- Updated dependencies [77c62a4]
  - @verdaccio/core@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- @verdaccio/core@9.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- @verdaccio/core@9.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- @verdaccio/core@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [9ada3b9]
  - @verdaccio/core@9.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- @verdaccio/core@9.0.0-next-9.49

## 9.0.0-next-9.48

### Patch Changes

- @verdaccio/core@9.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- @verdaccio/core@9.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- @verdaccio/core@9.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- @verdaccio/core@9.0.0-next-9.45

## 9.0.0-next-9.44

### Patch Changes

- @verdaccio/core@9.0.0-next-9.44

## 9.0.0-next-9.43

### Patch Changes

- Updated dependencies [aeaf4d8]
  - @verdaccio/core@9.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/core@9.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- @verdaccio/core@9.0.0-next-9.40

## 9.0.0-next-9.39

### Patch Changes

- @verdaccio/core@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- @verdaccio/core@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- @verdaccio/core@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
  - @verdaccio/core@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- @verdaccio/core@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- 3724054: chore(loader): remove console log
- f3f8976: chore: replace \_\_dirname with import.meta.dirname
- 3724054: chore(loader): improve test coverage
- Updated dependencies [59f1350]
  - @verdaccio/core@9.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- e3d3128: chore: rename files with underscore
- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30

## 9.0.0-next-9.29

### Patch Changes

- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- @verdaccio/core@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- @verdaccio/core@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- d3b0352: fix: harden plugin loading and logger for the ESM build

  - loaders: use a real `createRequire` in both output formats (the ESM build
    previously relied on a throwing `require` stub, so every plugin — including
    CommonJS ones — was loaded through the `import()` fallback with interop
    differences); report `err.message` instead of the nonexistent `err.msg`;
    rethrow real plugin evaluation errors instead of retrying via `import()`
    (which ran plugin side effects twice and masked the original error); support
    ESM plugins using top-level await (`ERR_REQUIRE_ASYNC_MODULE`); resolve
    entry points for manifest-less directory plugins; use `path.isAbsolute()`
    so Windows paths convert to `file://` URLs correctly.
  - logger: import `on-exit-leak-free` statically (the lazy `require` crashed
    the ESM build when `setupOnExit` ran) and make the transport directory
    detection immune to the `__dirname` global that `node -e`/REPL leak into
    ES modules.

- Updated dependencies [c499c4e]
  - @verdaccio/core@9.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- @verdaccio/core@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - @verdaccio/core@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- 95c4441: fix(loader): remove circular dependencies
- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
  - @verdaccio/core@9.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/core@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- @verdaccio/core@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- @verdaccio/core@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- @verdaccio/core@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- @verdaccio/core@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
  - @verdaccio/core@9.0.0-next-9.8

## 9.0.0-next-9.7

### Patch Changes

- @verdaccio/core@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6

## 9.0.0-next-9.5

### Minor Changes

- a9d7b4a: feat: add @verdaccio/plugin-verifier tool package

  - feat(plugin-verifier): new package to verify that a Verdaccio plugin can be loaded, instantiated, and passes sanity checks — uses `asyncLoadPlugin` from `@verdaccio/loaders` (the same loader Verdaccio runs at startup)
  - feat(plugin-verifier): CLI built with clipanion (`verdaccio-plugin-verifier <plugin> --category <category>`)
  - feat(plugin-verifier): programmatic API for use in plugin test suites
  - feat(plugin-verifier): step-by-step diagnostics on failure (resolve, export, instantiate, sanity-check) with actionable error messages
  - feat(core): add shared sanity check functions (`authSanityCheck`, `storageSanityCheck`, `middlewareSanityCheck`, `filterSanityCheck`) to `pluginUtils` in `@verdaccio/core`
  - feat(loaders): add ESM plugin support — `tryLoadAsync` falls back from `require()` to dynamic `import()` when loading ESM plugins
  - refactor(auth,store,server): replace inline sanity check callbacks with shared functions from `@verdaccio/core`
  - fix(core): replace removed `pseudoRandomBytes` with `randomBytes` for Node.js 24 compatibility
  - fix(core): fix `process-warning` ESM interop — use default import instead of named imports for CJS compatibility

### Patch Changes

- 8f9bcc8: fix: links to doc
- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
  - @verdaccio/core@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/core@9.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- @verdaccio/core@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
  - @verdaccio/core@9.0.0-next-9.0

## 8.0.0-next-8.21

### Patch Changes

- @verdaccio/core@8.0.0-next-8.31

## 8.0.0-next-8.20

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30

## 8.0.0-next-8.19

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28

## 8.0.0-next-8.17

### Patch Changes

- d028ce1: fix: running without auth plugin
  - @verdaccio/core@8.0.0-next-8.27

## 8.0.0-next-8.16

### Patch Changes

- @verdaccio/core@8.0.0-next-8.26

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.14

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24

## 8.0.0-next-8.13

### Patch Changes

- @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.12

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22

## 8.0.0-next-8.11

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21

## 8.0.0-next-8.10

### Patch Changes

- Updated dependencies [6a4d6dd]
  - @verdaccio/core@8.0.0-next-8.20

## 8.0.0-next-8.9

### Patch Changes

- 95e6c8f: chore(deps): hooks, loaders, logger
- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19

## 8.0.0-next-8.8

### Patch Changes

- 23296a2: add `@verdaccio/core` as a dependency
  - @verdaccio/core@8.0.0-next-8.18

## 8.0.0-next-8.7

### Minor Changes

- 6add153: feat(loader): support scoped plugins in plugin folder

### Patch Changes

- 76308ff: fix(express): error loading middleware plugins
- b19ddca: fix(config): server settings

## 8.0.0-next-8.6

### Patch Changes

- 8f28186: fix: add legacyMergeConfigs legacy plugins

## 8.0.0-next-8.5

### Patch Changes

- e4a1539: chore: package.json maintenance
- 50f20aa: chore: debug messages in loader
- 0607e80: chore: update readme badges and license files

## 8.0.0-next-8.4

### Patch Changes

- ba71932: chore(loader): fix types for plugin options

## 8.0.0-next-8.3

### Minor Changes

- 4afca90: chore: remove logger as dependency

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/logger@8.0.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/logger@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/logger@8.0.0-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- Updated dependencies [47f61c6]
- Updated dependencies [e7ebccb]
  - @verdaccio/logger@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- 7c9f3cf: chore: improve startup logging
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- @verdaccio/logger@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/logger@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [e7ebccb61]
  - @verdaccio/logger@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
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

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 631abe1ac: feat: refactor logger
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

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 31d661c7b: always create plugin instance with new
- 34f0f1101: Enable prerelease mode with **changesets**
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [292c0a37f]
- Updated dependencies [ef88da3b4]
- Updated dependencies [a3a209b5e]
- Updated dependencies [794af76c5]
- Updated dependencies [e75c0a3b9]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [631abe1ac]
- Updated dependencies [e367c3f1e]
- Updated dependencies [a610ef26b]
- Updated dependencies [b61f762d6]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [b78f35257]
- Updated dependencies [2c594910d]
- Updated dependencies [6c1eb021b]
- Updated dependencies [65f88b826]
- Updated dependencies [b3e8438f6]
- Updated dependencies [730b5d8cc]
- Updated dependencies [68ea21214]
- Updated dependencies [8f43bf17d]
  - @verdaccio/logger@6.0.0

## 6.0.0-6-next.45

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.44

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.43

## 6.0.0-6-next.43

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.42

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.41

## 6.0.0-6-next.41

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.40

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.39

## 6.0.0-6-next.39

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38

## 6.0.0-6-next.38

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.37

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.36

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.35

## 6.0.0-6-next.35

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.34

## 6.0.0-6-next.34

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.33

## 6.0.0-6-next.33

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.32

## 6.0.0-6-next.32

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.31

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.30

## 6.0.0-6-next.30

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.29

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.28

## 6.0.0-6-next.28

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27

## 6.0.0-6-next.27

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.25

## 6.0.0-6-next.25

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.24

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.23

## 6.0.0-6-next.23

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/logger@6.0.0-6-next.22

## 6.0.0-6-next.22

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.21

## 6.0.0-6-next.21

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.20

## 6.0.0-6-next.20

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.19

## 6.0.0-6-next.19

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.18

## 6.0.0-6-next.18

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.17

## 6.0.0-6-next.17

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

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.16

## 6.0.0-6-next.16

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.15

## 6.0.0-6-next.15

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.14

## 6.0.0-6-next.14

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/logger@6.0.0-6-next.13

## 6.0.0-6-next.13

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
  - @verdaccio/logger@6.0.0-6-next.12

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [82cb0f2b]
  - @verdaccio/logger@6.0.0-6-next.11

## 6.0.0-6-next.11

### Patch Changes

- 31d661c7: always create plugin instance with new

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10

## 6.0.0-6-next.9

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9

## 6.0.0-6-next.8

### Patch Changes

- Updated dependencies [e75c0a3b]
  - @verdaccio/logger@6.0.0-6-next.8

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/logger@6.0.0-6-next.7

## 6.0.0-6-next.6

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/logger@6.0.0-6-next.6

## 6.0.0-6-next.5

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5

## 6.0.0-6-next.4

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/logger@6.0.0-6-next.4

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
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
  - @verdaccio/logger@5.0.0-alpha.1
