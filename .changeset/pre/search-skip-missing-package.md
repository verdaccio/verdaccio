---
'@verdaccio/store': patch
---

Fail the search when a package listed by the storage plugin cannot be read.

Search skips a package whose manifest cannot be read or mapped, so one bad package does not break the results for every other one. That skip also hid I/O errors: a failed manifest read returned `200` with partial results. Now only a package that is not found is skipped, for example a name left in the plugin's package list after an unpublish, with a warning in the log. Any other error reading a package fails the search. A manifest that cannot be mapped is still skipped.
