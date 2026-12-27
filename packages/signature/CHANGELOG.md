# @verdaccio/signature

## 8.1.11

### Patch Changes

- 96dae31: Update the format of the default (legacy) API tokens.
  
  `npm login` and `npm token create` now create tokens in the new format. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.
  
  Tokens in the new format are not accepted by earlier versions. When several instances share the same storage, upgrade all of them, and log in again after a downgrade.

## 8.1.10

### Patch Changes

- Updated dependencies [a0e295d]
  - @verdaccio/config@8.4.3
  - @verdaccio/core@8.4.3

## 8.1.9

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2
  - @verdaccio/config@8.4.2

## 8.1.8

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1
  - @verdaccio/config@8.4.1

## 8.1.7

### Patch Changes

- Updated dependencies [2bda24a]
- Updated dependencies [7ab1032]
  - @verdaccio/config@8.4.0
  - @verdaccio/core@8.4.0

## 8.1.6

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3
  - @verdaccio/config@8.3.3

## 8.1.5

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2
  - @verdaccio/config@8.3.2

## 8.1.4

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1
  - @verdaccio/config@8.3.1

## 8.1.3

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0
  - @verdaccio/config@8.3.0

## 8.1.2

### Patch Changes

- Updated dependencies [02413f4]
- Updated dependencies [4c0b6ba]
  - @verdaccio/config@8.2.2
  - @verdaccio/core@8.2.2

## 8.1.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1
  - @verdaccio/config@8.2.1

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
  - @verdaccio/config@8.2.0
  - @verdaccio/core@8.2.0

## 8.0.5

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/config@8.1.4
  - @verdaccio/core@8.1.4

## 8.0.4

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/config@8.1.3
  - @verdaccio/core@8.1.3

## 8.0.3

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

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2
  - @verdaccio/config@8.1.2

## 8.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/config@8.1.1
  - @verdaccio/core@8.1.1

## 8.0.1

### Patch Changes

- Updated dependencies [a7bd788]
  - @verdaccio/config@8.1.0
  - @verdaccio/core@8.1.0

## 8.0.0

### Patch Changes

- 4e14aff: chore(deps): signature, utils
- 2fef671: chore(signature): remove duplicate code
- 4296efb: fix: update dependencies
- 3ef4a49: fix: support JWT sign and verify options
- Updated dependencies [641b38c]
- Updated dependencies [0588605]
- Updated dependencies [ba71932]
- Updated dependencies [a1a73e9]
- Updated dependencies [05f03b3]
- Updated dependencies [64a7fc0]
- Updated dependencies [184632c]
- Updated dependencies [bb478f2]
- Updated dependencies [b671a38]
- Updated dependencies [6a4d6dd]
- Updated dependencies [4adaa83]
- Updated dependencies [9509b63]
- Updated dependencies [1ee9cae]
- Updated dependencies [bf0e09a]
- Updated dependencies [2fef671]
- Updated dependencies [f8a321f]
- Updated dependencies [13ff0d4]
- Updated dependencies [3dd1959]
- Updated dependencies [ca91b9a]
- Updated dependencies [9350431]
- Updated dependencies [4296efb]
- Updated dependencies [df612fa]
- Updated dependencies [acb8a99]
- Updated dependencies [96d2f0f]
  - @verdaccio/config@8.0.0
  - @verdaccio/core@8.0.0

## 8.0.0-next-8.30

### Patch Changes

- Updated dependencies [1ee9cae]
  - @verdaccio/config@8.0.0-next-8.38
  - @verdaccio/core@8.0.0-next-8.38

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37
  - @verdaccio/config@8.0.0-next-8.37

## 8.0.0-next-8.28

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/config@8.0.0-next-8.36
  - @verdaccio/core@8.0.0-next-8.36

## 8.0.0-next-8.27

### Patch Changes

- Updated dependencies [641b38c]
  - @verdaccio/config@8.0.0-next-8.35
  - @verdaccio/core@8.0.0-next-8.35

