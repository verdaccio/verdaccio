# Change Log

## 5.0.0-next-9.55

### Patch Changes

- Updated dependencies [77c62a4]
- Updated dependencies [c60334b]
  - @verdaccio/core@9.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54
  - @verdaccio/auth@9.0.0-next-9.54
  - @verdaccio/logger@9.0.0-next-9.54
  - @verdaccio/middleware@9.0.0-next-9.54

## 5.0.0-next-9.54

### Patch Changes

- @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/core@9.0.0-next-9.53
  - @verdaccio/auth@9.0.0-next-9.53
  - @verdaccio/middleware@9.0.0-next-9.53
  - @verdaccio/logger@9.0.0-next-9.53

## 5.0.0-next-9.53

### Patch Changes

- Updated dependencies [d772453]
- Updated dependencies [2024fcb]
  - @verdaccio/auth@9.0.0-next-9.52
  - @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/core@9.0.0-next-9.52
  - @verdaccio/middleware@9.0.0-next-9.52
  - @verdaccio/logger@9.0.0-next-9.52

## 5.0.0-next-9.52

### Patch Changes

- Updated dependencies [3ea6605]
- Updated dependencies [8a1eab8]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/middleware@9.0.0-next-9.51
  - @verdaccio/auth@9.0.0-next-9.51
  - @verdaccio/core@9.0.0-next-9.51
  - @verdaccio/logger@9.0.0-next-9.51

## 5.0.0-next-9.51

### Patch Changes

- Updated dependencies [00040af]
- Updated dependencies [9ada3b9]
  - @verdaccio/logger@9.0.0-next-9.50
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/auth@9.0.0-next-9.50
  - @verdaccio/core@9.0.0-next-9.50
  - @verdaccio/middleware@9.0.0-next-9.50

## 5.0.0-next-9.50

### Patch Changes

- @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/core@9.0.0-next-9.49
  - @verdaccio/auth@9.0.0-next-9.49
  - @verdaccio/middleware@9.0.0-next-9.49
  - @verdaccio/logger@9.0.0-next-9.49

## 5.0.0-next-9.49

### Patch Changes

- Updated dependencies [ad7c804]
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/auth@9.0.0-next-9.48
  - @verdaccio/middleware@9.0.0-next-9.48
  - @verdaccio/core@9.0.0-next-9.48
  - @verdaccio/logger@9.0.0-next-9.48

## 5.0.0-next-9.48

### Patch Changes

- @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/core@9.0.0-next-9.47
  - @verdaccio/auth@9.0.0-next-9.47
  - @verdaccio/middleware@9.0.0-next-9.47
  - @verdaccio/logger@9.0.0-next-9.47

## 5.0.0-next-9.47

### Patch Changes

- Updated dependencies [75616f2]
  - @verdaccio/middleware@9.0.0-next-9.46
  - @verdaccio/auth@9.0.0-next-9.46
  - @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/core@9.0.0-next-9.46
  - @verdaccio/logger@9.0.0-next-9.46

## 5.0.0-next-9.46

### Patch Changes

- @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/core@9.0.0-next-9.45
  - @verdaccio/auth@9.0.0-next-9.45
  - @verdaccio/middleware@9.0.0-next-9.45
  - @verdaccio/logger@9.0.0-next-9.45

## 5.0.0-next-9.45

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
  - @verdaccio/auth@9.0.0-next-9.44
  - @verdaccio/core@9.0.0-next-9.44
  - @verdaccio/logger@9.0.0-next-9.44
  - @verdaccio/middleware@9.0.0-next-9.44

## 5.0.0-next-9.44

### Patch Changes

- Updated dependencies [aeaf4d8]
- Updated dependencies [8c56d8e]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/core@9.0.0-next-9.43
  - @verdaccio/middleware@9.0.0-next-9.43
  - @verdaccio/auth@9.0.0-next-9.43
  - @verdaccio/logger@9.0.0-next-9.43

## 5.0.0-next-9.43

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/core@9.0.0-next-9.42
  - @verdaccio/auth@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42
  - @verdaccio/logger@9.0.0-next-9.42
  - @verdaccio/middleware@9.0.0-next-9.42

## 5.0.0-next-9.42

### Patch Changes

