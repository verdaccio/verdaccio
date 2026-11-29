---
'verdaccio': patch
---

Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.

**Patch changes**

- `@verdaccio/store`: Fix the publish check against uplinks being skipped when `publish.allow_offline` is not set. ([#6511](https://github.com/verdaccio/verdaccio/pull/6511) by [@oz9un](https://github.com/oz9un))

  The docs and the default config describe `allow_offline: false` as the default, but the publish path only looked into the uplinks when the key was set to `false` explicitly. With the key unset, a version that already exists on an uplink could be published locally instead of being refused with `409`. An unset value now behaves like `false`, and `allow_offline: true` keeps skipping the lookup.
- `@verdaccio/store`: Publishing a version to a package that also exists on an uplink is only refused when the uplink already has that same version. ([#6512](https://github.com/verdaccio/verdaccio/pull/6512) by [@jotadeveloper](https://github.com/jotadeveloper))

  The uplink lookup made on publish refused every package whose name existed on an uplink, so a new version of an internal fork or of a private package with a name taken upstream answered `409`. Only the version being published is compared now, and other versions publish as before.

  The lookup also replaced the local `dist-tags` and `time` with the uplink's, so a refused publish could move `latest` back to an older upstream version. It now merges the uplink data over the local manifest, the same way a package read does, so `latest` only moves when the uplink has a newer one. It also asks the uplink on every publish instead of trusting a manifest cached within `maxage`. `publish.allow_offline: true` still skips the lookup.

  A publish is now refused with `503` when an uplink of the package cannot be checked (network error, timeout, or an error response other than `404`), because the version cannot be confirmed as free. This is the documented default and what 6.x does. A registry that has to publish without reaching its uplinks needs `publish.allow_offline: true`.
- `verdaccio-audit`: Forward only audit-safe request headers to registry.npmjs.org, so client credentials (authorization, cookie, proxy-authorization, npm-otp and arbitrary npm-prefixed headers) are not relayed upstream. ([#6503](https://github.com/verdaccio/verdaccio/pull/6503) by [@droyti46](https://github.com/droyti46))
- `@verdaccio/proxy`: Restore uplink access as soon as the uplink answers again after an outage. ([#6500](https://github.com/verdaccio/verdaccio/pull/6500) by [@azizu06](https://github.com/azizu06))

  In Verdaccio 7.1.2, an uplink marked offline was only marked online again by a `2xx` response. A `304 Not Modified` for cached metadata, or a `404`, `401` or `403`, left it offline for another `fail_timeout`, and requests for uncached packages kept returning 404 without reaching the uplink. Any answer now counts as a successful recovery, except server errors and the statuses that are retried (such as `408` and `429`). No configuration change is needed.
- `@verdaccio/store`: Ignore malformed `dist-tags` values and skip packages that fail to load during search, so one bad manifest no longer breaks `/-/v1/search` for everyone. ([#6502](https://github.com/verdaccio/verdaccio/pull/6502) by [@droyti46](https://github.com/droyti46))
- `@verdaccio/store`: Answer `503` instead of `404` when a package or tarball is not in the local storage and an uplink could not be checked. ([#6501](https://github.com/verdaccio/verdaccio/pull/6501) by [@atai](https://github.com/atai))

  A `404` told the client that the package or version does not exist, while it was only unreachable at that moment (network error, timeout, or an error response other than `404` from the uplink). Clients now get a `503` and can retry. A `404` from the uplink still answers `404`.
- `@verdaccio/store`: Fix `GET /:package/:version` returning `500 Internal Server Error` when the package has a version key that is not valid semver. ([#6506](https://github.com/verdaccio/verdaccio/pull/6506) by [@bardrop](https://github.com/bardrop))

  Some public packages have such keys in `versions`, for example `10000000000000000.0.0`, which is larger than `Number.MAX_SAFE_INTEGER` and is rejected by `semver`. When the requested version did not match a key exactly, the loose lookup compared it with every key and threw `TypeError: Invalid version` on the bad one. A missing version then answered 500 instead of 404, and a loose lookup such as `v1.0.0` could fail even though `1.0.0` exists. Keys that are not valid semver are now skipped during the loose lookup, so these requests answer 404 or the matching version again.
