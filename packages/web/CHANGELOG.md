# @verdaccio/web

## 9.0.0-next-9.54

### Minor Changes

- c60334b: Set `flags.cachedPackages: true` to show packages cached from uplinks alongside private packages on the registry home page. This experimental option is off by default. It requires a storage plugin that implements `search`.
  
  Each row shows a **Private** or **Cached** badge. Scrolling loads 50 cached packages at a time. Search and scope filters apply to the pages already loaded. When a filter is active or a page returns no visible packages, select **Load more packages** to extend the list. If a request fails, you can retry it without losing the rows already displayed.
  
  Signing in again resets the cached pages, even if the username stays the same.
  
  The new `GET /-/verdaccio/data/packages/cached` endpoint accepts a `limit` of up to 100 and returns `packages` and `next`. Pass the returned cursor as `after` until `next` is `null`. Access is checked again on each request for up to 200 names, so even an empty page can have a next cursor. Manifest filters apply to cached packages. The existing private package endpoint adds an `origin` field only while the option is enabled.
  
  When the web API starts, Verdaccio scans the storage plugin for package names in the background. An early request waits for the same scan. Verdaccio reads cached manifests on demand as you browse and keeps up to 50,000 summaries in memory per process. Writes update the local index and summaries. For shared storage, the index refreshes on demand after five minutes and summaries after one hour.
  
  The memory storage plugin now keeps published packages separate from cached manifests. Looking up a missing package no longer adds it to the private list.

### Patch Changes

- ce2504d: Fix the registry process terminating when a login request contains malformed credentials.
  
  Web and browser-assisted CLI logins now reject credentials with invalid types with HTTP 400. The htpasswd plugin also rejects invalid credential types and reports unexpected authentication failures through its callback. Valid logins and authentication failures for incorrect passwords retain their existing behavior.
  
  This corrects a problem affecting Verdaccio 7.1.0 and the corresponding master packages. No configuration changes are required. Verdaccio 7 installations receive the correction when their bundled packages are updated to a release containing this fix.
- b211277: Stop web searches as soon as the browser that requested them disconnects.
  
  Closing the tab or leaving the page already cancelled the requests to the uplinks, but the registry kept waiting for the local storage and for the package access checks, and could start those checks for a client that was no longer there. The search now ends at the moment of the disconnection, and it does not start at all when the client left before it began. Results, access rules, and error responses for connected clients are unchanged.
  
  A storage or authentication plugin that is already running an operation still finishes it, but its result is discarded. This affects Verdaccio 7 and requires no configuration changes.
- Updated dependencies [77c62a4]
- Updated dependencies [c60334b]
  - @verdaccio/core@9.0.0-next-9.54
  - @verdaccio/store@9.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54
  - @verdaccio/ui-theme@9.0.0-next-9.54
  - @verdaccio/auth@9.0.0-next-9.54
  - @verdaccio/tarball@14.0.0-next-9.54
  - @verdaccio/loaders@9.0.0-next-9.54
  - @verdaccio/logger@9.0.0-next-9.54
  - @verdaccio/middleware@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- Updated dependencies [c6c3c51]
  - @verdaccio/store@9.0.0-next-9.53
  - @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/core@9.0.0-next-9.53
  - @verdaccio/ui-theme@9.0.0-next-9.53
  - @verdaccio/auth@9.0.0-next-9.53
  - @verdaccio/loaders@9.0.0-next-9.53
  - @verdaccio/middleware@9.0.0-next-9.53
  - @verdaccio/tarball@14.0.0-next-9.53
  - @verdaccio/logger@9.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- 2024fcb: Apply the settings of the tokens created with `npm token create` to the web endpoints too, the same way the registry API does. Web sessions and `npm login` tokens are not affected, and no configuration change is required.
- 8830eed: Improve the error handling of the login and signup endpoints.
  
  With the experimental `webLogin` flag enabled, a browser login is now accepted only for a login session that is still pending, otherwise the response is `400`. Unexpected failures while logging in or creating a user are now logged and answered with `500`. No configuration change is required.
- Updated dependencies [d772453]
- Updated dependencies [bb275d7]
- Updated dependencies [001f24d]
- Updated dependencies [96deea6]
- Updated dependencies [2024fcb]
  - @verdaccio/auth@9.0.0-next-9.52
  - @verdaccio/tarball@14.0.0-next-9.52
  - @verdaccio/store@9.0.0-next-9.52
  - @verdaccio/ui-theme@9.0.0-next-9.52
  - @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/core@9.0.0-next-9.52
  - @verdaccio/loaders@9.0.0-next-9.52
  - @verdaccio/middleware@9.0.0-next-9.52
  - @verdaccio/logger@9.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- Updated dependencies [3ea6605]
- Updated dependencies [8a1eab8]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/middleware@9.0.0-next-9.51
  - @verdaccio/ui-theme@9.0.0-next-9.51
  - @verdaccio/auth@9.0.0-next-9.51
  - @verdaccio/loaders@9.0.0-next-9.51
  - @verdaccio/store@9.0.0-next-9.51
  - @verdaccio/core@9.0.0-next-9.51
  - @verdaccio/tarball@14.0.0-next-9.51
  - @verdaccio/logger@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [9a288b4]
- Updated dependencies [00040af]
- Updated dependencies [9ada3b9]
- Updated dependencies [a77eff2]
- Updated dependencies [fadb9ae]
  - @verdaccio/ui-theme@9.0.0-next-9.50
  - @verdaccio/logger@9.0.0-next-9.50
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/auth@9.0.0-next-9.50
  - @verdaccio/core@9.0.0-next-9.50
  - @verdaccio/loaders@9.0.0-next-9.50
  - @verdaccio/middleware@9.0.0-next-9.50
  - @verdaccio/store@9.0.0-next-9.50
  - @verdaccio/tarball@14.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- Updated dependencies [3a69c94]
  - @verdaccio/store@9.0.0-next-9.49
  - @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/core@9.0.0-next-9.49
  - @verdaccio/ui-theme@9.0.0-next-9.49
  - @verdaccio/auth@9.0.0-next-9.49
  - @verdaccio/loaders@9.0.0-next-9.49
  - @verdaccio/middleware@9.0.0-next-9.49
  - @verdaccio/tarball@14.0.0-next-9.49
  - @verdaccio/logger@9.0.0-next-9.49

## 9.0.0-next-9.48

### Patch Changes

- Updated dependencies [ad7c804]
  - @verdaccio/store@9.0.0-next-9.48
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/ui-theme@9.0.0-next-9.48
  - @verdaccio/auth@9.0.0-next-9.48
  - @verdaccio/loaders@9.0.0-next-9.48
  - @verdaccio/middleware@9.0.0-next-9.48
  - @verdaccio/core@9.0.0-next-9.48
  - @verdaccio/tarball@14.0.0-next-9.48
  - @verdaccio/logger@9.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- Updated dependencies [f062e3d]
- Updated dependencies [58d039c]
- Updated dependencies [b949b45]
- Updated dependencies [f45b135]
- Updated dependencies [f1673b5]
  - @verdaccio/store@9.0.0-next-9.47
  - @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/core@9.0.0-next-9.47
  - @verdaccio/ui-theme@9.0.0-next-9.47
  - @verdaccio/auth@9.0.0-next-9.47
  - @verdaccio/loaders@9.0.0-next-9.47
  - @verdaccio/middleware@9.0.0-next-9.47
  - @verdaccio/tarball@14.0.0-next-9.47
  - @verdaccio/logger@9.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- Updated dependencies [75616f2]
- Updated dependencies [82b27da]
- Updated dependencies [cb21f25]
  - @verdaccio/middleware@9.0.0-next-9.46
  - @verdaccio/ui-theme@9.0.0-next-9.46
  - @verdaccio/store@9.0.0-next-9.46
  - @verdaccio/auth@9.0.0-next-9.46
  - @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/core@9.0.0-next-9.46
  - @verdaccio/loaders@9.0.0-next-9.46
  - @verdaccio/tarball@14.0.0-next-9.46
  - @verdaccio/logger@9.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- Updated dependencies [8b3b1ad]
- Updated dependencies [3239848]
- Updated dependencies [0ab5fc9]
  - @verdaccio/store@9.0.0-next-9.45
  - @verdaccio/ui-theme@9.0.0-next-9.45
  - @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/core@9.0.0-next-9.45
  - @verdaccio/auth@9.0.0-next-9.45
  - @verdaccio/loaders@9.0.0-next-9.45
  - @verdaccio/middleware@9.0.0-next-9.45
  - @verdaccio/tarball@14.0.0-next-9.45
  - @verdaccio/logger@9.0.0-next-9.45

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
  - @verdaccio/store@9.0.0-next-9.44
  - @verdaccio/auth@9.0.0-next-9.44
  - @verdaccio/core@9.0.0-next-9.44
  - @verdaccio/logger@9.0.0-next-9.44
  - @verdaccio/middleware@9.0.0-next-9.44
  - @verdaccio/loaders@9.0.0-next-9.44
  - @verdaccio/ui-theme@9.0.0-next-9.44

## 9.0.0-next-9.43

### Minor Changes

- 8c56d8e: Show the provenance and registry signature of a version in the web UI.
  
  The package sidebar gets a "Provenance" section, under "Distribution", when the selected version carries a sigstore attestation or a registry signature, the fields registry.npmjs.org attaches to every version it signs. Its chip reads "Provenance: SLSA v1" for a version with provenance and "Registry signature" for one that only has a signature. Clicking it opens a dialog with the statement type, the signing key ids and a link to the attestation bundle. Nothing is verified in the browser: the dialog states what the registry metadata contains, and verification remains the job of `npm audit signatures`.
  
  The dialog also shows what the provenance statement says about the build, read from the attestation bundle by a new web endpoint, `GET /-/verdaccio/data/package/provenance/<name>?v=<version>`: the builder (GitHub Actions, self-hosted or not, or GitLab CI/CD, the two environments npm and Yarn generate provenance in), the source repository, ref and commit, the workflow file or job, the build run and the Sigstore transparency log entry, each linked to its origin. The endpoint relays the bundle from the uplink the version was synced from, applies the package access rules and answers 404 for versions without attestations. The build details therefore need an uplink that serves the npm attestation endpoint, `/-/npm/v1/attestations/<name>@<version>`, as registry.npmjs.org does; a Verdaccio upstream will only do so once it gains the registry signature routes, which are a separate change, and against such upstreams the dialog shows the summary and the bundle link alone. The request is made only when the dialog opens and only when the server announces the endpoint through the new `capabilities.provenance` UI option, so the theme keeps working against older servers without a single failing request: the chip, the dialog summary and the bundle link come from the sidebar data alone, and the build details simply stay out.

### Patch Changes

- Updated dependencies [aeaf4d8]
- Updated dependencies [8c56d8e]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/core@9.0.0-next-9.43
  - @verdaccio/middleware@9.0.0-next-9.43
  - @verdaccio/store@9.0.0-next-9.43
  - @verdaccio/ui-theme@9.0.0-next-9.43
  - @verdaccio/auth@9.0.0-next-9.43
  - @verdaccio/loaders@9.0.0-next-9.43
  - @verdaccio/tarball@14.0.0-next-9.43
  - @verdaccio/logger@9.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42
  - @verdaccio/auth@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42
  - @verdaccio/tarball@14.0.0-next-9.42
  - @verdaccio/loaders@9.0.0-next-9.42
  - @verdaccio/logger@9.0.0-next-9.42
  - @verdaccio/middleware@9.0.0-next-9.42
  - @verdaccio/store@9.0.0-next-9.42
  - @verdaccio/ui-theme@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/core@9.0.0-next-9.41
  - @verdaccio/ui-theme@9.0.0-next-9.41
  - @verdaccio/auth@9.0.0-next-9.41
  - @verdaccio/loaders@9.0.0-next-9.41
  - @verdaccio/middleware@9.0.0-next-9.41
  - @verdaccio/store@9.0.0-next-9.41
  - @verdaccio/tarball@14.0.0-next-9.41
  - @verdaccio/logger@9.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- Updated dependencies [e2cb9d7]
- Updated dependencies [9d16db0]
- Updated dependencies [6532105]
- Updated dependencies [601dd79]
- Updated dependencies [3b79553]
- Updated dependencies [e95d45a]
  - @verdaccio/ui-theme@9.0.0-next-9.40
  - @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/core@9.0.0-next-9.40
  - @verdaccio/auth@9.0.0-next-9.40
  - @verdaccio/loaders@9.0.0-next-9.40
  - @verdaccio/middleware@9.0.0-next-9.40
  - @verdaccio/store@9.0.0-next-9.40
  - @verdaccio/tarball@14.0.0-next-9.40
  - @verdaccio/logger@9.0.0-next-9.40

## 9.0.0-next-9.39

### Minor Changes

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

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/ui-theme@9.0.0-next-9.39
  - @verdaccio/middleware@9.0.0-next-9.39
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/auth@9.0.0-next-9.39
  - @verdaccio/core@9.0.0-next-9.39
  - @verdaccio/tarball@14.0.0-next-9.39
  - @verdaccio/logger@9.0.0-next-9.39
  - @verdaccio/store@9.0.0-next-9.39
  - @verdaccio/loaders@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- Updated dependencies [d8ff951]
