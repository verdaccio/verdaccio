---
'verdaccio': patch
---

Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.

**Patch changes**

- `@verdaccio/config`, `@verdaccio/logger`: Fix the registry process being terminated by `SIGUSR2` when it logs to a file in `pretty` or `pretty-timestamped` format. ([#6576](https://github.com/verdaccio/verdaccio/pull/6576) by [@jotadeveloper](https://github.com/jotadeveloper))

  `SIGUSR2` is the signal to send after rotating the log file (for example from the `postrotate` step of `logrotate`) so the registry reopens the path it writes to. That is supported with the `json` format only. With `type: file` and a pretty format, nothing listened for the signal and it ended the process, so the first rotation stopped the registry. This affects the 9.x pre-releases; in 6.x the signal was already ignored.

  The pretty formats are meant for development and are still not rotated, but the signal no longer stops the registry: it is ignored, a warning is logged, and logging continues on the file that was already open. To rotate log files, use `format: json` (which is what `NODE_ENV=production` always produces) or the `copytruncate` mode of `logrotate`.

  The commented `redact` example in the default and Docker configuration files used `req.header.authorization` and `req.header.cookie`, which match nothing because the request headers are logged under `req.headers`. The example now uses the right paths and no longer lists `msg`, which replaced the whole text of every log line. Configurations copied from the old example keep working as before; update the two paths to redact those headers.
- `@verdaccio/ui-theme`: Reduce the JavaScript downloaded when opening the registry home page. The UI now loads README syntax highlighting on the package page, the dependencies, versions and uplinks panels when selected, and the JSON viewer when the raw manifest is opened. ([#6573](https://github.com/verdaccio/verdaccio/pull/6573) by [@jotadeveloper](https://github.com/jotadeveloper))

  If the manifest viewer fails to load, you can dismiss the error and keep using the package page.
- `@verdaccio/api`, `@verdaccio/auth`, `@verdaccio/config`, `@verdaccio/core`, `@verdaccio/loaders`, `@verdaccio/local-storage`, `@verdaccio/middleware`, `@verdaccio/node-api`, `@verdaccio/proxy`, `@verdaccio/search`, `@verdaccio/server`, `@verdaccio/store`, `@verdaccio/ui-theme`, `@verdaccio/web`: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash. ([#6578](https://github.com/verdaccio/verdaccio/pull/6578) by [@jotadeveloper](https://github.com/jotadeveloper))

  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- `@verdaccio/ui-theme`: Reduce the JavaScript downloaded on the registry home page and when opening a package. The package page loads syntax highlighting for common languages first. If a README uses another language, the UI loads the remaining grammars on demand. Code stays readable if that download fails. ([#6577](https://github.com/verdaccio/verdaccio/pull/6577) by [@jotadeveloper](https://github.com/jotadeveloper))

  The UI now shares its Markdown parser across the help, footer and information dialogs, uses the form library's built-in validation rules and relies on the theme's existing baseline styles. Dates and relative times follow the selected UI language using the browser's built-in formatters. This can change the wording of relative dates, for example from “a year ago” to “1 year ago” in English.

  The version filter loads only the matching logic it needs from semver. No registry configuration changes are required.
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
