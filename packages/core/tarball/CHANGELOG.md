# Change Log

## 13.1.11

### Patch Changes

- Updated dependencies [09d28fb]
  - @verdaccio/url@13.1.11

## 13.1.10

### Patch Changes

- @verdaccio/core@8.4.3
  - @verdaccio/url@13.1.10

## 13.1.9

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2
  - @verdaccio/url@13.1.9

## 13.1.8

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1
  - @verdaccio/url@13.1.8

## 13.1.7

### Patch Changes

- 2bda24a: Update runtime dependencies to their latest minor and patch releases, with no change in behaviour for 6.x.
  
  `@verdaccio/config` now uses `js-yaml` 5.5.0, `@verdaccio/tarball` uses `tar-stream` 3.2.2, `@verdaccio/url` uses `validator` 13.15.35 and `@verdaccio/logger-prettify` uses `dayjs` 1.11.23. `@verdaccio/test-helper` moves to `body-parser` 1.20.9, `fs-extra` 11.4.1 and `supertest` 7.3.1. No major versions were bumped. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [2bda24a]
  - @verdaccio/url@13.1.7
  - @verdaccio/core@8.4.0

## 13.1.6

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3
  - @verdaccio/url@13.1.6

## 13.1.5

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2
  - @verdaccio/url@13.1.5

## 13.1.4

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1
  - @verdaccio/url@13.1.4

## 13.1.3

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0
  - @verdaccio/url@13.1.3

## 13.1.2

### Patch Changes

- Updated dependencies [4c0b6ba]
  - @verdaccio/core@8.2.2
  - @verdaccio/url@13.1.2

## 13.1.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1
  - @verdaccio/url@13.1.1

## 13.1.0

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
  - @verdaccio/url@13.1.0

## 13.0.5

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/core@8.1.4
  - @verdaccio/url@13.0.5

## 13.0.4

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/core@8.1.3
  - @verdaccio/url@13.0.4

## 13.0.3

### Patch Changes

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2
  - @verdaccio/url@13.0.3

## 13.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/core@8.1.1
  - @verdaccio/url@13.0.2

## 13.0.1

### Patch Changes

- @verdaccio/core@8.1.0
- @verdaccio/url@13.0.1

## 13.0.0

### Patch Changes

- 9350431: chore(deps): clean up core modules
- 4296efb: fix: update dependencies
- 7513899: chore(tarball): remove lodash, fix typing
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
  - @verdaccio/url@13.0.0

## 13.0.0-next-8.38

### Patch Changes

- @verdaccio/core@8.0.0-next-8.38
- @verdaccio/url@13.0.0-next-8.38

## 13.0.0-next-8.37

### Patch Changes

- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37
  - @verdaccio/url@13.0.0-next-8.37

## 13.0.0-next-8.36

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/core@8.0.0-next-8.36
  - @verdaccio/url@13.0.0-next-8.36

## 13.0.0-next-8.35

### Patch Changes

- @verdaccio/core@8.0.0-next-8.35
- @verdaccio/url@13.0.0-next-8.35

## 13.0.0-next-8.34

### Patch Changes

- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34
  - @verdaccio/url@13.0.0-next-8.34

## 13.0.0-next-8.33

### Patch Changes

- @verdaccio/core@8.0.0-next-8.33
- @verdaccio/url@13.0.0-next-8.33

## 13.0.0-next-8.32

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32
- @verdaccio/url@13.0.0-next-8.32

## 13.0.0-next-8.31

### Patch Changes

- Updated dependencies [95fc87c]
  - @verdaccio/url@13.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31

## 13.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/url@13.0.0-next-8.30

## 13.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/url@13.0.0-next-8.29

## 13.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/url@13.0.0-next-8.28

## 13.0.0-next-8.27

### Patch Changes

- @verdaccio/core@8.0.0-next-8.27
- @verdaccio/url@13.0.0-next-8.27

## 13.0.0-next-8.26

### Patch Changes

- @verdaccio/core@8.0.0-next-8.26
- @verdaccio/url@13.0.0-next-8.26

## 13.0.0-next-8.25

