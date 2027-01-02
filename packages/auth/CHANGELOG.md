# @verdaccio/auth

## 9.0.0-next-9.54

### Patch Changes

- Updated dependencies [77c62a4]
- Updated dependencies [ce2504d]
- Updated dependencies [c60334b]
  - @verdaccio/core@9.0.0-next-9.54
  - verdaccio-htpasswd@14.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54
  - @verdaccio/loaders@9.0.0-next-9.54
  - @verdaccio/signature@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/core@9.0.0-next-9.53
  - @verdaccio/loaders@9.0.0-next-9.53
  - verdaccio-htpasswd@14.0.0-next-9.53
  - @verdaccio/signature@9.0.0-next-9.53

## 9.0.0-next-9.52

### Patch Changes

- d772453: Update the format of the default (legacy) API tokens.
  
  `npm login` and `npm token create` now create tokens in the new format, the same one that 6.x uses. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.
  
  Two-factor records are also saved in the new format when they change; existing ones are still read. Earlier versions do not read the new format: when several instances share the same storage, upgrade all of them.
- 2024fcb: Apply the settings of the tokens created with `npm token create` to the web endpoints too, the same way the registry API does. Web sessions and `npm login` tokens are not affected, and no configuration change is required.
- Updated dependencies [d772453]
  - @verdaccio/signature@9.0.0-next-9.52
  - @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/core@9.0.0-next-9.52
  - @verdaccio/loaders@9.0.0-next-9.52
  - verdaccio-htpasswd@14.0.0-next-9.52

## 9.0.0-next-9.51

### Patch Changes

- Updated dependencies [3ea6605]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/loaders@9.0.0-next-9.51
  - verdaccio-htpasswd@14.0.0-next-9.51
  - @verdaccio/signature@9.0.0-next-9.51
  - @verdaccio/core@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [00040af]
- Updated dependencies [9ada3b9]
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/core@9.0.0-next-9.50
  - @verdaccio/loaders@9.0.0-next-9.50
  - verdaccio-htpasswd@14.0.0-next-9.50
  - @verdaccio/signature@9.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/core@9.0.0-next-9.49
  - @verdaccio/loaders@9.0.0-next-9.49
  - verdaccio-htpasswd@14.0.0-next-9.49
  - @verdaccio/signature@9.0.0-next-9.49

## 9.0.0-next-9.48

### Patch Changes

- Updated dependencies [ad7c804]
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/loaders@9.0.0-next-9.48
  - verdaccio-htpasswd@14.0.0-next-9.48
  - @verdaccio/signature@9.0.0-next-9.48
  - @verdaccio/core@9.0.0-next-9.48

## 9.0.0-next-9.47

### Patch Changes

- @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/core@9.0.0-next-9.47
  - @verdaccio/loaders@9.0.0-next-9.47
  - verdaccio-htpasswd@14.0.0-next-9.47
  - @verdaccio/signature@9.0.0-next-9.47

## 9.0.0-next-9.46

### Patch Changes

- @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/core@9.0.0-next-9.46
  - @verdaccio/loaders@9.0.0-next-9.46
  - verdaccio-htpasswd@14.0.0-next-9.46
  - @verdaccio/signature@9.0.0-next-9.46

## 9.0.0-next-9.45

### Patch Changes

- verdaccio-htpasswd@14.0.0-next-9.45
  - @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/core@9.0.0-next-9.45
  - @verdaccio/loaders@9.0.0-next-9.45
  - @verdaccio/signature@9.0.0-next-9.45

## 9.0.0-next-9.44

### Patch Changes

- Updated dependencies [7f75311]
  - @verdaccio/config@9.0.0-next-9.44
  - @verdaccio/core@9.0.0-next-9.44
  - verdaccio-htpasswd@14.0.0-next-9.44
  - @verdaccio/signature@9.0.0-next-9.44
  - @verdaccio/loaders@9.0.0-next-9.44

## 9.0.0-next-9.43

### Patch Changes

- Updated dependencies [aeaf4d8]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/core@9.0.0-next-9.43
  - @verdaccio/loaders@9.0.0-next-9.43
  - verdaccio-htpasswd@14.0.0-next-9.43
  - @verdaccio/signature@9.0.0-next-9.43

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42
  - @verdaccio/loaders@9.0.0-next-9.42
  - verdaccio-htpasswd@14.0.0-next-9.42
  - @verdaccio/signature@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/core@9.0.0-next-9.41
  - @verdaccio/loaders@9.0.0-next-9.41
  - verdaccio-htpasswd@14.0.0-next-9.41
  - @verdaccio/signature@9.0.0-next-9.41

## 9.0.0-next-9.40

### Patch Changes

- @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/core@9.0.0-next-9.40
  - @verdaccio/loaders@9.0.0-next-9.40
  - verdaccio-htpasswd@14.0.0-next-9.40
  - @verdaccio/signature@9.0.0-next-9.40

## 9.0.0-next-9.39

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/core@9.0.0-next-9.39
  - verdaccio-htpasswd@14.0.0-next-9.39
  - @verdaccio/signature@9.0.0-next-9.39
  - @verdaccio/loaders@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- Updated dependencies [d8ff951]
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/loaders@9.0.0-next-9.38
  - verdaccio-htpasswd@14.0.0-next-9.38
  - @verdaccio/signature@9.0.0-next-9.38
  - @verdaccio/core@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- 4a483d0: Move the Change Password option from the login form to the signed-in user's account menu.
  
  When `flags.changePassword` is enabled, users can now open the password change form from their account menu. Previously, the link appeared in the login form even though changing a password requires an authenticated session. The option remains hidden when the feature is disabled.
  
  Opening the password change URL without a session now displays a sign-in dialog explaining that authentication is required. Successful sign-in returns users to the form at the same URL. If the server rejects an expired session, the form is cleared and sign-in is requested again.
  
  The password change form no longer asks for a username. The authenticated session determines which account is updated; users enter only their current password, new password and confirmation.
  
  An incorrect current password submitted through the web form (`PUT /-/verdaccio/sec/reset_password`) now returns HTTP 400 with `invalid old password` when using the bundled htpasswd or auth-memory plugin. Previously it returned a generic HTTP 500. The form displays a translated field error and keeps the session open so the user can correct the password. Unexpected plugin and storage failures on that endpoint still return a generic HTTP 500.
  
  `npm profile set password` (`POST /-/npm/v1/user`) still returns HTTP 403 for an incorrect current password, as do plugin and storage failures on that endpoint, but the message is now `invalid old password` instead of `Unable to change password for user '<name>': invalid old password`.
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37
  - verdaccio-htpasswd@14.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37
  - @verdaccio/loaders@9.0.0-next-9.37
  - @verdaccio/signature@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- 5009e4d: Fix `npm login`, `yarn npm login` and `pnpm login` failing with `401 need: Bearer`, for a user that already exists and, with pnpm, also when registering a new user.
  
  When the account exists, the npm client gets `409` on `PUT /-/user/org.couchdb.user:<name>` and retries the same request with `Authorization: Basic`; Yarn sends Basic on the `GET` of the same path as well, and pnpm sends it on a single `PUT`, even when the user does not exist yet. Removing incoming Basic authentication dropped that retry along with the rest, so the first token for an existing user could no longer be obtained through the legacy login (`/-/v1/login` is only available behind `flags.webLogin`). Tokens already issued, `_authToken` in `.npmrc` and registering a new user without a Basic header (npm, Yarn) were not affected.
  
  Basic is accepted again, and only on the login routes (`GET` and `PUT /-/user/org.couchdb.user:*`). The password is checked behind the same rate limit and two-factor challenge as before, and every other route still answers `401` to a Basic header. A failure of the authentication backend is reported as an error instead of being taken for an unknown user. Affects the versions that removed incoming Basic authentication (`7.0.0-next-7.x` and `9.0.0-next-9.x`); 6.x was never affected.
  
  To keep rejecting Basic everywhere, including the login route, set `security.api.basicLogin: false`.
