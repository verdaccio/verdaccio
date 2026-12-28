---
'@verdaccio/web': patch
'@verdaccio/api': patch
'verdaccio-htpasswd': patch
---

Fix the registry process terminating when a login request contains malformed credentials.

Web and browser-assisted CLI logins now reject credentials with invalid types with HTTP 400. The htpasswd plugin also rejects invalid credential types and reports unexpected authentication failures through its callback. Valid logins and authentication failures for incorrect passwords retain their existing behavior.

This corrects a problem affecting Verdaccio 7.1.0 and the corresponding master packages. No configuration changes are required. Verdaccio 7 installations receive the correction when their bundled packages are updated to a release containing this fix.
