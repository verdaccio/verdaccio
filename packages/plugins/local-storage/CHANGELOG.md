# Change Log

## 14.0.0-next-9.54

### Patch Changes

- Updated dependencies [77c62a4]
  - @verdaccio/core@9.0.0-next-9.54

## 14.0.0-next-9.53

### Patch Changes

- @verdaccio/core@9.0.0-next-9.53

## 14.0.0-next-9.52

### Patch Changes

- @verdaccio/core@9.0.0-next-9.52

## 14.0.0-next-9.51

### Patch Changes

- @verdaccio/core@9.0.0-next-9.51

## 14.0.0-next-9.50

### Patch Changes

- 9ada3b9: Verdaccio now ships a smaller manifest viewer and no longer depends directly on Lodash.
  
  The registry uses native JavaScript and shared core utilities to merge configuration and plugin settings. The web UI loads the JSON tree on demand, keeps large version lists collapsed and lets you copy individual values or the entire manifest. No configuration changes or migration are required.
- Updated dependencies [9ada3b9]
  - @verdaccio/core@9.0.0-next-9.50

## 14.0.0-next-9.49

### Patch Changes

- @verdaccio/core@9.0.0-next-9.49

## 14.0.0-next-9.48

### Patch Changes

- @verdaccio/core@9.0.0-next-9.48

## 14.0.0-next-9.47

### Patch Changes

- @verdaccio/core@9.0.0-next-9.47

## 14.0.0-next-9.46

### Patch Changes

- @verdaccio/core@9.0.0-next-9.46

## 14.0.0-next-9.45

### Patch Changes

- @verdaccio/core@9.0.0-next-9.45

## 14.0.0-next-9.44

### Patch Changes

- @verdaccio/core@9.0.0-next-9.44

## 14.0.0-next-9.43

### Patch Changes

- Updated dependencies [aeaf4d8]
  - @verdaccio/core@9.0.0-next-9.43

## 14.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42

## 14.0.0-next-9.41

### Patch Changes

- @verdaccio/core@9.0.0-next-9.41

## 14.0.0-next-9.40

### Patch Changes

- @verdaccio/core@9.0.0-next-9.40

## 14.0.0-next-9.39

### Patch Changes

- @verdaccio/core@9.0.0-next-9.39

## 14.0.0-next-9.38

### Patch Changes

- @verdaccio/core@9.0.0-next-9.38

## 14.0.0-next-9.37

### Patch Changes

- 8a6e1a1: Update runtime dependencies across the registry and run the official Docker image on Node.js 26.
  
  The Docker image now builds and runs on `node:26-alpine`, the Node.js line that becomes Active LTS on 28 October 2026; Node.js 24 entered maintenance on 20 October. Operators who extend the image should check that any native addons they install support Node.js 26.
  
  The uplink, notification and audit HTTP client moves to `got` 16. Verdaccio does not use the options removed in that release (the HTTP/2 agent slot, `dnsCache` and the old `auth` stubs), so uplink configuration, `agent_options` and `https_proxy` behave as before. Uplink responses with an error status, such as a 404 for a package the uplink does not have, keep appearing in the `http` log as they did with `got` 15. The CLI moves to `chalk` 6 and the web UI's README renderer to `marked` 18.
  
  The remaining updates are minor or patch releases: `express` 5.3.0 in every package that serves HTTP, `express-rate-limit` 8.7.1, `pino` 10.4.0, `js-yaml` 5.5.0, `tar-stream` 3.2.2, `sanitize-filename` 1.6.4, `process-warning` 5.1.1 and `memfs` 4.80.0. No configuration changes are required.
- 0fc3051: Reject tarball uploads when destination setup fails, propagate cancellation before the file opens, and prevent premature stream closure from recording a successful upload. Clean failed upload files after their descriptors close so incomplete tarballs are not kept as final files.
  
  Wait for the temporary tarball to be renamed before recording upload success, and propagate rename and descriptor-close failures to the caller. Verify cleanup, preservation of existing files, retries, and complete binary uploads with the real filesystem.
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37

## 14.0.0-next-9.36

### Patch Changes

- @verdaccio/core@9.0.0-next-9.36

## 14.0.0-next-9.35

### Patch Changes

- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35

## 14.0.0-next-9.34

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
- 0cac607: Align package name validation with npm.
  
  `@verdaccio/core` now includes `validatePackageName`, which returns whether a name follows the npm package name rules for existing packages. `validatePackage` uses it, so it now also rejects names that start with an underscore, contain characters that are not URL-friendly, or use `@` without a scope. Names with capital letters, names longer than 214 characters and names that start with a hyphen remain valid, so existing packages can still be served. `validateName`, used for route parameters such as versions, dist-tags and tarball file names, does not change.
  
  `@verdaccio/local-storage` only provides storage when the package folder matches the package name exactly.
  
  Requests that use such names are rejected as invalid (HTTP 400). Registry configuration does not need to change.
- b6cc475: Improve validation of API token lookups in the `@verdaccio/local-storage` and `verdaccio-memory` token stores, which now consider only stored entries. Existing token databases need no migration.
- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
  - @verdaccio/core@9.0.0-next-9.34

## 14.0.0-next-9.33

### Patch Changes

- @verdaccio/core@9.0.0-next-9.33

## 14.0.0-next-9.32

### Patch Changes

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
- Updated dependencies [59f1350]
  - @verdaccio/core@9.0.0-next-9.32

## 14.0.0-next-9.31

### Patch Changes