- Updated dependencies [52d92de]
  - @verdaccio/ui-theme@9.0.0-next-9.38
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/auth@9.0.0-next-9.38
  - @verdaccio/loaders@9.0.0-next-9.38
  - @verdaccio/middleware@9.0.0-next-9.38
  - @verdaccio/store@9.0.0-next-9.38
  - @verdaccio/core@9.0.0-next-9.38
  - @verdaccio/tarball@14.0.0-next-9.38
  - @verdaccio/logger@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- 4a483d0: Move the Change Password option from the login form to the signed-in user's account menu.
  
  When `flags.changePassword` is enabled, users can now open the password change form from their account menu. Previously, the link appeared in the login form even though changing a password requires an authenticated session. The option remains hidden when the feature is disabled.
  
  Opening the password change URL without a session now displays a sign-in dialog explaining that authentication is required. Successful sign-in returns users to the form at the same URL. If the server rejects an expired session, the form is cleared and sign-in is requested again.
  
  The password change form no longer asks for a username. The authenticated session determines which account is updated; users enter only their current password, new password and confirmation.
  
  An incorrect current password submitted through the web form (`PUT /-/verdaccio/sec/reset_password`) now returns HTTP 400 with `invalid old password` when using the bundled htpasswd or auth-memory plugin. Previously it returned a generic HTTP 500. The form displays a translated field error and keeps the session open so the user can correct the password. Unexpected plugin and storage failures on that endpoint still return a generic HTTP 500.
  
  `npm profile set password` (`POST /-/npm/v1/user`) still returns HTTP 403 for an incorrect current password, as do plugin and storage failures on that endpoint, but the message is now `invalid old password` instead of `Unable to change password for user '<name>': invalid old password`.
- 8a6e1a1: Update runtime dependencies across the registry and run the official Docker image on Node.js 26.
  
  The Docker image now builds and runs on `node:26-alpine`, the Node.js line that becomes Active LTS on 28 October 2026; Node.js 24 entered maintenance on 20 October. Operators who extend the image should check that any native addons they install support Node.js 26.
  
  The uplink, notification and audit HTTP client moves to `got` 16. Verdaccio does not use the options removed in that release (the HTTP/2 agent slot, `dnsCache` and the old `auth` stubs), so uplink configuration, `agent_options` and `https_proxy` behave as before. Uplink responses with an error status, such as a 404 for a package the uplink does not have, keep appearing in the `http` log as they did with `got` 15. The CLI moves to `chalk` 6 and the web UI's README renderer to `marked` 18.
  
  The remaining updates are minor or patch releases: `express` 5.3.0 in every package that serves HTTP, `express-rate-limit` 8.7.1, `pino` 10.4.0, `js-yaml` 5.5.0, `tar-stream` 3.2.2, `sanitize-filename` 1.6.4, `process-warning` 5.1.1 and `memfs` 4.80.0. No configuration changes are required.
- Updated dependencies [c7bf0d0]
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
- Updated dependencies [0fc3051]
- Updated dependencies [0fc3051]
  - @verdaccio/store@9.0.0-next-9.37
  - @verdaccio/core@9.0.0-next-9.37
  - @verdaccio/auth@9.0.0-next-9.37
  - @verdaccio/ui-theme@9.0.0-next-9.37
  - @verdaccio/middleware@9.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37
  - @verdaccio/tarball@14.0.0-next-9.37
  - @verdaccio/logger@9.0.0-next-9.37
  - @verdaccio/loaders@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- Updated dependencies [5009e4d]
  - @verdaccio/auth@9.0.0-next-9.36
  - @verdaccio/config@9.0.0-next-9.36
  - @verdaccio/store@9.0.0-next-9.36
  - @verdaccio/core@9.0.0-next-9.36
  - @verdaccio/tarball@14.0.0-next-9.36
  - @verdaccio/logger@9.0.0-next-9.36
  - @verdaccio/middleware@9.0.0-next-9.36
  - @verdaccio/loaders@9.0.0-next-9.36
  - @verdaccio/ui-theme@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- 1693358: Improve request validation when changing passwords through the web API.
  
  Password changes validate the supplied credential fields before invoking the authentication plugin and retain the configured policy for new passwords. Existing passwords remain eligible for replacement even when they do not meet the current policy. No configuration changes are required.
- Updated dependencies [d733daf]
- Updated dependencies [1693358]
  - @verdaccio/store@9.0.0-next-9.35
  - @verdaccio/core@9.0.0-next-9.35
  - @verdaccio/auth@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35
  - @verdaccio/tarball@14.0.0-next-9.35
  - @verdaccio/loaders@9.0.0-next-9.35
  - @verdaccio/logger@9.0.0-next-9.35
  - @verdaccio/middleware@9.0.0-next-9.35
  - @verdaccio/ui-theme@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
- Updated dependencies [83eb46c]
- Updated dependencies [31e18e8]
- Updated dependencies [83eb46c]
  - @verdaccio/store@9.0.0-next-9.34
  - @verdaccio/core@9.0.0-next-9.34
  - @verdaccio/auth@9.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34
  - @verdaccio/tarball@14.0.0-next-9.34
  - @verdaccio/loaders@9.0.0-next-9.34
  - @verdaccio/logger@9.0.0-next-9.34
  - @verdaccio/middleware@9.0.0-next-9.34
  - @verdaccio/ui-theme@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- Updated dependencies [ed518e8]
- Updated dependencies [950fd9f]
- Updated dependencies [73c78e3]
  - @verdaccio/store@9.0.0-next-9.33
  - @verdaccio/middleware@9.0.0-next-9.33
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/logger@9.0.0-next-9.33
  - @verdaccio/auth@9.0.0-next-9.33
  - @verdaccio/loaders@9.0.0-next-9.33
  - @verdaccio/core@9.0.0-next-9.33
  - @verdaccio/tarball@14.0.0-next-9.33
  - @verdaccio/ui-theme@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- f3f8976: chore: replace \_\_dirname with import.meta.dirname
- Updated dependencies [107c4d3]
- Updated dependencies [34cd0fb]
- Updated dependencies [3724054]
- Updated dependencies [59f1350]
- Updated dependencies [f3f8976]
- Updated dependencies [89a7362]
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
  - @verdaccio/store@9.0.0-next-9.32
  - @verdaccio/ui-theme@9.0.0-next-9.32
  - @verdaccio/auth@9.0.0-next-9.32
  - @verdaccio/middleware@9.0.0-next-9.32
  - @verdaccio/tarball@14.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- 8b2b136: Web UI bug batch:
  
  - the create-user form posted to a non-existent endpoint, so web signup always failed; it now calls `PUT /-/verdaccio/sec/signup` with the required `sessionId` and logs the new user in
  - 5xx/network failures rendered a blank detail page whose tabs crashed the whole app, and an unreachable backend looked like an empty registry inviting to publish; both now show a proper error state
  - the router used the raw `url_prefix` as basename, leaving the UI blank or 404ing behind proxies and `VERDACCIO_PUBLIC_URL`; it now uses the server-normalized basename, and the security pages' links/redirects respect sub-path deployments
  - the whole `security.*` i18n namespace was missing from the shipped bundle (raw keys on the login, add-user and change-password pages); both crowdin sources are now synced and kept aligned by a parity test, and dates follow the selected language
  - requesting a version that does not exist (`/v/9.9.9`, a dist-tag, or `__proto__`) silently served `latest` under the requested title; the sidebar and readme endpoints now answer 404, with own-property version lookups that also close a prototype-pollution path flagged by CodeQL
  - login/search/download failures were swallowed or all mapped to "invalid username or password"; errors are now surfaced and translated, submits are reentrancy-guarded against duplicate requests, and a 2xx login response without a token no longer passes as a login
  - logging out re-hydrated the session from storage before clearing it, expired tokens lingered in localStorage for up to an hour, and malformed tokens were printed to the console
  - assorted fixes: `yarn global add -g true`, clipboard on plain-http deployments, versions tab showing the previous package's data, missing gravatars, corrupted staged tarball downloads, string forms of `repository`/`funding`/`bugs`, developers without email collapsing into one, stray "0"s and "Invalid Date" tooltips, empty keywords section, nested `<form>` markup, a11y labels and the vendor notice in the browser console
- 770ebe4: fix(web): sign up now issues the web session JWT (the npm API token stored before could not be parsed by the UI, so the new user was never logged in), and the sidebar/readme endpoints resolve dist-tags in the `v` query param again — deep links like `/detail/pkg/v/beta` were returning 404 after the own-property hardening. Unknown versions and tags still 404, and `__proto__`-style values still never resolve.
- de1101a: fix: validate the scope segment on the web package endpoints
  
  The readme and sidebar web endpoints now validate the `:scope` route segment
  and return 404 for malformed requests.
- Updated dependencies [c2b5897]
- Updated dependencies [770ebe4]
- Updated dependencies [8b2b136]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [e3d3128]
- Updated dependencies [cf15239]
- Updated dependencies [770ebe4]
  - @verdaccio/core@9.0.0-next-9.31
  - @verdaccio/store@9.0.0-next-9.31
  - @verdaccio/ui-theme@9.0.0-next-9.31
  - @verdaccio/middleware@9.0.0-next-9.31
  - @verdaccio/loaders@9.0.0-next-9.31
  - @verdaccio/auth@9.0.0-next-9.31
  - @verdaccio/config@9.0.0-next-9.31
  - @verdaccio/tarball@14.0.0-next-9.31
  - @verdaccio/logger@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30
- @verdaccio/config@9.0.0-next-9.30
- @verdaccio/ui-theme@9.0.0-next-9.30
- @verdaccio/auth@9.0.0-next-9.30
- @verdaccio/tarball@14.0.0-next-9.30
- @verdaccio/loaders@9.0.0-next-9.30
- @verdaccio/logger@9.0.0-next-9.30
- @verdaccio/middleware@9.0.0-next-9.30
- @verdaccio/store@9.0.0-next-9.30

## 9.0.0-next-9.29

### Patch Changes

- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29
  - @verdaccio/config@9.0.0-next-9.29
  - @verdaccio/middleware@9.0.0-next-9.29
  - @verdaccio/auth@9.0.0-next-9.29
  - @verdaccio/store@9.0.0-next-9.29
  - @verdaccio/ui-theme@9.0.0-next-9.29
  - @verdaccio/tarball@14.0.0-next-9.29
  - @verdaccio/logger@9.0.0-next-9.29
  - @verdaccio/loaders@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28
  - @verdaccio/ui-theme@9.0.0-next-9.28
  - @verdaccio/auth@9.0.0-next-9.28
  - @verdaccio/config@9.0.0-next-9.28
  - @verdaccio/tarball@14.0.0-next-9.28
  - @verdaccio/loaders@9.0.0-next-9.28
  - @verdaccio/logger@9.0.0-next-9.28
  - @verdaccio/middleware@9.0.0-next-9.28
  - @verdaccio/store@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- Updated dependencies [65cd24e]
- Updated dependencies [284cbd0]
- Updated dependencies [8857b15]
  - @verdaccio/ui-theme@9.0.0-next-9.27
  - @verdaccio/auth@9.0.0-next-9.27
  - @verdaccio/middleware@9.0.0-next-9.27
  - @verdaccio/store@9.0.0-next-9.27
  - @verdaccio/core@9.0.0-next-9.27
  - @verdaccio/config@9.0.0-next-9.27
  - @verdaccio/tarball@14.0.0-next-9.27
  - @verdaccio/loaders@9.0.0-next-9.27
  - @verdaccio/logger@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/ui-theme@9.0.0-next-9.26
- @verdaccio/core@9.0.0-next-9.26
- @verdaccio/config@9.0.0-next-9.26
- @verdaccio/auth@9.0.0-next-9.26
- @verdaccio/tarball@14.0.0-next-9.26
- @verdaccio/loaders@9.0.0-next-9.26
- @verdaccio/logger@9.0.0-next-9.26
- @verdaccio/middleware@9.0.0-next-9.26
- @verdaccio/store@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- Updated dependencies [4861978]
- Updated dependencies [d7937a3]
- Updated dependencies [d7937a3]
- Updated dependencies [7a4c68d]
  - @verdaccio/auth@9.0.0-next-9.25
  - @verdaccio/config@9.0.0-next-9.25
  - @verdaccio/middleware@9.0.0-next-9.25
  - @verdaccio/loaders@9.0.0-next-9.25
  - @verdaccio/store@9.0.0-next-9.25
  - @verdaccio/core@9.0.0-next-9.25
  - @verdaccio/tarball@14.0.0-next-9.25
  - @verdaccio/logger@9.0.0-next-9.25
  - @verdaccio/ui-theme@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- @verdaccio/store@9.0.0-next-9.24
- @verdaccio/core@9.0.0-next-9.24
- @verdaccio/config@9.0.0-next-9.24
- @verdaccio/ui-theme@9.0.0-next-9.24
- @verdaccio/auth@9.0.0-next-9.24
- @verdaccio/tarball@14.0.0-next-9.24
- @verdaccio/loaders@9.0.0-next-9.24
- @verdaccio/logger@9.0.0-next-9.24
- @verdaccio/middleware@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23
  - @verdaccio/auth@9.0.0-next-9.23
  - @verdaccio/config@9.0.0-next-9.23
  - @verdaccio/tarball@14.0.0-next-9.23
  - @verdaccio/loaders@9.0.0-next-9.23
  - @verdaccio/logger@9.0.0-next-9.23
  - @verdaccio/middleware@9.0.0-next-9.23
  - @verdaccio/store@9.0.0-next-9.23
  - @verdaccio/ui-theme@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- c499c4e: fix: refactor parsing of req.params
