# @verdaccio/store

## 9.0.0-next-9.54

### Minor Changes

- c60334b: Set `flags.cachedPackages: true` to show packages cached from uplinks alongside private packages on the registry home page. This experimental option is off by default. It requires a storage plugin that implements `search`.
  
  Each row shows a **Private** or **Cached** badge. Scrolling loads 50 cached packages at a time. Search and scope filters apply to the pages already loaded. When a filter is active or a page returns no visible packages, select **Load more packages** to extend the list. If a request fails, you can retry it without losing the rows already displayed.
  
  Signing in again resets the cached pages, even if the username stays the same.
  
  The new `GET /-/verdaccio/data/packages/cached` endpoint accepts a `limit` of up to 100 and returns `packages` and `next`. Pass the returned cursor as `after` until `next` is `null`. Access is checked again on each request for up to 200 names, so even an empty page can have a next cursor. Manifest filters apply to cached packages. The existing private package endpoint adds an `origin` field only while the option is enabled.
  
  When the web API starts, Verdaccio scans the storage plugin for package names in the background. An early request waits for the same scan. Verdaccio reads cached manifests on demand as you browse and keeps up to 50,000 summaries in memory per process. Writes update the local index and summaries. For shared storage, the index refreshes on demand after five minutes and summaries after one hour.
  
  The memory storage plugin now keeps published packages separate from cached manifests. Looking up a missing package no longer adds it to the private list.

### Patch Changes

- 77c62a4: Fix `getLatest` to return the newest published version when a manifest has no
  `dist-tags.latest` entry. It previously fell back to `versions[0]`, the oldest
  version, because `semverSort` orders ascending. It now falls back to the highest
  version, matching `normalizeDistTags`.
  
  Closes #6599.
- Updated dependencies [77c62a4]
- Updated dependencies [c60334b]
  - @verdaccio/core@9.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54
  - @verdaccio/tarball@14.0.0-next-9.54
  - @verdaccio/url@14.0.0-next-9.54
  - @verdaccio/loaders@9.0.0-next-9.54
  - @verdaccio/logger@9.0.0-next-9.54
  - @verdaccio/local-storage@14.0.0-next-9.54
  - @verdaccio/proxy@9.0.0-next-9.54
  - @verdaccio/search@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- c6c3c51: Check the `publish` and `unpublish` permissions of a package consistently when it is updated.
  
  Removing a version still needs only `unpublish` access. The other updates that npm sends with a package revision, such as `npm owner`, now need `publish` access as well.
  
  Nothing changes when the same users have both permissions, as in the default configuration, or when `unpublish` is not configured. If your configuration gives them to different users, check that whoever manages the owners of a package has both. No configuration change is required otherwise.
- @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/core@9.0.0-next-9.53
  - @verdaccio/loaders@9.0.0-next-9.53
  - @verdaccio/proxy@9.0.0-next-9.53
  - @verdaccio/search@9.0.0-next-9.53
  - @verdaccio/tarball@14.0.0-next-9.53
  - @verdaccio/url@14.0.0-next-9.53
  - @verdaccio/logger@9.0.0-next-9.53
  - @verdaccio/local-storage@14.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- bb275d7: Limit the work done to calculate the file count and unpacked size of a published package.
  
  When the client does not send `dist.fileCount` and `dist.unpackedSize`, Verdaccio calculates them for packages that unpack to 200 MB or less. Larger packages are still published, but without those fields, and a warning is logged. The web UI and `npm view` do not show the size of those versions. Values sent by the client are kept. No configuration change is required.
- 96deea6: Recover missing tarball records of cached packages from the uplinks.
  
  When a cached package is missing the internal record of a tarball (`_distfiles`), Verdaccio now asks the uplinks configured for the package. This includes uplinks that serve their tarballs from another host, which returned `404` in this case. If an uplink cannot be reached in the meantime the response is `503`, so clients can retry. No configuration change is required.
- Updated dependencies [bb275d7]
  - @verdaccio/tarball@14.0.0-next-9.52
  - @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/core@9.0.0-next-9.52
  - @verdaccio/loaders@9.0.0-next-9.52
  - @verdaccio/proxy@9.0.0-next-9.52
  - @verdaccio/search@9.0.0-next-9.52
  - @verdaccio/url@14.0.0-next-9.52
  - @verdaccio/logger@9.0.0-next-9.52
  - @verdaccio/local-storage@14.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- Updated dependencies [3ea6605]
- Updated dependencies [8a1eab8]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/url@14.0.0-next-9.51
  - @verdaccio/loaders@9.0.0-next-9.51
  - @verdaccio/proxy@9.0.0-next-9.51
  - @verdaccio/search@9.0.0-next-9.51
  - @verdaccio/core@9.0.0-next-9.51
  - @verdaccio/tarball@14.0.0-next-9.51
  - @verdaccio/logger@9.0.0-next-9.51
  - @verdaccio/local-storage@14.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [00040af]
- Updated dependencies [9ada3b9]
  - @verdaccio/logger@9.0.0-next-9.50
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/core@9.0.0-next-9.50
  - @verdaccio/loaders@9.0.0-next-9.50
  - @verdaccio/local-storage@14.0.0-next-9.50
  - @verdaccio/proxy@9.0.0-next-9.50
  - @verdaccio/search@9.0.0-next-9.50
  - @verdaccio/tarball@14.0.0-next-9.50
  - @verdaccio/url@14.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- 3a69c94: Fail the search when a package listed by the storage plugin cannot be read.
  
  Search skips a package whose manifest cannot be read or mapped, so one bad package does not break the results for every other one. That skip also hid I/O errors: a failed manifest read returned `200` with partial results. Now only a package that is not found is skipped, for example a name left in the plugin's package list after an unpublish, with a warning in the log. Any other error reading a package fails the search. A manifest that cannot be mapped is still skipped.
- @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/core@9.0.0-next-9.49
  - @verdaccio/loaders@9.0.0-next-9.49
  - @verdaccio/proxy@9.0.0-next-9.49
  - @verdaccio/search@9.0.0-next-9.49
  - @verdaccio/tarball@14.0.0-next-9.49
  - @verdaccio/url@14.0.0-next-9.49
  - @verdaccio/logger@9.0.0-next-9.49
  - @verdaccio/local-storage@14.0.0-next-9.49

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

- Updated dependencies [ad7c804]
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/loaders@9.0.0-next-9.48
  - @verdaccio/proxy@9.0.0-next-9.48
  - @verdaccio/search@9.0.0-next-9.48
  - @verdaccio/core@9.0.0-next-9.48
  - @verdaccio/tarball@14.0.0-next-9.48
  - @verdaccio/logger@9.0.0-next-9.48
  - @verdaccio/local-storage@14.0.0-next-9.48
  - @verdaccio/url@14.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- f062e3d: Ignore malformed `dist-tags` values and skip packages that fail to load during search, so one bad manifest no longer breaks `/-/v1/search` for everyone.
- 58d039c: Fix the publish check against uplinks being skipped when `publish.allow_offline` is not set.
  
  The docs and the default config describe `allow_offline: false` as the default, but the publish path only looked into the uplinks when the key was set to `false` explicitly. With the key unset, a version that already exists on an uplink could be published locally instead of being refused with `409`. An unset value now behaves like `false`, and `allow_offline: true` keeps skipping the lookup.
- b949b45: Publishing a version to a package that also exists on an uplink is only refused when the uplink already has that same version.
  
  The uplink lookup made on publish refused every package whose name existed on an uplink, so a new version of an internal fork or of a private package with a name taken upstream answered `409`. Only the version being published is compared now, and other versions publish as before.
  
  The lookup also replaced the local `dist-tags` and `time` with the uplink's, so a refused publish could move `latest` back to an older upstream version. It now merges the uplink data over the local manifest, the same way a package read does, so `latest` only moves when the uplink has a newer one. It also asks the uplink on every publish instead of trusting a manifest cached within `maxage`. `publish.allow_offline: true` still skips the lookup.
  
  A publish is now refused with `503` when an uplink of the package cannot be checked (network error, timeout, or an error response other than `404`), because the version cannot be confirmed as free. This is the documented default and what 6.x does. A registry that has to publish without reaching its uplinks needs `publish.allow_offline: true`.
- f45b135: Fix `GET /:package/:version` returning `500 Internal Server Error` when the package has a version key that is not valid semver.
  
  Some public packages have such keys in `versions`, for example `10000000000000000.0.0`, which is larger than `Number.MAX_SAFE_INTEGER` and is rejected by `semver`. When the requested version did not match a key exactly, the loose lookup compared it with every key and threw `TypeError: Invalid version` on the bad one. A missing version then answered 500 instead of 404, and a loose lookup such as `v1.0.0` could fail even though `1.0.0` exists. Keys that are not valid semver are now skipped during the loose lookup, so these requests answer 404 or the matching version again.
- f1673b5: Answer `503` instead of `404` when a package or tarball is not in the local storage and an uplink could not be checked.
  
  A `404` told the client that the package or version does not exist, while it was only unreachable at that moment (network error, timeout, or an error response other than `404` from the uplink). Clients now get a `503` and can retry. A `404` from the uplink still answers `404`.
- Updated dependencies [e711e19]
  - @verdaccio/proxy@9.0.0-next-9.47
  - @verdaccio/search@9.0.0-next-9.47
  - @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/core@9.0.0-next-9.47
  - @verdaccio/loaders@9.0.0-next-9.47
  - @verdaccio/tarball@14.0.0-next-9.47
  - @verdaccio/url@14.0.0-next-9.47
  - @verdaccio/logger@9.0.0-next-9.47
  - @verdaccio/local-storage@14.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- cb21f25: Fix the `X-Forwarded-For` header sent to uplinks.
  
  Tarball requests to an uplink carried the literal value `undefined`, because no client address is passed on that path. A reverse proxy or firewall in front of the uplink could log, rate limit or reject those requests under a bogus address. The header is now only generated when the client address is known, so tarball requests carry no `X-Forwarded-For`, as in 6.x.
  
  Metadata requests forward the `X-Forwarded-For` chain the client request arrived with, followed by the client address. Since 7.x they sent the client address alone and dropped the incoming chain that 6.x forwarded.
  
  An `X-Forwarded-For` value set in the `headers` option of an uplink takes precedence however the header name is capitalised. A lower-case `x-forwarded-for` lost against the generated value on tarball requests.
  
  When the uplink goes through `http_proxy` or `https_proxy` no client-origin header is generated, as before; a value set in the uplink `headers` is still sent.
  
  No configuration change is needed.
- Updated dependencies [cb21f25]
  - @verdaccio/proxy@9.0.0-next-9.46
  - @verdaccio/search@9.0.0-next-9.46
  - @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/core@9.0.0-next-9.46
  - @verdaccio/loaders@9.0.0-next-9.46
  - @verdaccio/tarball@14.0.0-next-9.46
  - @verdaccio/url@14.0.0-next-9.46
  - @verdaccio/logger@9.0.0-next-9.46
  - @verdaccio/local-storage@14.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- 8b3b1ad: chore(store): skip storing secret if it's not changed
- 3239848: chore(store): type clean-up
- Updated dependencies [5afb52c]
  - @verdaccio/proxy@9.0.0-next-9.45
  - @verdaccio/search@9.0.0-next-9.45
  - @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/core@9.0.0-next-9.45
  - @verdaccio/loaders@9.0.0-next-9.45
  - @verdaccio/tarball@14.0.0-next-9.45
  - @verdaccio/url@14.0.0-next-9.45
  - @verdaccio/logger@9.0.0-next-9.45
  - @verdaccio/local-storage@14.0.0-next-9.45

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

- Updated dependencies [7f75311]
  - @verdaccio/config@9.0.0-next-9.44
  - @verdaccio/tarball@14.0.0-next-9.44
  - @verdaccio/core@9.0.0-next-9.44
  - @verdaccio/logger@9.0.0-next-9.44
  - @verdaccio/local-storage@14.0.0-next-9.44
  - @verdaccio/proxy@9.0.0-next-9.44
  - @verdaccio/search@9.0.0-next-9.44
  - @verdaccio/loaders@9.0.0-next-9.44
  - @verdaccio/url@14.0.0-next-9.44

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
- 8c56d8e: Show the provenance and registry signature of a version in the web UI.
  
  The package sidebar gets a "Provenance" section, under "Distribution", when the selected version carries a sigstore attestation or a registry signature, the fields registry.npmjs.org attaches to every version it signs. Its chip reads "Provenance: SLSA v1" for a version with provenance and "Registry signature" for one that only has a signature. Clicking it opens a dialog with the statement type, the signing key ids and a link to the attestation bundle. Nothing is verified in the browser: the dialog states what the registry metadata contains, and verification remains the job of `npm audit signatures`.
  
  The dialog also shows what the provenance statement says about the build, read from the attestation bundle by a new web endpoint, `GET /-/verdaccio/data/package/provenance/<name>?v=<version>`: the builder (GitHub Actions, self-hosted or not, or GitLab CI/CD, the two environments npm and Yarn generate provenance in), the source repository, ref and commit, the workflow file or job, the build run and the Sigstore transparency log entry, each linked to its origin. The endpoint relays the bundle from the uplink the version was synced from, applies the package access rules and answers 404 for versions without attestations. The build details therefore need an uplink that serves the npm attestation endpoint, `/-/npm/v1/attestations/<name>@<version>`, as registry.npmjs.org does; a Verdaccio upstream will only do so once it gains the registry signature routes, which are a separate change, and against such upstreams the dialog shows the summary and the bundle link alone. The request is made only when the dialog opens and only when the server announces the endpoint through the new `capabilities.provenance` UI option, so the theme keeps working against older servers without a single failing request: the chip, the dialog summary and the bundle link come from the sidebar data alone, and the build details simply stay out.

### Patch Changes

