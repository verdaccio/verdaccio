---
'@verdaccio/api': patch
'@verdaccio/auth': patch
'@verdaccio/proxy': patch
'@verdaccio/store': patch
'@verdaccio/ui-components': patch
'@verdaccio/web': patch
---

The code behind each option under `flags` now lives in a `features/<name>` folder of every package it touches. The options, the HTTP API and everything exported from the package entry points stay the same.

If you import internal files through `@verdaccio/<package>/build/…`, use the package entry point instead: the files of these features moved to `build/features`.
