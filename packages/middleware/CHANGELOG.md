# @verdaccio/middleware

## 8.2.5

### Patch Changes

- 09d28fb: Fix the web UI loading its assets from an internal host when a reverse proxy rewrites the Host header.
  
  The page now references its assets by path, so the browser requests them from the origin that served the UI, and the configured registry path is kept. The registry URL shown to users does not change. Tarball URLs in the package metadata are also built correctly when the public URL includes a path. No configuration change is required.
- Updated dependencies [09d28fb]
  - @verdaccio/url@13.1.11

## 8.2.4

### Patch Changes

- Updated dependencies [a0e295d]
  - @verdaccio/config@8.4.3
  - @verdaccio/core@8.4.3
  - @verdaccio/url@13.1.10

## 8.2.3

### Patch Changes

- Updated dependencies [a9918ab]
  - @verdaccio/core@8.4.2
  - @verdaccio/config@8.4.2
  - @verdaccio/url@13.1.9

## 8.2.2

### Patch Changes

- cd71912: Release every package of the 8.x line together, with no change in behaviour for 6.x.
  
  `@verdaccio/core` and `@verdaccio/package-filter` now use `semver` 7.8.6. The other packages carry no code changes of their own and are published so that all the modules 6.x consumes come from the same release. Operators do not need to do anything; the update arrives with the next `verdaccio` 6.x release.
- Updated dependencies [500c3f4]
- Updated dependencies [cd71912]
  - @verdaccio/core@8.4.1
  - @verdaccio/config@8.4.1
  - @verdaccio/url@13.1.8

## 8.2.1

### Patch Changes

- 249f7de: Preserve request routing while writing HTTP logs, including when middleware waits for asynchronous work or the registry is mounted under a URL prefix.
  
  Request logging now reads the original URL without assigning it to the URL used by Express routers. Logs retain the full request URL and credential masking. This removes a timing-dependent URL rewrite that could interfere with nested routers.
  
  Verdaccio 6.2.0 through 6.11.2 also require the companion web route correction before consuming this update: those versions register absolute web API paths beneath a mounted prefix and can depend on the old logging behavior to match them. Release the middleware update together with the corrected routing in the 6.x consumer.

## 8.2.0

### Minor Changes

- 7ab1032: Pass the new web UI options to the UI theme, so registries on 6.x can use them.
  
  The web UI gained options that only work when the server forwards them to the browser. `@verdaccio/middleware` now forwards `web.footer` (markdown that replaces the footer message), `web.poweredBy` (`false` hides the "Powered by" link, markdown replaces it), `web.help` (markdown that replaces the welcome card of an empty registry, with `{{registryUrl}}` filled in) and `web.showPackageListToolbar` (the filter, scope and sort bar above the home page package list). On this line the toolbar stays off unless `showPackageListToolbar: true` is set, so the home page looks as before after an upgrade. `bun` joins the default `web.pkgManagers` list (`yarn`, `pnpm`, `npm`, `bun`); registries that set `pkgManagers` keep their own list.
  
  The options take effect with a `@verdaccio/ui-theme` release that implements them. The default `config.yaml` documents them as comments; nothing changes for registries that do not set them.

### Patch Changes

- Updated dependencies [2bda24a]
- Updated dependencies [7ab1032]
  - @verdaccio/config@8.4.0
  - @verdaccio/url@13.1.7
  - @verdaccio/core@8.4.0

## 8.1.7

### Patch Changes

- Updated dependencies [59595e9]
  - @verdaccio/core@8.3.3
  - @verdaccio/config@8.3.3
  - @verdaccio/url@13.1.6

## 8.1.6

### Patch Changes

- Updated dependencies [28f36b8]
  - @verdaccio/core@8.3.2
  - @verdaccio/config@8.3.2
  - @verdaccio/url@13.1.5

## 8.1.5

### Patch Changes

- Updated dependencies [76550c1]
- Updated dependencies [9623b1b]
  - @verdaccio/core@8.3.1
  - @verdaccio/config@8.3.1
  - @verdaccio/url@13.1.4

## 8.1.4

### Patch Changes

