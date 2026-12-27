---
'@verdaccio/tarball': patch
'@verdaccio/store': patch
---

Limit the work done to calculate the file count and unpacked size of a published package.

Packages that unpack to more than 200 MB are still published, but without `dist.fileCount` and `dist.unpackedSize`, and a warning is logged. The web UI and `npm view` do not show the size of those versions. No configuration change is required.
