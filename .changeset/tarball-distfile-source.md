---
'verdaccio': patch
---

Recover the download location of cached tarballs from the uplinks.

When the local storage does not have the download location of a tarball, Verdaccio now asks the uplinks configured for the package and saves the location again once the tarball is cached. This includes uplinks that serve their tarballs from another host, which returned `404` in this case. If an uplink cannot be reached in the meantime the response is `503`, so clients can retry.

Uplinks configured with a path are now matched on whole path segments. No configuration change is required.
