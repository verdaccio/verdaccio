---
'verdaccio': patch
---

Read and parse a cached manifest once per uplink refresh instead of twice. The
second read is skipped when the stored file did not change while the uplinks
were asked, which lowers the peak memory of requests for very large packages.

Storage plugins opt in with the optional `getPackageFingerprint` method. Plugins
without it keep the previous behavior.