- 7054084: fix: failed tarball downloads must not crash the registry nor be renamed into place
  
  When an uplink download failed (for example a timeout), three cleanup paths
  raced over the same temporal file: the unconditional close handler renamed
  the truncated temporal file to the final tarball name, and the error and
  abort listeners then both tried to unlink it — the second unlink rejected
  with ENOENT from an event listener and surfaced as an uncaught exception
  ("please report this bug").
  
  An errored or aborted write now never renames the temporal file (a
  truncated tarball must not appear under the final name), and the temporal
  cleanup is idempotent and never throws: ENOENT is expected when the other
  path got there first, anything else is logged as a warning.
- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31

## 14.0.0-next-9.30

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30

## 14.0.0-next-9.29

### Patch Changes

- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29

## 14.0.0-next-9.28

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28

## 14.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.27

## 14.0.0-next-9.26

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26

## 14.0.0-next-9.25

### Patch Changes

- @verdaccio/core@9.0.0-next-9.25

## 14.0.0-next-9.24

### Patch Changes

- be34664: fix(local-storage): uncontrolled data used in path expression
  - @verdaccio/core@9.0.0-next-9.24

## 14.0.0-next-9.23

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23

## 14.0.0-next-9.22

### Patch Changes

- Updated dependencies [c499c4e]
  - @verdaccio/core@9.0.0-next-9.22

## 14.0.0-next-9.21

### Patch Changes

- Updated dependencies [5aa8cca]
  - @verdaccio/core@9.0.0-next-9.21

## 14.0.0-next-9.20

### Patch Changes

- @verdaccio/core@9.0.0-next-9.20

## 14.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
  - @verdaccio/file-locking@14.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.19

## 14.0.0-next-9.18

### Patch Changes

- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
  - @verdaccio/core@9.0.0-next-9.18

## 14.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/core@9.0.0-next-9.17
  - @verdaccio/file-locking@14.0.0-next-9.3

## 14.0.0-next-9.16

### Patch Changes

- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/file-locking@14.0.0-next-9.2

## 14.0.0-next-9.15

### Patch Changes

- @verdaccio/core@9.0.0-next-9.15
- @verdaccio/file-locking@14.0.0-next-9.2

## 14.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14

## 14.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13

## 14.0.0-next-9.12

### Patch Changes

- @verdaccio/core@9.0.0-next-9.12

## 14.0.0-next-9.11

### Patch Changes

- @verdaccio/core@9.0.0-next-9.11

## 14.0.0-next-9.10

### Patch Changes

- @verdaccio/core@9.0.0-next-9.10
- @verdaccio/file-locking@14.0.0-next-9.2

## 14.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9

## 14.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
  - @verdaccio/core@9.0.0-next-9.8

## 14.0.0-next-9.7

### Patch Changes

- e500b84: chore: remove unused @verdaccio/utils
  - @verdaccio/core@9.0.0-next-9.7
  - @verdaccio/file-locking@14.0.0-next-9.2

## 14.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/file-locking@14.0.0-next-9.2
  - @verdaccio/utils@9.0.0-next-9.6

## 14.0.0-next-9.5

### Patch Changes

- 1d5462f: chore: finish update vitest to 4.1.0
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/file-locking@14.0.0-next-9.2
  - @verdaccio/utils@9.0.0-next-9.5

## 14.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/core@9.0.0-next-9.4
  - @verdaccio/file-locking@14.0.0-next-9.1
  - @verdaccio/utils@9.0.0-next-9.4

## 14.0.0-next-9.3

### Patch Changes

- @verdaccio/core@9.0.0-next-9.3
- @verdaccio/file-locking@14.0.0-next-9.0
- @verdaccio/utils@9.0.0-next-9.3

## 14.0.0-next-9.2

### Patch Changes

- @verdaccio/core@9.0.0-next-9.2
- @verdaccio/utils@9.0.0-next-9.2

## 14.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/utils@9.0.0-next-9.1

## 14.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
  - @verdaccio/core@9.0.0-next-9.0
  - @verdaccio/file-locking@14.0.0-next-9.0
  - @verdaccio/utils@9.0.0-next-9.0

## 13.0.0-next-8.31

### Minor Changes

- b5eccfc: feat: remove rematch refactor ui

### Patch Changes

- a7831bf: fix: sanitize tmp filename
- 75c526c: fix: error checking storage directory
  - @verdaccio/core@8.0.0-next-8.31
  - @verdaccio/file-locking@13.0.0-next-8.6
  - @verdaccio/utils@8.1.0-next-8.31

## 13.0.0-next-8.30

### Patch Changes

- @verdaccio/core@8.0.0-next-8.30
- @verdaccio/utils@8.1.0-next-8.30

## 13.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [184632c]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/utils@8.1.0-next-8.29

## 13.0.0-next-8.28

### Patch Changes

- @verdaccio/core@8.0.0-next-8.28
- @verdaccio/utils@8.1.0-next-8.28

## 13.0.0-next-8.27

### Patch Changes

- @verdaccio/core@8.0.0-next-8.27
- @verdaccio/file-locking@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.27

## 13.0.0-next-8.26

### Patch Changes

- @verdaccio/core@8.0.0-next-8.26
- @verdaccio/file-locking@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.26

## 13.0.0-next-8.25

### Patch Changes

- b24f513: chore(lint): switch rules from jest to vitest
  - @verdaccio/core@8.0.0-next-8.25
  - @verdaccio/utils@8.1.0-next-8.25

## 13.0.0-next-8.24

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/utils@8.1.0-next-8.24

