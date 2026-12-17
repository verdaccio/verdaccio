# Change Log

## 13.3.2

### Patch Changes

- 0dd9253: Keep the `latest` dist-tag on the same major line when `@verdaccio/package-filter` removes the version it pointed to.
  
  When a filtered or deprecated version was the target of `latest`, the plugin used to reassign `latest` to the most recently published remaining stable version, even if that version belonged to a different major line. For a package with several release tracks (for example `5.2.1` filtered out while `4.22.2` was published later), `latest` could jump from `5.x` to `4.x`.
  
  The replacement is now the newest stable version of the same major as the original `latest`, even if a custom tag such as `latest-5` also points to it. If no stable version of that major line remains, the previous selection is used, so `latest` always exists. Custom dist-tags such as `latest-4`, `next` or `beta` are still not recomputed.
- @verdaccio/core@8.4.3

## 13.3.1

### Patch Changes

- a9918ab: Update `minimatch` to 11.0.10 in the package access rules and in the package filter, with no change in behaviour for 6.x.
  
  The release fixes the upstream advisory GHSA-3924-r96c-gp9w, a low severity issue in the shared matcher cache of `minimatch` 11.0.6 to 11.0.9. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2

## 13.3.0

### Minor Changes

- df1d71d: Block and allow rules of the package filter accept glob patterns for package and scope names.
  
  A rule had to name each package or scope exactly. It can now use a pattern, so one rule covers a family of packages:
  
  ```yaml
  filters:
    '@verdaccio/package-filter':
      block:
        - scope: '@my-org-*'
        - package: 'react-*'
        - package: '@legacy/*'
          versions: '>=3.0.0'
  ```
  
  A scope pattern is matched against the scope name only, for example `@babel`, so write `@babel*` and not `@babel/*`. Exact names keep working as before, and an exact name is checked before a pattern of the same kind. Scope rules are still evaluated before package rules, so a scope that matches, by name or by pattern, covers every package in it. Existing configuration does not need to change. This brings the 8.x plugin to the same behaviour as the one shipped with Verdaccio 7; it arrives with the next `verdaccio` 6.x release.

### Patch Changes

- 500c3f4: Update `minimatch` to 11.0.9 in the package access rules and in the package filter, with no change in behaviour for 6.x.
  
  `minimatch` 10 is covered by the upstream advisory GHSA-g3hv-75wg-m249, fixed in the 11 line. Version 11 removes the `makeRe` API that `@verdaccio/core` used to match a package name against the `packages` rules of the configuration, so that match now goes through the supported matching function. Patterns keep their meaning: matching stays case-insensitive and the first rule that matches still wins, which a compatibility test suite checks pattern by pattern against the previous results.
  
  `@verdaccio/package-filter` moves to the same version. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1

## 13.2.5

### Patch Changes

- @verdaccio/core@8.4.0

## 13.2.4

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3

## 13.2.3

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2

## 13.2.2

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1

## 13.2.1

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0

## 13.2.0

### Minor Changes

- 367ba6a: feat(package-filter): add excludeDeprecated option

### Patch Changes

- Updated dependencies [4c0b6ba]
  - @verdaccio/core@8.2.2

## 13.1.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1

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

## 13.0.5

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/core@8.1.4

## 13.0.4

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/core@8.1.3

## 13.0.3

### Patch Changes

- dfa2903: perf(package-filter): skip manifest cleanup for packages that are not filtered

  `npm search` invokes `filter_metadata` once for every matched package, which made
  search disproportionately slow when the package-filter plugin was enabled
  ([#5837](https://github.com/verdaccio/verdaccio/issues/5837)). For a package that
  no rule applies to, the plugin still cloned the whole manifest and ran every
  cleanup pass (dist-tags, time, `_distfiles`, latest tag) even though nothing was
  removed.

  The filter now:

  - returns the manifest untouched, without cloning, when neither block rules nor a
    date threshold are configured;
  - runs the cleanup passes only when filtering actually removed or replaced a
    version (the manifest is already consistent otherwise);
  - computes `created`/`modified` in a single O(n) pass instead of sorting.

  Benchmark — `filter_metadata` on a 6000-version manifest (200 iterations each):

  | scenario                                  |  before |   after | speedup |
  | ----------------------------------------- | ------: | ------: | ------: |
  | package matches no rule (search hot path) | 22.6 ms |  6.7 ms |    3.4x |
  | block rule removes ~half the versions     | 26.3 ms | 20.3 ms |    1.3x |
  | no block rule / date threshold configured | 21.0 ms |  0.4 ms |     52x |

  Since `filter_metadata` runs once per matched package during search, this removes
  the per-package overhead that made search slow with many cached packages.

  Note: as a consequence the cleanup passes no longer rewrite metadata for manifests
  the plugin did not filter. Manifests served from storage are already consistent, so
  this is not observable in practice.

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2

## 13.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/core@8.1.1

## 13.0.1

### Patch Changes

- @verdaccio/core@8.1.0

## 13.0.0

### Minor Changes

- 641b38c: feat: add package-filter plugin

  Backport the package-filter plugin from next-9 to the 8.x branch. This plugin implements the ManifestFilter interface to control which package versions are visible to consumers, supporting block/allow rules by scope, package name, version range, publish date, and minimum age.

### Patch Changes

- f44ddfc: fix(package-filter): fix O(n²) complexity in cleanupDistFiles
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

## 13.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.38

## 13.0.0-next-8.5

### Patch Changes

- f44ddfc: fix(package-filter): fix O(n²) complexity in cleanupDistFiles

## 13.0.0-next-8.4

### Patch Changes

- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37

## 13.0.0-next-8.3

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/core@8.0.0-next-8.36

## 13.0.0-next-8.2

### Minor Changes

- 641b38c: feat: add package-filter plugin

  Backport the package-filter plugin from next-9 to the 8.x branch. This plugin implements the ManifestFilter interface to control which package versions are visible to consumers, supporting block/allow rules by scope, package name, version range, publish date, and minimum age.

### Patch Changes

- @verdaccio/core@8.0.0-next-8.35

## 14.0.0-next-9.32

### Patch Changes

- @verdaccio/core@9.0.0-next-9.8

## 14.0.0-next-9.31

### Patch Changes

- @verdaccio/core@9.0.0-next-9.7

## 14.0.0-next-9.30

### Patch Changes

- 8fb8763: - Add @verdaccio/package-filter plugin.
  - Fix filter plugin invocations in Storage.
    - Fix local manifest not filtered when no uplinks configured (e.g. they were removed at some point).
    - Fix only one filter plugin is applied (last).
- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6

## 13.0.0-next-8.28

### Patch Changes

- Plugin moved to Verdaccio monorepo.
  Previously it was hosted independently as verdaccio-plugin-delay-filter package.
