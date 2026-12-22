---
'@verdaccio/middleware': patch
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
---

Fix the web UI loading assets, registry data, and tarball downloads from an internal host when a reverse proxy rewrites the Host header.

Browser requests now use the origin serving the UI and retain the configured registry path, including public URLs without a trailing slash. The registry URL shown to users remains unchanged. This fixes the affected 9.x prereleases; no configuration change is required.