### Patch Changes

- Updated dependencies [3aff890]
  - @verdaccio/url@13.0.0-next-8.25
  - @verdaccio/core@8.0.0-next-8.25

## 13.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/url@13.0.0-next-8.24

## 13.0.0-next-8.23

### Patch Changes

- @verdaccio/core@8.0.0-next-8.23
- @verdaccio/url@13.0.0-next-8.23

## 13.0.0-next-8.22

### Patch Changes

- f443f81: chore(deps): sync and pin dependencies
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/url@13.0.0-next-8.22

## 13.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/url@13.0.0-next-8.21

## 13.0.0-next-8.20

### Patch Changes

- Updated dependencies [6a4d6dd]
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/url@13.0.0-next-8.20

## 13.0.0-next-8.19

### Patch Changes

- 9350431: chore(deps): clean up core modules
- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/url@13.0.0-next-8.19

## 13.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18
- @verdaccio/url@13.0.0-next-8.18

## 13.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/url@13.0.0-next-8.17

## 13.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- 7513899: chore(tarball): remove lodash, fix typing
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/url@13.0.0-next-8.16

## 13.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/url@13.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15

## 13.0.0-next-8.14

### Patch Changes

- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/url@13.0.0-next-8.14

## 13.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/url@13.0.0-next-8.13

## 13.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/url@13.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12

## 13.0.0-next-8.11

### Patch Changes

- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.11
  - @verdaccio/url@13.0.0-next-8.11

## 13.0.0-next-8.10

### Patch Changes

- @verdaccio/core@8.0.0-next-8.10
- @verdaccio/url@13.0.0-next-8.10
- @verdaccio/utils@8.1.0-next-8.10

## 13.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/url@13.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9

## 13.0.0-next-8.8

### Patch Changes

- @verdaccio/core@8.0.0-next-8.8
- @verdaccio/url@13.0.0-next-8.8
- @verdaccio/utils@8.1.0-next-8.8

## 13.0.0-next-8.7

### Patch Changes

- 589ea7f: chore: move tarball utils to core
- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7
  - @verdaccio/url@13.0.0-next-8.7

## 13.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/url@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6

## 13.0.0-next-8.5

### Patch Changes

- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/url@13.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 13.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/url@13.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4

## 13.0.0-next-8.3

### Patch Changes

- 5cfbc14: fix(api): add logging when requesting tarball
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/url@13.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3

## 13.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/url@13.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 13.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/url@13.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1

## 13.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/url@13.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 12.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support

### Patch Changes

- 5bfab62: feat: add tarball details for published packages
- e14b064: - Fixes polynomial regular expression when determining the file name of tarball
  - Add tests for extracting tarball name
- 7400830: revert #4600
- 253cc13: feat: add tarball details for published packages
- Updated dependencies [47f61c6]
- Updated dependencies [6e764e3]
- Updated dependencies [b0946b2]
- Updated dependencies [ccc7bd1]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [38b1e82]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/url@12.0.0
  - @verdaccio/utils@7.0.0

## 12.0.0-next-8.21

### Patch Changes

- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/url@12.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21

## 12.0.0-next-7.20

### Patch Changes

- Updated dependencies [ccc7bd1]
  - @verdaccio/url@12.0.0-next-7.20
  - @verdaccio/core@7.0.0-next-7.20
  - @verdaccio/utils@7.0.0-next-7.20

## 12.0.0-next-7.19

### Patch Changes

- @verdaccio/core@7.0.0-next-7.19
- @verdaccio/url@12.0.0-next-7.19
- @verdaccio/utils@7.0.0-next-7.19

## 12.0.0-next-7.18

### Patch Changes

- @verdaccio/core@7.0.0-next-7.18
- @verdaccio/url@12.0.0-next-7.18
- @verdaccio/utils@7.0.0-next-7.18

## 12.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/url@12.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 12.0.0-next-7.16

### Patch Changes

- 5bfab62: feat: add tarball details for published packages
- Updated dependencies [38b1e82]
  - @verdaccio/url@12.0.0-next-7.16
  - @verdaccio/core@7.0.0-next-7.16
  - @verdaccio/utils@7.0.0-next-7.16

