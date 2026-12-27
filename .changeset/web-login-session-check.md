---
'@verdaccio/api': patch
'@verdaccio/web': patch
---

Improve the error handling of the login and signup endpoints.

With the experimental `webLogin` flag enabled, a browser login is now accepted only for a login session that is still pending, otherwise the response is `400`. Unexpected failures while logging in or creating a user are now logged and answered with `500`. No configuration change is required.
