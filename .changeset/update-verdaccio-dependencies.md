---
'verdaccio': patch
---

Update verdaccio dependencies to the `latest` npm dist-tag (`@verdaccio/ui-theme` tracks `next-9`):

- `@verdaccio/auth`: `8.1.10` → `8.1.11`
- `@verdaccio/middleware`: `8.2.4` → `8.2.5`
- `@verdaccio/signature`: `8.1.10` → `8.1.11`
- `@verdaccio/tarball`: `13.1.10` → `13.1.11`
- `@verdaccio/ui-theme`: `9.0.0-next-9.50` → `9.0.0-next-9.52`
- `@verdaccio/url`: `13.1.10` → `13.1.11`

**Patch changes**

- `@verdaccio/ui-theme`: Harden how the web UI handles community translations. ([#6616](https://github.com/verdaccio/verdaccio/pull/6616) by [@jotadeveloper](https://github.com/jotadeveloper))

  Translations come from Crowdin, where anyone can contribute. Only translations approved by a proofreader are now bundled with the UI, and each one is checked against its English source before a release: a string whose tags, variables or links differ from the source is left out. Strings that are not approved, or that are left out, are shown in English, so some languages can show more English text than before until their translations are reviewed. The settings dialog keeps showing the progress of each language.

  The UI also renders translated text more strictly, and the `npm adduser` and `npm publish` commands of the help guide are no longer translatable. No configuration change is required.
- `@verdaccio/middleware`, `@verdaccio/url`: Fix the web UI loading its assets from an internal host when a reverse proxy rewrites the Host header. ([#6612](https://github.com/verdaccio/verdaccio/pull/6612) by [@jotadeveloper](https://github.com/jotadeveloper))

  The page now references its assets by path, so the browser requests them from the origin that served the UI, and the configured registry path is kept. The registry URL shown to users does not change. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. No configuration change is required.
- `@verdaccio/ui-theme`: Fix the web UI loading assets, registry data, and tarball downloads from an internal host when a reverse proxy rewrites the Host header. ([#6606](https://github.com/verdaccio/verdaccio/pull/6606) by [@mbtools](https://github.com/mbtools))

  Browser requests now use the origin serving the UI and retain the configured registry path. The registry URL shown to users remains unchanged. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. This fixes the affected 9.x prereleases; no configuration change is required.
- `@verdaccio/auth`, `@verdaccio/signature`: Update the format of the default (legacy) API tokens. ([#6622](https://github.com/verdaccio/verdaccio/pull/6622) by [@jotadeveloper](https://github.com/jotadeveloper))

  `npm login` and `npm token create` now create tokens in the new format. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.

  Tokens in the new format are not accepted by earlier versions. When several instances share the same storage, upgrade all of them, and log in again after a downgrade.