## 13.0.0-next-8.23

### Patch Changes

- @verdaccio/core@8.0.0-next-8.23
- @verdaccio/file-locking@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.23

## 13.0.0-next-8.22

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- Updated dependencies [67e667b]
- Updated dependencies [60ef8ff]
  - @verdaccio/file-locking@13.0.0-next-8.6
  - @verdaccio/core@8.0.0-next-8.22
  - @verdaccio/utils@8.1.0-next-8.22

## 13.0.0-next-8.21

### Patch Changes

- Updated dependencies [f8a321f]
  - @verdaccio/core@8.0.0-next-8.21
  - @verdaccio/utils@8.1.0-next-8.21

## 13.0.0-next-8.20

### Patch Changes

- Updated dependencies [08e1b21]
- Updated dependencies [6a4d6dd]
  - @verdaccio/file-locking@13.0.0-next-8.5
  - @verdaccio/core@8.0.0-next-8.20
  - @verdaccio/utils@8.1.0-next-8.20

## 13.0.0-next-8.19

### Patch Changes

- 75a6b32: chore(deps): local-storage
- Updated dependencies [4e14aff]
- Updated dependencies [9350431]
  - @verdaccio/utils@8.1.0-next-8.19
  - @verdaccio/file-locking@13.0.0-next-8.4
  - @verdaccio/core@8.0.0-next-8.19

## 13.0.0-next-8.18

### Patch Changes

- @verdaccio/core@8.0.0-next-8.18

## 13.0.0-next-8.17

### Patch Changes

- Updated dependencies [96d2f0f]
  - @verdaccio/core@8.0.0-next-8.17

## 13.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- 7751a55: fix(local-storage): uncontrolled data used in path expression
- Updated dependencies [9509b63]
- Updated dependencies [626ae6a]
- Updated dependencies [acb8a99]
- Updated dependencies [b19ddca]
  - @verdaccio/core@8.0.0-next-8.16
  - @verdaccio/file-locking@13.0.0-next-8.3

## 13.0.0-next-8.15

### Patch Changes

- @verdaccio/core@8.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15

## 13.0.0-next-8.14

### Patch Changes

- b9fea38: chore: cleanup utils
- Updated dependencies [b9fea38]
  - @verdaccio/core@8.0.0-next-8.14
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/file-locking@13.0.0-next-8.3

## 13.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- 30fec6f: chore: remove obsolete test data from local-storage
- Updated dependencies [b3fa5df]
- Updated dependencies [2eb8cc2]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/utils@8.1.0-next-8.13
  - @verdaccio/core@8.0.0-next-8.13
  - @verdaccio/file-locking@13.0.0-next-8.3

## 13.0.0-next-8.12

### Patch Changes

- Updated dependencies [95ac124]
  - @verdaccio/core@8.0.0-next-8.12
  - @verdaccio/utils@8.1.0-next-8.12

## 13.0.0-next-8.11

### Patch Changes

- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/core@8.0.0-next-8.11

## 13.0.0-next-8.10

### Patch Changes

- @verdaccio/core@8.0.0-next-8.10
- @verdaccio/utils@8.1.0-next-8.10

## 13.0.0-next-8.9

### Patch Changes

- @verdaccio/core@8.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9

## 13.0.0-next-8.8

### Patch Changes

- @verdaccio/core@8.0.0-next-8.8
- @verdaccio/file-locking@13.0.0-next-8.2
- @verdaccio/utils@8.1.0-next-8.8

## 13.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
  - @verdaccio/core@8.0.0-next-8.7
  - @verdaccio/utils@8.1.0-next-8.7

## 13.0.0-next-8.6

### Patch Changes

- @verdaccio/core@8.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6

## 13.0.0-next-8.5

### Patch Changes

- a049bba: chore(tests): temp folder naming
- ff78ea6: chore: local storage debug messages
- 3967a52: chore: tweak error logging messages
- Updated dependencies [64a7fc0]
- Updated dependencies [5cbee6f]
- Updated dependencies [a049bba]
  - @verdaccio/core@8.0.0-next-8.5
  - @verdaccio/file-locking@13.0.0-next-8.2
  - @verdaccio/utils@8.1.0-next-8.5

## 13.0.0-next-8.4

### Patch Changes

- Updated dependencies [48aa89f]
- Updated dependencies [58e0d95]
- Updated dependencies [e93d6a3]
  - @verdaccio/core@8.0.0-next-8.4
  - @verdaccio/file-locking@13.0.0-next-8.2
  - @verdaccio/utils@8.1.0-next-8.4

## 13.0.0-next-8.3

### Patch Changes

- 5731e88: fix: code scan issues
  - @verdaccio/core@8.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3

## 13.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/core@8.0.0-next-8.2
  - @verdaccio/file-locking@13.0.0-next-8.1
  - @verdaccio/utils@7.1.0-next-8.2

## 13.0.0-next-8.1

### Patch Changes

- @verdaccio/core@8.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1

## 13.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/file-locking@13.0.0-next-8.0
  - @verdaccio/core@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 12.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- 4ac3aea: chore: reduce log to info if database is not found
- 7c9f3cf: chore: improve startup logging
- 1bae121: fix: error when writing tarball (missing folder)
- Updated dependencies [47f61c6]
- Updated dependencies [6e764e3]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [f047cc8]
- Updated dependencies [7c9f3cf]
- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0
  - @verdaccio/file-locking@12.0.0
  - @verdaccio/utils@7.0.0

## 12.0.0-next-8.21

### Patch Changes