- @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/core@9.0.0-next-9.41
  - @verdaccio/auth@9.0.0-next-9.41
  - @verdaccio/middleware@9.0.0-next-9.41
  - @verdaccio/logger@9.0.0-next-9.41

## 5.0.0-next-9.41

### Patch Changes

- @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/core@9.0.0-next-9.40
  - @verdaccio/auth@9.0.0-next-9.40
  - @verdaccio/middleware@9.0.0-next-9.40
  - @verdaccio/logger@9.0.0-next-9.40

## 5.0.0-next-9.40

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/middleware@9.0.0-next-9.39
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/auth@9.0.0-next-9.39
  - @verdaccio/core@9.0.0-next-9.39
  - @verdaccio/logger@9.0.0-next-9.39

## 5.0.0-next-9.39

### Patch Changes

- Updated dependencies [d8ff951]
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/auth@9.0.0-next-9.38
  - @verdaccio/middleware@9.0.0-next-9.38
  - @verdaccio/core@9.0.0-next-9.38
  - @verdaccio/logger@9.0.0-next-9.38

## 5.0.0-next-9.38

### Patch Changes

- 8a6e1a1: Update runtime dependencies across the registry and run the official Docker image on Node.js 26.
  
  The Docker image now builds and runs on `node:26-alpine`, the Node.js line that becomes Active LTS on 28 October 2026; Node.js 24 entered maintenance on 20 October. Operators who extend the image should check that any native addons they install support Node.js 26.
  
  The uplink, notification and audit HTTP client moves to `got` 16. Verdaccio does not use the options removed in that release (the HTTP/2 agent slot, `dnsCache` and the old `auth` stubs), so uplink configuration, `agent_options` and `https_proxy` behave as before. Uplink responses with an error status, such as a 404 for a package the uplink does not have, keep appearing in the `http` log as they did with `got` 15. The CLI moves to `chalk` 6 and the web UI's README renderer to `marked` 18.
  
  The remaining updates are minor or patch releases: `express` 5.3.0 in every package that serves HTTP, `express-rate-limit` 8.7.1, `pino` 10.4.0, `js-yaml` 5.5.0, `tar-stream` 3.2.2, `sanitize-filename` 1.6.4, `process-warning` 5.1.1 and `memfs` 4.80.0. No configuration changes are required.
- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - @verdaccio/core@9.0.0-next-9.37
  - @verdaccio/auth@9.0.0-next-9.37
  - @verdaccio/middleware@9.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37
  - @verdaccio/logger@9.0.0-next-9.37

## 5.0.0-next-9.37

### Patch Changes

- Updated dependencies [5009e4d]
  - @verdaccio/auth@9.0.0-next-9.36
  - @verdaccio/config@9.0.0-next-9.36
  - @verdaccio/core@9.0.0-next-9.36
  - @verdaccio/logger@9.0.0-next-9.36
  - @verdaccio/middleware@9.0.0-next-9.36

## 5.0.0-next-9.36

### Patch Changes

- Updated dependencies [1693358]
  - @verdaccio/core@9.0.0-next-9.35
  - @verdaccio/auth@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35
  - @verdaccio/logger@9.0.0-next-9.35
  - @verdaccio/middleware@9.0.0-next-9.35

## 5.0.0-next-9.35

### Patch Changes

- Updated dependencies [83eb46c]
- Updated dependencies [0cac607]
- Updated dependencies [b6cc475]
- Updated dependencies [31e18e8]
  - @verdaccio/core@9.0.0-next-9.34
  - @verdaccio/auth@9.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34
  - @verdaccio/logger@9.0.0-next-9.34
  - @verdaccio/middleware@9.0.0-next-9.34

## 5.0.0-next-9.34

### Patch Changes

- Updated dependencies [950fd9f]
- Updated dependencies [73c78e3]
  - @verdaccio/middleware@9.0.0-next-9.33
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/logger@9.0.0-next-9.33
  - @verdaccio/auth@9.0.0-next-9.33
  - @verdaccio/core@9.0.0-next-9.33

## 5.0.0-next-9.33

### Patch Changes