## 12.0.0-next-7.15

### Patch Changes

- 7400830: revert #4600
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/url@12.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 12.0.0-next-7.14

### Patch Changes

- 253cc13: feat: add tarball details for published packages
- Updated dependencies [b0946b2]
  - @verdaccio/url@12.0.0-next-7.14
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/utils@7.0.0-next-7.14

## 12.0.0-next-7.13

### Patch Changes

- @verdaccio/core@7.0.0-next-7.13
- @verdaccio/url@12.0.0-next-7.13
- @verdaccio/utils@7.0.0-next-7.13

## 12.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/url@12.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12

## 12.0.0-next-7.11

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11
- @verdaccio/url@12.0.0-next-7.11
- @verdaccio/utils@7.0.0-next-7.11

## 12.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/url@12.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10

## 12.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/url@12.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9

## 12.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/url@12.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8

## 12.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/url@12.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7

## 12.0.0-next.6

### Patch Changes

- e14b064: - Fixes polynomial regular expression when determining the file name of tarball
  - Add tests for extracting tarball name
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/url@12.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6

## 12.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/url@12.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 12.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/url@12.0.0-next.4
- @verdaccio/utils@7.0.0-next.4

## 12.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/url@12.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3

## 12.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/url@12.0.0-next.2
- @verdaccio/utils@7.0.0-next.2

## 12.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/url@12.0.0-next.1
- @verdaccio/utils@7.0.0-next.1

## 12.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/url@12.0.0-next.0
  - @verdaccio/utils@7.0.0-next.0

## 11.0.0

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

- a828271d6: refactor: download manifest endpoint and integrate fastify

  Much simpler API for fetching a package

  ```
   const manifest = await storage.getPackageNext({
        name,
        uplinksLook: true,
        req,
        version: queryVersion,
        requestOptions,
   });
  ```

  > not perfect, the `req` still is being passed to the proxy (this has to be refactored at proxy package) and then removed from here, in proxy we pass the request instance to the `request` library.

  ### Details

  - `async/await` sugar for getPackage()
  - Improve and reuse code between current implementation and new fastify endpoint (add scaffolding for request manifest)
  - Improve performance
  - Add new tests

  ### Breaking changes

  All storage plugins will stop to work since the storage uses `getPackageNext` method which is Promise based, I won't replace this now because will force me to update all plugins, I'll follow up in another PR. Currently will throw http 500

- 794af76c5: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 24b9be020: refactor: improve docker image build with strict dependencies and prod build
- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- 9718e0330: fix: build targets for 5x modules
- 648575aa4: Bug Fixes

  - fix escaped slash in namespaced packages

  #### Related tickets

  https://github.com/verdaccio/verdaccio/pull/2193

- Updated dependencies [292c0a37f]
- Updated dependencies [dc05edfe6]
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
- Updated dependencies [ce013d2fc]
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
  - @verdaccio/url@11.0.0
  - @verdaccio/utils@6.0.0

## 11.0.0-6-next.45

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/url@11.0.0-6-next.42
- @verdaccio/utils@6.0.0-6-next.44

## 11.0.0-6-next.44

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/url@11.0.0-6-next.41
  - @verdaccio/utils@6.0.0-6-next.43

## 11.0.0-6-next.43

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/url@11.0.0-6-next.40
- @verdaccio/utils@6.0.0-6-next.42

## 11.0.0-6-next.42

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/url@11.0.0-6-next.39
  - @verdaccio/utils@6.0.0-6-next.41

## 11.0.0-6-next.41

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/url@11.0.0-6-next.38
- @verdaccio/utils@6.0.0-6-next.40

## 11.0.0-6-next.40

### Patch Changes

- @verdaccio/core@6.0.0-6-next.71
- @verdaccio/url@11.0.0-6-next.37
- @verdaccio/utils@6.0.0-6-next.39

## 11.0.0-6-next.39

### Patch Changes

- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/url@11.0.0-6-next.36
- @verdaccio/utils@6.0.0-6-next.38