- Updated dependencies [aeaf4d8]
- Updated dependencies [8c56d8e]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/core@9.0.0-next-9.43
  - @verdaccio/proxy@9.0.0-next-9.43
  - @verdaccio/loaders@9.0.0-next-9.43
  - @verdaccio/search@9.0.0-next-9.43
  - @verdaccio/tarball@14.0.0-next-9.43
  - @verdaccio/url@14.0.0-next-9.43
  - @verdaccio/logger@9.0.0-next-9.43
  - @verdaccio/local-storage@14.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42
  - @verdaccio/tarball@14.0.0-next-9.42
  - @verdaccio/url@14.0.0-next-9.42
  - @verdaccio/loaders@9.0.0-next-9.42
  - @verdaccio/logger@9.0.0-next-9.42
  - @verdaccio/local-storage@14.0.0-next-9.42
  - @verdaccio/proxy@9.0.0-next-9.42
  - @verdaccio/search@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/core@9.0.0-next-9.41
  - @verdaccio/loaders@9.0.0-next-9.41
  - @verdaccio/proxy@9.0.0-next-9.41
  - @verdaccio/search@9.0.0-next-9.41
  - @verdaccio/tarball@14.0.0-next-9.41
  - @verdaccio/url@14.0.0-next-9.41
  - @verdaccio/logger@9.0.0-next-9.41
  - @verdaccio/local-storage@14.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/core@9.0.0-next-9.40
  - @verdaccio/loaders@9.0.0-next-9.40
  - @verdaccio/proxy@9.0.0-next-9.40
  - @verdaccio/search@9.0.0-next-9.40
  - @verdaccio/tarball@14.0.0-next-9.40
  - @verdaccio/url@14.0.0-next-9.40
  - @verdaccio/logger@9.0.0-next-9.40
  - @verdaccio/local-storage@14.0.0-next-9.40

## 9.0.0-next-9.39

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/core@9.0.0-next-9.39
  - @verdaccio/tarball@14.0.0-next-9.39
  - @verdaccio/logger@9.0.0-next-9.39
  - @verdaccio/local-storage@14.0.0-next-9.39
  - @verdaccio/proxy@9.0.0-next-9.39
  - @verdaccio/search@9.0.0-next-9.39
  - @verdaccio/loaders@9.0.0-next-9.39
  - @verdaccio/url@14.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- Updated dependencies [d8ff951]
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/loaders@9.0.0-next-9.38
  - @verdaccio/proxy@9.0.0-next-9.38
  - @verdaccio/search@9.0.0-next-9.38
  - @verdaccio/core@9.0.0-next-9.38
  - @verdaccio/tarball@14.0.0-next-9.38
  - @verdaccio/url@14.0.0-next-9.38
  - @verdaccio/logger@9.0.0-next-9.38
  - @verdaccio/local-storage@14.0.0-next-9.38

## 9.0.0-next-9.37

### Minor Changes

- c2eafec: Add `GET /-/package/{package-name}/version/{version}/status` for authenticated users with publish access. The response contains `packageName`, `version`, and `status` (`published` or `staged`). Invalid names and non-exact versions return 400 before authentication; missing credentials return 401, and missing versions or denied package access return the same 404.
  
  Published versions are resolved from local metadata (including cached metadata), with manifest filters applied, without contacting uplinks. Staged versions are available when `flags.stage` is enabled; the endpoint also works for published versions with staging disabled. This is a local view, not a live status query to upstream registries.
  
  Verdaccio does not track automated validation, moderation, or deletion history, so it does not emit `validating`, `blocked`, or `deleted`. Versions no longer present locally or in staging return 404. No storage migration is required.
  
  Staged version listings and details also include `status: "staged"`, allowing npm stage clients to display that the version is ready for maintainer review. Existing records receive this field when read.

### Patch Changes

- c7bf0d0: Restrict version unpublishing to registry requests that passed the unpublish authorization route. Publish requests can no longer be interpreted as version removals based only on the shape of their package metadata.
  
  Deprecation updates continue to work through the publish route when they retain all stored versions. This corrects metadata update handling in the 9.x prerelease line and requires no configuration changes.
- 0fc3051: Reject tarball uploads when destination setup fails, propagate cancellation before the file opens, and prevent premature stream closure from recording a successful upload. Clean failed upload files after their descriptors close so incomplete tarballs are not kept as final files.
  
  Wait for the temporary tarball to be renamed before recording upload success, and propagate rename and descriptor-close failures to the caller. Verify cleanup, preservation of existing files, retries, and complete binary uploads with the real filesystem.
- 0fc3051: Reject invalid tarball attachment names with a 400 response before saving a published version or its tags. Previously, a malformed attachment name could fail after metadata had been saved, leaving a version without a tarball and preventing a corrected publish of the same version. Correcting the attachment name now allows that version to be published normally.
  
  Scoped attachment names sent by npm and Yarn and legacy tarball filenames remain supported. This fixes the normal publish flow in the 9.x storage implementation; no configuration changes are required.
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
- Updated dependencies [0fc3051]
  - @verdaccio/core@9.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37
  - @verdaccio/tarball@14.0.0-next-9.37
  - @verdaccio/logger@9.0.0-next-9.37
  - @verdaccio/proxy@9.0.0-next-9.37
  - @verdaccio/local-storage@14.0.0-next-9.37
  - @verdaccio/url@14.0.0-next-9.37
  - @verdaccio/loaders@9.0.0-next-9.37
  - @verdaccio/search@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- Updated dependencies [1cdb33c]
- Updated dependencies [5009e4d]
  - @verdaccio/proxy@9.0.0-next-9.36
  - @verdaccio/config@9.0.0-next-9.36
  - @verdaccio/search@9.0.0-next-9.36
  - @verdaccio/core@9.0.0-next-9.36
  - @verdaccio/tarball@14.0.0-next-9.36
  - @verdaccio/logger@9.0.0-next-9.36
  - @verdaccio/local-storage@14.0.0-next-9.36
  - @verdaccio/loaders@9.0.0-next-9.36
  - @verdaccio/url@14.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- d733daf: Return the expected not-found response when a requested version or dist-tag is absent, while continuing to resolve explicitly stored versions and tags.
  
  The memory storage plugin now distinguishes stored packages from inherited object properties when checking, reading, and updating packages. Missing packages return a not-found error, including after removal. No configuration changes are required.
- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35
  - @verdaccio/tarball@14.0.0-next-9.35
  - @verdaccio/url@14.0.0-next-9.35
  - @verdaccio/loaders@9.0.0-next-9.35
  - @verdaccio/logger@9.0.0-next-9.35
  - @verdaccio/local-storage@14.0.0-next-9.35
  - @verdaccio/proxy@9.0.0-next-9.35
  - @verdaccio/search@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- 83eb46c: fix(store): enforce `publish.check_owners` on deprecate, version unpublish and dist-tags
  
  `npm deprecate`, version-level unpublish and dist-tag changes all mutate the package through the store without the store-level ownership check used by publish, owner changes, tarball removal, and package removal. With `unpublish: $authenticated`, that check is the only owner protection on these routes.
  
  - `deprecate` and `unPublishAPackage` now run the ownership check against the stored manifest before applying the change; the package name is always taken from the request URL, never from the request body.
  - `mergeTagsNext` (dist-tag add/rm) now runs the ownership check as well.
  - `changePackage` no longer wipes the stored `maintainers` list when the request body omits it (e.g. deprecate bodies), which previously turned the ownership check into a no-op for that package.
  - Cached manifests of proxied packages now record the upstream maintainers, so the ownership check also protects them (they were created with an empty list, which skips the check).
  - `changePackage` rejects bodies whose `_rev` is missing or empty (422) or does not match the stored revision (409); a deprecate without a revision, or with a stale one, no longer silently drops concurrently published versions, and a stale version unpublish no longer reports success without applying (which made npm delete the tarball anyway). Empty `_rev` is also rejected by the unpublish body schema.
  - `changeOwners` keeps the request body's `_rev` when calling `changePackage` instead of substituting the latest local revision, so a concurrent owner update with a stale revision is rejected rather than overwriting the other change.
  - The owner pre-check on `GET /:package?write=true` now actually runs (it read a request option that was never set) and returns 403 instead of wrapping it into a 400.
  - fix(local-storage): errors thrown by the `updatePackage` handler are no longer masked as `resource temporarily unavailable` after unlocking; the original error (403 forbidden, 404 unknown tag version, 409 conflict) reaches the client.
- 83eb46c: Keep `publish.check_owners` in effect until a deprecate or version unpublish is saved.
  
  On 9.x, with `publish.check_owners` enabled, `npm deprecate` and version unpublish checked ownership and then saved the manifest after the package lock was released. A concurrent owner change could save a new maintainer list in that gap, and the in-flight update could still save the manifest it had already authorized. Ownership is now checked on the manifest read under the package lock, and the updated manifest is saved before that lock is released.
  
  The memory storage plugin keeps the HTTP status of an error raised while a package is updated, so a rejected update stays forbidden instead of becoming an internal error.
- 83eb46c: Keep upstream package owners distinct from local accounts when `publish.check_owners` is enabled.
  
  Proxied packages record the upstream maintainer list so the ownership check applies to them. Those names are now stored as origin-scoped identities (`$uplink:<uplink>:<name>`) and are not treated as local users, so a local account whose username matches an upstream maintainer cannot change the cached package. A name that already starts with `$uplink:` is left as-is and still does not grant ownership. Packages that already have a recorded maintainer list are left unchanged. Version metadata and search results keep the upstream display names.
- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
- Updated dependencies [b6cc475]
  - @verdaccio/core@9.0.0-next-9.34
  - @verdaccio/local-storage@14.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34
  - @verdaccio/tarball@14.0.0-next-9.34
  - @verdaccio/url@14.0.0-next-9.34
  - @verdaccio/loaders@9.0.0-next-9.34
  - @verdaccio/logger@9.0.0-next-9.34
  - @verdaccio/proxy@9.0.0-next-9.34
  - @verdaccio/search@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- ed518e8: Stop revalidating uplink metadata on every request once `maxage` expires.
  
  A `304 Not Modified` from an uplink was handled as a failure, so the `fetched`
  timestamp of the cached manifest was never refreshed. Once `maxage` expired the
  cache never looked fresh again and every single request revalidated against the
  uplink; with several uplinks configured, a 304 from one of them also caused
  avoidable requests to the rest. Verdaccio now treats the 304 as what it is — the
  uplink confirming the cached manifest is current — refreshes the timestamp,
  keeps checking the remaining uplinks for newer data, and serves from cache until
  `maxage` expires again.
  
  This affects the 9.x and 7.x lines since the uplink client was migrated to
  `got`; 6.x already behaved this way. Clients that read the full packument
  (rather than the abbreviated install metadata) will see a new ETag after each
  refresh, because the cached manifest is written back with a new revision.
- Updated dependencies [950fd9f]
- Updated dependencies [b2e2a5a]
- Updated dependencies [73c78e3]
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/proxy@9.0.0-next-9.33
  - @verdaccio/logger@9.0.0-next-9.33
  - @verdaccio/loaders@9.0.0-next-9.33
  - @verdaccio/search@9.0.0-next-9.33
  - @verdaccio/core@9.0.0-next-9.33
  - @verdaccio/tarball@14.0.0-next-9.33
  - @verdaccio/local-storage@14.0.0-next-9.33
  - @verdaccio/url@14.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- 59f1350: Validate package versions before combining search results. Paginated searches return 503 for malformed uplink versions instead of returning invalid results or failing with 500. Invalid local and legacy search entries are omitted. Preserve support for legacy version formats and return their original spelling while comparing versions consistently. When a local package and an uplink report the same version in different spellings, the local entry and its metadata are kept; only a strictly newer version replaces it.
- 3618123: fix: do not fetch client-controlled dist.tarball urls off-uplink
  
  A locally published package stores its `versions[].dist.tarball` verbatim. When the
  tarball file was later removed, a tarball request fell back to that url and the registry
  fetched it — an SSRF that also attached the uplink `Authorization` header when a single
  uplink was configured. Off-uplink urls are now only fetched for uplink-synced packages
  (recorded in `_distfiles`), and the uplink credential is only sent to a host the uplink
  actually serves.
  
  Tarball fetches are now observable through the logger: the outgoing request is logged at
  `http` level (an autogenerated off-uplink proxy shows as `verdaccio-<pkg>`), a refused
  off-uplink fetch is logged at `warn`, and serving an off-uplink tarball via the
  autogenerated proxy is logged at `http`.
- b27212f: Fix the registry process crashing during concurrent tarball downloads.
  
  The tarball size was emitted through an async `fstat` racing the first data
  chunk — two unordered parallel I/O completions. When the chunk won (roughly 1
  in 2000 requests under concurrent load), the response headers were already
  flushed and setting `Content-Length` threw an uncaught `ERR_HTTP_HEADERS_SENT`
  that killed the whole process. Verdaccio 6.x was immune because its legacy
  storage only started piping data from inside the `fstat` callback; the 9.x
  streams refactor silently lost that ordering guarantee.
  
  Fixed on three layers: `local-storage` now emits the size synchronously on
  `open` (restoring size-before-data ordering), the API skips the header once
  headers are sent instead of throwing, and the unguarded `await pipeline(...)`
  calls in the store's tarball read/write paths log a warning instead of taking
  the process down through an unhandled rejection on mid-stream failures. A
  failed upload no longer records the tarball in the manifest `_attachments`.
- 73415bb: Fix Search v1 pagination by collecting bounded uplink pages from offset zero and applying the client offset once, after deduplication and access checks. Keep result ordering stable across uplink rounds, fetch additional candidates when needed, and cancel work on disconnect or after 30 seconds. Skip uplinks that fail before contributing any results so local and healthy-uplink searches remain available. Return 503 when an uplink fails after contributing a page, stops advancing, or the shared budget of 100 requests / 25,000 candidates is exhausted instead of returning an incomplete successful page.
- Updated dependencies [107c4d3]
- Updated dependencies [34cd0fb]
- Updated dependencies [3724054]
- Updated dependencies [59f1350]
- Updated dependencies [f3f8976]
- Updated dependencies [89a7362]
- Updated dependencies [297c20e]
- Updated dependencies [3724054]
- Updated dependencies [3618123]
- Updated dependencies [b27212f]
- Updated dependencies [cbfcfd2]
- Updated dependencies [a4e2da0]
- Updated dependencies [73415bb]
- Updated dependencies [107c4d3]
  - @verdaccio/logger@9.0.0-next-9.32
  - @verdaccio/config@9.0.0-next-9.32
  - @verdaccio/loaders@9.0.0-next-9.32
  - @verdaccio/core@9.0.0-next-9.32
  - @verdaccio/search@9.0.0-next-9.32
  - @verdaccio/proxy@9.0.0-next-9.32
  - @verdaccio/local-storage@14.0.0-next-9.32
  - @verdaccio/tarball@14.0.0-next-9.32
  - @verdaccio/url@14.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- c2b5897: Omit placeholder links from local Search v1 results while preserving real package links.
