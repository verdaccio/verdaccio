# Changelog

## 7.2.1

### Patch Changes

- 060aa70: chore: update the Docker image to Node.js 24.24.0, the latest 24.x release
- 3c289cd: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Patch changes**
  
  - `@verdaccio/config`, `@verdaccio/logger`: Fix the registry process being terminated by `SIGUSR2` when it logs to a file in `pretty` or `pretty-timestamped` format. ([#6576](https://github.com/verdaccio/verdaccio/pull/6576) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    `SIGUSR2` is the signal to send after rotating the log file (for example from the `postrotate` step of `logrotate`) so the registry reopens the path it writes to. That is supported with the `json` format only. With `type: file` and a pretty format, nothing listened for the signal and it ended the process, so the first rotation stopped the registry. This affects the 9.x pre-releases; in 6.x the signal was already ignored.
  
    The pretty formats are meant for development and are still not rotated, but the signal no longer stops the registry: it is ignored, a warning is logged, and logging continues on the file that was already open. To rotate log files, use `format: json` (which is what `NODE_ENV=production` always produces) or the `copytruncate` mode of `logrotate`.
  
    The commented `redact` example in the default and Docker configuration files used `req.header.authorization` and `req.header.cookie`, which match nothing because the request headers are logged under `req.headers`. The example now uses the right paths and no longer lists `msg`, which replaced the whole text of every log line. Configurations copied from the old example keep working as before; update the two paths to redact those headers.
  - `@verdaccio/ui-theme`: Reduce the JavaScript downloaded when opening the registry home page. The UI now loads README syntax highlighting on the package page, the dependencies, versions and uplinks panels when selected, and the JSON viewer when the raw manifest is opened. ([#6573](https://github.com/verdaccio/verdaccio/pull/6573) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    If the manifest viewer fails to load, you can dismiss the error and keep using the package page.
  - `@verdaccio/api`, `@verdaccio/auth`, `@verdaccio/config`, `@verdaccio/core`, `@verdaccio/loaders`, `@verdaccio/local-storage`, `@verdaccio/middleware`, `@verdaccio/node-api`, `@verdaccio/proxy`, `@verdaccio/search`, `@verdaccio/server`, `@verdaccio/store`, `@verdaccio/ui-theme`, `@verdaccio/web`: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash. ([#6578](https://github.com/verdaccio/verdaccio/pull/6578) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
  - `@verdaccio/ui-theme`: Reduce the JavaScript downloaded on the registry home page and when opening a package. The package page loads syntax highlighting for common languages first. If a README uses another language, the UI loads the remaining grammars on demand. Code stays readable if that download fails. ([#6577](https://github.com/verdaccio/verdaccio/pull/6577) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    The UI now shares its Markdown parser across the help, footer and information dialogs, uses the form library's built-in validation rules and relies on the theme's existing baseline styles. Dates and relative times follow the selected UI language using the browser's built-in formatters. This can change the wording of relative dates, for example from “a year ago” to “1 year ago” in English.
  
    The version filter loads only the matching logic it needs from semver. No registry configuration changes are required.
  - `@verdaccio/ui-theme`: Render the home page package list with `@tanstack/react-virtual` instead of `react-virtualized`, and drop three runtime dependencies of `@verdaccio/ui-components`. ([#6571](https://github.com/verdaccio/verdaccio/pull/6571) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    `react-virtualized` is no longer maintained and was imported through its CommonJS build. The package list keeps the same behaviour: it scrolls with the window, measures each row, and only renders the rows near the viewport. `PackageList` takes the same props as before.
  
    `js-base64` and `localstorage-memory` are replaced by a few lines of code that use the platform (`atob`, `TextDecoder`, an in-memory `Storage`), and `lodash-es` is no longer used at runtime. Session tokens with base64url payloads and non-ASCII claims are decoded as before, and the login session still falls back to memory when `localStorage` is blocked.
  
    The web UI now builds on Material UI 9 (from 7), `i18next` 27, `react-i18next` 18 and `@hookform/resolvers` 7. The interface looks and behaves the same; layout props that Material UI 9 no longer accepts on `Box`, `Typography` and `Grid` moved into `sx`.
  
    The version history of the package page is virtualized as well: a package with thousands of versions used to render one row per version, and now only the rows near the viewport exist. The version filter keeps a single debounce timer instead of starting one per keystroke.
  
    The raw manifest viewer opens packages with thousands of versions without freezing the page: any nested object or array with more than 100 entries, such as `versions` and `time` of a long-lived package, now starts folded and is expanded on demand. Smaller manifests look the same as before.
  
    For projects that build a custom UI on top of `@verdaccio/ui-components`:
  
    - The components that receive `packageMeta` (`ActionBar`, `Dependencies`, `Developers`, `FundButton`, `Repository`, `UpLinks`, `Versions`, `RawViewer`) are typed with `PackageMetaInterface` instead of `any`, and `ManifestWeb.dist` is typed too. Code that passed objects of another shape now fails type-checking; the runtime behaviour is unchanged.
    - `useCustomTheme()` returns the theme context directly and throws a descriptive error when it is called outside `ThemeProvider`. It used to return `undefined` there, which failed later on the first property access.
    - `@mui/material`, `@mui/icons-material` and `@mui/system` are now `9.x`. A custom UI that renders these components next to its own Material UI code must use the same major, and its own code has to follow the Material UI 9 migration (system props such as `display` or `padding` go in `sx`, `InputProps` becomes `slotProps.input`).
- c53b89c: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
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

## 7.2.0

### Minor Changes

- b8a0b07: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Minor changes**
  
  - `@verdaccio/config`, `@verdaccio/store`: Sign locally published packages with an operator-provided EC P-256 key so they ([#6547](https://github.com/verdaccio/verdaccio/pull/6547) by [@dianmorales](https://github.com/dianmorales))
    can be verified with `npm audit signatures`.
  
    Enable `flags.signatures` and configure a PEM file path in `security.signing.key`.
    Verdaccio computes SHA-512 integrity from each published tarball, rejects
    mismatched client checksums before saving the version, and creates the registry
    signature, including when approving staged publications. It exposes its public
    keys ahead of uplink keys at `/-/npm/v1/keys`. Uplink versions retain their
    original signatures. Publication behavior is unchanged without the flag or key;
    a `security.signing` section configured while the flag is off is ignored and
    reported with a warning at startup.
  
    Before enabling a live registry with existing local packages, back up storage
    and run `verdaccio-admin storage sign --dry-run`, then `storage sign --yes`, with
    the signing configuration and an identity allowed to publish those packages.
    The command validates stored tarballs, signs local versions under the package
    lock, preserves publication dates and tags, and skips valid active signatures.
    Missing or corrupt tarballs and denied permissions cause a nonzero exit code;
    resolve these failures before enabling the registry, because npm reports
    unsigned packages when their registry exposes signing keys.
  
    An optional UTC `security.signing.expires` limits the active key's lifetime.
    Rotate before expiry and retain former public PEMs and their original expiry
    under `security.signing.previous`. Restart to load new keys. Invalid or expired
    active keys fail startup, and an active key that expires while running stops
    creating signatures. See https://verdaccio.org/docs/signatures for the migration and
    rotation steps. Configurations in the same process now keep their security
    settings isolated rather than sharing mutated defaults.
  
  **Patch changes**
  
  - `@verdaccio/store`: Fail the search when a package listed by the storage plugin cannot be read. ([#6507](https://github.com/verdaccio/verdaccio/pull/6507) by [@lsobolew](https://github.com/lsobolew))
  
    Search skips a package whose manifest cannot be read or mapped, so one bad package does not break the results for every other one. That skip also hid I/O errors: a failed manifest read returned `200` with partial results. Now only a package that is not found is skipped, for example a name left in the plugin's package list after an unpublish, with a warning in the log. Any other error reading a package fails the search. A manifest that cannot be mapped is still skipped.
  - `@verdaccio/package-filter`: Keep the `latest` dist-tag on the same major line when `@verdaccio/package-filter` removes the version it pointed to. ([#6499](https://github.com/verdaccio/verdaccio/pull/6499) by [@yuminn-k](https://github.com/yuminn-k))
  
    When a filtered or deprecated version was the target of `latest`, the plugin used to reassign `latest` to the most recently published remaining stable version, even if that version belonged to a different major line. For a package with several release tracks (for example `5.2.1` filtered out while `4.22.2` was published later), `latest` could jump from `5.x` to `4.x`.
  
    The replacement is now the newest stable version of the same major as the original `latest`, even if a custom tag such as `latest-5` also points to it. If no stable version of that major line remains, the previous selection is used, so `latest` always exists. Custom dist-tags such as `latest-4`, `next` or `beta` are still not recomputed.

## 7.1.3

### Patch Changes

- 953c17f: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Patch changes**
  
  - `@verdaccio/store`: Fix the publish check against uplinks being skipped when `publish.allow_offline` is not set. ([#6511](https://github.com/verdaccio/verdaccio/pull/6511) by [@oz9un](https://github.com/oz9un))
  
    The docs and the default config describe `allow_offline: false` as the default, but the publish path only looked into the uplinks when the key was set to `false` explicitly. With the key unset, a version that already exists on an uplink could be published locally instead of being refused with `409`. An unset value now behaves like `false`, and `allow_offline: true` keeps skipping the lookup.
  - `@verdaccio/store`: Publishing a version to a package that also exists on an uplink is only refused when the uplink already has that same version. ([#6512](https://github.com/verdaccio/verdaccio/pull/6512) by [@jotadeveloper](https://github.com/jotadeveloper))
  
    The uplink lookup made on publish refused every package whose name existed on an uplink, so a new version of an internal fork or of a private package with a name taken upstream answered `409`. Only the version being published is compared now, and other versions publish as before.
  
    The lookup also replaced the local `dist-tags` and `time` with the uplink's, so a refused publish could move `latest` back to an older upstream version. It now merges the uplink data over the local manifest, the same way a package read does, so `latest` only moves when the uplink has a newer one. It also asks the uplink on every publish instead of trusting a manifest cached within `maxage`. `publish.allow_offline: true` still skips the lookup.
  
    A publish is now refused with `503` when an uplink of the package cannot be checked (network error, timeout, or an error response other than `404`), because the version cannot be confirmed as free. This is the documented default and what 6.x does. A registry that has to publish without reaching its uplinks needs `publish.allow_offline: true`.
  - `verdaccio-audit`: Forward only audit-safe request headers to registry.npmjs.org, so client credentials (authorization, cookie, proxy-authorization, npm-otp and arbitrary npm-prefixed headers) are not relayed upstream. ([#6503](https://github.com/verdaccio/verdaccio/pull/6503) by [@droyti46](https://github.com/droyti46))
  - `@verdaccio/proxy`: Restore uplink access as soon as the uplink answers again after an outage. ([#6500](https://github.com/verdaccio/verdaccio/pull/6500) by [@azizu06](https://github.com/azizu06))
  
    In Verdaccio 7.1.2, an uplink marked offline was only marked online again by a `2xx` response. A `304 Not Modified` for cached metadata, or a `404`, `401` or `403`, left it offline for another `fail_timeout`, and requests for uncached packages kept returning 404 without reaching the uplink. Any answer now counts as a successful recovery, except server errors and the statuses that are retried (such as `408` and `429`). No configuration change is needed.
  - `@verdaccio/store`: Ignore malformed `dist-tags` values and skip packages that fail to load during search, so one bad manifest no longer breaks `/-/v1/search` for everyone. ([#6502](https://github.com/verdaccio/verdaccio/pull/6502) by [@droyti46](https://github.com/droyti46))
  - `@verdaccio/store`: Answer `503` instead of `404` when a package or tarball is not in the local storage and an uplink could not be checked. ([#6501](https://github.com/verdaccio/verdaccio/pull/6501) by [@atai](https://github.com/atai))
  
    A `404` told the client that the package or version does not exist, while it was only unreachable at that moment (network error, timeout, or an error response other than `404` from the uplink). Clients now get a `503` and can retry. A `404` from the uplink still answers `404`.
  - `@verdaccio/store`: Fix `GET /:package/:version` returning `500 Internal Server Error` when the package has a version key that is not valid semver. ([#6506](https://github.com/verdaccio/verdaccio/pull/6506) by [@bardrop](https://github.com/bardrop))
  
    Some public packages have such keys in `versions`, for example `10000000000000000.0.0`, which is larger than `Number.MAX_SAFE_INTEGER` and is rejected by `semver`. When the requested version did not match a key exactly, the loose lookup compared it with every key and threw `TypeError: Invalid version` on the bad one. A missing version then answered 500 instead of 404, and a loose lookup such as `v1.0.0` could fail even though `1.0.0` exists. Keys that are not valid semver are now skipped during the loose lookup, so these requests answer 404 or the matching version again.
- ec97365: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  The bumped versions carry no changelog entries of their own.

## 7.1.2

### Patch Changes

- e9fd841: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Patch changes**
  
  - `@verdaccio/middleware`: Fix requests returning 404 when Verdaccio's Express application is mounted under ([#6483](https://github.com/verdaccio/verdaccio/pull/6483))
    a path such as `/registry`. The request logger now preserves the path Express
    uses to route requests while continuing to log the complete original URL. This
    restores web package listing, search, login, and registry API requests under the
    mount path, including when middleware plugins continue asynchronously.
  
    The default suppression of static-file and successful ping logs also works under
    the mount path; failed pings remain visible. No configuration changes are needed.
    The problem was reproduced on the 9.x development line at
    `9.0.0-next-9.45`. The separate asynchronous web-routing failure reported in
    Verdaccio 6.x requires the fixes for that release line.
  - `@verdaccio/ui-theme`: Fix the web UI failing to load parts of itself when Verdaccio is served under `url_prefix`. ([#6480](https://github.com/verdaccio/verdaccio/pull/6480))
  
    The UI loads some of its files on demand, such as the code and styles of the package detail page. Those requests went to `/-/static/` at the root of the host instead of below `url_prefix`, so behind a reverse proxy that only forwards the prefix they failed with 404. Package pages then showed "Something went wrong", and other pages could lose styles. The UI now requests these files relative to its own location, so they follow `url_prefix`. Registries served at the root of a host behave as before.
  
    This affected `@verdaccio/ui-theme` 9.0.0-next-9.2 and later, the web UI Verdaccio 6 and 7 ship. A reverse proxy rule that forwards `/-/static/` at the root to Verdaccio as a workaround is no longer needed.
  
    No configuration change is needed.
  - `@verdaccio/proxy`, `@verdaccio/store`: Fix the `X-Forwarded-For` header sent to uplinks. ([#6476](https://github.com/verdaccio/verdaccio/pull/6476))
  
    Tarball requests to an uplink carried the literal value `undefined`, because no client address is passed on that path. A reverse proxy or firewall in front of the uplink could log, rate limit or reject those requests under a bogus address. The header is now only generated when the client address is known, so tarball requests carry no `X-Forwarded-For`, as in 6.x.
  
    Metadata requests forward the `X-Forwarded-For` chain the client request arrived with, followed by the client address. Since 7.x they sent the client address alone and dropped the incoming chain that 6.x forwarded.
  
    An `X-Forwarded-For` value set in the `headers` option of an uplink takes precedence however the header name is capitalised. A lower-case `x-forwarded-for` lost against the generated value on tarball requests.
  
    When the uplink goes through `http_proxy` or `https_proxy` no client-origin header is generated, as before; a value set in the uplink `headers` is still sent.
  
    No configuration change is needed.

## 7.1.1

### Patch Changes

- e3415f7: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Patch changes**
  
  - `@verdaccio/ui-theme`: chore(ui-theme): type clean-up ([#6456](https://github.com/verdaccio/verdaccio/pull/6456))
  - `@verdaccio/store`: chore(store): type clean-up ([#6457](https://github.com/verdaccio/verdaccio/pull/6457))
  - `@verdaccio/api`: Abort the storage read of a tarball download when the client disconnects before the response finishes. ([#6465](https://github.com/verdaccio/verdaccio/pull/6465))
  - `@verdaccio/proxy`: Fix the `via` header sent to an uplink growing with every request when the uplink has a `headers` option in the config. ([#6463](https://github.com/verdaccio/verdaccio/pull/6463))
  - `@verdaccio/store`: chore(store): skip storing secret if it's not changed ([#6458](https://github.com/verdaccio/verdaccio/pull/6458))

## 7.1.0

### Minor Changes

- 62163c2: Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.
  
  **Minor changes**
  
  - `@verdaccio/config`, `@verdaccio/store`, `@verdaccio/tarball`, `@verdaccio/web`: Add the experimental `flags.tarballMetadata` option, which lets the web UI show the README of the exact version being viewed and fills missing `dist.fileCount`/`dist.unpackedSize` from the tarball itself. ([#6409](https://github.com/verdaccio/verdaccio/pull/6409))
  
    The npm registry does not always include READMEs in package metadata: for some large packages (for example `react`) the README field is empty for every version, and Verdaccio by default keeps only the latest README for locally published packages (`publish.keep_readmes`). The web UI then showed "No README data found" or the README of a different version.
  
    With the flag on, a tarball is only ever unpacked in two situations: in the background right after a version is published, and when the web UI asks for a README the manifest does not have, reading the cached tarball or fetching it from the uplink. Package installs never unpack tarballs, so install performance is unaffected. The README is kept in memory, and `dist.fileCount`/`dist.unpackedSize` are written into the cached manifest when the uplink did not provide them. At most two tarballs are read at a time, and duplicate requests share one read.
  
    Tarballs larger than `tarball_metadata.max_size_mb` (default 20) are never unpacked; those versions keep the previous fallback to the latest README. The flag is off by default and the option may change or be removed in a later prerelease:
  
    ```yaml
    flags:
      tarballMetadata: true
    tarball_metadata:
      max_size_mb: 20
    ```
  - `@verdaccio/middleware`, `@verdaccio/proxy`, `@verdaccio/store`, `@verdaccio/ui-theme`, `@verdaccio/web`: Show the provenance and registry signature of a version in the web UI. ([#6447](https://github.com/verdaccio/verdaccio/pull/6447))
  
    The package sidebar gets a "Provenance" section, under "Distribution", when the selected version carries a sigstore attestation or a registry signature, the fields registry.npmjs.org attaches to every version it signs. Its chip reads "Provenance: SLSA v1" for a version with provenance and "Registry signature" for one that only has a signature. Clicking it opens a dialog with the statement type, the signing key ids and a link to the attestation bundle. Nothing is verified in the browser: the dialog states what the registry metadata contains, and verification remains the job of `npm audit signatures`.
  
    The dialog also shows what the provenance statement says about the build, read from the attestation bundle by a new web endpoint, `GET /-/verdaccio/data/package/provenance/<name>?v=<version>`: the builder (GitHub Actions, self-hosted or not, or GitLab CI/CD, the two environments npm and Yarn generate provenance in), the source repository, ref and commit, the workflow file or job, the build run and the Sigstore transparency log entry, each linked to its origin. The endpoint relays the bundle from the uplink the version was synced from, applies the package access rules and answers 404 for versions without attestations. The build details therefore need an uplink that serves the npm attestation endpoint, `/-/npm/v1/attestations/<name>@<version>`, as registry.npmjs.org does; a Verdaccio upstream will only do so once it gains the registry signature routes, which are a separate change, and against such upstreams the dialog shows the summary and the bundle link alone. The request is made only when the dialog opens and only when the server announces the endpoint through the new `capabilities.provenance` UI option, so the theme keeps working against older servers without a single failing request: the chip, the dialog summary and the bundle link come from the sidebar data alone, and the build details simply stay out.
  - `@verdaccio/api`, `@verdaccio/config`, `@verdaccio/core`, `@verdaccio/middleware`, `@verdaccio/proxy`, `@verdaccio/store`: Make `npm audit signatures` work through Verdaccio for packages proxied from an uplink, behind the experimental `flags.signatures` setting. ([#6450](https://github.com/verdaccio/verdaccio/pull/6450))
  
    Verdaccio already kept the `dist.signatures` and `dist.attestations` fields that registry.npmjs.org attaches to every version, but it did not serve the two routes the npm CLI reads to verify them. npm resolves signing keys by registry host, so against Verdaccio it requested `GET /-/npm/v1/keys`, received a 404 and aborted the whole command with `EMISSINGSIGNATUREKEY` on the first package coming from npmjs. Attestation bundles are fetched from the registry the package was installed from as well, so `GET /-/npm/v1/attestations/<name>@<version>` also returned 404.
  
    Both routes now exist when `flags.signatures: true` is set in the configuration (the feature is experimental and may change). `GET /-/npm/v1/keys` returns the signing keys of every configured uplink merged by key id (refreshed hourly) and answers 404 when none publishes keys. `GET /-/npm/v1/attestations/<name>@<version>` relays the attestations from the first uplink that proxies the package, applying the package `access` rules, and answers 404 when the uplink has none. With this `npm audit signatures` verifies registry signatures and provenance attestations of proxied packages exactly as it does against registry.npmjs.org. Enable it with:
  
    ```yaml
    flags:
      signatures: true
    ```
  
    Packages published to Verdaccio itself are not signed yet. npm treats any registry that publishes keys as a registry whose packages should all be signed, so once the flag is on `npm audit signatures` lists every locally published package as having a missing registry signature and exits with code 1; proxied packages verify, local ones are reported. Keep the flag off if that report would break a CI gate, until Verdaccio signs local packages. `npm publish --provenance` is still rejected.
  
  **Patch changes**
  
  - `@verdaccio/core`, `@verdaccio/package-filter`: Fix HTTP 500 responses for package requests when an installation forces minimatch 11. The access-rule matcher called the removed `makeRe` API. Use the supported matching API while retaining case-insensitive package access rules and first-match precedence. ([#6434](https://github.com/verdaccio/verdaccio/pull/6434))
  
    On the master and 7.x release lines, affected `@verdaccio/core` releases are `9.0.0-next-9.0` through `9.0.0-next-9.41`. Verdaccio releases using these modules include `9.0.0-next-9.0` through `9.0.0-next-9.41` and stable releases `7.0.0` through `7.0.2`. The affected 7.x prereleases using these modules are `7.0.0-beta.4`, `7.0.0-beta.6`, and `7.0.0-next-7.21` through `7.0.0-next-7.32`.
  
    The failure requires an override or resolution that replaces the declared minimatch dependency with version 11; default installations of those releases are not affected. Upgrade to a Verdaccio release containing the corrected core module before forcing minimatch 11.
  
    Update the package filter's direct minimatch dependency as well. Existing package access and filter configuration does not need to change.
  - `@verdaccio/api`: Fix the registry closing the client connection after answering a failed tarball download, which made the next request on that keep-alive connection fail with `ECONNRESET` or "other side closed". ([#6438](https://github.com/verdaccio/verdaccio/pull/6438))
  
    When a tarball request fails before any data is sent, for example a 404 for a tarball that does not exist locally or on any uplink, the registry sent the JSON error response and then also passed the same error on to the HTTP framework. Because the response was already sent, the framework reacted by destroying the socket. Package managers reuse connections, so the request that followed on the same socket failed whenever the client sent it before noticing the close, which keep-alive clients under load usually do. Each of these failures also printed a raw `NotFoundError` stack trace to stderr. The download of a staged tarball (available when the `stage` flag is enabled) had the same problem.
  
    A failed tarball request is now answered once with its JSON error and the connection stays open for the next request. Failures after the download has started are unchanged: the connection is still terminated, because no error status can be sent at that point. No configuration change is needed.
  
    Affected: verdaccio 7.x (7.0.0 to 7.0.2) and the `@verdaccio/api` 9.0.0-next prereleases it ships, up to `9.0.0-next-9.42`. verdaccio 6.x is not affected.

## 7.0.2

### Patch Changes

- c017767: Remove the `HEALTHCHECK` from the Docker image.
  
  The probe used `localhost`, which resolves to `::1` on Alpine, while the image listens on IPv4 only by default. The container was always reported as `unhealthy` even though it served requests normally. The image no longer declares a health check, as in `6.x`.
  
  If you need one, add it yourself probing `127.0.0.1`, for example in `docker-compose.yaml`:
  
  ```yaml
  services:
    verdaccio:
      image: verdaccio/verdaccio
      healthcheck:
        test: ['CMD-SHELL', 'wget --quiet --tries=1 --spider http://127.0.0.1:4873/-/ping || exit 1']
        interval: 30s
        timeout: 5s
        start_period: 10s
        retries: 3
  ```
  
  See [Health check](https://verdaccio.org/docs/docker#healthcheck) in the Docker documentation for the `docker run` and HTTPS variants.

## 7.0.1

### Patch Changes

- 449ad6b: Restore the `@verdaccio/package-filter` plugin in the `verdaccio` 7 package so the filter configuration works again.
  
  Verdaccio 7.0.0 shipped a default `config.yaml` (also the one inside the `verdaccio/verdaccio:7` Docker image) with the `filters: '@verdaccio/package-filter'` section enabled, but the package no longer declared the plugin as a dependency: it was dropped when the 7.x line moved to the published `@verdaccio/*` modules. On startup the plugin loader logged `package not found, try to install @verdaccio/package-filter with a package manager` and continued without it, so any `minAgeDays`, `dateThreshold` or `block` rules configured under `filters` were silently not enforced.
  
  The plugin is a dependency of `verdaccio` again, as it is on the 6.x line, and the startup error is gone. No configuration change is needed; installations that worked around the problem by commenting out the `filters` section can enable it again. Affected: `verdaccio@7.0.0` and the `verdaccio/verdaccio:7` Docker image.
- 14aaded: Show the `verdaccio` package version in the web UI footer instead of the internal module version.
  
  `verdaccio@7.0.0` (and the `verdaccio/verdaccio:7` Docker image) displayed `9.0.0-next-9.40` in the bottom-right corner of the web UI. The 7 binary is a thin layer over the published `@verdaccio/*` 9.x modules, and `@verdaccio/server` filled the version shown by the UI from its own package while the command line and the startup log already reported the right one.
  
  This release updates the `@verdaccio/*` modules to `9.0.0-next-9.41`, whose `@verdaccio/server` lets the embedding binary set that value, and passes the `verdaccio` package version to it, so the UI now shows the same version as `verdaccio --version`. No configuration change is needed.

## 7.0.0

### Major Changes

- d33944c: **Verdaccio 7.0.0** is the first stable release of the 7.x line. It is published to npm as `latest` and to Docker Hub as `verdaccio/verdaccio:7`, `7.0` and `latest`; the 6.x line continues under the `latest-6` npm dist-tag and the `6` image tag. The release post is at https://verdaccio.org/blog/2026/10/25/verdaccio-7-release, the migration guide at https://verdaccio.org/blog/2026/09/27/verdaccio-6-to-7-migration, and the complete tracker with every pull request and backport at https://github.com/verdaccio/verdaccio/issues/5680.
  
  **Highlights**
  
  - **Staged publishing** (experimental, `flags.stage`, npm 11.17 or newer): a pipeline uploads a version, a maintainer reviews it, and only then it becomes installable ([#6176](https://github.com/verdaccio/verdaccio/pull/6176)). `GET /-/package/{name}/version/{version}/status` reports whether a version is `published` or `staged` ([#6365](https://github.com/verdaccio/verdaccio/pull/6365)).
  - **Two-factor authentication** (experimental, `flags.tfa`): time-based one-time passwords for login, account operations and publishing ([#6176](https://github.com/verdaccio/verdaccio/pull/6176)).
  - **Ownership and unpublish checks on every change**: `publish.check_owners` now covers `npm deprecate`, version unpublish and dist-tag changes ([#6219](https://github.com/verdaccio/verdaccio/pull/6219)); removing a version requires the unpublish permission on its own route ([#6384](https://github.com/verdaccio/verdaccio/pull/6384)); publish rejects invalid tarball attachment names before saving metadata and records an upload only after the tarball is fully written ([#6367](https://github.com/verdaccio/verdaccio/pull/6367)).
  - **Pure ESM plugins** through async plugin loading, and a **promise-based storage plugin API** with a compatibility adapter for callback-based storage plugins ([#5933](https://github.com/verdaccio/verdaccio/pull/5933)).
  - **Web UI**: dark mode, refreshed login, signup and password screens and SWR-based state ([#5563](https://github.com/verdaccio/verdaccio/pull/5563)); packages sorted by update time ([#5659](https://github.com/verdaccio/verdaccio/pull/5659)); `web.assetFolder` ([#5653](https://github.com/verdaccio/verdaccio/pull/5653)); home toolbar to filter, scope and sort, onboarding guide for empty registries, `web.footer`, `web.poweredBy` and `web.help`, package tabs in the URL and `bun` among the package managers ([#6400](https://github.com/verdaccio/verdaccio/pull/6400)); per-language translation progress with a single translation source ([#6395](https://github.com/verdaccio/verdaccio/pull/6395)); password changes from the account menu ([#6366](https://github.com/verdaccio/verdaccio/pull/6366)).
  - **Package filter plugins** with allow and block rules ([#5548](https://github.com/verdaccio/verdaccio/pull/5548)), glob patterns ([#5872](https://github.com/verdaccio/verdaccio/pull/5872)) and `excludeDeprecated` ([#6028](https://github.com/verdaccio/verdaccio/pull/6028)); notification hooks for publish and unpublish ([#5920](https://github.com/verdaccio/verdaccio/pull/5920)).
  - **Configuration**: `ConfigBuilder` covers web, listen, https, publish, flags, notify, middlewares, filters, maxBodySize, userRateLimit, urlPrefix and i18n ([#5805](https://github.com/verdaccio/verdaccio/pull/5805)); new `server.cors` ([#6255](https://github.com/verdaccio/verdaccio/pull/6255)), `server.dotfiles`, `server.hideStaticLogs`, `server.hidePingLogs` ([#6192](https://github.com/verdaccio/verdaccio/pull/6192)) and `server.legacyAuthCache` ([#6133](https://github.com/verdaccio/verdaccio/pull/6133)).
  - **Authentication**: htpasswd `verify_cache_ms` caches successful password verifications for clients that send credentials on every request ([#6351](https://github.com/verdaccio/verdaccio/pull/6351)); `npm login`, `yarn npm login` and `pnpm login` keep working through the Basic exception on the login routes ([#6354](https://github.com/verdaccio/verdaccio/pull/6354)).
  - **Uplinks and search**: `@verdaccio/proxy` on `got` ([#5646](https://github.com/verdaccio/verdaccio/pull/5646), [#5746](https://github.com/verdaccio/verdaccio/pull/5746)) with upstream errors mapped to registry errors ([#6022](https://github.com/verdaccio/verdaccio/pull/6022)); `/-/v1/search` with rate limits, bounded pagination and batched access checks, uplink results paginated before the client offset ([#6235](https://github.com/verdaccio/verdaccio/pull/6235)), configured uplink subpaths and headers preserved ([#6209](https://github.com/verdaccio/verdaccio/pull/6209)), ISO timestamps, version validation and original uplink errors preserved ([#6263](https://github.com/verdaccio/verdaccio/pull/6263), [#6264](https://github.com/verdaccio/verdaccio/pull/6264), [#6265](https://github.com/verdaccio/verdaccio/pull/6265)).
  - **Distribution**: the server composition and CLI helpers are exported for downstream distributions ([#5932](https://github.com/verdaccio/verdaccio/pull/5932), [#6286](https://github.com/verdaccio/verdaccio/pull/6286)), and the new experimental `@verdaccio/admin-cli` ships a `verdaccio-admin storage` command group ([#6231](https://github.com/verdaccio/verdaccio/pull/6231)).
  
  **Bug fixes**
  
  - Tarball downloads: uplink selection by URL, cleanup of failed downloads, no client hangs and a correct `content-length` ([#6194](https://github.com/verdaccio/verdaccio/pull/6194), [#6234](https://github.com/verdaccio/verdaccio/pull/6234)); client-controlled `dist.tarball` URLs are not fetched off-uplink ([#6225](https://github.com/verdaccio/verdaccio/pull/6225)); the uplink cache is refreshed on `304` ([#6276](https://github.com/verdaccio/verdaccio/pull/6276)).
  - Package access, publish and unpublish rules match case-insensitively ([#6091](https://github.com/verdaccio/verdaccio/pull/6091)); package and token name validation aligned with npm ([#6309](https://github.com/verdaccio/verdaccio/pull/6309), [#6314](https://github.com/verdaccio/verdaccio/pull/6314)); search validation ([#6306](https://github.com/verdaccio/verdaccio/pull/6306), [#6317](https://github.com/verdaccio/verdaccio/pull/6317)); missing versions, dist-tags and packages return not found ([#6332](https://github.com/verdaccio/verdaccio/pull/6332)); `401` for invalid credentials on `GET /-/user/` ([#5844](https://github.com/verdaccio/verdaccio/pull/5844)); local storage no longer uses uncontrolled data in paths ([#5847](https://github.com/verdaccio/verdaccio/pull/5847)); the home directory resolves through `HOME` on Windows ([#6247](https://github.com/verdaccio/verdaccio/pull/6247)); missing `Host` header handled ([#5641](https://github.com/verdaccio/verdaccio/pull/5641)).
  - Web: scope validation on the web package endpoints ([#6202](https://github.com/verdaccio/verdaccio/pull/6202)), search component fixes ([#5647](https://github.com/verdaccio/verdaccio/pull/5647)), signup, error states, i18n and routing ([#6210](https://github.com/verdaccio/verdaccio/pull/6210), [#6213](https://github.com/verdaccio/verdaccio/pull/6213)), password change validation ([#6326](https://github.com/verdaccio/verdaccio/pull/6326)), English fallback for untranslated strings ([#6406](https://github.com/verdaccio/verdaccio/pull/6406)), JSON viewer ([#5651](https://github.com/verdaccio/verdaccio/pull/5651)).
  - Logger: JSON sync output honoured, unused pretty destinations removed and file destination errors handled ([#6242](https://github.com/verdaccio/verdaccio/pull/6242), [#6260](https://github.com/verdaccio/verdaccio/pull/6260)).
  
  **Breaking changes**
  
  - **Node.js 24** or newer is required ([#5615](https://github.com/verdaccio/verdaccio/pull/5615)).
  - **Express 5** ([#5524](https://github.com/verdaccio/verdaccio/pull/5524)): middleware plugins must use named wildcards (`/*splat`, `/{*splat}`), `res.sendFile(filename, { root })` for absolute paths, and `req.body` is already parsed when plugins run.
  - **YAML configuration only** ([#5851](https://github.com/verdaccio/verdaccio/pull/5851)); `config.self_path` was replaced by `config.configPath` ([#5850](https://github.com/verdaccio/verdaccio/pull/5850)).
  - **Bearer tokens for the package API** ([#6152](https://github.com/verdaccio/verdaccio/pull/6152)): `_auth` entries in `.npmrc` must move to `_authToken`; `401` responses advertise only `Bearer`. The login routes accept Basic credentials while `security.api.basicLogin` is enabled (the default).
  - **Removed**: the `/-/all` search endpoint (use `/-/v1/search`), `npm star`/`unstar` ([#5930](https://github.com/verdaccio/verdaccio/pull/5930)), the deprecated AES encryption helpers ([#5744](https://github.com/verdaccio/verdaccio/pull/5744)), the `searchRemote` flag ([#5801](https://github.com/verdaccio/verdaccio/pull/5801)) and the debug-only `PUT /:package/:version/-tag/:tag` route.
  - **Programmatic API** ([#5808](https://github.com/verdaccio/verdaccio/pull/5808)): the default export is the asynchronous `runServer`, which no longer accepts `{ listenArg }`; `await runServer(config)` then call `.listen()`. Import `Config`, `ConfigBuilder`, `getDefaultConfig` and `parseConfigFile` from `@verdaccio/core`.
  - **Logger**: `@verdaccio/logger-commons` and `@verdaccio/logger-prettify` are merged into `@verdaccio/logger` ([#5657](https://github.com/verdaccio/verdaccio/pull/5657)).
  - **Build**: dual ESM/CJS output built with Vite ([#5643](https://github.com/verdaccio/verdaccio/pull/5643)); package `exports` changed, so update deep imports.
  - **Relocated plugins**: `verdaccio-aws-s3-storage`, `verdaccio-google-cloud` and `verdaccio-active-directory` moved to their own repositories.
  - A server secret shorter than 32 characters stops the server, and `.sinopia-db.json` databases are no longer read.
  
  **Also in 6.x**
  
  Dual ESM/CJS output, the package filter plugin, publish and unpublish notifications, the bounded `/-/v1/search`, the `@verdaccio/e2e-cli` workflow, the shared `@verdaccio/ui-theme` Web UI, the htpasswd, name and search validation fixes and the new Web UI home were also backported to 6.x; the tracker lists the 6.x release that carries each one.
  
  **Tooling and dependencies**
  
  pnpm 12 replaces Yarn for the workspace and CI ([#5748](https://github.com/verdaccio/verdaccio/pull/5748), [#6216](https://github.com/verdaccio/verdaccio/pull/6216)); CI runs on Windows ([#6248](https://github.com/verdaccio/verdaccio/pull/6248)); end-to-end tests run through `@verdaccio/e2e-cli` ([#5678](https://github.com/verdaccio/verdaccio/pull/5678)); the repository carries `AGENTS.md` and agent skills ([#6252](https://github.com/verdaccio/verdaccio/pull/6252)). Runtime dependencies move to Express 5.3, `got` 15, `js-yaml` 5, TypeScript 7 and Vite 8, with the published advisories in `body-parser`, `proxy-addr`, `compression`, `lodash-es`, `dompurify` and `fast-uri` patched ([#6334](https://github.com/verdaccio/verdaccio/pull/6334), [#6388](https://github.com/verdaccio/verdaccio/pull/6388)).
  
  **Upgrading**
  
  Back up the configuration, storage and `.verdaccio-db.json`, update the runtime to Node.js 24, convert any JSON or JS configuration to YAML and test with a copy of the storage before switching. Do not run 6.x and 7.x against the same storage at the same time.
  
  **Thanks** to @juanpicado, @mbtools, @dianmorales, @jotadeveloper, @davidus27, @koliveira15, @moglerdev, @pranshuchittora, @ReemX, @RuneStone0, @tmota900 and @vsugrob for the work in this release line.

### Minor Changes

- ddf993c: Adopt `@verdaccio/server` and drop the local api/web/storage forks. A thin `Storage` wrapper is kept to support legacy callback-based storage plugins, and the unused helpers in `src/lib/utils.ts` were removed.

### Patch Changes

- e404c82: Updates the runtime dependencies `express` to 5.3.0 and `semver` to 7.8.5, and moves `body-parser` (used by Express to read request bodies) to 2.4.0.
  
  `body-parser` 2.4.0 fixes a denial of service where trailing bytes after a compressed request body could keep the server busy (GHSA-27r3-jxmh-p828). Transitive dependencies with published advisories (`fast-uri`, `qs`, `ip-address`) are also moved to their patched releases. None of these change any API: no configuration or plugin changes are needed.
  
  The rest of the changes in this release only affect the development toolchain and the test suite (`@cypress/request` is no longer used by the tests).
- a307098: Migrate the 7.x release workflow to Changesets action v2 and CLI v3.
- 256fd40: Disable dependency lifecycle scripts and require third-party dependencies to be at least three days old when installing Verdaccio in the final Docker image stage.
  
  The production installation now uses npm's `--ignore-scripts` and `--min-release-age=3` options. Verdaccio and packages matching `@verdaccio/*` or `verdaccio-*` are excluded from the age restriction so new Verdaccio releases can be built immediately. The final stage updates npm to support these exclusions and disables installation audit and funding output. Image builds still fail if another required dependency has no eligible version. No configuration changes are required for operators.
  
  The Docker base image uses Node.js 24.15.0 for compatibility with the updated npm.
- f565393: Update the proxy address dependency to correctly match trusted proxy subnets when determining client IP addresses. Earlier 7.x prereleases using the affected dependency can misidentify clients with certain IPv6 trust configurations. No configuration migration is required.
  
  Update `@verdaccio/e2e-cli` to 4.0.0, which drops pnpm 10, and remove pnpm 10 from the CLI e2e matrix.
- 6fd3e8a: Make `/-/v1/search` work for storage plugins that still use the callback API.
  
  Verdaccio 7 keeps callback-based storage plugins running through a compatibility
  adapter. Its `search` collected whatever the plugin streamed and handed the list
  straight back, with two consequences for every such plugin.
  
  The search query was dropped before it reached the plugin, and the adapter passed a
  name predicate that always returned true, so the plugin emitted its whole catalogue and
  nothing ever filtered it. `/-/v1/search` answered with every package in the registry
  regardless of the text searched for, and paginated over that full list. It failed
  silently: the endpoint returned 200 and the npm client still found what it asked for,
  buried among everything else.
  
  The adapter also passed the items through unchanged. The legacy contract emits the
  package itself, while the store reads `item.package.name`, so a plugin following the
  documented contract made the endpoint fail with a 500 instead.
  
  The adapter now filters the collected results by the query text and wraps anything that
  is not already in the store's shape. The filtering is done on the emitted name, never on
  the name predicate a plugin is given: that one receives the basename, so rejecting there
  would drop scoped packages whose full name does match. Operators running a callback-based
  storage plugin get working search without touching the plugin; plugins already on the
  promise-based API were never wrapped and are unaffected.
- f1f5d34: chore: trigger release
- a768d16: chore: replace eslint and prettier with oxlint and oxfmt
- 594f438: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- 88bd996: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- 908ccbb: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- e862a9a: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- 1aef95b: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- 304f155: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- c461320: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.
- a4ced54: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.32

### Patch Changes

- e404c82: Updates the runtime dependencies `express` to 5.3.0 and `semver` to 7.8.5, and moves `body-parser` (used by Express to read request bodies) to 2.4.0.
  
  `body-parser` 2.4.0 fixes a denial of service where trailing bytes after a compressed request body could keep the server busy (GHSA-27r3-jxmh-p828). Transitive dependencies with published advisories (`fast-uri`, `qs`, `ip-address`) are also moved to their patched releases. None of these change any API: no configuration or plugin changes are needed.
  
  The rest of the changes in this release only affect the development toolchain and the test suite (`@cypress/request` is no longer used by the tests).
- 304f155: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.31

### Patch Changes

- 256fd40: Disable dependency lifecycle scripts and require third-party dependencies to be at least three days old when installing Verdaccio in the final Docker image stage.
  
  The production installation now uses npm's `--ignore-scripts` and `--min-release-age=3` options. Verdaccio and packages matching `@verdaccio/*` or `verdaccio-*` are excluded from the age restriction so new Verdaccio releases can be built immediately. The final stage updates npm to support these exclusions and disables installation audit and funding output. Image builds still fail if another required dependency has no eligible version. No configuration changes are required for operators.
  
  The Docker base image uses Node.js 24.15.0 for compatibility with the updated npm.
- f565393: Update the proxy address dependency to correctly match trusted proxy subnets when determining client IP addresses. Earlier 7.x prereleases using the affected dependency can misidentify clients with certain IPv6 trust configurations. No configuration migration is required.
  
  Update `@verdaccio/e2e-cli` to 4.0.0, which drops pnpm 10, and remove pnpm 10 from the CLI e2e matrix.
- 1aef95b: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.30

### Patch Changes

- a307098: Migrate the 7.x release workflow to Changesets action v2 and CLI v3.
- e862a9a: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.29

### Patch Changes

- 908ccbb: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.28

### Patch Changes

- 6fd3e8a: Make `/-/v1/search` work for storage plugins that still use the callback API.

  Verdaccio 7 keeps callback-based storage plugins running through a compatibility
  adapter. Its `search` collected whatever the plugin streamed and handed the list
  straight back, with two consequences for every such plugin.

  The search query was dropped before it reached the plugin, and the adapter passed a
  name predicate that always returned true, so the plugin emitted its whole catalogue and
  nothing ever filtered it. `/-/v1/search` answered with every package in the registry
  regardless of the text searched for, and paginated over that full list. It failed
  silently: the endpoint returned 200 and the npm client still found what it asked for,
  buried among everything else.

  The adapter also passed the items through unchanged. The legacy contract emits the
  package itself, while the store reads `item.package.name`, so a plugin following the
  documented contract made the endpoint fail with a 500 instead.

  The adapter now filters the collected results by the query text and wraps anything that
  is not already in the store's shape. The filtering is done on the emitted name, never on
  the name predicate a plugin is given: that one receives the basename, so rejecting there
  would drop scoped packages whose full name does match. Operators running a callback-based
  storage plugin get working search without touching the plugin; plugins already on the
  promise-based API were never wrapped and are unaffected.

## 7.0.0-next-7.27

### Patch Changes

- 88bd996: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.26

### Patch Changes

- 594f438: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.25

### Patch Changes

- c461320: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.24

### Patch Changes

- f1f5d34: chore: trigger release

## 7.0.0-next-7.23

### Patch Changes

- a768d16: chore: replace eslint and prettier with oxlint and oxfmt

## 7.0.0-next-7.22

### Patch Changes

- a4ced54: Update verdaccio dependencies (`@verdaccio/*`, `verdaccio`, `verdaccio-*`) to the `next-9` npm dist-tag.

## 7.0.0-next-7.21

### Minor Changes

- ddf993c: Adopt `@verdaccio/server` and drop the local api/web/storage forks. A thin `Storage` wrapper is kept to support legacy callback-based storage plugins, and the unused helpers in `src/lib/utils.ts` were removed.

## 7.0.0-beta.7

### Minor Changes

- ddf993c: Adopt `@verdaccio/server` and drop the local api/web/storage forks. A thin `Storage` wrapper is kept to support legacy callback-based storage plugins, and the unused helpers in `src/lib/utils.ts` were removed.

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [7.0.0-beta.6](https://github.com/verdaccio/verdaccio/compare/v7.0.0-beta.5...v7.0.0-beta.6) (2026-03-29)

## [7.0.0-beta.5](https://github.com/verdaccio/verdaccio/compare/v7.0.0-beta.4...v7.0.0-beta.5) (2026-03-29)

### Features

- migrate to pnpm and vite ([#5748](https://github.com/verdaccio/verdaccio/issues/5748)) ([379b622](https://github.com/verdaccio/verdaccio/commit/379b622764e1d6a0edbf41f8af9f1d108af547b0))
- migrate to verdaccio/proxy ([#5646](https://github.com/verdaccio/verdaccio/issues/5646)) ([a1fd32d](https://github.com/verdaccio/verdaccio/commit/a1fd32d807645a54e11d81b81a73c52823aaabf1))

### Bug Fixes

- **deps:** update core verdaccio dependencies (7.x) ([#5742](https://github.com/verdaccio/verdaccio/issues/5742)) ([a825f95](https://github.com/verdaccio/verdaccio/commit/a825f95604efbfe732ab33df9b205426bd802acf))
- **deps:** update dependency lru-cache to v11 (7.x) ([#5624](https://github.com/verdaccio/verdaccio/issues/5624)) ([1e9bdc8](https://github.com/verdaccio/verdaccio/commit/1e9bdc895c81acb229ad5a76256be004b95da1ba))
- **deps:** update dependency mime to v4 (7.x) ([#5625](https://github.com/verdaccio/verdaccio/issues/5625)) ([a480708](https://github.com/verdaccio/verdaccio/commit/a480708a3b6729cabc2599b713d95bbb2681b0e5))

## [7.0.0-beta.4](https://github.com/verdaccio/verdaccio/compare/v7.0.0-beta.3...v7.0.0-beta.4) (2026-03-10)

### Bug Fixes

- **deps:** update dependency express to v5 (7.x) ([#5622](https://github.com/verdaccio/verdaccio/issues/5622)) ([9563f50](https://github.com/verdaccio/verdaccio/commit/9563f501af5b83a3f5adb9f2d68deb6508df89d0))

## [7.0.0-beta.3](https://github.com/verdaccio/verdaccio/compare/v7.0.0-beta.2...v7.0.0-beta.3) (2026-03-08)

### Features

- add dual ESM and CJS build output ([ff457b8](https://github.com/verdaccio/verdaccio/commit/ff457b8f9c41014c7db375a3dca2f961e63b8658))
- improve Dockerfile layer caching, reduce image size, and add healthcheck ([6f4e96b](https://github.com/verdaccio/verdaccio/commit/6f4e96bb7bb847bdaeaa65b4bbb50a7304216573))

### Bug Fixes

- **deps:** update dependency @verdaccio/ui-theme to v8.0.0-next-8.31 ([7be0081](https://github.com/verdaccio/verdaccio/commit/7be00818894d988d20bf7172c1b627319db527e6))

## [7.0.0-beta.2](https://github.com/verdaccio/verdaccio/compare/v6.3.0...v7.0.0-beta.2) (2026-03-08)

## [7.0.0-beta.1](https://github.com/verdaccio/verdaccio/compare/v6.3.0...v7.0.0-beta.1) (2026-03-08)

## [7.0.0-beta.0](https://github.com/verdaccio/verdaccio/compare/v6.3.0...v7.0.0-beta.0) (2026-03-08)
