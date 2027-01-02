# @verdaccio/config

## 9.0.0-next-9.54

### Minor Changes

- c60334b: Set `flags.cachedPackages: true` to show packages cached from uplinks alongside private packages on the registry home page. This experimental option is off by default. It requires a storage plugin that implements `search`.
  
  Each row shows a **Private** or **Cached** badge. Scrolling loads 50 cached packages at a time. Search and scope filters apply to the pages already loaded. When a filter is active or a page returns no visible packages, select **Load more packages** to extend the list. If a request fails, you can retry it without losing the rows already displayed.
  
  Signing in again resets the cached pages, even if the username stays the same.
  
  The new `GET /-/verdaccio/data/packages/cached` endpoint accepts a `limit` of up to 100 and returns `packages` and `next`. Pass the returned cursor as `after` until `next` is `null`. Access is checked again on each request for up to 200 names, so even an empty page can have a next cursor. Manifest filters apply to cached packages. The existing private package endpoint adds an `origin` field only while the option is enabled.
  
  When the web API starts, Verdaccio scans the storage plugin for package names in the background. An early request waits for the same scan. Verdaccio reads cached manifests on demand as you browse and keeps up to 50,000 summaries in memory per process. Writes update the local index and summaries. For shared storage, the index refreshes on demand after five minutes and summaries after one hour.
  
  The memory storage plugin now keeps published packages separate from cached manifests. Looking up a missing package no longer adds it to the private list.

### Patch Changes

- Updated dependencies [77c62a4]
  - @verdaccio/core@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- @verdaccio/core@9.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- @verdaccio/core@9.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- 3ea6605: chore(config): add missing flags to config.yaml
- @verdaccio/core@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 00040af: Fix the registry process being terminated by `SIGUSR2` when it logs to a file in `pretty` or `pretty-timestamped` format.
  
  `SIGUSR2` is the signal to send after rotating the log file (for example from the `postrotate` step of `logrotate`) so the registry reopens the path it writes to. That is supported with the `json` format only. With `type: file` and a pretty format, nothing listened for the signal and it ended the process, so the first rotation stopped the registry. This affects the 9.x pre-releases; in 6.x the signal was already ignored.
  
  The pretty formats are meant for development and are still not rotated, but the signal no longer stops the registry: it is ignored, a warning is logged, and logging continues on the file that was already open. To rotate log files, use `format: json` (which is what `NODE_ENV=production` always produces) or the `copytruncate` mode of `logrotate`.
  
  The commented `redact` example in the default and Docker configuration files used `req.header.authorization` and `req.header.cookie`, which match nothing because the request headers are logged under `req.headers`. The example now uses the right paths and no longer lists `msg`, which replaced the whole text of every log line. Configurations copied from the old example keep working as before; update the two paths to redact those headers.
- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [9ada3b9]
  - @verdaccio/core@9.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- @verdaccio/core@9.0.0-next-9.49

## 9.0.0-next-9.48

### Minor Changes

- ad7c804: Sign locally published packages with an operator-provided EC P-256 key so they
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

### Patch Changes

- @verdaccio/core@9.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- @verdaccio/core@9.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- @verdaccio/core@9.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- @verdaccio/core@9.0.0-next-9.45

## 9.0.0-next-9.44

### Minor Changes

- 7f75311: Add the experimental `flags.tarballMetadata` option, which lets the web UI show the README of the exact version being viewed and fills missing `dist.fileCount`/`dist.unpackedSize` from the tarball itself.
  
  The npm registry does not always include READMEs in package metadata: for some large packages (for example `react`) the README field is empty for every version, and Verdaccio by default keeps only the latest README for locally published packages (`publish.keep_readmes`). The web UI then showed "No README data found" or the README of a different version.
  
  With the flag on, a tarball is only ever unpacked in two situations: in the background right after a version is published, and when the web UI asks for a README the manifest does not have, reading the cached tarball or fetching it from the uplink. Package installs never unpack tarballs, so install performance is unaffected. The README is kept in memory, and `dist.fileCount`/`dist.unpackedSize` are written into the cached manifest when the uplink did not provide them. At most two tarballs are read at a time, and duplicate requests share one read.
  
  Tarballs larger than `tarball_metadata.max_size_mb` (default 20) are never unpacked; those versions keep the previous fallback to the latest README. The flag is off by default and the option may change or be removed in a later prerelease:
  
  ```yaml
  flags:
    tarballMetadata: true
  tarball_metadata:
    max_size_mb: 20
  ```

### Patch Changes

- @verdaccio/core@9.0.0-next-9.44

## 9.0.0-next-9.43

### Minor Changes

- aeaf4d8: Make `npm audit signatures` work through Verdaccio for packages proxied from an uplink, behind the experimental `flags.signatures` setting.
  
  Verdaccio already kept the `dist.signatures` and `dist.attestations` fields that registry.npmjs.org attaches to every version, but it did not serve the two routes the npm CLI reads to verify them. npm resolves signing keys by registry host, so against Verdaccio it requested `GET /-/npm/v1/keys`, received a 404 and aborted the whole command with `EMISSINGSIGNATUREKEY` on the first package coming from npmjs. Attestation bundles are fetched from the registry the package was installed from as well, so `GET /-/npm/v1/attestations/<name>@<version>` also returned 404.
  
  Both routes now exist when `flags.signatures: true` is set in the configuration (the feature is experimental and may change). `GET /-/npm/v1/keys` returns the signing keys of every configured uplink merged by key id (refreshed hourly) and answers 404 when none publishes keys. `GET /-/npm/v1/attestations/<name>@<version>` relays the attestations from the first uplink that proxies the package, applying the package `access` rules, and answers 404 when the uplink has none. With this `npm audit signatures` verifies registry signatures and provenance attestations of proxied packages exactly as it does against registry.npmjs.org. Enable it with:
  
  ```yaml
  flags:
    signatures: true
  ```
  
  Packages published to Verdaccio itself are not signed yet. npm treats any registry that publishes keys as a registry whose packages should all be signed, so once the flag is on `npm audit signatures` lists every locally published package as having a missing registry signature and exits with code 1; proxied packages verify, local ones are reported. Keep the flag off if that report would break a CI gate, until Verdaccio signs local packages. `npm publish --provenance` is still rejected.