- Updated dependencies [6795216]
- Updated dependencies [d3b0352]
- Updated dependencies [3574350]
- Updated dependencies [c499c4e]
- Updated dependencies [6a87488]
  - @verdaccio/config@9.0.0-next-9.22
  - @verdaccio/loaders@9.0.0-next-9.22
  - @verdaccio/logger@9.0.0-next-9.22
  - @verdaccio/store@9.0.0-next-9.22
  - @verdaccio/middleware@9.0.0-next-9.22
  - @verdaccio/core@9.0.0-next-9.22
  - @verdaccio/ui-theme@9.0.0-next-9.22
  - @verdaccio/auth@9.0.0-next-9.22
  - @verdaccio/tarball@14.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- Updated dependencies [51d49f0]
- Updated dependencies [3649cb0]
- Updated dependencies [5aa8cca]
  - @verdaccio/store@9.0.0-next-9.21
  - @verdaccio/middleware@9.0.0-next-9.21
  - @verdaccio/core@9.0.0-next-9.21
  - @verdaccio/auth@9.0.0-next-9.21
  - @verdaccio/config@9.0.0-next-9.21
  - @verdaccio/tarball@14.0.0-next-9.21
  - @verdaccio/loaders@9.0.0-next-9.21
  - @verdaccio/logger@9.0.0-next-9.21
  - @verdaccio/ui-theme@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- Updated dependencies [506e965]
- Updated dependencies [dee3b5d]
- Updated dependencies [7078d03]
  - @verdaccio/store@9.0.0-next-9.20
  - @verdaccio/middleware@9.0.0-next-9.20
  - @verdaccio/auth@9.0.0-next-9.20
  - @verdaccio/core@9.0.0-next-9.20
  - @verdaccio/tarball@14.0.0-next-9.20
  - @verdaccio/logger@9.0.0-next-9.20
  - @verdaccio/config@9.0.0-next-9.20
  - @verdaccio/ui-theme@9.0.0-next-9.20
  - @verdaccio/loaders@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
- Updated dependencies [5215c94]
  - @verdaccio/ui-theme@9.0.0-next-9.19
  - @verdaccio/tarball@14.0.0-next-9.19
  - @verdaccio/middleware@9.0.0-next-9.19
  - @verdaccio/core@9.0.0-next-9.19
  - @verdaccio/loaders@9.0.0-next-9.19
  - @verdaccio/config@9.0.0-next-9.19
  - @verdaccio/logger@9.0.0-next-9.19
  - @verdaccio/store@9.0.0-next-9.19
  - @verdaccio/auth@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
- Updated dependencies [24c86d6]
- Updated dependencies [95c4441]
- Updated dependencies [73c78e3]
  - @verdaccio/middleware@9.0.0-next-9.18
  - @verdaccio/auth@9.0.0-next-9.18
  - @verdaccio/core@9.0.0-next-9.18
  - @verdaccio/store@9.0.0-next-9.18
  - @verdaccio/loaders@9.0.0-next-9.18
  - @verdaccio/logger@9.0.0-next-9.18
  - @verdaccio/config@9.0.0-next-9.18
  - @verdaccio/tarball@14.0.0-next-9.18
  - @verdaccio/ui-theme@9.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/auth@9.0.0-next-9.17
  - @verdaccio/config@9.0.0-next-9.17
  - @verdaccio/core@9.0.0-next-9.17
  - @verdaccio/tarball@14.0.0-next-9.17
  - @verdaccio/loaders@9.0.0-next-9.17
  - @verdaccio/logger@9.0.0-next-9.17
  - @verdaccio/middleware@9.0.0-next-9.17
  - @verdaccio/ui-theme@9.0.0-next-9.17
  - @verdaccio/store@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- 66f7e61: feat(web): add config for asset folder
- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/middleware@9.0.0-next-9.16
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/config@9.0.0-next-9.16
  - @verdaccio/tarball@14.0.0-next-9.16
  - @verdaccio/logger@9.0.0-next-9.16
  - @verdaccio/store@9.0.0-next-9.16
  - @verdaccio/auth@9.0.0-next-9.16
  - @verdaccio/ui-theme@9.0.0-next-9.16
  - @verdaccio/loaders@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- Updated dependencies [75caa33]
- Updated dependencies [19471c8]
- Updated dependencies [3299cc7]
- Updated dependencies [ea8beb2]
  - @verdaccio/config@9.0.0-next-9.15
  - @verdaccio/ui-theme@9.0.0-next-9.15
  - @verdaccio/auth@9.0.0-next-9.15
  - @verdaccio/loaders@9.0.0-next-9.15
  - @verdaccio/middleware@9.0.0-next-9.15
  - @verdaccio/store@9.0.0-next-9.15
  - @verdaccio/core@9.0.0-next-9.15
  - @verdaccio/tarball@14.0.0-next-9.15
  - @verdaccio/logger@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- 3258feb: fix: prevent browser basic auth popup on WebUI login failure

  Set WWW-Authenticate header to Bearer only (excluding Basic) on 401 responses
  from the WebUI login endpoint, so browsers do not show a native authentication
  popup when credentials are invalid.

  Closes #5814

  - @verdaccio/ui-theme@9.0.0-next-9.14
  - @verdaccio/core@9.0.0-next-9.14
  - @verdaccio/config@9.0.0-next-9.14
  - @verdaccio/auth@9.0.0-next-9.14
  - @verdaccio/tarball@14.0.0-next-9.14
  - @verdaccio/loaders@9.0.0-next-9.14
  - @verdaccio/logger@9.0.0-next-9.14
  - @verdaccio/middleware@9.0.0-next-9.14
  - @verdaccio/store@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- Updated dependencies [9006b9d]
- Updated dependencies [8feba94]
- Updated dependencies [39c369e]
- Updated dependencies [f19a638]
- Updated dependencies [0ae9e93]
  - @verdaccio/ui-theme@9.0.0-next-9.13
  - @verdaccio/store@9.0.0-next-9.13
  - @verdaccio/core@9.0.0-next-9.13
  - @verdaccio/auth@9.0.0-next-9.13
  - @verdaccio/config@9.0.0-next-9.13
  - @verdaccio/tarball@14.0.0-next-9.13
  - @verdaccio/loaders@9.0.0-next-9.13
  - @verdaccio/logger@9.0.0-next-9.13
  - @verdaccio/middleware@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- Updated dependencies [64c904a]
  - @verdaccio/config@9.0.0-next-9.12
  - @verdaccio/auth@9.0.0-next-9.12
  - @verdaccio/loaders@9.0.0-next-9.12
  - @verdaccio/middleware@9.0.0-next-9.12
  - @verdaccio/store@9.0.0-next-9.12
  - @verdaccio/core@9.0.0-next-9.12
  - @verdaccio/ui-theme@9.0.0-next-9.12
  - @verdaccio/tarball@14.0.0-next-9.12
  - @verdaccio/logger@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- 442281a: chore(web): switch default theme to import
- Updated dependencies [96cb0c4]
- Updated dependencies [877329a]
  - @verdaccio/config@9.0.0-next-9.11
  - @verdaccio/store@9.0.0-next-9.11
  - @verdaccio/auth@9.0.0-next-9.11
  - @verdaccio/loaders@9.0.0-next-9.11
  - @verdaccio/middleware@9.0.0-next-9.11
  - @verdaccio/core@9.0.0-next-9.11
  - @verdaccio/ui-theme@9.0.0-next-9.11
  - @verdaccio/tarball@14.0.0-next-9.11
  - @verdaccio/logger@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- 7590fb5: fix(storage): url.parse deprecation warning
- ba70ae0: fix: memory leak in search
- Updated dependencies [747d6ab]
- Updated dependencies [7590fb5]
  - @verdaccio/config@9.0.0-next-9.10
  - @verdaccio/store@9.0.0-next-9.10
  - @verdaccio/auth@9.0.0-next-9.10
  - @verdaccio/loaders@9.0.0-next-9.10
  - @verdaccio/middleware@9.0.0-next-9.10
  - @verdaccio/core@9.0.0-next-9.10
  - @verdaccio/tarball@14.0.0-next-9.10
  - @verdaccio/logger@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9
- @verdaccio/config@9.0.0-next-9.9
- @verdaccio/auth@9.0.0-next-9.9
- @verdaccio/tarball@14.0.0-next-9.9
- @verdaccio/loaders@9.0.0-next-9.9
- @verdaccio/logger@9.0.0-next-9.9
- @verdaccio/middleware@9.0.0-next-9.9
- @verdaccio/store@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
- Updated dependencies [d68a86d]
  - @verdaccio/config@9.0.0-next-9.8
  - @verdaccio/auth@9.0.0-next-9.8
  - @verdaccio/store@9.0.0-next-9.8
  - @verdaccio/loaders@9.0.0-next-9.8
  - @verdaccio/middleware@9.0.0-next-9.8
  - @verdaccio/core@9.0.0-next-9.8
  - @verdaccio/tarball@14.0.0-next-9.8
  - @verdaccio/logger@9.0.0-next-9.8

## 9.0.0-next-9.7

### Patch Changes

- Updated dependencies [f2e488d]
  - @verdaccio/auth@9.0.0-next-9.7
  - @verdaccio/config@9.0.0-next-9.7
  - @verdaccio/loaders@9.0.0-next-9.7
  - @verdaccio/middleware@9.0.0-next-9.7
  - @verdaccio/store@9.0.0-next-9.7
  - @verdaccio/core@9.0.0-next-9.7
  - @verdaccio/tarball@14.0.0-next-9.7
  - @verdaccio/logger@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- 1905990: chore(middleware): move ui-options to external script
- Updated dependencies [8fb8763]
- Updated dependencies [1905990]
  - @verdaccio/store@9.0.0-next-9.6
  - @verdaccio/middleware@9.0.0-next-9.6
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/auth@9.0.0-next-9.6
  - @verdaccio/config@9.0.0-next-9.6
  - @verdaccio/tarball@14.0.0-next-9.6
  - @verdaccio/logger@9.0.0-next-9.6
  - @verdaccio/loaders@9.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- 6faa188: feat(web): sort by packages by update time
- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [4eda7ac]
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [6b55816]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/logger@9.0.0-next-9.5
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/loaders@9.0.0-next-9.5
  - @verdaccio/config@9.0.0-next-9.5
  - @verdaccio/auth@9.0.0-next-9.5
  - @verdaccio/store@9.0.0-next-9.5
  - @verdaccio/middleware@9.0.0-next-9.5
  - @verdaccio/tarball@14.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/auth@9.0.0-next-9.4
  - @verdaccio/config@9.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.4
  - @verdaccio/loaders@9.0.0-next-9.4
  - @verdaccio/logger@9.0.0-next-9.4
  - @verdaccio/middleware@9.0.0-next-9.4
  - @verdaccio/store@9.0.0-next-9.4
  - @verdaccio/tarball@14.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- Updated dependencies [66e7538]
- Updated dependencies [d9e5adf]
  - @verdaccio/middleware@9.0.0-next-9.3
  - @verdaccio/config@9.0.0-next-9.3
  - @verdaccio/auth@9.0.0-next-9.3
  - @verdaccio/store@9.0.0-next-9.3
  - @verdaccio/loaders@9.0.0-next-9.3
  - @verdaccio/core@9.0.0-next-9.3
  - @verdaccio/tarball@14.0.0-next-9.3
  - @verdaccio/logger@9.0.0-next-9.3

## 9.0.0-next-9.2

### Major Changes

- 325c584: feat: migrate to vite

### Patch Changes

- Updated dependencies [325c584]
  - @verdaccio/middleware@9.0.0-next-9.2
  - @verdaccio/auth@9.0.0-next-9.2
  - @verdaccio/store@9.0.0-next-9.2
  - @verdaccio/core@9.0.0-next-9.2
  - @verdaccio/config@9.0.0-next-9.2
  - @verdaccio/tarball@14.0.0-next-9.2
  - @verdaccio/loaders@9.0.0-next-9.2
  - @verdaccio/logger@9.0.0-next-9.2

## 9.0.0-next-9.1

### Major Changes

- dd9bad3: feat: upgrade to express v5

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/middleware@9.0.0-next-9.1
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/auth@9.0.0-next-9.1
  - @verdaccio/store@9.0.0-next-9.1
  - @verdaccio/config@9.0.0-next-9.1
  - @verdaccio/tarball@14.0.0-next-9.1
  - @verdaccio/loaders@9.0.0-next-9.1
  - @verdaccio/logger@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
- Updated dependencies [34da6e6]
  - @verdaccio/auth@9.0.0-next-9.0
  - @verdaccio/config@9.0.0-next-9.0
  - @verdaccio/core@9.0.0-next-9.0
  - @verdaccio/tarball@14.0.0-next-9.0
  - @verdaccio/loaders@9.0.0-next-9.0
  - @verdaccio/logger@9.0.0-next-9.0
  - @verdaccio/middleware@9.0.0-next-9.0
  - @verdaccio/store@9.0.0-next-9.0

## 8.1.0-next-8.31

### Minor Changes

- b5eccfc: feat: remove rematch refactor ui

### Patch Changes

- 6705d30: chore(web): reduce memory consumption of package list
- 95fc87c: refactor: handling of request options
- Updated dependencies [17842bd]
- Updated dependencies [b5eccfc]
- Updated dependencies [dabb1d5]
- Updated dependencies [6705d30]
- Updated dependencies [3243194]
- Updated dependencies [95fc87c]
  - @verdaccio/auth@8.0.0-next-8.31
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/store@8.0.0-next-8.31
  - @verdaccio/middleware@8.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31
  - @verdaccio/tarball@13.0.0-next-8.31
  - @verdaccio/logger@8.0.0-next-8.31
  - @verdaccio/loaders@8.0.0-next-8.21

## 8.1.0-next-8.30

### Patch Changes

