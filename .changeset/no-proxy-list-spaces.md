---
'@verdaccio/proxy': patch
---

Fix `no_proxy` entries being ignored when the list has spaces after the commas.

With a value such as `no_proxy: localhost, registry.internal`, only the first host was excluded. Requests to `registry.internal` still went through `http_proxy` / `https_proxy`, and clients got `503 uplink is offline` when the proxy could not reach it. The same happened with a list folded over several lines in `config.yaml`, with `no_proxy` in an uplink, and with the `no_proxy` / `NO_PROXY` environment variable.

Whitespace around the entries is now removed, as the npm CLI does with its own `noproxy` setting, and empty entries, such as the one after a trailing comma, are skipped. Other lists behave as before, and no configuration change is needed.

Verdaccio 7.0.0 to 7.2.1 are affected. Verdaccio 6 accepted a full host name after a single space, so the problem can first appear after upgrading from 6 to 7. Until the update, removing the spaces from the list avoids it.