- Updated dependencies [107c4d3]
- Updated dependencies [34cd0fb]
- Updated dependencies [59f1350]
- Updated dependencies [f3f8976]
- Updated dependencies [89a7362]
- Updated dependencies [cbfcfd2]
- Updated dependencies [a4e2da0]
- Updated dependencies [107c4d3]
  - @verdaccio/logger@9.0.0-next-9.32
  - @verdaccio/config@9.0.0-next-9.32
  - @verdaccio/core@9.0.0-next-9.32
  - @verdaccio/auth@9.0.0-next-9.32
  - @verdaccio/middleware@9.0.0-next-9.32

## 5.0.0-next-9.32

### Patch Changes

- Updated dependencies [c2b5897]
- Updated dependencies [68ab0d4]
- Updated dependencies [c52b632]
- Updated dependencies [7054084]
- Updated dependencies [e3d3128]
- Updated dependencies [cf15239]
  - @verdaccio/core@9.0.0-next-9.31
  - @verdaccio/middleware@9.0.0-next-9.31
  - @verdaccio/auth@9.0.0-next-9.31
  - @verdaccio/config@9.0.0-next-9.31
  - @verdaccio/logger@9.0.0-next-9.31

## 5.0.0-next-9.31

### Patch Changes

- @verdaccio/core@9.0.0-next-9.30
- @verdaccio/config@9.0.0-next-9.30
- @verdaccio/auth@9.0.0-next-9.30
- @verdaccio/logger@9.0.0-next-9.30
- @verdaccio/middleware@9.0.0-next-9.30

## 5.0.0-next-9.30

### Patch Changes

- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
- Updated dependencies [30601b3]
  - @verdaccio/core@9.0.0-next-9.29
  - @verdaccio/config@9.0.0-next-9.29
  - @verdaccio/middleware@9.0.0-next-9.29
  - @verdaccio/auth@9.0.0-next-9.29
  - @verdaccio/logger@9.0.0-next-9.29

## 5.0.0-next-9.29

### Patch Changes

- Updated dependencies [dd4f91c]
  - @verdaccio/core@9.0.0-next-9.28
  - @verdaccio/auth@9.0.0-next-9.28
  - @verdaccio/config@9.0.0-next-9.28
  - @verdaccio/logger@9.0.0-next-9.28
  - @verdaccio/middleware@9.0.0-next-9.28

## 5.0.0-next-9.28

### Patch Changes

- Updated dependencies [8857b15]
  - @verdaccio/auth@9.0.0-next-9.27
  - @verdaccio/middleware@9.0.0-next-9.27
  - @verdaccio/core@9.0.0-next-9.27
  - @verdaccio/config@9.0.0-next-9.27
  - @verdaccio/logger@9.0.0-next-9.27

## 5.0.0-next-9.27

### Patch Changes

- @verdaccio/core@9.0.0-next-9.26
- @verdaccio/config@9.0.0-next-9.26
- @verdaccio/auth@9.0.0-next-9.26
- @verdaccio/logger@9.0.0-next-9.26
- @verdaccio/middleware@9.0.0-next-9.26

## 5.0.0-next-9.26

### Patch Changes

- Updated dependencies [4861978]
- Updated dependencies [d7937a3]
- Updated dependencies [d7937a3]
- Updated dependencies [7a4c68d]
  - @verdaccio/auth@9.0.0-next-9.25
  - @verdaccio/config@9.0.0-next-9.25
  - @verdaccio/middleware@9.0.0-next-9.25
  - @verdaccio/core@9.0.0-next-9.25
  - @verdaccio/logger@9.0.0-next-9.25

## 5.0.0-next-9.25

### Patch Changes

- @verdaccio/core@9.0.0-next-9.24
- @verdaccio/config@9.0.0-next-9.24
- @verdaccio/auth@9.0.0-next-9.24
- @verdaccio/logger@9.0.0-next-9.24
- @verdaccio/middleware@9.0.0-next-9.24

## 5.0.0-next-9.24

### Patch Changes

- Updated dependencies [5ec045c]
  - @verdaccio/core@9.0.0-next-9.23
  - @verdaccio/auth@9.0.0-next-9.23
  - @verdaccio/config@9.0.0-next-9.23
  - @verdaccio/logger@9.0.0-next-9.23
  - @verdaccio/middleware@9.0.0-next-9.23

## 5.0.0-next-9.23

### Patch Changes

