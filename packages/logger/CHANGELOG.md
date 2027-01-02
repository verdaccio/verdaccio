# @verdaccio/logger

## 9.0.0-next-9.54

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

- @verdaccio/core@9.0.0-next-9.51

## 9.0.0-next-9.50

### Patch Changes

- 00040af: Fix the registry process being terminated by `SIGUSR2` when it logs to a file in `pretty` or `pretty-timestamped` format.
  
  `SIGUSR2` is the signal to send after rotating the log file (for example from the `postrotate` step of `logrotate`) so the registry reopens the path it writes to. That is supported with the `json` format only. With `type: file` and a pretty format, nothing listened for the signal and it ended the process, so the first rotation stopped the registry. This affects the 9.x pre-releases; in 6.x the signal was already ignored.
  
  The pretty formats are meant for development and are still not rotated, but the signal no longer stops the registry: it is ignored, a warning is logged, and logging continues on the file that was already open. To rotate log files, use `format: json` (which is what `NODE_ENV=production` always produces) or the `copytruncate` mode of `logrotate`.
  
  The commented `redact` example in the default and Docker configuration files used `req.header.authorization` and `req.header.cookie`, which match nothing because the request headers are logged under `req.headers`. The example now uses the right paths and no longer lists `msg`, which replaced the whole text of every log line. Configurations copied from the old example keep working as before; update the two paths to redact those headers.
- Updated dependencies [9ada3b9]
  - @verdaccio/core@9.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- @verdaccio/core@9.0.0-next-9.49

## 9.0.0-next-9.48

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

### Patch Changes

- @verdaccio/core@9.0.0-next-9.44

## 9.0.0-next-9.43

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

- @verdaccio/core@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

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

- 73c78e3: fix(logger): tests on windows
- @verdaccio/core@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- 107c4d3: Avoid creating an unused stdout destination when pretty logging uses its own transport.
- f3f8976: chore: replace \_\_dirname with import.meta.dirname
- 89a7362: Prevent file logging failures from unexpectedly terminating the registry.
  
  In the 9.x asynchronous file logging path, an unsuccessful initial open could leave a
  destination registered for process exit and cause `sonic boom is not ready yet`. Setup
  now reports the original error and removes only the destination that failed to open;
  healthy destinations continue to flush when the process exits.
  
  After a file opens successfully, write and reopen errors are reported as structured
  JSON errors on standard error. Error handling remains active for repeated failures,
  including synchronous reopen failures during log rotation. Logging can resume after
  the destination becomes writable again, and configured redaction also applies to the
  error reports. No configuration change is required.
- 107c4d3: Honor the configured `sync` option for JSON logs written to stdout or files, including in production. Keep asynchronous writes as the default.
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

- d3b0352: fix: harden plugin loading and logger for the ESM build

  - loaders: use a real `createRequire` in both output formats (the ESM build
    previously relied on a throwing `require` stub, so every plugin — including
    CommonJS ones — was loaded through the `import()` fallback with interop
    differences); report `err.message` instead of the nonexistent `err.msg`;
    rethrow real plugin evaluation errors instead of retrying via `import()`
    (which ran plugin side effects twice and masked the original error); support
    ESM plugins using top-level await (`ERR_REQUIRE_ASYNC_MODULE`); resolve
    entry points for manifest-less directory plugins; use `path.isAbsolute()`
    so Windows paths convert to `file://` URLs correctly.
  - logger: import `on-exit-leak-free` statically (the lazy `require` crashed
    the ESM build when `setupOnExit` ran) and make the transport directory
    detection immune to the `__dirname` global that `node -e`/REPL leak into
    ES modules.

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

- 73c78e3: fix(logger): tests on windows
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

- cdf3150: fix: refactor unit test
- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/core@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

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

- @verdaccio/core@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- @verdaccio/core@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- @verdaccio/core@9.0.0-next-9.10

## 9.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- @verdaccio/core@9.0.0-next-9.8

## 9.0.0-next-9.7

### Patch Changes

