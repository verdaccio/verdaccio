---
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
---

Keep the package page usable while its README loads or retries.

A slow README delayed the install command even when the package metadata was ready. After a README failure, an automatic retry could close the raw manifest or clear the Versions filter and move focus away from the field. The page now shows the package details as soon as the metadata arrives. Only the README tab shows a placeholder while it waits.

The shared loading state affects Verdaccio 6.5.0 through 6.11.6 and 7.0.0 through 7.2.1. No registry configuration change is required.

Custom themes using `useVersion()` can use `isReadmeLoading` for the README and `isLoading` for the package metadata.