- Updated dependencies [6795216]
- Updated dependencies [d3b0352]
- Updated dependencies [c499c4e]
  - @verdaccio/config@9.0.0-next-9.22
  - @verdaccio/logger@9.0.0-next-9.22
  - @verdaccio/middleware@9.0.0-next-9.22
  - @verdaccio/core@9.0.0-next-9.22
  - @verdaccio/auth@9.0.0-next-9.22

## 5.0.0-next-9.22

### Patch Changes

- Updated dependencies [3649cb0]
- Updated dependencies [5aa8cca]
  - @verdaccio/middleware@9.0.0-next-9.21
  - @verdaccio/core@9.0.0-next-9.21
  - @verdaccio/auth@9.0.0-next-9.21
  - @verdaccio/config@9.0.0-next-9.21
  - @verdaccio/logger@9.0.0-next-9.21

## 5.0.0-next-9.21

### Patch Changes

- Updated dependencies [dee3b5d]
- Updated dependencies [7078d03]
  - @verdaccio/middleware@9.0.0-next-9.20
  - @verdaccio/auth@9.0.0-next-9.20
  - @verdaccio/core@9.0.0-next-9.20
  - @verdaccio/logger@9.0.0-next-9.20
  - @verdaccio/config@9.0.0-next-9.20

## 5.0.0-next-9.20

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [47f122f]
- Updated dependencies [5215c94]
  - @verdaccio/middleware@9.0.0-next-9.19
  - @verdaccio/core@9.0.0-next-9.19
  - @verdaccio/config@9.0.0-next-9.19
  - @verdaccio/logger@9.0.0-next-9.19
  - @verdaccio/auth@9.0.0-next-9.19

## 5.0.0-next-9.19

### Patch Changes

- Updated dependencies [62ebd31]
- Updated dependencies [e8421bd]
- Updated dependencies [d9203d0]
- Updated dependencies [24c86d6]
- Updated dependencies [73c78e3]
  - @verdaccio/middleware@9.0.0-next-9.18
  - @verdaccio/auth@9.0.0-next-9.18
  - @verdaccio/core@9.0.0-next-9.18
  - @verdaccio/logger@9.0.0-next-9.18
  - @verdaccio/config@9.0.0-next-9.18

## 5.0.0-next-9.18

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/auth@9.0.0-next-9.17
  - @verdaccio/config@9.0.0-next-9.17
  - @verdaccio/core@9.0.0-next-9.17
  - @verdaccio/logger@9.0.0-next-9.17
  - @verdaccio/middleware@9.0.0-next-9.17

## 5.0.0-next-9.17

### Patch Changes

- cb359b9: chore: force release

## 5.0.0-next-9.16

### Patch Changes

- cdf3150: fix: refactor unit test
- Updated dependencies [66f7e61]
- Updated dependencies [cdf3150]
  - @verdaccio/middleware@9.0.0-next-9.16
  - @verdaccio/core@9.0.0-next-9.16
  - @verdaccio/config@9.0.0-next-9.16
  - @verdaccio/logger@9.0.0-next-9.16
  - @verdaccio/auth@9.0.0-next-9.16

## 5.0.0-next-9.15

### Patch Changes

- Updated dependencies [75caa33]
- Updated dependencies [3299cc7]
- Updated dependencies [ea8beb2]
  - @verdaccio/config@9.0.0-next-9.15
  - @verdaccio/auth@9.0.0-next-9.15
  - @verdaccio/middleware@9.0.0-next-9.15
  - @verdaccio/core@9.0.0-next-9.15
  - @verdaccio/logger@9.0.0-next-9.15

## 5.0.0-next-9.14

### Patch Changes

- @verdaccio/core@9.0.0-next-9.14
- @verdaccio/config@9.0.0-next-9.14
- @verdaccio/auth@9.0.0-next-9.14
- @verdaccio/logger@9.0.0-next-9.14
- @verdaccio/middleware@9.0.0-next-9.14

## 5.0.0-next-9.13

### Patch Changes

- Updated dependencies [39c369e]
  - @verdaccio/core@9.0.0-next-9.13
  - @verdaccio/auth@9.0.0-next-9.13
  - @verdaccio/config@9.0.0-next-9.13
  - @verdaccio/logger@9.0.0-next-9.13
  - @verdaccio/middleware@9.0.0-next-9.13

## 5.0.0-next-9.12