## 11.0.0-6-next.38

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/url@11.0.0-6-next.35
  - @verdaccio/utils@6.0.0-6-next.37

## 11.0.0-6-next.37

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/url@11.0.0-6-next.34
- @verdaccio/utils@6.0.0-6-next.36

## 11.0.0-6-next.36

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/url@11.0.0-6-next.33
  - @verdaccio/utils@6.0.0-6-next.35

## 11.0.0-6-next.35

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/url@11.0.0-6-next.32
- @verdaccio/utils@6.0.0-6-next.34

## 11.0.0-6-next.34

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/url@11.0.0-6-next.31
  - @verdaccio/utils@6.0.0-6-next.33

## 11.0.0-6-next.33

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/url@11.0.0-6-next.30
  - @verdaccio/utils@6.0.0-6-next.32

## 11.0.0-6-next.32

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/url@11.0.0-6-next.29
  - @verdaccio/utils@6.0.0-6-next.31

## 11.0.0-6-next.31

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/url@11.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.30

## 11.0.0-6-next.30

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61
- @verdaccio/url@11.0.0-6-next.27
- @verdaccio/utils@6.0.0-6-next.29

## 11.0.0-6-next.29

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60
- @verdaccio/url@11.0.0-6-next.26
- @verdaccio/utils@6.0.0-6-next.28

## 11.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.59
- @verdaccio/url@11.0.0-6-next.25
- @verdaccio/utils@6.0.0-6-next.27

## 11.0.0-6-next.27

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/url@11.0.0-6-next.24
- @verdaccio/utils@6.0.0-6-next.26

## 11.0.0-6-next.26

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/url@11.0.0-6-next.23
- @verdaccio/utils@6.0.0-6-next.25

## 11.0.0-6-next.25

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.56
  - @verdaccio/url@11.0.0-6-next.22

## 11.0.0-6-next.24

### Patch Changes

- 9718e033: fix: build targets for 5x modules
- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/url@11.0.0-6-next.21
  - @verdaccio/utils@6.0.0-6-next.23

## 11.0.0-6-next.23

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/url@11.0.0-6-next.20
  - @verdaccio/utils@6.0.0-6-next.22

## 11.0.0-6-next.22

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/url@11.0.0-6-next.19
- @verdaccio/utils@6.0.0-6-next.21

## 11.0.0-6-next.21

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/url@11.0.0-6-next.18
- @verdaccio/utils@6.0.0-6-next.20

## 11.0.0-6-next.20

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/url@11.0.0-6-next.17
  - @verdaccio/utils@6.0.0-6-next.19

## 11.0.0-6-next.19

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/url@11.0.0-6-next.16
- @verdaccio/utils@6.0.0-6-next.18

## 11.0.0-6-next.18

### Patch Changes

- Updated dependencies [ce013d2f]
  - @verdaccio/url@11.0.0-6-next.15
  - @verdaccio/core@6.0.0-6-next.49
  - @verdaccio/utils@6.0.0-6-next.17

## 11.0.0-6-next.17

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/url@11.0.0-6-next.14

## 11.0.0-6-next.16

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/url@11.0.0-6-next.13
- @verdaccio/utils@6.0.0-6-next.15

## 11.0.0-6-next.15

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/url@11.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.14

## 11.0.0-6-next.14

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/url@11.0.0-6-next.11
  - @verdaccio/utils@6.0.0-6-next.13

## 11.0.0-6-next.13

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
  - @verdaccio/url@11.0.0-6-next.10
  - @verdaccio/utils@6.0.0-6-next.12

## 11.0.0-6-next.12

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/url@11.0.0-6-next.9
  - @verdaccio/utils@6.0.0-6-next.11

## 11.0.0-6-next.11

### Major Changes

