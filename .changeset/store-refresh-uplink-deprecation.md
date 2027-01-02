---
'@verdaccio/store': patch
---

Fix a version deprecated on the uplink after Verdaccio cached it never showing as deprecated.

When `npm deprecate` was run on the upstream registry for a version Verdaccio had already cached, the refreshed uplink metadata carried the message but it was dropped before the cached manifest was saved and returned. `npm install` printed no deprecation warning, `npm view` showed none, and the `excludeDeprecated` option of the package filter plugin kept serving the version, until the package was removed from the cache. Versions that were already deprecated when first cached were not affected.

Once the uplink metadata is refreshed after `maxage`, the uplink's message is now copied to the cached version and saved. A message set on the uplink replaces a different one set with `npm deprecate` against Verdaccio, while a deprecation set only on Verdaccio is kept. Removing a deprecation upstream is still not synced, because the cache cannot tell it apart from a version deprecated only on Verdaccio; remove it from Verdaccio with `npm deprecate <pkg>@<version> ""`.
