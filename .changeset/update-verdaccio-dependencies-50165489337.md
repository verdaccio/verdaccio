---
'verdaccio': patch
---

Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.

**Patch changes**

- `@verdaccio/ui-theme`: Harden how the web UI handles community translations. ([#6616](https://github.com/verdaccio/verdaccio/pull/6616) by [@jotadeveloper](https://github.com/jotadeveloper))

  Translations come from Crowdin, where anyone can contribute. Only translations approved by a proofreader are now bundled with the UI, and each one is checked against its English source before a release: a string whose tags, variables or links differ from the source is left out. Strings that are not approved, or that are left out, are shown in English, so some languages can show more English text than before until their translations are reviewed. The settings dialog keeps showing the progress of each language.

  The UI also renders translated text more strictly, and the `npm adduser` and `npm publish` commands of the help guide are no longer translatable. No configuration change is required.
- `@verdaccio/auth`, `@verdaccio/web`: Apply the settings of the tokens created with `npm token create` to the web endpoints too, the same way the registry API does. Web sessions and `npm login` tokens are not affected, and no configuration change is required. ([#6625](https://github.com/verdaccio/verdaccio/pull/6625) by [@jotadeveloper](https://github.com/jotadeveloper))
- `@verdaccio/config`: chore(config): add missing flags to config.yaml ([#6608](https://github.com/verdaccio/verdaccio/pull/6608) by [@mbtools](https://github.com/mbtools))
- `@verdaccio/api`, `@verdaccio/web`: Improve the error handling of the login and signup endpoints. ([#6620](https://github.com/verdaccio/verdaccio/pull/6620) by [@jotadeveloper](https://github.com/jotadeveloper))

  With the experimental `webLogin` flag enabled, a browser login is now accepted only for a login session that is still pending, otherwise the response is `400`. Unexpected failures while logging in or creating a user are now logged and answered with `500`. No configuration change is required.
- `@verdaccio/middleware`, `@verdaccio/ui-theme`, `@verdaccio/url`: Fix the web UI loading assets, registry data, and tarball downloads from an internal host when a reverse proxy rewrites the Host header. ([#6606](https://github.com/verdaccio/verdaccio/pull/6606) by [@mbtools](https://github.com/mbtools))

  Browser requests now use the origin serving the UI and retain the configured registry path. The registry URL shown to users remains unchanged. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. This fixes the affected 9.x prereleases; no configuration change is required.
- `@verdaccio/hooks`: A notification is logged as failed when the service replies with a redirect that cannot be followed. No configuration change is required. ([#6629](https://github.com/verdaccio/verdaccio/pull/6629) by [@jotadeveloper](https://github.com/jotadeveloper))
- `@verdaccio/hooks`: Notifications are no longer logged as failed when the service receives them but does not reply with JSON, as Slack does with a plain `ok`. The result now depends only on the HTTP status of the reply, the same way as in 6.x. No configuration change is required. ([#6627](https://github.com/verdaccio/verdaccio/pull/6627) by [@jotadeveloper](https://github.com/jotadeveloper))
- `@verdaccio/store`: Recover missing tarball records of cached packages from the uplinks. ([#6619](https://github.com/verdaccio/verdaccio/pull/6619) by [@jotadeveloper](https://github.com/jotadeveloper))

  When a cached package is missing the internal record of a tarball (`_distfiles`), Verdaccio now asks the uplinks configured for the package. This includes uplinks that serve their tarballs from another host, which returned `404` in this case. If an uplink cannot be reached in the meantime the response is `503`, so clients can retry. No configuration change is required.
- `@verdaccio/store`, `@verdaccio/tarball`: Limit the work done to calculate the file count and unpacked size of a published package. ([#6621](https://github.com/verdaccio/verdaccio/pull/6621) by [@jotadeveloper](https://github.com/jotadeveloper))

  When the client does not send `dist.fileCount` and `dist.unpackedSize`, Verdaccio calculates them for packages that unpack to 200 MB or less. Larger packages are still published, but without those fields, and a warning is logged. The web UI and `npm view` do not show the size of those versions. Values sent by the client are kept. No configuration change is required.
- `@verdaccio/api`, `@verdaccio/store`: Check the `publish` and `unpublish` permissions of a package consistently when it is updated. ([#6632](https://github.com/verdaccio/verdaccio/pull/6632) by [@jotadeveloper](https://github.com/jotadeveloper))

  Removing a version still needs only `unpublish` access. The other updates that npm sends with a package revision, such as `npm owner`, now need `publish` access as well.

  Nothing changes when the same users have both permissions, as in the default configuration, or when `unpublish` is not configured. If your configuration gives them to different users, check that whoever manages the owners of a package has both. No configuration change is required otherwise.
- `@verdaccio/auth`, `@verdaccio/signature`: Update the format of the default (legacy) API tokens. ([#6624](https://github.com/verdaccio/verdaccio/pull/6624) by [@jotadeveloper](https://github.com/jotadeveloper))

  `npm login` and `npm token create` now create tokens in the new format, the same one that 6.x uses. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.

  Two-factor records are also saved in the new format when they change; existing ones are still read. Earlier versions do not read the new format: when several instances share the same storage, upgrade all of them.
