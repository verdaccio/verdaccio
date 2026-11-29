---
'verdaccio': patch
---

Skip non-SemVer version keys during loose lookup in `getVersion` so later matching versions resolve instead of returning 404.
