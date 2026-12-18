---
'@verdaccio/store': patch
---

Skip a package listed by the storage plugin that cannot be found when listing local packages.

The web UI lists local packages through `getLocalDatabase()`, which reads the manifest of every name the storage plugin lists. When one name had no manifest, for example a name left in the plugin's package list after the package is gone, the whole request failed with `404` and the web UI showed no packages at all. Now that name is skipped with a warning in the log, and the other packages are listed. Any other error reading a package still fails the request.