### Patch Changes

- Updated dependencies [aeaf4d8]
  - @verdaccio/core@9.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/core@9.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- @verdaccio/core@9.0.0-next-9.40

## 9.0.0-next-9.39

### Patch Changes

- eb0cb3d: Guide new registries to their first publish, filter and sort the package list on the web UI home page, and link to each package tab directly.
  
  The welcome card shown while the registry has no packages is now a step-by-step guide: point the package manager to the registry (with a tab for each manager listed in `web.pkgManagers`, plus the `.npmrc` line, honouring `web.scope`), create a user or log in (only when the web login is enabled), and publish. The page checks for new packages every ten seconds while the registry is empty, so the first published package appears without a reload. The same guide stays available once the registry has packages, in a new "Publishing" tab of the settings dialog (it shows `web.help` instead when that is set). The card also explains that packages installed through the registry from its uplinks are cached but not listed on this page, which only shows packages published to the registry. Copy buttons across the UI now confirm the copy with a check mark.
  
  When the registry holds more than one package, the home page shows a toolbar above the list. A text filter matches the package name, description and keywords; a scope selector appears when the registry holds packages from more than one scope; and the list can be sorted by name or by most recent publication, besides the default order set by `web.sort_packages`. The filter and the scope are kept in the address (`?q=` and `?scope=`), so going back from a package restores them, and the chosen sort is remembered in the browser. When nothing matches, the page says so instead of showing the onboarding help for an empty registry. Operators who prefer the plain list can hide the toolbar with `web.showPackageListToolbar: false`; the list then keeps the server order. The version shown for each package links to the page of that version.
  
  Search suggestions now show each result on two lines, name and version above the description. With `web.showUplinks` enabled they are grouped into packages published on this registry, packages cached from uplinks and packages only available from uplinks, each group with an icon and a count; with it disabled the list stays flat. The origin icons replace the former chips, which were announced as removable.
  
  The tabs of the package page (readme, dependencies, versions, uplinks) are now part of the address as `?tab=versions`, so a link opens the tab it points to and the back button returns to the previous one. Opening another package starts again on the readme.
  
  While the package list or a package page loads, the UI shows placeholders with the shape of the content instead of a full-page spinner. On phones, the version filter of the versions tab now takes the full width instead of half of it.
  
  The UI now also gives instructions for `bun`, which joins the default `web.pkgManagers` list (`yarn`, `pnpm`, `npm`, `bun`); registries that set `pkgManagers` explicitly keep their own list. With it, the installation box shows `bun add`, the welcome card adds a `bunfig.toml` setup tab and the `bun publish --registry` command, and the registry information dialog gets a bun section. Below the commands, the box shows the `.npmrc` line that points the package at this registry, scoped (`@scope:registry=...`) for scoped packages.
  
  The footer can now carry the operator's own content. Set `web.footer` to a markdown string, for example `footer: 'Need help? Read the [registry guide](https://verdaccio.org/docs/cli-registry)'`, and it replaces the default "Made with ♥" message; text, links and images are supported, and images stored in `web.assetFolder` are served under `/-/assets/`. The "Powered by" link on the right can be hidden with `web.poweredBy: false` or replaced with markdown in `web.poweredBy`, with the same support for text, links and images. Links open in a new tab and raw HTML in the markdown is not rendered.
  
  The welcome card can be replaced with the operator's own markdown through `web.help`, for example onboarding instructions specific to the company. `{{registryUrl}}` in the text is replaced with the address of the registry; links open in a new tab and raw HTML is not rendered. A blank value keeps the default guide.
  
  `web.showSearch: false` now also disables the web search endpoint (`/-/verdaccio/data/search`), which answers 404, besides hiding the search box in the header. The npm search API used by `npm search` is not affected.
  
  The registry information dialog gains a "Minimum release age" section. For each configured package manager it shows the setting that skips versions published in the last three days, in the file and unit that client reads (`min-release-age` in `.npmrc`, `minimumReleaseAge` in minutes in `pnpm-workspace.yaml`, `npmMinimalAgeGate` in `.yarnrc.yml`, `minimumReleaseAge` in seconds in `bunfig.toml`), with the registry's `web.scope` exempt where the client allows it, so its own packages install right away: npm and pnpm exclude the scope, yarn gets a per-scope gate under `npmScopes`, and bun, which only exempts exact package names, gets a note saying so. It also points registry operators to the package filter's `minAgeDays`.
- @verdaccio/core@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- d8ff951: Show how much of each language is translated in the web UI settings, and translate the UI from a single Crowdin source file.
  
  The Translations tab of the settings dialog now shows the translated percentage of every language on smaller, keyboard-accessible cards, and links to a short guide on how to contribute translations or request a new language. Crowdin now exports only translated strings, so untranslated keys keep falling back to English while the percentage reflects real progress.
  
  The UI strings were uploaded to Crowdin twice, once from `@verdaccio/ui-i18n` and once from a copy inside `@verdaccio/ui-theme`, and the two copies had already drifted apart once. The strings and the downloaded translations now live in `@verdaccio/ui-components`, next to the components that render them, which also exports `loadTranslationFile()` and bundles every downloaded language at build time. `@verdaccio/ui-theme` uses that loader instead of its own copy, and the translations link in the default configuration files points to the new guide.
  
  `@verdaccio/ui-i18n` is no longer released from this line. Its published loader only ever returned English for builds, because the downloaded translations were never part of its package; use `loadTranslationFile` from `@verdaccio/ui-components` instead. No configuration changes are required.
- @verdaccio/core@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- 8a6e1a1: Update runtime dependencies across the registry and run the official Docker image on Node.js 26.
  
  The Docker image now builds and runs on `node:26-alpine`, the Node.js line that becomes Active LTS on 28 October 2026; Node.js 24 entered maintenance on 20 October. Operators who extend the image should check that any native addons they install support Node.js 26.
  
  The uplink, notification and audit HTTP client moves to `got` 16. Verdaccio does not use the options removed in that release (the HTTP/2 agent slot, `dnsCache` and the old `auth` stubs), so uplink configuration, `agent_options` and `https_proxy` behave as before. Uplink responses with an error status, such as a 404 for a package the uplink does not have, keep appearing in the `http` log as they did with `got` 15. The CLI moves to `chalk` 6 and the web UI's README renderer to `marked` 18.
  
  The remaining updates are minor or patch releases: `express` 5.3.0 in every package that serves HTTP, `express-rate-limit` 8.7.1, `pino` 10.4.0, `js-yaml` 5.5.0, `tar-stream` 3.2.2, `sanitize-filename` 1.6.4, `process-warning` 5.1.1 and `memfs` 4.80.0. No configuration changes are required.
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- 5009e4d: Fix `npm login`, `yarn npm login` and `pnpm login` failing with `401 need: Bearer`, for a user that already exists and, with pnpm, also when registering a new user.
  
  When the account exists, the npm client gets `409` on `PUT /-/user/org.couchdb.user:<name>` and retries the same request with `Authorization: Basic`; Yarn sends Basic on the `GET` of the same path as well, and pnpm sends it on a single `PUT`, even when the user does not exist yet. Removing incoming Basic authentication dropped that retry along with the rest, so the first token for an existing user could no longer be obtained through the legacy login (`/-/v1/login` is only available behind `flags.webLogin`). Tokens already issued, `_authToken` in `.npmrc` and registering a new user without a Basic header (npm, Yarn) were not affected.
  
  Basic is accepted again, and only on the login routes (`GET` and `PUT /-/user/org.couchdb.user:*`). The password is checked behind the same rate limit and two-factor challenge as before, and every other route still answers `401` to a Basic header. A failure of the authentication backend is reported as an error instead of being taken for an unknown user. Affects the versions that removed incoming Basic authentication (`7.0.0-next-7.x` and `9.0.0-next-9.x`); 6.x was never affected.
  
  To keep rejecting Basic everywhere, including the login route, set `security.api.basicLogin: false`.
- @verdaccio/core@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
  - @verdaccio/core@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- 950fd9f: feat(middleware): add `server.hidePingLogs` to suppress successful `/-/ping` logs (defaults to true; failed pings are still logged)
- @verdaccio/core@9.0.0-next-9.33

## 9.0.0-next-9.32

### Minor Changes

- 34cd0fb: feat(cli): build the `--info` environment report locally, add `--mask`
  
  The `--info` command now builds its environment report locally (dropping the `envinfo`
  dependency), no longer lists browsers, and adds a Verdaccio section with the config path,
  whether the storage is the built-in local filesystem or a storage plugin, and the
  configured auth/middleware/filter plugins. A new `--info --mask` flag obscures every file
  path (binary, config and storage) by replacing each directory with `**` while keeping the
  structure and the final name; without it, the report ends with a hint that the flag exists.
  On Windows the binary/Docker/global-package detection (which relies on `which` and
  unshimmed executables) is skipped rather than printing broken entries; the OS, CPU and
  Verdaccio sections still show.
  
  `--info` never touches the filesystem: when no config file exists the Verdaccio section is
  simply omitted instead of a default `config.yaml` being created as a side effect.
  `@verdaccio/config` gains `findExistingConfigFile()`, a side-effect-free variant of
  `findConfigFile()` that returns undefined when no config exists.

### Patch Changes

- f3f8976: chore: replace \_\_dirname with import.meta.dirname
- cbfcfd2: fix(config): TypeError if process.env.HOME is undefined
- a4e2da0: fix(config): get path via process.env.HOME on windows
- Updated dependencies [59f1350]
  - @verdaccio/core@9.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30

## 9.0.0-next-9.29

### Minor Changes

- 30601b3: feat: staged publishing (`npm stage`) behind the `stage` flag

  Adds the `/-/stage` endpoints so a package version can be uploaded for review and
  only becomes installable once a maintainer approves it. Everything is gated by
  the new `stage` feature flag, which defaults to `false`.

  ```yaml
  flags:
    stage: true
  ```

  The whole `npm stage` family is supported — `publish`, `list`, `view`,
  `download`, `approve` and `reject` — verified end to end against npm 11.17.
  Staging never asks for a one-time password: deferring proof of presence to
  approval time is the point of the flow, which lets a pipeline prepare a release
  that a human approves later.

  Package access gains a `stage` entry deciding who may submit a version for
  review:

  ```yaml
  packages:
    "my-company-*":
      access: $authenticated
      stage: developers
      publish: release-managers
  ```

  It falls back to `publish` when omitted, exactly as `unpublish` already does, so
  existing configurations are unaffected. Granting it to a group that lacks
  `publish` is what turns review into a real gate: those users can propose a
  release but neither publish one directly nor approve their own submission, though
  they can always withdraw it. Auth plugins can implement `allow_stage`; returning
  `undefined` defers to `allow_publish`.

  Staging fires a notification with `publishType: 'stage'` and rejecting fires
  `unstage`, so a staged version no longer waits unnoticed until somebody runs
  `npm stage list`. Approving keeps reporting `publish`, because that is what it
  does.

  Staged items are persisted through the storage plugin interface, so any storage
  plugin works unchanged, and the namespace is never registered in the plugin
  database — staged versions stay out of search and the package list.

  The web UI gains a "Staged packages" view (list, detail, approve, reject,
  download) that appears only while the flag is on.

- 30601b3: feat: two-factor authentication (TOTP) behind the `tfa` flag

  Adds time-based one-time passwords, gated by the new `tfa` feature flag, which
  defaults to `false`.

  ```yaml
  flags:
    tfa: true
  ```

  Users enrol with the standard `npm profile enable-2fa`, in either `auth-only`
  mode (logins and token creation) or `auth-and-writes` (those plus publishing,
  unpublishing, dist-tag changes and `npm stage approve`/`reject`). Enabling,
  disabling and switching mode all re-check the account password, so holding a
  token is not enough to remove somebody's second factor.

  The challenge answers `401` with `WWW-Authenticate: otp`, which is the only shape
  npm and Yarn recognise — anything else, including the `Bearer` that every other
  401 carries, is read as a plain authentication failure and never retried.
  Verified against npm 11.17 and Yarn 4.18.

  Six digits are trivially brute-forceable, so failed verifications are counted and
  the account is locked out for five minutes after five of them. Recovery codes are
  hashed and consumed on first use.

  Secrets, recovery codes and lockout state live in the storage plugin's token
  store, encrypted at rest with the server secret, so any plugin implementing the
  token interface works unchanged. With the flag on, a plugin that does not now
  fails at startup rather than answering `503` on every write.

  Two ways the token APIs would have exposed that state are closed: the row is no
  longer listed by `GET /-/npm/v1/tokens`, and `DELETE
/-/npm/v1/tokens/token/:tokenKey` refuses to remove it, which would otherwise
  have switched two-factor off without the password and one-time password that
  `npm profile disable-2fa` requires.

  Rotating the server secret makes existing records undecryptable. Rather than
  reading that as "this user has no two-factor" and silently dropping everybody's
  protection, it raises and names the likely cause.

### Patch Changes

- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- 4861978: Disable the legacy auth cache by default; it must now be opted in via `server.legacyAuthCache.enabled: true`. While enabled, changed or revoked credentials stay valid until the cached entry expires, so the default TTL is 30 seconds (down from 5 minutes) and remains configurable via `server.legacyAuthCache.ttlMs`. Concurrent requests for the same token still share a single cache write from the leader request instead of each re-writing the entry.
- d7937a3: Cache successful legacy AES token authentication for a short configurable window.

  The cache is enabled by default under `server.legacyAuthCache` and avoids running password verification, including bcrypt-backed htpasswd verification, for every request that reuses the same legacy token. Concurrent requests for the same token now share one in-flight authentication result. The cache can be tuned or disabled with `server.legacyAuthCache.enabled`, `server.legacyAuthCache.maxEntries`, and `server.legacyAuthCache.ttlMs`.

  - @verdaccio/core@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- @verdaccio/core@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- 6795216: fix: adapt config parsing to js-yaml v5

  js-yaml v5 dropped its default export, switched the default schema to the
  YAML 1.2 `CORE_SCHEMA` (which no longer resolves merge keys), and now throws on
  an empty document. Config parsing now:

  - uses the named `load`/`dump` exports instead of the removed default export;
  - extends `CORE_SCHEMA` with the merge tag, so anchors and `<<` merge keys used
    to share settings across `config.yaml` sections keep working as before;
  - treats an empty, whitespace-only, or comment-only config file as an empty
    config, matching the previous v4 behavior.

- Updated dependencies [c499c4e]
  - @verdaccio/core@9.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- @verdaccio/core@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - @verdaccio/core@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
  - @verdaccio/core@9.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/core@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- 66f7e61: feat(web): add config for asset folder
- cdf3150: fix: refactor unit test
- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16

## 9.0.0-next-9.15

### Major Changes

- 3299cc7: chore!: remove deprecated `self_path` config property in favor of `configPath`
- ea8beb2: chore!: only accept YAML config files (`.yaml` / `.yml`); JSON and JavaScript config files are no longer supported and will throw an error

### Patch Changes

- 75caa33: chore: test release
  - @verdaccio/core@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- 64c904a: fix: default configPath to process.cwd() when using programmatic API with config object
  - @verdaccio/core@9.0.0-next-9.12

## 9.0.0-next-9.11

### Minor Changes

- 96cb0c4: feat(config): extend ConfigBuilder with methods for web, listen, https, publish, flags, notify, middlewares, filters, maxBodySize, userRateLimit, urlPrefix, and i18n

### Patch Changes

- @verdaccio/core@9.0.0-next-9.11

## 9.0.0-next-9.10

### Major Changes

- 747d6ab: feat: auto-detect search response shape in the Web UI and remove the `searchRemote` flag

  ## Breaking Changes

  ### Removed the `searchRemote` feature flag

  The `flags.searchRemote` configuration option has been removed. The Web UI now
  auto-detects the shape of the `/-/verdaccio/data/search/*` response at render
  time, so no flag is required to toggle between local-only and remote-augmented
  results.

  **What changed:**

  - `FlagsConfig.searchRemote` has been removed from `@verdaccio/types`.
  - `@verdaccio/config` no longer reads or defaults `flags.searchRemote`.
  - The sample `# searchRemote: true` lines in `default.yaml` / `docker.yaml`
    have been removed.
  - The search UI (`@verdaccio/ui-components`) no longer consults the flag.

  **Migration guide:**

  Remove `flags.searchRemote` from your `config.yaml` if it is set. No other
  change is required — the Web UI will render both response shapes transparently.

  ## UI changes

  The `Search` component now consumes two response shapes without configuration:

  1. **npm-style "search objects"** — entries wrapped in a `package` envelope
     with `verdaccioPkgCached` / `verdaccioPrivate` metadata. Private / cached /
     remote chips are rendered as before.
  2. **Flat packument-style** — entries with `name`, `version`, `description`,
     `dist`, etc. at the top level. Chips are omitted because the shape carries
     no uplink metadata.

  A new `normalizeSearchOption()` helper centralizes the shape detection and is
  covered by unit tests. The `SearchResultWeb` type in `@verdaccio/types` is now
  a union (`SearchResultWebFlat | SearchResultWebWrapped`) that documents both
  shapes.

### Patch Changes

- @verdaccio/core@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
  - @verdaccio/core@9.0.0-next-9.8

## 9.0.0-next-9.7

### Major Changes

- f2e488d: feat!: remove deprecated AES encryption (aesEncryptDeprecated/aesDecryptDeprecated)

  ## Breaking Changes

  ### Removed deprecated AES encryption functions

  The legacy `aesEncryptDeprecated` and `aesDecryptDeprecated` functions (based on the deprecated Node.js `createCipher`/`createDecipher` APIs) have been removed. All encryption now uses the modern `aesEncrypt`/`aesDecrypt` functions based on `aes-256-ctr` with `createCipheriv`/`createDecipheriv`.

  **What changed:**

  - `aesEncryptDeprecated`, `aesDecryptDeprecated`, and `generateRandomSecretKeyDeprecated` are no longer exported from `@verdaccio/signature`.
  - The `packages/signature/src/legacy-signature` module has been deleted.
  - `@verdaccio/auth` no longer falls back to deprecated encryption for secrets longer than 32 characters.
  - `@verdaccio/config`: the `checkSecretKey()` method now **throws an error** if the secret is not exactly 32 characters long, instead of accepting longer keys with a deprecation warning.
  - The `Config` constructor no longer accepts a `configOverrideOptions` parameter (`forceMigrateToSecureLegacySignature`).
  - The `migrateToSecureLegacySignature` property has been removed from the `APITokenOptions` type and the default security configuration.
  - The `isNodeVersionGreaterThan21()` helper has been removed from `@verdaccio/config`.

  **Migration guide:**

  If your `.verdaccio-db.json` contains a secret key that is not exactly 32 characters long, you must generate a new one. Delete the `secret` field from `.verdaccio-db.json` and Verdaccio will auto-generate a valid 32-character key on next startup. Note that existing tokens encrypted with the old deprecated method will no longer be decryptable — users will need to re-authenticate.

### Patch Changes

- @verdaccio/core@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- 8f9bcc8: fix: links to doc
- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
  - @verdaccio/core@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/core@9.0.0-next-9.4

## 9.0.0-next-9.3

### Minor Changes

- 66e7538: fix: static files returning 404 after Express 5 upgrade

  - fix(middleware): resolve static file 404s caused by `send@1.x` dotfile detection on absolute paths containing dot-prefixed directories (e.g. `.nvm`). Use `res.sendFile(filename, { root })` instead of absolute paths
  - fix(middleware): handle Express 5 `{*all}` wildcard returning arrays instead of strings for `req.params`
  - feat(middleware): add configurable `dotfiles` middleware to block dotfile path requests (`.env`, `.git/config`, etc.) with deny/ignore/allow policies
  - feat(middleware): add `hideStaticLogs` option to `log()` middleware to suppress `/-/static/` request logging (defaults to true)
  - fix(proxy): resolve `http-errors` deprecation warning for non-error status codes (304)
  - feat(config): add `server.dotfiles` and `server.hideStaticLogs` options to configuration schema with secure defaults
  - chore: add `pnpm global:install` script for testing local builds globally
  - ci: add smoke test workflow for local builds verifying version, web UI rendering, static assets, and package installation

### Patch Changes

- @verdaccio/core@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package
- 34da6e6: bump to 9.x

### Patch Changes

- Updated dependencies [7f80af5]
  - @verdaccio/core@9.0.0-next-9.0

## 8.0.0-next-8.31

### Minor Changes

- b5eccfc: feat: remove rematch refactor ui

### Patch Changes

- @verdaccio/core@8.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/core@8.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- @verdaccio/core@8.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- 3aff890: chore(deps): api, auth, cli, config, url
- b24f513: chore(lint): switch rules from jest to vitest
  - @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- b671a38: chore: add types for createConfigFolder
  - @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- 05f03b3: fix(config): avoid warning for multiple addresses
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/core@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21

## 8.0.0-next-8.20

### Minor Changes

- 6a4d6dd: feat: getListenAddress getConfigParsed methods

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- a1a73e9: feat(logger): support redacting sensitive data
- Updated dependencies [6a4d6dd]
  - @verdaccio/core@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- 626ae6a: feat: web v1 login backend (experimental)
- 2fef671: chore(signature): remove duplicate code
- b19ddca: fix(config): server settings
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- bb478f2: chore: expose config utils
- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- b3fa5df: fix: uplink processing order
- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- bf0e09a: fix: runtime dependency missing as explicit dependency
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- 0588605: chore: `keep_readmes` docs
- ca91b9a: fix: config builder `addLogger`
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- ba71932: chore(loader): fix types for plugin options
- 4adaa83: chore: fix typedocs warnings
- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/core@8.0.0-next-8.3
- @verdaccio/utils@8.1.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support
- c9962fe: feat: forbidden user interface
- f047cc8: refactor: auth with legacy sign support
- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- 10dd81f: feat: complete overhaul of web user interface
- 6e764e3: feat: add support for npm owner
- 8c10a3e: chore: improve debug code and refactor code
- a99a4bb: fix config builder erroring when passed partial config
- a05a7d8: fix(config): test runs on Windows
- c31aec8: fix: typo in config docs regarding check_owners
- 4d96324: chore(config): increase test coverage
- Updated dependencies [47f61c6]
- Updated dependencies [6e764e3]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- 8c10a3e: chore: improve debug code and refactor code
- a05a7d8: fix(config): test runs on Windows
- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20
- @verdaccio/utils@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- c31aec8: fix: typo in config docs regarding check_owners
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- 10dd81f: feat: complete overhaul of web user interface
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- 6e764e3: feat: add support for npm owner
- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/core@7.0.0-next-7.16
- @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Minor Changes

- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/core@7.0.0-next-7.14
- @verdaccio/utils@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- a99a4bb: fix config builder erroring when passed partial config
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12

## 7.0.0-next-7.11

### Minor Changes

- c9962fe: feat: forbidden user interface

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11
- @verdaccio/utils@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- 4d96324: chore(config): increase test coverage
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6

## 7.0.0-next.5

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/utils@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/utils@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/utils@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/utils@7.0.0-next.0

## 6.0.0

### Major Changes

- 292c0a37f: feat!: replace deprecated request dependency by got

  This is a big refactoring of the core, fetching dependencies, improve code, more tests and better stability. This is essential for the next release, will take some time but would allow modularize more the core.

  ## Notes

  - Remove deprecated `request` by other `got`, retry improved, custom Agent ( got does not include it built-in)
  - Remove `async` dependency from storage (used by core) it was linked with proxy somehow safe to remove now
  - Refactor with promises instead callback wherever is possible
  - ~Document the API~
  - Improve testing, integration tests
  - Bugfix
  - Clean up old validations
  - Improve performance

  ## 💥 Breaking changes

  - Plugin API methods were callbacks based are returning promises, this will break current storage plugins, check documentation for upgrade.
  - Write Tarball, Read Tarball methods parameters change, a new set of options like `AbortController` signals are being provided to the `addAbortSignal` can be internally used with Streams when a request is aborted. eg: `addAbortSignal(signal, fs.createReadStream(pathName));`
  - `@verdaccio/streams` stream abort support is legacy is being deprecated removed
  - Remove AWS and Google Cloud packages for future refactoring [#2574](https://github.com/verdaccio/verdaccio/pull/2574).

- 459b6fa72: refactor: search v1 endpoint and local-database

  - refactor search `api v1` endpoint, improve performance
  - remove usage of `async` dependency https://github.com/verdaccio/verdaccio/issues/1225
  - refactor method storage class
  - create new module `core` to reduce the ammount of modules with utilities
  - use `undici` instead `node-fetch`
  - use `fastify` instead `express` for functional test

  ### Breaking changes

  - plugin storage API changes
  - remove old search endpoint (return 404)
  - filter local private packages at plugin level

  The storage api changes for methods `get`, `add`, `remove` as promise base. The `search` methods also changes and recieves a `query` object that contains all query params from the client.

  ```ts
  export interface IPluginStorage<T> extends IPlugin {
    add(name: string): Promise<void>;
    remove(name: string): Promise<void>;
    get(): Promise<any>;
    init(): Promise<void>;
    getSecret(): Promise<string>;
    setSecret(secret: string): Promise<any>;
    getPackageStorage(packageInfo: string): IPackageStorage;
    search(query: searchUtils.SearchQuery): Promise<searchUtils.SearchItem[]>;
    saveToken(token: Token): Promise<any>;
    deleteToken(user: string, tokenKey: string): Promise<any>;
    readTokens(filter: TokenFilter): Promise<Token[]>;
  }
  ```

- 9fc2e7961: feat(plugins): improve plugin loader

  ### Changes

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Avoid config collisions https://github.com/verdaccio/verdaccio/issues/928
  - https://github.com/verdaccio/verdaccio/issues/1394
  - `config.plugins` plugin path validations
  - Updated algorithm for plugin loader.
  - improved documentation (included dev)

  ## Features

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Custom prefix:

  ```
  // config.yaml
  server:
    pluginPrefix: mycompany
  middleware:
    audit:
        foo: 1
  ```

  This configuration will look up for `mycompany-audit` instead `Verdaccio-audit`.

  ## Breaking Changes

  ### sinopia plugins

  - `sinopia` fallback support is removed, but can be restored using `pluginPrefix`

  ### plugin filter

  - method rename `filter_metadata`->`filterMetadata`

  ### Plugin constructor does not merge configs anymore https://github.com/verdaccio/verdaccio/issues/928

  The plugin receives as first argument `config`, which represents the config of the plugin. Example:

  ```
  // config.yaml
  auth:
    plugin:
       foo: 1
       bar: 2

  export class Plugin<T> {
    public constructor(config: T, options: PluginOptions) {
      console.log(config);
      // {foo:1, bar: 2}
   }
  }
  ```

- 794af76c5: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

- 10aeb4f13: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- e367c3f1e: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

- 82cb0f2bf: feat!: config.logs throw an error, logging config not longer accept array or logs property

  ### 💥 Breaking change

  This is valid

  ```yaml
  log: { type: stdout, format: pretty, level: http }
  ```

  This is invalid

  ```yaml
  logs: { type: stdout, format: pretty, level: http }
  ```

  or

  ```yaml
  logs:
    - [{ type: stdout, format: pretty, level: http }]
  ```

- 8f43bf17d: feat: node api new structure based on promise

  ```js
  import { runServer } from "@verdaccio/node-api";
  // or
  import { runServer } from "verdaccio";

  const app = await runServer(); // default configuration
  const app = await runServer("./config/config.yaml");
  const app = await runServer({ configuration });
  app.listen(4000, (event) => {
    // do something
  });
  ```

  ### Breaking Change

  If you are using the node-api, the new structure is Promise based and less arguments.

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 1b217fd34: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

- d167f92e1: chore: rollback yaml dep support old nodejs versions
- ddb6a2239: feat: signature package
- b61f762d6: feat: add server rate limit protection to all request

  To modify custom values, use the server settings property.

  ```markdown
  server:

  ## https://www.npmjs.com/package/express-rate-limit#configuration-options

  rateLimit:
  windowMs: 1000
  max: 10000
  ```

  The values are intended to be high, if you want to improve security of your server consider
  using different values.

- d43894e8f: feat: rework web header for mobile, add new settings and raw manifest button

  ### New set of variables to hide features

  Add set of new variables that allow hide different parts of the UI, buttons, footer or download tarballs. _All are
  enabled by default_.

  ```yaml
  # login: true <-- already exist but worth the reminder
  # showInfo: true
  # showSettings: true
  # In combination with darkMode you can force specific theme
  # showThemeSwitch: true
  # showFooter: true
  # showSearch: true
  # showDownloadTarball: true
  ```

  > If you disable `showThemeSwitch` and force `darkMode: true` the local storage settings would be
  > ignored and force all themes to the one in the configuration file.

  Future could be extended to

  ### Raw button to display manifest package

  A new experimental feature (enabled by default), button named RAW to be able navigate on the package manifest directly on the ui, kudos to [react-json-view](https://www.npmjs.com/package/react-json-view) that allows an easy integration, not configurable yet until get more feedback.

  ```yaml
  showRaw: true
  ```

  #### Rework header buttons

  - The header has been rework, the mobile was not looking broken.
  - Removed info button in the header and moved to a dialog
  - Info dialog now contains more information about the project, license and the aid content for Ukrania now is inside of the info modal.
  - Separate settings and info to avoid collapse too much info (for mobile still need some work)

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- aa763baec: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

- 16e38df8a: feat: trustProxy property
- dc571aabd: feat: add forceEnhancedLegacySignature
- 62c24b632: feat: add passwordValidationRegex property
- d08fe29d9: feat(web): add a config item to web，let the developer can select whet……her enable the html cache
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

- 4b29d715b: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

- 45c03819e: refactor: render html middleware

### Patch Changes

- 679c19c1b: Respect the `changePassword` configuration flag to enable changing the password through the web API.

  > **Note**
  > This feature is still experimental and not fully supported in the default web application.

- 9718e0330: fix: build targets for 5x modules
- 1810ed0d8: Feature

  - add option to set storage from environment variable VERDACCIO_STORAGE_PATH

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1681

- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [292c0a37f]
- Updated dependencies [a1986e098]
- Updated dependencies [974cd8c19]
- Updated dependencies [a828271d6]
- Updated dependencies [ef88da3b4]
- Updated dependencies [43f32687c]
- Updated dependencies [a3a209b5e]
- Updated dependencies [459b6fa72]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [9718e0330]
- Updated dependencies [e367c3f1e]
- Updated dependencies [a1da11308]
- Updated dependencies [d2c65da9c]
- Updated dependencies [00d1d2a17]
- Updated dependencies [a610ef26b]
- Updated dependencies [648575aa4]
- Updated dependencies [b61f762d6]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [f859d2b1a]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [5167bb528]
- Updated dependencies [f86c31ed0]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [b849128de]
  - @verdaccio/core@6.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.76

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/utils@6.0.0-6-next.44

## 6.0.0-6-next.75

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/utils@6.0.0-6-next.43

## 6.0.0-6-next.74

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/utils@6.0.0-6-next.42

## 6.0.0-6-next.73

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/utils@6.0.0-6-next.41

## 6.0.0-6-next.72

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/utils@6.0.0-6-next.40

## 6.0.0-6-next.71

### Patch Changes

- 679c19c1b: Respect the `changePassword` configuration flag to enable changing the password through the web API.

  > **Note**
  > This feature is still experimental and not fully supported in the default web application.

  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.70

### Patch Changes

- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.69

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/utils@6.0.0-6-next.37

## 6.0.0-6-next.68

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/utils@6.0.0-6-next.36

## 6.0.0-6-next.67

### Minor Changes

- 16e38df8: feat: trustProxy property

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/utils@6.0.0-6-next.35

## 6.0.0-6-next.66

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.65

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/utils@6.0.0-6-next.33

## 6.0.0-6-next.64

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/utils@6.0.0-6-next.32

## 6.0.0-6-next.63

### Minor Changes

- ddb6a223: feat: signature package
- dc571aab: feat: add forceEnhancedLegacySignature

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/utils@6.0.0-6-next.31

## 6.0.0-6-next.62

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.61

### Minor Changes

- d167f92e: chore: rollback yaml dep support old nodejs versions

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61
- @verdaccio/utils@6.0.0-6-next.29

## 6.0.0-6-next.60

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60
- @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.59

### Patch Changes

- @verdaccio/core@6.0.0-6-next.59
- @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.58

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/utils@6.0.0-6-next.26

## 6.0.0-6-next.57

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.56

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.56

## 6.0.0-6-next.55

### Patch Changes

- 9718e033: fix: build targets for 5x modules
- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/utils@6.0.0-6-next.23

## 6.0.0-6-next.54

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/utils@6.0.0-6-next.22

## 6.0.0-6-next.53

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.52

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.51

### Minor Changes

- 4b29d715: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.50

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.49

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.48

### Major Changes

- 9fc2e796: feat(plugins): improve plugin loader

  ### Changes

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Avoid config collisions https://github.com/verdaccio/verdaccio/issues/928
  - https://github.com/verdaccio/verdaccio/issues/1394
  - `config.plugins` plugin path validations
  - Updated algorithm for plugin loader.
  - improved documentation (included dev)

  ## Features

  - Add scope plugin support to 6.x https://github.com/verdaccio/verdaccio/pull/3227
  - Custom prefix:

  ```
  // config.yaml
  server:
    pluginPrefix: mycompany
  middleware:
    audit:
        foo: 1
  ```

  This configuration will look up for `mycompany-audit` instead `Verdaccio-audit`.

  ## Breaking Changes

  ### sinopia plugins

  - `sinopia` fallback support is removed, but can be restored using `pluginPrefix`

  ### plugin filter

  - method rename `filter_metadata`->`filterMetadata`

  ### Plugin constructor does not merge configs anymore https://github.com/verdaccio/verdaccio/issues/928

  The plugin receives as first argument `config`, which represents the config of the plugin. Example:

  ```
  // config.yaml
  auth:
    plugin:
       foo: 1
       bar: 2

  export class Plugin<T> {
    public constructor(config: T, options: PluginOptions) {
      console.log(config);
      // {foo:1, bar: 2}
   }
  }
  ```

### Minor Changes

- 62c24b63: feat: add passwordValidationRegex property

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/utils@6.0.0-6-next.16

## 6.0.0-6-next.47

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.17

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/utils@6.0.0-6-next.14

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/utils@6.0.0-6-next.13

## 6.0.0-6-next.15

### Major Changes

- 292c0a37: feat!: replace deprecated request dependency by got

  This is a big refactoring of the core, fetching dependencies, improve code, more tests and better stability. This is essential for the next release, will take some time but would allow modularize more the core.

  ## Notes

  - Remove deprecated `request` by other `got`, retry improved, custom Agent ( got does not include it built-in)
  - Remove `async` dependency from storage (used by core) it was linked with proxy somehow safe to remove now
  - Refactor with promises instead callback wherever is possible
  - ~Document the API~
  - Improve testing, integration tests
  - Bugfix
  - Clean up old validations
  - Improve performance

  ## 💥 Breaking changes

  - Plugin API methods were callbacks based are returning promises, this will break current storage plugins, check documentation for upgrade.
  - Write Tarball, Read Tarball methods parameters change, a new set of options like `AbortController` signals are being provided to the `addAbortSignal` can be internally used with Streams when a request is aborted. eg: `addAbortSignal(signal, fs.createReadStream(pathName));`
  - `@verdaccio/streams` stream abort support is legacy is being deprecated removed
  - Remove AWS and Google Cloud packages for future refactoring [#2574](https://github.com/verdaccio/verdaccio/pull/2574).

### Patch Changes

- Updated dependencies [292c0a37]
- Updated dependencies [a3a209b5]
- Updated dependencies [00d1d2a1]
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.14

### Minor Changes

- d43894e8: feat: rework web header for mobile, add new settings and raw manifest button

  ### New set of variables to hide features

  Add set of new variables that allow hide different parts of the UI, buttons, footer or download tarballs. _All are
  enabled by default_.

  ```yaml
  # login: true <-- already exist but worth the reminder
  # showInfo: true
  # showSettings: true
  # In combination with darkMode you can force specific theme
  # showThemeSwitch: true
  # showFooter: true
  # showSearch: true
  # showDownloadTarball: true
  ```

  > If you disable `showThemeSwitch` and force `darkMode: true` the local storage settings would be
  > ignored and force all themes to the one in the configuration file.

  Future could be extended to

  ### Raw button to display manifest package

  A new experimental feature (enabled by default), button named RAW to be able navigate on the package manifest directly on the ui, kudos to [react-json-view](https://www.npmjs.com/package/react-json-view) that allows an easy integration, not configurable yet until get more feedback.

  ```yaml
  showRaw: true
  ```

  #### Rework header buttons

  - The header has been rework, the mobile was not looking broken.
  - Removed info button in the header and moved to a dialog
  - Info dialog now contains more information about the project, license and the aid content for Ukrania now is inside of the info modal.
  - Separate settings and info to avoid collapse too much info (for mobile still need some work)

- d08fe29d: feat(web): add a config item to web，let the developer can select whet……her enable the html cache

### Patch Changes

- @verdaccio/core@6.0.0-6-next.5

## 6.0.0-6-next.13

### Major Changes

- 82cb0f2b: feat!: config.logs throw an error, logging config not longer accept array or logs property

  ### 💥 Breaking change

  This is valid

  ```yaml
  log: { type: stdout, format: pretty, level: http }
  ```

  This is invalid

  ```yaml
  logs: { type: stdout, format: pretty, level: http }
  ```

  or

  ```yaml
  logs:
    - [{ type: stdout, format: pretty, level: http }]
  ```

### Minor Changes

- 5167bb52: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/utils@6.0.0-6-next.11

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/utils@6.0.0-6-next.8

## 6.0.0-6-next.9

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.8

### Major Changes

- 459b6fa7: refactor: search v1 endpoint and local-database

  - refactor search `api v1` endpoint, improve performance
  - remove usage of `async` dependency https://github.com/verdaccio/verdaccio/issues/1225
  - refactor method storage class
  - create new module `core` to reduce the ammount of modules with utilities
  - use `undici` instead `node-fetch`
  - use `fastify` instead `express` for functional test

  ### Breaking changes

  - plugin storage API changes
  - remove old search endpoint (return 404)
  - filter local private packages at plugin level

  The storage api changes for methods `get`, `add`, `remove` as promise base. The `search` methods also changes and recieves a `query` object that contains all query params from the client.

  ```ts
  export interface IPluginStorage<T> extends IPlugin {
    add(name: string): Promise<void>;
    remove(name: string): Promise<void>;
    get(): Promise<any>;
    init(): Promise<void>;
    getSecret(): Promise<string>;
    setSecret(secret: string): Promise<any>;
    getPackageStorage(packageInfo: string): IPackageStorage;
    search(query: searchUtils.SearchQuery): Promise<searchUtils.SearchItem[]>;
    saveToken(token: Token): Promise<any>;
    deleteToken(user: string, tokenKey: string): Promise<any>;
    readTokens(filter: TokenFilter): Promise<Token[]>;
  }
  ```

### Patch Changes

- Updated dependencies [459b6fa7]
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/utils@6.0.0-6-next.6

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5

## 6.0.0-6-next.6

### Minor Changes

- 1b217fd3: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

## 6.0.0-6-next.5

### Patch Changes

- 1810ed0d: Feature

  - add option to set storage from environment variable VERDACCIO_STORAGE_PATH

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1681

- Updated dependencies [648575aa]
  - @verdaccio/utils@6.0.0-6-next.4

## 6.0.0-6-next.4

### Major Changes

- 5c5057fc: feat: node api new structure based on promise

  ```js
  import { runServer } from "@verdaccio/node-api";
  // or
  import { runServer } from "verdaccio";

  const app = await runServer(); // default configuration
  const app = await runServer("./config/config.yaml");
  const app = await runServer({ configuration });
  app.listen(4000, (event) => {
    // do something
  });
  ```

  ### Breaking Change

  If you are using the node-api, the new structure is Promise based and less arguments.

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.3

## 5.0.0-alpha.2

### Minor Changes

- 54c58d1e: feat: add server rate limit protection to all request

  To modify custom values, use the server settings property.

  ```markdown
  server:

  ## https://www.npmjs.com/package/express-rate-limit#configuration-options

  rateLimit:
  windowMs: 1000
  max: 10000
  ```

  The values are intended to be high, if you want to improve security of your server consider
  using different values.

### Patch Changes

- Updated dependencies [54c58d1e]
  - @verdaccio/commons-api@10.0.0-alpha.2
  - @verdaccio/utils@5.0.0-alpha.2

## 5.0.0-alpha.1

### Major Changes

- d87fa026: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- da1ee9c8: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

### Minor Changes

- 26b494cb: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

### Patch Changes

- b57b4338: Enable prerelease mode with **changesets**
- 31af0164: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [d87fa026]
- Updated dependencies [da1ee9c8]
- Updated dependencies [26b494cb]
- Updated dependencies [b57b4338]
- Updated dependencies [31af0164]
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1

## 5.0.0-alpha.1

### Major Changes

- d87fa0268: feat!: experiments config renamed to flags

  - The `experiments` configuration is renamed to `flags`. The functionality is exactly the same.

  ```js
  flags: token: false;
  search: false;
  ```

  - The `self_path` property from the config file is being removed in favor of `config_file` full path.
  - Refactor `config` module, better types and utilities

- da1ee9c82: - Replace signature handler for legacy tokens by removing deprecated crypto.createDecipher by createCipheriv

  - Introduce environment variables for legacy tokens

  ### Code Improvements

  - Add debug library for improve developer experience

  ### Breaking change

  - The new signature invalidates all previous tokens generated by Verdaccio 4 or previous versions.
  - The secret key must have 32 characters long.

  ### New environment variables

  - `VERDACCIO_LEGACY_ALGORITHM`: Allows to define the specific algorithm for the token signature which by default is `aes-256-ctr`
  - `VERDACCIO_LEGACY_ENCRYPTION_KEY`: By default, the token stores in the database, but using this variable allows to get it from memory

### Minor Changes

- 26b494cbd: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

### Patch Changes

- b57b43388: Enable prerelease mode with **changesets**
- 31af01641: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [d87fa0268]
- Updated dependencies [da1ee9c82]
- Updated dependencies [26b494cbd]
- Updated dependencies [b57b43388]
- Updated dependencies [31af01641]
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/utils@5.0.0-alpha.1
