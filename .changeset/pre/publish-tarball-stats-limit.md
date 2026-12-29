---
'@verdaccio/tarball': patch
'@verdaccio/store': patch
---

Limit the work done to calculate the file count and unpacked size of a published package.

When the client does not send `dist.fileCount` and `dist.unpackedSize`, Verdaccio calculates them for packages that unpack to 200 MB or less. Larger packages are still published, but without those fields, and a warning is logged. The web UI and `npm view` do not show the size of those versions. Values sent by the client are kept. No configuration change is required.
