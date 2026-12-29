---
'@verdaccio/core': patch
'@verdaccio/store': patch
---

Fix `getLatest` to return the newest published version when a manifest has no
`dist-tags.latest` entry. It previously fell back to `versions[0]`, the oldest
version, because `semverSort` orders ascending. It now falls back to the highest
version, matching `normalizeDistTags`.

Closes #6599.