### Patch Changes

- Updated dependencies [64c904a]
  - @verdaccio/config@9.0.0-next-9.12
  - @verdaccio/auth@9.0.0-next-9.12
  - @verdaccio/middleware@9.0.0-next-9.12
  - @verdaccio/core@9.0.0-next-9.12
  - @verdaccio/logger@9.0.0-next-9.12

## 5.0.0-next-9.11

### Patch Changes

- Updated dependencies [96cb0c4]
  - @verdaccio/config@9.0.0-next-9.11
  - @verdaccio/auth@9.0.0-next-9.11
  - @verdaccio/middleware@9.0.0-next-9.11
  - @verdaccio/core@9.0.0-next-9.11
  - @verdaccio/logger@9.0.0-next-9.11

## 5.0.0-next-9.10

### Patch Changes

- Updated dependencies [747d6ab]
  - @verdaccio/config@9.0.0-next-9.10
  - @verdaccio/auth@9.0.0-next-9.10
  - @verdaccio/middleware@9.0.0-next-9.10
  - @verdaccio/core@9.0.0-next-9.10
  - @verdaccio/logger@9.0.0-next-9.10

## 5.0.0-next-9.9

### Patch Changes

- @verdaccio/core@9.0.0-next-9.9
- @verdaccio/config@9.0.0-next-9.9
- @verdaccio/auth@9.0.0-next-9.9
- @verdaccio/logger@9.0.0-next-9.9
- @verdaccio/middleware@9.0.0-next-9.9

## 5.0.0-next-9.8

### Patch Changes

- Updated dependencies [d68a86d]
  - @verdaccio/config@9.0.0-next-9.8
  - @verdaccio/auth@9.0.0-next-9.8
  - @verdaccio/middleware@9.0.0-next-9.8
  - @verdaccio/core@9.0.0-next-9.8
  - @verdaccio/logger@9.0.0-next-9.8

## 5.0.0-next-9.7

### Patch Changes

- Updated dependencies [f2e488d]
  - @verdaccio/auth@9.0.0-next-9.7
  - @verdaccio/config@9.0.0-next-9.7
  - @verdaccio/middleware@9.0.0-next-9.7
  - @verdaccio/core@9.0.0-next-9.7
  - @verdaccio/logger@9.0.0-next-9.7

## 5.0.0-next-9.6

### Patch Changes

- Updated dependencies [1905990]
  - @verdaccio/middleware@9.0.0-next-9.6
  - @verdaccio/core@9.0.0-next-9.6
  - @verdaccio/auth@9.0.0-next-9.6
  - @verdaccio/config@9.0.0-next-9.6
  - @verdaccio/logger@9.0.0-next-9.6

## 5.0.0-next-9.5

### Patch Changes

- 686e2f2: chore: update deps for tools/helpers
- Updated dependencies [4eda7ac]
- Updated dependencies [8f9bcc8]
- Updated dependencies [a9d7b4a]
- Updated dependencies [6b55816]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/logger@9.0.0-next-9.5
  - @verdaccio/core@9.0.0-next-9.5
  - @verdaccio/config@9.0.0-next-9.5
  - @verdaccio/auth@9.0.0-next-9.5
  - @verdaccio/middleware@9.0.0-next-9.5

## 5.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/auth@9.0.0-next-9.4
  - @verdaccio/config@9.0.0-next-9.4
  - @verdaccio/core@9.0.0-next-9.4
  - @verdaccio/logger@9.0.0-next-9.4
  - @verdaccio/middleware@9.0.0-next-9.4

## 5.0.0-next-9.3

### Patch Changes

- Updated dependencies [66e7538]
- Updated dependencies [d9e5adf]
  - @verdaccio/middleware@9.0.0-next-9.3
  - @verdaccio/config@9.0.0-next-9.3
  - @verdaccio/types@14.0.0-next-9.1
  - @verdaccio/auth@9.0.0-next-9.3
  - @verdaccio/core@9.0.0-next-9.3
  - @verdaccio/logger@9.0.0-next-9.3

## 5.0.0-next-9.2

### Patch Changes

- Updated dependencies [325c584]
  - @verdaccio/middleware@9.0.0-next-9.2
  - @verdaccio/auth@9.0.0-next-9.2
  - @verdaccio/core@9.0.0-next-9.2
  - @verdaccio/config@9.0.0-next-9.2
  - @verdaccio/logger@9.0.0-next-9.2

