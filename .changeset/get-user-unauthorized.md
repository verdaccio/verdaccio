---
'verdaccio': patch
---

`GET /-/user/org.couchdb.user:<name>` now answers `401 Unauthorized` when the request carries credentials that Verdaccio does not accept (a wrong user or password, or an unknown or expired token).

Until now the endpoint answered `200` with `you are authenticated as 'undefined'`, so a client that checks the status code took rejected credentials for a valid login. Verdaccio 7 answers `401` in that case, and this release aligns 6.x with it. A request without credentials still answers `200`, now with `{ "ok": false }` instead of the misleading message. Requests with valid credentials are unchanged. No configuration change is required.