- Updated dependencies [646ec1d]
- Updated dependencies [5009e4d]
  - verdaccio-htpasswd@14.0.0-next-9.36
  - @verdaccio/config@9.0.0-next-9.36
  - @verdaccio/core@9.0.0-next-9.36
  - @verdaccio/signature@9.0.0-next-9.36
  - @verdaccio/loaders@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- Updated dependencies [7027b96]
- Updated dependencies [1693358]
  - verdaccio-htpasswd@14.0.0-next-9.35
  - @verdaccio/core@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35
  - @verdaccio/loaders@9.0.0-next-9.35
  - @verdaccio/signature@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- 31e18e8: Align user registration with the authentication plugin callback contract.
  
  The htpasswd plugin's `adduser` method now returns `void` and reports registration
  results and internal asynchronous errors through its callback. Registration retains
  the checks performed after acquiring the file lock and releases the lock before
  reporting completion, and invokes the callback exactly once even if the callback
  itself throws.
  
  The htpasswd and in-memory plugins now consider only stored user entries, so
  usernames such as `constructor` or `toString` can be registered and authenticated.
  When htpasswd reloads its file, users removed from it are now forgotten: before,
  a user deleted from the `.htpasswd` file could keep authenticating until Verdaccio
  restarted. If reading the `.htpasswd` file fails after its lock is taken, the lock is
  now released instead of blocking later registrations until it goes stale. When the
  `.htpasswd` file does not exist yet, registration creates it before taking the lock, so
  concurrent first registrations no longer lose a user that was reported as created.
  
  These htpasswd issues affect every published `verdaccio-htpasswd` up to
  `14.0.0-next-9.33` (shipped by `verdaccio@9.0.0-next-9.33` and `7.0.0-next-7.29`) and
  `13.1.3` (shipped by the stable `verdaccio@6.10.4`). This change fixes the next line;
  the port to the stable 6.x line is pending.
  
  Authentication reports invalid plugin group results through the error callback,
  checking the type before the length so values such as `{ length: 0 }` are rejected.
  The plugin verifier also rejects native `async` implementations and non-function
  values for `adduser` and legacy `add_user`, with a diagnostic explaining the callback
  contract. This additional validation applies to the verifier, not the production
  plugin loader.
  
  Plugin authors should keep registration methods callback-based, handle internal
  asynchronous errors, and return `void`. The verifier does not invoke registration,
  so ordinary functions that return promises still require tests in the plugin's own
  suite. Registry configuration does not need to change.
- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
- Updated dependencies [31e18e8]
  - @verdaccio/core@9.0.0-next-9.34
  - verdaccio-htpasswd@14.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34
  - @verdaccio/loaders@9.0.0-next-9.34
  - @verdaccio/signature@9.0.0-next-9.34

## 9.0.0-next-9.33

### Patch Changes

- Updated dependencies [950fd9f]
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/loaders@9.0.0-next-9.33
  - verdaccio-htpasswd@14.0.0-next-9.33
  - @verdaccio/signature@9.0.0-next-9.33
  - @verdaccio/core@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- Updated dependencies [34cd0fb]
- Updated dependencies [3724054]
- Updated dependencies [59f1350]
- Updated dependencies [f3f8976]
- Updated dependencies [3724054]
- Updated dependencies [cbfcfd2]
- Updated dependencies [a4e2da0]
  - @verdaccio/config@9.0.0-next-9.32
  - @verdaccio/loaders@9.0.0-next-9.32
  - @verdaccio/core@9.0.0-next-9.32
  - verdaccio-htpasswd@14.0.0-next-9.32
  - @verdaccio/signature@9.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [e3d3128]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31
  - @verdaccio/loaders@9.0.0-next-9.31
  - @verdaccio/config@9.0.0-next-9.31
  - verdaccio-htpasswd@14.0.0-next-9.31
  - @verdaccio/signature@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30
- @verdaccio/config@9.0.0-next-9.30
- @verdaccio/loaders@9.0.0-next-9.30
- verdaccio-htpasswd@14.0.0-next-9.30
- @verdaccio/signature@9.0.0-next-9.30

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
  - verdaccio-htpasswd@14.0.0-next-9.29
  - @verdaccio/signature@9.0.0-next-9.29
  - @verdaccio/loaders@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28
  - @verdaccio/config@9.0.0-next-9.28
  - @verdaccio/loaders@9.0.0-next-9.28
  - verdaccio-htpasswd@14.0.0-next-9.28
  - @verdaccio/signature@9.0.0-next-9.28

## 9.0.0-next-9.27

### Major Changes

- 8857b15: Remove support for incoming HTTP Basic authentication. Verdaccio now accepts Bearer tokens for API authentication and advertises only `Bearer` in `WWW-Authenticate` responses.

  Web UI session tokens are accepted as Bearer authentication for package API requests, so the same package access rules apply to Web UI and package manager clients.

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27
- @verdaccio/config@9.0.0-next-9.27
- @verdaccio/loaders@9.0.0-next-9.27
- verdaccio-htpasswd@14.0.0-next-9.27
- @verdaccio/signature@9.0.0-next-9.27

## 9.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26
- @verdaccio/config@9.0.0-next-9.26
- @verdaccio/loaders@9.0.0-next-9.26
- verdaccio-htpasswd@14.0.0-next-9.26
- @verdaccio/signature@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- 4861978: Disable the legacy auth cache by default; it must now be opted in via `server.legacyAuthCache.enabled: true`. While enabled, changed or revoked credentials stay valid until the cached entry expires, so the default TTL is 30 seconds (down from 5 minutes) and remains configurable via `server.legacyAuthCache.ttlMs`. Concurrent requests for the same token still share a single cache write from the leader request instead of each re-writing the entry.
- d7937a3: Cache successful legacy AES token authentication for a short configurable window.

  The cache is enabled by default under `server.legacyAuthCache` and avoids running password verification, including bcrypt-backed htpasswd verification, for every request that reuses the same legacy token. Concurrent requests for the same token now share one in-flight authentication result. The cache can be tuned or disabled with `server.legacyAuthCache.enabled`, `server.legacyAuthCache.maxEntries`, and `server.legacyAuthCache.ttlMs`.

