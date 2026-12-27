---
'@verdaccio/config': patch
'@verdaccio/core': patch
'@verdaccio/file-locking': patch
'@verdaccio/package-filter': patch
'@verdaccio/signature': patch
'@verdaccio/url': patch
---

Lower the minimum Node.js version of these packages to 22, so the 6.x line can use them too. The code does not change, and `verdaccio` itself still requires Node.js 24.