- @verdaccio/core@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/core@9.0.0-next-9.6

## 9.0.0-next-9.5

### Major Changes

- 4eda7ac: Combine @verdaccio/logger-commons and @verdaccio/logger-prettify into @verdaccio/logger as a single package

### Patch Changes

- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [1d5462f]
  - @verdaccio/core@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/logger-commons@9.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- @verdaccio/logger-commons@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- @verdaccio/logger-commons@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- @verdaccio/logger-commons@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
  - @verdaccio/logger-commons@9.0.0-next-9.0

## 8.0.0-next-8.31

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- Updated dependencies [a1a73e9]
  - @verdaccio/logger-commons@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- Updated dependencies [95e6c8f]
  - @verdaccio/logger-commons@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/logger-commons@8.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- Updated dependencies [15dddbe]
- Updated dependencies [a049bba]
  - @verdaccio/logger-commons@8.0.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- Updated dependencies [e93d6a3]
  - @verdaccio/logger-commons@8.0.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/logger-commons@8.0.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/logger-commons@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - @verdaccio/logger-commons@8.0.0-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [47f61c6]
- Updated dependencies [cf1b46c]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
  - @verdaccio/logger-commons@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- Updated dependencies [cf1b46c]
  - @verdaccio/logger-commons@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/logger-commons@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- @verdaccio/logger-commons@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/logger-commons@7.0.0-next.0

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

- a3a209b5e: feat: migrate to pino.js 8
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

- b3e8438f6: logging prettifier only in development mode

  - Verdaccio prettify `@verdaccio/logger-prettify` the logging which looks beautiful. But there are scenarios which does not make sense in production. This feature enables disable by default the prettifies if production `NODE_ENV` is enabled.
  - Updates pino.js to `^6.7.0`.
  - Suppress the warning when prettifier is enabled `suppressFlushSyncWarning`

- 730b5d8cc: feat: upgrade to pino v7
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

- 6c1eb021b: feat: use warning codes for deprecation warnings

### Patch Changes

- e75c0a3b9: hydrate template placeholders in log messages when format is set to 'json'
- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- 34f0f1101: Enable prerelease mode with **changesets**
- b78f35257: Fix re-opening log files using SIGUSR2
- 2c594910d: do not show deprecation warning on default logger config
- 65f88b826: bump logger packages
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [631abe1ac]
- Updated dependencies [84b2dffdb]
- Updated dependencies [65f88b826]
- Updated dependencies [4a33e269b]
  - @verdaccio/logger-commons@6.0.0

## 6.0.0-6-next.44

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.44

## 6.0.0-6-next.43

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.43

## 6.0.0-6-next.42

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.42

## 6.0.0-6-next.41

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.41

## 6.0.0-6-next.40

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.40

## 6.0.0-6-next.39

### Patch Changes

- Updated dependencies [84b2dffdb]
  - @verdaccio/logger-commons@6.0.0-6-next.39

## 6.0.0-6-next.38

### Patch Changes

- Updated dependencies [4a33e269]
  - @verdaccio/logger-commons@6.0.0-6-next.38

## 6.0.0-6-next.37

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.37

## 6.0.0-6-next.36

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.36

## 6.0.0-6-next.35

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.35

## 6.0.0-6-next.34

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.34

## 6.0.0-6-next.33

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.33

## 6.0.0-6-next.32

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.32

## 6.0.0-6-next.31

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.31

## 6.0.0-6-next.30

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.30

## 6.0.0-6-next.29

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.29

## 6.0.0-6-next.28

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.28

## 6.0.0-6-next.27

### Patch Changes

- 65f88b82: bump logger packages
- Updated dependencies [65f88b82]
  - @verdaccio/logger-commons@6.0.0-6-next.27

## 6.0.0-6-next.26

### Patch Changes

- @verdaccio/logger-commons@6.0.0-6-next.26

## 6.0.0-6-next.25

### Patch Changes

- @verdaccio/core@6.0.0-6-next.57

## 6.0.0-6-next.24