- 7a4c68d: chore: lint consistent-type-imports
- Updated dependencies [4861978]
- Updated dependencies [d7937a3]
- Updated dependencies [7a4c68d]
  - @verdaccio/config@9.0.0-next-9.25
  - verdaccio-htpasswd@14.0.0-next-9.25
  - @verdaccio/loaders@9.0.0-next-9.25
  - @verdaccio/signature@9.0.0-next-9.25
  - @verdaccio/core@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- @verdaccio/core@9.0.0-next-9.24
- @verdaccio/config@9.0.0-next-9.24
- @verdaccio/loaders@9.0.0-next-9.24
- verdaccio-htpasswd@14.0.0-next-9.24
- @verdaccio/signature@9.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23
  - @verdaccio/config@9.0.0-next-9.23
  - @verdaccio/loaders@9.0.0-next-9.23
  - verdaccio-htpasswd@14.0.0-next-9.23
  - @verdaccio/signature@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- Updated dependencies [6795216]
- Updated dependencies [d3b0352]
- Updated dependencies [c499c4e]
  - @verdaccio/config@9.0.0-next-9.22
  - @verdaccio/loaders@9.0.0-next-9.22
  - @verdaccio/core@9.0.0-next-9.22
  - verdaccio-htpasswd@14.0.0-next-9.22
  - @verdaccio/signature@9.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21
  - @verdaccio/config@9.0.0-next-9.21
  - @verdaccio/loaders@9.0.0-next-9.21
  - verdaccio-htpasswd@14.0.0-next-9.21
  - @verdaccio/signature@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- @verdaccio/core@9.0.0-next-9.20
- verdaccio-htpasswd@14.0.0-next-9.20
- @verdaccio/signature@9.0.0-next-9.20
- @verdaccio/config@9.0.0-next-9.20
- @verdaccio/loaders@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - verdaccio-htpasswd@14.0.0-next-9.19
  - @verdaccio/core@9.0.0-next-9.19
  - @verdaccio/signature@9.0.0-next-9.19
  - @verdaccio/loaders@9.0.0-next-9.19
  - @verdaccio/config@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- 62ebd31: fix: enforce generated npm token metadata

  Generated npm tokens (`POST /-/npm/v1/tokens`) stored their `readonly` and
  `cidr_whitelist` restrictions but never enforced them, and deleting a token did
  not revoke it for the package APIs. A token marked read-only or pinned to a CIDR
  range could still publish packages and change dist-tags, and a deleted token
  remained usable.

  Generated tokens now embed a server-issued key (in the JWT claim, or in the
  encrypted legacy AES payload), and a new `enforceGeneratedTokenMetadata`
  middleware looks that key up on each request and rejects the token when it is
  missing/revoked, used outside its CIDR whitelist, or used for a write while
  read-only. Enforcement applies to both AES and JWT API-token modes.

  Note: tokens issued before upgrading carry no key and are not retroactively
  constrained — regenerate them to apply the restrictions. Web UI enforcement of
  generated-token metadata is tracked as a follow-up.

- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
- Updated dependencies [24c86d6]
- Updated dependencies [95c4441]
  - @verdaccio/signature@9.0.0-next-9.18
  - @verdaccio/core@9.0.0-next-9.18
  - @verdaccio/loaders@9.0.0-next-9.18
  - @verdaccio/config@9.0.0-next-9.18
  - verdaccio-htpasswd@14.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/config@9.0.0-next-9.17
  - @verdaccio/core@9.0.0-next-9.17
  - @verdaccio/loaders@9.0.0-next-9.17
  - verdaccio-htpasswd@14.0.0-next-9.17
  - @verdaccio/signature@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/config@9.0.0-next-9.16
  - verdaccio-htpasswd@14.0.0-next-9.16
  - @verdaccio/signature@9.0.0-next-9.16
  - @verdaccio/loaders@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- Updated dependencies [75caa33]
- Updated dependencies [3299cc7]
- Updated dependencies [ea8beb2]
  - @verdaccio/config@9.0.0-next-9.15
  - @verdaccio/loaders@9.0.0-next-9.15
  - verdaccio-htpasswd@14.0.0-next-9.15
  - @verdaccio/signature@9.0.0-next-9.15
  - @verdaccio/core@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14
- @verdaccio/config@9.0.0-next-9.14
- @verdaccio/loaders@9.0.0-next-9.14
- verdaccio-htpasswd@14.0.0-next-9.14
- @verdaccio/signature@9.0.0-next-9.14

## 9.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
- Updated dependencies [784736f]
  - @verdaccio/core@9.0.0-next-9.13
  - verdaccio-htpasswd@14.0.0-next-9.13
  - @verdaccio/config@9.0.0-next-9.13
  - @verdaccio/loaders@9.0.0-next-9.13
  - @verdaccio/signature@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- Updated dependencies [64c904a]
  - @verdaccio/config@9.0.0-next-9.12
  - @verdaccio/loaders@9.0.0-next-9.12
  - verdaccio-htpasswd@14.0.0-next-9.12
  - @verdaccio/signature@9.0.0-next-9.12
  - @verdaccio/core@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- Updated dependencies [96cb0c4]
  - @verdaccio/config@9.0.0-next-9.11
  - @verdaccio/loaders@9.0.0-next-9.11
  - verdaccio-htpasswd@14.0.0-next-9.11
  - @verdaccio/signature@9.0.0-next-9.11
  - @verdaccio/core@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- Updated dependencies [747d6ab]
  - @verdaccio/config@9.0.0-next-9.10
  - @verdaccio/loaders@9.0.0-next-9.10
  - verdaccio-htpasswd@14.0.0-next-9.10
  - @verdaccio/signature@9.0.0-next-9.10
  - @verdaccio/core@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9
- @verdaccio/config@9.0.0-next-9.9
- @verdaccio/loaders@9.0.0-next-9.9
- verdaccio-htpasswd@14.0.0-next-9.9
- @verdaccio/signature@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
- Updated dependencies [d68a86d]
  - @verdaccio/config@9.0.0-next-9.8
  - @verdaccio/loaders@9.0.0-next-9.8
  - verdaccio-htpasswd@14.0.0-next-9.8
  - @verdaccio/signature@9.0.0-next-9.8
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

- Updated dependencies [f2e488d]
  - @verdaccio/signature@9.0.0-next-9.7
  - @verdaccio/config@9.0.0-next-9.7
  - @verdaccio/loaders@9.0.0-next-9.7
  - verdaccio-htpasswd@14.0.0-next-9.7
  - @verdaccio/core@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/config@9.0.0-next-9.6
  - verdaccio-htpasswd@14.0.0-next-9.6
  - @verdaccio/signature@9.0.0-next-9.6
  - @verdaccio/loaders@9.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- 8f9bcc8: fix: links to doc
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
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - verdaccio-htpasswd@14.0.0-next-9.5
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/loaders@9.0.0-next-9.5
  - @verdaccio/config@9.0.0-next-9.5
  - @verdaccio/signature@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/config@9.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.4
  - @verdaccio/loaders@9.0.0-next-9.4
  - @verdaccio/signature@9.0.0-next-9.4
  - verdaccio-htpasswd@14.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- Updated dependencies [66e7538]
  - @verdaccio/config@9.0.0-next-9.3
  - @verdaccio/loaders@9.0.0-next-9.3
  - verdaccio-htpasswd@14.0.0-next-9.3
  - @verdaccio/signature@9.0.0-next-9.3
  - @verdaccio/core@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2