- 7c9f3cf: chore: improve startup logging
- Updated dependencies [7c9f3cf]
  - @verdaccio/core@7.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21

## 12.0.0-next-7.20

### Patch Changes

- @verdaccio/core@7.0.0-next-7.20
- @verdaccio/utils@7.0.0-next-7.20

## 12.0.0-next-7.19

### Patch Changes

- @verdaccio/core@7.0.0-next-7.19
- @verdaccio/utils@7.0.0-next-7.19

## 12.0.0-next-7.18

### Patch Changes

- @verdaccio/core@7.0.0-next-7.18
- @verdaccio/file-locking@12.0.0-next.1
- @verdaccio/utils@7.0.0-next-7.18

## 12.0.0-next-7.17

### Patch Changes

- Updated dependencies [6e764e3]
  - @verdaccio/core@7.0.0-next-7.17
  - @verdaccio/file-locking@12.0.0-next.1
  - @verdaccio/utils@7.0.0-next-7.17

## 12.0.0-next-7.16

### Patch Changes

- @verdaccio/core@7.0.0-next-7.16
- @verdaccio/utils@7.0.0-next-7.16

## 12.0.0-next-7.15

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/core@7.0.0-next-7.15
  - @verdaccio/file-locking@12.0.0-next.1
  - @verdaccio/utils@7.0.0-next-7.15

## 12.0.0-next-7.14

### Patch Changes

- 4ac3aea: chore: reduce log to info if database is not found
- 1bae121: fix: error when writing tarball (missing folder)
  - @verdaccio/core@7.0.0-next-7.14
  - @verdaccio/utils@7.0.0-next-7.14

## 12.0.0-next-7.13

### Patch Changes

- @verdaccio/core@7.0.0-next-7.13
- @verdaccio/utils@7.0.0-next-7.13

## 12.0.0-next-7.12

### Patch Changes

- @verdaccio/core@7.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12

## 12.0.0-next-7.11

### Patch Changes

- @verdaccio/core@7.0.0-next-7.11
- @verdaccio/utils@7.0.0-next-7.11

## 12.0.0-next-7.10

### Patch Changes

- @verdaccio/core@7.0.0-next-7.10
- @verdaccio/utils@7.0.0-next-7.10

## 12.0.0-next-7.9

### Patch Changes

- @verdaccio/core@7.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9

## 12.0.0-next-7.8

### Patch Changes

- @verdaccio/core@7.0.0-next-7.8
- @verdaccio/utils@7.0.0-next-7.8

## 12.0.0-next-7.7

### Patch Changes

- @verdaccio/core@7.0.0-next-7.7
- @verdaccio/utils@7.0.0-next-7.7

## 12.0.0-next.6

### Patch Changes

- @verdaccio/core@7.0.0-next.6
- @verdaccio/utils@7.0.0-next.6

## 12.0.0-next.5

### Patch Changes

- Updated dependencies [f047cc8]
  - @verdaccio/core@7.0.0-next.5
  - @verdaccio/file-locking@12.0.0-next.1
  - @verdaccio/utils@7.0.0-next.5

## 12.0.0-next.4

### Patch Changes

- @verdaccio/core@7.0.0-next.4
- @verdaccio/utils@7.0.0-next.4

## 12.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/core@7.0.0-next.3
  - @verdaccio/file-locking@12.0.0-next.1
  - @verdaccio/utils@7.0.0-next.3

## 12.0.0-next.2

### Patch Changes

- @verdaccio/core@7.0.0-next.2
- @verdaccio/utils@7.0.0-next.2

## 12.0.0-next.1

### Patch Changes

- @verdaccio/core@7.0.0-next.1
- @verdaccio/utils@7.0.0-next.1

## 12.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/core@7.0.0-next.0
  - @verdaccio/file-locking@12.0.0-next.0
  - @verdaccio/utils@7.0.0-next.0

## 11.0.0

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

### Minor Changes

- ef88da3b4: feat: improve support for fs promises older nodejs
- 631abe1ac: feat: refactor logger
- 1b217fd34: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

- e54ec4b5d: feat: remove level dependency by lowdb for npm token cli as storage

  ### new npm token database

  There will be a new database located in your storage named `.token-db.json` which
  will store all references to created tokens, **it does not store tokens**, just
  mask of them and related metadata required to reference them.

  #### Breaking change

  If you were relying on `npm token` experiment. This PR will replace the
  used database (level) by a json plain based one (lowbd) which does not
  require Node.js C++ compilation step and has less dependencies. Since was
  a experiment there is no migration step.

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

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- df0da3d69: Added core-js missing from dependencies though referenced in .js sources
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
  - @verdaccio/file-locking@11.0.0
  - @verdaccio/utils@6.0.0

## 11.0.0-6-next.46

### Patch Changes

- @verdaccio/core@6.0.0-6-next.76
- @verdaccio/utils@6.0.0-6-next.44

## 11.0.0-6-next.45

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/core@6.0.0-6-next.75
  - @verdaccio/utils@6.0.0-6-next.43

## 11.0.0-6-next.44

### Patch Changes

- @verdaccio/core@6.0.0-6-next.74
- @verdaccio/utils@6.0.0-6-next.42

## 11.0.0-6-next.43

### Patch Changes

- Updated dependencies [f859d2b1a]
  - @verdaccio/core@6.0.0-6-next.73
  - @verdaccio/utils@6.0.0-6-next.41

## 11.0.0-6-next.42

### Patch Changes

