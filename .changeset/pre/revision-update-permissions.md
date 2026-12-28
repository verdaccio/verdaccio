---
'@verdaccio/api': patch
'@verdaccio/store': patch
---

Check the `publish` and `unpublish` permissions of a package consistently when it is updated.

Removing a version still needs only `unpublish` access. The other updates that npm sends with a package revision, such as `npm owner`, now need `publish` access as well.

Nothing changes when the same users have both permissions, as in the default configuration, or when `unpublish` is not configured. If your configuration gives them to different users, check that whoever manages the owners of a package has both. No configuration change is required otherwise.