## 5.0.0-next-9.1

### Major Changes

- dd9bad3: feat: upgrade to express v5

### Patch Changes

- Updated dependencies [dd9bad3]
  - @verdaccio/middleware@9.0.0-next-9.1
  - @verdaccio/core@9.0.0-next-9.1
  - @verdaccio/auth@9.0.0-next-9.1
  - @verdaccio/config@9.0.0-next-9.1
  - @verdaccio/logger@9.0.0-next-9.1

## 5.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
- Updated dependencies [34da6e6]
  - @verdaccio/auth@9.0.0-next-9.0
  - @verdaccio/config@9.0.0-next-9.0
  - @verdaccio/core@9.0.0-next-9.0
  - @verdaccio/types@14.0.0-next-9.0
  - @verdaccio/logger@9.0.0-next-9.0
  - @verdaccio/middleware@9.0.0-next-9.0

## 4.0.0-next-8.15

### Patch Changes

- Updated dependencies [17842bd]
- Updated dependencies [b5eccfc]
- Updated dependencies [dabb1d5]
- Updated dependencies [3243194]
- Updated dependencies [95fc87c]
  - @verdaccio/auth@8.0.0-next-8.31
  - @verdaccio/types@13.0.0-next-8.11
  - @verdaccio/config@8.0.0-next-8.31
  - @verdaccio/middleware@8.0.0-next-8.31
  - @verdaccio/core@8.0.0-next-8.31
  - @verdaccio/logger@8.0.0-next-8.31

## 4.0.0-next-8.14

### Patch Changes

- Updated dependencies [0a6c53c]
  - @verdaccio/auth@8.0.0-next-8.30
  - @verdaccio/core@8.0.0-next-8.30
  - @verdaccio/config@8.0.0-next-8.30
  - @verdaccio/middleware@8.0.0-next-8.30
  - @verdaccio/logger@8.0.0-next-8.30

## 4.0.0-next-8.13

### Patch Changes

- Updated dependencies [4edcae8]
- Updated dependencies [f200baa]
- Updated dependencies [184632c]
- Updated dependencies [5efe84f]
  - @verdaccio/core@8.0.0-next-8.29
  - @verdaccio/middleware@8.0.0-next-8.29
  - @verdaccio/auth@8.0.0-next-8.29
  - @verdaccio/config@8.0.0-next-8.29
  - @verdaccio/logger@8.0.0-next-8.29

## 4.0.0-next-8.12

### Patch Changes

- Updated dependencies [377f38d]
  - @verdaccio/middleware@8.0.0-next-8.28
  - @verdaccio/auth@8.0.0-next-8.28
  - @verdaccio/core@8.0.0-next-8.28
  - @verdaccio/config@8.0.0-next-8.28
  - @verdaccio/logger@8.0.0-next-8.28

## 4.0.0-next-8.11

### Patch Changes

- Updated dependencies [ab8fccd]
- Updated dependencies [d028ce1]
  - @verdaccio/types@13.0.0-next-8.10
  - @verdaccio/auth@8.0.0-next-8.27
  - @verdaccio/config@8.0.0-next-8.27
  - @verdaccio/core@8.0.0-next-8.27
  - @verdaccio/logger@8.0.0-next-8.27
  - @verdaccio/middleware@8.0.0-next-8.27

## 4.0.0-next-8.10

### Patch Changes

- Updated dependencies [5d6bad3]
- Updated dependencies [0321120]
  - @verdaccio/middleware@8.0.0-next-8.26
  - @verdaccio/types@13.0.0-next-8.9
  - @verdaccio/auth@8.0.0-next-8.26
  - @verdaccio/config@8.0.0-next-8.26
  - @verdaccio/core@8.0.0-next-8.26
  - @verdaccio/logger@8.0.0-next-8.26

## 4.0.0-next-8.9

### Patch Changes

- Updated dependencies [3aff890]
- Updated dependencies [ab3bf4a]
- Updated dependencies [b24f513]
  - @verdaccio/config@8.0.0-next-8.25
  - @verdaccio/auth@8.0.0-next-8.25
  - @verdaccio/middleware@8.0.0-next-8.25
  - @verdaccio/core@8.0.0-next-8.25
  - @verdaccio/logger@8.0.0-next-8.25

