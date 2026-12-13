---
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
---

Reduce the JavaScript downloaded when opening the registry home page. The UI now loads README syntax highlighting on the package page, the dependencies, versions and uplinks panels when selected, and the JSON viewer when the raw manifest is opened.

If the manifest viewer fails to load, you can dismiss the error and keep using the package page.