- a828271d: refactor: download manifest endpoint and integrate fastify

  Much simpler API for fetching a package

  ```
   const manifest = await storage.getPackageNext({
        name,
        uplinksLook: true,
        req,
        version: queryVersion,
        requestOptions,
   });
  ```

  > not perfect, the `req` still is being passed to the proxy (this has to be refactored at proxy package) and then removed from here, in proxy we pass the request instance to the `request` library.

  ### Details

  - `async/await` sugar for getPackage()
  - Improve and reuse code between current implementation and new fastify endpoint (add scaffolding for request manifest)
  - Improve performance
  - Add new tests

  ### Breaking changes

  All storage plugins will stop to work since the storage uses `getPackageNext` method which is Promise based, I won't replace this now because will force me to update all plugins, I'll follow up in another PR. Currently will throw http 500

### Minor Changes

- 24b9be02: refactor: improve docker image build with strict dependencies and prod build

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/url@11.0.0-6-next.8

## 11.0.0-6-next.10

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9

## 11.0.0-6-next.9

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/url@11.0.0-6-next.7
  - @verdaccio/utils@6.0.0-6-next.8

## 11.0.0-6-next.8

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/url@11.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.7

## 11.0.0-6-next.7

### Patch Changes

- Updated dependencies [459b6fa7]
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/url@11.0.0-6-next.5

## 11.0.0-6-next.6

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5

## 11.0.0-6-next.5

### Patch Changes

- 648575aa: Bug Fixes

  - fix escaped slash in namespaced packages

  #### Related tickets

  https://github.com/verdaccio/verdaccio/pull/2193

- Updated dependencies [648575aa]
  - @verdaccio/utils@6.0.0-6-next.4

## 11.0.0-6-next.4

### Patch Changes

- Updated dependencies [cb2281a5]
  - @verdaccio/url@11.0.0-6-next.4

## 10.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr

## 10.0.0-alpha.2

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