## 4.0.0-next-8.8

### Patch Changes

- @verdaccio/core@8.0.0-next-8.24
- @verdaccio/config@8.0.0-next-8.24
- @verdaccio/auth@8.0.0-next-8.24
- @verdaccio/middleware@8.0.0-next-8.24
- @verdaccio/logger@8.0.0-next-8.24

## 4.0.0-next-8.7

### Patch Changes

- 5c499fa: chore: publish @verdaccio/test-helper
- Updated dependencies [b671a38]
- Updated dependencies [a02514b]
  - @verdaccio/config@8.0.0-next-8.23
  - @verdaccio/types@13.0.0-next-8.8
  - @verdaccio/auth@8.0.0-next-8.23
  - @verdaccio/middleware@8.0.0-next-8.23
  - @verdaccio/core@8.0.0-next-8.23
  - @verdaccio/logger@8.0.0-next-8.23

## 4.0.0-next-8.6

### Patch Changes

- 08e1b21: chore(deps): built-in node imports

## 4.0.0-next-8.5

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core

## 4.0.0-next-8.4

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files

## 4.0.0-next-8.3

### Patch Changes

- 139861e: fix: crashes with path-to-regexp v0.1.12 express

## 4.0.0-next-8.2

### Patch Changes

- a049bba: chore(tests): temp folder naming

## 4.0.0-next-8.1

### Patch Changes

- e93d6a3: chore: auth package requires logger as parameter

## 4.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

## 3.0.0

### Major Changes

- 47f61c6: feat!: bump to v7

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

### Patch Changes

- c807f0c: fix: store readme when publishing locally

## 3.0.0-next-7.2

### Patch Changes

- c807f0c: fix: store readme when publishing locally

## 3.0.0-next.1

### Minor Changes

- f047cc8: refactor: auth with legacy sign support

## 3.0.0-next.0

### Major Changes

- feat!: bump to v7

## 2.0.0

### Major Changes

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

### Minor Changes

- dc571aabd: feat: add forceEnhancedLegacySignature
- ce013d2fc: refactor: npm star command support reimplemented
- 5167bb528: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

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

- 9943e2b18: fix: extract logger from middleware
- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a828a5f6c: fix: #3174 set correctly ui values to html render
- b849128de: fix: handle upload scoped tarball

## 2.0.0-6-next.8

### Minor Changes

- dc571aab: feat: add forceEnhancedLegacySignature

## 2.0.0-6-next.7

### Patch Changes

- 9943e2b1: fix: extract logger from middleware

## 2.0.0-6-next.6

### Minor Changes

- ce013d2f: refactor: npm star command support reimplemented

## 2.0.0-6-next.5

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

## 1.1.0-6-next.4

### Patch Changes

- b849128d: fix: handle upload scoped tarball

## 1.1.0-6-next.3

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage

## 1.1.0-6-next.2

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

## 1.1.0-6-next.1

### Patch Changes

- a828a5f6: fix: #3174 set correctly ui values to html render

## 1.1.0-6-next.0

### Minor Changes

- 5167bb52: feat: ui search support for remote, local and private packages

  The command `npm search` search globally and return all matches, with this improvement the user interface
  is powered with the same capabilities.

  The UI also tag where is the origin the package with a tag, also provide the latest version and description of the package.

## 11.0.0-6-next.4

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

## 10.0.0-alpha.3

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr

