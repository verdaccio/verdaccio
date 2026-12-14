---
'@verdaccio/api': patch
'@verdaccio/auth': patch
'@verdaccio/config': patch
'@verdaccio/core': patch
'@verdaccio/loaders': patch
'@verdaccio/local-storage': patch
'@verdaccio/middleware': patch
'@verdaccio/node-api': patch
'@verdaccio/proxy': patch
'@verdaccio/search': patch
'@verdaccio/server': patch
'@verdaccio/store': patch
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
'@verdaccio/web': patch
'verdaccio': patch
---

Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.

The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
