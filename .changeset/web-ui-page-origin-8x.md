---
'@verdaccio/middleware': patch
'@verdaccio/url': patch
---

Fix the web UI loading its assets from an internal host when a reverse proxy rewrites the Host header.

The page now references its assets by path, so the browser requests them from the origin that served the UI, and the configured registry path is kept. The registry URL shown to users does not change. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. No configuration change is required.