- @verdaccio/core@6.0.0-6-next.72
- @verdaccio/utils@6.0.0-6-next.40

## 11.0.0-6-next.41

### Patch Changes

- @verdaccio/core@6.0.0-6-next.71
- @verdaccio/utils@6.0.0-6-next.39

## 11.0.0-6-next.40

### Patch Changes

- @verdaccio/core@6.0.0-6-next.70
- @verdaccio/utils@6.0.0-6-next.38

## 11.0.0-6-next.39

### Patch Changes

- Updated dependencies [c9d1af0e]
  - @verdaccio/core@6.0.0-6-next.69
  - @verdaccio/utils@6.0.0-6-next.37

## 11.0.0-6-next.38

### Patch Changes

- @verdaccio/core@6.0.0-6-next.68
- @verdaccio/utils@6.0.0-6-next.36

## 11.0.0-6-next.37

### Patch Changes

- Updated dependencies [16e38df8]
  - @verdaccio/core@6.0.0-6-next.67
  - @verdaccio/utils@6.0.0-6-next.35
  - @verdaccio/file-locking@11.0.0-6-next.7

## 11.0.0-6-next.36

### Patch Changes

- @verdaccio/core@6.0.0-6-next.66
- @verdaccio/file-locking@11.0.0-6-next.7
- @verdaccio/utils@6.0.0-6-next.34

## 11.0.0-6-next.35

### Patch Changes

- Updated dependencies [a1da1130]
  - @verdaccio/core@6.0.0-6-next.65
  - @verdaccio/utils@6.0.0-6-next.33

## 11.0.0-6-next.34

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/core@6.0.0-6-next.64
  - @verdaccio/utils@6.0.0-6-next.32
  - @verdaccio/file-locking@11.0.0-6-next.7

## 11.0.0-6-next.33

### Patch Changes

- Updated dependencies [dc571aab]
  - @verdaccio/core@6.0.0-6-next.63
  - @verdaccio/utils@6.0.0-6-next.31
  - @verdaccio/file-locking@11.0.0-6-next.7

## 11.0.0-6-next.32

### Patch Changes

- Updated dependencies [378e907d]
  - @verdaccio/core@6.0.0-6-next.62
  - @verdaccio/file-locking@11.0.0-6-next.7
  - @verdaccio/utils@6.0.0-6-next.30

## 11.0.0-6-next.31

### Patch Changes

- @verdaccio/core@6.0.0-6-next.61
- @verdaccio/utils@6.0.0-6-next.29

## 11.0.0-6-next.30

### Patch Changes

- @verdaccio/core@6.0.0-6-next.60
- @verdaccio/file-locking@11.0.0-6-next.7
- @verdaccio/utils@6.0.0-6-next.28

## 11.0.0-6-next.29

### Patch Changes

- @verdaccio/core@6.0.0-6-next.59
- @verdaccio/utils@6.0.0-6-next.27

## 11.0.0-6-next.28

### Patch Changes

- @verdaccio/core@6.0.0-6-next.58
- @verdaccio/utils@6.0.0-6-next.26

## 11.0.0-6-next.27

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57
- @verdaccio/utils@6.0.0-6-next.25

## 11.0.0-6-next.26

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/core@6.0.0-6-next.56

## 11.0.0-6-next.25

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55
  - @verdaccio/utils@6.0.0-6-next.23

## 11.0.0-6-next.24

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/file-locking@11.0.0-6-next.7
  - @verdaccio/utils@6.0.0-6-next.22

## 11.0.0-6-next.23

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53
- @verdaccio/file-locking@11.0.0-6-next.6
- @verdaccio/utils@6.0.0-6-next.21

## 11.0.0-6-next.22

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52
- @verdaccio/utils@6.0.0-6-next.20

## 11.0.0-6-next.21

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

## 11.0.0-6-next.20

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50
- @verdaccio/utils@6.0.0-6-next.18

## 11.0.0-6-next.19

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49
- @verdaccio/utils@6.0.0-6-next.17

## 11.0.0-6-next.18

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

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/file-locking@11.0.0-6-next.6

## 11.0.0-6-next.17

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47
- @verdaccio/utils@6.0.0-6-next.15

## 11.0.0-6-next.16

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8
  - @verdaccio/utils@6.0.0-6-next.14
  - @verdaccio/file-locking@11.0.0-6-next.6

## 11.0.0-6-next.15

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7
  - @verdaccio/file-locking@11.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.13

## 11.0.0-6-next.14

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

- @verdaccio/core@6.0.0-6-next.6
- @verdaccio/file-locking@11.0.0-6-next.5

## 11.0.0-6-next.13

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
  - @verdaccio/file-locking@11.0.0-6-next.5

## 11.0.0-6-next.12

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
  - @verdaccio/file-locking@11.0.0-6-next.4
  - @verdaccio/streams@11.0.0-6-next.5

## 11.0.0-6-next.11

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

### Patch Changes

- Updated dependencies [24b9be02]
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/file-locking@11.0.0-6-next.4
  - @verdaccio/streams@11.0.0-6-next.5

## 11.0.0-6-next.10

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3

## 11.0.0-6-next.9

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [154b2ecd]
  - @verdaccio/core@6.0.0-6-next.2
  - @verdaccio/file-locking@11.0.0-6-next.4
  - @verdaccio/streams@11.0.0-6-next.5

## 11.0.0-6-next.8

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
  - @verdaccio/core@6.0.0-6-next.1
  - @verdaccio/streams@11.0.0-6-next.4
  - @verdaccio/file-locking@11.0.0-alpha.3