- Updated dependencies [0a6c53c]
  - @verdaccio/auth@8.0.0-next-8.30
  - @verdaccio/store@8.0.0-next-8.30
  - @verdaccio/core@8.0.0-next-8.30
  - @verdaccio/config@8.0.0-next-8.30
  - @verdaccio/tarball@13.0.0-next-8.30
  - @verdaccio/loaders@8.0.0-next-8.20
  - @verdaccio/middleware@8.0.0-next-8.30
  - @verdaccio/logger@8.0.0-next-8.30

## 8.1.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [f200baa]
- Updated dependencies [184632c]
- Updated dependencies [5efe84f]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/middleware@8.0.0-next-8.29
  - @verdaccio/auth@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29
  - @verdaccio/tarball@13.0.0-next-8.29
  - @verdaccio/loaders@8.0.0-next-8.19
  - @verdaccio/store@8.0.0-next-8.29
  - @verdaccio/logger@8.0.0-next-8.29

## 8.1.0-next-8.28

### Patch Changes

- Updated dependencies [377f38d]
  - @verdaccio/middleware@8.0.0-next-8.28
  - @verdaccio/auth@8.0.0-next-8.28
  - @verdaccio/store@8.0.0-next-8.28
  - @verdaccio/core@8.0.0-next-8.28
  - @verdaccio/config@8.0.0-next-8.28
  - @verdaccio/tarball@13.0.0-next-8.28
  - @verdaccio/loaders@8.0.0-next-8.18
  - @verdaccio/logger@8.0.0-next-8.28

## 8.1.0-next-8.27

### Patch Changes

- Updated dependencies [ab8fccd]
- Updated dependencies [d028ce1]
  - @verdaccio/auth@8.0.0-next-8.27
  - @verdaccio/loaders@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.27
  - @verdaccio/core@8.0.0-next-8.27
  - @verdaccio/tarball@13.0.0-next-8.27
  - @verdaccio/logger@8.0.0-next-8.27
  - @verdaccio/middleware@8.0.0-next-8.27
  - @verdaccio/store@8.0.0-next-8.27

## 8.1.0-next-8.26

### Patch Changes

- Updated dependencies [5d6bad3]
- Updated dependencies [1b9bf90]
- Updated dependencies [0321120]
  - @verdaccio/middleware@8.0.0-next-8.26
  - @verdaccio/store@8.0.0-next-8.26
  - @verdaccio/auth@8.0.0-next-8.26
  - @verdaccio/config@8.0.0-next-8.26
  - @verdaccio/core@8.0.0-next-8.26
  - @verdaccio/tarball@13.0.0-next-8.26
  - @verdaccio/logger@8.0.0-next-8.26
  - @verdaccio/loaders@8.0.0-next-8.16

## 8.1.0-next-8.25

### Patch Changes

- 6d1a84a: chore(deps): node-api, fastify, ui-comp, web
- Updated dependencies [3aff890]
- Updated dependencies [ab3bf4a]
- Updated dependencies [b24f513]
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/auth@8.0.0-next-8.25
  - @verdaccio/middleware@8.0.0-next-8.25
  - @verdaccio/store@8.0.0-next-8.25
  - @verdaccio/tarball@13.0.0-next-8.25
  - @verdaccio/loaders@8.0.0-next-8.15
  - @verdaccio/core@8.0.0-next-8.25
  - @verdaccio/logger@8.0.0-next-8.25

## 8.1.0-next-8.24

### Patch Changes

- Updated dependencies [71587f3]
  - @verdaccio/store@8.0.0-next-8.24
  - @verdaccio/core@8.0.0-next-8.24
  - @verdaccio/config@8.0.0-next-8.24
  - @verdaccio/auth@8.0.0-next-8.24
  - @verdaccio/tarball@13.0.0-next-8.24
  - @verdaccio/loaders@8.0.0-next-8.14
  - @verdaccio/middleware@8.0.0-next-8.24
  - @verdaccio/logger@8.0.0-next-8.24

## 8.1.0-next-8.23

### Patch Changes

- 5c499fa: chore: publish @verdaccio/test-helper
- Updated dependencies [b671a38]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/store@8.0.0-next-8.23
  - @verdaccio/auth@8.0.0-next-8.23
  - @verdaccio/loaders@8.0.0-next-8.13
  - @verdaccio/middleware@8.0.0-next-8.23
  - @verdaccio/core@8.0.0-next-8.23
  - @verdaccio/tarball@13.0.0-next-8.23
  - @verdaccio/logger@8.0.0-next-8.23

## 8.1.0-next-8.22

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
- Updated dependencies [05f03b3]
- Updated dependencies [f443f81]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/loaders@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.22
  - @verdaccio/store@8.0.0-next-8.22
  - @verdaccio/tarball@13.0.0-next-8.22
  - @verdaccio/auth@8.0.0-next-8.22
  - @verdaccio/middleware@8.0.0-next-8.22
  - @verdaccio/logger@8.0.0-next-8.22

## 8.1.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/auth@8.0.0-next-8.21
  - @verdaccio/config@8.0.0-next-8.21
  - @verdaccio/tarball@13.0.0-next-8.21
  - @verdaccio/loaders@8.0.0-next-8.11
  - @verdaccio/middleware@8.0.0-next-8.21
  - @verdaccio/store@8.0.0-next-8.21
  - @verdaccio/logger@8.0.0-next-8.21

## 8.1.0-next-8.20

### Patch Changes

- Updated dependencies [08e1b21]
- Updated dependencies [a1a73e9]
- Updated dependencies [6a4d6dd]
- Updated dependencies [73c0194]
- Updated dependencies [5fef0b6]
  - @verdaccio/middleware@8.0.0-next-8.20
  - @verdaccio/config@8.0.0-next-8.20
  - @verdaccio/store@8.0.0-next-8.20
  - @verdaccio/auth@8.0.0-next-8.20
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/loaders@8.0.0-next-8.10
  - @verdaccio/logger@8.0.0-next-8.20
  - @verdaccio/tarball@13.0.0-next-8.20

## 8.1.0-next-8.19

### Patch Changes

- 8bc332b: chore(deps): web package
- Updated dependencies [9350431]
- Updated dependencies [95e6c8f]
- Updated dependencies [da0692f]
- Updated dependencies [3f71267]
  - @verdaccio/tarball@13.0.0-next-8.19
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/loaders@8.0.0-next-8.9
  - @verdaccio/middleware@8.0.0-next-8.19
  - @verdaccio/store@8.0.0-next-8.19
  - @verdaccio/auth@8.0.0-next-8.19
  - @verdaccio/config@8.0.0-next-8.19
  - @verdaccio/logger@8.0.0-next-8.19

## 8.1.0-next-8.18

### Patch Changes

- Updated dependencies [23296a2]
  - @verdaccio/loaders@8.0.0-next-8.8
  - @verdaccio/auth@8.0.0-next-8.18
  - @verdaccio/store@8.0.0-next-8.18
  - @verdaccio/core@8.0.0-next-8.18
  - @verdaccio/config@8.0.0-next-8.18
  - @verdaccio/tarball@13.0.0-next-8.18
  - @verdaccio/url@13.0.0-next-8.18
  - @verdaccio/middleware@8.0.0-next-8.18
  - @verdaccio/logger@8.0.0-next-8.18

## 8.1.0-next-8.17

### Patch Changes

- d22ef4e: fix: config web login default
- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/auth@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.17
  - @verdaccio/tarball@13.0.0-next-8.17
  - @verdaccio/url@13.0.0-next-8.17
  - @verdaccio/loaders@8.0.0-next-8.7
  - @verdaccio/middleware@8.0.0-next-8.17
  - @verdaccio/store@8.0.0-next-8.17
  - @verdaccio/logger@8.0.0-next-8.17

## 8.1.0-next-8.16

### Patch Changes

- 0be45da: chore(web): move utils to web package
- b19ddca: fix(config): server settings
- Updated dependencies [6add153]
- Updated dependencies [72c3cbb]
- Updated dependencies [626ae6a]
- Updated dependencies [d33266b]
- Updated dependencies [9509b63]
- Updated dependencies [76308ff]
- Updated dependencies [626ae6a]
- Updated dependencies [2fef671]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
- Updated dependencies [fdf44a6]
- Updated dependencies [3ef4a49]
- Updated dependencies [7513899]
  - @verdaccio/loaders@8.0.0-next-8.7
  - @verdaccio/tarball@13.0.0-next-8.16
  - @verdaccio/middleware@8.0.0-next-8.16
  - @verdaccio/config@8.0.0-next-8.16
  - @verdaccio/store@8.0.0-next-8.16
  - @verdaccio/auth@8.0.0-next-8.16
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/url@13.0.0-next-8.16
  - @verdaccio/logger@8.0.0-next-8.16

## 8.1.0-next-8.15

### Patch Changes

- Updated dependencies [1f25d5f]
  - @verdaccio/auth@8.0.0-next-8.15
  - @verdaccio/core@8.0.0-next-8.15
  - @verdaccio/config@8.0.0-next-8.15
  - @verdaccio/tarball@13.0.0-next-8.15
  - @verdaccio/url@13.0.0-next-8.15
  - @verdaccio/loaders@8.0.0-next-8.6
  - @verdaccio/middleware@8.0.0-next-8.15
  - @verdaccio/store@8.0.0-next-8.15
  - @verdaccio/utils@8.1.0-next-8.15
  - @verdaccio/logger@8.0.0-next-8.15

## 8.1.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- 8f28186: fix: add legacyMergeConfigs legacy plugins
- Updated dependencies [b9fea38]
- Updated dependencies [bb478f2]
- Updated dependencies [2bcd3ca]
- Updated dependencies [da1650c]
- Updated dependencies [8f28186]
  - @verdaccio/middleware@8.0.0-next-8.14
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/config@8.0.0-next-8.14
  - @verdaccio/store@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/loaders@8.0.0-next-8.6
  - @verdaccio/auth@8.0.0-next-8.14
  - @verdaccio/tarball@13.0.0-next-8.14
  - @verdaccio/url@13.0.0-next-8.14
  - @verdaccio/logger@8.0.0-next-8.14

## 8.1.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [50f20aa]
- Updated dependencies [0607e80]
  - @verdaccio/config@8.0.0-next-8.13
  - @verdaccio/store@8.0.0-next-8.13
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/logger@8.0.0-next-8.13
  - @verdaccio/tarball@13.0.0-next-8.13
  - @verdaccio/middleware@8.0.0-next-8.13
  - @verdaccio/url@13.0.0-next-8.13
  - @verdaccio/loaders@8.0.0-next-8.5
  - @verdaccio/auth@8.0.0-next-8.13

## 8.1.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/store@8.0.0-next-8.12
  - @verdaccio/auth@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.12
  - @verdaccio/tarball@13.0.0-next-8.12
  - @verdaccio/url@13.0.0-next-8.12
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/middleware@8.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12
  - @verdaccio/logger@8.0.0-next-8.12

## 8.1.0-next-8.11

### Patch Changes

- 66bc284: chore: middleware package update
- Updated dependencies [83dbde5]
- Updated dependencies [4110873]
- Updated dependencies [85e0e13]
- Updated dependencies [7e48ac6]
- Updated dependencies [66bc284]
  - @verdaccio/store@8.0.0-next-8.11
  - @verdaccio/middleware@8.0.0-next-8.11
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/auth@8.0.0-next-8.11
  - @verdaccio/config@8.0.0-next-8.11
  - @verdaccio/tarball@13.0.0-next-8.11
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/core@8.0.0-next-8.11
  - @verdaccio/url@13.0.0-next-8.11
  - @verdaccio/logger@8.0.0-next-8.11

## 8.1.0-next-8.10

### Patch Changes

- Updated dependencies [bf0e09a]
  - @verdaccio/config@8.0.0-next-8.10
  - @verdaccio/auth@8.0.0-next-8.10
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/middleware@8.0.0-next-8.10
  - @verdaccio/store@8.0.0-next-8.10
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/tarball@13.0.0-next-8.10
  - @verdaccio/url@13.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10
  - @verdaccio/logger@8.0.0-next-8.10

## 8.1.0-next-8.9

### Patch Changes

- 96e0011: chore: export and constant on middleware
- Updated dependencies [96e0011]
  - @verdaccio/middleware@8.0.0-next-8.9
  - @verdaccio/auth@8.0.0-next-8.9
  - @verdaccio/core@8.0.0-next-8.9
  - @verdaccio/config@8.0.0-next-8.9
  - @verdaccio/tarball@13.0.0-next-8.9
  - @verdaccio/url@13.0.0-next-8.9
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/store@8.0.0-next-8.9
  - @verdaccio/utils@8.1.0-next-8.9
  - @verdaccio/logger@8.0.0-next-8.9

## 8.1.0-next-8.8

### Patch Changes

- a7afdc7: feat: show version-specific readmes in web ui
- Updated dependencies [0588605]
- Updated dependencies [ca91b9a]
  - @verdaccio/config@8.0.0-next-8.8
  - @verdaccio/auth@8.0.0-next-8.8
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/middleware@8.0.0-next-8.8
  - @verdaccio/store@8.0.0-next-8.8
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/tarball@13.0.0-next-8.8
  - @verdaccio/url@13.0.0-next-8.8
  - @verdaccio/logger@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.1.0-next-8.7

### Patch Changes

- 139861e: fix: crashes with path-to-regexp v0.1.12 express
- Updated dependencies [589ea7f]
- Updated dependencies [139861e]
  - @verdaccio/tarball@13.0.0-next-8.7
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7
  - @verdaccio/middleware@8.0.0-next-8.7
  - @verdaccio/store@8.0.0-next-8.7
  - @verdaccio/auth@8.0.0-next-8.7
  - @verdaccio/config@8.0.0-next-8.7
  - @verdaccio/url@13.0.0-next-8.7
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/logger@8.0.0-next-8.7

