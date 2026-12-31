---
'@verdaccio/local-storage-legacy': minor
---

Add `getPackageFingerprint`, which identifies the stored manifest without
reading it. Verdaccio uses it to skip reading an unchanged manifest twice.