- 437767b: Update express to 4.22.3 so these packages resolve qs 6.16.0, closing several
  denial-of-service advisories in query-string handling that `pnpm audit` reports against
  the previous qs 6.15.x: a remotely triggerable crash in `qs.stringify` (TypeError on
  crafted input), an `arrayLimit` bypass through bracket-key comma parsing that allows
  memory exhaustion, and a DoS via an attacker-controlled `isBuffer` check
  (GHSA-4mjr-xmp4-gh2g). Request parsing behaviour is otherwise unchanged and operators
  need no configuration change; verdaccio 6.x picks the fix up when it bumps these
  dependencies.

## 8.1.3

### Patch Changes

- Updated dependencies [dd58d20]
- Updated dependencies [dd58d20]
  - @verdaccio/core@8.3.0
  - @verdaccio/config@8.3.0
  - @verdaccio/url@13.1.3

## 8.1.2

### Patch Changes

- Updated dependencies [02413f4]
- Updated dependencies [4c0b6ba]
  - @verdaccio/config@8.2.2
  - @verdaccio/core@8.2.2
  - @verdaccio/url@13.1.2

## 8.1.1

### Patch Changes

- Updated dependencies [38a00df]
  - @verdaccio/core@8.2.1
  - @verdaccio/config@8.2.1
  - @verdaccio/url@13.1.1

## 8.1.0

### Minor Changes

- 75e9dfa: feat: upgrade to TypeScript 7 and dual ESM/CommonJS builds

  - Upgrade the workspace compiler to TypeScript 7.0.2 (native compiler); type
    declarations are now emitted with `tsc --emitDeclarationOnly`.
  - Replace the Babel build pipeline with Vite (rolldown) library builds via a
    shared `vite.lib.config.mjs`; every package now ships both ESM (`.mjs`) and
    CommonJS (`.js`) outputs with `exports` maps in `package.json`.
  - Sources adjusted for ESM compatibility (`__dirname`/`require` shims,
    type-only re-exports, extension-full deep imports).
  - The plugin loader now supports ESM plugins: `require()` first, then a dynamic
    `import()` fallback with entry-point resolution for directory-based plugins
    (aligned with the loader on the main branch).
  - BREAKING: Node.js 22 is now the minimum supported version (`engines.node`
    `>=22` in every package).
  - BREAKING: the deprecated AES legacy signature
    (`aesEncryptDeprecated`/`aesDecryptDeprecated`/`generateRandomSecretKeyDeprecated`)
    has been removed from `@verdaccio/signature` and `@verdaccio/auth` — it relied
    on `crypto.createCipher`/`createDecipher`, which no longer exist in Node.js 22.
    The `security.api.migrateToSecureLegacySignature` startup migration
    (regenerating legacy 64-character secrets) is retained.

### Patch Changes

- Updated dependencies [75e9dfa]
  - @verdaccio/config@8.2.0
  - @verdaccio/core@8.2.0
  - @verdaccio/url@13.1.0

## 8.0.7

### Patch Changes

- 3724bd7: chore: trigger release
- Updated dependencies [3724bd7]
  - @verdaccio/config@8.1.4
  - @verdaccio/core@8.1.4
  - @verdaccio/url@13.0.5

## 8.0.6

### Patch Changes

- dc48942: chore: trigger release
- Updated dependencies [dc48942]
- Updated dependencies [3d2f75c]
  - @verdaccio/config@8.1.3
  - @verdaccio/core@8.1.3
  - @verdaccio/url@13.0.4

## 8.0.5

### Patch Changes

- 92d1bbd: chore: update dependencies

## 8.0.4

### Patch Changes

- a5f6182: fix: tie generated token CIDR enforcement to trust proxy

  The `enforceGeneratedTokenMetadata` middleware resolved the client address by
  reading the `X-Forwarded-For` header directly (and taking its left-most,
  client-most entry), regardless of the application's `trust proxy` setting. Any
  client could therefore satisfy a generated token's `cidr_whitelist` by sending a
  forged `X-Forwarded-For` header, defeating the CIDR restriction.

  The middleware now derives the client address from Express' `req.ip`, which
  already honors `config.server.trustProxy`: forwarded headers are trusted only
  for operator-configured proxies, otherwise the direct socket address is used and
  `X-Forwarded-For` is ignored.

## 8.0.3

### Patch Changes

- 589dd52: fix: enforce generated npm token metadata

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

