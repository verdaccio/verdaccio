---
'@verdaccio/config': patch
---

Fix a `TypeError` when the default configuration file is created with `XDG_CONFIG_HOME` set while `HOME` and `XDG_DATA_HOME` are undefined. The storage location is left at its default in that case.