## 8.1.0-next-8.6

### Patch Changes

- Updated dependencies [8995041]
  - @verdaccio/middleware@8.0.0-next-8.6
  - @verdaccio/auth@8.0.0-next-8.6
  - @verdaccio/core@8.0.0-next-8.6
  - @verdaccio/config@8.0.0-next-8.6
  - @verdaccio/tarball@13.0.0-next-8.6
  - @verdaccio/url@13.0.0-next-8.6
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/store@8.0.0-next-8.6
  - @verdaccio/utils@8.1.0-next-8.6
  - @verdaccio/logger@8.0.0-next-8.6

## 8.1.0-next-8.5

### Patch Changes

- b2339e2: chore(web): fix syntax of test files
- 9041b0f: chore: add info to log when audit, htpasswd, theme are used
- Updated dependencies [ba71932]
- Updated dependencies [64a7fc0]
- Updated dependencies [9041b0f]
- Updated dependencies [eca6259]
- Updated dependencies [4adaa83]
- Updated dependencies [80e4cb8]
- Updated dependencies [5cbee6f]
- Updated dependencies [538bb8f]
- Updated dependencies [a049bba]
- Updated dependencies [3967a52]
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.5
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/store@8.0.0-next-8.5
  - @verdaccio/auth@8.0.0-next-8.5
  - @verdaccio/logger@8.0.0-next-8.5
  - @verdaccio/tarball@13.0.0-next-8.5
  - @verdaccio/url@13.0.0-next-8.5
  - @verdaccio/middleware@8.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.1.0-next-8.4

### Patch Changes

- e93d6a3: chore: auth package requires logger as parameter
- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
- Updated dependencies [1076a89]
- Updated dependencies [e93d6a3]
  - @verdaccio/middleware@8.0.0-next-8.4
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/auth@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.4
  - @verdaccio/tarball@13.0.0-next-8.4
  - @verdaccio/url@13.0.0-next-8.4
  - @verdaccio/loaders@8.0.0-next-8.3
  - @verdaccio/store@8.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4
  - @verdaccio/logger@8.0.0-next-8.4

## 8.1.0-next-8.3

### Patch Changes

- Updated dependencies [5731e88]
- Updated dependencies [5bb81eb]
- Updated dependencies [4afca90]
- Updated dependencies [5cfbc14]
  - @verdaccio/store@8.0.0-next-8.3
  - @verdaccio/middleware@8.0.0-next-8.3
  - @verdaccio/loaders@8.0.0-next-8.3
  - @verdaccio/tarball@13.0.0-next-8.3
  - @verdaccio/auth@8.0.0-next-8.3
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/config@8.0.0-next-8.3
  - @verdaccio/url@13.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3
  - @verdaccio/logger@8.0.0-next-8.3

## 7.1.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [e850690]
- Updated dependencies [6a8154c]
  - @verdaccio/middleware@8.0.0-next-8.2
  - @verdaccio/auth@8.0.0-next-8.2
  - @verdaccio/config@8.0.0-next-8.2
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/tarball@13.0.0-next-8.2
  - @verdaccio/url@13.0.0-next-8.2
  - @verdaccio/loaders@8.0.0-next-8.2
  - @verdaccio/logger@8.0.0-next-8.2
  - @verdaccio/store@8.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 7.0.1-next-8.1

### Patch Changes

- Updated dependencies [e5cc01e]
  - @verdaccio/auth@8.0.0-next-8.1
  - @verdaccio/core@8.0.0-next-8.1
  - @verdaccio/config@8.0.0-next-8.1
  - @verdaccio/tarball@13.0.0-next-8.1
  - @verdaccio/url@13.0.0-next-8.1
  - @verdaccio/loaders@8.0.0-next-8.1
  - @verdaccio/middleware@8.0.0-next-8.1
  - @verdaccio/store@8.0.0-next-8.1
  - @verdaccio/utils@7.0.1-next-8.1
  - @verdaccio/logger@8.0.0-next-8.1

## 7.0.1-next-8.0

### Patch Changes

- Updated dependencies
  - @verdaccio/logger@8.0.0-next-8.0
  - @verdaccio/tarball@13.0.0-next-8.0
  - @verdaccio/middleware@8.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/url@13.0.0-next-8.0
  - @verdaccio/loaders@8.0.0-next-8.0
  - @verdaccio/config@8.0.0-next-8.0
  - @verdaccio/store@8.0.0-next-8.0
  - @verdaccio/auth@7.0.1-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- Updated dependencies [e5624e1]
- Updated dependencies [47f61c6]
- Updated dependencies [2a6ee33]
- Updated dependencies [10dd81f]
- Updated dependencies [5bfab62]
- Updated dependencies [6c5f7a4]
- Updated dependencies [6e764e3]
- Updated dependencies [b0946b2]
- Updated dependencies [ccc7bd1]
- Updated dependencies [8c10a3e]
- Updated dependencies [daceb6d]
- Updated dependencies [e14b064]
- Updated dependencies [e7ebccb]
- Updated dependencies [c9962fe]
- Updated dependencies [7400830]
- Updated dependencies [f967a69]
- Updated dependencies [de6ff5c]
- Updated dependencies [f047cc8]
- Updated dependencies [a99a4bb]
- Updated dependencies [c807f0c]
- Updated dependencies [38b1e82]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [c31aec8]
- Updated dependencies [bd8703e]
- Updated dependencies [4dc62a8]
- Updated dependencies [253cc13]
- Updated dependencies [4d96324]
  - @verdaccio/store@7.0.0
  - @verdaccio/auth@7.0.0
  - @verdaccio/config@7.0.0
  - @verdaccio/core@7.0.0
  - @verdaccio/tarball@12.0.0
  - @verdaccio/url@12.0.0
  - @verdaccio/loaders@7.0.0
  - @verdaccio/logger@7.0.0
  - @verdaccio/middleware@7.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- Updated dependencies [8c10a3e]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
  - @verdaccio/config@7.0.0-next-8.21
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/loaders@7.0.0-next-8.21
  - @verdaccio/store@7.0.0-next-8.21
  - @verdaccio/auth@7.0.0-next-8.21
  - @verdaccio/middleware@7.0.0-next-8.21
  - @verdaccio/tarball@12.0.0-next-8.21
  - @verdaccio/url@12.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- Updated dependencies [ccc7bd1]
  - @verdaccio/middleware@7.0.0-next-7.20
  - @verdaccio/url@12.0.0-next-7.20
  - @verdaccio/auth@7.0.0-next-7.20
  - @verdaccio/tarball@12.0.0-next-7.20
  - @verdaccio/store@7.0.0-next-7.20
  - @verdaccio/core@7.0.0-next-7.20
  - @verdaccio/config@7.0.0-next-7.20
  - @verdaccio/loaders@7.0.0-next-7.20
  - @verdaccio/utils@7.0.0-next-7.20
  - @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- Updated dependencies [2a6ee33]
- Updated dependencies [6c5f7a4]
- Updated dependencies [c31aec8]
  - @verdaccio/middleware@7.0.0-next-7.19
  - @verdaccio/config@7.0.0-next-7.19
  - @verdaccio/auth@7.0.0-next-7.19
  - @verdaccio/loaders@7.0.0-next-7.19
  - @verdaccio/store@7.0.0-next-7.19
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/tarball@12.0.0-next-7.19
  - @verdaccio/url@12.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19
  - @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- Updated dependencies [10dd81f]
  - @verdaccio/middleware@7.0.0-next-7.18
  - @verdaccio/config@7.0.0-next-7.18
  - @verdaccio/auth@7.0.0-next-7.18
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/tarball@12.0.0-next-7.18
  - @verdaccio/url@12.0.0-next-7.18
  - @verdaccio/loaders@7.0.0-next-7.18
  - @verdaccio/logger@7.0.0-next-7.18
  - @verdaccio/store@7.0.0-next-7.18
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
- Updated dependencies [de6ff5c]
  - @verdaccio/config@7.0.0-next-7.17
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/store@7.0.0-next-7.17
  - @verdaccio/auth@7.0.0-next-7.17
  - @verdaccio/tarball@12.0.0-next-7.17
  - @verdaccio/url@12.0.0-next-7.17
  - @verdaccio/loaders@7.0.0-next-7.17
  - @verdaccio/logger@7.0.0-next-7.17
  - @verdaccio/middleware@7.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- Updated dependencies [e5624e1]
- Updated dependencies [5bfab62]
- Updated dependencies [38b1e82]
  - @verdaccio/store@7.0.0-next-7.16
  - @verdaccio/tarball@12.0.0-next-7.16
  - @verdaccio/url@12.0.0-next-7.16
  - @verdaccio/logger@7.0.0-next-7.16
  - @verdaccio/middleware@7.0.0-next-7.16
  - @verdaccio/auth@7.0.0-next-7.16
  - @verdaccio/loaders@7.0.0-next-7.16
  - @verdaccio/core@7.0.0-next-7.16
  - @verdaccio/config@7.0.0-next-7.16
  - @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- Updated dependencies [7400830]
- Updated dependencies [bd8703e]
  - @verdaccio/tarball@12.0.0-next-7.15
  - @verdaccio/store@7.0.0-next-7.15
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/config@7.0.0-next-7.15
  - @verdaccio/auth@7.0.0-next-7.15
  - @verdaccio/url@12.0.0-next-7.15
  - @verdaccio/loaders@7.0.0-next-7.15
  - @verdaccio/logger@7.0.0-next-7.15
  - @verdaccio/middleware@7.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- Updated dependencies [b0946b2]
- Updated dependencies [f967a69]
- Updated dependencies [4dc62a8]
- Updated dependencies [253cc13]
  - @verdaccio/middleware@7.0.0-next-7.14
  - @verdaccio/url@12.0.0-next-7.14
  - @verdaccio/store@7.0.0-next-7.14
  - @verdaccio/auth@7.0.0-next-7.14
  - @verdaccio/tarball@12.0.0-next-7.14
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/config@7.0.0-next-7.14
  - @verdaccio/loaders@7.0.0-next-7.14
  - @verdaccio/utils@7.0.0-next-7.14
  - @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [a99a4bb]
  - @verdaccio/config@7.0.0-next-7.13
  - @verdaccio/auth@7.0.0-next-7.13
  - @verdaccio/loaders@7.0.0-next-7.13
  - @verdaccio/middleware@7.0.0-next-7.13
  - @verdaccio/store@7.0.0-next-7.13
  - @verdaccio/logger@7.0.0-next-7.13
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/tarball@12.0.0-next-7.13
  - @verdaccio/url@12.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/store@7.0.0-next-7.12
- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/config@7.0.0-next-7.12
- @verdaccio/auth@7.0.0-next-7.12
- @verdaccio/tarball@12.0.0-next-7.12
- @verdaccio/url@12.0.0-next-7.12
- @verdaccio/loaders@7.0.0-next-7.12
- @verdaccio/middleware@7.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12
- @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- Updated dependencies [c9962fe]
  - @verdaccio/config@7.0.0-next-7.11
  - @verdaccio/auth@7.0.0-next-7.11
  - @verdaccio/loaders@7.0.0-next-7.11
  - @verdaccio/middleware@7.0.0-next-7.11
  - @verdaccio/store@7.0.0-next-7.11
  - @verdaccio/core@7.0.0-next-7.11
  - @verdaccio/tarball@12.0.0-next-7.11
  - @verdaccio/url@12.0.0-next-7.11
  - @verdaccio/utils@7.0.0-next-7.11
  - @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/config@7.0.0-next-7.10
- @verdaccio/auth@7.0.0-next-7.10
- @verdaccio/tarball@12.0.0-next-7.10
- @verdaccio/url@12.0.0-next-7.10
- @verdaccio/loaders@7.0.0-next-7.10
- @verdaccio/middleware@7.0.0-next-7.10
- @verdaccio/store@7.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10
- @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- Updated dependencies [c807f0c]
  - @verdaccio/store@7.0.0-next-7.9
  - @verdaccio/core@7.0.0-next-7.9
  - @verdaccio/config@7.0.0-next-7.9
  - @verdaccio/auth@7.0.0-next-7.9
  - @verdaccio/tarball@12.0.0-next-7.9
  - @verdaccio/url@12.0.0-next-7.9
  - @verdaccio/loaders@7.0.0-next-7.9
  - @verdaccio/middleware@7.0.0-next-7.9
  - @verdaccio/utils@7.0.0-next-7.9
  - @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/config@7.0.0-next-7.8
- @verdaccio/auth@7.0.0-next-7.8
- @verdaccio/tarball@12.0.0-next-7.8
- @verdaccio/url@12.0.0-next-7.8
- @verdaccio/loaders@7.0.0-next-7.8
- @verdaccio/middleware@7.0.0-next-7.8
- @verdaccio/store@7.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8
- @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/config@7.0.0-next-7.7
- @verdaccio/auth@7.0.0-next-7.7
- @verdaccio/tarball@12.0.0-next-7.7
- @verdaccio/url@12.0.0-next-7.7
- @verdaccio/loaders@7.0.0-next-7.7
- @verdaccio/middleware@7.0.0-next-7.7
- @verdaccio/store@7.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7
- @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- Updated dependencies [e14b064]
- Updated dependencies [4d96324]
  - @verdaccio/store@7.0.0-next.6
  - @verdaccio/tarball@12.0.0-next.6
  - @verdaccio/config@7.0.0-next.6
  - @verdaccio/auth@7.0.0-next.6
  - @verdaccio/loaders@7.0.0-next.6
  - @verdaccio/middleware@7.0.0-next.6
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/url@12.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6
  - @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/middleware@7.0.0-next.5
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/url@12.0.0-next.5
  - @verdaccio/config@7.0.0-next.5
  - @verdaccio/auth@7.0.0-next.5
  - @verdaccio/store@7.0.0-next.5
  - @verdaccio/tarball@12.0.0-next.5
  - @verdaccio/loaders@7.0.0-next.5
  - @verdaccio/logger@7.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/auth@7.0.0-next.4