- Updated dependencies [589dd52]
  - @verdaccio/core@8.1.2
  - @verdaccio/config@8.1.2
  - @verdaccio/url@13.0.3

## 8.0.2

### Patch Changes

- f33d1d6: chore: trusted publisher release
- Updated dependencies [f33d1d6]
  - @verdaccio/config@8.1.1
  - @verdaccio/core@8.1.1
  - @verdaccio/url@13.0.2

## 8.0.1

### Patch Changes

- Updated dependencies [a7bd788]
  - @verdaccio/config@8.1.0
  - @verdaccio/core@8.1.0
  - @verdaccio/url@13.0.1

## 8.0.0

### Minor Changes

- 3243194: refactor: make asset manifest bundler-agnostic

### Patch Changes

- e850690: fix(middleware): pass version to allow check
- 626ae6a: feat: web v1 login frontend (experimental)
- f200baa: chore(middleware): allow security headers for plugin
- 4110873: chore(middleware): improve loop detection
- 8995041: fix(middleware): allow content-type with charset
- 5d6bad3: chore(middleware): fix some types, tests
- 5bb81eb: fix(middleware): encoding of scope package name
- da1650c: fix(middleware): scoped package for allow checks
- 1076a89: chore(middleware): fix syntax of test files
- 4296efb: fix: update dependencies
- df612fa: chore(middleware): move ui-options to external script
- da0692f: chore(deps): middleware
- 5efe84f: chore(middleware): update logo tests
- fdf44a6: fix(middleware): properly derive the html cache key
- eabde8c: fix: handle missing host header in URL basename resolution

  Use `URL.canParse()` before constructing a `new URL()` for basename extraction in `renderHTML`, falling back to the raw base string when the URL is not parseable (e.g., when the request has no host header).

- Updated dependencies [641b38c]
- Updated dependencies [0588605]
- Updated dependencies [ba71932]
- Updated dependencies [a1a73e9]
- Updated dependencies [05f03b3]
- Updated dependencies [64a7fc0]
- Updated dependencies [184632c]
- Updated dependencies [bb478f2]
- Updated dependencies [b671a38]
- Updated dependencies [6a4d6dd]
- Updated dependencies [4adaa83]
- Updated dependencies [9509b63]
- Updated dependencies [1ee9cae]
- Updated dependencies [bf0e09a]
- Updated dependencies [2fef671]
- Updated dependencies [f8a321f]
- Updated dependencies [13ff0d4]
- Updated dependencies [3dd1959]
- Updated dependencies [ca91b9a]
- Updated dependencies [9350431]
- Updated dependencies [4296efb]
- Updated dependencies [df612fa]
- Updated dependencies [acb8a99]
- Updated dependencies [96d2f0f]
  - @verdaccio/config@8.0.0
  - @verdaccio/core@8.0.0
  - @verdaccio/url@13.0.0

## 8.0.0-next-8.38

### Patch Changes

- Updated dependencies [1ee9cae]
  - @verdaccio/config@8.0.0-next-8.38
  - @verdaccio/core@8.0.0-next-8.38
  - @verdaccio/url@13.0.0-next-8.38

## 8.0.0-next-8.37

### Patch Changes

- df612fa: chore(middleware): move ui-options to external script
- Updated dependencies [df612fa]
  - @verdaccio/core@8.0.0-next-8.37
  - @verdaccio/config@8.0.0-next-8.37
  - @verdaccio/url@13.0.0-next-8.37

## 8.0.0-next-8.36

### Patch Changes

- 4296efb: fix: update dependencies
- Updated dependencies [4296efb]
  - @verdaccio/config@8.0.0-next-8.36
  - @verdaccio/core@8.0.0-next-8.36
  - @verdaccio/url@13.0.0-next-8.36

## 8.0.0-next-8.35

### Patch Changes

- Updated dependencies [641b38c]
  - @verdaccio/config@8.0.0-next-8.35
  - @verdaccio/core@8.0.0-next-8.35
  - @verdaccio/url@13.0.0-next-8.35

## 8.0.0-next-8.34

### Patch Changes

- bc9ca3e: fix(middleware): stream is not readable (http 500)
- Updated dependencies [13ff0d4]
  - @verdaccio/core@8.0.0-next-8.34
  - @verdaccio/config@8.0.0-next-8.34
  - @verdaccio/url@13.0.0-next-8.34