- @verdaccio/config@9.0.0-next-9.2
- @verdaccio/loaders@9.0.0-next-9.2
- verdaccio-htpasswd@14.0.0-next-9.2
- @verdaccio/signature@9.0.0-next-9.2

## 9.0.0-next-9.1

### Major Changes

- dd9bad3: feat: upgrade to express v5

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/config@9.0.0-next-9.1
  - @verdaccio/loaders@9.0.0-next-9.1
  - verdaccio-htpasswd@14.0.0-next-9.1
  - @verdaccio/signature@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
- Updated dependencies [34da6e6]
  - @verdaccio/config@9.0.0-next-9.0
  - @verdaccio/core@9.0.0-next-9.0
  - @verdaccio/loaders@9.0.0-next-9.0
  - verdaccio-htpasswd@14.0.0-next-9.0
  - @verdaccio/signature@9.0.0-next-9.0

## 8.0.0-next-8.31

### Patch Changes

- 17842bd: chore(auth): remove unsued file
- dabb1d5: fix(auth): processing allow_unpublish
- Updated dependencies [b5eccfc]
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31
  - verdaccio-htpasswd@13.0.0-next-8.31
  - @verdaccio/signature@8.0.0-next-8.23
  - @verdaccio/loaders@8.0.0-next-8.21

## 8.0.0-next-8.30

### Patch Changes

- 0a6c53c: fix: handle malformed Basic auth credentials nicely
  - @verdaccio/core@8.0.0-next-8.30
  - @verdaccio/config@8.0.0-next-8.30
  - @verdaccio/loaders@8.0.0-next-8.20
  - verdaccio-htpasswd@13.0.0-next-8.30
  - @verdaccio/signature@8.0.0-next-8.22

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29
  - @verdaccio/loaders@8.0.0-next-8.19
  - verdaccio-htpasswd@13.0.0-next-8.29
  - @verdaccio/signature@8.0.0-next-8.21

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/config@8.0.0-next-8.28
- @verdaccio/loaders@8.0.0-next-8.18
- verdaccio-htpasswd@13.0.0-next-8.28
- @verdaccio/signature@8.0.0-next-8.20

## 8.0.0-next-8.27

### Patch Changes

- ab8fccd: chore(auth): rename applyFallbackPluginMethods
- d028ce1: fix: running without auth plugin
- Updated dependencies [d028ce1]
  - @verdaccio/loaders@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.27
  - @verdaccio/core@8.0.0-next-8.27
  - verdaccio-htpasswd@13.0.0-next-8.27
  - @verdaccio/signature@8.0.0-next-8.19

## 8.0.0-next-8.26

### Patch Changes

- 0321120: chore(auth): package access unpublish
  - @verdaccio/config@8.0.0-next-8.26
  - @verdaccio/core@8.0.0-next-8.26
  - verdaccio-htpasswd@13.0.0-next-8.26
  - @verdaccio/signature@8.0.0-next-8.18
  - @verdaccio/loaders@8.0.0-next-8.16

## 8.0.0-next-8.25

### Patch Changes

- 3aff890: chore(deps): api, auth, cli, config, url
- Updated dependencies [3aff890]
- Updated dependencies [b24f513]
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/loaders@8.0.0-next-8.15
  - verdaccio-htpasswd@13.0.0-next-8.25
  - @verdaccio/signature@8.0.0-next-8.17
  - @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/config@8.0.0-next-8.24
- @verdaccio/loaders@8.0.0-next-8.14
- verdaccio-htpasswd@13.0.0-next-8.24
- @verdaccio/signature@8.0.0-next-8.16

## 8.0.0-next-8.23

### Patch Changes

- Updated dependencies [b671a38]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/loaders@8.0.0-next-8.13
  - verdaccio-htpasswd@13.0.0-next-8.23
  - @verdaccio/signature@8.0.0-next-8.15
  - @verdaccio/core@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
- Updated dependencies [05f03b3]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/loaders@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.22
  - verdaccio-htpasswd@13.0.0-next-8.22
  - @verdaccio/signature@8.0.0-next-8.14

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/config@8.0.0-next-8.21
  - @verdaccio/loaders@8.0.0-next-8.11
  - verdaccio-htpasswd@13.0.0-next-8.21
  - @verdaccio/signature@8.0.0-next-8.13

## 8.0.0-next-8.20

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- 73c0194: chore(auth): typings
- 5fef0b6: chore(auth): multiple plugins test
- Updated dependencies [08e1b21]
- Updated dependencies [a1a73e9]
- Updated dependencies [6a4d6dd]
  - @verdaccio/config@8.0.0-next-8.20
  - @verdaccio/core@8.0.0-next-8.20
  - verdaccio-htpasswd@13.0.0-next-8.20
  - @verdaccio/loaders@8.0.0-next-8.10
  - @verdaccio/signature@8.0.0-next-8.12

## 8.0.0-next-8.19

### Patch Changes

- Updated dependencies [6e404a0]
- Updated dependencies [4e14aff]
- Updated dependencies [9350431]
- Updated dependencies [95e6c8f]
  - verdaccio-htpasswd@13.0.0-next-8.19
  - @verdaccio/signature@8.0.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/loaders@8.0.0-next-8.9
  - @verdaccio/config@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- Updated dependencies [23296a2]
  - @verdaccio/loaders@8.0.0-next-8.8
  - @verdaccio/core@8.0.0-next-8.18
  - @verdaccio/config@8.0.0-next-8.18
  - verdaccio-htpasswd@13.0.0-next-8.18
  - @verdaccio/signature@8.0.0-next-8.10

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.17
  - @verdaccio/loaders@8.0.0-next-8.7
  - verdaccio-htpasswd@13.0.0-next-8.17
  - @verdaccio/signature@8.0.0-next-8.9

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- b19ddca: fix(config): server settings
- 3ef4a49: fix: support JWT sign and verify options
- Updated dependencies [6add153]
- Updated dependencies [72c3cbb]
- Updated dependencies [9509b63]
- Updated dependencies [76308ff]
- Updated dependencies [626ae6a]
- Updated dependencies [2fef671]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
- Updated dependencies [3ef4a49]
  - @verdaccio/loaders@8.0.0-next-8.7
  - @verdaccio/config@8.0.0-next-8.16
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/signature@8.0.0-next-8.8
  - verdaccio-htpasswd@13.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- 1f25d5f: feat: add legacyMergeConfigs as option
  - @verdaccio/core@8.0.0-next-8.15
  - @verdaccio/config@8.0.0-next-8.15
  - @verdaccio/loaders@8.0.0-next-8.6
  - verdaccio-htpasswd@13.0.0-next-8.15
  - @verdaccio/utils@8.1.0-next-8.15
  - @verdaccio/signature@8.0.0-next-8.7