- 68ab0d4: Include the latest package version license in local npm Search v1 results.
- c52b632: fix: stop synthesizing scope in local npm search results
  
  Local `/-/v1/search` results no longer include the undocumented `package.scope` field. Scoped
  package names remain complete in `package.name` (for example, `@scope/package`), while optional
  fields received from uplink registries continue to pass through unchanged. `scope` is now optional
  in `SearchPackageBody` for compatibility with remote result shapes and existing integrations.
- 7054084: fix: tarball download reliability — uplink selection, no client hangs, content-length, npmjs parity
  
  - **store**: tarballs with a missing `_distfiles` record no longer 404 forever —
    `lookupDistFile` falls back to the version's own dist metadata (conventional
    `<name>-<version>.tgz` fast path, then a full scan that also resolves
    bare-digest tarball urls). The uplink for a tarball is now the one that
    actually serves it (recorded on the distfile, or matched by url on a path
    segment boundary) instead of the last configured match, so credentials of an
    unrelated uplink are never sent to it.
  - **api/middleware**: when a tarball stream fails after the response headers
    were already sent (eg. the uplink dropped the connection mid-download), the
    response is destroyed so the client sees the failure immediately instead of
    hanging forever; when it fails before headers are sent, the error body is
    served as JSON like registry.npmjs.org.
  - **proxy**: the got retry limit is no longer derived from `max_fails` (the
    circuit-breaker threshold) — a high `max_fails` multiplied every uplink
    timeout, so a slow uplink could block requests almost indefinitely. Retries
    have their own `retry` uplink setting (default 2, matching got).
  - **store**: the abbreviated manifest (`application/vnd.npm.install-v1+json`)
    no longer includes `readme`, `readmeFilename`, `_id` and `_rev`, matching
    the npm registry contract.
  - **store/server**: tarball responses now carry a `Content-Length` header (the
    `content-length` event was swallowed by the stream wrapper) and are no
    longer re-gzipped by the compression middleware for gzip-accepting clients —
    npm and undici accept gzip by default, so every (already gzipped) `.tgz`
    download paid CPU for nothing. JSON metadata responses stay compressed.
  - **core**: the `application/octet-stream` constant no longer carries a
    spurious `charset=utf-8`, matching registry.npmjs.org.
- Updated dependencies [c2b5897]
- Updated dependencies [7054084]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [e3d3128]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31
  - @verdaccio/local-storage@14.0.0-next-9.31
  - @verdaccio/proxy@9.0.0-next-9.31
  - @verdaccio/loaders@9.0.0-next-9.31
  - @verdaccio/config@9.0.0-next-9.31
  - @verdaccio/tarball@14.0.0-next-9.31
  - @verdaccio/url@14.0.0-next-9.31
  - @verdaccio/logger@9.0.0-next-9.31
  - @verdaccio/search@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30
- @verdaccio/config@9.0.0-next-9.30
- @verdaccio/tarball@14.0.0-next-9.30
- @verdaccio/url@14.0.0-next-9.30
- @verdaccio/loaders@9.0.0-next-9.30
- @verdaccio/logger@9.0.0-next-9.30
- @verdaccio/local-storage@14.0.0-next-9.30
- @verdaccio/proxy@9.0.0-next-9.30
- @verdaccio/search@9.0.0-next-9.30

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

### Patch Changes

- 30601b3: fix: prove presence before two-factor can be switched off

  Three problems found while reviewing the staged publishing and two-factor work.

  Turning two-factor off only re-checked the account password. A password is
  exactly what an attacker holding a stolen session already has, so the second
  factor could be removed without ever proving presence — the one thing it exists
  to require. `POST /-/npm/v1/user` now answers the standard `401` challenge when
  two-factor is already active, which is what `otplease` in the npm CLI expects, so
  `npm profile disable-2fa` and mode switches keep working unchanged. Enrolment is
  untouched: the challenge stays quiet while a record is pending, so the three
  steps of `npm profile enable-2fa` still run without a code.

  Staging a tarball waited for the write stream to emit `open` before piping into
  it. The storage plugin interface only promises a Writable, and the event is a
  detail of the two bundled plugins, so a plugin that never emits it would have
  hung staging forever with nothing written. The payload is now piped straight
  away, which is correct either way because a stream that is not ready yet buffers
  the writes.

  Approving a staged version created an abort signal but never fired it when the
  client disconnected, unlike the two sibling routes in the same file, so reading
  the staged tarball carried on after the caller had gone.

- 30601b3: fix: reject replayed one-time passwords and invalid staged tarball names

  Two problems found while auditing the staged publishing and two-factor work,
  both reproduced against a running registry before being fixed.

  A one-time password could be used more than once. Codes stay valid for up to 90
  seconds with the tolerance window, so a code seen in a CI log or over someone's
  shoulder authorised every write in that window — three publishes went through
  with one code. RFC 6238 §5.2 requires single use, so the accepted time step is
  now recorded and anything at or before it is refused.

  The tarball name of a staged version came from the `_attachments` key of the
  request and reached the storage plugin unchecked. A name of `..` made the write
  fail inside a stream handler nobody awaits, which crashed the process: any user
  allowed to stage could take the registry down with one request. The regular
  publish path already asserted the name; staging now does too.

  Both single-use guarantees were also reachable around by sending requests at the
  same time: two concurrent verifications read the same record, neither saw the
  other spend the code, and both were accepted. Two-factor mutations are now
  serialized per user, and the duplicate check when staging happens inside the
  serialized index write instead of before it.

  Logging in no longer asks for a one-time password before the password itself has
  been accepted, which used to reveal that an account exists and has two-factor
  enabled to anyone who could guess a username.

- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29
  - @verdaccio/config@9.0.0-next-9.29
  - @verdaccio/tarball@14.0.0-next-9.29
  - @verdaccio/logger@9.0.0-next-9.29
  - @verdaccio/local-storage@14.0.0-next-9.29
  - @verdaccio/proxy@9.0.0-next-9.29
  - @verdaccio/search@9.0.0-next-9.29
  - @verdaccio/url@14.0.0-next-9.29
  - @verdaccio/loaders@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28
  - @verdaccio/config@9.0.0-next-9.28
  - @verdaccio/tarball@14.0.0-next-9.28
  - @verdaccio/url@14.0.0-next-9.28
  - @verdaccio/loaders@9.0.0-next-9.28
  - @verdaccio/logger@9.0.0-next-9.28
  - @verdaccio/local-storage@14.0.0-next-9.28
  - @verdaccio/proxy@9.0.0-next-9.28
  - @verdaccio/search@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27
- @verdaccio/config@9.0.0-next-9.27
- @verdaccio/tarball@14.0.0-next-9.27
- @verdaccio/url@14.0.0-next-9.27
- @verdaccio/loaders@9.0.0-next-9.27
- @verdaccio/logger@9.0.0-next-9.27
- @verdaccio/local-storage@14.0.0-next-9.27
- @verdaccio/proxy@9.0.0-next-9.27
- @verdaccio/search@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26
- @verdaccio/config@9.0.0-next-9.26
- @verdaccio/tarball@14.0.0-next-9.26
- @verdaccio/url@14.0.0-next-9.26
- @verdaccio/loaders@9.0.0-next-9.26
- @verdaccio/logger@9.0.0-next-9.26
- @verdaccio/local-storage@14.0.0-next-9.26
- @verdaccio/proxy@9.0.0-next-9.26
- @verdaccio/search@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- Updated dependencies [4861978]
- Updated dependencies [d7937a3]
  - @verdaccio/config@9.0.0-next-9.25
  - @verdaccio/loaders@9.0.0-next-9.25
  - @verdaccio/proxy@9.0.0-next-9.25
  - @verdaccio/search@9.0.0-next-9.25
  - @verdaccio/core@9.0.0-next-9.25
  - @verdaccio/tarball@14.0.0-next-9.25
  - @verdaccio/logger@9.0.0-next-9.25
  - @verdaccio/local-storage@14.0.0-next-9.25
  - @verdaccio/url@14.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- Updated dependencies [be34664]
  - @verdaccio/local-storage@14.0.0-next-9.24
  - @verdaccio/core@9.0.0-next-9.24
  - @verdaccio/config@9.0.0-next-9.24
  - @verdaccio/tarball@14.0.0-next-9.24
  - @verdaccio/url@14.0.0-next-9.24
  - @verdaccio/loaders@9.0.0-next-9.24
  - @verdaccio/logger@9.0.0-next-9.24
  - @verdaccio/proxy@9.0.0-next-9.24
  - @verdaccio/search@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23
  - @verdaccio/config@9.0.0-next-9.23
  - @verdaccio/tarball@14.0.0-next-9.23
  - @verdaccio/url@14.0.0-next-9.23
  - @verdaccio/loaders@9.0.0-next-9.23
  - @verdaccio/logger@9.0.0-next-9.23
  - @verdaccio/local-storage@14.0.0-next-9.23
  - @verdaccio/proxy@9.0.0-next-9.23
  - @verdaccio/search@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- 3574350: chore: return 403 error when uplink does on tarball path

  Previously, any non-200/404 response from an uplink (e.g. a security proxy blocking a package download) would result in a generic 500 error being returned to the client. This change propagates 403 responses from the uplink through to the client, including any error detail from the response body, so callers can distinguish authorization failures from other upstream errors.

- Updated dependencies [6795216]
- Updated dependencies [d3b0352]
- Updated dependencies [3574350]
- Updated dependencies [c499c4e]
  - @verdaccio/config@9.0.0-next-9.22
  - @verdaccio/loaders@9.0.0-next-9.22
  - @verdaccio/logger@9.0.0-next-9.22
  - @verdaccio/proxy@9.0.0-next-9.22
  - @verdaccio/core@9.0.0-next-9.22
  - @verdaccio/search@9.0.0-next-9.22
  - @verdaccio/local-storage@14.0.0-next-9.22
  - @verdaccio/tarball@14.0.0-next-9.22
  - @verdaccio/url@14.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- 51d49f0: fix: npm search compatible maintainers in search results

  Search results for local and cached packages emitted maintainers as `{ name, email }` (or omitted the field entirely), while the npm search API contract uses `{ username, email }`. npm 11 on Node 24 crashes rendering such results (`The "str" argument must be of type string. Received undefined`), making `npm search` fail against verdaccio. Maintainers now include `username` (keeping `name` for backwards compatibility) and default to an empty list when the manifest has none. The `publisher` field is now also populated — from `_npmUser` when the publishing client provided it, falling back to the first maintainer — so the npm CLI shows the publishing user instead of `by ???`.

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21
  - @verdaccio/url@14.0.0-next-9.21
  - @verdaccio/config@9.0.0-next-9.21
  - @verdaccio/tarball@14.0.0-next-9.21
  - @verdaccio/loaders@9.0.0-next-9.21
  - @verdaccio/logger@9.0.0-next-9.21
  - @verdaccio/local-storage@14.0.0-next-9.21
  - @verdaccio/proxy@9.0.0-next-9.21
  - @verdaccio/search@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- 506e965: fix(storage): check owner on package change
  - @verdaccio/core@9.0.0-next-9.20
  - @verdaccio/tarball@14.0.0-next-9.20
  - @verdaccio/logger@9.0.0-next-9.20
  - @verdaccio/local-storage@14.0.0-next-9.20
  - @verdaccio/proxy@9.0.0-next-9.20
  - @verdaccio/search@9.0.0-next-9.20
  - @verdaccio/config@9.0.0-next-9.20
  - @verdaccio/url@14.0.0-next-9.20
  - @verdaccio/loaders@9.0.0-next-9.20

## 9.0.0-next-9.19

### Major Changes

- 5215c94: Remove star/unstar support

  The `npm star`/`npm unstar` feature has been removed. This drops the
  `/-/_view/starredByUser` listing endpoint, the metadata-based star/unstar
  handling in the publish flow (`storage.star()` and the `users` payload
  branch in `updateManifest`), the `StarManifestBody` type, and the
  `STARS_API_ENDPOINTS` middleware constant.

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - @verdaccio/local-storage@14.0.0-next-9.19
  - @verdaccio/tarball@14.0.0-next-9.19
  - @verdaccio/core@9.0.0-next-9.19
  - @verdaccio/url@14.0.0-next-9.19
  - @verdaccio/loaders@9.0.0-next-9.19
  - @verdaccio/config@9.0.0-next-9.19
  - @verdaccio/logger@9.0.0-next-9.19
  - @verdaccio/search@9.0.0-next-9.19
  - @verdaccio/proxy@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- 24c86d6: chore: align debug tags with package names
- Updated dependencies [16f7b18]
- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
- Updated dependencies [95c4441]
- Updated dependencies [73c78e3]
  - @verdaccio/proxy@9.0.0-next-9.18
  - @verdaccio/core@9.0.0-next-9.18
  - @verdaccio/loaders@9.0.0-next-9.18
  - @verdaccio/logger@9.0.0-next-9.18
  - @verdaccio/search@9.0.0-next-9.18
  - @verdaccio/config@9.0.0-next-9.18
  - @verdaccio/tarball@14.0.0-next-9.18
  - @verdaccio/url@14.0.0-next-9.18
  - @verdaccio/local-storage@14.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/config@9.0.0-next-9.17
  - @verdaccio/core@9.0.0-next-9.17
  - @verdaccio/tarball@14.0.0-next-9.17
  - @verdaccio/url@14.0.0-next-9.17
  - @verdaccio/loaders@9.0.0-next-9.17
  - @verdaccio/logger@9.0.0-next-9.17
  - @verdaccio/local-storage@14.0.0-next-9.17
  - @verdaccio/proxy@9.0.0-next-9.17
  - @verdaccio/search@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- cdf3150: fix: refactor unit test
- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/config@9.0.0-next-9.16
  - @verdaccio/tarball@14.0.0-next-9.16
  - @verdaccio/logger@9.0.0-next-9.16
  - @verdaccio/search@9.0.0-next-9.16
  - @verdaccio/proxy@9.0.0-next-9.16
  - @verdaccio/local-storage@14.0.0-next-9.16
  - @verdaccio/url@14.0.0-next-9.16
  - @verdaccio/loaders@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- Updated dependencies [75caa33]