- @verdaccio/core@7.0.0-next.4
- @verdaccio/config@7.0.0-next.4
- @verdaccio/tarball@12.0.0-next.4
- @verdaccio/url@12.0.0-next.4
- @verdaccio/loaders@7.0.0-next.4
- @verdaccio/middleware@7.0.0-next.4
- @verdaccio/store@7.0.0-next.4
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
  - @verdaccio/middleware@7.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3
  - @verdaccio/auth@7.0.0-next.3
  - @verdaccio/loaders@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next.3
  - @verdaccio/store@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/config@7.0.0-next.2
- @verdaccio/auth@7.0.0-next.2
- @verdaccio/tarball@12.0.0-next.2
- @verdaccio/url@12.0.0-next.2
- @verdaccio/loaders@7.0.0-next.2
- @verdaccio/middleware@7.0.0-next.2
- @verdaccio/store@7.0.0-next.2
- @verdaccio/utils@7.0.0-next.2
- @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/config@7.0.0-next.1
- @verdaccio/auth@7.0.0-next.1
- @verdaccio/tarball@12.0.0-next.1
- @verdaccio/url@12.0.0-next.1
- @verdaccio/loaders@7.0.0-next.1
- @verdaccio/middleware@7.0.0-next.1
- @verdaccio/store@7.0.0-next.1
- @verdaccio/utils@7.0.0-next.1
- @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/auth@7.0.0-next.0
  - @verdaccio/config@7.0.0-next.0
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/tarball@12.0.0-next.0
  - @verdaccio/url@12.0.0-next.0
  - @verdaccio/loaders@7.0.0-next.0
  - @verdaccio/logger@7.0.0-next.0
  - @verdaccio/middleware@7.0.0-next.0
  - @verdaccio/store@7.0.0-next.0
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

