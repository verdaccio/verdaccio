---
'@verdaccio/core': patch
'@verdaccio/package-filter': patch
---

Update `minimatch` to 11.0.10 in the package access rules and in the package filter, with no change in behaviour for 6.x.

The release fixes the upstream advisory GHSA-3924-r96c-gp9w, a low severity issue in the shared matcher cache of `minimatch` 11.0.6 to 11.0.9. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
