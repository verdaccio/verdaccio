---
'verdaccio': patch
---

Update verdaccio dependencies to the `latest` npm dist-tag (`@verdaccio/ui-theme` tracks `next-9`):

- `@verdaccio/auth`: `8.1.8` → `8.1.9`
- `@verdaccio/config`: `8.4.1` → `8.4.2`
- `@verdaccio/core`: `8.4.1` → `8.4.2`
- `@verdaccio/hooks`: `8.1.9` → `8.1.10`
- `@verdaccio/loaders`: `8.1.8` → `8.1.9`
- `@verdaccio/local-storage-legacy`: `11.4.8` → `11.4.9`
- `@verdaccio/logger`: `8.1.8` → `8.1.9`
- `@verdaccio/middleware`: `8.2.2` → `8.2.3`
- `@verdaccio/package-filter`: `13.3.0` → `13.3.1`
- `@verdaccio/signature`: `8.1.8` → `8.1.9`
- `@verdaccio/tarball`: `13.1.8` → `13.1.9`
- `@verdaccio/ui-theme`: `9.0.0-next-9.47` → `9.0.0-next-9.50`
- `@verdaccio/url`: `13.1.8` → `13.1.9`
- `verdaccio-audit`: `13.1.9` → `13.1.10`
- `verdaccio-htpasswd`: `13.1.8` → `13.1.9`

**Patch changes**

- `@verdaccio/ui-theme`: Reduce the JavaScript downloaded when opening the registry home page. The UI now loads README syntax highlighting on the package page, the dependencies, versions and uplinks panels when selected, and the JSON viewer when the raw manifest is opened. ([#6573](https://github.com/verdaccio/verdaccio/pull/6573) by [@jotadeveloper](https://github.com/jotadeveloper))

  If the manifest viewer fails to load, you can dismiss the error and keep using the package page.
- `@verdaccio/ui-theme`: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash. ([#6578](https://github.com/verdaccio/verdaccio/pull/6578) by [@jotadeveloper](https://github.com/jotadeveloper))

  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- `@verdaccio/ui-theme`: Reduce the JavaScript downloaded on the registry home page and when opening a package. The package page loads syntax highlighting for common languages first. If a README uses another language, the UI loads the remaining grammars on demand. Code stays readable if that download fails. ([#6577](https://github.com/verdaccio/verdaccio/pull/6577) by [@jotadeveloper](https://github.com/jotadeveloper))

  The UI now shares its Markdown parser across the help, footer and information dialogs, uses the form library's built-in validation rules and relies on the theme's existing baseline styles. Dates and relative times follow the selected UI language using the browser's built-in formatters. This can change the wording of relative dates, for example from “a year ago” to “1 year ago” in English.

  The version filter loads only the matching logic it needs from semver. No registry configuration changes are required.
- `@verdaccio/core`, `@verdaccio/package-filter`: Update `minimatch` to 11.0.10 in the package access rules and in the package filter, with no change in behaviour for 6.x. ([#6552](https://github.com/verdaccio/verdaccio/pull/6552) by [@jotadeveloper](https://github.com/jotadeveloper))

  The release fixes the upstream advisory GHSA-3924-r96c-gp9w, a low severity issue in the shared matcher cache of `minimatch` 11.0.6 to 11.0.9. Existing `packages` rules and filter configuration do not need to change; the update arrives with the next `verdaccio` 6.x release.
- `@verdaccio/ui-theme`: Render the home page package list with `@tanstack/react-virtual` instead of `react-virtualized`, and drop three runtime dependencies of `@verdaccio/ui-components`. ([#6571](https://github.com/verdaccio/verdaccio/pull/6571) by [@jotadeveloper](https://github.com/jotadeveloper))

  `react-virtualized` is no longer maintained and was imported through its CommonJS build. The package list keeps the same behaviour: it scrolls with the window, measures each row, and only renders the rows near the viewport. `PackageList` takes the same props as before.

  `js-base64` and `localstorage-memory` are replaced by a few lines of code that use the platform (`atob`, `TextDecoder`, an in-memory `Storage`), and `lodash-es` is no longer used at runtime. Session tokens with base64url payloads and non-ASCII claims are decoded as before, and the login session still falls back to memory when `localStorage` is blocked.

  The web UI now builds on Material UI 9 (from 7), `i18next` 27, `react-i18next` 18 and `@hookform/resolvers` 7. The interface looks and behaves the same; layout props that Material UI 9 no longer accepts on `Box`, `Typography` and `Grid` moved into `sx`.

  The version history of the package page is virtualized as well: a package with thousands of versions used to render one row per version, and now only the rows near the viewport exist. The version filter keeps a single debounce timer instead of starting one per keystroke.

  The raw manifest viewer opens packages with thousands of versions without freezing the page: any nested object or array with more than 100 entries, such as `versions` and `time` of a long-lived package, now starts folded and is expanded on demand. Smaller manifests look the same as before.

  For projects that build a custom UI on top of `@verdaccio/ui-components`:

  - The components that receive `packageMeta` (`ActionBar`, `Dependencies`, `Developers`, `FundButton`, `Repository`, `UpLinks`, `Versions`, `RawViewer`) are typed with `PackageMetaInterface` instead of `any`, and `ManifestWeb.dist` is typed too. Code that passed objects of another shape now fails type-checking; the runtime behaviour is unchanged.
  - `useCustomTheme()` returns the theme context directly and throws a descriptive error when it is called outside `ThemeProvider`. It used to return `undefined` there, which failed later on the first property access.
  - `@mui/material`, `@mui/icons-material` and `@mui/system` are now `9.x`. A custom UI that renders these components next to its own Material UI code must use the same major, and its own code has to follow the Material UI 9 migration (system props such as `display` or `padding` go in `sx`, `InputProps` becomes `slotProps.input`).