## 11.0.0-6-next.7

### Patch Changes

- df0da3d6: Added core-js missing from dependencies though referenced in .js sources

## 11.0.0-6-next.6

### Minor Changes

- 1b217fd3: Some verdaccio modules depend on 'mkdirp' library which provides recursive directory creation functionality.
  NodeJS can do this out of the box since v.10.12. The last commit in 'mkdirp' was made in early 2016, and it's mid 2021 now.
  Time to stick with a built-in library solution!

  - All 'mkdirp' calls are replaced with appropriate 'fs' calls.

## 11.0.0-6-next.5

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

## 10.0.0-alpha.4

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/commons-api@10.0.0-alpha.3
  - @verdaccio/file-locking@10.0.0-alpha.3
  - @verdaccio/streams@10.0.0-alpha.3

## 10.0.0-alpha.3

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
  - @verdaccio/file-locking@10.0.0-alpha.2
  - @verdaccio/streams@10.0.0-alpha.2

## 10.0.0-alpha.2

### Minor Changes

- 2a327c4b: feat: remove level dependency by lowdb for npm token cli as storage

  ### new npm token database

  There will be a new database located in your storage named `.token-db.json` which
  will store all references to created tokens, **it does not store tokens**, just
  mask of them and related metadata required to reference them.

  #### Breaking change

  If you were relying on `npm token` experiment. This PR will replace the
  used database (level) by a json plain based one (lowbd) which does not
  require Node.js C++ compilation step and has less dependencies. Since was
  a experiment there is no migration step.

