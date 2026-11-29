---
'verdaccio': patch
---

Update verdaccio dependencies to the `latest` npm dist-tag (`@verdaccio/ui-theme` tracks `next-9`):

- `@verdaccio/auth`: `8.1.7` → `8.1.8`
- `@verdaccio/config`: `8.4.0` → `8.4.1`
- `@verdaccio/core`: `8.4.0` → `8.4.1`
- `@verdaccio/hooks`: `8.1.8` → `8.1.9`
- `@verdaccio/loaders`: `8.1.7` → `8.1.8`
- `@verdaccio/local-storage-legacy`: `11.4.7` → `11.4.8`
- `@verdaccio/logger`: `8.1.7` → `8.1.8`
- `@verdaccio/middleware`: `8.2.1` → `8.2.2`
- `@verdaccio/package-filter`: `13.2.5` → `13.3.0`
- `@verdaccio/search-indexer`: `8.1.0` → `8.1.1`
- `@verdaccio/signature`: `8.1.7` → `8.1.8`
- `@verdaccio/streams`: `10.3.0` → `10.3.1`
- `@verdaccio/tarball`: `13.1.7` → `13.1.8`
- `@verdaccio/ui-theme`: `9.0.0-next-9.46` → `9.0.0-next-9.47`
- `@verdaccio/url`: `13.1.7` → `13.1.8`
- `verdaccio-audit`: `13.1.8` → `13.1.9`
- `verdaccio-htpasswd`: `13.1.7` → `13.1.8`

**Minor changes**

- `@verdaccio/package-filter`: Block and allow rules of the package filter accept glob patterns for package and scope names. ([#6538](https://github.com/verdaccio/verdaccio/pull/6538) by [@jotadeveloper](https://github.com/jotadeveloper))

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

**Patch changes**

- `@verdaccio/core`, `@verdaccio/package-filter`: Update `minimatch` to 11.0.9 in the package access rules and in the package filter, with no change in behaviour for 6.x. ([#6539](https://github.com/verdaccio/verdaccio/pull/6539) by [@jotadeveloper](https://github.com/jotadeveloper))

  `minimatch` 10 is covered by the upstream advisory GHSA-g3hv-75wg-m249, fixed in the 11 line. Version 11 removes the `makeRe` API that `@verdaccio/core` used to match a package name against the `packages` rules of the configuration, so that match now goes through the supported matching function. Patterns keep their meaning: matching stays case-insensitive and the first rule that matches still wins, which a compatibility test suite checks pattern by pattern against the previous results.

  `@verdaccio/package-filter` moves to the same version. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
- `@verdaccio/auth`, `@verdaccio/config`, `@verdaccio/core`, `@verdaccio/hooks`, `@verdaccio/loaders`, `@verdaccio/local-storage-legacy`, `@verdaccio/logger`, `@verdaccio/middleware`, `@verdaccio/package-filter`, `@verdaccio/search-indexer`, `@verdaccio/signature`, `@verdaccio/streams`, `@verdaccio/tarball`, `@verdaccio/url`, `verdaccio-audit`, `verdaccio-htpasswd`: Release every package of the 8.x line together, with no change in behaviour for 6.x. (`cd71912` by [@juanpicado](https://github.com/juanpicado))

  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
