---
'verdaccio': patch
---

Update verdaccio dependencies to the `latest` npm dist-tag (`@verdaccio/ui-theme` tracks `next-9`):

- `@verdaccio/middleware`: `8.2.4` → `8.2.5`
- `@verdaccio/tarball`: `13.1.10` → `13.1.11`
- `@verdaccio/ui-theme`: `9.0.0-next-9.50` → `9.0.0-next-9.51`
- `@verdaccio/url`: `13.1.10` → `13.1.11`

**Patch changes**

- `@verdaccio/middleware`, `@verdaccio/url`: Fix the web UI loading its assets from an internal host when a reverse proxy rewrites the Host header. ([#6612](https://github.com/verdaccio/verdaccio/pull/6612) by [@jotadeveloper](https://github.com/jotadeveloper))

  The page now references its assets by path, so the browser requests them from the origin that served the UI, and the configured registry path is kept. The registry URL shown to users does not change. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. No configuration change is required.
- `@verdaccio/ui-theme`: Fix the web UI loading assets, registry data, and tarball downloads from an internal host when a reverse proxy rewrites the Host header. ([#6606](https://github.com/verdaccio/verdaccio/pull/6606) by [@mbtools](https://github.com/mbtools))

  Browser requests now use the origin serving the UI and retain the configured registry path. The registry URL shown to users remains unchanged. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. This fixes the affected 9.x prereleases; no configuration change is required.