## 10.0.0-alpha.1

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
  - @verdaccio/file-locking@10.0.0-alpha.1
  - @verdaccio/streams@10.0.0-alpha.1

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [9.7.2](https://github.com/verdaccio/monorepo/compare/v9.7.1...v9.7.2) (2020-07-20)

**Note:** Version bump only for package @verdaccio/local-storage

## [9.7.1](https://github.com/verdaccio/monorepo/compare/v9.7.0...v9.7.1) (2020-07-10)

### Bug Fixes

- update dependencies ([#375](https://github.com/verdaccio/monorepo/issues/375)) ([1e7aeec](https://github.com/verdaccio/monorepo/commit/1e7aeec31b056979285e272793a95b8c75d57c77))

# [9.7.0](https://github.com/verdaccio/monorepo/compare/v9.6.1...v9.7.0) (2020-06-24)

**Note:** Version bump only for package @verdaccio/local-storage

## [9.6.1](https://github.com/verdaccio/monorepo/compare/v9.6.0...v9.6.1) (2020-06-07)

**Note:** Version bump only for package @verdaccio/local-storage

## [9.5.1](https://github.com/verdaccio/monorepo/compare/v9.5.0...v9.5.1) (2020-06-03)

### Bug Fixes

- restore Node v8 support ([#361](https://github.com/verdaccio/monorepo/issues/361)) ([9be55a1](https://github.com/verdaccio/monorepo/commit/9be55a1deebe954e8eef9edc59af9fd16e29daed))

# [9.5.0](https://github.com/verdaccio/monorepo/compare/v9.4.1...v9.5.0) (2020-05-02)

**Note:** Version bump only for package @verdaccio/local-storage

# [9.4.0](https://github.com/verdaccio/monorepo/compare/v9.3.4...v9.4.0) (2020-03-21)

**Note:** Version bump only for package @verdaccio/local-storage

## [9.3.4](https://github.com/verdaccio/monorepo/compare/v9.3.3...v9.3.4) (2020-03-11)

### Bug Fixes

- update mkdirp@1.0.3 ([#341](https://github.com/verdaccio/monorepo/issues/341)) ([96db337](https://github.com/verdaccio/monorepo/commit/96db3378a4f2334ec89cfb113af95e9a3a6eb050))

## [9.3.2](https://github.com/verdaccio/monorepo/compare/v9.3.1...v9.3.2) (2020-03-08)

### Bug Fixes

- update dependencies ([#332](https://github.com/verdaccio/monorepo/issues/332)) ([b6165ae](https://github.com/verdaccio/monorepo/commit/b6165aea9b7e4012477081eae68bfa7159c58f56))

## [9.3.1](https://github.com/verdaccio/monorepo/compare/v9.3.0...v9.3.1) (2020-02-23)

**Note:** Version bump only for package @verdaccio/local-storage

# [9.3.0](https://github.com/verdaccio/monorepo/compare/v9.2.0...v9.3.0) (2020-01-29)

**Note:** Version bump only for package @verdaccio/local-storage

# [9.0.0](https://github.com/verdaccio/monorepo/compare/v8.5.3...v9.0.0) (2020-01-07)

### Bug Fixes

- prevent circular structure exception ([#312](https://github.com/verdaccio/monorepo/issues/312)) ([f565461](https://github.com/verdaccio/monorepo/commit/f565461f5bb2873467eeb4372a12fbf4a4974d17))

## [8.5.2](https://github.com/verdaccio/monorepo/compare/v8.5.1...v8.5.2) (2019-12-25)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.5.1](https://github.com/verdaccio/monorepo/compare/v8.5.0...v8.5.1) (2019-12-24)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.5.0](https://github.com/verdaccio/monorepo/compare/v8.4.2...v8.5.0) (2019-12-22)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.4.2](https://github.com/verdaccio/monorepo/compare/v8.4.1...v8.4.2) (2019-11-23)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.4.1](https://github.com/verdaccio/monorepo/compare/v8.4.0...v8.4.1) (2019-11-22)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.4.0](https://github.com/verdaccio/monorepo/compare/v8.3.0...v8.4.0) (2019-11-22)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.3.0](https://github.com/verdaccio/monorepo/compare/v8.2.0...v8.3.0) (2019-10-27)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.2.0](https://github.com/verdaccio/monorepo/compare/v8.2.0-next.0...v8.2.0) (2019-10-23)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.2.0-next.0](https://github.com/verdaccio/monorepo/compare/v8.1.4...v8.2.0-next.0) (2019-10-08)

### Bug Fixes

- fixed lint errors ([5e677f7](https://github.com/verdaccio/monorepo/commit/5e677f7))

## [8.1.2](https://github.com/verdaccio/monorepo/compare/v8.1.1...v8.1.2) (2019-09-29)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.1.1](https://github.com/verdaccio/monorepo/compare/v8.1.0...v8.1.1) (2019-09-26)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.1.0](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.1...v8.1.0) (2019-09-07)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.0.1-next.1](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.0...v8.0.1-next.1) (2019-08-29)

**Note:** Version bump only for package @verdaccio/local-storage

## [8.0.1-next.0](https://github.com/verdaccio/monorepo/compare/v8.0.0...v8.0.1-next.0) (2019-08-29)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.0.0](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.4...v8.0.0) (2019-08-22)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.0.0-next.4](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.3...v8.0.0-next.4) (2019-08-18)

**Note:** Version bump only for package @verdaccio/local-storage

# [8.0.0-next.3](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.2...v8.0.0-next.3) (2019-08-16)

### Bug Fixes

- restore closure ([32b9d7e](https://github.com/verdaccio/monorepo/commit/32b9d7e))
- **build:** error on types for fs callback ([cc35acb](https://github.com/verdaccio/monorepo/commit/cc35acb))
- Add DATE and VERSION in search result ([e352b75](https://github.com/verdaccio/monorepo/commit/e352b75))
- avoid open write stream if resource exist [#1191](https://github.com/verdaccio/monorepo/issues/1191) ([f041d3f](https://github.com/verdaccio/monorepo/commit/f041d3f))
- bug fixing integration ([6c75ac8](https://github.com/verdaccio/monorepo/commit/6c75ac8))
- build before publish ([cd6c7ff](https://github.com/verdaccio/monorepo/commit/cd6c7ff))
- check whether path exist before return result ([a4d2af1](https://github.com/verdaccio/monorepo/commit/a4d2af1))
- flow issues ([f42a284](https://github.com/verdaccio/monorepo/commit/f42a284))
- ignore flow on this one, we need it ([c8e0b2b](https://github.com/verdaccio/monorepo/commit/c8e0b2b))
- local storage requires package.json file for read, save and create all the time ([33c847b](https://github.com/verdaccio/monorepo/commit/33c847b))
- migration from main repository merge [#306](https://github.com/verdaccio/monorepo/issues/306) ([8fbe86e](https://github.com/verdaccio/monorepo/commit/8fbe86e))
- missing callback ([abfc422](https://github.com/verdaccio/monorepo/commit/abfc422))
- missing error code ([7121939](https://github.com/verdaccio/monorepo/commit/7121939))
- move to local storage the fs location handler ([3b12083](https://github.com/verdaccio/monorepo/commit/3b12083))
- mtimeMs is not backward compatible ([c6f74eb](https://github.com/verdaccio/monorepo/commit/c6f74eb))
- remove temp file whether is emtpy and fails ([655102f](https://github.com/verdaccio/monorepo/commit/655102f))
- remove uncessary async ([3e3e3a6](https://github.com/verdaccio/monorepo/commit/3e3e3a6))
- remove unused parameters ([554e301](https://github.com/verdaccio/monorepo/commit/554e301))
- restore build path ([4902042](https://github.com/verdaccio/monorepo/commit/4902042))
- return time as milliseconds ([15467ba](https://github.com/verdaccio/monorepo/commit/15467ba))
- sync after set secret ([2abae4f](https://github.com/verdaccio/monorepo/commit/2abae4f))
- temp files are written into the storage ([89a1dc8](https://github.com/verdaccio/monorepo/commit/89a1dc8))
- unit test ([995a27c](https://github.com/verdaccio/monorepo/commit/995a27c))
- update @verdaccio/file-locking@1.0.0 ([9bd36f0](https://github.com/verdaccio/monorepo/commit/9bd36f0))
- update lodash types ([184466c](https://github.com/verdaccio/monorepo/commit/184466c))

### Features

- token support with level.js ([#168](https://github.com/verdaccio/monorepo/issues/168)) ([ca877ff](https://github.com/verdaccio/monorepo/commit/ca877ff))
- **build:** standardize build ([33fe090](https://github.com/verdaccio/monorepo/commit/33fe090))
- change new db name to verdaccio ([#83](https://github.com/verdaccio/monorepo/issues/83)) ([edfca9f](https://github.com/verdaccio/monorepo/commit/edfca9f))
- drop node v6 support ([664f288](https://github.com/verdaccio/monorepo/commit/664f288))
- implement search ([2e2bb32](https://github.com/verdaccio/monorepo/commit/2e2bb32))
- migrate to typescript ([c439d25](https://github.com/verdaccio/monorepo/commit/c439d25))
- update database method with callbacks ([ef202a9](https://github.com/verdaccio/monorepo/commit/ef202a9))
- update minor dependencies ([007b026](https://github.com/verdaccio/monorepo/commit/007b026))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.3.0](https://github.com/verdaccio/local-storage/compare/v2.2.1...v2.3.0) (2019-08-13)

### Bug Fixes

- restore closure ([8ec27f2](https://github.com/verdaccio/local-storage/commit/8ec27f2))

### Features

- add logging for each method ([3c915c7](https://github.com/verdaccio/local-storage/commit/3c915c7))
- token support with level.js ([#168](https://github.com/verdaccio/local-storage/issues/168)) ([16727bd](https://github.com/verdaccio/local-storage/commit/16727bd))

### [2.2.1](https://github.com/verdaccio/local-storage/compare/v2.2.0...v2.2.1) (2019-06-30)

### Bug Fixes

- **build:** error on types for fs callback ([774d808](https://github.com/verdaccio/local-storage/commit/774d808))

## [2.2.0](https://github.com/verdaccio/local-storage/compare/v2.1.0...v2.2.0) (2019-06-30)

### Features

- **build:** standardize build ([eba832e](https://github.com/verdaccio/local-storage/commit/eba832e))

# [2.1.0](https://github.com/verdaccio/local-storage/compare/v2.0.0...v2.1.0) (2019-03-29)

### Bug Fixes

- remove uncessary async ([23a09f3](https://github.com/verdaccio/local-storage/commit/23a09f3))

### Features

- drop node v6 support ([ef548e0](https://github.com/verdaccio/local-storage/commit/ef548e0))

# [2.0.0](https://github.com/verdaccio/local-storage/compare/v2.0.0-beta.3...v2.0.0) (2019-03-29)

<a name="2.0.0-beta.3"></a>

# [2.0.0-beta.3](https://github.com/verdaccio/local-storage/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2019-02-24)

### Bug Fixes

- update [@verdaccio](https://github.com/verdaccio)/file-locking@1.0.0 ([587245d](https://github.com/verdaccio/local-storage/commit/587245d))

<a name="2.0.0-beta.2"></a>

# [2.0.0-beta.2](https://github.com/verdaccio/local-storage/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2019-02-24)

### Bug Fixes

- avoid open write stream if resource exist [#1191](https://github.com/verdaccio/local-storage/issues/1191) ([b13904a](https://github.com/verdaccio/local-storage/commit/b13904a))
- package.json to reduce vulnerabilities ([97e9dc3](https://github.com/verdaccio/local-storage/commit/97e9dc3))

<a name="2.0.0-beta.1"></a>

# [2.0.0-beta.1](https://github.com/verdaccio/local-storage/compare/v2.0.0-beta.0...v2.0.0-beta.1) (2019-02-03)

<a name="2.0.0-beta.0"></a>

# [2.0.0-beta.0](https://github.com/verdaccio/local-storage/compare/v1.2.0...v2.0.0-beta.0) (2019-02-01)

### Bug Fixes

- **deps:** update dependency lodash to v4.17.11 ([682616a](https://github.com/verdaccio/local-storage/commit/682616a))

### Features

- custom storage location ([b1423cd](https://github.com/verdaccio/local-storage/commit/b1423cd))
- migrate to typescript ([fe8344b](https://github.com/verdaccio/local-storage/commit/fe8344b))

### BREAKING CHANGES

- we change from boolean value to string within the config file

<a name="1.2.0"></a>

# [1.2.0](https://github.com/verdaccio/local-storage/compare/v1.1.3...v1.2.0) (2018-08-25)

### Features

- change new db name to verdaccio ([#83](https://github.com/verdaccio/local-storage/issues/83)) ([143977d](https://github.com/verdaccio/local-storage/commit/143977d))

<a name="1.1.3"></a>

## [1.1.3](https://github.com/verdaccio/local-storage/compare/v1.1.2...v1.1.3) (2018-07-15)

### Bug Fixes

- remove unused parameters ([3ce374a](https://github.com/verdaccio/local-storage/commit/3ce374a))

<a name="1.1.2"></a>

## [1.1.2](https://github.com/verdaccio/local-storage/compare/v1.1.1...v1.1.2) (2018-06-09)

### Bug Fixes

- return time as milliseconds ([c98be85](https://github.com/verdaccio/local-storage/commit/c98be85))

<a name="1.1.1"></a>

## [1.1.1](https://github.com/verdaccio/local-storage/compare/v1.1.0...v1.1.1) (2018-06-08)

### Bug Fixes

- check whether path exist before return result ([cb5d4ef](https://github.com/verdaccio/local-storage/commit/cb5d4ef))

<a name="1.1.0"></a>

# [1.1.0](https://github.com/verdaccio/local-storage/compare/v1.0.3...v1.1.0) (2018-06-08)

### Bug Fixes

- **deps:** update dependency async to v2.6.1 ([487b095](https://github.com/verdaccio/local-storage/commit/487b095))

### Features

- implement search ([f884a24](https://github.com/verdaccio/local-storage/commit/f884a24))

<a name="0.2.0"></a>

# [0.2.0](https://github.com/verdaccio/local-storage/compare/v0.1.4...v0.2.0) (2018-01-17)

### Features

- update minor dependencies ([92daa81](https://github.com/verdaccio/local-storage/commit/92daa81))

<a name="0.1.4"></a>

## [0.1.4](https://github.com/verdaccio/local-storage/compare/v0.1.3...v0.1.4) (2018-01-17)

### Bug Fixes

- remove temp file whether is emtpy and fails ([593e162](https://github.com/verdaccio/local-storage/commit/593e162))
- unit test ([2573f30](https://github.com/verdaccio/local-storage/commit/2573f30))
