---
'@verdaccio/api': patch
---

Fix Accept quality negotiation so a package manifest request that lists `application/json` without a q-value is not treated as less preferred than `application/vnd.npm.install-v1+json` with an explicit lower q-value.

HTTP quality values default to 1 when `q` is omitted. The previous parser assigned weight 0 to entries without `q`, so a request such as `Accept: application/vnd.npm.install-v1+json; q=0.5, application/json` could receive the abbreviated install manifest even though the full JSON representation was preferred. The registry now negotiates between the full and abbreviated representations with the correct quality and wildcard handling.

This affects Verdaccio releases that support abbreviated package metadata, including the 6.x and 7.x lines. No configuration changes are required.