## 10.0.0-alpha.1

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

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [9.7.2](https://github.com/verdaccio/monorepo/compare/v9.7.1...v9.7.2) (2020-07-20)

**Note:** Version bump only for package @verdaccio/streams

## [9.7.1](https://github.com/verdaccio/monorepo/compare/v9.7.0...v9.7.1) (2020-07-10)

**Note:** Version bump only for package @verdaccio/streams

# [9.7.0](https://github.com/verdaccio/monorepo/compare/v9.6.1...v9.7.0) (2020-06-24)

**Note:** Version bump only for package @verdaccio/streams

## [9.6.1](https://github.com/verdaccio/monorepo/compare/v9.6.0...v9.6.1) (2020-06-07)

**Note:** Version bump only for package @verdaccio/streams

# [9.5.0](https://github.com/verdaccio/monorepo/compare/v9.4.1...v9.5.0) (2020-05-02)

**Note:** Version bump only for package @verdaccio/streams

# [9.4.0](https://github.com/verdaccio/monorepo/compare/v9.3.4...v9.4.0) (2020-03-21)

**Note:** Version bump only for package @verdaccio/streams

## [9.3.2](https://github.com/verdaccio/monorepo/compare/v9.3.1...v9.3.2) (2020-03-08)

**Note:** Version bump only for package @verdaccio/streams

## [9.3.1](https://github.com/verdaccio/monorepo/compare/v9.3.0...v9.3.1) (2020-02-23)

**Note:** Version bump only for package @verdaccio/streams

# [9.3.0](https://github.com/verdaccio/monorepo/compare/v9.2.0...v9.3.0) (2020-01-29)

**Note:** Version bump only for package @verdaccio/streams

# [9.0.0](https://github.com/verdaccio/monorepo/compare/v8.5.3...v9.0.0) (2020-01-07)

**Note:** Version bump only for package @verdaccio/streams

## [8.5.2](https://github.com/verdaccio/monorepo/compare/v8.5.1...v8.5.2) (2019-12-25)

**Note:** Version bump only for package @verdaccio/streams

## [8.5.1](https://github.com/verdaccio/monorepo/compare/v8.5.0...v8.5.1) (2019-12-24)

**Note:** Version bump only for package @verdaccio/streams

# [8.5.0](https://github.com/verdaccio/monorepo/compare/v8.4.2...v8.5.0) (2019-12-22)

**Note:** Version bump only for package @verdaccio/streams

## [8.4.2](https://github.com/verdaccio/monorepo/compare/v8.4.1...v8.4.2) (2019-11-23)

**Note:** Version bump only for package @verdaccio/streams

## [8.4.1](https://github.com/verdaccio/monorepo/compare/v8.4.0...v8.4.1) (2019-11-22)

**Note:** Version bump only for package @verdaccio/streams

# [8.4.0](https://github.com/verdaccio/monorepo/compare/v8.3.0...v8.4.0) (2019-11-22)

**Note:** Version bump only for package @verdaccio/streams

# [8.3.0](https://github.com/verdaccio/monorepo/compare/v8.2.0...v8.3.0) (2019-10-27)

**Note:** Version bump only for package @verdaccio/streams

# [8.2.0](https://github.com/verdaccio/monorepo/compare/v8.2.0-next.0...v8.2.0) (2019-10-23)

**Note:** Version bump only for package @verdaccio/streams

# [8.2.0-next.0](https://github.com/verdaccio/monorepo/compare/v8.1.4...v8.2.0-next.0) (2019-10-08)

**Note:** Version bump only for package @verdaccio/streams

## [8.1.2](https://github.com/verdaccio/monorepo/compare/v8.1.1...v8.1.2) (2019-09-29)

**Note:** Version bump only for package @verdaccio/streams

## [8.1.1](https://github.com/verdaccio/monorepo/compare/v8.1.0...v8.1.1) (2019-09-26)

**Note:** Version bump only for package @verdaccio/streams

# [8.1.0](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.1...v8.1.0) (2019-09-07)

**Note:** Version bump only for package @verdaccio/streams

## [8.0.1-next.1](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.0...v8.0.1-next.1) (2019-08-29)

**Note:** Version bump only for package @verdaccio/streams

## [8.0.1-next.0](https://github.com/verdaccio/monorepo/compare/v8.0.0...v8.0.1-next.0) (2019-08-29)

**Note:** Version bump only for package @verdaccio/streams

# [8.0.0](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.4...v8.0.0) (2019-08-22)

**Note:** Version bump only for package @verdaccio/streams

# [8.0.0-next.4](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.3...v8.0.0-next.4) (2019-08-18)

**Note:** Version bump only for package @verdaccio/streams

# [8.0.0-next.2](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.1...v8.0.0-next.2) (2019-08-03)

**Note:** Version bump only for package @verdaccio/streams

# [8.0.0-next.1](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.0...v8.0.0-next.1) (2019-08-01)

**Note:** Version bump only for package @verdaccio/streams

# [8.0.0-next.0](https://github.com/verdaccio/monorepo/compare/v2.0.0...v8.0.0-next.0) (2019-08-01)

### Bug Fixes

- add es6 imports ([932a22d](https://github.com/verdaccio/monorepo/commit/932a22d))
- lint warnings ([444a99e](https://github.com/verdaccio/monorepo/commit/444a99e))

### Features

- drop node v6 support ([bb319c4](https://github.com/verdaccio/monorepo/commit/bb319c4))
- **build:** use typescript, jest 24 and babel 7 as stack BREAKING CHANGE: typescript build system requires a major release to avoid issues with old installations ([4743a9a](https://github.com/verdaccio/monorepo/commit/4743a9a))
- add stream library ([434628f](https://github.com/verdaccio/monorepo/commit/434628f))
- migration to typescript ([748ca92](https://github.com/verdaccio/monorepo/commit/748ca92))

# Change Log

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

# [2.0.0](https://github.com/verdaccio/streams/compare/v2.0.0-beta.0...v2.0.0) (2019-03-29)

### Features

- drop node v6 support ([5771eed](https://github.com/verdaccio/streams/commit/5771eed))

<a name="2.0.0-beta.0"></a>

# [2.0.0-beta.0](https://github.com/verdaccio/streams/compare/v1.0.0...v2.0.0-beta.0) (2019-01-27)

### Features

- migration to typescript ([4e1e959](https://github.com/verdaccio/streams/commit/4e1e959))
- **build:** use typescript, jest 24 and babel 7 as stack ([c93a980](https://github.com/verdaccio/streams/commit/c93a980))

### BREAKING CHANGES

- **build:** typescript build system requires a major release to avoid issues with old installations
