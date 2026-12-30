---
'@verdaccio/store': patch
---

Read cached package metadata once when the selected uplink can serve a fresh manifest.
This reduces storage reads and CPU work during concurrent installs. Verdaccio still
saves refreshed metadata and timestamps from earlier uplinks that replied with
`304 Not Modified`. No configuration change is needed.
