---
'@verdaccio/store': patch
---

Answer `503` instead of `404` when a package or tarball is not in the local storage and an uplink could not be checked.

A `404` told the client that the package or version does not exist, while it was only unreachable at that moment (network error, timeout, or an error response other than `404` from the uplink). Clients now get a `503` and can retry. A `404` from the uplink still answers `404`.
