---
'verdaccio': patch
---

Update verdaccio dependencies to the `latest` npm dist-tag (`@verdaccio/ui-theme` tracks `next-9`):

- `@verdaccio/auth`: `8.1.9` → `8.1.10`
- `@verdaccio/config`: `8.4.2` → `8.4.3`
- `@verdaccio/core`: `8.4.2` → `8.4.3`
- `@verdaccio/hooks`: `8.1.10` → `8.1.11`
- `@verdaccio/loaders`: `8.1.9` → `8.1.10`
- `@verdaccio/local-storage-legacy`: `11.4.9` → `11.4.10`
- `@verdaccio/logger`: `8.1.9` → `8.1.10`
- `@verdaccio/middleware`: `8.2.3` → `8.2.4`
- `@verdaccio/package-filter`: `13.3.1` → `13.3.2`
- `@verdaccio/signature`: `8.1.9` → `8.1.10`
- `@verdaccio/tarball`: `13.1.9` → `13.1.10`
- `@verdaccio/url`: `13.1.9` → `13.1.10`
- `verdaccio-audit`: `13.1.10` → `13.1.11`
- `verdaccio-htpasswd`: `13.1.9` → `13.1.10`

**Patch changes**

- `@verdaccio/package-filter`: Keep the `latest` dist-tag on the same major line when `@verdaccio/package-filter` removes the version it pointed to. ([#6594](https://github.com/verdaccio/verdaccio/pull/6594) by [@jotadeveloper](https://github.com/jotadeveloper))

  When a filtered or deprecated version was the target of `latest`, the plugin used to reassign `latest` to the most recently published remaining stable version, even if that version belonged to a different major line. For a package with several release tracks (for example `5.2.1` filtered out while `4.22.2` was published later), `latest` could jump from `5.x` to `4.x`.

  The replacement is now the newest stable version of the same major as the original `latest`, even if a custom tag such as `latest-5` also points to it. If no stable version of that major line remains, the previous selection is used, so `latest` always exists. Custom dist-tags such as `latest-4`, `next` or `beta` are still not recomputed.
- `verdaccio-audit`: Forward only audit-safe request headers to registry.npmjs.org, so client credentials (authorization, cookie, proxy-authorization, npm-otp and arbitrary npm-prefixed headers) are not relayed upstream. ([#6592](https://github.com/verdaccio/verdaccio/pull/6592) by [@jotadeveloper](https://github.com/jotadeveloper))
- `@verdaccio/config`: Fix a `TypeError` when the default configuration file is created with `XDG_CONFIG_HOME` set while `HOME` and `XDG_DATA_HOME` are undefined. The storage location is left at its default in that case. ([#6595](https://github.com/verdaccio/verdaccio/pull/6595) by [@jotadeveloper](https://github.com/jotadeveloper))
