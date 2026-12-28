---
'verdaccio': patch
---

Fix a version deprecated on the uplink not showing as deprecated in the cached package.

When `npm deprecate` was run on the upstream registry after Verdaccio had cached the package, the new deprecation message was dropped while refreshing the uplink metadata. `npm view` and the web UI showed no message and `npm install` printed no deprecation warning until the package was removed from the cache. The message is now copied to the cached version, and written to storage, whenever the uplink metadata is refreshed after `maxage`. A message from the uplink replaces a different one set on Verdaccio with `npm deprecate`; a deprecation set only on Verdaccio is kept. Removing a deprecation upstream is not propagated, because it cannot be told apart from a version deprecated only on Verdaccio. All 6.x releases are affected.
