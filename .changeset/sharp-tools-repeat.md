---
'@verdaccio/middleware': patch
'@verdaccio/types': patch
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
'@verdaccio/url': patch
---

Fix the web UI loading assets, registry data, and tarball downloads from an internal host when a reverse proxy rewrites the Host header.

Browser requests now use the origin serving the UI and retain the configured registry path. The registry URL shown to users remains unchanged. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. This fixes the affected 9.x prereleases; no configuration change is required.