## 8.0.0-next-8.33

### Patch Changes

- eabde8c: fix: handle missing host header in URL basename resolution

  Use `URL.canParse()` before constructing a `new URL()` for basename extraction in `renderHTML`, falling back to the raw base string when the URL is not parseable (e.g., when the request has no host header).

- Updated dependencies [3dd1959]
  - @verdaccio/config@8.0.0-next-8.33
  - @verdaccio/core@8.0.0-next-8.33
  - @verdaccio/url@13.0.0-next-8.33

## 8.0.0-next-8.32

### Patch Changes

- @verdaccio/core@8.0.0-next-8.32
- @verdaccio/config@8.0.0-next-8.32
- @verdaccio/url@13.0.0-next-8.32

## 8.0.0-next-8.31

### Minor Changes

- 3243194: refactor: make asset manifest bundler-agnostic

### Patch Changes

- 95fc87c: refactor: handling of request options
- Updated dependencies [b5eccfc]
- Updated dependencies [95fc87c]
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/url@13.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/config@8.0.0-next-8.30
- @verdaccio/url@13.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- f200baa: chore(middleware): allow security headers for plugin
- 5efe84f: chore(middleware): update logo tests
- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29
  - @verdaccio/url@13.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- 377f38d: fix(middleware): dist-tags with scoped packages
  - @verdaccio/core@8.0.0-next-8.28
  - @verdaccio/config@8.0.0-next-8.28
  - @verdaccio/url@13.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/config@8.0.0-next-8.27
- @verdaccio/core@8.0.0-next-8.27
- @verdaccio/url@13.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- 5d6bad3: chore(middleware): fix some types, tests
  - @verdaccio/config@8.0.0-next-8.26
  - @verdaccio/core@8.0.0-next-8.26
  - @verdaccio/url@13.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- ab3bf4a: chore: replace mime package with constants
- b24f513: chore(lint): switch rules from jest to vitest
- Updated dependencies [3aff890]
- Updated dependencies [b24f513]
  - @verdaccio/url@13.0.0-next-8.25
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/core@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/config@8.0.0-next-8.24
- @verdaccio/url@13.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- Updated dependencies [b671a38]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/core@8.0.0-next-8.23
  - @verdaccio/url@13.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
- Updated dependencies [05f03b3]
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/config@8.0.0-next-8.22
  - @verdaccio/url@13.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/config@8.0.0-next-8.21
  - @verdaccio/url@13.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- Updated dependencies [08e1b21]
- Updated dependencies [a1a73e9]
- Updated dependencies [6a4d6dd]
  - @verdaccio/config@8.0.0-next-8.20
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/url@13.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- da0692f: chore(deps): middleware
- Updated dependencies [9350431]
  - @verdaccio/core@8.0.0-next-8.19
  - @verdaccio/url@13.0.0-next-8.19
  - @verdaccio/config@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18
- @verdaccio/config@8.0.0-next-8.18
- @verdaccio/url@13.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17
  - @verdaccio/config@8.0.0-next-8.17
  - @verdaccio/url@13.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- 626ae6a: feat: web v1 login frontend (experimental)
- 626ae6a: feat: web v1 login backend (experimental)
- fdf44a6: fix(middleware): properly derive the html cache key
- Updated dependencies [72c3cbb]
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [2fef671]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/config@8.0.0-next-8.16
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/url@13.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/config@8.0.0-next-8.15
- @verdaccio/url@13.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- 2bcd3ca: chore(config): harmonize configuration options
- da1650c: fix(middleware): scoped package for allow checks
- Updated dependencies [b9fea38]
- Updated dependencies [bb478f2]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/config@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/url@13.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/config@8.0.0-next-8.13
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/url@13.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/config@8.0.0-next-8.12
  - @verdaccio/url@13.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- 4110873: chore(middleware): improve loop detection
- 66bc284: chore: middleware package update
- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/config@8.0.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.11
  - @verdaccio/url@13.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- Updated dependencies [bf0e09a]
  - @verdaccio/config@8.0.0-next-8.10
  - @verdaccio/core@8.0.0-next-8.10
  - @verdaccio/url@13.0.0-next-8.10
  - @verdaccio/utils@8.1.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- 96e0011: chore: export and constant on middleware
  - @verdaccio/core@8.0.0-next-8.9
  - @verdaccio/config@8.0.0-next-8.9
  - @verdaccio/url@13.0.0-next-8.9
  - @verdaccio/utils@8.1.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- Updated dependencies [0588605]
