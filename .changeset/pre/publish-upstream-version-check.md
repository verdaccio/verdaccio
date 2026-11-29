---
'@verdaccio/store': patch
---

Publishing a version to a package that also exists on an uplink is only refused when the uplink already has that same version.

The uplink lookup made on publish refused every package whose name existed on an uplink, so a new version of an internal fork or of a private package with a name taken upstream answered `409`. Only the version being published is compared now, and other versions publish as before.

The lookup also replaced the local `dist-tags` and `time` with the uplink's, so a refused publish could move `latest` back to an older upstream version. It now merges the uplink data over the local manifest, the same way a package read does, so `latest` only moves when the uplink has a newer one. It also asks the uplink on every publish instead of trusting a manifest cached within `maxage`. `publish.allow_offline: true` still skips the lookup.

A publish is now refused with `503` when an uplink of the package cannot be checked (network error, timeout, or an error response other than `404`), because the version cannot be confirmed as free. This is the documented default and what 6.x does. A registry that has to publish without reaching its uplinks needs `publish.allow_offline: true`.