## 8.0.0-next-8.26

### Patch Changes

- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34
  - @verdaccio/config@8.0.0-next-8.34

## 8.0.0-next-8.25

### Patch Changes

- Updated dependencies [3dd1959]
  - @verdaccio/config@8.0.0-next-8.33
  - @verdaccio/core@8.0.0-next-8.33

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32
- @verdaccio/config@8.0.0-next-8.32

## 8.0.0-next-8.23

### Patch Changes

- Updated dependencies [b5eccfc]
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31

## 8.0.0-next-8.22

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/config@8.0.0-next-8.30

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29

## 8.0.0-next-8.20

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/config@8.0.0-next-8.28

## 8.0.0-next-8.19

### Patch Changes

- @verdaccio/config@8.0.0-next-8.27
- @verdaccio/core@8.0.0-next-8.27

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/config@8.0.0-next-8.26
- @verdaccio/core@8.0.0-next-8.26

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [3aff890]
- Updated dependencies [b24f513]
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.16

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/config@8.0.0-next-8.24

## 8.0.0-next-8.15

### Patch Changes

- Updated dependencies [b671a38]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.14

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
- Updated dependencies [05f03b3]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/config@8.0.0-next-8.22

## 8.0.0-next-8.13

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/config@8.0.0-next-8.21

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [08e1b21]
- Updated dependencies [a1a73e9]
- Updated dependencies [6a4d6dd]
  - @verdaccio/config@8.0.0-next-8.20
  - @verdaccio/core@8.0.0-next-8.20

## 8.0.0-next-8.11

### Patch Changes

- 4e14aff: chore(deps): signature, utils
- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/config@8.0.0-next-8.19

## 8.0.0-next-8.10

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18
- @verdaccio/config@8.0.0-next-8.18

## 8.0.0-next-8.9

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.17

## 8.0.0-next-8.8

### Patch Changes

- 2fef671: chore(signature): remove duplicate code
- 3ef4a49: fix: support JWT sign and verify options
- Updated dependencies [72c3cbb]
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [2fef671]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/config@8.0.0-next-8.16
  - @verdaccio/core@8.0.0-next-8.16

## 8.0.0-next-8.7

### Patch Changes

- @verdaccio/config@8.0.0-next-8.15

## 8.0.0-next-8.6

### Patch Changes

- Updated dependencies [b9fea38]
- Updated dependencies [bb478f2]
  - @verdaccio/config@8.0.0-next-8.14

## 8.0.0-next-8.5

### Patch Changes

- e4a1539: chore: package.json maintenance
- Updated dependencies [b3fa5df]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/config@8.0.0-next-8.13

## 8.0.0-next-8.4

### Patch Changes

- @verdaccio/config@8.0.0-next-8.12

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/config@8.0.0-next-8.11

## 8.0.0-next-8.2

### Patch Changes

- Updated dependencies [bf0e09a]
  - @verdaccio/config@8.0.0-next-8.10

## 8.0.0-next-8.1

### Minor Changes

- 6a8154c: feat: update logger pino to latest

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support
- b6d5652: support for createCipher backward compatible
- f047cc8: refactor: auth with legacy sign support
- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- 312bc10: chore: export signature options type

## 7.0.0-next-7.5

### Minor Changes

- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

## 7.0.0-next-7.4

### Minor Changes

- b6d5652: support for createCipher backward compatible

## 7.0.0-next.3

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

## 7.0.0-next.2

### Patch Changes

- 312bc100f: chore: export signature options type

## 7.0.0-next.1

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

## 6.0.0

### Minor Changes

- ddb6a2239: feat: signature package
- dc571aabd: feat: add forceEnhancedLegacySignature

## 6.0.0-6-next.2

### Minor Changes

- ddb6a223: feat: signature package
- dc571aab: feat: add forceEnhancedLegacySignature
