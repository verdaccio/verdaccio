---
'@verdaccio/logger': patch
'@verdaccio/config': patch
---

Fix the registry process being terminated by `SIGUSR2` when it logs to a file in `pretty` or `pretty-timestamped` format.

`SIGUSR2` is the signal to send after rotating the log file (for example from the `postrotate` step of `logrotate`) so the registry reopens the path it writes to. That is supported with the `json` format only. With `type: file` and a pretty format, nothing listened for the signal and it ended the process, so the first rotation stopped the registry. This affects the 9.x pre-releases; in 6.x the signal was already ignored.

The pretty formats are meant for development and are still not rotated, but the signal no longer stops the registry: it is ignored, a warning is logged, and logging continues on the file that was already open. To rotate log files, use `format: json` (which is what `NODE_ENV=production` always produces) or the `copytruncate` mode of `logrotate`.

The commented `redact` example in the default and Docker configuration files used `req.header.authorization` and `req.header.cookie`, which match nothing because the request headers are logged under `req.headers`. The example now uses the right paths and no longer lists `msg`, which replaced the whole text of every log line. Configurations copied from the old example keep working as before; update the two paths to redact those headers.
