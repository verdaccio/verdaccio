---
'@verdaccio/core': patch
'@verdaccio/auth': patch
'@verdaccio/api': patch
'@verdaccio/middleware': patch
---

Let `npm login` replace a stale saved token.

npm sends the token saved in `.npmrc` with every login request. When that token was no longer valid, for example after a password change, once a JWT expired, or after a token from `npm token create` was revoked, the login was rejected with `401` or `403` and the token had to be removed by hand first. A rejected Bearer token on the login routes is now treated as anonymous, so the Basic credentials npm retries with decide the login. The same applies to a saved generated token that is read-only or used outside its CIDR whitelist. Basic credentials, and invalid tokens on every other route, are rejected as before. No configuration change is required. Affects Verdaccio 7; Verdaccio 5 and 6 ignored a rejected token and continued as anonymous.
