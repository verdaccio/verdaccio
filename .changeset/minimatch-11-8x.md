---
'@verdaccio/core': patch
'@verdaccio/package-filter': patch
---

Update `minimatch` to 11.0.9 in the package access rules and in the package filter, with no change in behaviour for 6.x.

`minimatch` 10 is covered by the upstream advisory GHSA-g3hv-75wg-m249, fixed in the 11 line. Version 11 removes the `makeRe` API that `@verdaccio/core` used to match a package name against the `packages` rules of the configuration, so that match now goes through the supported matching function. Patterns keep their meaning: matching stays case-insensitive and the first rule that matches still wins, which a compatibility test suite checks pattern by pattern against the previous results.

`@verdaccio/package-filter` moves to the same version. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
