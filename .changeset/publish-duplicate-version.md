---
'@verdaccio/store': patch
---

Refuse a version that another publish has just added, instead of replacing its metadata.

When the same version of a package was published twice at the same time, both publishes could pass the check for an existing version. The second one then replaced the metadata of the first, while the tarball of the first stayed in the storage. The digest in the metadata no longer matched the tarball, so clients failed the integrity check when installing that version.

The version is now checked again while the package is locked for the update, and the second publish gets the usual HTTP 409. The problem is most likely with a storage plugin shared by several Verdaccio processes, and the check is only as reliable as the package lock of that plugin.

This affects Verdaccio 7; Verdaccio 6 already checks the version during the update. No configuration changes are required. A version that was already published with a wrong digest is not repaired: unpublish it, or publish a new version.