- Updated dependencies [3299cc7]
- Updated dependencies [6338cb6]
- Updated dependencies [ea8beb2]
  - @verdaccio/config@9.0.0-next-9.15
  - @verdaccio/proxy@9.0.0-next-9.15
  - @verdaccio/loaders@9.0.0-next-9.15
  - @verdaccio/search@9.0.0-next-9.15
  - @verdaccio/core@9.0.0-next-9.15
  - @verdaccio/tarball@14.0.0-next-9.15
  - @verdaccio/logger@9.0.0-next-9.15
  - @verdaccio/local-storage@14.0.0-next-9.15
  - @verdaccio/url@14.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14
- @verdaccio/config@9.0.0-next-9.14
- @verdaccio/tarball@14.0.0-next-9.14
- @verdaccio/url@14.0.0-next-9.14
- @verdaccio/loaders@9.0.0-next-9.14
- @verdaccio/logger@9.0.0-next-9.14
- @verdaccio/local-storage@14.0.0-next-9.14
- @verdaccio/proxy@9.0.0-next-9.14
- @verdaccio/search@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- 8feba94: fix(storage): regression memory consumption of package list
- 39c369e: chore(core): remove duplicate mergeVersions
- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13
  - @verdaccio/config@9.0.0-next-9.13
  - @verdaccio/tarball@14.0.0-next-9.13
  - @verdaccio/url@14.0.0-next-9.13
  - @verdaccio/loaders@9.0.0-next-9.13
  - @verdaccio/logger@9.0.0-next-9.13
  - @verdaccio/local-storage@14.0.0-next-9.13
  - @verdaccio/proxy@9.0.0-next-9.13
  - @verdaccio/search@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- Updated dependencies [64c904a]
  - @verdaccio/config@9.0.0-next-9.12
  - @verdaccio/loaders@9.0.0-next-9.12
  - @verdaccio/proxy@9.0.0-next-9.12
  - @verdaccio/search@9.0.0-next-9.12
  - @verdaccio/core@9.0.0-next-9.12
  - @verdaccio/tarball@14.0.0-next-9.12
  - @verdaccio/url@14.0.0-next-9.12
  - @verdaccio/logger@9.0.0-next-9.12
  - @verdaccio/local-storage@14.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- 877329a: fix(storage): flaky timeout test
- Updated dependencies [96cb0c4]
  - @verdaccio/config@9.0.0-next-9.11
  - @verdaccio/loaders@9.0.0-next-9.11
  - @verdaccio/proxy@9.0.0-next-9.11
  - @verdaccio/search@9.0.0-next-9.11
  - @verdaccio/core@9.0.0-next-9.11
  - @verdaccio/tarball@14.0.0-next-9.11
  - @verdaccio/url@14.0.0-next-9.11
  - @verdaccio/logger@9.0.0-next-9.11
  - @verdaccio/local-storage@14.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- 7590fb5: fix(storage): url.parse deprecation warning
- Updated dependencies [747d6ab]
  - @verdaccio/config@9.0.0-next-9.10
  - @verdaccio/loaders@9.0.0-next-9.10
  - @verdaccio/proxy@9.0.0-next-9.10
  - @verdaccio/search@9.0.0-next-9.10
  - @verdaccio/core@9.0.0-next-9.10
  - @verdaccio/tarball@14.0.0-next-9.10
  - @verdaccio/logger@9.0.0-next-9.10
  - @verdaccio/local-storage@14.0.0-next-9.10
  - @verdaccio/url@14.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9
- @verdaccio/config@9.0.0-next-9.9
- @verdaccio/tarball@14.0.0-next-9.9
- @verdaccio/url@14.0.0-next-9.9
- @verdaccio/loaders@9.0.0-next-9.9
- @verdaccio/logger@9.0.0-next-9.9
- @verdaccio/local-storage@14.0.0-next-9.9
- @verdaccio/proxy@9.0.0-next-9.9
- @verdaccio/search@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
- Updated dependencies [d68a86d]
  - @verdaccio/config@9.0.0-next-9.8
  - @verdaccio/search@9.0.0-next-9.8
  - @verdaccio/proxy@9.0.0-next-9.8
  - @verdaccio/loaders@9.0.0-next-9.8
  - @verdaccio/local-storage@14.0.0-next-9.8
  - @verdaccio/core@9.0.0-next-9.8
  - @verdaccio/tarball@14.0.0-next-9.8
  - @verdaccio/url@14.0.0-next-9.8
  - @verdaccio/logger@9.0.0-next-9.8

## 9.0.0-next-9.7

### Patch Changes

- Updated dependencies [f2e488d]
- Updated dependencies [d0405c9]
- Updated dependencies [e500b84]
  - @verdaccio/config@9.0.0-next-9.7
  - @verdaccio/proxy@9.0.0-next-9.7
  - @verdaccio/local-storage@14.0.0-next-9.7
  - @verdaccio/loaders@9.0.0-next-9.7
  - @verdaccio/search@9.0.0-next-9.7
  - @verdaccio/core@9.0.0-next-9.7
  - @verdaccio/tarball@14.0.0-next-9.7
  - @verdaccio/logger@9.0.0-next-9.7
  - @verdaccio/url@14.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- 8fb8763: - Add @verdaccio/package-filter plugin.
  - Fix filter plugin invocations in Storage.
    - Fix local manifest not filtered when no uplinks configured (e.g. they were removed at some point).
    - Fix only one filter plugin is applied (last).
- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/config@9.0.0-next-9.6
  - @verdaccio/tarball@14.0.0-next-9.6
  - @verdaccio/logger@9.0.0-next-9.6
  - @verdaccio/local-storage@14.0.0-next-9.6
  - @verdaccio/proxy@9.0.0-next-9.6
  - @verdaccio/search@9.0.0-next-9.6
  - @verdaccio/url@14.0.0-next-9.6
  - @verdaccio/loaders@9.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- a9d7b4a: feat: add @verdaccio/plugin-verifier tool package

  - feat(plugin-verifier): new package to verify that a Verdaccio plugin can be loaded, instantiated, and passes sanity checks — uses `asyncLoadPlugin` from `@verdaccio/loaders` (the same loader Verdaccio runs at startup)
  - feat(plugin-verifier): CLI built with clipanion (`verdaccio-plugin-verifier <plugin> --category <category>`)
  - feat(plugin-verifier): programmatic API for use in plugin test suites
  - feat(plugin-verifier): step-by-step diagnostics on failure (resolve, export, instantiate, sanity-check) with actionable error messages
  - feat(core): add shared sanity check functions (`authSanityCheck`, `storageSanityCheck`, `middlewareSanityCheck`, `filterSanityCheck`) to `pluginUtils` in `@verdaccio/core`
  - feat(loaders): add ESM plugin support — `tryLoadAsync` falls back from `require()` to dynamic `import()` when loading ESM plugins
  - refactor(auth,store,server): replace inline sanity check callbacks with shared functions from `@verdaccio/core`
  - fix(core): replace removed `pseudoRandomBytes` with `randomBytes` for Node.js 24 compatibility
  - fix(core): fix `process-warning` ESM interop — use default import instead of named imports for CJS compatibility

- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [4eda7ac]
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/logger@9.0.0-next-9.5
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/loaders@9.0.0-next-9.5
  - @verdaccio/config@9.0.0-next-9.5
  - @verdaccio/local-storage@14.0.0-next-9.5
  - @verdaccio/tarball@14.0.0-next-9.5
  - @verdaccio/url@14.0.0-next-9.5
  - @verdaccio/proxy@9.0.0-next-9.5
  - @verdaccio/search@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/config@9.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.4
  - @verdaccio/loaders@9.0.0-next-9.4
  - @verdaccio/local-storage@14.0.0-next-9.4
  - @verdaccio/logger@9.0.0-next-9.4
  - @verdaccio/proxy@9.0.0-next-9.4
  - @verdaccio/search@9.0.0-next-9.4
  - @verdaccio/tarball@14.0.0-next-9.4
  - @verdaccio/url@14.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- Updated dependencies [66e7538]
  - @verdaccio/proxy@9.0.0-next-9.3
  - @verdaccio/config@9.0.0-next-9.3
  - @verdaccio/search@9.0.0-next-9.3
  - @verdaccio/loaders@9.0.0-next-9.3
  - @verdaccio/core@9.0.0-next-9.3
  - @verdaccio/tarball@14.0.0-next-9.3
  - @verdaccio/logger@9.0.0-next-9.3
  - @verdaccio/local-storage@14.0.0-next-9.3
  - @verdaccio/url@14.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2
- @verdaccio/config@9.0.0-next-9.2
- @verdaccio/tarball@14.0.0-next-9.2
- @verdaccio/url@14.0.0-next-9.2
- @verdaccio/loaders@9.0.0-next-9.2
- @verdaccio/local-storage@14.0.0-next-9.2
- @verdaccio/proxy@9.0.0-next-9.2
- @verdaccio/search@9.0.0-next-9.2
- @verdaccio/logger@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/config@9.0.0-next-9.1
  - @verdaccio/tarball@14.0.0-next-9.1
  - @verdaccio/url@14.0.0-next-9.1
  - @verdaccio/loaders@9.0.0-next-9.1
  - @verdaccio/local-storage@14.0.0-next-9.1
  - @verdaccio/proxy@9.0.0-next-9.1
  - @verdaccio/search@9.0.0-next-9.1
  - @verdaccio/logger@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
- Updated dependencies [34da6e6]
  - @verdaccio/config@9.0.0-next-9.0
  - @verdaccio/core@9.0.0-next-9.0
  - @verdaccio/tarball@14.0.0-next-9.0
  - @verdaccio/url@14.0.0-next-9.0
  - @verdaccio/loaders@9.0.0-next-9.0
  - @verdaccio/logger@9.0.0-next-9.0
  - @verdaccio/local-storage@14.0.0-next-9.0
  - @verdaccio/proxy@9.0.0-next-9.0
  - @verdaccio/search@9.0.0-next-9.0

## 8.0.0-next-8.31

### Patch Changes

- 6705d30: chore(web): reduce memory consumption of package list
- Updated dependencies [a7831bf]
- Updated dependencies [b5eccfc]
- Updated dependencies [75c526c]
- Updated dependencies [95fc87c]
  - @verdaccio/local-storage@13.0.0-next-8.31
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/url@13.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31
  - @verdaccio/tarball@13.0.0-next-8.31
  - @verdaccio/logger@8.0.0-next-8.31
  - @verdaccio/proxy@8.0.0-next-8.31
  - @verdaccio/search@8.0.0-next-8.31
  - @verdaccio/loaders@8.0.0-next-8.21

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/config@8.0.0-next-8.30
- @verdaccio/tarball@13.0.0-next-8.30
- @verdaccio/url@13.0.0-next-8.30
- @verdaccio/loaders@8.0.0-next-8.20
- @verdaccio/local-storage@13.0.0-next-8.30
- @verdaccio/proxy@8.0.0-next-8.30
- @verdaccio/search@8.0.0-next-8.30
- @verdaccio/logger@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29
  - @verdaccio/tarball@13.0.0-next-8.29
  - @verdaccio/url@13.0.0-next-8.29
  - @verdaccio/loaders@8.0.0-next-8.19
  - @verdaccio/local-storage@13.0.0-next-8.29
  - @verdaccio/proxy@8.0.0-next-8.29
  - @verdaccio/search@8.0.0-next-8.29
  - @verdaccio/logger@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/config@8.0.0-next-8.28
- @verdaccio/tarball@13.0.0-next-8.28
- @verdaccio/url@13.0.0-next-8.28
- @verdaccio/loaders@8.0.0-next-8.18
- @verdaccio/local-storage@13.0.0-next-8.28
- @verdaccio/proxy@8.0.0-next-8.28
- @verdaccio/search@8.0.0-next-8.28
- @verdaccio/logger@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- Updated dependencies [d028ce1]
  - @verdaccio/loaders@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.27
  - @verdaccio/core@8.0.0-next-8.27
  - @verdaccio/tarball@13.0.0-next-8.27
  - @verdaccio/logger@8.0.0-next-8.27
  - @verdaccio/local-storage@13.0.0-next-8.27
  - @verdaccio/proxy@8.0.0-next-8.27
  - @verdaccio/search@8.0.0-next-8.27
  - @verdaccio/url@13.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- 1b9bf90: chore(store): nock replywitherror
  - @verdaccio/config@8.0.0-next-8.26
  - @verdaccio/core@8.0.0-next-8.26
  - @verdaccio/tarball@13.0.0-next-8.26
  - @verdaccio/logger@8.0.0-next-8.26
  - @verdaccio/local-storage@13.0.0-next-8.26
  - @verdaccio/proxy@8.0.0-next-8.26
  - @verdaccio/search@8.0.0-next-8.26
  - @verdaccio/loaders@8.0.0-next-8.16
  - @verdaccio/url@13.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- b24f513: chore(lint): switch rules from jest to vitest
- Updated dependencies [3aff890]
- Updated dependencies [265c94a]
- Updated dependencies [b24f513]
  - @verdaccio/url@13.0.0-next-8.25
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/proxy@8.0.0-next-8.25
  - @verdaccio/local-storage@13.0.0-next-8.25
  - @verdaccio/tarball@13.0.0-next-8.25
  - @verdaccio/loaders@8.0.0-next-8.15
  - @verdaccio/search@8.0.0-next-8.25
  - @verdaccio/core@8.0.0-next-8.25
  - @verdaccio/logger@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- 71587f3: Fix inconsistency in filter plugin invocation upon receiving 304 from uplink after uplink.maxage has passed
  - @verdaccio/core@8.0.0-next-8.24
  - @verdaccio/config@8.0.0-next-8.24
  - @verdaccio/tarball@13.0.0-next-8.24
  - @verdaccio/url@13.0.0-next-8.24
  - @verdaccio/loaders@8.0.0-next-8.14
  - @verdaccio/local-storage@13.0.0-next-8.24
  - @verdaccio/proxy@8.0.0-next-8.24
  - @verdaccio/search@8.0.0-next-8.24
  - @verdaccio/logger@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- Updated dependencies [b671a38]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/loaders@8.0.0-next-8.13
  - @verdaccio/proxy@8.0.0-next-8.23
  - @verdaccio/search@8.0.0-next-8.23
  - @verdaccio/core@8.0.0-next-8.23
  - @verdaccio/tarball@13.0.0-next-8.23
  - @verdaccio/url@13.0.0-next-8.23
  - @verdaccio/logger@8.0.0-next-8.23
  - @verdaccio/local-storage@13.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- 60ef8ff: fix(storage): check_owners with anonymous access
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
- Updated dependencies [05f03b3]
- Updated dependencies [f443f81]
  - @verdaccio/local-storage@13.0.0-next-8.22
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/loaders@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.22
  - @verdaccio/tarball@13.0.0-next-8.22
  - @verdaccio/proxy@8.0.0-next-8.22
  - @verdaccio/url@13.0.0-next-8.22
  - @verdaccio/search@8.0.0-next-8.22
  - @verdaccio/logger@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/config@8.0.0-next-8.21
  - @verdaccio/tarball@13.0.0-next-8.21
  - @verdaccio/url@13.0.0-next-8.21
  - @verdaccio/loaders@8.0.0-next-8.11
  - @verdaccio/local-storage@13.0.0-next-8.21
  - @verdaccio/proxy@8.0.0-next-8.21
  - @verdaccio/search@8.0.0-next-8.21
  - @verdaccio/logger@8.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- Updated dependencies [08e1b21]