## 8.0.0-next-8.14

### Patch Changes

- 8f28186: fix: add legacyMergeConfigs legacy plugins
- Updated dependencies [b9fea38]
- Updated dependencies [bb478f2]
- Updated dependencies [8f28186]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/config@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/loaders@8.0.0-next-8.6
  - verdaccio-htpasswd@13.0.0-next-8.14
  - @verdaccio/signature@8.0.0-next-8.6

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [50f20aa]
- Updated dependencies [0607e80]
  - @verdaccio/config@8.0.0-next-8.13
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - verdaccio-htpasswd@13.0.0-next-8.13
  - @verdaccio/signature@8.0.0-next-8.5
  - @verdaccio/loaders@8.0.0-next-8.5

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.12
  - @verdaccio/loaders@8.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12
  - @verdaccio/signature@8.0.0-next-8.4

## 8.0.0-next-8.11

### Patch Changes

- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/config@8.0.0-next-8.11
  - @verdaccio/loaders@8.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.11
  - @verdaccio/signature@8.0.0-next-8.3
  - @verdaccio/core@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- Updated dependencies [bf0e09a]
  - @verdaccio/config@8.0.0-next-8.10
  - @verdaccio/loaders@8.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.10
  - @verdaccio/signature@8.0.0-next-8.2
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/config@8.0.0-next-8.9
- @verdaccio/loaders@8.0.0-next-8.4
- verdaccio-htpasswd@13.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9
- @verdaccio/signature@8.0.0-next-8.1

## 8.0.0-next-8.8

### Patch Changes

- Updated dependencies [0588605]
- Updated dependencies [ca91b9a]
  - @verdaccio/config@8.0.0-next-8.8
  - @verdaccio/loaders@8.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.8
  - @verdaccio/signature@8.0.0-next-8.1
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- 139861e: fix: crashes with path-to-regexp v0.1.12 express
- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7
  - @verdaccio/config@8.0.0-next-8.7
  - @verdaccio/loaders@8.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.7
  - @verdaccio/signature@8.0.0-next-8.1

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/config@8.0.0-next-8.6
- @verdaccio/loaders@8.0.0-next-8.4
- verdaccio-htpasswd@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6
- @verdaccio/signature@8.0.0-next-8.1

## 8.0.0-next-8.5

### Patch Changes

- 9041b0f: chore: add info to log when audit, htpasswd, theme are used
- eca6259: fix: E409 username is already registered (adduser)
- Updated dependencies [ba71932]
- Updated dependencies [64a7fc0]
- Updated dependencies [4adaa83]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/loaders@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.5
  - @verdaccio/core@8.0.0-next-8.5
  - verdaccio-htpasswd@13.0.0-next-8.5
  - @verdaccio/signature@8.0.0-next-8.1
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- e93d6a3: chore: auth package requires logger as parameter
- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.4
  - @verdaccio/loaders@8.0.0-next-8.3
  - verdaccio-htpasswd@13.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4
  - @verdaccio/signature@8.0.0-next-8.1

## 8.0.0-next-8.3

### Patch Changes

- Updated dependencies [124e5f2]
- Updated dependencies [4afca90]
  - verdaccio-htpasswd@13.0.0-next-8.3
  - @verdaccio/loaders@8.0.0-next-8.3
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/config@8.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3
  - @verdaccio/signature@8.0.0-next-8.1
  - @verdaccio/logger@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/config@8.0.0-next-8.2
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/loaders@8.0.0-next-8.2
  - @verdaccio/logger@8.0.0-next-8.2
  - verdaccio-htpasswd@13.0.0-next-8.2
  - @verdaccio/signature@8.0.0-next-8.1
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Major Changes

- e5cc01e: chore: move v7 next to v8 next

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/config@8.0.0-next-8.1
- @verdaccio/loaders@8.0.0-next-8.1
- verdaccio-htpasswd@13.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1
- @verdaccio/signature@8.0.0-next-8.0
- @verdaccio/logger@8.0.0-next-8.1

## 7.0.1-next-8.0

### Patch Changes

- Updated dependencies
  - verdaccio-htpasswd@13.0.0-next-8.0
  - @verdaccio/logger@8.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/signature@8.0.0-next-8.0
  - @verdaccio/loaders@8.0.0-next-8.0
  - @verdaccio/config@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- f047cc8: refactor: auth with legacy sign support
- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- 4dc62a8: fix: adduser error message grammar (@tobbe in #4586)
- Updated dependencies [47f61c6]
- Updated dependencies [10dd81f]
- Updated dependencies [6e764e3]
- Updated dependencies [8c10a3e]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [c9962fe]
- Updated dependencies [b6d5652]
- Updated dependencies [f047cc8]
- Updated dependencies [312bc10]
- Updated dependencies [a99a4bb]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [c31aec8]
- Updated dependencies [bd8703e]
- Updated dependencies [4d96324]
  - @verdaccio/config@7.0.0
  - @verdaccio/core@7.0.0
  - @verdaccio/loaders@7.0.0
  - @verdaccio/logger@7.0.0
  - verdaccio-htpasswd@12.0.0
  - @verdaccio/signature@7.0.0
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
  - verdaccio-htpasswd@12.0.0-next-8.21
  - @verdaccio/signature@7.0.0-next-7.5
  - @verdaccio/utils@7.0.0-next-8.21
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20
- @verdaccio/config@7.0.0-next-7.20
- @verdaccio/loaders@7.0.0-next-7.20
- verdaccio-htpasswd@12.0.0-next-7.20
- @verdaccio/utils@7.0.0-next-7.20
- @verdaccio/signature@7.0.0-next-7.5
- @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- Updated dependencies [c31aec8]
  - @verdaccio/config@7.0.0-next-7.19
  - @verdaccio/loaders@7.0.0-next-7.19
  - verdaccio-htpasswd@12.0.0-next-7.19
  - @verdaccio/signature@7.0.0-next-7.5
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19
  - @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- Updated dependencies [10dd81f]
  - @verdaccio/config@7.0.0-next-7.18
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/loaders@7.0.0-next-7.18
  - @verdaccio/logger@7.0.0-next-7.18
  - verdaccio-htpasswd@12.0.0-next-7.18
  - @verdaccio/signature@7.0.0-next-7.5
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/config@7.0.0-next-7.17
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/loaders@7.0.0-next-7.17
  - @verdaccio/logger@7.0.0-next-7.17
  - verdaccio-htpasswd@12.0.0-next-7.17
  - @verdaccio/signature@7.0.0-next-7.5
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.16
- @verdaccio/loaders@7.0.0-next-7.16
- verdaccio-htpasswd@12.0.0-next-7.16
- @verdaccio/core@7.0.0-next-7.16
- @verdaccio/config@7.0.0-next-7.16
- @verdaccio/utils@7.0.0-next-7.16
- @verdaccio/signature@7.0.0-next-7.5

## 7.0.0-next-7.15

### Minor Changes

- bd8703e: feat: add migrateToSecureLegacySignature and remove enhancedLegacySignature property

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/signature@7.0.0-next-7.5
  - @verdaccio/config@7.0.0-next-7.15
  - @verdaccio/loaders@7.0.0-next-7.15
  - @verdaccio/logger@7.0.0-next-7.15
  - verdaccio-htpasswd@12.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- 4dc62a8: fix: adduser error message grammar (@tobbe in #4586)
- Updated dependencies [b6d5652]
  - @verdaccio/signature@7.0.0-next-7.4
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/config@7.0.0-next-7.14
  - @verdaccio/loaders@7.0.0-next-7.14
  - verdaccio-htpasswd@12.0.0-next-7.14
  - @verdaccio/utils@7.0.0-next-7.14
  - @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [a99a4bb]
  - @verdaccio/config@7.0.0-next-7.13
  - @verdaccio/loaders@7.0.0-next-7.13
  - verdaccio-htpasswd@12.0.0-next-7.13
  - @verdaccio/signature@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next-7.13
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/config@7.0.0-next-7.12
- @verdaccio/loaders@7.0.0-next-7.12
- verdaccio-htpasswd@12.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12
- @verdaccio/signature@7.0.0-next.3
- @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- Updated dependencies [c9962fe]
  - @verdaccio/config@7.0.0-next-7.11
  - @verdaccio/loaders@7.0.0-next-7.11
  - verdaccio-htpasswd@12.0.0-next-7.11
  - @verdaccio/signature@7.0.0-next.3
  - @verdaccio/core@7.0.0-next-7.11
  - @verdaccio/utils@7.0.0-next-7.11
  - @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/config@7.0.0-next-7.10
- @verdaccio/loaders@7.0.0-next-7.10
- verdaccio-htpasswd@12.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10
- @verdaccio/signature@7.0.0-next.3
- @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/config@7.0.0-next-7.9
- @verdaccio/loaders@7.0.0-next-7.9
- verdaccio-htpasswd@12.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9
- @verdaccio/signature@7.0.0-next.3
- @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/config@7.0.0-next-7.8
- @verdaccio/loaders@7.0.0-next-7.8
- verdaccio-htpasswd@12.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8
- @verdaccio/signature@7.0.0-next.3
- @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/config@7.0.0-next-7.7
- @verdaccio/loaders@7.0.0-next-7.7
- verdaccio-htpasswd@12.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7
- @verdaccio/signature@7.0.0-next.3
- @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- Updated dependencies [4d96324]
  - @verdaccio/config@7.0.0-next.6
  - @verdaccio/loaders@7.0.0-next.6
  - verdaccio-htpasswd@12.0.0-next.6
  - @verdaccio/signature@7.0.0-next.3
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6
  - @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/signature@7.0.0-next.3
  - @verdaccio/config@7.0.0-next.5
  - @verdaccio/loaders@7.0.0-next.5
  - @verdaccio/logger@7.0.0-next.5
  - verdaccio-htpasswd@12.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- Updated dependencies [312bc100f]
  - @verdaccio/signature@7.0.0-next.2
  - @verdaccio/core@7.0.0-next.4
  - @verdaccio/config@7.0.0-next.4
  - @verdaccio/loaders@7.0.0-next.4
  - verdaccio-htpasswd@12.0.0-next.4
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
  - verdaccio-htpasswd@12.0.0-next.3
  - @verdaccio/signature@7.0.0-next.1
  - @verdaccio/utils@7.0.0-next.3
  - @verdaccio/loaders@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/config@7.0.0-next.2
- @verdaccio/loaders@7.0.0-next.2
- verdaccio-htpasswd@12.0.0-next.2
- @verdaccio/utils@7.0.0-next.2
- @verdaccio/signature@7.0.0-next.0
- @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/config@7.0.0-next.1
- @verdaccio/loaders@7.0.0-next.1
- verdaccio-htpasswd@12.0.0-next.1
- @verdaccio/utils@7.0.0-next.1
- @verdaccio/signature@7.0.0-next.0
- @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/config@7.0.0-next.0
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/loaders@7.0.0-next.0
  - @verdaccio/logger@7.0.0-next.0
  - verdaccio-htpasswd@12.0.0-next.0
  - @verdaccio/signature@7.0.0-next.0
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

- 061bfcc8d: feat: standalone registry with no dependencies

  ## Usage

  To install a server with no dependencies

  ```bash
  npm install -g @verdaccio/standalone
  ```

  with no internet required

  ```bash
  npm install -g ./tarball.tar.gz
  ```

  Bundles htpasswd and audit plugins.

  ### Breaking Change

  It does not allow anymore the `auth` and `middleware` property at config file empty,
  it will fallback to those plugins by default.

### Minor Changes

- 631abe1ac: feat: refactor logger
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

- 154b2ecd3: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications
- aa763baec: feat: add typescript project references settings

  Reading https://ebaytech.berlin/optimizing-multi-package-apps-with-typescript-project-references-d5c57a3b4440 I realized I can use project references to solve the issue to pre-compile modules on develop mode.

  It allows to navigate (IDE) trough the packages without need compile the packages.

  Add two `tsconfig`, one using the previous existing configuration that is able to produce declaration files (`tsconfig.build`) and a new one `tsconfig` which is enables [_projects references_](https://www.typescriptlang.org/docs/handbook/project-references.html).

- 62c24b632: feat: add passwordValidationRegex property
- 20c9e43ed: dist tags Implementation on Fastify
- c9d1af0e5: feat: async bcrypt hash
- 4b29d715b: chore: move improvements from v5 to v6

  Migrate improvements form v5 to v6:

  - https://github.com/verdaccio/verdaccio/pull/3158
  - https://github.com/verdaccio/verdaccio/pull/3151
  - https://github.com/verdaccio/verdaccio/pull/2271
  - https://github.com/verdaccio/verdaccio/pull/2787
  - https://github.com/verdaccio/verdaccio/pull/2791
  - https://github.com/verdaccio/verdaccio/pull/2205

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- aeff267d9: Refactor htpasswd plugin to use the bcryptjs 'compare' api call instead of 'comparSync'. Add a new configuration value named 'slow_verify_ms' to the htpasswd plugin that when exceeded during password verification will log a warning message.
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
- Updated dependencies [31d661c7b]
- Updated dependencies [648575aa4]
- Updated dependencies [b61f762d6]
- Updated dependencies [d43894e8f]
- Updated dependencies [154b2ecd3]
- Updated dependencies [061bfcc8d]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [df0da3d69]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [b78f35257]
- Updated dependencies [f859d2b1a]
- Updated dependencies [2c594910d]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [09753cc1f]
- Updated dependencies [0a6412ca9]
- Updated dependencies [d08fe29d9]
- Updated dependencies [5167bb528]
- Updated dependencies [f86c31ed0]
- Updated dependencies [c8a040e69]
- Updated dependencies [65f88b826]
- Updated dependencies [aeff267d9]
- Updated dependencies [b3e8438f6]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [8f43bf17d]
- Updated dependencies [45c03819e]
- Updated dependencies [b849128de]
  - @verdaccio/config@6.0.0
  - @verdaccio/core@6.0.0
  - @verdaccio/loaders@6.0.0
  - @verdaccio/logger@6.0.0
  - verdaccio-htpasswd@11.0.0
  - @verdaccio/utils@6.0.0
  - @verdaccio/signature@6.0.0

## 6.0.0-6-next.55

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/config@6.0.0-6-next.76
- @verdaccio/loaders@6.0.0-6-next.45
- verdaccio-htpasswd@11.0.0-6-next.46
- @verdaccio/utils@6.0.0-6-next.44
- @verdaccio/signature@6.0.0-6-next.2
- @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.54

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/config@6.0.0-6-next.75
  - @verdaccio/loaders@6.0.0-6-next.44
  - verdaccio-htpasswd@11.0.0-6-next.45
  - @verdaccio/utils@6.0.0-6-next.43
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.43

## 6.0.0-6-next.53

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/config@6.0.0-6-next.74
- @verdaccio/loaders@6.0.0-6-next.43
- verdaccio-htpasswd@11.0.0-6-next.44
- @verdaccio/utils@6.0.0-6-next.42
- @verdaccio/signature@6.0.0-6-next.2
- @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.52

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/config@6.0.0-6-next.73
  - @verdaccio/loaders@6.0.0-6-next.42
  - verdaccio-htpasswd@11.0.0-6-next.43
  - @verdaccio/utils@6.0.0-6-next.41
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.41

## 6.0.0-6-next.51

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/config@6.0.0-6-next.72
- @verdaccio/loaders@6.0.0-6-next.41
- verdaccio-htpasswd@11.0.0-6-next.42
- @verdaccio/utils@6.0.0-6-next.40
- @verdaccio/signature@6.0.0-6-next.2
- @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.50

### Patch Changes

- Updated dependencies [679c19c1b]
  - @verdaccio/config@6.0.0-6-next.71
  - @verdaccio/loaders@6.0.0-6-next.40
  - verdaccio-htpasswd@11.0.0-6-next.41
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.39
  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.49

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38
- @verdaccio/loaders@6.0.0-6-next.39
- verdaccio-htpasswd@11.0.0-6-next.40
- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/config@6.0.0-6-next.70
- @verdaccio/utils@6.0.0-6-next.38
- @verdaccio/signature@6.0.0-6-next.2

## 6.0.0-6-next.48

### Minor Changes

- c9d1af0e: feat: async bcrypt hash

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - verdaccio-htpasswd@11.0.0-6-next.39
  - @verdaccio/config@6.0.0-6-next.69
  - @verdaccio/loaders@6.0.0-6-next.38
  - @verdaccio/utils@6.0.0-6-next.37
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.47

### Patch Changes

- Updated dependencies [09753cc1]
  - verdaccio-htpasswd@11.0.0-6-next.38
  - @verdaccio/core@6.0.0-6-next.68
  - @verdaccio/config@6.0.0-6-next.68
  - @verdaccio/loaders@6.0.0-6-next.37
  - @verdaccio/utils@6.0.0-6-next.36
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.46

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/config@6.0.0-6-next.67
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/loaders@6.0.0-6-next.36
  - verdaccio-htpasswd@11.0.0-6-next.37
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/utils@6.0.0-6-next.35
  - @verdaccio/logger@6.0.0-6-next.35

## 6.0.0-6-next.45

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/loaders@6.0.0-6-next.35
- @verdaccio/logger@6.0.0-6-next.34
- verdaccio-htpasswd@11.0.0-6-next.36
- @verdaccio/signature@6.0.0-6-next.2
- @verdaccio/config@6.0.0-6-next.66
- @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.44

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/config@6.0.0-6-next.65
  - @verdaccio/loaders@6.0.0-6-next.34
  - verdaccio-htpasswd@11.0.0-6-next.35
  - @verdaccio/utils@6.0.0-6-next.33
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.33

## 6.0.0-6-next.43

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/config@6.0.0-6-next.64
  - @verdaccio/loaders@6.0.0-6-next.33
  - verdaccio-htpasswd@11.0.0-6-next.34
  - @verdaccio/utils@6.0.0-6-next.32
  - @verdaccio/logger@6.0.0-6-next.32
  - @verdaccio/signature@6.0.0-6-next.2

## 6.0.0-6-next.42

### Minor Changes

- ddb6a223: feat: signature package

### Patch Changes

- Updated dependencies [ddb6a223]
- Updated dependencies [dc571aab]
  - @verdaccio/config@6.0.0-6-next.63
  - @verdaccio/signature@6.0.0-6-next.2
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/loaders@6.0.0-6-next.32
  - verdaccio-htpasswd@11.0.0-6-next.33
  - @verdaccio/utils@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.41

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/loaders@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.30
  - verdaccio-htpasswd@11.0.0-6-next.32
  - @verdaccio/config@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.40

### Patch Changes

- Updated dependencies [d167f92e]
  - @verdaccio/config@6.0.0-6-next.61
  - @verdaccio/loaders@6.0.0-6-next.30
  - verdaccio-htpasswd@11.0.0-6-next.31
  - @verdaccio/core@6.0.0-6-next.61
  - @verdaccio/utils@6.0.0-6-next.29
  - @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.39

### Patch Changes

- Updated dependencies [45c03819]
  - @verdaccio/config@6.0.0-6-next.60
  - @verdaccio/loaders@6.0.0-6-next.29
  - verdaccio-htpasswd@11.0.0-6-next.30
  - @verdaccio/core@6.0.0-6-next.60
  - @verdaccio/logger@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.38

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27
  - @verdaccio/loaders@6.0.0-6-next.28
  - verdaccio-htpasswd@11.0.0-6-next.29
  - @verdaccio/core@6.0.0-6-next.59
  - @verdaccio/config@6.0.0-6-next.59
  - @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.37

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/config@6.0.0-6-next.58
- @verdaccio/loaders@6.0.0-6-next.27
- verdaccio-htpasswd@11.0.0-6-next.28
- @verdaccio/utils@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.36

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/config@6.0.0-6-next.57
- @verdaccio/loaders@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.25
- verdaccio-htpasswd@11.0.0-6-next.27
- @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.35

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/config@6.0.0-6-next.56
  - @verdaccio/loaders@6.0.0-6-next.25
  - verdaccio-htpasswd@11.0.0-6-next.26
  - @verdaccio/core@6.0.0-6-next.56
  - @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.34

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/config@6.0.0-6-next.55
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/utils@6.0.0-6-next.23
  - @verdaccio/loaders@6.0.0-6-next.24
  - verdaccio-htpasswd@11.0.0-6-next.25
  - @verdaccio/logger@6.0.0-6-next.23

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/config@6.0.0-6-next.54
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/loaders@6.0.0-6-next.23
  - @verdaccio/logger@6.0.0-6-next.22
  - @verdaccio/utils@6.0.0-6-next.22
  - verdaccio-htpasswd@11.0.0-6-next.24

## 6.0.0-6-next.32

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/loaders@6.0.0-6-next.22
- @verdaccio/logger@6.0.0-6-next.21
- verdaccio-htpasswd@11.0.0-6-next.23
- @verdaccio/config@6.0.0-6-next.53
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.31

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/config@6.0.0-6-next.52
- @verdaccio/loaders@6.0.0-6-next.21
- @verdaccio/logger@6.0.0-6-next.20
- verdaccio-htpasswd@11.0.0-6-next.22
- @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.30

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
  - @verdaccio/config@6.0.0-6-next.51
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/loaders@6.0.0-6-next.20
  - verdaccio-htpasswd@11.0.0-6-next.21
  - @verdaccio/logger@6.0.0-6-next.19
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.29

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/config@6.0.0-6-next.50
- @verdaccio/loaders@6.0.0-6-next.19
- @verdaccio/logger@6.0.0-6-next.18
- verdaccio-htpasswd@11.0.0-6-next.20
- @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/config@6.0.0-6-next.49
- @verdaccio/loaders@6.0.0-6-next.18
- @verdaccio/logger@6.0.0-6-next.17
- verdaccio-htpasswd@11.0.0-6-next.19
- @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.27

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
  - @verdaccio/config@6.0.0-6-next.48
  - @verdaccio/loaders@6.0.0-6-next.17
  - verdaccio-htpasswd@11.0.0-6-next.18
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/logger@6.0.0-6-next.16

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/config@6.0.0-6-next.47
- @verdaccio/loaders@6.0.0-6-next.16
- @verdaccio/logger@6.0.0-6-next.15
- verdaccio-htpasswd@11.0.0-6-next.17
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.25

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/config@6.0.0-6-next.17
  - @verdaccio/loaders@6.0.0-6-next.15
  - @verdaccio/logger@6.0.0-6-next.14
  - verdaccio-htpasswd@11.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.14

## 6.0.0-6-next.24

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/loaders@6.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.13
  - verdaccio-htpasswd@11.0.0-6-next.15
  - @verdaccio/config@6.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.13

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
  - @verdaccio/loaders@6.0.0-6-next.13
  - @verdaccio/logger@6.0.0-6-next.12
  - verdaccio-htpasswd@11.0.0-6-next.14
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.22

### Patch Changes

- Updated dependencies [d43894e8]
- Updated dependencies [d08fe29d]
  - @verdaccio/config@6.0.0-6-next.14
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11
  - verdaccio-htpasswd@11.0.0-6-next.13

## 6.0.0-6-next.21

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/config@6.0.0-6-next.13
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11
  - verdaccio-htpasswd@11.0.0-6-next.13
  - @verdaccio/loaders@6.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.11

## 6.0.0-6-next.20

### Patch Changes

- Updated dependencies [31d661c7]
  - @verdaccio/loaders@6.0.0-6-next.11

## 6.0.0-6-next.19

### Patch Changes

- aeff267d: Refactor htpasswd plugin to use the bcryptjs 'compare' api call instead of 'comparSync'. Add a new configuration value named 'slow_verify_ms' to the htpasswd plugin that when exceeded during password verification will log a warning message.
- Updated dependencies [aeff267d]
  - verdaccio-htpasswd@11.0.0-6-next.12

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.10

## 6.0.0-6-next.17

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9
  - @verdaccio/loaders@6.0.0-6-next.9

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.8
  - @verdaccio/config@6.0.0-6-next.12
  - @verdaccio/loaders@6.0.0-6-next.8
  - verdaccio-htpasswd@11.0.0-6-next.11

## 6.0.0-6-next.15

### Minor Changes

- 20c9e43e: dist tags Implementation on Fastify

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9
  - @verdaccio/config@6.0.0-6-next.11
  - @verdaccio/loaders@6.0.0-6-next.7

## 6.0.0-6-next.14

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/logger@6.0.0-6-next.7
  - @verdaccio/config@6.0.0-6-next.10
  - @verdaccio/loaders@6.0.0-6-next.7
  - verdaccio-htpasswd@11.0.0-6-next.10
  - @verdaccio/utils@6.0.0-6-next.8

## 6.0.0-6-next.13

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/config@6.0.0-6-next.9
  - @verdaccio/core@6.0.0-6-next.2
  - verdaccio-htpasswd@11.0.0-6-next.9
  - @verdaccio/loaders@6.0.0-6-next.6
  - @verdaccio/logger@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5
  - @verdaccio/loaders@6.0.0-6-next.5

## 6.0.0-6-next.11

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
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4
  - verdaccio-htpasswd@11.0.0-6-next.8
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [df0da3d6]
  - verdaccio-htpasswd@11.0.0-6-next.7
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.9

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5
  - @verdaccio/config@6.0.0-6-next.7
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.8

### Patch Changes

- Updated dependencies [1b217fd3]
  - @verdaccio/config@6.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [1810ed0d]
- Updated dependencies [648575aa]
  - @verdaccio/config@6.0.0-6-next.5
  - @verdaccio/utils@6.0.0-6-next.4
  - @verdaccio/loaders@6.0.0-6-next.4

## 6.0.0-6-next.6

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/config@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/auth@6.0.0-6-next.6
  - @verdaccio/loaders@6.0.0-6-next.4
  - verdaccio-htpasswd@11.0.0-alpha.6

## 5.0.0-alpha.5

### Patch Changes

- Updated dependencies [174cdcaa]
  - verdaccio-htpasswd@10.0.0-alpha.6
  - @verdaccio/auth@5.0.0-alpha.5

## 5.0.0-alpha.4

### Major Changes

- f8a50baa: feat: standalone registry with no dependencies

  ## Usage

  To install a server with no dependencies

  ```bash
  npm install -g @verdaccio/standalone
  ```

  with no internet required

  ```bash
  npm install -g ./tarball.tar.gz
  ```

  Bundles htpasswd and audit plugins.

  ### Breaking Change

  It does not allow anymore the `auth` and `middleware` property at config file empty,
  it will fallback to those plugins by default.

### Patch Changes

- Updated dependencies [f8a50baa]
  - @verdaccio/auth@5.0.0-alpha.4
  - verdaccio-htpasswd@10.0.0-alpha.5

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/auth@5.0.0-alpha.3
  - @verdaccio/config@5.0.0-alpha.3
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/loaders@5.0.0-alpha.3
  - @verdaccio/logger@5.0.0-alpha.3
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
  - @verdaccio/auth@5.0.0-alpha.2
  - @verdaccio/config@5.0.0-alpha.2
  - @verdaccio/commons-api@10.0.0-alpha.2
  - @verdaccio/loaders@5.0.0-alpha.2
  - @verdaccio/logger@5.0.0-alpha.2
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
- Updated dependencies [add778d5]
- Updated dependencies [31af0164]
  - @verdaccio/auth@5.0.0-alpha.1
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.1
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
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
- Updated dependencies [add778d55]
- Updated dependencies [31af01641]
  - @verdaccio/auth@5.0.0-alpha.1
  - @verdaccio/config@5.0.0-alpha.1
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/loaders@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1
