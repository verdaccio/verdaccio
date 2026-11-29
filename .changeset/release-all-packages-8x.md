---
'@verdaccio/auth': patch
'@verdaccio/config': patch
'@verdaccio/core': patch
'@verdaccio/file-locking': patch
'@verdaccio/hooks': patch
'@verdaccio/loaders': patch
'@verdaccio/local-storage-legacy': patch
'@verdaccio/logger': patch
'@verdaccio/logger-commons': patch
'@verdaccio/logger-prettify': patch
'@verdaccio/middleware': patch
'@verdaccio/package-filter': patch
'@verdaccio/search-indexer': patch
'@verdaccio/signature': patch
'@verdaccio/streams': patch
'@verdaccio/tarball': patch
'@verdaccio/test-helper': patch
'@verdaccio/types': patch
'@verdaccio/url': patch
'verdaccio-audit': patch
'verdaccio-auth-memory': patch
'verdaccio-htpasswd': patch
'verdaccio-memory': patch
---

Release every package of the 8.x line together, with no change in behaviour for 6.x.

`@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
