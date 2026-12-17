---
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
---

Reduce the JavaScript downloaded on the registry home page and when opening a package. The package page loads syntax highlighting for common languages first. If a README uses another language, the UI loads the remaining grammars on demand. Code stays readable if that download fails.

The UI now shares its Markdown parser across the help, footer and information dialogs, uses the form library's built-in validation rules and relies on the theme's existing baseline styles. Dates and relative times follow the selected UI language using the browser's built-in formatters. This can change the wording of relative dates, for example from “a year ago” to “1 year ago” in English.

The version filter loads only the matching logic it needs from semver. No registry configuration changes are required.
