---
'@verdaccio/auth': patch
'@verdaccio/api': patch
---

Let `npm login` replace a stale saved token.

npm sends the token saved in `.npmrc` with every login request. When that token was no longer valid, for example after a password change or once a JWT expired, the login was rejected with `401` or `403` and the token had to be removed by hand first. A rejected Bearer token on the login routes is now treated as anonymous, so the Basic credentials npm retries with decide the login. Basic credentials, and invalid tokens on every other route, are rejected as before. No configuration change is required. Affects Verdaccio 7; Verdaccio 5 and 6 ignored a rejected token and continued as anonymous.
