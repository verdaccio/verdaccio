---
'@verdaccio/config': minor
'@verdaccio/middleware': minor
'@verdaccio/store': patch
'@verdaccio/types': minor
'@verdaccio/ui-components': minor
'@verdaccio/ui-theme': minor
'@verdaccio/web': minor
---

Enable `web.experimental_ssr: true` in `config.yaml` to show public package information before the web UI finishes loading. Server rendering is experimental and off by default. Existing configurations and themes without a `render` hook continue to use client rendering.

The bundled theme renders up to 20 public packages on the home page and shows the selected version, description and README text on public package pages. The browser then loads the interactive UI, applies local preferences and refreshes data for signed-in users.

Server rendering checks anonymous access and bypasses the HTML cache. Private pages use the existing client flow. If rendering fails, takes longer than three seconds or would embed more than 512 KiB of initial JSON, the bundled theme falls back to the client.