- Updated dependencies [a1a73e9]
- Updated dependencies [6a4d6dd]
- Updated dependencies [d92ba65]
  - @verdaccio/config@8.0.0-next-8.20
  - @verdaccio/proxy@8.0.0-next-8.20
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/local-storage@13.0.0-next-8.20
  - @verdaccio/loaders@8.0.0-next-8.10
  - @verdaccio/search@8.0.0-next-8.20
  - @verdaccio/logger@8.0.0-next-8.20
  - @verdaccio/tarball@13.0.0-next-8.20
  - @verdaccio/url@13.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- 3f71267: chore(deps): storage
- Updated dependencies [75a6b32]
- Updated dependencies [9350431]
- Updated dependencies [95e6c8f]
- Updated dependencies [54b1906]
  - @verdaccio/local-storage@13.0.0-next-8.19
  - @verdaccio/tarball@13.0.0-next-8.19
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/url@13.0.0-next-8.19
  - @verdaccio/loaders@8.0.0-next-8.9
  - @verdaccio/search@8.0.0-next-8.19
  - @verdaccio/proxy@8.0.0-next-8.19
  - @verdaccio/config@8.0.0-next-8.19
  - @verdaccio/logger@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- Updated dependencies [23296a2]
  - @verdaccio/loaders@8.0.0-next-8.8
  - @verdaccio/hooks@8.0.0-next-8.18
  - @verdaccio/core@8.0.0-next-8.18
  - @verdaccio/config@8.0.0-next-8.18
  - @verdaccio/tarball@13.0.0-next-8.18
  - @verdaccio/url@13.0.0-next-8.18
  - @verdaccio/local-storage@13.0.0-next-8.18
  - @verdaccio/proxy@8.0.0-next-8.18
  - @verdaccio/search@8.0.0-next-8.18
  - @verdaccio/logger@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.17
  - @verdaccio/tarball@13.0.0-next-8.17
  - @verdaccio/url@13.0.0-next-8.17
  - @verdaccio/hooks@8.0.0-next-8.17
  - @verdaccio/loaders@8.0.0-next-8.7
  - @verdaccio/local-storage@13.0.0-next-8.17
  - @verdaccio/proxy@8.0.0-next-8.17
  - @verdaccio/search@8.0.0-next-8.17
  - @verdaccio/logger@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- d33266b: chore(types): use "Person" instead of "Author"
- b19ddca: fix(config): server settings
- Updated dependencies [6add153]
- Updated dependencies [72c3cbb]
- Updated dependencies [9509b63]
- Updated dependencies [7751a55]
- Updated dependencies [76308ff]
- Updated dependencies [626ae6a]
- Updated dependencies [2fef671]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
- Updated dependencies [7513899]
  - @verdaccio/loaders@8.0.0-next-8.7
  - @verdaccio/local-storage@13.0.0-next-8.16
  - @verdaccio/tarball@13.0.0-next-8.16
  - @verdaccio/config@8.0.0-next-8.16
  - @verdaccio/proxy@8.0.0-next-8.16
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/url@13.0.0-next-8.16
  - @verdaccio/hooks@8.0.0-next-8.16
  - @verdaccio/logger@8.0.0-next-8.16
  - @verdaccio/search@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/hooks@8.0.0-next-8.15
- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/config@8.0.0-next-8.15
- @verdaccio/tarball@13.0.0-next-8.15
- @verdaccio/url@13.0.0-next-8.15
- @verdaccio/loaders@8.0.0-next-8.6
- @verdaccio/local-storage@13.0.0-next-8.15
- @verdaccio/proxy@8.0.0-next-8.15
- @verdaccio/search@8.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15
- @verdaccio/logger@8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- 8f28186: fix: add legacyMergeConfigs legacy plugins
- Updated dependencies [b9fea38]
- Updated dependencies [bb478f2]
- Updated dependencies [8f28186]
  - @verdaccio/local-storage@13.0.0-next-8.14
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/config@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/loaders@8.0.0-next-8.6
  - @verdaccio/tarball@13.0.0-next-8.14
  - @verdaccio/url@13.0.0-next-8.14
  - @verdaccio/hooks@8.0.0-next-8.14
  - @verdaccio/proxy@8.0.0-next-8.14
  - @verdaccio/search@8.0.0-next-8.14
  - @verdaccio/logger@8.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- b3fa5df: fix: uplink processing order
- 2eb8cc2: fix: handling for uplink timeouts
- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [50f20aa]
- Updated dependencies [0607e80]
- Updated dependencies [30fec6f]
  - @verdaccio/config@8.0.0-next-8.13
  - @verdaccio/search@8.0.0-next-8.13
  - @verdaccio/proxy@8.0.0-next-8.13
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/local-storage@13.0.0-next-8.13
  - @verdaccio/logger@8.0.0-next-8.13
  - @verdaccio/tarball@13.0.0-next-8.13
  - @verdaccio/url@13.0.0-next-8.13
  - @verdaccio/loaders@8.0.0-next-8.5
  - @verdaccio/hooks@8.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- 95ac124: chore: add package parameter to storage plugin interface
- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.12
  - @verdaccio/tarball@13.0.0-next-8.12
  - @verdaccio/url@13.0.0-next-8.12
  - @verdaccio/hooks@8.0.0-next-8.12
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/local-storage@13.0.0-next-8.12
  - @verdaccio/proxy@8.0.0-next-8.12
  - @verdaccio/search@8.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12
  - @verdaccio/logger@8.0.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- 83dbde5: fix(store): internal error when checking manifest
- 85e0e13: fix: internal error for unpublished tarball
- 7e48ac6: fix(store): update deprecate state
- Updated dependencies [85e0e13]
- Updated dependencies [13e0fde]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/proxy@8.0.0-next-8.11
  - @verdaccio/config@8.0.0-next-8.11
  - @verdaccio/tarball@13.0.0-next-8.11
  - @verdaccio/local-storage@13.0.0-next-8.11
  - @verdaccio/search@8.0.0-next-8.11
  - @verdaccio/hooks@8.0.0-next-8.11
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/core@8.0.0-next-8.11
  - @verdaccio/url@13.0.0-next-8.11
  - @verdaccio/logger@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- Updated dependencies [bf0e09a]
  - @verdaccio/config@8.0.0-next-8.10
  - @verdaccio/hooks@8.0.0-next-8.10
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/local-storage@13.0.0-next-8.10
  - @verdaccio/proxy@8.0.0-next-8.10
  - @verdaccio/search@8.0.0-next-8.10
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/tarball@13.0.0-next-8.10
  - @verdaccio/url@13.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10
  - @verdaccio/logger@8.0.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/config@8.0.0-next-8.9
- @verdaccio/tarball@13.0.0-next-8.9
- @verdaccio/url@13.0.0-next-8.9
- @verdaccio/hooks@8.0.0-next-8.9
- @verdaccio/loaders@8.0.0-next-8.4
- @verdaccio/local-storage@13.0.0-next-8.9
- @verdaccio/proxy@8.0.0-next-8.9
- @verdaccio/search@8.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9
- @verdaccio/logger@8.0.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- Updated dependencies [0588605]
- Updated dependencies [ca91b9a]
  - @verdaccio/config@8.0.0-next-8.8
  - @verdaccio/hooks@8.0.0-next-8.8
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/local-storage@13.0.0-next-8.8
  - @verdaccio/proxy@8.0.0-next-8.8
  - @verdaccio/search@8.0.0-next-8.8
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/tarball@13.0.0-next-8.8
  - @verdaccio/url@13.0.0-next-8.8
  - @verdaccio/logger@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- 589ea7f: chore: move tarball utils to core
- Updated dependencies [589ea7f]
  - @verdaccio/tarball@13.0.0-next-8.7
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7
  - @verdaccio/config@8.0.0-next-8.7
  - @verdaccio/url@13.0.0-next-8.7
  - @verdaccio/hooks@8.0.0-next-8.7
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/local-storage@13.0.0-next-8.7
  - @verdaccio/proxy@8.0.0-next-8.7
  - @verdaccio/search@8.0.0-next-8.7
  - @verdaccio/logger@8.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/config@8.0.0-next-8.6
- @verdaccio/tarball@13.0.0-next-8.6
- @verdaccio/url@13.0.0-next-8.6
- @verdaccio/hooks@8.0.0-next-8.6
- @verdaccio/loaders@8.0.0-next-8.4
- @verdaccio/local-storage@13.0.0-next-8.6
- @verdaccio/proxy@8.0.0-next-8.6
- @verdaccio/search@8.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6
- @verdaccio/logger@8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- 9041b0f: chore: add info to log when audit, htpasswd, theme are used
- 80e4cb8: chore: add info to log when local storage is used
- 5cbee6f: fix: unpublish a package on storage package
- 538bb8f: feat: keep_readmes option when publishing packages
- 3967a52: chore: tweak error logging messages
- Updated dependencies [e308fbb]
- Updated dependencies [ba71932]
- Updated dependencies [64a7fc0]
- Updated dependencies [4adaa83]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
- Updated dependencies [ff78ea6]
- Updated dependencies [3967a52]
  - @verdaccio/proxy@8.0.0-next-8.5
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.5
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/local-storage@13.0.0-next-8.5
  - @verdaccio/logger@8.0.0-next-8.5
  - @verdaccio/tarball@13.0.0-next-8.5
  - @verdaccio/url@13.0.0-next-8.5
  - @verdaccio/hooks@8.0.0-next-8.5
  - @verdaccio/search@8.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/proxy@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.4
  - @verdaccio/tarball@13.0.0-next-8.4
  - @verdaccio/url@13.0.0-next-8.4
  - @verdaccio/hooks@8.0.0-next-8.4
  - @verdaccio/loaders@8.0.0-next-8.3
  - @verdaccio/local-storage@13.0.0-next-8.4
  - @verdaccio/search@8.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4
  - @verdaccio/logger@8.0.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- 5731e88: fix: code scan issues
- 5cfbc14: fix(api): add logging when requesting tarball
- Updated dependencies [5731e88]
- Updated dependencies [4afca90]
- Updated dependencies [5cfbc14]
  - @verdaccio/local-storage@13.0.0-next-8.3
  - @verdaccio/loaders@8.0.0-next-8.3
  - @verdaccio/tarball@13.0.0-next-8.3
  - @verdaccio/hooks@8.0.0-next-8.3
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/config@8.0.0-next-8.3
  - @verdaccio/url@13.0.0-next-8.3
  - @verdaccio/proxy@8.0.0-next-8.3
  - @verdaccio/search@8.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3
  - @verdaccio/logger@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/config@8.0.0-next-8.2
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/tarball@13.0.0-next-8.2
  - @verdaccio/url@13.0.0-next-8.2
  - @verdaccio/hooks@8.0.0-next-8.2
  - @verdaccio/loaders@8.0.0-next-8.2
  - @verdaccio/logger@8.0.0-next-8.2
  - @verdaccio/local-storage@13.0.0-next-8.2
  - @verdaccio/proxy@8.0.0-next-8.2
  - @verdaccio/search@8.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/hooks@8.0.0-next-8.1
- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/config@8.0.0-next-8.1
- @verdaccio/tarball@13.0.0-next-8.1
- @verdaccio/url@13.0.0-next-8.1
- @verdaccio/loaders@8.0.0-next-8.1
- @verdaccio/local-storage@13.0.0-next-8.1
- @verdaccio/proxy@8.0.0-next-8.1
- @verdaccio/search@8.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1
- @verdaccio/logger@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/local-storage@13.0.0-next-8.0
  - @verdaccio/logger@8.0.0-next-8.0
  - @verdaccio/tarball@13.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/url@13.0.0-next-8.0
  - @verdaccio/loaders@8.0.0-next-8.0
  - @verdaccio/config@8.0.0-next-8.0
  - @verdaccio/search@8.0.0-next-8.0
  - @verdaccio/hooks@8.0.0-next-8.0
  - @verdaccio/proxy@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- e5624e1: chore: fix types for some store tests
- 5bfab62: feat: add tarball details for published packages
- 6e764e3: feat: add support for npm owner
- e14b064: - Fixes polynomial regular expression when determining the file name of tarball
  - Add tests for extracting tarball name