## 10.0.0-alpha.2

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

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [9.7.1](https://github.com/verdaccio/monorepo/compare/v9.7.0...v9.7.1) (2020-07-10)

### Bug Fixes

- update dependencies ([#375](https://github.com/verdaccio/monorepo/issues/375)) ([1e7aeec](https://github.com/verdaccio/monorepo/commit/1e7aeec31b056979285e272793a95b8c75d57c77))

## [9.6.1](https://github.com/verdaccio/monorepo/compare/v9.6.0...v9.6.1) (2020-06-07)

**Note:** Version bump only for package @verdaccio/commons-api

# [9.4.0](https://github.com/verdaccio/monorepo/compare/v9.3.4...v9.4.0) (2020-03-21)

**Note:** Version bump only for package @verdaccio/commons-api

## [9.3.2](https://github.com/verdaccio/monorepo/compare/v9.3.1...v9.3.2) (2020-03-08)

**Note:** Version bump only for package @verdaccio/commons-api

## [9.3.1](https://github.com/verdaccio/monorepo/compare/v9.3.0...v9.3.1) (2020-02-23)

**Note:** Version bump only for package @verdaccio/commons-api

# [9.0.0](https://github.com/verdaccio/monorepo/compare/v8.5.3...v9.0.0) (2020-01-07)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.5.0](https://github.com/verdaccio/monorepo/compare/v8.4.2...v8.5.0) (2019-12-22)

**Note:** Version bump only for package @verdaccio/commons-api

## [8.4.2](https://github.com/verdaccio/monorepo/compare/v8.4.1...v8.4.2) (2019-11-23)

**Note:** Version bump only for package @verdaccio/commons-api

## [8.4.1](https://github.com/verdaccio/monorepo/compare/v8.4.0...v8.4.1) (2019-11-22)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.4.0](https://github.com/verdaccio/monorepo/compare/v8.3.0...v8.4.0) (2019-11-22)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.3.0](https://github.com/verdaccio/monorepo/compare/v8.2.0...v8.3.0) (2019-10-27)

### Features

- add http-status-codes dep ([#212](https://github.com/verdaccio/monorepo/issues/212)) ([00b66af](https://github.com/verdaccio/monorepo/commit/00b66af))

# [8.2.0](https://github.com/verdaccio/monorepo/compare/v8.2.0-next.0...v8.2.0) (2019-10-23)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.2.0-next.0](https://github.com/verdaccio/monorepo/compare/v8.1.4...v8.2.0-next.0) (2019-10-08)

### Bug Fixes

- fixed lint errors ([5e677f7](https://github.com/verdaccio/monorepo/commit/5e677f7))
- fixed lint errors ([c80e915](https://github.com/verdaccio/monorepo/commit/c80e915))
- quotes should be single ([ae9aa44](https://github.com/verdaccio/monorepo/commit/ae9aa44))

## [8.1.2](https://github.com/verdaccio/monorepo/compare/v8.1.1...v8.1.2) (2019-09-29)

**Note:** Version bump only for package @verdaccio/commons-api

## [8.1.1](https://github.com/verdaccio/monorepo/compare/v8.1.0...v8.1.1) (2019-09-26)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.1.0](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.1...v8.1.0) (2019-09-07)

**Note:** Version bump only for package @verdaccio/commons-api

## [8.0.1-next.1](https://github.com/verdaccio/monorepo/compare/v8.0.1-next.0...v8.0.1-next.1) (2019-08-29)

**Note:** Version bump only for package @verdaccio/commons-api

## [8.0.1-next.0](https://github.com/verdaccio/monorepo/compare/v8.0.0...v8.0.1-next.0) (2019-08-29)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.0.0](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.4...v8.0.0) (2019-08-22)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.0.0-next.4](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.3...v8.0.0-next.4) (2019-08-18)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.0.0-next.2](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.1...v8.0.0-next.2) (2019-08-03)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.0.0-next.1](https://github.com/verdaccio/monorepo/compare/v8.0.0-next.0...v8.0.0-next.1) (2019-08-01)

**Note:** Version bump only for package @verdaccio/commons-api

# [8.0.0-next.0](https://github.com/verdaccio/monorepo/compare/v2.0.0...v8.0.0-next.0) (2019-08-01)

### Features

- **commons-api:** add commons-api package ([13dfa76](https://github.com/verdaccio/monorepo/commit/13dfa76))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.1.2](https://github.com/verdaccio/commons-api/compare/v0.1.1...v0.1.2) (2019-07-15)

### Build System

- build before publish ([f3d952d](https://github.com/verdaccio/commons-api/commit/f3d952d))

### [0.1.1](https://github.com/verdaccio/commons-api/compare/v0.1.0...v0.1.1) (2019-07-12)

### Bug Fixes

- remove unecessary shallow copy ([af7bc7c](https://github.com/verdaccio/commons-api/commit/af7bc7c))

## 0.1.0 (2019-06-25)

### Features

- add error handler modules ([936212b](https://github.com/verdaccio/commons-api/commit/936212b))
