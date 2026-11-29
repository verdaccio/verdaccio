---
'@verdaccio/proxy': patch
---

Restore uplink access as soon as the uplink answers again after an outage.

In Verdaccio 7.1.2, an uplink marked offline was only marked online again by a `2xx` response. A `304 Not Modified` for cached metadata, or a `404`, `401` or `403`, left it offline for another `fail_timeout`, and requests for uncached packages kept returning 404 without reaching the uplink. Any answer now counts as a successful recovery, except server errors and the statuses that are retried (such as `408` and `429`). No configuration change is needed.