- 000d43746: feat: upgrade to material ui 5
- 558d78f32: feat: flexible user interface generator

  **breaking change**

  The UI does not provide a pre-generated `index.html`, instead the server generates
  the body of the web application based in few parameters:

  - Webpack manifest
  - User configuration details

  It allows inject html tags, javascript and new CSS to make the page even more flexible.

  ### Web new properties for dynamic template

  The new set of properties are made in order allow inject _html_ and _JavaScript_ scripts within the template. This
  might be useful for scenarios like Google Analytics scripts or custom html in any part of the body.

  - metaScripts: html injected before close the `head` element.
  - scriptsBodyAfter: html injected before close the `body` element.
  - bodyAfter: html injected after _verdaccio_ JS scripts.

  ```yaml
  web:
    scriptsBodyAfter:
      - '<script type="text/javascript" src="https://my.company.com/customJS.min.js"></script>'
    metaScripts:
      - '<script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>'
      - '<script type="text/javascript" src="https://browser.sentry-cdn.com/5.15.5/bundle.min.js"></script>'
      - '<meta name="robots" content="noindex" />'
    bodyBefore:
      - '<div id="myId">html before webpack scripts</div>'
    bodyAfter:
      - '<div id="myId">html after webpack scripts</div>'
  ```

  ### UI plugin changes

  - `index.html` is not longer used, template is generated based on `manifest.json` generated by webpack.
  - Plugin must export:
    - the manifest file.
    - the manifest files: matcher (array of id that generates required scripts to run the ui)
    - static path: The absolute path where the files are located in `node_modules`

  ```
  exports.staticPath = path.join(__dirname, 'static');
  exports.manifest = require('./static/manifest.json');
  exports.manifestFiles = {
    js: ['runtime.js', 'vendors.js', 'main.js'],
    css: [],
    ico: 'favicon.ico',
  };
  ```

  - Remove font files
  - CSS is inline on JS (this will help with #2046)

  ### Docker v5 Examples

  - Move all current examples to v4 folder
  - Remove any v3 example
  - Create v5 folder with Nginx Example

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1523
  https://github.com/verdaccio/verdaccio/issues/1297
  https://github.com/verdaccio/verdaccio/issues/1593
  https://github.com/verdaccio/verdaccio/discussions/1539
  https://github.com/verdaccio/website/issues/264
  https://github.com/verdaccio/verdaccio/issues/1565
  https://github.com/verdaccio/verdaccio/issues/1251
  https://github.com/verdaccio/verdaccio/issues/2029
  https://github.com/verdaccio/docker-examples/issues/29

- 781ac9ac2: fix package configuration issues

### Minor Changes

- 0da7031e7: allow disable login on ui and endpoints

  To be able disable the login, set `login: false`, anything else would enable login. This flag will disable access via UI and web endpoints.

  ```yml
  web:
    title: verdaccio
    login: false
  ```

- a1986e098: feat: expose middleware utils
- 24b9be020: refactor: improve docker image build with strict dependencies and prod build
- 631abe1ac: feat: refactor logger
- a23628be9: feat: parse and sanitize on ui
- 048ac95e8: feat: align with v5 ui endpoints and ui small bugfix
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

- 62c24b632: feat: add passwordValidationRegex property
- d08fe29d9: feat(web): add a config item to web，let the developer can select whet……her enable the html cache
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

- f86c31ed0: feat: migrate web sidebar endpoint to fastify

  reuse utils methods between packages

- 20c9e43ed: dist tags Implementation on Fastify
- 4b29d715b: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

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
- aecbd226d: web: allow ui hide package managers on sidebar

  If there is a package manager of preference over others, you can define the package managers to be displayed on the detail page and sidebar, just define in the `config.yaml` and web section the list of package managers to be displayed.

  ```
  web:
    title: Verdaccio
    sort_packages: asc
    primary_color: #cccccc
    pkgManagers:
      - pnpm
      - yarn
      # - npm
  ```

  To disable all package managers, just define empty:

  ```
  web:
    title: Verdaccio
    sort_packages: asc
    primary_color: #cccccc
    pkgManagers:
  ```

  and the section would be hidden.

### Patch Changes

- 702d5c497: Fix the password validation logic for the `/reset_password` route to ensure that the password is only reset if it is valid.
- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- 1d1112805: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
- a828a5f6c: fix: #3174 set correctly ui values to html render
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 4fc21146a: fix: missing logo on header
- 34f0f1101: Enable prerelease mode with **changesets**
- 5ddfa5264: Fix the search by exact name of the package

  Full package name queries was not finding anithing. It was happening
  becouse of stemmer of [lunr.js](https://lunrjs.com/).

  To fix this, the stemmer of [lunr.js](https://lunrjs.com/) was removed from search pipeline.

- 0a6412ca9: refactor: got instead undici
- b4cc80017: fix: improve abort request search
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
- Updated dependencies [9943e2b18]
- Updated dependencies [ae93e039d]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [e75c0a3b9]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [1d1112805]
- Updated dependencies [631abe1ac]
- Updated dependencies [9718e0330]
- Updated dependencies [7ef599cc4]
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
- Updated dependencies [31d661c7b]
- Updated dependencies [648575aa4]
- Updated dependencies [b61f762d6]
- Updated dependencies [4fc21146a]
- Updated dependencies [d43894e8f]
- Updated dependencies [154b2ecd3]
- Updated dependencies [061bfcc8d]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [5ddfa5264]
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
- Updated dependencies [aeff267d9]
- Updated dependencies [20c9e43ed]
- Updated dependencies [b3e8438f6]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [37274e4c8]
- Updated dependencies [fa274ee44]
- Updated dependencies [8f43bf17d]
- Updated dependencies [45c03819e]
- Updated dependencies [b849128de]
  - @verdaccio/auth@6.0.0
  - @verdaccio/config@6.0.0
  - @verdaccio/core@6.0.0
  - @verdaccio/tarball@11.0.0
  - @verdaccio/url@11.0.0
  - @verdaccio/loaders@6.0.0
  - @verdaccio/logger@6.0.0
  - @verdaccio/middleware@6.0.0
  - @verdaccio/store@6.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.63

### Patch Changes

- @verdaccio/store@6.0.0-6-next.56
- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/config@6.0.0-6-next.76
- @verdaccio/auth@6.0.0-6-next.55
- @verdaccio/tarball@11.0.0-6-next.45
- @verdaccio/url@11.0.0-6-next.42
- @verdaccio/loaders@6.0.0-6-next.45
- @verdaccio/middleware@6.0.0-6-next.55
- @verdaccio/utils@6.0.0-6-next.44
- @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.62

### Patch Changes

- 0a6412ca9: refactor: got instead undici
- Updated dependencies [0a6412ca9]
- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/store@6.0.0-6-next.55
  - @verdaccio/auth@6.0.0-6-next.54
  - @verdaccio/config@6.0.0-6-next.75
  - @verdaccio/tarball@11.0.0-6-next.44
  - @verdaccio/url@11.0.0-6-next.41
  - @verdaccio/loaders@6.0.0-6-next.44
  - @verdaccio/middleware@6.0.0-6-next.54
  - @verdaccio/utils@6.0.0-6-next.43
  - @verdaccio/logger@6.0.0-6-next.43

## 6.0.0-6-next.61

### Patch Changes

- Updated dependencies [ae93e039d]
  - @verdaccio/middleware@6.0.0-6-next.53
  - @verdaccio/core@6.0.0-6-next.74
  - @verdaccio/config@6.0.0-6-next.74
  - @verdaccio/auth@6.0.0-6-next.53
  - @verdaccio/tarball@11.0.0-6-next.43
  - @verdaccio/url@11.0.0-6-next.40
  - @verdaccio/loaders@6.0.0-6-next.43
  - @verdaccio/store@6.0.0-6-next.54
  - @verdaccio/utils@6.0.0-6-next.42
  - @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.60

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/middleware@6.0.0-6-next.52
  - @verdaccio/auth@6.0.0-6-next.52
  - @verdaccio/config@6.0.0-6-next.73
  - @verdaccio/tarball@11.0.0-6-next.42
  - @verdaccio/url@11.0.0-6-next.39
  - @verdaccio/loaders@6.0.0-6-next.42
  - @verdaccio/store@6.0.0-6-next.53
  - @verdaccio/utils@6.0.0-6-next.41
  - @verdaccio/logger@6.0.0-6-next.41

## 6.0.0-6-next.59

### Patch Changes

- 702d5c497: Fix the password validation logic for the `/reset_password` route to ensure that the password is only reset if it is valid.
  - @verdaccio/core@6.0.0-6-next.72
  - @verdaccio/config@6.0.0-6-next.72
  - @verdaccio/auth@6.0.0-6-next.51
  - @verdaccio/tarball@11.0.0-6-next.41
  - @verdaccio/url@11.0.0-6-next.38
  - @verdaccio/loaders@6.0.0-6-next.41
  - @verdaccio/middleware@6.0.0-6-next.51
  - @verdaccio/store@6.0.0-6-next.52
  - @verdaccio/utils@6.0.0-6-next.40
  - @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.58

### Patch Changes

- Updated dependencies [679c19c1b]
  - @verdaccio/config@6.0.0-6-next.71
  - @verdaccio/auth@6.0.0-6-next.50
  - @verdaccio/loaders@6.0.0-6-next.40
  - @verdaccio/middleware@6.0.0-6-next.50
  - @verdaccio/store@6.0.0-6-next.51
  - @verdaccio/logger@6.0.0-6-next.39
  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/tarball@11.0.0-6-next.40
  - @verdaccio/url@11.0.0-6-next.37
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.57

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38
- @verdaccio/auth@6.0.0-6-next.49
- @verdaccio/loaders@6.0.0-6-next.39
- @verdaccio/middleware@6.0.0-6-next.49
- @verdaccio/store@6.0.0-6-next.50
- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/config@6.0.0-6-next.70
- @verdaccio/tarball@11.0.0-6-next.39
- @verdaccio/url@11.0.0-6-next.36
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.56

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/auth@6.0.0-6-next.48
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/config@6.0.0-6-next.69
  - @verdaccio/tarball@11.0.0-6-next.38
  - @verdaccio/url@11.0.0-6-next.35
  - @verdaccio/loaders@6.0.0-6-next.38
  - @verdaccio/middleware@6.0.0-6-next.48
  - @verdaccio/store@6.0.0-6-next.49
  - @verdaccio/utils@6.0.0-6-next.37
  - @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.55

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.47
- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/config@6.0.0-6-next.68
- @verdaccio/tarball@11.0.0-6-next.37
- @verdaccio/url@11.0.0-6-next.34
- @verdaccio/loaders@6.0.0-6-next.37
- @verdaccio/middleware@6.0.0-6-next.47
- @verdaccio/store@6.0.0-6-next.48
- @verdaccio/utils@6.0.0-6-next.36
- @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.54

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/config@6.0.0-6-next.67
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/store@6.0.0-6-next.47
  - @verdaccio/auth@6.0.0-6-next.46
  - @verdaccio/loaders@6.0.0-6-next.36
  - @verdaccio/middleware@6.0.0-6-next.46
  - @verdaccio/tarball@11.0.0-6-next.36
  - @verdaccio/url@11.0.0-6-next.33
  - @verdaccio/utils@6.0.0-6-next.35
  - @verdaccio/logger@6.0.0-6-next.35

## 6.0.0-6-next.53

### Patch Changes

- Updated dependencies [7ef599cc]
  - @verdaccio/middleware@6.0.0-6-next.45
  - @verdaccio/auth@6.0.0-6-next.45
  - @verdaccio/core@6.0.0-6-next.66
  - @verdaccio/tarball@11.0.0-6-next.35
  - @verdaccio/url@11.0.0-6-next.32
  - @verdaccio/loaders@6.0.0-6-next.35
  - @verdaccio/logger@6.0.0-6-next.34
  - @verdaccio/store@6.0.0-6-next.46
  - @verdaccio/config@6.0.0-6-next.66
  - @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.52

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/auth@6.0.0-6-next.44
  - @verdaccio/config@6.0.0-6-next.65
  - @verdaccio/tarball@11.0.0-6-next.34
  - @verdaccio/url@11.0.0-6-next.31
  - @verdaccio/loaders@6.0.0-6-next.34
  - @verdaccio/middleware@6.0.0-6-next.44
  - @verdaccio/store@6.0.0-6-next.45
  - @verdaccio/utils@6.0.0-6-next.33
  - @verdaccio/logger@6.0.0-6-next.33

## 6.0.0-6-next.51

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/auth@6.0.0-6-next.43
  - @verdaccio/config@6.0.0-6-next.64
  - @verdaccio/tarball@11.0.0-6-next.33
  - @verdaccio/url@11.0.0-6-next.30
  - @verdaccio/loaders@6.0.0-6-next.33
  - @verdaccio/middleware@6.0.0-6-next.43
  - @verdaccio/store@6.0.0-6-next.44
  - @verdaccio/utils@6.0.0-6-next.32
  - @verdaccio/logger@6.0.0-6-next.32

## 6.0.0-6-next.50

### Patch Changes

- Updated dependencies [ddb6a223]
- Updated dependencies [dc571aab]
  - @verdaccio/auth@6.0.0-6-next.42
  - @verdaccio/config@6.0.0-6-next.63
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/loaders@6.0.0-6-next.32
  - @verdaccio/middleware@6.0.0-6-next.42
  - @verdaccio/store@6.0.0-6-next.43
  - @verdaccio/tarball@11.0.0-6-next.32
  - @verdaccio/url@11.0.0-6-next.29
  - @verdaccio/utils@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.49

### Major Changes

- 781ac9ac: fix package configuration issues

### Patch Changes

- 4fc21146: fix: missing logo on header
- Updated dependencies [4fc21146]
- Updated dependencies [378e907d]
  - @verdaccio/middleware@6.0.0-6-next.41
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/auth@6.0.0-6-next.41
  - @verdaccio/tarball@11.0.0-6-next.31
  - @verdaccio/url@11.0.0-6-next.28
  - @verdaccio/loaders@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.30
  - @verdaccio/store@6.0.0-6-next.42
  - @verdaccio/config@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.48

### Patch Changes

- Updated dependencies [d167f92e]
  - @verdaccio/config@6.0.0-6-next.61
  - @verdaccio/auth@6.0.0-6-next.40
  - @verdaccio/loaders@6.0.0-6-next.30
  - @verdaccio/middleware@6.0.0-6-next.40
  - @verdaccio/store@6.0.0-6-next.41
  - @verdaccio/core@6.0.0-6-next.61
  - @verdaccio/tarball@11.0.0-6-next.30
  - @verdaccio/url@11.0.0-6-next.27
  - @verdaccio/utils@6.0.0-6-next.29
  - @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.47

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- Updated dependencies [45c03819]
  - @verdaccio/config@6.0.0-6-next.60
  - @verdaccio/middleware@6.0.0-6-next.39
  - @verdaccio/store@6.0.0-6-next.40
  - @verdaccio/auth@6.0.0-6-next.39
  - @verdaccio/loaders@6.0.0-6-next.29
  - @verdaccio/core@6.0.0-6-next.60
  - @verdaccio/tarball@11.0.0-6-next.29
  - @verdaccio/url@11.0.0-6-next.26
  - @verdaccio/logger@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.46

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27
  - @verdaccio/middleware@6.0.0-6-next.38
  - @verdaccio/auth@6.0.0-6-next.38
  - @verdaccio/loaders@6.0.0-6-next.28
  - @verdaccio/store@6.0.0-6-next.39
  - @verdaccio/core@6.0.0-6-next.59
  - @verdaccio/config@6.0.0-6-next.59
  - @verdaccio/tarball@11.0.0-6-next.28
  - @verdaccio/url@11.0.0-6-next.25
  - @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.45

### Patch Changes

- Updated dependencies [fa274ee4]
  - @verdaccio/middleware@6.0.0-6-next.37
  - @verdaccio/core@6.0.0-6-next.58
  - @verdaccio/config@6.0.0-6-next.58
  - @verdaccio/auth@6.0.0-6-next.37
  - @verdaccio/tarball@11.0.0-6-next.27
  - @verdaccio/url@11.0.0-6-next.24
  - @verdaccio/loaders@6.0.0-6-next.27
  - @verdaccio/store@6.0.0-6-next.38
  - @verdaccio/utils@6.0.0-6-next.26
  - @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.44

### Patch Changes

- Updated dependencies [9943e2b1]
  - @verdaccio/middleware@6.0.0-6-next.36
  - @verdaccio/store@6.0.0-6-next.37
  - @verdaccio/core@6.0.0-6-next.57
  - @verdaccio/config@6.0.0-6-next.57
  - @verdaccio/auth@6.0.0-6-next.36
  - @verdaccio/tarball@11.0.0-6-next.26
  - @verdaccio/url@11.0.0-6-next.23
  - @verdaccio/loaders@6.0.0-6-next.26
  - @verdaccio/logger@6.0.0-6-next.25
  - @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.43

### Minor Changes

- a1986e09: feat: expose middleware utils

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/middleware@6.0.0-6-next.35
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/auth@6.0.0-6-next.35
  - @verdaccio/config@6.0.0-6-next.56
  - @verdaccio/tarball@11.0.0-6-next.25
  - @verdaccio/store@6.0.0-6-next.36
  - @verdaccio/loaders@6.0.0-6-next.25
  - @verdaccio/core@6.0.0-6-next.56
  - @verdaccio/url@11.0.0-6-next.22
  - @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.42

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/config@6.0.0-6-next.55
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/tarball@11.0.0-6-next.24
  - @verdaccio/url@11.0.0-6-next.21
  - @verdaccio/store@6.0.0-6-next.35
  - @verdaccio/utils@6.0.0-6-next.23
  - @verdaccio/auth@6.0.0-6-next.34
  - @verdaccio/loaders@6.0.0-6-next.24
  - @verdaccio/logger@6.0.0-6-next.23
  - @verdaccio/middleware@6.0.0-6-next.34

## 6.0.0-6-next.41

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/config@6.0.0-6-next.54
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/tarball@11.0.0-6-next.23
  - @verdaccio/url@11.0.0-6-next.20
  - @verdaccio/loaders@6.0.0-6-next.23
  - @verdaccio/logger@6.0.0-6-next.22
  - @verdaccio/utils@6.0.0-6-next.22
  - @verdaccio/auth@6.0.0-6-next.33
  - @verdaccio/store@6.0.0-6-next.34
  - @verdaccio/middleware@6.0.0-6-next.33

## 6.0.0-6-next.40

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.32
- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/tarball@11.0.0-6-next.22
- @verdaccio/url@11.0.0-6-next.19
- @verdaccio/loaders@6.0.0-6-next.22
- @verdaccio/logger@6.0.0-6-next.21
- @verdaccio/store@6.0.0-6-next.33
- @verdaccio/config@6.0.0-6-next.53
- @verdaccio/middleware@6.0.0-6-next.32
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.39

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/config@6.0.0-6-next.52
- @verdaccio/auth@6.0.0-6-next.31
- @verdaccio/tarball@11.0.0-6-next.21
- @verdaccio/url@11.0.0-6-next.18
- @verdaccio/loaders@6.0.0-6-next.21
- @verdaccio/logger@6.0.0-6-next.20
- @verdaccio/middleware@6.0.0-6-next.31
- @verdaccio/store@6.0.0-6-next.32
- @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.38

### Minor Changes

- a23628be: feat: parse and sanitize on ui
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
  - @verdaccio/auth@6.0.0-6-next.30
  - @verdaccio/config@6.0.0-6-next.51
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/url@11.0.0-6-next.17
  - @verdaccio/middleware@6.0.0-6-next.30
  - @verdaccio/loaders@6.0.0-6-next.20
  - @verdaccio/store@6.0.0-6-next.31
  - @verdaccio/tarball@11.0.0-6-next.20
  - @verdaccio/logger@6.0.0-6-next.19
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.37

### Patch Changes

- b4cc8001: fix: improve abort request search
  - @verdaccio/core@6.0.0-6-next.50
  - @verdaccio/config@6.0.0-6-next.50
  - @verdaccio/auth@6.0.0-6-next.29
  - @verdaccio/tarball@11.0.0-6-next.19
  - @verdaccio/url@11.0.0-6-next.16
  - @verdaccio/loaders@6.0.0-6-next.19
  - @verdaccio/logger@6.0.0-6-next.18
  - @verdaccio/middleware@6.0.0-6-next.29
  - @verdaccio/store@6.0.0-6-next.30
  - @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.36

### Patch Changes

- Updated dependencies [ce013d2f]
  - @verdaccio/url@11.0.0-6-next.15
  - @verdaccio/store@6.0.0-6-next.29
  - @verdaccio/tarball@11.0.0-6-next.18
  - @verdaccio/core@6.0.0-6-next.49
  - @verdaccio/config@6.0.0-6-next.49
  - @verdaccio/auth@6.0.0-6-next.28
  - @verdaccio/loaders@6.0.0-6-next.18
  - @verdaccio/logger@6.0.0-6-next.17
  - @verdaccio/middleware@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.35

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
- Updated dependencies [9fc2e796]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/store@6.0.0-6-next.28
  - @verdaccio/auth@6.0.0-6-next.27
  - @verdaccio/config@6.0.0-6-next.48
  - @verdaccio/loaders@6.0.0-6-next.17
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/tarball@11.0.0-6-next.17
  - @verdaccio/url@11.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.16
  - @verdaccio/middleware@6.0.0-6-next.27
  - @verdaccio/readme@11.0.0-6-next.6

## 6.0.0-6-next.34

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/config@6.0.0-6-next.47
- @verdaccio/auth@6.0.0-6-next.26
- @verdaccio/tarball@11.0.0-6-next.16
- @verdaccio/url@11.0.0-6-next.13
- @verdaccio/loaders@6.0.0-6-next.16
- @verdaccio/logger@6.0.0-6-next.15
- @verdaccio/middleware@6.0.0-6-next.26
- @verdaccio/store@6.0.0-6-next.27
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/store@6.0.0-6-next.26
  - @verdaccio/auth@6.0.0-6-next.25
  - @verdaccio/config@6.0.0-6-next.17
  - @verdaccio/tarball@11.0.0-6-next.15
  - @verdaccio/url@11.0.0-6-next.12
  - @verdaccio/loaders@6.0.0-6-next.15
  - @verdaccio/logger@6.0.0-6-next.14
  - @verdaccio/middleware@6.0.0-6-next.25
  - @verdaccio/utils@6.0.0-6-next.14
  - @verdaccio/readme@11.0.0-6-next.6

## 6.0.0-6-next.32

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/auth@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/readme@11.0.0-6-next.6
  - @verdaccio/tarball@11.0.0-6-next.14
  - @verdaccio/url@11.0.0-6-next.11
  - @verdaccio/loaders@6.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.13
  - @verdaccio/store@6.0.0-6-next.25
  - @verdaccio/middleware@6.0.0-6-next.24
  - @verdaccio/config@6.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.13

## 6.0.0-6-next.31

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
  - @verdaccio/store@6.0.0-6-next.24
  - @verdaccio/auth@6.0.0-6-next.23
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/readme@11.0.0-6-next.5
  - @verdaccio/tarball@11.0.0-6-next.13
  - @verdaccio/url@11.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.13
  - @verdaccio/logger@6.0.0-6-next.12

## 6.0.0-6-next.30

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
  - @verdaccio/auth@6.0.0-6-next.23
  - @verdaccio/config@6.0.0-6-next.15
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/readme@11.0.0-6-next.5
  - @verdaccio/tarball@11.0.0-6-next.13
  - @verdaccio/url@11.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.13
  - @verdaccio/logger@6.0.0-6-next.12
  - @verdaccio/middleware@6.0.0-6-next.23
  - @verdaccio/store@6.0.0-6-next.23
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.29

### Patch Changes

- a828a5f6: fix: #3174 set correctly ui values to html render
  - @verdaccio/store@6.0.0-6-next.22

## 6.0.0-6-next.28

### Minor Changes

- d08fe29d: feat(web): add a config item to web，let the developer can select whet……her enable the html cache

### Patch Changes

- Updated dependencies [d43894e8]
- Updated dependencies [d08fe29d]
  - @verdaccio/config@6.0.0-6-next.14
  - @verdaccio/auth@6.0.0-6-next.22
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/store@6.0.0-6-next.22
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/readme@11.0.0-6-next.4
  - @verdaccio/tarball@11.0.0-6-next.12
  - @verdaccio/url@11.0.0-6-next.9
  - @verdaccio/logger@6.0.0-6-next.11
  - @verdaccio/middleware@6.0.0-6-next.22

## 6.0.0-6-next.27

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
  - @verdaccio/config@6.0.0-6-next.13
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11
  - @verdaccio/store@6.0.0-6-next.21
  - @verdaccio/auth@6.0.0-6-next.21
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/tarball@11.0.0-6-next.12
  - @verdaccio/url@11.0.0-6-next.9
  - @verdaccio/middleware@6.0.0-6-next.21
  - @verdaccio/utils@6.0.0-6-next.11
  - @verdaccio/readme@11.0.0-6-next.4

## 6.0.0-6-next.26

### Patch Changes

- Updated dependencies [31d661c7]
  - @verdaccio/loaders@6.0.0-6-next.11
  - @verdaccio/auth@6.0.0-6-next.20
  - @verdaccio/store@6.0.0-6-next.20
  - @verdaccio/middleware@6.0.0-6-next.20

## 6.0.0-6-next.25

### Patch Changes

- Updated dependencies [aeff267d]
  - @verdaccio/auth@6.0.0-6-next.19
  - @verdaccio/middleware@6.0.0-6-next.19

## 6.0.0-6-next.24

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10
  - @verdaccio/auth@6.0.0-6-next.18
  - @verdaccio/loaders@6.0.0-6-next.10
  - @verdaccio/middleware@6.0.0-6-next.18
  - @verdaccio/store@6.0.0-6-next.19

## 6.0.0-6-next.23

### Minor Changes

- 048ac95e: feat: align with v5 ui endpoints and ui small bugfix

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9
  - @verdaccio/auth@6.0.0-6-next.17
  - @verdaccio/loaders@6.0.0-6-next.9
  - @verdaccio/middleware@6.0.0-6-next.17
  - @verdaccio/store@6.0.0-6-next.18

## 6.0.0-6-next.22

### Major Changes

- 000d4374: feat: upgrade to material ui 5

### Minor Changes

- 24b9be02: refactor: improve docker image build with strict dependencies and prod build

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
- Updated dependencies [b13a3fef]
  - @verdaccio/tarball@11.0.0-6-next.11
  - @verdaccio/store@6.0.0-6-next.17
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/middleware@6.0.0-6-next.16
  - @verdaccio/logger@6.0.0-6-next.8
  - @verdaccio/auth@6.0.0-6-next.16
  - @verdaccio/config@6.0.0-6-next.12
  - @verdaccio/url@11.0.0-6-next.8
  - @verdaccio/loaders@6.0.0-6-next.8
  - @verdaccio/readme@11.0.0-6-next.4

## 6.0.0-6-next.21

### Minor Changes

- f86c31ed: feat: migrate web sidebar endpoint to fastify

  reuse utils methods between packages

- 20c9e43e: dist tags Implementation on Fastify

### Patch Changes

- Updated dependencies [f86c31ed]
- Updated dependencies [20c9e43e]
  - @verdaccio/store@6.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.9
  - @verdaccio/auth@6.0.0-6-next.15
  - @verdaccio/config@6.0.0-6-next.11
  - @verdaccio/tarball@11.0.0-6-next.10
  - @verdaccio/middleware@6.0.0-6-next.15
  - @verdaccio/loaders@6.0.0-6-next.7

## 6.0.0-6-next.20

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/logger@6.0.0-6-next.7
  - @verdaccio/auth@6.0.0-6-next.14
  - @verdaccio/config@6.0.0-6-next.10
  - @verdaccio/tarball@11.0.0-6-next.9
  - @verdaccio/url@11.0.0-6-next.7
  - @verdaccio/loaders@6.0.0-6-next.7
  - @verdaccio/middleware@6.0.0-6-next.14
  - @verdaccio/store@6.0.0-6-next.15
  - @verdaccio/utils@6.0.0-6-next.8

## 6.0.0-6-next.19

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [b702ea36]
- Updated dependencies [154b2ecd]
  - @verdaccio/auth@6.0.0-6-next.13
  - @verdaccio/config@6.0.0-6-next.9
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/readme@11.0.0-6-next.4
  - @verdaccio/tarball@11.0.0-6-next.8
  - @verdaccio/url@11.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.6
  - @verdaccio/logger@6.0.0-6-next.6
  - @verdaccio/middleware@6.0.0-6-next.13
  - @verdaccio/store@6.0.0-6-next.14
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5
  - @verdaccio/auth@6.0.0-6-next.12
  - @verdaccio/loaders@6.0.0-6-next.5
  - @verdaccio/middleware@6.0.0-6-next.12
  - @verdaccio/store@6.0.0-6-next.13

## 6.0.0-6-next.17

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
  - @verdaccio/auth@6.0.0-6-next.11
  - @verdaccio/config@6.0.0-6-next.8
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/store@6.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/middleware@6.0.0-6-next.11
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/tarball@11.0.0-6-next.7
  - @verdaccio/url@11.0.0-6-next.5
  - @verdaccio/readme@11.0.0-alpha.3
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.16

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.10
- @verdaccio/store@6.0.0-6-next.11
- @verdaccio/loaders@6.0.0-6-next.4
- @verdaccio/middleware@6.0.0-6-next.10

## 6.0.0-6-next.15

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5
  - @verdaccio/auth@6.0.0-6-next.9
  - @verdaccio/config@6.0.0-6-next.7
  - @verdaccio/tarball@11.0.0-6-next.6
  - @verdaccio/middleware@6.0.0-6-next.9
  - @verdaccio/store@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.14

### Patch Changes

- 5ddfa526: Fix the search by exact name of the package

  Full package name queries was not finding anithing. It was happening
  becouse of stemmer of [lunr.js](https://lunrjs.com/).

  To fix this, the stemmer of [lunr.js](https://lunrjs.com/) was removed from search pipeline.

- Updated dependencies [5ddfa526]
  - @verdaccio/store@6.0.0-6-next.9

## 6.0.0-6-next.13

### Minor Changes

- 0da7031e: allow disable login on ui and endpoints

  To be able disable the login, set `login: false`, anything else would enable login. This flag will disable access via UI and web endpoints.

  ```yml
  web:
    title: verdaccio
    login: false
  ```

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.8
- @verdaccio/readme@11.0.0-alpha.3
- @verdaccio/tarball@11.0.0-6-next.5
- @verdaccio/url@11.0.0-6-next.4
- @verdaccio/loaders@6.0.0-6-next.4
- @verdaccio/logger@6.0.0-6-next.4
- @verdaccio/store@6.0.0-6-next.8

## 6.0.0-6-next.12

### Minor Changes

- aecbd226: web: allow ui hide package managers on sidebar

  If there is a package manager of preference over others, you can define the package managers to be displayed on the detail page and sidebar, just define in the `config.yaml` and web section the list of package managers to be displayed.

  ```
  web:
    title: Verdaccio
    sort_packages: asc
    primary_color: #cccccc
    pkgManagers:
      - pnpm
      - yarn
      # - npm
  ```

  To disable all package managers, just define empty:

  ```
  web:
    title: Verdaccio
    sort_packages: asc
    primary_color: #cccccc
    pkgManagers:
  ```

  and the section would be hidden.

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.8
- @verdaccio/readme@11.0.0-alpha.3
- @verdaccio/tarball@11.0.0-6-next.5
- @verdaccio/url@11.0.0-6-next.4
- @verdaccio/loaders@6.0.0-6-next.4
- @verdaccio/logger@6.0.0-6-next.4
- @verdaccio/store@6.0.0-6-next.8

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [1b217fd3]
  - @verdaccio/config@6.0.0-6-next.6
  - @verdaccio/auth@6.0.0-6-next.8
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/store@6.0.0-6-next.8
  - @verdaccio/middleware@6.0.0-6-next.8

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [1810ed0d]
- Updated dependencies [648575aa]
  - @verdaccio/config@6.0.0-6-next.5
  - @verdaccio/tarball@11.0.0-6-next.5
  - @verdaccio/utils@6.0.0-6-next.4
  - @verdaccio/auth@6.0.0-6-next.7
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/store@6.0.0-6-next.7
  - @verdaccio/middleware@6.0.0-6-next.7

## 6.0.0-6-next.9

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/config@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/auth@6.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4
  - @verdaccio/store@6.0.0-6-next.6
  - @verdaccio/readme@11.0.0-alpha.3
  - @verdaccio/tarball@11.0.0-6-next.4
  - @verdaccio/url@11.0.0-6-next.4
  - @verdaccio/middleware@6.0.0-6-next.6

## 6.0.0-6-next.8

### Patch Changes

- Updated dependencies [cb2281a5]
  - @verdaccio/url@11.0.0-6-next.4
  - @verdaccio/store@6.0.0-6-next.5
  - @verdaccio/tarball@11.0.0-6-next.4

## 5.0.0-alpha.7

### Major Changes

- e0b7c4ff: feat: flexible user interface generator

  **breaking change**

  The UI does not provide a pre-generated `index.html`, instead the server generates
  the body of the web application based in few parameters:

  - Webpack manifest
  - User configuration details

  It allows inject html tags, javascript and new CSS to make the page even more flexible.

  ### Web new properties for dynamic template

  The new set of properties are made in order allow inject _html_ and _JavaScript_ scripts within the template. This
  might be useful for scenarios like Google Analytics scripts or custom html in any part of the body.

  - metaScripts: html injected before close the `head` element.
  - scriptsBodyAfter: html injected before close the `body` element.
  - bodyAfter: html injected after _verdaccio_ JS scripts.

  ```yaml
  web:
    scriptsBodyAfter:
      - '<script type="text/javascript" src="https://my.company.com/customJS.min.js"></script>'
    metaScripts:
      - '<script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>'
      - '<script type="text/javascript" src="https://browser.sentry-cdn.com/5.15.5/bundle.min.js"></script>'
      - '<meta name="robots" content="noindex" />'
    bodyBefore:
      - '<div id="myId">html before webpack scripts</div>'
    bodyAfter:
      - '<div id="myId">html after webpack scripts</div>'
  ```

  ### UI plugin changes

  - `index.html` is not longer used, template is generated based on `manifest.json` generated by webpack.
  - Plugin must export:
    - the manifest file.
    - the manifest files: matcher (array of id that generates required scripts to run the ui)
    - static path: The absolute path where the files are located in `node_modules`

  ```
  exports.staticPath = path.join(__dirname, 'static');
  exports.manifest = require('./static/manifest.json');
  exports.manifestFiles = {
    js: ['runtime.js', 'vendors.js', 'main.js'],
    css: [],
    ico: 'favicon.ico',
  };
  ```

  - Remove font files
  - CSS is inline on JS (this will help with #2046)

  ### Docker v5 Examples

  - Move all current examples to v4 folder
  - Remove any v3 example
  - Create v5 folder with Nginx Example

  #### Related tickets

  https://github.com/verdaccio/verdaccio/issues/1523
  https://github.com/verdaccio/verdaccio/issues/1297
  https://github.com/verdaccio/verdaccio/issues/1593
  https://github.com/verdaccio/verdaccio/discussions/1539
  https://github.com/verdaccio/website/issues/264
  https://github.com/verdaccio/verdaccio/issues/1565
  https://github.com/verdaccio/verdaccio/issues/1251
  https://github.com/verdaccio/verdaccio/issues/2029
  https://github.com/verdaccio/docker-examples/issues/29

## 5.0.0-alpha.6

### Patch Changes

- @verdaccio/auth@5.0.0-alpha.5
- @verdaccio/middleware@5.0.0-alpha.5

## 5.0.0-alpha.5

### Patch Changes

- Updated dependencies [f8a50baa]
  - @verdaccio/auth@5.0.0-alpha.4
  - @verdaccio/middleware@5.0.0-alpha.4

## 5.0.0-alpha.4

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/auth@5.0.0-alpha.3
  - @verdaccio/config@5.0.0-alpha.3
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/readme@10.0.0-alpha.3
  - @verdaccio/loaders@5.0.0-alpha.3
  - @verdaccio/logger@5.0.0-alpha.3
  - @verdaccio/middleware@5.0.0-alpha.3
  - @verdaccio/store@5.0.0-alpha.4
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
  - @verdaccio/auth@5.0.0-alpha.2
  - @verdaccio/config@5.0.0-alpha.2
  - @verdaccio/commons-api@10.0.0-alpha.2
  - @verdaccio/readme@10.0.0-alpha.2
  - @verdaccio/loaders@5.0.0-alpha.2
  - @verdaccio/logger@5.0.0-alpha.2
  - @verdaccio/middleware@5.0.0-alpha.2
  - @verdaccio/store@5.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.2

## 5.0.0-alpha.2

### Patch Changes

- @verdaccio/store@5.0.0-alpha.2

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

- 42024c34: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
- b57b4338: Enable prerelease mode with **changesets**
- Updated dependencies [d87fa026]
- Updated dependencies [42024c34]
- Updated dependencies [da1ee9c8]
- Updated dependencies [26b494cb]
- Updated dependencies [b57b4338]
- Updated dependencies [add778d5]
- Updated dependencies [31af0164]
  - @verdaccio/auth@5.0.0-alpha.1
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/readme@10.0.0-alpha.1
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/middleware@5.0.0-alpha.1
  - @verdaccio/store@5.0.0-alpha.1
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

- 42024c346: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
- b57b43388: Enable prerelease mode with **changesets**
- Updated dependencies [d87fa0268]
- Updated dependencies [42024c346]
- Updated dependencies [da1ee9c82]
- Updated dependencies [26b494cbd]
- Updated dependencies [b57b43388]
- Updated dependencies [add778d55]
- Updated dependencies [31af01641]
  - @verdaccio/auth@5.0.0-alpha.1
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/readme@10.0.0-alpha.0
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/middleware@5.0.0-alpha.1
  - @verdaccio/store@5.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1