### Patch Changes

- @verdaccio/core@6.0.0-6-next.56

## 6.0.0-6-next.23

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/core@6.0.0-6-next.55

## 6.0.0-6-next.22

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/core@6.0.0-6-next.54
  - @verdaccio/logger-prettify@6.0.0-6-next.8

## 6.0.0-6-next.21

### Patch Changes

- @verdaccio/core@6.0.0-6-next.53

## 6.0.0-6-next.20

### Patch Changes

- @verdaccio/core@6.0.0-6-next.52

## 6.0.0-6-next.19

### Patch Changes

- Updated dependencies [4b29d715]
  - @verdaccio/core@6.0.0-6-next.51

## 6.0.0-6-next.18

### Patch Changes

- @verdaccio/core@6.0.0-6-next.50

## 6.0.0-6-next.17

### Patch Changes

- @verdaccio/core@6.0.0-6-next.49

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [43f32687]
- Updated dependencies [62c24b63]
  - @verdaccio/core@6.0.0-6-next.48

## 6.0.0-6-next.15

### Patch Changes

- @verdaccio/core@6.0.0-6-next.47

## 6.0.0-6-next.14

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/core@6.0.0-6-next.8

## 6.0.0-6-next.13

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/core@6.0.0-6-next.7

## 6.0.0-6-next.12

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

- a3a209b5: feat: migrate to pino.js 8

### Patch Changes

- Updated dependencies [292c0a37]
- Updated dependencies [a3a209b5]
- Updated dependencies [00d1d2a1]
  - @verdaccio/core@6.0.0-6-next.6
  - @verdaccio/logger-prettify@6.0.0-6-next.7

## 6.0.0-6-next.11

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

### Patch Changes

- Updated dependencies [82cb0f2b]
- Updated dependencies [5167bb52]
  - @verdaccio/core@6.0.0-6-next.5

## 6.0.0-6-next.10

### Patch Changes

- b78f3525: Fix re-opening log files using SIGUSR2

## 6.0.0-6-next.9

### Major Changes

- 730b5d8c: feat: upgrade to pino v7

### Patch Changes

- Updated dependencies [730b5d8c]
  - @verdaccio/logger-prettify@6.0.0-6-next.6

## 6.0.0-6-next.8

### Patch Changes

- e75c0a3b: hydrate template placeholders in log messages when format is set to 'json'
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
  - @verdaccio/core@6.0.0-6-next.4
  - @verdaccio/logger-prettify@6.0.0-6-next.5

## 6.0.0-6-next.7

### Minor Changes

- 6c1eb021: feat: use warning codes for deprecation warnings

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/core@6.0.0-6-next.3

## 6.0.0-6-next.6

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [b702ea36]
  - @verdaccio/logger-prettify@6.0.0-6-next.4

## 6.0.0-6-next.5

### Patch Changes

- 2c594910: do not show deprecation warning on default logger config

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
  - @verdaccio/logger-prettify@5.0.0-alpha.3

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
  - @verdaccio/logger-prettify@5.0.0-alpha.2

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

- add778d5: logging prettifier only in development mode

  - Verdaccio prettify `@verdaccio/logger-prettify` the logging which looks beautiful. But there are scenarios which does not make sense in production. This feature enables disable by default the prettifies if production `NODE_ENV` is enabled.
  - Updates pino.js to `^6.7.0`.
  - Suppress the warning when prettifier is enabled `suppressFlushSyncWarning`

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
  - @verdaccio/logger-prettify@5.0.0-alpha.1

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

- add778d55: logging prettifier only in development mode

  - Verdaccio prettify `@verdaccio/logger-prettify` the logging which looks beautiful. But there are scenarios which does not make sense in production. This feature enables disable by default the prettifies if production `NODE_ENV` is enabled.
  - Updates pino.js to `^6.7.0`.
  - Suppress the warning when prettifier is enabled `suppressFlushSyncWarning`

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
  - @verdaccio/logger-prettify@5.0.0-alpha.1