- 7400830: revert #4600
- f967a69: fix: avoid warning "time for version x already exists"
- de6ff5c: fix: update fields for abbreviated manifest
- c807f0c: fix: store readme when publishing locally
- 7c9f3cf: chore: improve startup logging
- 253cc13: feat: add tarball details for published packages
- Updated dependencies [47f61c6]
- Updated dependencies [10dd81f]
- Updated dependencies [5bfab62]
- Updated dependencies [cce258e]
- Updated dependencies [6e764e3]
- Updated dependencies [b0946b2]
- Updated dependencies [ccc7bd1]
- Updated dependencies [8c10a3e]
- Updated dependencies [daceb6d]
- Updated dependencies [e14b064]
- Updated dependencies [e7ebccb]
- Updated dependencies [c9962fe]
- Updated dependencies [4ac3aea]
- Updated dependencies [7400830]
- Updated dependencies [35cc57b]
- Updated dependencies [f047cc8]
- Updated dependencies [a99a4bb]
- Updated dependencies [38b1e82]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [c31aec8]
- Updated dependencies [1bae121]
- Updated dependencies [bd8703e]
- Updated dependencies [253cc13]
- Updated dependencies [4d96324]
  - @verdaccio/config@7.0.0
  - @verdaccio/core@7.0.0
  - @verdaccio/tarball@12.0.0
  - @verdaccio/url@12.0.0
  - @verdaccio/hooks@7.0.0
  - @verdaccio/loaders@7.0.0
  - @verdaccio/logger@7.0.0
  - @verdaccio/local-storage@12.0.0
  - @verdaccio/proxy@7.0.0
  - @verdaccio/search@7.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- Updated dependencies [8c10a3e]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
  - @verdaccio/config@7.0.0-next-8.21
  - @verdaccio/local-storage@12.0.0-next-8.21
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/loaders@7.0.0-next-8.21
  - @verdaccio/hooks@7.0.0-next-8.21
  - @verdaccio/proxy@7.0.0-next-8.21
  - @verdaccio/search@7.0.0-next-8.10
  - @verdaccio/tarball@12.0.0-next-8.21
  - @verdaccio/url@12.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- Updated dependencies [ccc7bd1]
  - @verdaccio/url@12.0.0-next-7.20
  - @verdaccio/tarball@12.0.0-next-7.20
  - @verdaccio/core@7.0.0-next-7.20
  - @verdaccio/config@7.0.0-next-7.20
  - @verdaccio/hooks@7.0.0-next-7.20
  - @verdaccio/loaders@7.0.0-next-7.20
  - @verdaccio/local-storage@12.0.0-next-7.20
  - @verdaccio/proxy@7.0.0-next-7.20
  - @verdaccio/search@7.0.0-next-7.9
  - @verdaccio/utils@7.0.0-next-7.20
  - @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- Updated dependencies [c31aec8]
  - @verdaccio/config@7.0.0-next-7.19
  - @verdaccio/hooks@7.0.0-next-7.19
  - @verdaccio/loaders@7.0.0-next-7.19
  - @verdaccio/local-storage@12.0.0-next-7.19
  - @verdaccio/proxy@7.0.0-next-7.19
  - @verdaccio/search@7.0.0-next-7.8
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/tarball@12.0.0-next-7.19
  - @verdaccio/url@12.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19
  - @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- Updated dependencies [10dd81f]
  - @verdaccio/config@7.0.0-next-7.18
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/tarball@12.0.0-next-7.18
  - @verdaccio/url@12.0.0-next-7.18
  - @verdaccio/hooks@7.0.0-next-7.18
  - @verdaccio/loaders@7.0.0-next-7.18
  - @verdaccio/logger@7.0.0-next-7.18
  - @verdaccio/local-storage@12.0.0-next-7.18
  - @verdaccio/proxy@7.0.0-next-7.18
  - @verdaccio/search@7.0.0-next-7.7
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- 6e764e3: feat: add support for npm owner
- de6ff5c: fix: update fields for abbreviated manifest
- Updated dependencies [6e764e3]
  - @verdaccio/config@7.0.0-next-7.17
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/tarball@12.0.0-next-7.17
  - @verdaccio/url@12.0.0-next-7.17
  - @verdaccio/hooks@7.0.0-next-7.17
  - @verdaccio/loaders@7.0.0-next-7.17
  - @verdaccio/logger@7.0.0-next-7.17
  - @verdaccio/local-storage@12.0.0-next-7.17
  - @verdaccio/proxy@7.0.0-next-7.17
  - @verdaccio/search@7.0.0-next-7.6
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- e5624e1: chore: fix types for some store tests
- 5bfab62: feat: add tarball details for published packages
- Updated dependencies [5bfab62]
- Updated dependencies [38b1e82]
  - @verdaccio/tarball@12.0.0-next-7.16
  - @verdaccio/url@12.0.0-next-7.16
  - @verdaccio/logger@7.0.0-next-7.16
  - @verdaccio/hooks@7.0.0-next-7.16
  - @verdaccio/loaders@7.0.0-next-7.16
  - @verdaccio/local-storage@12.0.0-next-7.16
  - @verdaccio/proxy@7.0.0-next-7.16
  - @verdaccio/search@7.0.0-next-7.5
  - @verdaccio/core@7.0.0-next-7.16
  - @verdaccio/config@7.0.0-next-7.16
  - @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- 7400830: revert #4600
- Updated dependencies [7400830]
- Updated dependencies [bd8703e]
  - @verdaccio/tarball@12.0.0-next-7.15
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/config@7.0.0-next-7.15
  - @verdaccio/url@12.0.0-next-7.15
  - @verdaccio/hooks@7.0.0-next-7.15
  - @verdaccio/loaders@7.0.0-next-7.15
  - @verdaccio/logger@7.0.0-next-7.15
  - @verdaccio/local-storage@12.0.0-next-7.15
  - @verdaccio/proxy@7.0.0-next-7.15
  - @verdaccio/search@7.0.0-next-7.4
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- f967a69: fix: avoid warning "time for version x already exists"
- 253cc13: feat: add tarball details for published packages
- Updated dependencies [b0946b2]
- Updated dependencies [4ac3aea]
- Updated dependencies [1bae121]
- Updated dependencies [253cc13]
  - @verdaccio/url@12.0.0-next-7.14
  - @verdaccio/local-storage@12.0.0-next-7.14
  - @verdaccio/tarball@12.0.0-next-7.14
  - @verdaccio/hooks@7.0.0-next-7.14
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/config@7.0.0-next-7.14
  - @verdaccio/loaders@7.0.0-next-7.14
  - @verdaccio/proxy@7.0.0-next-7.14
  - @verdaccio/search@7.0.0-next-7.3
  - @verdaccio/utils@7.0.0-next-7.14
  - @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [a99a4bb]
  - @verdaccio/config@7.0.0-next-7.13
  - @verdaccio/hooks@7.0.0-next-7.13
  - @verdaccio/loaders@7.0.0-next-7.13
  - @verdaccio/local-storage@12.0.0-next-7.13
  - @verdaccio/proxy@7.0.0-next-7.13
  - @verdaccio/search@7.0.0-next-7.2
  - @verdaccio/logger@7.0.0-next-7.13
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/tarball@12.0.0-next-7.13
  - @verdaccio/url@12.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- Updated dependencies [cce258e]
  - @verdaccio/search@7.0.0-next-7.1
  - @verdaccio/core@7.0.0-next-7.12
  - @verdaccio/config@7.0.0-next-7.12
  - @verdaccio/tarball@12.0.0-next-7.12
  - @verdaccio/url@12.0.0-next-7.12
  - @verdaccio/hooks@7.0.0-next-7.12
  - @verdaccio/loaders@7.0.0-next-7.12
  - @verdaccio/local-storage@12.0.0-next-7.12
  - @verdaccio/proxy@7.0.0-next-7.12
  - @verdaccio/utils@7.0.0-next-7.12
  - @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- Updated dependencies [c9962fe]
  - @verdaccio/config@7.0.0-next-7.11
  - @verdaccio/hooks@7.0.0-next-7.11
  - @verdaccio/loaders@7.0.0-next-7.11
  - @verdaccio/local-storage@12.0.0-next-7.11
  - @verdaccio/proxy@7.0.0-next-7.11
  - @verdaccio/core@7.0.0-next-7.11
  - @verdaccio/tarball@12.0.0-next-7.11
  - @verdaccio/url@12.0.0-next-7.11
  - @verdaccio/utils@7.0.0-next-7.11
  - @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/config@7.0.0-next-7.10
- @verdaccio/tarball@12.0.0-next-7.10
- @verdaccio/url@12.0.0-next-7.10
- @verdaccio/hooks@7.0.0-next-7.10
- @verdaccio/loaders@7.0.0-next-7.10
- @verdaccio/local-storage@12.0.0-next-7.10
- @verdaccio/proxy@7.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10
- @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- c807f0c: fix: store readme when publishing locally
  - @verdaccio/local-storage@12.0.0-next-7.9
  - @verdaccio/core@7.0.0-next-7.9
  - @verdaccio/config@7.0.0-next-7.9
  - @verdaccio/tarball@12.0.0-next-7.9
  - @verdaccio/url@12.0.0-next-7.9
  - @verdaccio/hooks@7.0.0-next-7.9
  - @verdaccio/loaders@7.0.0-next-7.9
  - @verdaccio/proxy@7.0.0-next-7.9
  - @verdaccio/utils@7.0.0-next-7.9
  - @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/config@7.0.0-next-7.8
- @verdaccio/tarball@12.0.0-next-7.8
- @verdaccio/url@12.0.0-next-7.8
- @verdaccio/hooks@7.0.0-next-7.8
- @verdaccio/loaders@7.0.0-next-7.8
- @verdaccio/local-storage@12.0.0-next-7.8
- @verdaccio/proxy@7.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8
- @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/config@7.0.0-next-7.7
- @verdaccio/tarball@12.0.0-next-7.7
- @verdaccio/url@12.0.0-next-7.7
- @verdaccio/hooks@7.0.0-next-7.7
- @verdaccio/loaders@7.0.0-next-7.7
- @verdaccio/local-storage@12.0.0-next-7.7
- @verdaccio/proxy@7.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7
- @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- e14b064: - Fixes polynomial regular expression when determining the file name of tarball
  - Add tests for extracting tarball name
- Updated dependencies [e14b064]
- Updated dependencies [4d96324]
  - @verdaccio/tarball@12.0.0-next.6
  - @verdaccio/config@7.0.0-next.6
  - @verdaccio/hooks@7.0.0-next.6
  - @verdaccio/loaders@7.0.0-next.6
  - @verdaccio/local-storage@12.0.0-next.6
  - @verdaccio/proxy@7.0.0-next.6
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/url@12.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6
  - @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/url@12.0.0-next.5
  - @verdaccio/config@7.0.0-next.5
  - @verdaccio/local-storage@12.0.0-next.5
  - @verdaccio/tarball@12.0.0-next.5
  - @verdaccio/hooks@7.0.0-next.5
  - @verdaccio/loaders@7.0.0-next.5
  - @verdaccio/logger@7.0.0-next.5
  - @verdaccio/proxy@7.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/hooks@7.0.0-next.4
- @verdaccio/core@7.0.0-next.4
- @verdaccio/config@7.0.0-next.4
- @verdaccio/tarball@12.0.0-next.4
- @verdaccio/url@12.0.0-next.4
- @verdaccio/loaders@7.0.0-next.4
- @verdaccio/local-storage@12.0.0-next.4
- @verdaccio/proxy@7.0.0-next.4
- @verdaccio/utils@7.0.0-next.4
- @verdaccio/logger@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/config@7.0.0-next.3
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/tarball@12.0.0-next.3
  - @verdaccio/url@12.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3
  - @verdaccio/hooks@7.0.0-next.3
  - @verdaccio/loaders@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next.3
  - @verdaccio/local-storage@12.0.0-next.3
  - @verdaccio/proxy@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/config@7.0.0-next.2
- @verdaccio/tarball@12.0.0-next.2
- @verdaccio/url@12.0.0-next.2
- @verdaccio/hooks@7.0.0-next.2
- @verdaccio/loaders@7.0.0-next.2
- @verdaccio/local-storage@12.0.0-next.2
- @verdaccio/proxy@7.0.0-next.2
- @verdaccio/utils@7.0.0-next.2
- @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/config@7.0.0-next.1
- @verdaccio/tarball@12.0.0-next.1
- @verdaccio/url@12.0.0-next.1
- @verdaccio/hooks@7.0.0-next.1
- @verdaccio/loaders@7.0.0-next.1
- @verdaccio/local-storage@12.0.0-next.1
- @verdaccio/proxy@7.0.0-next.1
- @verdaccio/utils@7.0.0-next.1
- @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/config@7.0.0-next.0
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/tarball@12.0.0-next.0
  - @verdaccio/url@12.0.0-next.0
  - @verdaccio/hooks@7.0.0-next.0
  - @verdaccio/loaders@7.0.0-next.0
  - @verdaccio/logger@7.0.0-next.0
  - @verdaccio/local-storage@12.0.0-next.0
  - @verdaccio/proxy@7.0.0-next.0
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

- dc05edfe6: # async storage plugin bootstrap

  Gives a storage plugin the ability to perform asynchronous tasks on initialization

  ## Breaking change

  Plugin must have an init method in which asynchronous tasks can be executed

  ```js
  public async init(): Promise<void> {
     this.data = await this._fetchLocalPackages();
     this._sync();
  }
  ```

- a828271d6: refactor: download manifest endpoint and integrate fastify

  Much simpler API for fetching a package

  ```
   const manifest = await storage.getPackageNext({
        name,
        uplinksLook: true,
        req,
        version: queryVersion,
        requestOptions,
   });
  ```

  > not perfect, the `req` still is being passed to the proxy (this has to be refactored at proxy package) and then removed from here, in proxy we pass the request instance to the `request` library.

  ### Details

  - `async/await` sugar for getPackage()
  - Improve and reuse code between current implementation and new fastify endpoint (add scaffolding for request manifest)
  - Improve performance
  - Add new tests

  ### Breaking changes

  All storage plugins will stop to work since the storage uses `getPackageNext` method which is Promise based, I won't replace this now because will force me to update all plugins, I'll follow up in another PR. Currently will throw http 500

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

### Minor Changes

- 631abe1ac: feat: refactor logger
- b702ea363: abort search request support for proxy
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

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- aa763baec: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

- 16e38df8a: feat: trustProxy property
- ce013d2fc: refactor: npm star command support reimplemented
- 62c24b632: feat: add passwordValidationRegex property
- 0a6412ca9: feat: refactor proxy with got v12
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

- f86c31ed0: feat: migrate web sidebar endpoint to fastify

  reuse utils methods between packages

