---
'verdaccio': patch
---

Reduce disk reads and CPU work for concurrent installs when all configured uplinks have fresh cached package metadata. Cached metadata is read and parsed once per request instead of being read again by the update path.
