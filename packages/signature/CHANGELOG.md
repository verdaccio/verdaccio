# @verdaccio/signature

## 9.0.0-next-9.54

### Patch Changes

- Updated dependencies [77c62a4]
- Updated dependencies [c60334b]
  - @verdaccio/core@9.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/core@9.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- d772453: Update the format of the default (legacy) API tokens.
  
  `npm login` and `npm token create` now create tokens in the new format, the same one that 6.x uses. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.
  
  Two-factor records are also saved in the new format when they change; existing ones are still read. Earlier versions do not read the new format: when several instances share the same storage, upgrade all of them.
- @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/core@9.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- Updated dependencies [3ea6605]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/core@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- Updated dependencies [00040af]
- Updated dependencies [9ada3b9]
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/core@9.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/core@9.0.0-next-9.49

## 9.0.0-next-9.48

### Patch Changes

- Updated dependencies [ad7c804]
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/core@9.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/core@9.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/core@9.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/core@9.0.0-next-9.45

## 9.0.0-next-9.44

### Patch Changes

- Updated dependencies [7f75311]
  - @verdaccio/config@9.0.0-next-9.44
  - @verdaccio/core@9.0.0-next-9.44

## 9.0.0-next-9.43

### Patch Changes

- Updated dependencies [aeaf4d8]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/core@9.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/core@9.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/core@9.0.0-next-9.40

## 9.0.0-next-9.39

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/core@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- Updated dependencies [d8ff951]
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/core@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- Updated dependencies [5009e4d]
  - @verdaccio/config@9.0.0-next-9.36
  - @verdaccio/core@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
  - @verdaccio/core@9.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- Updated dependencies [950fd9f]
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/core@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- Updated dependencies [34cd0fb]
- Updated dependencies [59f1350]
- Updated dependencies [f3f8976]
- Updated dependencies [cbfcfd2]
- Updated dependencies [a4e2da0]
  - @verdaccio/config@9.0.0-next-9.32
  - @verdaccio/core@9.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31
  - @verdaccio/config@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30
- @verdaccio/config@9.0.0-next-9.30

## 9.0.0-next-9.29

### Patch Changes

- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29
  - @verdaccio/config@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28
  - @verdaccio/config@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27
- @verdaccio/config@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26
- @verdaccio/config@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- Updated dependencies [4861978]
- Updated dependencies [d7937a3]
  - @verdaccio/config@9.0.0-next-9.25
  - @verdaccio/core@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- @verdaccio/core@9.0.0-next-9.24
- @verdaccio/config@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23
  - @verdaccio/config@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- Updated dependencies [6795216]
- Updated dependencies [c499c4e]
  - @verdaccio/config@9.0.0-next-9.22
  - @verdaccio/core@9.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21
  - @verdaccio/config@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- @verdaccio/core@9.0.0-next-9.20
- @verdaccio/config@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - @verdaccio/core@9.0.0-next-9.19
  - @verdaccio/config@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- 62ebd31: fix: enforce generated npm token metadata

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

- 24c86d6: chore: align debug tags with package names
- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
  - @verdaccio/core@9.0.0-next-9.18
  - @verdaccio/config@9.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/config@9.0.0-next-9.17
  - @verdaccio/core@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/config@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- Updated dependencies [75caa33]
- Updated dependencies [3299cc7]
- Updated dependencies [ea8beb2]
  - @verdaccio/config@9.0.0-next-9.15
  - @verdaccio/core@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14
- @verdaccio/config@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13
  - @verdaccio/config@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- Updated dependencies [64c904a]
  - @verdaccio/config@9.0.0-next-9.12
  - @verdaccio/core@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- Updated dependencies [96cb0c4]
  - @verdaccio/config@9.0.0-next-9.11
  - @verdaccio/core@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- Updated dependencies [747d6ab]
  - @verdaccio/config@9.0.0-next-9.10
  - @verdaccio/core@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9
- @verdaccio/config@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- Updated dependencies [d68a86d]
  - @verdaccio/config@9.0.0-next-9.8
  - @verdaccio/core@9.0.0-next-9.8

## 9.0.0-next-9.7

### Major Changes

- f2e488d: feat!: remove deprecated AES encryption (aesEncryptDeprecated/aesDecryptDeprecated)

  ## Breaking Changes

  ### Removed deprecated AES encryption functions

  The legacy `aesEncryptDeprecated` and `aesDecryptDeprecated` functions (based on the deprecated Node.js `createCipher`/`createDecipher` APIs) have been removed. All encryption now uses the modern `aesEncrypt`/`aesDecrypt` functions based on `aes-256-ctr` with `createCipheriv`/`createDecipheriv`.

  **What changed:**

  - `aesEncryptDeprecated`, `aesDecryptDeprecated`, and `generateRandomSecretKeyDeprecated` are no longer exported from `@verdaccio/signature`.
  - The `packages/signature/src/legacy-signature` module has been deleted.
  - `@verdaccio/auth` no longer falls back to deprecated encryption for secrets longer than 32 characters.
  - `@verdaccio/config`: the `checkSecretKey()` method now **throws an error** if the secret is not exactly 32 characters long, instead of accepting longer keys with a deprecation warning.
  - The `Config` constructor no longer accepts a `configOverrideOptions` parameter (`forceMigrateToSecureLegacySignature`).
  - The `migrateToSecureLegacySignature` property has been removed from the `APITokenOptions` type and the default security configuration.
  - The `isNodeVersionGreaterThan21()` helper has been removed from `@verdaccio/config`.

  **Migration guide:**

  If your `.verdaccio-db.json` contains a secret key that is not exactly 32 characters long, you must generate a new one. Delete the `secret` field from `.verdaccio-db.json` and Verdaccio will auto-generate a valid 32-character key on next startup. Note that existing tokens encrypted with the old deprecated method will no longer be decryptable — users will need to re-authenticate.

### Patch Changes

- Updated dependencies [f2e488d]
  - @verdaccio/config@9.0.0-next-9.7
  - @verdaccio/core@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/config@9.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/config@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/config@9.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- Updated dependencies [66e7538]
  - @verdaccio/config@9.0.0-next-9.3
  - @verdaccio/core@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2
- @verdaccio/config@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/config@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
- Updated dependencies [34da6e6]
  - @verdaccio/config@9.0.0-next-9.0
  - @verdaccio/core@9.0.0-next-9.0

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
