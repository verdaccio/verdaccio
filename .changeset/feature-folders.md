---
'@verdaccio/api': patch
'@verdaccio/auth': patch
'@verdaccio/store': patch
'@verdaccio/ui-components': patch
'@verdaccio/web': patch
---

The code behind `flags.stage`, `flags.tfa` and `flags.tarballMetadata` now lives in a `features/<name>` folder of each package. The options, the HTTP API and everything exported from the package entry points stay the same.

If you import internal files through `@verdaccio/<package>/build/…`, use the package entry point instead: the files of these three features moved to `build/features`.
