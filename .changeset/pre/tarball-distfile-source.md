---
'@verdaccio/store': patch
---

Recover missing tarball records of cached packages from the uplinks.

When a cached package is missing the internal record of a tarball (`_distfiles`), Verdaccio now asks the uplinks configured for the package. This includes uplinks that serve their tarballs from another host, which returned `404` in this case. If an uplink cannot be reached in the meantime the response is `503`, so clients can retry. No configuration change is required.