- b13a3fefd: refactor: improve versions and dist-tag filters
- 37274e4c8: feat: implement abbreviated manifest

  Enable abbreviated manifest data by adding the header:

  ```
  curl -H "Accept: application/vnd.npm.install-v1+json" https://registry.npmjs.org/verdaccio
  ```

  It returns a filtered manifest, additionally includes the [time](https://github.com/pnpm/rfcs/pull/2) field by request.

  Current support for packages managers:

  - npm: yes
  - pnpm: yes
  - yarn classic: yes
  - yarn modern (+2.x): [no](https://github.com/yarnpkg/berry/pull/3981#issuecomment-1076566096)

  https://github.com/npm/registry/blob/master/docs/responses/package-metadata.md#abbreviated-metadata-format

- 45c03819e: refactor: render html middleware

### Patch Changes

- 43f32687c: fix: abbreviated headers handle quality values
- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- 9718e0330: fix: build targets for 5x modules
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- 5ddfa5264: Fix the search by exact name of the package

  Full package name queries was not finding anithing. It was happening
  becouse of stemmer of [lunr.js](https://lunrjs.com/).

  To fix this, the stemmer of [lunr.js](https://lunrjs.com/) was removed from search pipeline.

- 0a6412ca9: refactor: got instead undici
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- b849128de: fix: handle upload scoped tarball
- Updated dependencies [292c0a37f]
- Updated dependencies [dc05edfe6]
- Updated dependencies [a1986e098]
- Updated dependencies [974cd8c19]
- Updated dependencies [a828271d6]
- Updated dependencies [ef88da3b4]
- Updated dependencies [43f32687c]
- Updated dependencies [679c19c1b]
- Updated dependencies [a3a209b5e]
- Updated dependencies [459b6fa72]
- Updated dependencies [9fc2e7961]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [e75c0a3b9]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [631abe1ac]
- Updated dependencies [9718e0330]
- Updated dependencies [b702ea363]
- Updated dependencies [1b217fd34]
- Updated dependencies [e367c3f1e]
- Updated dependencies [a1da11308]
- Updated dependencies [d167f92e1]
- Updated dependencies [d2c65da9c]
- Updated dependencies [00d1d2a17]
- Updated dependencies [1810ed0d8]
- Updated dependencies [a610ef26b]
- Updated dependencies [ddb6a2239]
- Updated dependencies [e54ec4b5d]
- Updated dependencies [65cb26cf3]
- Updated dependencies [31d661c7b]
- Updated dependencies [648575aa4]
- Updated dependencies [e381e4845]
- Updated dependencies [b61f762d6]
- Updated dependencies [d43894e8f]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [df0da3d69]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [b78f35257]
- Updated dependencies [ce013d2fc]
- Updated dependencies [f859d2b1a]
- Updated dependencies [2c594910d]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [0a6412ca9]
- Updated dependencies [d08fe29d9]
- Updated dependencies [5167bb528]
- Updated dependencies [f86c31ed0]
- Updated dependencies [65f88b826]
- Updated dependencies [b3e8438f6]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [37274e4c8]
- Updated dependencies [8f43bf17d]
- Updated dependencies [45c03819e]
- Updated dependencies [b849128de]
  - @verdaccio/config@6.0.0
  - @verdaccio/core@6.0.0
  - @verdaccio/tarball@11.0.0
  - @verdaccio/url@11.0.0
  - @verdaccio/hooks@6.0.0
  - @verdaccio/loaders@6.0.0
  - @verdaccio/logger@6.0.0
  - @verdaccio/local-storage@11.0.0
  - @verdaccio/proxy@6.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.56

### Patch Changes

- Updated dependencies [e381e4845]
  - @verdaccio/proxy@6.0.0-6-next.54
  - @verdaccio/hooks@6.0.0-6-next.46
  - @verdaccio/core@6.0.0-6-next.76
  - @verdaccio/config@6.0.0-6-next.76
  - @verdaccio/tarball@11.0.0-6-next.45
  - @verdaccio/url@11.0.0-6-next.42
  - @verdaccio/loaders@6.0.0-6-next.45
  - @verdaccio/local-storage@11.0.0-6-next.46
  - @verdaccio/utils@6.0.0-6-next.44
  - @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.55

### Minor Changes

- 0a6412ca9: feat: refactor proxy with got v12

### Patch Changes

- 0a6412ca9: refactor: got instead undici
- Updated dependencies [0a6412ca9]
- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/hooks@6.0.0-6-next.45
  - @verdaccio/proxy@6.0.0-6-next.53
  - @verdaccio/config@6.0.0-6-next.75
  - @verdaccio/tarball@11.0.0-6-next.44
  - @verdaccio/url@11.0.0-6-next.41
  - @verdaccio/loaders@6.0.0-6-next.44
  - @verdaccio/local-storage@11.0.0-6-next.45
  - @verdaccio/utils@6.0.0-6-next.43
  - @verdaccio/logger@6.0.0-6-next.43

## 6.0.0-6-next.54

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/config@6.0.0-6-next.74
- @verdaccio/tarball@11.0.0-6-next.43
- @verdaccio/url@11.0.0-6-next.40
- @verdaccio/hooks@6.0.0-6-next.44
- @verdaccio/loaders@6.0.0-6-next.43
- @verdaccio/local-storage@11.0.0-6-next.44
- @verdaccio/proxy@6.0.0-6-next.52
- @verdaccio/utils@6.0.0-6-next.42
- @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.53

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/config@6.0.0-6-next.73
  - @verdaccio/tarball@11.0.0-6-next.42
  - @verdaccio/url@11.0.0-6-next.39
  - @verdaccio/hooks@6.0.0-6-next.43
  - @verdaccio/loaders@6.0.0-6-next.42
  - @verdaccio/local-storage@11.0.0-6-next.43
  - @verdaccio/proxy@6.0.0-6-next.51
  - @verdaccio/utils@6.0.0-6-next.41
  - @verdaccio/logger@6.0.0-6-next.41

## 6.0.0-6-next.52

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/config@6.0.0-6-next.72
- @verdaccio/tarball@11.0.0-6-next.41
- @verdaccio/url@11.0.0-6-next.38
- @verdaccio/hooks@6.0.0-6-next.42
- @verdaccio/loaders@6.0.0-6-next.41
- @verdaccio/local-storage@11.0.0-6-next.42
- @verdaccio/proxy@6.0.0-6-next.50
- @verdaccio/utils@6.0.0-6-next.40
- @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.51

### Patch Changes

- Updated dependencies [679c19c1b]
  - @verdaccio/config@6.0.0-6-next.71
  - @verdaccio/hooks@6.0.0-6-next.41
  - @verdaccio/loaders@6.0.0-6-next.40
  - @verdaccio/local-storage@11.0.0-6-next.41
  - @verdaccio/proxy@6.0.0-6-next.49
  - @verdaccio/logger@6.0.0-6-next.39
  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/tarball@11.0.0-6-next.40
  - @verdaccio/url@11.0.0-6-next.37
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.50

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38
- @verdaccio/hooks@6.0.0-6-next.40
- @verdaccio/loaders@6.0.0-6-next.39
- @verdaccio/local-storage@11.0.0-6-next.40
- @verdaccio/proxy@6.0.0-6-next.48
- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/config@6.0.0-6-next.70
- @verdaccio/tarball@11.0.0-6-next.39
- @verdaccio/url@11.0.0-6-next.36
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.49

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/hooks@6.0.0-6-next.39
  - @verdaccio/config@6.0.0-6-next.69
  - @verdaccio/tarball@11.0.0-6-next.38
  - @verdaccio/url@11.0.0-6-next.35
  - @verdaccio/loaders@6.0.0-6-next.38
  - @verdaccio/local-storage@11.0.0-6-next.39
  - @verdaccio/proxy@6.0.0-6-next.47
  - @verdaccio/utils@6.0.0-6-next.37
  - @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.48

### Patch Changes

- @verdaccio/hooks@6.0.0-6-next.38
- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/config@6.0.0-6-next.68
- @verdaccio/tarball@11.0.0-6-next.37
- @verdaccio/url@11.0.0-6-next.34
- @verdaccio/loaders@6.0.0-6-next.37
- @verdaccio/local-storage@11.0.0-6-next.38
- @verdaccio/proxy@6.0.0-6-next.46
- @verdaccio/utils@6.0.0-6-next.36
- @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.47

### Minor Changes

- 16e38df8: feat: trustProxy property

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/config@6.0.0-6-next.67
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/hooks@6.0.0-6-next.37
  - @verdaccio/loaders@6.0.0-6-next.36
  - @verdaccio/local-storage@11.0.0-6-next.37
  - @verdaccio/proxy@6.0.0-6-next.45
  - @verdaccio/tarball@11.0.0-6-next.36
  - @verdaccio/url@11.0.0-6-next.33
  - @verdaccio/utils@6.0.0-6-next.35
  - @verdaccio/logger@6.0.0-6-next.35

## 6.0.0-6-next.46

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/tarball@11.0.0-6-next.35
- @verdaccio/url@11.0.0-6-next.32
- @verdaccio/hooks@6.0.0-6-next.36
- @verdaccio/loaders@6.0.0-6-next.35
- @verdaccio/logger@6.0.0-6-next.34
- @verdaccio/local-storage@11.0.0-6-next.36
- @verdaccio/proxy@6.0.0-6-next.44
- @verdaccio/config@6.0.0-6-next.66
- @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.45

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/config@6.0.0-6-next.65
  - @verdaccio/tarball@11.0.0-6-next.34
  - @verdaccio/url@11.0.0-6-next.31
  - @verdaccio/hooks@6.0.0-6-next.35
  - @verdaccio/loaders@6.0.0-6-next.34
  - @verdaccio/local-storage@11.0.0-6-next.35
  - @verdaccio/proxy@6.0.0-6-next.43
  - @verdaccio/utils@6.0.0-6-next.33
  - @verdaccio/logger@6.0.0-6-next.33

## 6.0.0-6-next.44

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/config@6.0.0-6-next.64
  - @verdaccio/tarball@11.0.0-6-next.33
  - @verdaccio/url@11.0.0-6-next.30
  - @verdaccio/hooks@6.0.0-6-next.34
  - @verdaccio/loaders@6.0.0-6-next.33
  - @verdaccio/local-storage@11.0.0-6-next.34
  - @verdaccio/proxy@6.0.0-6-next.42
  - @verdaccio/utils@6.0.0-6-next.32
  - @verdaccio/logger@6.0.0-6-next.32

## 6.0.0-6-next.43

### Patch Changes

- Updated dependencies [ddb6a223]
- Updated dependencies [dc571aab]
  - @verdaccio/config@6.0.0-6-next.63
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/hooks@6.0.0-6-next.33
  - @verdaccio/loaders@6.0.0-6-next.32
  - @verdaccio/local-storage@11.0.0-6-next.33
  - @verdaccio/proxy@6.0.0-6-next.41
  - @verdaccio/tarball@11.0.0-6-next.32
  - @verdaccio/url@11.0.0-6-next.29
  - @verdaccio/utils@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.42

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/tarball@11.0.0-6-next.31
  - @verdaccio/url@11.0.0-6-next.28
  - @verdaccio/hooks@6.0.0-6-next.32
  - @verdaccio/loaders@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.30
  - @verdaccio/local-storage@11.0.0-6-next.32
  - @verdaccio/proxy@6.0.0-6-next.40
  - @verdaccio/config@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.41

### Patch Changes

- Updated dependencies [d167f92e]
  - @verdaccio/config@6.0.0-6-next.61
  - @verdaccio/hooks@6.0.0-6-next.31
  - @verdaccio/loaders@6.0.0-6-next.30
  - @verdaccio/local-storage@11.0.0-6-next.31
  - @verdaccio/proxy@6.0.0-6-next.39
  - @verdaccio/core@6.0.0-6-next.61
  - @verdaccio/tarball@11.0.0-6-next.30
  - @verdaccio/url@11.0.0-6-next.27
  - @verdaccio/utils@6.0.0-6-next.29
  - @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.40

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- Updated dependencies [45c03819]
  - @verdaccio/config@6.0.0-6-next.60
  - @verdaccio/hooks@6.0.0-6-next.30
  - @verdaccio/proxy@6.0.0-6-next.38
  - @verdaccio/loaders@6.0.0-6-next.29
  - @verdaccio/local-storage@11.0.0-6-next.30
  - @verdaccio/core@6.0.0-6-next.60
  - @verdaccio/tarball@11.0.0-6-next.29
  - @verdaccio/url@11.0.0-6-next.26
  - @verdaccio/logger@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.39

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27
  - @verdaccio/hooks@6.0.0-6-next.29
  - @verdaccio/loaders@6.0.0-6-next.28
  - @verdaccio/local-storage@11.0.0-6-next.29
  - @verdaccio/proxy@6.0.0-6-next.37
  - @verdaccio/core@6.0.0-6-next.59
  - @verdaccio/config@6.0.0-6-next.59
  - @verdaccio/tarball@11.0.0-6-next.28
  - @verdaccio/url@11.0.0-6-next.25
  - @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.38

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/config@6.0.0-6-next.58
- @verdaccio/tarball@11.0.0-6-next.27
- @verdaccio/url@11.0.0-6-next.24
- @verdaccio/hooks@6.0.0-6-next.28
- @verdaccio/loaders@6.0.0-6-next.27
- @verdaccio/local-storage@11.0.0-6-next.28
- @verdaccio/proxy@6.0.0-6-next.36
- @verdaccio/utils@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.37

### Patch Changes

- @verdaccio/local-storage@11.0.0-6-next.27
- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/config@6.0.0-6-next.57
- @verdaccio/tarball@11.0.0-6-next.26
- @verdaccio/url@11.0.0-6-next.23
- @verdaccio/hooks@6.0.0-6-next.27
- @verdaccio/loaders@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.25
- @verdaccio/proxy@6.0.0-6-next.35
- @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.36

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/config@6.0.0-6-next.56
  - @verdaccio/tarball@11.0.0-6-next.25
  - @verdaccio/local-storage@11.0.0-6-next.26
  - @verdaccio/proxy@6.0.0-6-next.34
  - @verdaccio/hooks@6.0.0-6-next.26
  - @verdaccio/loaders@6.0.0-6-next.25
  - @verdaccio/core@6.0.0-6-next.56
  - @verdaccio/url@11.0.0-6-next.22
  - @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.35

### Patch Changes

- 9718e033: fix: build targets for 5x modules
- Updated dependencies [9718e033]
  - @verdaccio/config@6.0.0-6-next.55
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/tarball@11.0.0-6-next.24
  - @verdaccio/url@11.0.0-6-next.21
  - @verdaccio/utils@6.0.0-6-next.23
  - @verdaccio/hooks@6.0.0-6-next.25
  - @verdaccio/loaders@6.0.0-6-next.24
  - @verdaccio/local-storage@11.0.0-6-next.25
  - @verdaccio/proxy@6.0.0-6-next.33
  - @verdaccio/logger@6.0.0-6-next.23

## 6.0.0-6-next.34

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/config@6.0.0-6-next.54
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/tarball@11.0.0-6-next.23
  - @verdaccio/url@11.0.0-6-next.20
  - @verdaccio/hooks@6.0.0-6-next.24
  - @verdaccio/loaders@6.0.0-6-next.23
  - @verdaccio/logger@6.0.0-6-next.22
  - @verdaccio/local-storage@11.0.0-6-next.24
  - @verdaccio/utils@6.0.0-6-next.22
  - @verdaccio/proxy@6.0.0-6-next.32

## 6.0.0-6-next.33

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/tarball@11.0.0-6-next.22
- @verdaccio/url@11.0.0-6-next.19
- @verdaccio/hooks@6.0.0-6-next.23
- @verdaccio/loaders@6.0.0-6-next.22
- @verdaccio/logger@6.0.0-6-next.21
- @verdaccio/local-storage@11.0.0-6-next.23
- @verdaccio/proxy@6.0.0-6-next.31
- @verdaccio/config@6.0.0-6-next.53
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.32

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/config@6.0.0-6-next.52
- @verdaccio/tarball@11.0.0-6-next.21
- @verdaccio/url@11.0.0-6-next.18
- @verdaccio/hooks@6.0.0-6-next.22
- @verdaccio/loaders@6.0.0-6-next.21
- @verdaccio/logger@6.0.0-6-next.20
- @verdaccio/local-storage@11.0.0-6-next.22
- @verdaccio/proxy@6.0.0-6-next.30
- @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.31

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/config@6.0.0-6-next.51
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/url@11.0.0-6-next.17
  - @verdaccio/local-storage@11.0.0-6-next.21
  - @verdaccio/hooks@6.0.0-6-next.21
  - @verdaccio/loaders@6.0.0-6-next.20
  - @verdaccio/proxy@6.0.0-6-next.29
  - @verdaccio/tarball@11.0.0-6-next.20
  - @verdaccio/logger@6.0.0-6-next.19
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.30

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/config@6.0.0-6-next.50
- @verdaccio/tarball@11.0.0-6-next.19
- @verdaccio/url@11.0.0-6-next.16
- @verdaccio/hooks@6.0.0-6-next.20
- @verdaccio/loaders@6.0.0-6-next.19
- @verdaccio/logger@6.0.0-6-next.18
- @verdaccio/local-storage@11.0.0-6-next.20
- @verdaccio/proxy@6.0.0-6-next.28
- @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.29

### Minor Changes

- ce013d2f: refactor: npm star command support reimplemented

### Patch Changes

- Updated dependencies [ce013d2f]
  - @verdaccio/url@11.0.0-6-next.15
  - @verdaccio/tarball@11.0.0-6-next.18
  - @verdaccio/local-storage@11.0.0-6-next.19
  - @verdaccio/core@6.0.0-6-next.49
  - @verdaccio/config@6.0.0-6-next.49
  - @verdaccio/hooks@6.0.0-6-next.19
  - @verdaccio/loaders@6.0.0-6-next.18
  - @verdaccio/logger@6.0.0-6-next.17
  - @verdaccio/proxy@6.0.0-6-next.27
  - @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.28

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

- 43f32687: fix: abbreviated headers handle quality values
- Updated dependencies [43f32687]
- Updated dependencies [9fc2e796]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/config@6.0.0-6-next.48
  - @verdaccio/loaders@6.0.0-6-next.17
  - @verdaccio/local-storage@11.0.0-6-next.18
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/tarball@11.0.0-6-next.17
  - @verdaccio/url@11.0.0-6-next.14
  - @verdaccio/hooks@6.0.0-6-next.18
  - @verdaccio/logger@6.0.0-6-next.16
  - @verdaccio/proxy@6.0.0-6-next.26

## 6.0.0-6-next.27

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/config@6.0.0-6-next.47
- @verdaccio/tarball@11.0.0-6-next.16
- @verdaccio/url@11.0.0-6-next.13
- @verdaccio/hooks@6.0.0-6-next.17
- @verdaccio/loaders@6.0.0-6-next.16
- @verdaccio/logger@6.0.0-6-next.15
- @verdaccio/local-storage@11.0.0-6-next.17
- @verdaccio/proxy@6.0.0-6-next.25
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.26

### Patch Changes

- b849128d: fix: handle upload scoped tarball
- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/config@6.0.0-6-next.17
  - @verdaccio/tarball@11.0.0-6-next.15
  - @verdaccio/url@11.0.0-6-next.12
  - @verdaccio/hooks@6.0.0-6-next.16
  - @verdaccio/loaders@6.0.0-6-next.15
  - @verdaccio/logger@6.0.0-6-next.14
  - @verdaccio/local-storage@11.0.0-6-next.16
  - @verdaccio/proxy@6.0.0-6-next.24
  - @verdaccio/utils@6.0.0-6-next.14

## 6.0.0-6-next.25

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/tarball@11.0.0-6-next.14
  - @verdaccio/url@11.0.0-6-next.11
  - @verdaccio/hooks@6.0.0-6-next.15
  - @verdaccio/loaders@6.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.13
  - @verdaccio/local-storage@11.0.0-6-next.15
  - @verdaccio/proxy@6.0.0-6-next.23
  - @verdaccio/config@6.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.13

## 6.0.0-6-next.24

### Minor Changes

- 37274e4c: feat: implement abbreviated manifest

  Enable abbreviated manifest data by adding the header:

  ```
  curl -H "Accept: application/vnd.npm.install-v1+json" https://registry.npmjs.org/verdaccio
  ```

  It returns a filtered manifest, additionally includes the [time](https://github.com/pnpm/rfcs/pull/2) field by request.

  Current support for packages managers:

  - npm: yes
  - pnpm: yes
  - yarn classic: yes
  - yarn modern (+2.x): [no](https://github.com/yarnpkg/berry/pull/3981#issuecomment-1076566096)

  https://github.com/npm/registry/blob/master/docs/responses/package-metadata.md#abbreviated-metadata-format

### Patch Changes

- Updated dependencies [37274e4c]
  - @verdaccio/local-storage@11.0.0-6-next.14
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/tarball@11.0.0-6-next.13
  - @verdaccio/url@11.0.0-6-next.10
  - @verdaccio/hooks@6.0.0-6-next.14
  - @verdaccio/loaders@6.0.0-6-next.13
  - @verdaccio/logger@6.0.0-6-next.12
  - @verdaccio/proxy@6.0.0-6-next.22

## 6.0.0-6-next.23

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
  - @verdaccio/config@6.0.0-6-next.15
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/tarball@11.0.0-6-next.13
  - @verdaccio/url@11.0.0-6-next.10
  - @verdaccio/hooks@6.0.0-6-next.14
  - @verdaccio/loaders@6.0.0-6-next.13
  - @verdaccio/logger@6.0.0-6-next.12
  - @verdaccio/local-storage@11.0.0-6-next.13
  - @verdaccio/proxy@6.0.0-6-next.21
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.22

### Patch Changes

- Updated dependencies [d43894e8]
- Updated dependencies [d08fe29d]
  - @verdaccio/config@6.0.0-6-next.14
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/local-storage@11.0.0-6-next.12
  - @verdaccio/proxy@6.0.0-6-next.20
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/streams@11.0.0-6-next.5
  - @verdaccio/tarball@11.0.0-6-next.12
  - @verdaccio/logger@6.0.0-6-next.11

## 6.0.0-6-next.21

### Minor Changes

- 5167bb52: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/config@6.0.0-6-next.13
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11
  - @verdaccio/local-storage@11.0.0-6-next.12
  - @verdaccio/proxy@6.0.0-6-next.19
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/tarball@11.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.11
  - @verdaccio/streams@11.0.0-6-next.5

## 6.0.0-6-next.20

### Patch Changes

- Updated dependencies [31d661c7]
  - @verdaccio/loaders@6.0.0-6-next.11

## 6.0.0-6-next.19

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.10
  - @verdaccio/proxy@6.0.0-6-next.18

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9
  - @verdaccio/loaders@6.0.0-6-next.9
  - @verdaccio/proxy@6.0.0-6-next.17

## 6.0.0-6-next.17

### Major Changes

- a828271d: refactor: download manifest endpoint and integrate fastify

  Much simpler API for fetching a package

  ```
   const manifest = await storage.getPackageNext({
        name,
        uplinksLook: true,
        req,
        version: queryVersion,
        requestOptions,
   });
  ```

  > not perfect, the `req` still is being passed to the proxy (this has to be refactored at proxy package) and then removed from here, in proxy we pass the request instance to the `request` library.

  ### Details

  - `async/await` sugar for getPackage()
  - Improve and reuse code between current implementation and new fastify endpoint (add scaffolding for request manifest)
  - Improve performance
  - Add new tests

  ### Breaking changes

  All storage plugins will stop to work since the storage uses `getPackageNext` method which is Promise based, I won't replace this now because will force me to update all plugins, I'll follow up in another PR. Currently will throw http 500

### Minor Changes

- b13a3fef: refactor: improve versions and dist-tag filters

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
- Updated dependencies [b13a3fef]
  - @verdaccio/tarball@11.0.0-6-next.11
  - @verdaccio/local-storage@11.0.0-6-next.11
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.8
  - @verdaccio/proxy@6.0.0-6-next.16
  - @verdaccio/config@6.0.0-6-next.12
  - @verdaccio/loaders@6.0.0-6-next.8
  - @verdaccio/streams@11.0.0-6-next.5

## 6.0.0-6-next.16

### Minor Changes

- f86c31ed: feat: migrate web sidebar endpoint to fastify

  reuse utils methods between packages

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9
  - @verdaccio/config@6.0.0-6-next.11
  - @verdaccio/local-storage@11.0.0-6-next.10
  - @verdaccio/proxy@6.0.0-6-next.15
  - @verdaccio/loaders@6.0.0-6-next.7

## 6.0.0-6-next.15

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/logger@6.0.0-6-next.7
  - @verdaccio/config@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.7
  - @verdaccio/local-storage@11.0.0-6-next.10
  - @verdaccio/proxy@6.0.0-6-next.14
  - @verdaccio/utils@6.0.0-6-next.8

## 6.0.0-6-next.14

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- b702ea36: abort search request support for proxy
- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [b702ea36]
- Updated dependencies [154b2ecd]
  - @verdaccio/config@6.0.0-6-next.9
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/streams@11.0.0-6-next.5
  - @verdaccio/loaders@6.0.0-6-next.6
  - @verdaccio/logger@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.7
  - @verdaccio/proxy@6.0.0-6-next.13
  - @verdaccio/local-storage@11.0.0-6-next.9

## 6.0.0-6-next.13

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5
  - @verdaccio/loaders@6.0.0-6-next.5
  - @verdaccio/proxy@6.0.0-6-next.12

## 6.0.0-6-next.12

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
  - @verdaccio/config@6.0.0-6-next.8
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/core@6.0.0-6-next.1
  - @verdaccio/local-storage@11.0.0-6-next.8
  - @verdaccio/streams@11.0.0-6-next.4
  - @verdaccio/proxy@6.0.0-6-next.11
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [df0da3d6]
  - @verdaccio/local-storage@11.0.0-6-next.7
  - @verdaccio/proxy@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5
  - @verdaccio/config@6.0.0-6-next.7
  - @verdaccio/proxy@6.0.0-6-next.9
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.9

### Patch Changes

- 5ddfa526: Fix the search by exact name of the package

  Full package name queries was not finding anithing. It was happening
  becouse of stemmer of [lunr.js](https://lunrjs.com/).

  To fix this, the stemmer of [lunr.js](https://lunrjs.com/) was removed from search pipeline.

## 6.0.0-6-next.8

### Patch Changes

- Updated dependencies [1b217fd3]
  - @verdaccio/config@6.0.0-6-next.6
  - @verdaccio/local-storage@11.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/proxy@6.0.0-6-next.8

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [1810ed0d]
- Updated dependencies [648575aa]
  - @verdaccio/config@6.0.0-6-next.5
  - @verdaccio/utils@6.0.0-6-next.4
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/proxy@6.0.0-6-next.7

## 6.0.0-6-next.6

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/config@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/proxy@6.0.0-6-next.6
  - @verdaccio/local-storage@11.0.0-6-next.5
  - @verdaccio/streams@11.0.0-alpha.3

## 6.0.0-6-next.5

### Major Changes

- cb2281a5: # async storage plugin bootstrap

  Gives a storage plugin the ability to perform asynchronous tasks on initialization

  ## Breaking change

  Plugin must have an init method in which asynchronous tasks can be executed

  ```js
  public async init(): Promise<void> {
     this.data = await this._fetchLocalPackages();
     this._sync();
  }
  ```

### Patch Changes

- Updated dependencies [cb2281a5]
  - @verdaccio/local-storage@11.0.0-6-next.5
  - @verdaccio/proxy@6.0.0-6-next.5

## 5.0.0-alpha.4

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/local-storage@10.0.0-alpha.4
  - @verdaccio/config@5.0.0-alpha.3
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/streams@10.0.0-alpha.3
  - @verdaccio/loaders@5.0.0-alpha.3
  - @verdaccio/logger@5.0.0-alpha.3
  - @verdaccio/proxy@5.0.0-alpha.4
  - @verdaccio/utils@5.0.0-alpha.3

## 5.0.0-alpha.3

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
  - @verdaccio/config@5.0.0-alpha.2
  - @verdaccio/commons-api@10.0.0-alpha.2
  - @verdaccio/local-storage@10.0.0-alpha.3
  - @verdaccio/streams@10.0.0-alpha.2
  - @verdaccio/loaders@5.0.0-alpha.2
  - @verdaccio/logger@5.0.0-alpha.2
  - @verdaccio/proxy@5.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.2

## 5.0.0-alpha.2

### Patch Changes

- Updated dependencies [2a327c4b]
  - @verdaccio/local-storage@10.0.0-alpha.2
  - @verdaccio/proxy@5.0.0-alpha.2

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
- Updated dependencies [ae52ba35]
- Updated dependencies [26b494cb]
- Updated dependencies [b57b4338]
- Updated dependencies [add778d5]
- Updated dependencies [31af0164]
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/local-storage@10.0.0-alpha.1
  - @verdaccio/streams@10.0.0-alpha.1
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/proxy@5.0.0-alpha.1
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
- Updated dependencies [ae52ba352]
- Updated dependencies [26b494cbd]
- Updated dependencies [b57b43388]
- Updated dependencies [add778d55]
- Updated dependencies [31af01641]
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/local-storage@10.0.0-alpha.0
  - @verdaccio/streams@10.0.0-alpha.0
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/proxy@5.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1
