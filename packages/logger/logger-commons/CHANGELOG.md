# @verdaccio/logger-commons

## 8.1.10

### Patch Changes

- @verdaccio/core@8.4.3

## 8.1.9

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2

## 8.1.8

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1
  - @verdaccio/logger-prettify@8.1.2

## 8.1.7

### Patch Changes

- Updated dependencies [2bda24a]
  - @verdaccio/logger-prettify@8.1.1
  - @verdaccio/core@8.4.0

## 8.1.6

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3

## 8.1.5

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2

## 8.1.4

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1

## 8.1.3

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0

## 8.1.2

### Patch Changes

- Updated dependencies [4c0b6ba]
  - @verdaccio/core@8.2.2

## 8.1.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1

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
  - @verdaccio/logger-prettify@8.1.0

## 8.0.5

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/core@8.1.4
  - @verdaccio/logger-prettify@8.0.3

## 8.0.4

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/core@8.1.3
  - @verdaccio/logger-prettify@8.0.2

## 8.0.3

### Patch Changes

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2

## 8.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/core@8.1.1
  - @verdaccio/logger-prettify@8.0.1

## 8.0.1

### Patch Changes

- @verdaccio/core@8.1.0

## 8.0.0

### Patch Changes

- 15dddbe: chore(logger): avoid message if level remains the same
- a1a73e9: feat(logger): support redacting sensitive data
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
- Updated dependencies [95e6c8f]
- Updated dependencies [df612fa]
- Updated dependencies [acb8a99]
- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0
  - @verdaccio/logger-prettify@8.0.0

## 8.0.0-next-8.38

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
  - @verdaccio/logger-prettify@8.0.0-next-8.5

## 8.0.0-next-8.35

### Patch Changes

- @verdaccio/core@8.0.0-next-8.35

## 8.0.0-next-8.34

### Patch Changes

- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34

## 8.0.0-next-8.33

### Patch Changes

- @verdaccio/core@8.0.0-next-8.33

## 8.0.0-next-8.32

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32

## 8.0.0-next-8.31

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

- @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- a1a73e9: feat(logger): support redacting sensitive data
- Updated dependencies [08e1b21]
- Updated dependencies [6a4d6dd]
  - @verdaccio/logger-prettify@8.0.0-next-8.4
  - @verdaccio/core@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- 95e6c8f: chore(deps): hooks, loaders, logger
- Updated dependencies [9350431]
- Updated dependencies [95e6c8f]
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/logger-prettify@8.0.0-next-8.3

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/logger-prettify@8.0.0-next-8.2

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- @verdaccio/core@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- @verdaccio/core@8.0.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- @verdaccio/core@8.0.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- 15dddbe: chore(logger): avoid message if level remains the same
- a049bba: chore(tests): temp folder naming
- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- e93d6a3: chore: auth package requires logger as parameter
- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/core@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/logger-prettify@8.0.0-next-8.1

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/logger-prettify@8.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support

### Patch Changes

- cf1b46c: fix: log spacing depending on the FORMAT and COLORS options
- Updated dependencies [47f61c6]
- Updated dependencies [cf1b46c]
- Updated dependencies [6e764e3]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [9db1554]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/logger-prettify@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- @verdaccio/core@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- @verdaccio/core@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- cf1b46c: fix: log spacing depending on the FORMAT and COLORS options
- Updated dependencies [cf1b46c]
  - @verdaccio/logger-prettify@7.0.0-next-7.3
  - @verdaccio/core@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/core@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [9db1554]
  - @verdaccio/logger-prettify@7.0.0-next-7.2
  - @verdaccio/core@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- @verdaccio/core@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/logger-prettify@7.0.0-next.1

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/logger-prettify@7.0.0-next.0

## 6.0.0

### Minor Changes

- 631abe1ac: feat: refactor logger

### Patch Changes

- 84b2dffdb: fix: restore wrong dependency version
- 65f88b826: bump logger packages
- 4a33e269b: fix: restore pino legacy version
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
- Updated dependencies [9718e0330]
- Updated dependencies [b702ea363]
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
- Updated dependencies [f859d2b1a]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [5167bb528]
- Updated dependencies [65f88b826]
- Updated dependencies [4a33e269b]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [4b29d715b]
- Updated dependencies [68ea21214]
- Updated dependencies [b849128de]
  - @verdaccio/core@6.0.0
  - @verdaccio/logger-prettify@6.0.0

## 6.0.0-6-next.44

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76

## 6.0.0-6-next.43

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75

## 6.0.0-6-next.42

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74

## 6.0.0-6-next.41

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73

## 6.0.0-6-next.40

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72

## 6.0.0-6-next.39

### Patch Changes

- 84b2dffdb: fix: restore wrong dependency version
  - @verdaccio/core@6.0.0-6-next.71

## 6.0.0-6-next.38

### Patch Changes

- 4a33e269: fix: restore pino legacy version
- Updated dependencies [4a33e269]
  - @verdaccio/logger-prettify@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.70

## 6.0.0-6-next.37

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69

## 6.0.0-6-next.36

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68

## 6.0.0-6-next.35

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67

## 6.0.0-6-next.34

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65

## 6.0.0-6-next.32

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64

## 6.0.0-6-next.31

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63

## 6.0.0-6-next.30

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62

## 6.0.0-6-next.29

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61

## 6.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60

## 6.0.0-6-next.27

### Patch Changes

- 65f88b82: bump logger packages
- Updated dependencies [65f88b82]
  - @verdaccio/logger-prettify@6.0.0-6-next.9
  - @verdaccio/core@6.0.0-6-next.59

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