- Updated dependencies [ca91b9a]
  - @verdaccio/config@8.0.0-next-8.8
  - @verdaccio/core@8.0.0-next-8.8
  - @verdaccio/url@13.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- 589ea7f: chore: move tarball utils to core
- 139861e: fix: crashes with path-to-regexp v0.1.12 express
- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7
  - @verdaccio/config@8.0.0-next-8.7
  - @verdaccio/url@13.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- 8995041: fix(middleware): allow content-type with charset
  - @verdaccio/core@8.0.0-next-8.6
  - @verdaccio/config@8.0.0-next-8.6
  - @verdaccio/url@13.0.0-next-8.6
  - @verdaccio/utils@8.1.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- Updated dependencies [ba71932]
- Updated dependencies [64a7fc0]
- Updated dependencies [4adaa83]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/config@8.0.0-next-8.5
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/url@13.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- 48aa89f: chore: request header constants
- 58e0d95: fix(middleware): error 404 when getting scoped tarballs
- 1076a89: chore(middleware): fix syntax of test files
- e93d6a3: chore: auth package requires logger as parameter
- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/config@8.0.0-next-8.4
  - @verdaccio/url@13.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- 5bb81eb: fix(middleware): encoding of scope package name
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/config@8.0.0-next-8.3
  - @verdaccio/url@13.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- e850690: fix(middleware): pass version to allow check
- Updated dependencies [6a8154c]
  - @verdaccio/config@8.0.0-next-8.2
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/url@13.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/config@8.0.0-next-8.1
- @verdaccio/url@13.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/url@13.0.0-next-8.0
  - @verdaccio/config@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d: restore legacy support
- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- 2a6ee33: fix(middleware): custom favicon
- 10dd81f: feat: complete overhaul of web user interface
- 6c5f7a4: fix(middleware): link to favicon in template
- b0946b2: Improved TS types for renderHTML() and related functions (by @tobbe in #4605)
- ccc7bd1: fix(middleware): link to favicon in template
- Updated dependencies [47f61c6]
- Updated dependencies [10dd81f]
- Updated dependencies [6e764e3]
- Updated dependencies [b0946b2]
- Updated dependencies [ccc7bd1]
- Updated dependencies [8c10a3e]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [c9962fe]
- Updated dependencies [f047cc8]
- Updated dependencies [a99a4bb]
- Updated dependencies [38b1e82]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [c31aec8]
- Updated dependencies [bd8703e]
- Updated dependencies [4d96324]
  - @verdaccio/config@7.0.0
  - @verdaccio/core@7.0.0
  - @verdaccio/url@12.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- Updated dependencies [8c10a3e]
- Updated dependencies [a05a7d8]
- Updated dependencies [7c9f3cf]
  - @verdaccio/config@7.0.0-next-8.21
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/url@12.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- ccc7bd1: fix(middleware): link to favicon in template
- Updated dependencies [ccc7bd1]
  - @verdaccio/url@12.0.0-next-7.20
  - @verdaccio/core@7.0.0-next-7.20
  - @verdaccio/config@7.0.0-next-7.20
  - @verdaccio/utils@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- 2a6ee33: fix(middleware): custom favicon
- 6c5f7a4: fix(middleware): link to favicon in template
- Updated dependencies [c31aec8]
  - @verdaccio/config@7.0.0-next-7.19
  - @verdaccio/core@7.0.0-next-7.19
  - @verdaccio/url@12.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- 10dd81f: feat: complete overhaul of web user interface
- Updated dependencies [10dd81f]
  - @verdaccio/config@7.0.0-next-7.18
  - @verdaccio/core@7.0.0-next-7.18
  - @verdaccio/url@12.0.0-next-7.18
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/config@7.0.0-next-7.17
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/url@12.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- Updated dependencies [38b1e82]
  - @verdaccio/url@12.0.0-next-7.16
  - @verdaccio/core@7.0.0-next-7.16
  - @verdaccio/config@7.0.0-next-7.16
  - @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/config@7.0.0-next-7.15
  - @verdaccio/url@12.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- b0946b2: Improved TS types for renderHTML() and related functions (by @tobbe in #4605)
- Updated dependencies [b0946b2]
  - @verdaccio/url@12.0.0-next-7.14
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/config@7.0.0-next-7.14
  - @verdaccio/utils@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [a99a4bb]
  - @verdaccio/config@7.0.0-next-7.13
  - @verdaccio/core@7.0.0-next-7.13
  - @verdaccio/url@12.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/config@7.0.0-next-7.12
- @verdaccio/url@12.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- Updated dependencies [c9962fe]
  - @verdaccio/config@7.0.0-next-7.11
  - @verdaccio/core@7.0.0-next-7.11
  - @verdaccio/url@12.0.0-next-7.11
  - @verdaccio/utils@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/config@7.0.0-next-7.10
- @verdaccio/url@12.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/config@7.0.0-next-7.9
- @verdaccio/url@12.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/config@7.0.0-next-7.8
- @verdaccio/url@12.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/config@7.0.0-next-7.7
- @verdaccio/url@12.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- Updated dependencies [4d96324]
  - @verdaccio/config@7.0.0-next.6
  - @verdaccio/core@7.0.0-next.6
  - @verdaccio/url@12.0.0-next.6
  - @verdaccio/utils@7.0.0-next.6

## 7.0.0-next.5

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/url@12.0.0-next.5
  - @verdaccio/config@7.0.0-next.5
  - @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/config@7.0.0-next.4
- @verdaccio/url@12.0.0-next.4
- @verdaccio/utils@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Minor Changes

- daceb6d87: restore legacy support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/config@7.0.0-next.3
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/url@12.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/config@7.0.0-next.2
- @verdaccio/url@12.0.0-next.2
- @verdaccio/utils@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/config@7.0.0-next.1
- @verdaccio/url@12.0.0-next.1
- @verdaccio/utils@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/config@7.0.0-next.0
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/url@12.0.0-next.0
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

- a1986e098: feat: expose middleware utils
- ae93e039d: fix: expose middleware methods
- 24b9be020: refactor: improve docker image build with strict dependencies and prod build
- 631abe1ac: feat: refactor logger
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

- 9943e2b18: fix: extract logger from middleware
- 1d1112805: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
- 7ef599cc4: fix: missing version on footer
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 4fc21146a: fix: missing logo on header
- 34f0f1101: Enable prerelease mode with **changesets**
- f859d2b1a: fix: official package "-" cannot be synced
- 65f88b826: bump logger packages
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- fa274ee44: chore: bumb up package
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
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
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
- Updated dependencies [648575aa4]
- Updated dependencies [b61f762d6]
- Updated dependencies [d43894e8f]
- Updated dependencies [154b2ecd3]
- Updated dependencies [aa763baec]
- Updated dependencies [378e907d5]
- Updated dependencies [16e38df8a]
- Updated dependencies [34f0f1101]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [dc571aabd]
- Updated dependencies [ce013d2fc]
- Updated dependencies [f859d2b1a]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [0a6412ca9]
- Updated dependencies [d08fe29d9]
- Updated dependencies [5167bb528]
- Updated dependencies [f86c31ed0]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [4b29d715b]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [8f43bf17d]
- Updated dependencies [45c03819e]
- Updated dependencies [b849128de]
  - @verdaccio/config@6.0.0
  - @verdaccio/core@6.0.0
  - @verdaccio/url@11.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.55

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/config@6.0.0-6-next.76
- @verdaccio/url@11.0.0-6-next.42
- @verdaccio/utils@6.0.0-6-next.44

## 6.0.0-6-next.54

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/config@6.0.0-6-next.75
  - @verdaccio/url@11.0.0-6-next.41
  - @verdaccio/utils@6.0.0-6-next.43

## 6.0.0-6-next.53

### Minor Changes

- ae93e039d: fix: expose middleware methods

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/config@6.0.0-6-next.74
- @verdaccio/url@11.0.0-6-next.40
- @verdaccio/utils@6.0.0-6-next.42

## 6.0.0-6-next.52

### Patch Changes

- f859d2b1a: fix: official package "-" cannot be synced
- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/config@6.0.0-6-next.73
  - @verdaccio/url@11.0.0-6-next.39
  - @verdaccio/utils@6.0.0-6-next.41

## 6.0.0-6-next.51

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/config@6.0.0-6-next.72
- @verdaccio/url@11.0.0-6-next.38
- @verdaccio/utils@6.0.0-6-next.40

## 6.0.0-6-next.50

### Patch Changes

- Updated dependencies [679c19c1b]
  - @verdaccio/config@6.0.0-6-next.71
  - @verdaccio/core@6.0.0-6-next.71
  - @verdaccio/url@11.0.0-6-next.37
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.49

### Patch Changes

- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/config@6.0.0-6-next.70
- @verdaccio/url@11.0.0-6-next.36
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.48

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/config@6.0.0-6-next.69
  - @verdaccio/url@11.0.0-6-next.35
  - @verdaccio/utils@6.0.0-6-next.37

## 6.0.0-6-next.47

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/config@6.0.0-6-next.68
- @verdaccio/url@11.0.0-6-next.34
- @verdaccio/utils@6.0.0-6-next.36

## 6.0.0-6-next.46

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/config@6.0.0-6-next.67
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/url@11.0.0-6-next.33
  - @verdaccio/utils@6.0.0-6-next.35

## 6.0.0-6-next.45

### Patch Changes

- 7ef599cc: fix: missing version on footer
  - @verdaccio/core@6.0.0-6-next.66
  - @verdaccio/url@11.0.0-6-next.32
  - @verdaccio/config@6.0.0-6-next.66
  - @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.44

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/config@6.0.0-6-next.65
  - @verdaccio/url@11.0.0-6-next.31
  - @verdaccio/utils@6.0.0-6-next.33

## 6.0.0-6-next.43

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/config@6.0.0-6-next.64
  - @verdaccio/url@11.0.0-6-next.30
  - @verdaccio/utils@6.0.0-6-next.32

## 6.0.0-6-next.42

### Patch Changes

- Updated dependencies [ddb6a223]
- Updated dependencies [dc571aab]
  - @verdaccio/config@6.0.0-6-next.63
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/url@11.0.0-6-next.29
  - @verdaccio/utils@6.0.0-6-next.31

## 6.0.0-6-next.41

### Patch Changes

- 4fc21146: fix: missing logo on header
- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/url@11.0.0-6-next.28
  - @verdaccio/config@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.40

### Patch Changes

- Updated dependencies [d167f92e]
  - @verdaccio/config@6.0.0-6-next.61
  - @verdaccio/core@6.0.0-6-next.61
  - @verdaccio/url@11.0.0-6-next.27
  - @verdaccio/utils@6.0.0-6-next.29

## 6.0.0-6-next.39

### Minor Changes

- 45c03819: refactor: render html middleware

### Patch Changes

- Updated dependencies [45c03819]
  - @verdaccio/config@6.0.0-6-next.60
  - @verdaccio/core@6.0.0-6-next.60
  - @verdaccio/url@11.0.0-6-next.26
  - @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.38

### Patch Changes

- 65f88b82: bump logger packages
  - @verdaccio/core@6.0.0-6-next.59
  - @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.37

### Patch Changes

- fa274ee4: chore: bumb up package
  - @verdaccio/core@6.0.0-6-next.58
  - @verdaccio/utils@6.0.0-6-next.26

## 6.0.0-6-next.36

### Patch Changes

- 9943e2b1: fix: extract logger from middleware
  - @verdaccio/core@6.0.0-6-next.57
  - @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.35

### Minor Changes

- a1986e09: feat: expose middleware utils

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.56
  - @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.34

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/utils@6.0.0-6-next.23
  - @verdaccio/auth@6.0.0-6-next.34
  - @verdaccio/logger@6.0.0-6-next.23

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/logger@6.0.0-6-next.22
  - @verdaccio/utils@6.0.0-6-next.22
  - @verdaccio/auth@6.0.0-6-next.33

## 6.0.0-6-next.32

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.32
- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/logger@6.0.0-6-next.21
- @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.31

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/auth@6.0.0-6-next.31
- @verdaccio/logger@6.0.0-6-next.20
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
  - @verdaccio/auth@6.0.0-6-next.30
  - @verdaccio/core@6.0.0-6-next.51
  - @verdaccio/logger@6.0.0-6-next.19
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.29

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/auth@6.0.0-6-next.29
- @verdaccio/logger@6.0.0-6-next.18
- @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/auth@6.0.0-6-next.28
- @verdaccio/logger@6.0.0-6-next.17
- @verdaccio/utils@6.0.0-6-next.17

## 6.0.0-6-next.27

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [9fc2e796]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/auth@6.0.0-6-next.27
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/logger@6.0.0-6-next.16

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/auth@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.15
- @verdaccio/utils@6.0.0-6-next.15

## 6.0.0-6-next.25

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/auth@6.0.0-6-next.25
  - @verdaccio/logger@6.0.0-6-next.14
  - @verdaccio/utils@6.0.0-6-next.14

## 6.0.0-6-next.24

### Patch Changes

- Updated dependencies [351aeeaa]
  - @verdaccio/auth@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/logger@6.0.0-6-next.13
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
  - @verdaccio/auth@6.0.0-6-next.23
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/logger@6.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.22

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.22
- @verdaccio/core@6.0.0-6-next.5
- @verdaccio/logger@6.0.0-6-next.11

## 6.0.0-6-next.21

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5
  - @verdaccio/logger@6.0.0-6-next.11
  - @verdaccio/auth@6.0.0-6-next.21
  - @verdaccio/utils@6.0.0-6-next.11

## 6.0.0-6-next.20

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.20

## 6.0.0-6-next.19

### Patch Changes

- Updated dependencies [aeff267d]
  - @verdaccio/auth@6.0.0-6-next.19

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [b78f3525]
  - @verdaccio/logger@6.0.0-6-next.10
  - @verdaccio/auth@6.0.0-6-next.18

## 6.0.0-6-next.17

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger@6.0.0-6-next.9
  - @verdaccio/auth@6.0.0-6-next.17

## 6.0.0-6-next.16

### Minor Changes

- 24b9be02: refactor: improve docker image build with strict dependencies and prod build

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.8
  - @verdaccio/auth@6.0.0-6-next.16

## 6.0.0-6-next.15

### Patch Changes

- Updated dependencies [f86c31ed]
- Updated dependencies [20c9e43e]
  - @verdaccio/utils@6.0.0-6-next.9
  - @verdaccio/auth@6.0.0-6-next.15

## 6.0.0-6-next.14

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3
  - @verdaccio/logger@6.0.0-6-next.7
  - @verdaccio/auth@6.0.0-6-next.14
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
  - @verdaccio/auth@6.0.0-6-next.13
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/logger@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.12

### Patch Changes

- Updated dependencies [2c594910]
  - @verdaccio/logger@6.0.0-6-next.5
  - @verdaccio/auth@6.0.0-6-next.12

## 6.0.0-6-next.11

### Patch Changes

- Updated dependencies [459b6fa7]
  - @verdaccio/auth@6.0.0-6-next.11
  - @verdaccio/commons-api@11.0.0-6-next.4
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.10

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.10

## 6.0.0-6-next.9

### Patch Changes

- Updated dependencies [d2c65da9]
  - @verdaccio/utils@6.0.0-6-next.5
  - @verdaccio/auth@6.0.0-6-next.9

## 6.0.0-6-next.8

### Patch Changes

- @verdaccio/auth@6.0.0-6-next.8

## 6.0.0-6-next.7

### Patch Changes

- Updated dependencies [648575aa]
  - @verdaccio/utils@6.0.0-6-next.4
  - @verdaccio/auth@6.0.0-6-next.7

## 6.0.0-6-next.6

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/auth@6.0.0-6-next.6

## 5.0.0-alpha.5

### Patch Changes

- @verdaccio/auth@5.0.0-alpha.5

## 5.0.0-alpha.4

### Patch Changes

- Updated dependencies [f8a50baa]
  - @verdaccio/auth@5.0.0-alpha.4

## 5.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/auth@5.0.0-alpha.3
  - @verdaccio/commons-api@10.0.0-alpha.3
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
  - @verdaccio/commons-api@10.0.0-alpha.2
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

- 42024c34: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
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
  - @verdaccio/commons-api@10.0.0-alpha.1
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

- 42024c346: Remove @ts-ignore and any in packages/web/src/endpoint/package.ts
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
  - @verdaccio/commons-api@10.0.0-alpha.0
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1
