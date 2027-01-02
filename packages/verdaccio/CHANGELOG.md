# verdaccio

## 9.0.0-next-9.54

### Patch Changes

- Updated dependencies [ce2504d]
- Updated dependencies [c60334b]
  - verdaccio-htpasswd@14.0.0-next-9.54
  - @verdaccio/config@9.0.0-next-9.54
  - @verdaccio/ui-theme@9.0.0-next-9.54
  - @verdaccio/cli@9.0.0-next-9.54
  - verdaccio-audit@14.0.0-next-9.54
  - @verdaccio/package-filter@14.0.0-next-9.78
  - @verdaccio/server@9.0.0-next-9.54
  - @verdaccio/node-api@9.0.0-next-9.54

## 9.0.0-next-9.53

### Patch Changes

- @verdaccio/server@9.0.0-next-9.53
  - @verdaccio/cli@9.0.0-next-9.53
  - @verdaccio/config@9.0.0-next-9.53
  - @verdaccio/node-api@9.0.0-next-9.53
  - @verdaccio/ui-theme@9.0.0-next-9.53
  - verdaccio-audit@14.0.0-next-9.53
  - verdaccio-htpasswd@14.0.0-next-9.53
  - @verdaccio/package-filter@14.0.0-next-9.77

## 9.0.0-next-9.52

### Patch Changes

- Updated dependencies [001f24d]
  - @verdaccio/ui-theme@9.0.0-next-9.52
  - verdaccio-audit@14.0.0-next-9.52
  - @verdaccio/server@9.0.0-next-9.52
  - @verdaccio/cli@9.0.0-next-9.52
  - @verdaccio/config@9.0.0-next-9.52
  - @verdaccio/node-api@9.0.0-next-9.52
  - verdaccio-htpasswd@14.0.0-next-9.52
  - @verdaccio/package-filter@14.0.0-next-9.76

## 9.0.0-next-9.51

### Patch Changes

- bad4f6a: Update the Docker image to Node.js 26.15.1, which fixes a `JSON.parse` vulnerability in Node.js 26.0.0 to 26.15.0 (CVE-2026-143945).
  
  The image is now pinned to `node:26.15.1-alpine` instead of the floating `node:26-alpine` tag. If you run Verdaccio on your own Node.js 26 installation, upgrade Node.js to 26.15.1 or newer; Node.js 24 is not affected.
- Updated dependencies [3ea6605]
- Updated dependencies [8a1eab8]
  - @verdaccio/config@9.0.0-next-9.51
  - @verdaccio/ui-theme@9.0.0-next-9.51
  - @verdaccio/cli@9.0.0-next-9.51
  - @verdaccio/node-api@9.0.0-next-9.51
  - verdaccio-audit@14.0.0-next-9.51
  - verdaccio-htpasswd@14.0.0-next-9.51
  - @verdaccio/package-filter@14.0.0-next-9.75
  - @verdaccio/server@9.0.0-next-9.51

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
  - @verdaccio/config@9.0.0-next-9.50
  - @verdaccio/node-api@9.0.0-next-9.50
  - @verdaccio/server@9.0.0-next-9.50
  - @verdaccio/cli@9.0.0-next-9.50
  - verdaccio-audit@14.0.0-next-9.50
  - @verdaccio/package-filter@14.0.0-next-9.74
  - verdaccio-htpasswd@14.0.0-next-9.50

## 9.0.0-next-9.49

### Patch Changes

- Updated dependencies [78b842f]
  - @verdaccio/package-filter@14.0.0-next-9.73
  - @verdaccio/server@9.0.0-next-9.49
  - @verdaccio/cli@9.0.0-next-9.49
  - @verdaccio/config@9.0.0-next-9.49
  - @verdaccio/node-api@9.0.0-next-9.49
  - @verdaccio/ui-theme@9.0.0-next-9.49
  - verdaccio-audit@14.0.0-next-9.49
  - verdaccio-htpasswd@14.0.0-next-9.49

## 9.0.0-next-9.48

### Patch Changes

- Updated dependencies [ad7c804]
  - @verdaccio/config@9.0.0-next-9.48
  - @verdaccio/ui-theme@9.0.0-next-9.48
  - @verdaccio/server@9.0.0-next-9.48
  - @verdaccio/cli@9.0.0-next-9.48
  - @verdaccio/node-api@9.0.0-next-9.48
  - verdaccio-audit@14.0.0-next-9.48
  - verdaccio-htpasswd@14.0.0-next-9.48
  - @verdaccio/package-filter@14.0.0-next-9.72

## 9.0.0-next-9.47

### Patch Changes

- Updated dependencies [daaf8d6]
  - verdaccio-audit@14.0.0-next-9.47
  - @verdaccio/server@9.0.0-next-9.47
  - @verdaccio/cli@9.0.0-next-9.47
  - @verdaccio/config@9.0.0-next-9.47
  - @verdaccio/node-api@9.0.0-next-9.47
  - @verdaccio/ui-theme@9.0.0-next-9.47
  - verdaccio-htpasswd@14.0.0-next-9.47
  - @verdaccio/package-filter@14.0.0-next-9.71

## 9.0.0-next-9.46

### Patch Changes

- Updated dependencies [82b27da]
  - @verdaccio/ui-theme@9.0.0-next-9.46
  - @verdaccio/server@9.0.0-next-9.46
  - @verdaccio/cli@9.0.0-next-9.46
  - @verdaccio/config@9.0.0-next-9.46
  - @verdaccio/node-api@9.0.0-next-9.46
  - verdaccio-audit@14.0.0-next-9.46
  - verdaccio-htpasswd@14.0.0-next-9.46
  - @verdaccio/package-filter@14.0.0-next-9.70

## 9.0.0-next-9.45

### Patch Changes

- Updated dependencies [0ab5fc9]
  - @verdaccio/ui-theme@9.0.0-next-9.45
  - @verdaccio/server@9.0.0-next-9.45
  - verdaccio-audit@14.0.0-next-9.45
  - verdaccio-htpasswd@14.0.0-next-9.45
  - @verdaccio/package-filter@14.0.0-next-9.69
  - @verdaccio/cli@9.0.0-next-9.45
  - @verdaccio/config@9.0.0-next-9.45
  - @verdaccio/node-api@9.0.0-next-9.45

## 9.0.0-next-9.44

### Patch Changes

- Updated dependencies [7f75311]
  - @verdaccio/config@9.0.0-next-9.44
  - @verdaccio/cli@9.0.0-next-9.44
  - verdaccio-audit@14.0.0-next-9.44
  - verdaccio-htpasswd@14.0.0-next-9.44
  - @verdaccio/package-filter@14.0.0-next-9.68
  - @verdaccio/server@9.0.0-next-9.44
  - @verdaccio/node-api@9.0.0-next-9.44
  - @verdaccio/ui-theme@9.0.0-next-9.44

## 9.0.0-next-9.43

### Patch Changes

- Updated dependencies [aeaf4d8]
- Updated dependencies [8c56d8e]
  - @verdaccio/config@9.0.0-next-9.43
  - @verdaccio/ui-theme@9.0.0-next-9.43
  - @verdaccio/server@9.0.0-next-9.43
  - @verdaccio/cli@9.0.0-next-9.43
  - @verdaccio/node-api@9.0.0-next-9.43
  - verdaccio-audit@14.0.0-next-9.43
  - verdaccio-htpasswd@14.0.0-next-9.43
  - @verdaccio/package-filter@14.0.0-next-9.67

## 9.0.0-next-9.42

### Patch Changes

- Updated dependencies [1d1ba47]
  - @verdaccio/package-filter@14.0.0-next-9.66
  - @verdaccio/cli@9.0.0-next-9.42
  - @verdaccio/config@9.0.0-next-9.42
  - verdaccio-audit@14.0.0-next-9.42
  - verdaccio-htpasswd@14.0.0-next-9.42
  - @verdaccio/server@9.0.0-next-9.42
  - @verdaccio/ui-theme@9.0.0-next-9.42
  - @verdaccio/node-api@9.0.0-next-9.42

## 9.0.0-next-9.41

### Patch Changes

- Updated dependencies [d4a76b2]
  - @verdaccio/server@9.0.0-next-9.41
  - @verdaccio/cli@9.0.0-next-9.41
  - @verdaccio/config@9.0.0-next-9.41
  - @verdaccio/node-api@9.0.0-next-9.41
  - @verdaccio/ui-theme@9.0.0-next-9.41
  - verdaccio-audit@14.0.0-next-9.41
  - verdaccio-htpasswd@14.0.0-next-9.41
  - @verdaccio/package-filter@14.0.0-next-9.65

## 9.0.0-next-9.40

### Patch Changes

- Updated dependencies [e2cb9d7]
- Updated dependencies [9d16db0]
- Updated dependencies [6532105]
- Updated dependencies [601dd79]
- Updated dependencies [3b79553]
- Updated dependencies [e95d45a]
  - @verdaccio/ui-theme@9.0.0-next-9.40
  - @verdaccio/server@9.0.0-next-9.40
  - @verdaccio/cli@9.0.0-next-9.40
  - @verdaccio/config@9.0.0-next-9.40
  - @verdaccio/node-api@9.0.0-next-9.40
  - verdaccio-audit@14.0.0-next-9.40
  - verdaccio-htpasswd@14.0.0-next-9.40
  - @verdaccio/package-filter@14.0.0-next-9.64

## 9.0.0-next-9.39

### Patch Changes

- Updated dependencies [eb0cb3d]
  - @verdaccio/ui-theme@9.0.0-next-9.39
  - @verdaccio/config@9.0.0-next-9.39
  - @verdaccio/cli@9.0.0-next-9.39
  - verdaccio-audit@14.0.0-next-9.39
  - verdaccio-htpasswd@14.0.0-next-9.39
  - @verdaccio/package-filter@14.0.0-next-9.63
  - @verdaccio/server@9.0.0-next-9.39
  - @verdaccio/node-api@9.0.0-next-9.39

## 9.0.0-next-9.38

### Patch Changes

- Updated dependencies [d8ff951]
- Updated dependencies [52d92de]
  - @verdaccio/ui-theme@9.0.0-next-9.38
  - @verdaccio/config@9.0.0-next-9.38
  - @verdaccio/cli@9.0.0-next-9.38
  - @verdaccio/node-api@9.0.0-next-9.38
  - verdaccio-audit@14.0.0-next-9.38
  - verdaccio-htpasswd@14.0.0-next-9.38
  - @verdaccio/package-filter@14.0.0-next-9.62
  - @verdaccio/server@9.0.0-next-9.38

## 9.0.0-next-9.37

### Patch Changes

- Updated dependencies [4a483d0]
- Updated dependencies [c2eafec]
- Updated dependencies [8a6e1a1]
  - verdaccio-htpasswd@14.0.0-next-9.37
  - @verdaccio/ui-theme@9.0.0-next-9.37
  - @verdaccio/server@9.0.0-next-9.37
  - @verdaccio/config@9.0.0-next-9.37
  - @verdaccio/cli@9.0.0-next-9.37
  - verdaccio-audit@14.0.0-next-9.37
  - @verdaccio/package-filter@14.0.0-next-9.61
  - @verdaccio/node-api@9.0.0-next-9.37

## 9.0.0-next-9.36

### Patch Changes

- Updated dependencies [646ec1d]
- Updated dependencies [5009e4d]
  - verdaccio-htpasswd@14.0.0-next-9.36
  - @verdaccio/config@9.0.0-next-9.36
  - verdaccio-audit@14.0.0-next-9.36
  - @verdaccio/server@9.0.0-next-9.36
  - @verdaccio/cli@9.0.0-next-9.36
  - @verdaccio/package-filter@14.0.0-next-9.60
  - @verdaccio/node-api@9.0.0-next-9.36
  - @verdaccio/ui-theme@9.0.0-next-9.36

## 9.0.0-next-9.35

### Patch Changes

- 2d3bcca: Update the bundled Express dependencies to clear two advisories in the shipped dependency tree.
  
  `proxy-addr` is forced to `>=2.0.8` (GHSA-jqcg-44mw-7w3h, IP spoofing via an IPv4-mapped IPv6 trust subnet) and `compression` to `>=1.8.2` (GHSA-vc2v-76pw-4v95, denial of service through a memory leak when a response closes prematurely). Both are reached transitively through Express; the fix is applied as a workspace override, so no configuration change is required when upgrading.
- Updated dependencies [7027b96]
  - verdaccio-htpasswd@14.0.0-next-9.35
  - @verdaccio/server@9.0.0-next-9.35
  - @verdaccio/cli@9.0.0-next-9.35
  - @verdaccio/config@9.0.0-next-9.35
  - verdaccio-audit@14.0.0-next-9.35
  - @verdaccio/package-filter@14.0.0-next-9.59
  - @verdaccio/node-api@9.0.0-next-9.35
  - @verdaccio/ui-theme@9.0.0-next-9.35

## 9.0.0-next-9.34

### Patch Changes

- 8409cdb: Update the master release tooling to Changesets CLI v3.0.3.
- Updated dependencies [31e18e8]
  - verdaccio-htpasswd@14.0.0-next-9.34
  - @verdaccio/server@9.0.0-next-9.34
  - @verdaccio/cli@9.0.0-next-9.34
  - @verdaccio/config@9.0.0-next-9.34
  - verdaccio-audit@14.0.0-next-9.34
  - @verdaccio/package-filter@14.0.0-next-9.58
  - @verdaccio/node-api@9.0.0-next-9.34
  - @verdaccio/ui-theme@9.0.0-next-9.34

## 9.0.0-next-9.33

### Minor Changes

- 1a9202a: restore the programmatic exports dropped between lines
  
  The `verdaccio` package exported only `runServer`, while 6.x and 7.x also exported a default
  and the configuration helpers. Upgrading from 7.x turned `require('verdaccio').default` into
  `undefined` with no warning, and `ConfigBuilder`, `parseConfigFile`, `getDefaultConfig` and
  `Config` had to be imported from `@verdaccio/config` instead.
  
  Adds back `initServer`, the four configuration exports and a default export pointing at
  `runServer`, matching 7.x. A test now pins the surface so the three lines cannot drift apart
  again.

### Patch Changes

- Updated dependencies [950fd9f]
  - @verdaccio/server@9.0.0-next-9.33
  - @verdaccio/config@9.0.0-next-9.33
  - @verdaccio/cli@9.0.0-next-9.33
  - @verdaccio/node-api@9.0.0-next-9.33
  - verdaccio-audit@14.0.0-next-9.33
  - verdaccio-htpasswd@14.0.0-next-9.33
  - @verdaccio/package-filter@14.0.0-next-9.57
  - @verdaccio/ui-theme@9.0.0-next-9.33

## 9.0.0-next-9.32

### Patch Changes

- a45b832: Allow the standard `cors` middleware options to be configured under `server.cors`.
- Updated dependencies [34cd0fb]
- Updated dependencies [f3f8976]
- Updated dependencies [6ce6075]
- Updated dependencies [a45b832]
- Updated dependencies [1ed4074]
  - @verdaccio/cli@9.0.0-next-9.32
  - @verdaccio/node-api@9.0.0-next-9.32
  - @verdaccio/server@9.0.0-next-9.32
  - @verdaccio/ui-theme@9.0.0-next-9.32
  - @verdaccio/package-filter@14.0.0-next-9.56
  - verdaccio-audit@14.0.0-next-9.32
  - verdaccio-htpasswd@14.0.0-next-9.32

## 9.0.0-next-9.31

### Patch Changes

- Updated dependencies [770ebe4]
- Updated dependencies [8b2b136]
- Updated dependencies [7054084]
- Updated dependencies [770ebe4]
  - @verdaccio/ui-theme@9.0.0-next-9.31
  - @verdaccio/server@9.0.0-next-9.31
  - @verdaccio/cli@9.0.0-next-9.31
  - verdaccio-audit@14.0.0-next-9.31
  - verdaccio-htpasswd@14.0.0-next-9.31
  - @verdaccio/package-filter@14.0.0-next-9.55
  - @verdaccio/node-api@9.0.0-next-9.31

## 9.0.0-next-9.30

### Patch Changes

- Updated dependencies [4ed3b3c]
  - @verdaccio/cli@9.0.0-next-9.30
  - @verdaccio/node-api@9.0.0-next-9.30
  - @verdaccio/ui-theme@9.0.0-next-9.30
  - verdaccio-audit@14.0.0-next-9.30
  - verdaccio-htpasswd@14.0.0-next-9.30
  - @verdaccio/package-filter@14.0.0-next-9.54
  - @verdaccio/server@9.0.0-next-9.30

## 9.0.0-next-9.29

### Patch Changes

- Updated dependencies [30601b3]
  - @verdaccio/ui-theme@9.0.0-next-9.29
  - @verdaccio/cli@9.0.0-next-9.29
  - verdaccio-audit@14.0.0-next-9.29
  - verdaccio-htpasswd@14.0.0-next-9.29
  - @verdaccio/package-filter@14.0.0-next-9.53
  - @verdaccio/server@9.0.0-next-9.29
  - @verdaccio/node-api@9.0.0-next-9.29

## 9.0.0-next-9.28

### Patch Changes

- @verdaccio/server@9.0.0-next-9.28
- @verdaccio/ui-theme@9.0.0-next-9.28
- @verdaccio/cli@9.0.0-next-9.28
- verdaccio-audit@14.0.0-next-9.28
- verdaccio-htpasswd@14.0.0-next-9.28
- @verdaccio/package-filter@14.0.0-next-9.52
- @verdaccio/node-api@9.0.0-next-9.28

## 9.0.0-next-9.27

### Patch Changes

- Updated dependencies [65cd24e]
- Updated dependencies [284cbd0]
- Updated dependencies [8857b15]
  - @verdaccio/ui-theme@9.0.0-next-9.27
  - @verdaccio/server@9.0.0-next-9.27
  - verdaccio-audit@14.0.0-next-9.27
  - @verdaccio/cli@9.0.0-next-9.27
  - @verdaccio/node-api@9.0.0-next-9.27
  - verdaccio-htpasswd@14.0.0-next-9.27
  - @verdaccio/package-filter@14.0.0-next-9.51

## 9.0.0-next-9.26

### Patch Changes

- Updated dependencies [7aea4de]
  - @verdaccio/package-filter@14.0.0-next-9.50
  - @verdaccio/ui-theme@9.0.0-next-9.26
  - @verdaccio/cli@9.0.0-next-9.26
  - @verdaccio/node-api@9.0.0-next-9.26
  - verdaccio-audit@14.0.0-next-9.26
  - verdaccio-htpasswd@14.0.0-next-9.26
  - @verdaccio/server@9.0.0-next-9.26

## 9.0.0-next-9.25

### Patch Changes

- Updated dependencies [7a4c68d]
  - verdaccio-htpasswd@14.0.0-next-9.25
  - verdaccio-audit@14.0.0-next-9.25
  - @verdaccio/server@9.0.0-next-9.25
  - @verdaccio/cli@9.0.0-next-9.25
  - @verdaccio/node-api@9.0.0-next-9.25
  - @verdaccio/package-filter@14.0.0-next-9.49
  - @verdaccio/ui-theme@9.0.0-next-9.25

## 9.0.0-next-9.24

### Patch Changes

- Updated dependencies [f86df64]
  - @verdaccio/package-filter@14.0.0-next-9.48
  - @verdaccio/server@9.0.0-next-9.24
  - @verdaccio/cli@9.0.0-next-9.24
  - @verdaccio/node-api@9.0.0-next-9.24
  - @verdaccio/ui-theme@9.0.0-next-9.24
  - verdaccio-audit@14.0.0-next-9.24
  - verdaccio-htpasswd@14.0.0-next-9.24

## 9.0.0-next-9.23

### Patch Changes

- @verdaccio/cli@9.0.0-next-9.23
- verdaccio-audit@14.0.0-next-9.23
- verdaccio-htpasswd@14.0.0-next-9.23
- @verdaccio/package-filter@14.0.0-next-9.47
- @verdaccio/server@9.0.0-next-9.23
- @verdaccio/node-api@9.0.0-next-9.23
- @verdaccio/ui-theme@9.0.0-next-9.23

## 9.0.0-next-9.22

### Patch Changes

- Updated dependencies [6a87488]
  - @verdaccio/ui-theme@9.0.0-next-9.22
  - @verdaccio/cli@9.0.0-next-9.22
  - @verdaccio/node-api@9.0.0-next-9.22
  - verdaccio-audit@14.0.0-next-9.22
  - verdaccio-htpasswd@14.0.0-next-9.22
  - @verdaccio/package-filter@14.0.0-next-9.46
  - @verdaccio/server@9.0.0-next-9.22

## 9.0.0-next-9.21

### Patch Changes

- @verdaccio/server@9.0.0-next-9.21
- @verdaccio/cli@9.0.0-next-9.21
- verdaccio-audit@14.0.0-next-9.21
- verdaccio-htpasswd@14.0.0-next-9.21
- @verdaccio/package-filter@14.0.0-next-9.45
- @verdaccio/node-api@9.0.0-next-9.21
- @verdaccio/ui-theme@9.0.0-next-9.21

## 9.0.0-next-9.20

### Patch Changes

- @verdaccio/cli@9.0.0-next-9.20
- verdaccio-audit@14.0.0-next-9.20
- verdaccio-htpasswd@14.0.0-next-9.20
- @verdaccio/package-filter@14.0.0-next-9.44
- @verdaccio/server@9.0.0-next-9.20
- @verdaccio/node-api@9.0.0-next-9.20
- @verdaccio/ui-theme@9.0.0-next-9.20

## 9.0.0-next-9.19

### Patch Changes

- 47f122f: chore(deps): clean-up unused and duplicates
- Updated dependencies [41e3cd8]
- Updated dependencies [47f122f]
  - @verdaccio/server@9.0.0-next-9.19
  - @verdaccio/cli@9.0.0-next-9.19
  - @verdaccio/package-filter@14.0.0-next-9.43
  - verdaccio-htpasswd@14.0.0-next-9.19
  - @verdaccio/ui-theme@9.0.0-next-9.19
  - verdaccio-audit@14.0.0-next-9.19
  - @verdaccio/node-api@9.0.0-next-9.19

## 9.0.0-next-9.18

### Patch Changes

- Updated dependencies [80b8fa4]
- Updated dependencies [1698451]
- Updated dependencies [73c78e3]
  - @verdaccio/server@9.0.0-next-9.18
  - @verdaccio/hooks@9.0.0-next-9.18
  - @verdaccio/logger@9.0.0-next-9.18
  - verdaccio-audit@14.0.0-next-9.18
  - @verdaccio/cli@9.0.0-next-9.18
  - verdaccio-htpasswd@14.0.0-next-9.18
  - @verdaccio/package-filter@14.0.0-next-9.42
  - @verdaccio/node-api@9.0.0-next-9.18
  - @verdaccio/ui-theme@9.0.0-next-9.18

## 9.0.0-next-9.17

### Patch Changes

- 6408a85: chore: force release
- Updated dependencies [6408a85]
  - @verdaccio/cli@9.0.0-next-9.17
  - @verdaccio/hooks@9.0.0-next-9.17
  - @verdaccio/logger@9.0.0-next-9.17
  - @verdaccio/node-api@9.0.0-next-9.17
  - verdaccio-audit@14.0.0-next-9.17
  - verdaccio-htpasswd@14.0.0-next-9.17
  - @verdaccio/package-filter@14.0.0-next-9.41
  - @verdaccio/ui-theme@9.0.0-next-9.17
  - @verdaccio/server@9.0.0-next-9.17

## 9.0.0-next-9.16

### Patch Changes

- cdf3150: fix: refactor unit test
- Updated dependencies [cdf3150]
  - verdaccio-audit@14.0.0-next-9.16
  - @verdaccio/logger@9.0.0-next-9.16
  - @verdaccio/cli@9.0.0-next-9.16
  - @verdaccio/hooks@9.0.0-next-9.16
  - @verdaccio/node-api@9.0.0-next-9.16
  - verdaccio-htpasswd@14.0.0-next-9.16
  - @verdaccio/package-filter@14.0.0-next-9.40
  - @verdaccio/ui-theme@9.0.0-next-9.16
  - @verdaccio/server@9.0.0-next-9.16

## 9.0.0-next-9.15

### Patch Changes

- 19471c8: chore: upgrade to pnpm 11.1.1 via corepack; enable `minimumReleaseAge` (7 days) with exclusions for `@verdaccio/*`, `@verdaccio-scope/*`, and `verdaccio-*` packages
- Updated dependencies [19471c8]
  - @verdaccio/ui-theme@9.0.0-next-9.15
  - @verdaccio/cli@9.0.0-next-9.15
  - @verdaccio/hooks@9.0.0-next-9.15
  - @verdaccio/node-api@9.0.0-next-9.15
  - verdaccio-audit@14.0.0-next-9.15
  - verdaccio-htpasswd@14.0.0-next-9.15
  - @verdaccio/package-filter@14.0.0-next-9.39
  - @verdaccio/server@9.0.0-next-9.15
  - @verdaccio/logger@9.0.0-next-9.15

## 9.0.0-next-9.14

### Patch Changes

- @verdaccio/ui-theme@9.0.0-next-9.14
- @verdaccio/server@9.0.0-next-9.14
- @verdaccio/cli@9.0.0-next-9.14
- @verdaccio/node-api@9.0.0-next-9.14
- @verdaccio/hooks@9.0.0-next-9.14
- @verdaccio/logger@9.0.0-next-9.14
- verdaccio-audit@14.0.0-next-9.14
- verdaccio-htpasswd@14.0.0-next-9.14
- @verdaccio/package-filter@14.0.0-next-9.38

## 9.0.0-next-9.13

### Patch Changes

- 2f37c81: chore: update @verdaccio/e2e-cli to 2.5.0 and @verdaccio/e2e-ui to 2.4.1
- Updated dependencies [9006b9d]
- Updated dependencies [f19a638]
- Updated dependencies [0ae9e93]
- Updated dependencies [784736f]
  - @verdaccio/ui-theme@9.0.0-next-9.13
  - verdaccio-htpasswd@14.0.0-next-9.13
  - @verdaccio/server@9.0.0-next-9.13
  - @verdaccio/cli@9.0.0-next-9.13
  - @verdaccio/hooks@9.0.0-next-9.13
  - @verdaccio/logger@9.0.0-next-9.13
  - verdaccio-audit@14.0.0-next-9.13
  - @verdaccio/package-filter@14.0.0-next-9.37
  - @verdaccio/node-api@9.0.0-next-9.13

## 9.0.0-next-9.12

### Patch Changes

- 64c904a: fix: remove @verdaccio/test-helper from production build
  - @verdaccio/cli@9.0.0-next-9.12
  - @verdaccio/hooks@9.0.0-next-9.12
  - @verdaccio/node-api@9.0.0-next-9.12
  - verdaccio-audit@14.0.0-next-9.12
  - verdaccio-htpasswd@14.0.0-next-9.12
  - @verdaccio/package-filter@14.0.0-next-9.36
  - @verdaccio/server@9.0.0-next-9.12
  - @verdaccio/ui-theme@9.0.0-next-9.12
  - @verdaccio/logger@9.0.0-next-9.12

## 9.0.0-next-9.11

### Patch Changes

- @verdaccio/cli@9.0.0-next-9.11
- @verdaccio/hooks@9.0.0-next-9.11
- @verdaccio/node-api@9.0.0-next-9.11
- verdaccio-audit@14.0.0-next-9.11
- verdaccio-htpasswd@14.0.0-next-9.11
- @verdaccio/package-filter@14.0.0-next-9.35
- @verdaccio/server@9.0.0-next-9.11
- @verdaccio/ui-theme@9.0.0-next-9.11
- @verdaccio/logger@9.0.0-next-9.11

## 9.0.0-next-9.10

### Patch Changes

- Updated dependencies [f777142]
  - @verdaccio/package-filter@14.0.0-next-9.34
  - @verdaccio/ui-theme@9.0.0-next-9.10
  - @verdaccio/cli@9.0.0-next-9.10
  - @verdaccio/hooks@9.0.0-next-9.10
  - @verdaccio/node-api@9.0.0-next-9.10
  - verdaccio-audit@14.0.0-next-9.10
  - verdaccio-htpasswd@14.0.0-next-9.10
  - @verdaccio/server@9.0.0-next-9.10
  - @verdaccio/logger@9.0.0-next-9.10

## 9.0.0-next-9.9

### Minor Changes

- 241f622: refactor: node-api no longer depends on @verdaccio/server directly, expects server factory from caller
- 834be12: refactor: node-api no longer depends on @verdaccio/server directly

### Patch Changes

- Updated dependencies [241f622]
- Updated dependencies [834be12]
  - @verdaccio/node-api@9.0.0-next-9.9
  - @verdaccio/cli@9.0.0-next-9.9
  - @verdaccio/ui-theme@9.0.0-next-9.9
  - @verdaccio/hooks@9.0.0-next-9.9
  - @verdaccio/logger@9.0.0-next-9.9
  - verdaccio-audit@14.0.0-next-9.9
  - verdaccio-htpasswd@14.0.0-next-9.9
  - @verdaccio/package-filter@14.0.0-next-9.33
  - @verdaccio/server@9.0.0-next-9.9

## 9.0.0-next-9.8

### Patch Changes

- d68a86d: refactor: migrate from lodash to lodash-es and replace simple utilities with native JS
- dc35b5e: renovate
- Updated dependencies [d68a86d]
  - @verdaccio/node-api@9.0.0-next-9.8
  - @verdaccio/cli@9.0.0-next-9.8
  - @verdaccio/hooks@9.0.0-next-9.8
  - verdaccio-audit@14.0.0-next-9.8
  - verdaccio-htpasswd@14.0.0-next-9.8
  - @verdaccio/package-filter@14.0.0-next-9.32
  - @verdaccio/ui-theme@9.0.0-next-9.8
  - @verdaccio/logger@9.0.0-next-9.8

## 9.0.0-next-9.7

### Minor Changes

- b8595a6: Add @verdaccio/package-filter as a dependency

### Patch Changes

- de2a000: test: no changes
- Updated dependencies [d0405c9]
- Updated dependencies [d148dc2]
  - verdaccio-audit@14.0.0-next-9.7
  - @verdaccio/ui-theme@9.0.0-next-9.7
  - @verdaccio/cli@9.0.0-next-9.7
  - @verdaccio/hooks@9.0.0-next-9.7
  - @verdaccio/node-api@9.0.0-next-9.7
  - verdaccio-htpasswd@14.0.0-next-9.7
  - @verdaccio/package-filter@14.0.0-next-9.31
  - @verdaccio/logger@9.0.0-next-9.7

## 9.0.0-next-9.6

### Patch Changes

- Updated dependencies [80ddcda]
- Updated dependencies [9d5360b]
  - @verdaccio/ui-theme@9.0.0-next-9.6
  - @verdaccio/cli@9.0.0-next-9.6
  - @verdaccio/hooks@9.0.0-next-9.6
  - @verdaccio/logger@9.0.0-next-9.6
  - @verdaccio/node-api@9.0.0-next-9.6
  - verdaccio-audit@14.0.0-next-9.6
  - verdaccio-htpasswd@14.0.0-next-9.6

## 9.0.0-next-9.5

### Patch Changes

- fd09d4f: chore: update vitest to 4.1.0 and @vitest/coverage-v8 to 4.1.0
- Updated dependencies [4eda7ac]
- Updated dependencies [8f9bcc8]
- Updated dependencies [1d5462f]
- Updated dependencies [fd09d4f]
  - @verdaccio/logger@9.0.0-next-9.5
  - verdaccio-htpasswd@14.0.0-next-9.5
  - @verdaccio/ui-theme@9.0.0-next-9.5
  - verdaccio-audit@14.0.0-next-9.5
  - @verdaccio/cli@9.0.0-next-9.5
  - @verdaccio/hooks@9.0.0-next-9.5
  - @verdaccio/node-api@9.0.0-next-9.5

## 9.0.0-next-9.4

### Major Changes

- 52a6520: Replace Babel and esbuild build pipeline with Vite 8 across all packages. All packages now output dual ESM (.mjs) and CJS (.js) formats with TypeScript declarations generated via vite-plugin-dts. Includes shared build config at vite.lib.config.mjs, proper exports field in all package.json files, and fixes for type-only re-exports required by Rollup's stricter module analysis.

### Patch Changes

- Updated dependencies [52a6520]
  - @verdaccio/cli@9.0.0-next-9.4
  - @verdaccio/hooks@9.0.0-next-9.4
  - @verdaccio/logger@9.0.0-next-9.4
  - @verdaccio/node-api@9.0.0-next-9.4
  - verdaccio-audit@14.0.0-next-9.4
  - verdaccio-htpasswd@14.0.0-next-9.4
  - @verdaccio/ui-theme@9.0.0-next-9.4

## 9.0.0-next-9.3

### Patch Changes

- @verdaccio/node-api@9.0.0-next-9.3
- @verdaccio/cli@9.0.0-next-9.3
- @verdaccio/hooks@9.0.0-next-9.3
- verdaccio-audit@14.0.0-next-9.3
- verdaccio-htpasswd@14.0.0-next-9.3
- @verdaccio/logger@9.0.0-next-9.3
- @verdaccio/ui-theme@9.0.0-next-9.3

## 9.0.0-next-9.2

### Patch Changes

- Updated dependencies [325c584]
  - @verdaccio/ui-theme@9.0.0-next-9.2
  - @verdaccio/node-api@9.0.0-next-9.2
  - @verdaccio/hooks@9.0.0-next-9.2
  - @verdaccio/cli@9.0.0-next-9.2
  - verdaccio-audit@14.0.0-next-9.2
  - verdaccio-htpasswd@14.0.0-next-9.2
  - @verdaccio/logger@9.0.0-next-9.2

## 9.0.0-next-9.1

### Patch Changes

- Updated dependencies [dd9bad3]
  - verdaccio-audit@14.0.0-next-9.1
  - @verdaccio/node-api@9.0.0-next-9.1
  - @verdaccio/hooks@9.0.0-next-9.1
  - @verdaccio/ui-theme@9.0.0-next-9.1
  - @verdaccio/cli@9.0.0-next-9.1
  - verdaccio-htpasswd@14.0.0-next-9.1
  - @verdaccio/logger@9.0.0-next-9.1

## 9.0.0-next-9.0

### Major Changes

- 7f80af5: chore: bump package

### Patch Changes

- Updated dependencies [7f80af5]
  - @verdaccio/cli@9.0.0-next-9.0
  - @verdaccio/hooks@9.0.0-next-9.0
  - @verdaccio/logger@9.0.0-next-9.0
  - @verdaccio/node-api@9.0.0-next-9.0
  - verdaccio-audit@14.0.0-next-9.0
  - verdaccio-htpasswd@14.0.0-next-9.0
  - @verdaccio/ui-theme@9.0.0-next-9.0

## 8.0.0-next-8.31

### Patch Changes

- Updated dependencies [b5eccfc]
- Updated dependencies [3243194]
  - @verdaccio/ui-theme@8.0.0-next-8.31
  - verdaccio-audit@13.0.0-next-8.31
  - @verdaccio/cli@8.0.0-next-8.31
  - @verdaccio/hooks@8.0.0-next-8.31
  - @verdaccio/logger@8.0.0-next-8.31
  - @verdaccio/node-api@8.0.0-next-8.31
  - verdaccio-htpasswd@13.0.0-next-8.31

## 8.0.0-next-8.30

### Patch Changes

- verdaccio-audit@13.0.0-next-8.30
- @verdaccio/node-api@8.0.0-next-8.30
- @verdaccio/hooks@8.0.0-next-8.30
- @verdaccio/cli@8.0.0-next-8.30
- @verdaccio/ui-theme@8.0.0-next-8.30
- verdaccio-htpasswd@13.0.0-next-8.30
- @verdaccio/logger@8.0.0-next-8.30

## 8.0.0-next-8.29

### Patch Changes

- Updated dependencies [4edcae8]
  - @verdaccio/cli@8.0.0-next-8.29
  - @verdaccio/node-api@8.0.0-next-8.29
  - @verdaccio/hooks@8.0.0-next-8.29
  - verdaccio-audit@13.0.0-next-8.29
  - verdaccio-htpasswd@13.0.0-next-8.29
  - @verdaccio/logger@8.0.0-next-8.29
  - @verdaccio/ui-theme@8.0.0-next-8.29

## 8.0.0-next-8.28

### Patch Changes

- @verdaccio/node-api@8.0.0-next-8.28
- @verdaccio/hooks@8.0.0-next-8.28
- @verdaccio/cli@8.0.0-next-8.28
- @verdaccio/ui-theme@8.0.0-next-8.28
- verdaccio-audit@13.0.0-next-8.28
- verdaccio-htpasswd@13.0.0-next-8.28
- @verdaccio/logger@8.0.0-next-8.28

## 8.0.0-next-8.27

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.27
- @verdaccio/hooks@8.0.0-next-8.27
- @verdaccio/logger@8.0.0-next-8.27
- @verdaccio/node-api@8.0.0-next-8.27
- verdaccio-audit@13.0.0-next-8.27
- verdaccio-htpasswd@13.0.0-next-8.27
- @verdaccio/ui-theme@8.0.0-next-8.27

## 8.0.0-next-8.26

### Patch Changes

- Updated dependencies [758ad49]
  - @verdaccio/hooks@8.0.0-next-8.26
  - @verdaccio/cli@8.0.0-next-8.26
  - @verdaccio/logger@8.0.0-next-8.26
  - @verdaccio/node-api@8.0.0-next-8.26
  - verdaccio-audit@13.0.0-next-8.26
  - verdaccio-htpasswd@13.0.0-next-8.26
  - @verdaccio/ui-theme@8.0.0-next-8.26

## 8.0.0-next-8.25

### Patch Changes

- Updated dependencies [3aff890]
- Updated dependencies [b24f513]
- Updated dependencies [6d1a84a]
  - @verdaccio/cli@8.0.0-next-8.25
  - @verdaccio/ui-theme@8.0.0-next-8.25
  - @verdaccio/node-api@8.0.0-next-8.25
  - @verdaccio/hooks@8.0.0-next-8.25
  - verdaccio-audit@13.0.0-next-8.25
  - verdaccio-htpasswd@13.0.0-next-8.25
  - @verdaccio/logger@8.0.0-next-8.25

## 8.0.0-next-8.24

### Patch Changes

- @verdaccio/node-api@8.0.0-next-8.24
- @verdaccio/cli@8.0.0-next-8.24
- @verdaccio/ui-theme@8.0.0-next-8.24
- @verdaccio/hooks@8.0.0-next-8.24
- verdaccio-audit@13.0.0-next-8.24
- verdaccio-htpasswd@13.0.0-next-8.24
- @verdaccio/logger@8.0.0-next-8.24

## 8.0.0-next-8.23

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.23
- @verdaccio/hooks@8.0.0-next-8.23
- @verdaccio/node-api@8.0.0-next-8.23
- verdaccio-audit@13.0.0-next-8.23
- verdaccio-htpasswd@13.0.0-next-8.23
- @verdaccio/logger@8.0.0-next-8.23
- @verdaccio/ui-theme@8.0.0-next-8.23

## 8.0.0-next-8.22

### Patch Changes

- 67e667b: chore: replace conditional require(fs/promises) pattern
- Updated dependencies [05f03b3]
- Updated dependencies [f443f81]
  - @verdaccio/node-api@8.0.0-next-8.22
  - @verdaccio/ui-theme@8.0.0-next-8.22
  - verdaccio-htpasswd@13.0.0-next-8.22
  - @verdaccio/cli@8.0.0-next-8.22
  - @verdaccio/hooks@8.0.0-next-8.22
  - verdaccio-audit@13.0.0-next-8.22
  - @verdaccio/logger@8.0.0-next-8.22

## 8.0.0-next-8.21

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.21
- @verdaccio/hooks@8.0.0-next-8.21
- @verdaccio/node-api@8.0.0-next-8.21
- verdaccio-audit@13.0.0-next-8.21
- verdaccio-htpasswd@13.0.0-next-8.21
- @verdaccio/logger@8.0.0-next-8.21
- @verdaccio/ui-theme@8.0.0-next-8.21

## 8.0.0-next-8.20

### Patch Changes

- 08e1b21: chore(deps): built-in node imports
- Updated dependencies [08e1b21]
- Updated dependencies [6a4d6dd]
  - @verdaccio/ui-theme@8.0.0-next-8.20
  - @verdaccio/node-api@8.0.0-next-8.20
  - @verdaccio/hooks@8.0.0-next-8.20
  - verdaccio-htpasswd@13.0.0-next-8.20
  - @verdaccio/cli@8.0.0-next-8.20
  - verdaccio-audit@13.0.0-next-8.20
  - @verdaccio/logger@8.0.0-next-8.20

## 8.0.0-next-8.19

### Patch Changes

- 1a3a088: chore(deps): verdaccio package
- Updated dependencies [6e404a0]
- Updated dependencies [95e6c8f]
- Updated dependencies [07a0ecb]
- Updated dependencies [54b1906]
  - verdaccio-htpasswd@13.0.0-next-8.19
  - verdaccio-audit@13.0.0-next-8.19
  - @verdaccio/hooks@8.0.0-next-8.19
  - @verdaccio/ui-theme@8.0.0-next-8.19
  - @verdaccio/node-api@8.0.0-next-8.19
  - @verdaccio/cli@8.0.0-next-8.19
  - @verdaccio/logger@8.0.0-next-8.19

## 8.0.0-next-8.18

### Patch Changes

- @verdaccio/hooks@8.0.0-next-8.18
- verdaccio-audit@13.0.0-next-8.18
- @verdaccio/node-api@8.0.0-next-8.18
- @verdaccio/cli@8.0.0-next-8.18
- @verdaccio/ui-theme@8.0.0-next-8.18
- verdaccio-htpasswd@13.0.0-next-8.18
- @verdaccio/logger@8.0.0-next-8.18

## 8.0.0-next-8.17

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.17
- @verdaccio/hooks@8.0.0-next-8.17
- @verdaccio/node-api@8.0.0-next-8.17
- verdaccio-audit@13.0.0-next-8.17
- verdaccio-htpasswd@13.0.0-next-8.17
- @verdaccio/logger@8.0.0-next-8.17
- @verdaccio/ui-theme@8.0.0-next-8.17

## 8.0.0-next-8.16

### Patch Changes

- 72c3cbb: chore(utils): replace @verdaccio/utils dependency with core
- Updated dependencies [626ae6a]
- Updated dependencies [04c4e5b]
  - @verdaccio/ui-theme@8.0.0-next-8.16
  - @verdaccio/node-api@8.0.0-next-8.16
  - @verdaccio/hooks@8.0.0-next-8.16
  - @verdaccio/logger@8.0.0-next-8.16
  - verdaccio-audit@13.0.0-next-8.16
  - verdaccio-htpasswd@13.0.0-next-8.16
  - @verdaccio/cli@8.0.0-next-8.16

## 8.0.0-next-8.15

### Patch Changes

- @verdaccio/hooks@8.0.0-next-8.15
- verdaccio-audit@13.0.0-next-8.15
- @verdaccio/node-api@8.0.0-next-8.15
- @verdaccio/cli@8.0.0-next-8.15
- @verdaccio/ui-theme@8.0.0-next-8.15
- verdaccio-htpasswd@13.0.0-next-8.15
- @verdaccio/utils@8.1.0-next-8.15
- @verdaccio/logger@8.0.0-next-8.15

## 8.0.0-next-8.14

### Patch Changes

- Updated dependencies [b9fea38]
  - @verdaccio/utils@8.1.0-next-8.14
  - @verdaccio/node-api@8.0.0-next-8.14
  - @verdaccio/cli@8.0.0-next-8.14
  - @verdaccio/hooks@8.0.0-next-8.14
  - verdaccio-audit@13.0.0-next-8.14
  - verdaccio-htpasswd@13.0.0-next-8.14
  - @verdaccio/logger@8.0.0-next-8.14
  - @verdaccio/ui-theme@8.0.0-next-8.14

## 8.0.0-next-8.13

### Patch Changes

- e4a1539: chore: package.json maintenance
- 0607e80: chore: update readme badges and license files
- Updated dependencies [ef6864c]
- Updated dependencies [c81bd75]
- Updated dependencies [b3fa5df]
- Updated dependencies [99f6e11]
- Updated dependencies [e4a1539]
- Updated dependencies [0607e80]
  - @verdaccio/ui-theme@8.0.0-next-8.13
  - @verdaccio/utils@8.1.0-next-8.13
  - verdaccio-htpasswd@13.0.0-next-8.13
  - @verdaccio/logger@8.0.0-next-8.13
  - @verdaccio/node-api@8.0.0-next-8.13
  - @verdaccio/hooks@8.0.0-next-8.13
  - @verdaccio/cli@8.0.0-next-8.13
  - verdaccio-audit@13.0.0-next-8.13

## 8.0.0-next-8.12

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.12
- @verdaccio/hooks@8.0.0-next-8.12
- @verdaccio/node-api@8.0.0-next-8.12
- verdaccio-audit@13.0.0-next-8.12
- verdaccio-htpasswd@13.0.0-next-8.12
- @verdaccio/utils@8.1.0-next-8.12
- @verdaccio/logger@8.0.0-next-8.12
- @verdaccio/ui-theme@8.0.0-next-8.12

## 8.0.0-next-8.11

### Patch Changes

- 85e0e13: fix: internal error for unpublished tarball
- Updated dependencies [85e0e13]
  - @verdaccio/utils@8.1.0-next-8.11
  - @verdaccio/ui-theme@8.0.0-next-8.11
  - @verdaccio/node-api@8.0.0-next-8.11
  - @verdaccio/hooks@8.0.0-next-8.11
  - verdaccio-audit@13.0.0-next-8.11
  - @verdaccio/cli@8.0.0-next-8.11
  - verdaccio-htpasswd@13.0.0-next-8.11
  - @verdaccio/logger@8.0.0-next-8.11

## 8.0.0-next-8.10

### Patch Changes

- @verdaccio/cli@8.0.0-next-8.10
- @verdaccio/hooks@8.0.0-next-8.10
- @verdaccio/node-api@8.0.0-next-8.10
- verdaccio-audit@13.0.0-next-8.10
- verdaccio-htpasswd@13.0.0-next-8.10
- @verdaccio/ui-theme@8.0.0-next-8.10
- @verdaccio/utils@8.1.0-next-8.10
- @verdaccio/logger@8.0.0-next-8.10

## 8.0.0-next-8.9

### Patch Changes

- @verdaccio/node-api@8.0.0-next-8.9
- @verdaccio/cli@8.0.0-next-8.9
- @verdaccio/ui-theme@8.0.0-next-8.9
- @verdaccio/hooks@8.0.0-next-8.9
- verdaccio-audit@13.0.0-next-8.9
- verdaccio-htpasswd@13.0.0-next-8.9
- @verdaccio/utils@8.1.0-next-8.9
- @verdaccio/logger@8.0.0-next-8.9

## 8.0.0-next-8.8

### Patch Changes

- b3a1499: chore: bump user agent
  - @verdaccio/ui-theme@8.0.0-next-8.8
  - @verdaccio/cli@8.0.0-next-8.8
  - @verdaccio/hooks@8.0.0-next-8.8
  - @verdaccio/node-api@8.0.0-next-8.8
  - verdaccio-audit@13.0.0-next-8.8
  - verdaccio-htpasswd@13.0.0-next-8.8
  - @verdaccio/logger@8.0.0-next-8.8
  - @verdaccio/utils@8.1.0-next-8.8

## 8.0.0-next-8.7

### Patch Changes

- Updated dependencies [589ea7f]
- Updated dependencies [139861e]
  - @verdaccio/utils@8.1.0-next-8.7
  - verdaccio-audit@13.0.0-next-8.7
  - @verdaccio/cli@8.0.0-next-8.7
  - @verdaccio/hooks@8.0.0-next-8.7
  - @verdaccio/node-api@8.0.0-next-8.7
  - verdaccio-htpasswd@13.0.0-next-8.7
  - @verdaccio/ui-theme@8.0.0-next-8.7
  - @verdaccio/logger@8.0.0-next-8.7

## 8.0.0-next-8.6

### Patch Changes

- @verdaccio/node-api@8.0.0-next-8.6
- @verdaccio/cli@8.0.0-next-8.6
- @verdaccio/ui-theme@8.0.0-next-8.6
- @verdaccio/hooks@8.0.0-next-8.6
- verdaccio-audit@13.0.0-next-8.6
- verdaccio-htpasswd@13.0.0-next-8.6
- @verdaccio/utils@8.1.0-next-8.6
- @verdaccio/logger@8.0.0-next-8.6

## 8.0.0-next-8.5

### Patch Changes

- 5cbee6f: fix: unpublish a package on storage package
- a049bba: chore(tests): temp folder naming
- Updated dependencies [0225c80]
  - @verdaccio/ui-theme@8.0.0-next-8.5
  - @verdaccio/logger@8.0.0-next-8.5
  - @verdaccio/hooks@8.0.0-next-8.5
  - @verdaccio/node-api@8.0.0-next-8.5
  - verdaccio-audit@13.0.0-next-8.5
  - verdaccio-htpasswd@13.0.0-next-8.5
  - @verdaccio/cli@8.0.0-next-8.5
  - @verdaccio/utils@8.1.0-next-8.5

## 8.0.0-next-8.4

### Patch Changes

- e3c55f0: chore: encode parts of URL
- e93d6a3: chore: auth package requires logger as parameter
- Updated dependencies [e93d6a3]
  - @verdaccio/ui-theme@8.0.0-next-8.4
  - @verdaccio/node-api@8.0.0-next-8.4
  - @verdaccio/cli@8.0.0-next-8.4
  - @verdaccio/hooks@8.0.0-next-8.4
  - verdaccio-audit@13.0.0-next-8.4
  - verdaccio-htpasswd@13.0.0-next-8.4
  - @verdaccio/utils@8.1.0-next-8.4
  - @verdaccio/logger@8.0.0-next-8.4

## 8.0.0-next-8.3

### Patch Changes

- Updated dependencies [124e5f2]
  - verdaccio-htpasswd@13.0.0-next-8.3
  - @verdaccio/ui-theme@8.0.0-next-8.3
  - @verdaccio/node-api@8.0.0-next-8.3
  - @verdaccio/hooks@8.0.0-next-8.3
  - verdaccio-audit@13.0.0-next-8.3
  - @verdaccio/cli@8.0.0-next-8.3
  - @verdaccio/utils@8.1.0-next-8.3
  - @verdaccio/logger@8.0.0-next-8.3

## 8.0.0-next-8.2

### Minor Changes

- 6a8154c: feat: update logger pino to latest

### Patch Changes

- Updated dependencies [6a8154c]
  - @verdaccio/cli@8.0.0-next-8.2
  - @verdaccio/hooks@8.0.0-next-8.2
  - @verdaccio/logger@8.0.0-next-8.2
  - @verdaccio/node-api@8.0.0-next-8.2
  - verdaccio-audit@13.0.0-next-8.2
  - verdaccio-htpasswd@13.0.0-next-8.2
  - @verdaccio/ui-theme@8.0.0-next-8.2
  - @verdaccio/utils@7.1.0-next-8.2

## 8.0.0-next-8.1

### Patch Changes

- @verdaccio/hooks@8.0.0-next-8.1
- verdaccio-audit@13.0.0-next-8.1
- @verdaccio/node-api@8.0.0-next-8.1
- @verdaccio/cli@8.0.0-next-8.1
- @verdaccio/ui-theme@8.0.0-next-8.1
- verdaccio-htpasswd@13.0.0-next-8.1
- @verdaccio/utils@7.0.1-next-8.1
- @verdaccio/logger@8.0.0-next-8.1

## 8.0.0-next-8.0

### Major Changes

- chore: move v7 next to v8 next

### Patch Changes

- Updated dependencies
  - verdaccio-htpasswd@13.0.0-next-8.0
  - @verdaccio/ui-theme@8.0.0-next-8.0
  - @verdaccio/logger@8.0.0-next-8.0
  - verdaccio-audit@13.0.0-next-8.0
  - @verdaccio/node-api@8.0.0-next-8.0
  - @verdaccio/hooks@8.0.0-next-8.0
  - @verdaccio/cli@8.0.0-next-8.0
  - @verdaccio/utils@7.0.1-next-8.0

## 7.0.0

### Major Changes

- 47f61c6: feat!: bump to v7
- e7ebccb: update major dependencies, remove old nodejs support

### Patch Changes

- 4f70a46: chore: test release
- Updated dependencies [92f1c34]
- Updated dependencies [47f61c6]
- Updated dependencies [e056c8d]
- Updated dependencies [199aea3]
- Updated dependencies [10dd81f]
- Updated dependencies [5a77414]
- Updated dependencies [303c659]
- Updated dependencies [02ba426]
- Updated dependencies [ba53d1e]
- Updated dependencies [580319a]
- Updated dependencies [136e992]
- Updated dependencies [daceb6d]
- Updated dependencies [e7ebccb]
- Updated dependencies [c9962fe]
- Updated dependencies [3323599]
- Updated dependencies [7c9f3cf]
- Updated dependencies [5210408]
- Updated dependencies [117eb1c]
- Updated dependencies [bd8703e]
  - @verdaccio/ui-theme@7.0.0
  - @verdaccio/cli@7.0.0
  - @verdaccio/hooks@7.0.0
  - @verdaccio/logger@7.0.0
  - @verdaccio/node-api@7.0.0
  - verdaccio-audit@12.0.0
  - verdaccio-htpasswd@12.0.0
  - @verdaccio/utils@7.0.0

## 7.0.0-next-8.21

### Patch Changes

- Updated dependencies [303c659]
- Updated dependencies [7c9f3cf]
  - @verdaccio/ui-theme@7.0.0-next-8.21
  - @verdaccio/node-api@7.0.0-next-8.21
  - @verdaccio/cli@7.0.0-next-8.21
  - @verdaccio/hooks@7.0.0-next-8.21
  - verdaccio-audit@12.0.0-next-8.21
  - verdaccio-htpasswd@12.0.0-next-8.21
  - @verdaccio/utils@7.0.0-next-8.21
  - @verdaccio/logger@7.0.0-next-8.21

## 7.0.0-next-7.20

### Patch Changes

- @verdaccio/node-api@7.0.0-next-7.20
- @verdaccio/cli@7.0.0-next-7.20
- @verdaccio/ui-theme@7.0.0-next-7.20
- @verdaccio/hooks@7.0.0-next-7.20
- verdaccio-audit@12.0.0-next-7.20
- verdaccio-htpasswd@12.0.0-next-7.20
- @verdaccio/utils@7.0.0-next-7.20
- @verdaccio/logger@7.0.0-next-7.20

## 7.0.0-next-7.19

### Patch Changes

- Updated dependencies [5a77414]
- Updated dependencies [136e992]
  - @verdaccio/ui-theme@7.0.0-next-7.19
  - verdaccio-audit@12.0.0-next-7.19
  - @verdaccio/cli@7.0.0-next-7.19
  - @verdaccio/hooks@7.0.0-next-7.19
  - @verdaccio/node-api@7.0.0-next-7.19
  - verdaccio-htpasswd@12.0.0-next-7.19
  - @verdaccio/utils@7.0.0-next-7.19
  - @verdaccio/logger@7.0.0-next-7.19

## 7.0.0-next-7.18

### Patch Changes

- Updated dependencies [10dd81f]
  - @verdaccio/ui-theme@7.0.0-next-7.18
  - @verdaccio/cli@7.0.0-next-7.18
  - @verdaccio/hooks@7.0.0-next-7.18
  - @verdaccio/logger@7.0.0-next-7.18
  - @verdaccio/node-api@7.0.0-next-7.18
  - verdaccio-audit@12.0.0-next-7.18
  - verdaccio-htpasswd@12.0.0-next-7.18
  - @verdaccio/utils@7.0.0-next-7.18

## 7.0.0-next-7.17

### Patch Changes

- Updated dependencies [199aea3]
- Updated dependencies [117eb1c]
  - @verdaccio/cli@7.0.0-next-7.17
  - @verdaccio/ui-theme@7.0.0-next-7.17
  - @verdaccio/hooks@7.0.0-next-7.17
  - @verdaccio/logger@7.0.0-next-7.17
  - @verdaccio/node-api@7.0.0-next-7.17
  - verdaccio-audit@12.0.0-next-7.17
  - verdaccio-htpasswd@12.0.0-next-7.17
  - @verdaccio/utils@7.0.0-next-7.17

## 7.0.0-next-7.16

### Patch Changes

- @verdaccio/logger@7.0.0-next-7.16
- @verdaccio/node-api@7.0.0-next-7.16
- @verdaccio/cli@7.0.0-next-7.16
- @verdaccio/hooks@7.0.0-next-7.16
- verdaccio-audit@12.0.0-next-7.16
- verdaccio-htpasswd@12.0.0-next-7.16
- @verdaccio/ui-theme@7.0.0-next-7.16
- @verdaccio/utils@7.0.0-next-7.16

## 7.0.0-next-7.15

### Patch Changes

- Updated dependencies [bd8703e]
  - @verdaccio/node-api@7.0.0-next-7.15
  - @verdaccio/hooks@7.0.0-next-7.15
  - @verdaccio/logger@7.0.0-next-7.15
  - verdaccio-audit@12.0.0-next-7.15
  - verdaccio-htpasswd@12.0.0-next-7.15
  - @verdaccio/ui-theme@7.0.0-next-7.15
  - @verdaccio/cli@7.0.0-next-7.15
  - @verdaccio/utils@7.0.0-next-7.15

## 7.0.0-next-7.14

### Patch Changes

- @verdaccio/hooks@7.0.0-next-7.14
- verdaccio-audit@12.0.0-next-7.14
- @verdaccio/node-api@7.0.0-next-7.14
- @verdaccio/cli@7.0.0-next-7.14
- @verdaccio/ui-theme@7.0.0-next-7.14
- verdaccio-htpasswd@12.0.0-next-7.14
- @verdaccio/utils@7.0.0-next-7.14
- @verdaccio/logger@7.0.0-next-7.14

## 7.0.0-next-7.13

### Patch Changes

- Updated dependencies [ba53d1e]
  - @verdaccio/ui-theme@7.0.0-next-7.13
  - @verdaccio/cli@7.0.0-next-7.13
  - @verdaccio/hooks@7.0.0-next-7.13
  - @verdaccio/node-api@7.0.0-next-7.13
  - verdaccio-audit@12.0.0-next-7.13
  - verdaccio-htpasswd@12.0.0-next-7.13
  - @verdaccio/logger@7.0.0-next-7.13
  - @verdaccio/utils@7.0.0-next-7.13

## 7.0.0-next-7.12

### Patch Changes

- @verdaccio/node-api@7.0.0-next-7.12
- @verdaccio/cli@7.0.0-next-7.12
- @verdaccio/ui-theme@7.0.0-next-7.12
- @verdaccio/hooks@7.0.0-next-7.12
- verdaccio-audit@12.0.0-next-7.12
- verdaccio-htpasswd@12.0.0-next-7.12
- @verdaccio/utils@7.0.0-next-7.12
- @verdaccio/logger@7.0.0-next-7.12

## 7.0.0-next-7.11

### Patch Changes

- Updated dependencies [c9962fe]
  - @verdaccio/ui-theme@7.0.0-next-7.11
  - @verdaccio/cli@7.0.0-next-7.11
  - @verdaccio/hooks@7.0.0-next-7.11
  - @verdaccio/node-api@7.0.0-next-7.11
  - verdaccio-audit@12.0.0-next-7.11
  - verdaccio-htpasswd@12.0.0-next-7.11
  - @verdaccio/utils@7.0.0-next-7.11
  - @verdaccio/logger@7.0.0-next-7.11

## 7.0.0-next-7.10

### Patch Changes

- Updated dependencies [5210408]
  - @verdaccio/ui-theme@7.0.0-next-7.10
  - @verdaccio/cli@7.0.0-next-7.10
  - @verdaccio/node-api@7.0.0-next-7.10
  - @verdaccio/hooks@7.0.0-next-7.10
  - verdaccio-audit@12.0.0-next-7.10
  - verdaccio-htpasswd@12.0.0-next-7.10
  - @verdaccio/utils@7.0.0-next-7.10
  - @verdaccio/logger@7.0.0-next-7.10

## 7.0.0-next-7.9

### Patch Changes

- @verdaccio/node-api@7.0.0-next-7.9
- @verdaccio/cli@7.0.0-next-7.9
- @verdaccio/ui-theme@7.0.0-next-7.9
- @verdaccio/hooks@7.0.0-next-7.9
- verdaccio-audit@12.0.0-next-7.9
- verdaccio-htpasswd@12.0.0-next-7.9
- @verdaccio/utils@7.0.0-next-7.9
- @verdaccio/logger@7.0.0-next-7.9

## 7.0.0-next-7.8

### Patch Changes

- Updated dependencies [3323599]
  - @verdaccio/ui-theme@7.0.0-next-7.8
  - @verdaccio/node-api@7.0.0-next-7.8
  - @verdaccio/cli@7.0.0-next-7.8
  - @verdaccio/hooks@7.0.0-next-7.8
  - verdaccio-audit@12.0.0-next-7.8
  - verdaccio-htpasswd@12.0.0-next-7.8
  - @verdaccio/utils@7.0.0-next-7.8
  - @verdaccio/logger@7.0.0-next-7.8

## 7.0.0-next-7.7

### Patch Changes

- 4f70a46: chore: test release
  - @verdaccio/cli@7.0.0-next-7.7
  - @verdaccio/node-api@7.0.0-next-7.7
  - @verdaccio/ui-theme@7.0.0-next-7.7
  - @verdaccio/hooks@7.0.0-next-7.7
  - verdaccio-audit@12.0.0-next-7.7
  - verdaccio-htpasswd@12.0.0-next-7.7
  - @verdaccio/utils@7.0.0-next-7.7
  - @verdaccio/logger@7.0.0-next-7.7

## 7.0.0-next.6

### Patch Changes

- @verdaccio/cli@7.0.0-next.6
- @verdaccio/hooks@7.0.0-next.6
- @verdaccio/node-api@7.0.0-next.6
- verdaccio-audit@12.0.0-next.6
- verdaccio-htpasswd@12.0.0-next.6
- @verdaccio/ui-theme@7.0.0-next.6
- @verdaccio/utils@7.0.0-next.6
- @verdaccio/logger@7.0.0-next.6

## 7.0.0-next.5

### Patch Changes

- @verdaccio/node-api@7.0.0-next.5
- @verdaccio/hooks@7.0.0-next.5
- @verdaccio/logger@7.0.0-next.5
- verdaccio-audit@12.0.0-next.5
- verdaccio-htpasswd@12.0.0-next.5
- @verdaccio/ui-theme@7.0.0-next.5
- @verdaccio/cli@7.0.0-next.5
- @verdaccio/utils@7.0.0-next.5

## 7.0.0-next.4

### Patch Changes

- @verdaccio/hooks@7.0.0-next.4
- verdaccio-audit@12.0.0-next.4
- @verdaccio/node-api@7.0.0-next.4
- @verdaccio/cli@7.0.0-next.4
- @verdaccio/ui-theme@7.0.0-next.4
- verdaccio-htpasswd@12.0.0-next.4
- @verdaccio/utils@7.0.0-next.4
- @verdaccio/logger@7.0.0-next.4

## 7.0.0-next.3

### Major Changes

- e7ebccb61: update major dependencies, remove old nodejs support

### Patch Changes

- Updated dependencies [02ba426ce]
- Updated dependencies [580319a53]
- Updated dependencies [daceb6d87]
- Updated dependencies [e7ebccb61]
  - @verdaccio/ui-theme@7.0.0-next.3
  - verdaccio-audit@12.0.0-next.3
  - verdaccio-htpasswd@12.0.0-next.3
  - @verdaccio/utils@7.0.0-next.3
  - @verdaccio/cli@7.0.0-next.3
  - @verdaccio/hooks@7.0.0-next.3
  - @verdaccio/logger@7.0.0-next.3
  - @verdaccio/node-api@7.0.0-next.3

## 7.0.0-next.2

### Patch Changes

- Updated dependencies [92f1c34ae]
  - @verdaccio/ui-theme@7.0.0-next.2
  - @verdaccio/cli@7.0.0-next.2
  - @verdaccio/node-api@7.0.0-next.2
  - @verdaccio/hooks@7.0.0-next.2
  - verdaccio-audit@12.0.0-next.2
  - verdaccio-htpasswd@12.0.0-next.2
  - @verdaccio/utils@7.0.0-next.2
  - @verdaccio/logger@7.0.0-next.2

## 7.0.0-next.1

### Patch Changes

- Updated dependencies [e056c8dfd]
  - @verdaccio/ui-theme@7.0.0-next.1
  - @verdaccio/cli@7.0.0-next.1
  - @verdaccio/node-api@7.0.0-next.1
  - @verdaccio/hooks@7.0.0-next.1
  - verdaccio-audit@12.0.0-next.1
  - verdaccio-htpasswd@12.0.0-next.1
  - @verdaccio/utils@7.0.0-next.1
  - @verdaccio/logger@7.0.0-next.1

## 7.0.0-next.0

### Major Changes

- feat!: bump to v7

### Patch Changes

- Updated dependencies
  - @verdaccio/cli@7.0.0-next.0
  - @verdaccio/hooks@7.0.0-next.0
  - @verdaccio/logger@7.0.0-next.0
  - @verdaccio/node-api@7.0.0-next.0
  - verdaccio-audit@12.0.0-next.0
  - verdaccio-htpasswd@12.0.0-next.0
  - @verdaccio/ui-theme@7.0.0-next.0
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
- 631abe1ac: feat: refactor logger
- 00d1d2a17: chore: env variable for launch fastify

  - Update fastify to major release `v4.3.0`
  - Update CLI launcher

  via CLI

  ```
  VERDACCIO_SERVER=fastify verdaccio
  ```

  with docker

  ```
  docker run -it --rm --name verdaccio \
    -e "VERDACCIO_SERVER=8080" -p 8080:8080 \
    -e "VERDACCIO_SERVER=fastify" \
    verdaccio/verdaccio
  ```

- e9e455265: feat: ui theme plugin part of the application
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

- ce013d2fc: refactor: npm star command support reimplemented

### Patch Changes

- 351aeeaa8: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- a610ef26b: chore: add release step to private regisry on merge changeset pr
- c383eb68c: fix: get-port missing dep
- 648575aa4: Bug Fixes

  - fix escaped slash in namespaced packages

  #### Related tickets

  https://github.com/verdaccio/verdaccio/pull/2193

- 34f0f1101: Enable prerelease mode with **changesets**
- 68ea21214: ESLint Warnings Fixed

  Related to issue #1461

  - max-len: most of the sensible max-len errors are fixed
  - no-unused-vars: most of these types of errors are fixed by deleting not needed declarations
  - @typescript-eslint/no-unused-vars: same as above

- Updated dependencies [0da7031e7]
- Updated dependencies [292c0a37f]
- Updated dependencies [a1986e098]
- Updated dependencies [974cd8c19]
- Updated dependencies [bf4ac5006]
- Updated dependencies [a828271d6]
- Updated dependencies [d78c8b515]
- Updated dependencies [a2b69a08e]
- Updated dependencies [ef88da3b4]
- Updated dependencies [a3a209b5e]
- Updated dependencies [459b6fa72]
- Updated dependencies [a179f1fd4]
- Updated dependencies [9fc2e7961]
- Updated dependencies [24b9be020]
- Updated dependencies [794af76c5]
- Updated dependencies [e75c0a3b9]
- Updated dependencies [5d9b65a1e]
- Updated dependencies [351aeeaa8]
- Updated dependencies [10aeb4f13]
- Updated dependencies [67406082e]
- Updated dependencies [631abe1ac]
- Updated dependencies [9718e0330]
- Updated dependencies [0481b9a32]
- Updated dependencies [ad3151c3f]
- Updated dependencies [b702ea363]
- Updated dependencies [e367c3f1e]
- Updated dependencies [d2c65da9c]
- Updated dependencies [00d1d2a17]
- Updated dependencies [19d272d10]
- Updated dependencies [a828a5f6c]
- Updated dependencies [55ee3fdd9]
- Updated dependencies [a610ef26b]
- Updated dependencies [7344a7fcf]
- Updated dependencies [df53f61c6]
- Updated dependencies [e54ec4b5d]
- Updated dependencies [65cb26cf3]
- Updated dependencies [a23628be9]
- Updated dependencies [048ac95e8]
- Updated dependencies [f96b147ea]
- Updated dependencies [635ca3f92]
- Updated dependencies [648575aa4]
- Updated dependencies [027718057]
- Updated dependencies [e9e455265]
- Updated dependencies [e381e4845]
- Updated dependencies [020ede43f]
- Updated dependencies [b61f762d6]
- Updated dependencies [aa0b2aa9d]
- Updated dependencies [4fc21146a]
- Updated dependencies [5fed1955a]
- Updated dependencies [999787974]
- Updated dependencies [d43894e8f]
- Updated dependencies [154b2ecd3]
- Updated dependencies [2e3b9552c]
- Updated dependencies [5becf3f25]
- Updated dependencies [061bfcc8d]
- Updated dependencies [aa763baec]
- Updated dependencies [d5eacc218]
- Updated dependencies [34f0f1101]
- Updated dependencies [df0da3d69]
- Updated dependencies [82cb0f2bf]
- Updated dependencies [b78f35257]
- Updated dependencies [000d43746]
- Updated dependencies [2c594910d]
- Updated dependencies [6c1eb021b]
- Updated dependencies [62c24b632]
- Updated dependencies [09753cc1f]
- Updated dependencies [0a6412ca9]
- Updated dependencies [b4cc80017]
- Updated dependencies [558d78f32]
- Updated dependencies [5167bb528]
- Updated dependencies [20d63dc30]
- Updated dependencies [f86c31ed0]
- Updated dependencies [d4019f634]
- Updated dependencies [c8a040e69]
- Updated dependencies [65f88b826]
- Updated dependencies [c90896313]
- Updated dependencies [781ac9ac2]
- Updated dependencies [aeff267d9]
- Updated dependencies [b3e8438f6]
- Updated dependencies [910fc03f6]
- Updated dependencies [c9d1af0e5]
- Updated dependencies [730b5d8cc]
- Updated dependencies [5b3903963]
- Updated dependencies [b13a3fefd]
- Updated dependencies [68ea21214]
- Updated dependencies [7ff4808be]
- Updated dependencies [0dafa9826]
- Updated dependencies [8f43bf17d]
- Updated dependencies [6ad13de88]
- Updated dependencies [45c03819e]
- Updated dependencies [aecbd226d]
- Updated dependencies [b849128de]
  - @verdaccio/ui-theme@6.0.0
  - @verdaccio/cli@6.0.0
  - @verdaccio/hooks@6.0.0
  - @verdaccio/logger@6.0.0
  - @verdaccio/node-api@6.0.0
  - verdaccio-audit@11.0.0
  - verdaccio-htpasswd@11.0.0
  - @verdaccio/utils@6.0.0

## 6.0.0-6-next.76

### Patch Changes

- Updated dependencies [e381e4845]
  - @verdaccio/hooks@6.0.0-6-next.46
  - @verdaccio/node-api@6.0.0-6-next.76
  - @verdaccio/cli@6.0.0-6-next.76
  - @verdaccio/ui-theme@6.0.0-6-next.76
  - verdaccio-audit@11.0.0-6-next.39
  - verdaccio-htpasswd@11.0.0-6-next.46
  - @verdaccio/utils@6.0.0-6-next.44
  - @verdaccio/logger@6.0.0-6-next.44

## 6.0.0-6-next.75

### Patch Changes

- Updated dependencies [0a6412ca9]
  - @verdaccio/hooks@6.0.0-6-next.45
  - @verdaccio/cli@6.0.0-6-next.75
  - @verdaccio/node-api@6.0.0-6-next.75
  - verdaccio-audit@11.0.0-6-next.38
  - verdaccio-htpasswd@11.0.0-6-next.45
  - @verdaccio/utils@6.0.0-6-next.43
  - @verdaccio/logger@6.0.0-6-next.43
  - @verdaccio/ui-theme@6.0.0-6-next.75

## 6.0.0-6-next.74

### Patch Changes

- @verdaccio/node-api@6.0.0-6-next.74
- @verdaccio/cli@6.0.0-6-next.74
- @verdaccio/ui-theme@6.0.0-6-next.74
- @verdaccio/hooks@6.0.0-6-next.44
- verdaccio-audit@11.0.0-6-next.37
- verdaccio-htpasswd@11.0.0-6-next.44
- @verdaccio/utils@6.0.0-6-next.42
- @verdaccio/logger@6.0.0-6-next.42

## 6.0.0-6-next.73

### Patch Changes

- @verdaccio/cli@6.0.0-6-next.73
- @verdaccio/hooks@6.0.0-6-next.43
- @verdaccio/node-api@6.0.0-6-next.73
- verdaccio-audit@11.0.0-6-next.36
- verdaccio-htpasswd@11.0.0-6-next.43
- @verdaccio/utils@6.0.0-6-next.41
- @verdaccio/logger@6.0.0-6-next.41
- @verdaccio/ui-theme@6.0.0-6-next.73

## 6.0.0-6-next.72

### Patch Changes

- @verdaccio/node-api@6.0.0-6-next.72
- @verdaccio/cli@6.0.0-6-next.72
- @verdaccio/ui-theme@6.0.0-6-next.72
- @verdaccio/hooks@6.0.0-6-next.42
- verdaccio-audit@11.0.0-6-next.35
- verdaccio-htpasswd@11.0.0-6-next.42
- @verdaccio/utils@6.0.0-6-next.40
- @verdaccio/logger@6.0.0-6-next.40

## 6.0.0-6-next.71

### Patch Changes

- Updated dependencies [7344a7fcf]
  - @verdaccio/ui-theme@6.0.0-6-next.71
  - @verdaccio/cli@6.0.0-6-next.71
  - @verdaccio/hooks@6.0.0-6-next.41
  - @verdaccio/node-api@6.0.0-6-next.71
  - verdaccio-audit@11.0.0-6-next.34
  - verdaccio-htpasswd@11.0.0-6-next.41
  - @verdaccio/logger@6.0.0-6-next.39
  - @verdaccio/utils@6.0.0-6-next.39

## 6.0.0-6-next.70

### Patch Changes

- @verdaccio/logger@6.0.0-6-next.38
- @verdaccio/cli@6.0.0-6-next.70
- @verdaccio/hooks@6.0.0-6-next.40
- @verdaccio/node-api@6.0.0-6-next.70
- verdaccio-audit@11.0.0-6-next.33
- verdaccio-htpasswd@11.0.0-6-next.40
- @verdaccio/ui-theme@6.0.0-6-next.70
- @verdaccio/utils@6.0.0-6-next.38

## 6.0.0-6-next.69

### Patch Changes

- Updated dependencies [910fc03f]
- Updated dependencies [c9d1af0e]
  - @verdaccio/ui-theme@6.0.0-6-next.69
  - verdaccio-htpasswd@11.0.0-6-next.39
  - @verdaccio/hooks@6.0.0-6-next.39
  - verdaccio-audit@11.0.0-6-next.32
  - @verdaccio/cli@6.0.0-6-next.69
  - @verdaccio/node-api@6.0.0-6-next.69
  - @verdaccio/utils@6.0.0-6-next.37
  - @verdaccio/logger@6.0.0-6-next.37

## 6.0.0-6-next.68

### Patch Changes

- Updated dependencies [09753cc1]
- Updated dependencies [0dafa982]
  - verdaccio-htpasswd@11.0.0-6-next.38
  - @verdaccio/ui-theme@6.0.0-6-next.68
  - @verdaccio/hooks@6.0.0-6-next.38
  - verdaccio-audit@11.0.0-6-next.31
  - @verdaccio/node-api@6.0.0-6-next.68
  - @verdaccio/cli@6.0.0-6-next.68
  - @verdaccio/utils@6.0.0-6-next.36
  - @verdaccio/logger@6.0.0-6-next.36

## 6.0.0-6-next.67

### Patch Changes

- @verdaccio/cli@6.0.0-6-next.67
- @verdaccio/hooks@6.0.0-6-next.37
- @verdaccio/node-api@6.0.0-6-next.67
- verdaccio-audit@11.0.0-6-next.30
- verdaccio-htpasswd@11.0.0-6-next.37
- @verdaccio/utils@6.0.0-6-next.35
- @verdaccio/logger@6.0.0-6-next.35
- @verdaccio/ui-theme@6.0.0-6-next.67

## 6.0.0-6-next.66

### Patch Changes

- c383eb68: fix: get-port missing dep
  - @verdaccio/hooks@6.0.0-6-next.36
  - @verdaccio/logger@6.0.0-6-next.34
  - @verdaccio/node-api@6.0.0-6-next.66
  - verdaccio-audit@11.0.0-6-next.29
  - verdaccio-htpasswd@11.0.0-6-next.36
  - @verdaccio/ui-theme@6.0.0-6-next.66
  - @verdaccio/cli@6.0.0-6-next.66
  - @verdaccio/utils@6.0.0-6-next.34

## 6.0.0-6-next.65

### Patch Changes

- @verdaccio/cli@6.0.0-6-next.65
- @verdaccio/hooks@6.0.0-6-next.35
- @verdaccio/node-api@6.0.0-6-next.65
- verdaccio-audit@11.0.0-6-next.28
- verdaccio-htpasswd@11.0.0-6-next.35
- @verdaccio/utils@6.0.0-6-next.33
- @verdaccio/logger@6.0.0-6-next.33
- @verdaccio/ui-theme@6.0.0-6-next.65

## 6.0.0-6-next.64

### Patch Changes

- Updated dependencies [974cd8c1]
  - @verdaccio/cli@6.0.0-6-next.64
  - @verdaccio/ui-theme@6.0.0-6-next.64
  - @verdaccio/hooks@6.0.0-6-next.34
  - @verdaccio/node-api@6.0.0-6-next.64
  - verdaccio-audit@11.0.0-6-next.27
  - verdaccio-htpasswd@11.0.0-6-next.34
  - @verdaccio/utils@6.0.0-6-next.32
  - @verdaccio/logger@6.0.0-6-next.32

## 6.0.0-6-next.63

### Patch Changes

- @verdaccio/hooks@6.0.0-6-next.33
- verdaccio-audit@11.0.0-6-next.26
- @verdaccio/cli@6.0.0-6-next.63
- @verdaccio/node-api@6.0.0-6-next.63
- verdaccio-htpasswd@11.0.0-6-next.33
- @verdaccio/ui-theme@6.0.0-6-next.63
- @verdaccio/utils@6.0.0-6-next.31
- @verdaccio/logger@6.0.0-6-next.31

## 6.0.0-6-next.62

### Patch Changes

- Updated dependencies [4fc21146]
- Updated dependencies [781ac9ac]
  - @verdaccio/ui-theme@6.0.0-6-next.62
  - @verdaccio/hooks@6.0.0-6-next.32
  - @verdaccio/logger@6.0.0-6-next.30
  - @verdaccio/node-api@6.0.0-6-next.62
  - verdaccio-audit@11.0.0-6-next.25
  - verdaccio-htpasswd@11.0.0-6-next.32
  - @verdaccio/cli@6.0.0-6-next.62
  - @verdaccio/utils@6.0.0-6-next.30

## 6.0.0-6-next.61

### Patch Changes

- @verdaccio/cli@6.0.0-6-next.61
- @verdaccio/hooks@6.0.0-6-next.31
- @verdaccio/node-api@6.0.0-6-next.61
- verdaccio-audit@11.0.0-6-next.24
- verdaccio-htpasswd@11.0.0-6-next.31
- @verdaccio/ui-theme@6.0.0-6-next.61
- @verdaccio/utils@6.0.0-6-next.29
- @verdaccio/logger@6.0.0-6-next.29

## 6.0.0-6-next.60

### Patch Changes

- Updated dependencies [45c03819]
  - @verdaccio/hooks@6.0.0-6-next.30
  - verdaccio-audit@11.0.0-6-next.23
  - @verdaccio/ui-theme@6.0.0-6-next.60
  - @verdaccio/cli@6.0.0-6-next.60
  - @verdaccio/node-api@6.0.0-6-next.60
  - verdaccio-htpasswd@11.0.0-6-next.30
  - @verdaccio/logger@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.28

## 6.0.0-6-next.59

### Patch Changes

- Updated dependencies [65f88b82]
  - @verdaccio/logger@6.0.0-6-next.27
  - @verdaccio/cli@6.0.0-6-next.59
  - @verdaccio/hooks@6.0.0-6-next.29
  - @verdaccio/node-api@6.0.0-6-next.59
  - verdaccio-audit@11.0.0-6-next.22
  - verdaccio-htpasswd@11.0.0-6-next.29
  - @verdaccio/ui-theme@6.0.0-6-next.59
  - @verdaccio/utils@6.0.0-6-next.27

## 6.0.0-6-next.58

### Patch Changes

- @verdaccio/node-api@6.0.0-6-next.58
- @verdaccio/cli@6.0.0-6-next.58
- @verdaccio/ui-theme@6.0.0-6-next.58
- @verdaccio/hooks@6.0.0-6-next.28
- verdaccio-audit@11.0.0-6-next.21
- verdaccio-htpasswd@11.0.0-6-next.28
- @verdaccio/utils@6.0.0-6-next.26
- @verdaccio/logger@6.0.0-6-next.26

## 6.0.0-6-next.57

### Patch Changes

- @verdaccio/node-api@6.0.0-6-next.57
- @verdaccio/cli@6.0.0-6-next.57
- @verdaccio/ui-theme@6.0.0-6-next.57
- @verdaccio/hooks@6.0.0-6-next.27
- @verdaccio/logger@6.0.0-6-next.25
- verdaccio-audit@11.0.0-6-next.20
- verdaccio-htpasswd@11.0.0-6-next.27
- @verdaccio/utils@6.0.0-6-next.25

## 6.0.0-6-next.56

### Patch Changes

- Updated dependencies [a1986e09]
  - @verdaccio/utils@6.0.0-6-next.24
  - @verdaccio/node-api@6.0.0-6-next.56
  - @verdaccio/hooks@6.0.0-6-next.26
  - verdaccio-audit@11.0.0-6-next.19
  - @verdaccio/cli@6.0.0-6-next.56
  - verdaccio-htpasswd@11.0.0-6-next.26
  - @verdaccio/ui-theme@6.0.0-6-next.56
  - @verdaccio/logger@6.0.0-6-next.24

## 6.0.0-6-next.55

### Patch Changes

- Updated dependencies [9718e033]
  - @verdaccio/utils@6.0.0-6-next.23
  - @verdaccio/cli@6.0.0-6-next.55
  - @verdaccio/hooks@6.0.0-6-next.25
  - @verdaccio/node-api@6.0.0-6-next.55
  - verdaccio-audit@11.0.0-6-next.18
  - verdaccio-htpasswd@11.0.0-6-next.25
  - @verdaccio/logger@6.0.0-6-next.23
  - @verdaccio/ui-theme@6.0.0-6-next.55

## 6.0.0-6-next.54

### Minor Changes

- ef88da3b: feat: improve support for fs promises older nodejs

### Patch Changes

- Updated dependencies [ef88da3b]
  - @verdaccio/hooks@6.0.0-6-next.24
  - @verdaccio/logger@6.0.0-6-next.22
  - @verdaccio/utils@6.0.0-6-next.22
  - @verdaccio/cli@6.0.0-6-next.54
  - @verdaccio/node-api@6.0.0-6-next.54
  - verdaccio-audit@11.0.0-6-next.17
  - verdaccio-htpasswd@11.0.0-6-next.24
  - @verdaccio/ui-theme@6.0.0-6-next.54

## 6.0.0-6-next.53

### Patch Changes

- Updated dependencies [99978797]
  - @verdaccio/ui-theme@6.0.0-6-next.53
  - @verdaccio/hooks@6.0.0-6-next.23
  - @verdaccio/logger@6.0.0-6-next.21
  - @verdaccio/node-api@6.0.0-6-next.53
  - verdaccio-audit@11.0.0-6-next.16
  - verdaccio-htpasswd@11.0.0-6-next.23
  - @verdaccio/cli@6.0.0-6-next.53
  - @verdaccio/utils@6.0.0-6-next.21

## 6.0.0-6-next.52

### Patch Changes

- Updated dependencies [bf4ac500]
- Updated dependencies [5d9b65a1]
  - @verdaccio/ui-theme@6.0.0-6-next.52
  - @verdaccio/cli@6.0.0-6-next.52
  - @verdaccio/node-api@6.0.0-6-next.52
  - @verdaccio/hooks@6.0.0-6-next.22
  - @verdaccio/logger@6.0.0-6-next.20
  - verdaccio-audit@11.0.0-6-next.15
  - verdaccio-htpasswd@11.0.0-6-next.22
  - @verdaccio/utils@6.0.0-6-next.20

## 6.0.0-6-next.51

### Patch Changes

- Updated dependencies [0481b9a3]
- Updated dependencies [a23628be]
  - @verdaccio/ui-theme@6.0.0-6-next.51
  - @verdaccio/node-api@6.0.0-6-next.51
  - @verdaccio/hooks@6.0.0-6-next.21
  - verdaccio-audit@11.0.0-6-next.14
  - @verdaccio/cli@6.0.0-6-next.51
  - verdaccio-htpasswd@11.0.0-6-next.21
  - @verdaccio/logger@6.0.0-6-next.19
  - @verdaccio/utils@6.0.0-6-next.19

## 6.0.0-6-next.50

### Patch Changes

- Updated dependencies [b4cc8001]
  - @verdaccio/ui-theme@6.0.0-6-next.50
  - @verdaccio/node-api@6.0.0-6-next.50
  - @verdaccio/cli@6.0.0-6-next.50
  - @verdaccio/hooks@6.0.0-6-next.20
  - @verdaccio/logger@6.0.0-6-next.18
  - verdaccio-audit@11.0.0-6-next.13
  - verdaccio-htpasswd@11.0.0-6-next.20
  - @verdaccio/utils@6.0.0-6-next.18

## 6.0.0-6-next.49

### Minor Changes

- ce013d2f: refactor: npm star command support reimplemented

### Patch Changes

- Updated dependencies [6ad13de8]
  - @verdaccio/ui-theme@6.0.0-6-next.49
  - @verdaccio/node-api@6.0.0-6-next.49
  - @verdaccio/cli@6.0.0-6-next.49
  - @verdaccio/hooks@6.0.0-6-next.19
  - @verdaccio/logger@6.0.0-6-next.17
  - verdaccio-audit@11.0.0-6-next.12
  - verdaccio-htpasswd@11.0.0-6-next.19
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

### Patch Changes

- Updated dependencies [9fc2e796]
- Updated dependencies [02771805]
- Updated dependencies [62c24b63]
- Updated dependencies [d4019f63]
  - @verdaccio/node-api@6.0.0-6-next.48
  - verdaccio-audit@11.0.0-6-next.11
  - verdaccio-htpasswd@11.0.0-6-next.18
  - @verdaccio/ui-theme@6.0.0-6-next.48
  - @verdaccio/utils@6.0.0-6-next.16
  - @verdaccio/cli@6.0.0-6-next.48
  - @verdaccio/hooks@6.0.0-6-next.18
  - @verdaccio/logger@6.0.0-6-next.16

## 6.0.0-6-next.47

### Patch Changes

- Updated dependencies [020ede43]
  - @verdaccio/cli@6.0.0-6-next.47
  - @verdaccio/node-api@6.0.0-6-next.47
  - @verdaccio/hooks@6.0.0-6-next.17
  - @verdaccio/logger@6.0.0-6-next.15
  - verdaccio-htpasswd@11.0.0-6-next.17
  - @verdaccio/utils@6.0.0-6-next.15
  - verdaccio-audit@11.0.0-6-next.10
  - @verdaccio/ui-theme@6.0.0-6-next.28

## 6.0.0-6-next.46

### Patch Changes

- Updated dependencies [b849128d]
  - @verdaccio/cli@6.0.0-6-next.38
  - @verdaccio/hooks@6.0.0-6-next.16
  - @verdaccio/logger@6.0.0-6-next.14
  - @verdaccio/node-api@6.0.0-6-next.36
  - verdaccio-htpasswd@11.0.0-6-next.16
  - @verdaccio/utils@6.0.0-6-next.14
  - verdaccio-audit@11.0.0-6-next.10
  - @verdaccio/ui-theme@6.0.0-6-next.28

## 6.0.0-6-next.45

### Patch Changes

- 351aeeaa: fix(deps): @verdaccio/utils should be a prod dep of local-storage
- Updated dependencies [351aeeaa]
  - @verdaccio/cli@6.0.0-6-next.37
  - @verdaccio/hooks@6.0.0-6-next.15
  - @verdaccio/logger@6.0.0-6-next.13
  - @verdaccio/node-api@6.0.0-6-next.35
  - verdaccio-audit@11.0.0-6-next.10
  - verdaccio-htpasswd@11.0.0-6-next.15
  - @verdaccio/ui-theme@6.0.0-6-next.28
  - @verdaccio/utils@6.0.0-6-next.13

## 6.0.0-6-next.44

### Patch Changes

- Updated dependencies [20d63dc3]
  - @verdaccio/ui-theme@6.0.0-6-next.27

## 6.0.0-6-next.43

### Patch Changes

- @verdaccio/hooks@6.0.0-6-next.14
- @verdaccio/logger@6.0.0-6-next.12
- @verdaccio/node-api@6.0.0-6-next.34
- verdaccio-audit@11.0.0-6-next.9
- verdaccio-htpasswd@11.0.0-6-next.14
- @verdaccio/ui-theme@6.0.0-6-next.26
- @verdaccio/cli@6.0.0-6-next.36

## 6.0.0-6-next.42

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

### Minor Changes

- 00d1d2a1: chore: env variable for launch fastify

  - Update fastify to major release `v4.3.0`
  - Update CLI launcher

  via CLI

  ```
  VERDACCIO_SERVER=fastify verdaccio
  ```

  with docker

  ```
  docker run -it --rm --name verdaccio \
    -e "VERDACCIO_SERVER=8080" -p 8080:8080 \
    -e "VERDACCIO_SERVER=fastify" \
    verdaccio/verdaccio
  ```

### Patch Changes

- Updated dependencies [292c0a37]
- Updated dependencies [a3a209b5]
- Updated dependencies [00d1d2a1]
  - @verdaccio/cli@6.0.0-6-next.35
  - @verdaccio/hooks@6.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.12
  - @verdaccio/node-api@6.0.0-6-next.33
  - verdaccio-audit@11.0.0-6-next.9
  - verdaccio-htpasswd@11.0.0-6-next.14
  - @verdaccio/ui-theme@6.0.0-6-next.26
  - @verdaccio/utils@6.0.0-6-next.12

## 6.0.0-6-next.41

### Patch Changes

- Updated dependencies [a828a5f6]
  - @verdaccio/ui-theme@6.0.0-6-next.25
  - @verdaccio/node-api@6.0.0-6-next.32
  - @verdaccio/cli@6.0.0-6-next.34

## 6.0.0-6-next.40

### Patch Changes

- Updated dependencies [d43894e8]
  - @verdaccio/ui-theme@6.0.0-6-next.24
  - @verdaccio/cli@6.0.0-6-next.33
  - @verdaccio/hooks@6.0.0-6-next.13
  - @verdaccio/node-api@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.11
  - verdaccio-audit@11.0.0-6-next.8
  - verdaccio-htpasswd@11.0.0-6-next.13

## 6.0.0-6-next.39

### Patch Changes

- Updated dependencies [d78c8b51]
  - @verdaccio/cli@6.0.0-6-next.32

## 6.0.0-6-next.38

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
- Updated dependencies [5b390396]
  - @verdaccio/cli@6.0.0-6-next.31
  - @verdaccio/logger@6.0.0-6-next.11
  - @verdaccio/node-api@6.0.0-6-next.30
  - verdaccio-htpasswd@11.0.0-6-next.13
  - @verdaccio/ui-theme@6.0.0-6-next.23
  - @verdaccio/hooks@6.0.0-6-next.13
  - @verdaccio/utils@6.0.0-6-next.11
  - verdaccio-audit@11.0.0-6-next.8

## 6.0.0-6-next.37

### Patch Changes

- Updated dependencies [a2b69a08]
  - @verdaccio/ui-theme@6.0.0-6-next.22
  - @verdaccio/hooks@6.0.0-6-next.12
  - @verdaccio/node-api@6.0.0-6-next.29
  - @verdaccio/cli@6.0.0-6-next.30

## 6.0.0-6-next.36

### Patch Changes

- Updated dependencies [a179f1fd]
  - @verdaccio/ui-theme@6.0.0-6-next.21

## 6.0.0-6-next.35

### Patch Changes

- Updated dependencies [635ca3f9]
- Updated dependencies [aeff267d]
  - @verdaccio/ui-theme@6.0.0-6-next.20
  - verdaccio-htpasswd@11.0.0-6-next.12
  - @verdaccio/hooks@6.0.0-6-next.12
  - @verdaccio/cli@6.0.0-6-next.29
  - @verdaccio/node-api@6.0.0-6-next.28

## 6.0.0-6-next.34

### Patch Changes

- Updated dependencies [aa0b2aa9]
  - @verdaccio/ui-theme@6.0.0-6-next.19

## 6.0.0-6-next.33

### Patch Changes

- Updated dependencies [df53f61c]
  - @verdaccio/ui-theme@6.0.0-6-next.18

## 6.0.0-6-next.32

### Patch Changes

- Updated dependencies [b78f3525]
- Updated dependencies [c9089631]
  - @verdaccio/logger@6.0.0-6-next.10
  - @verdaccio/ui-theme@6.0.0-6-next.17
  - @verdaccio/cli@6.0.0-6-next.28
  - @verdaccio/hooks@6.0.0-6-next.12
  - @verdaccio/node-api@6.0.0-6-next.27

## 6.0.0-6-next.31

### Patch Changes

- Updated dependencies [ad3151c3]
  - @verdaccio/ui-theme@6.0.0-6-next.16

## 6.0.0-6-next.30

### Patch Changes

- Updated dependencies [7ff4808b]
  - @verdaccio/ui-theme@6.0.0-6-next.15

## 6.0.0-6-next.29

### Patch Changes

- Updated dependencies [048ac95e]
- Updated dependencies [730b5d8c]
  - @verdaccio/ui-theme@6.0.0-6-next.14
  - @verdaccio/logger@6.0.0-6-next.9
  - @verdaccio/node-api@6.0.0-6-next.26
  - @verdaccio/cli@6.0.0-6-next.27
  - @verdaccio/hooks@6.0.0-6-next.11

## 6.0.0-6-next.28

### Patch Changes

- Updated dependencies [a828271d]
- Updated dependencies [24b9be02]
- Updated dependencies [e75c0a3b]
- Updated dependencies [000d4374]
- Updated dependencies [b13a3fef]
  - @verdaccio/utils@6.0.0-6-next.10
  - verdaccio-audit@11.0.0-6-next.8
  - @verdaccio/logger@6.0.0-6-next.8
  - @verdaccio/ui-theme@6.0.0-6-next.13
  - @verdaccio/cli@6.0.0-6-next.26
  - @verdaccio/node-api@6.0.0-6-next.25
  - @verdaccio/hooks@6.0.0-6-next.10
  - verdaccio-htpasswd@11.0.0-6-next.11

## 6.0.0-6-next.27

### Patch Changes

- Updated dependencies [f86c31ed]
  - @verdaccio/utils@6.0.0-6-next.9
  - @verdaccio/cli@6.0.0-6-next.25
  - @verdaccio/mock@6.0.0-6-next.12
  - @verdaccio/hooks@6.0.0-6-next.9
  - @verdaccio/node-api@6.0.0-6-next.24
  - @verdaccio/ui-theme@6.0.0-6-next.12

## 6.0.0-6-next.26

### Patch Changes

- Updated dependencies [6c1eb021]
  - @verdaccio/cli@6.0.0-6-next.24
  - @verdaccio/logger@6.0.0-6-next.7
  - @verdaccio/node-api@6.0.0-6-next.23
  - @verdaccio/hooks@6.0.0-6-next.9
  - verdaccio-htpasswd@11.0.0-6-next.10
  - @verdaccio/mock@6.0.0-6-next.11
  - @verdaccio/utils@6.0.0-6-next.8
  - @verdaccio/ui-theme@6.0.0-6-next.12

## 6.0.0-6-next.25

### Major Changes

- 794af76c: Remove Node 12 support

  - We need move to the new `undici` and does not support Node.js 12

### Minor Changes

- 154b2ecd: refactor: remove @verdaccio/commons-api in favor @verdaccio/core and remove duplications

### Patch Changes

- Updated dependencies [794af76c]
- Updated dependencies [b702ea36]
- Updated dependencies [154b2ecd]
  - @verdaccio/cli@6.0.0-6-next.23
  - verdaccio-htpasswd@11.0.0-6-next.9
  - @verdaccio/hooks@6.0.0-6-next.8
  - @verdaccio/logger@6.0.0-6-next.6
  - @verdaccio/mock@6.0.0-6-next.10
  - @verdaccio/node-api@6.0.0-6-next.22
  - verdaccio-audit@11.0.0-6-next.7
  - @verdaccio/ui-theme@6.0.0-6-next.12
  - @verdaccio/utils@6.0.0-6-next.7

## 6.0.0-6-next.24

### Patch Changes

- Updated dependencies [5fed1955]
- Updated dependencies [2c594910]
  - @verdaccio/ui-theme@6.0.0-6-next.11
  - @verdaccio/logger@6.0.0-6-next.5
  - @verdaccio/cli@6.0.0-6-next.22
  - @verdaccio/hooks@6.0.0-6-next.7
  - @verdaccio/node-api@6.0.0-6-next.21

## 6.0.0-6-next.23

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
  - @verdaccio/cli@6.0.0-6-next.21
  - @verdaccio/hooks@6.0.0-6-next.6
  - verdaccio-audit@11.0.0-6-next.6
  - @verdaccio/ui-theme@6.0.0-6-next.10
  - @verdaccio/utils@6.0.0-6-next.6
  - @verdaccio/mock@6.0.0-6-next.9
  - @verdaccio/node-api@6.0.0-6-next.20
  - verdaccio-htpasswd@11.0.0-6-next.8
  - @verdaccio/logger@6.0.0-6-next.4

## 6.0.0-6-next.22

### Patch Changes

- Updated dependencies [df0da3d6]
  - verdaccio-htpasswd@11.0.0-6-next.7
  - @verdaccio/hooks@6.0.0-6-next.5
  - @verdaccio/mock@6.0.0-6-next.8
  - @verdaccio/node-api@6.0.0-6-next.19
  - @verdaccio/cli@6.0.0-6-next.20
  - @verdaccio/ui-theme@6.0.0-6-next.9

## 6.0.0-6-next.21

### Patch Changes

- Updated dependencies [2e3b9552]
  - @verdaccio/cli@6.0.0-6-next.19

## 6.0.0-6-next.20

### Patch Changes

- Updated dependencies [f96b147e]
  - verdaccio-audit@11.0.0-6-next.5
  - @verdaccio/node-api@6.0.0-6-next.18
  - @verdaccio/cli@6.0.0-6-next.18
  - @verdaccio/ui-theme@6.0.0-6-next.9

## 6.0.0-6-next.19

### Patch Changes

- Updated dependencies [67406082]
  - @verdaccio/ui-theme@6.0.0-6-next.9

## 6.0.0-6-next.18

### Patch Changes

- Updated dependencies [d2c65da9]
- Updated dependencies [55ee3fdd]
  - @verdaccio/utils@6.0.0-6-next.5
  - @verdaccio/cli@6.0.0-6-next.17
  - @verdaccio/mock@6.0.0-6-next.7
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/node-api@6.0.0-6-next.17
  - @verdaccio/ui-theme@6.0.0-6-next.8

## 6.0.0-6-next.17

### Patch Changes

- @verdaccio/node-api@6.0.0-6-next.16
- @verdaccio/cli@6.0.0-6-next.16
- @verdaccio/ui-theme@6.0.0-6-next.8

## 6.0.0-6-next.16

### Patch Changes

- Updated dependencies [0da7031e]
  - @verdaccio/ui-theme@6.0.0-6-next.8
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/mock@6.0.0-6-next.6
  - @verdaccio/node-api@6.0.0-6-next.15
  - @verdaccio/cli@6.0.0-6-next.15

## 6.0.0-6-next.15

### Patch Changes

- Updated dependencies [aecbd226]
  - @verdaccio/ui-theme@6.0.0-6-next.7
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/mock@6.0.0-6-next.6
  - @verdaccio/node-api@6.0.0-6-next.14
  - @verdaccio/cli@6.0.0-6-next.14

## 6.0.0-6-next.14

### Patch Changes

- @verdaccio/cli@6.0.0-6-next.13
- @verdaccio/hooks@6.0.0-6-next.4
- @verdaccio/mock@6.0.0-6-next.6
- @verdaccio/node-api@6.0.0-6-next.13
- @verdaccio/ui-theme@6.0.0-6-next.6

## 6.0.0-6-next.13

### Patch Changes

- Updated dependencies [19d272d1]
  - @verdaccio/cli@6.0.0-6-next.12
  - @verdaccio/node-api@6.0.0-6-next.12
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/mock@6.0.0-6-next.5
  - @verdaccio/ui-theme@6.0.0-6-next.6

## 6.0.0-6-next.12

### Patch Changes

- 648575aa: Bug Fixes

  - fix escaped slash in namespaced packages

  #### Related tickets

  https://github.com/verdaccio/verdaccio/pull/2193

- Updated dependencies [648575aa]
  - @verdaccio/mock@6.0.0-6-next.5
  - @verdaccio/ui-theme@6.0.0-6-next.6
  - @verdaccio/utils@6.0.0-6-next.4
  - @verdaccio/cli@6.0.0-6-next.11
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/node-api@6.0.0-6-next.11

## 6.0.0-6-next.11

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

### Patch Changes

- Updated dependencies [5c5057fc]
  - @verdaccio/cli@6.0.0-6-next.10
  - @verdaccio/logger@6.0.0-6-next.4
  - @verdaccio/node-api@6.0.0-6-next.10
  - @verdaccio/hooks@6.0.0-6-next.4
  - @verdaccio/mock@6.0.0-6-next.4
  - @verdaccio/ui-theme@6.0.0-alpha.5

## 6.0.0-6-next.10

### Patch Changes

- Updated dependencies [08aade9a]
  - @verdaccio/cli@6.0.0-6-next.9
  - @verdaccio/node-api@6.0.0-6-next.9
  - @verdaccio/ui-theme@6.0.0-alpha.5

## 5.0.0-alpha.9

### Patch Changes

- Updated dependencies [e0b7c4ff]
  - @verdaccio/ui-theme@5.0.0-alpha.5
  - @verdaccio/node-api@5.0.0-alpha.8
  - @verdaccio/cli@5.0.0-alpha.8

## 5.0.0-alpha.8

### Patch Changes

- Updated dependencies [64737a37]
  - @verdaccio/cli@5.0.0-alpha.7
  - @verdaccio/node-api@5.0.0-alpha.7
  - @verdaccio/ui-theme@5.0.0-alpha.4

## 5.0.0-alpha.7

### Patch Changes

- Updated dependencies [174cdcaa]
  - verdaccio-htpasswd@10.0.0-alpha.6
  - @verdaccio/hooks@5.0.0-alpha.3
  - @verdaccio/node-api@5.0.0-alpha.6
  - @verdaccio/cli@5.0.0-alpha.6
  - @verdaccio/ui-theme@5.0.0-alpha.4

## 5.0.0-alpha.6

### Patch Changes

- Updated dependencies [f8a50baa]
  - verdaccio-htpasswd@10.0.0-alpha.5
  - verdaccio-audit@10.0.0-alpha.4
  - @verdaccio/hooks@5.0.0-alpha.3
  - @verdaccio/node-api@5.0.0-alpha.5
  - @verdaccio/cli@5.0.0-alpha.5
  - @verdaccio/ui-theme@5.0.0-alpha.4

## 5.0.0-alpha.5

### Patch Changes

- fecbb9be: chore: add release step to private regisry on merge changeset pr
- Updated dependencies [fecbb9be]
  - @verdaccio/ui-theme@5.0.0-alpha.4
  - @verdaccio/cli@5.0.0-alpha.4
  - verdaccio-htpasswd@10.0.0-alpha.4
  - @verdaccio/hooks@5.0.0-alpha.3
  - @verdaccio/logger@5.0.0-alpha.3
  - @verdaccio/mock@5.0.0-alpha.3
  - @verdaccio/node-api@5.0.0-alpha.4
  - verdaccio-audit@10.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.3

## 5.0.0-alpha.4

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
  - @verdaccio/cli@5.0.0-alpha.3
  - verdaccio-htpasswd@10.0.0-alpha.3
  - @verdaccio/hooks@5.0.0-alpha.2
  - @verdaccio/logger@5.0.0-alpha.2
  - @verdaccio/mock@5.0.0-alpha.2
  - @verdaccio/node-api@5.0.0-alpha.3
  - verdaccio-audit@10.0.0-alpha.2
  - @verdaccio/ui-theme@5.0.0-alpha.3
  - @verdaccio/utils@5.0.0-alpha.2

## 5.0.0-alpha.3

### Patch Changes

- Updated dependencies [2a327c4b]
  - verdaccio-htpasswd@10.0.0-alpha.2
  - @verdaccio/node-api@5.0.0-alpha.2
  - @verdaccio/cli@5.0.0-alpha.2
  - @verdaccio/ui-theme@5.0.0-alpha.2

## 5.0.0-alpha.2

### Minor Changes

- 6cb0b588: feat: ui theme plugin part of the application

### Patch Changes

- Updated dependencies [6cb0b588]
  - @verdaccio/ui-theme@5.0.0-alpha.2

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
  - @verdaccio/cli@5.0.0-alpha.1
  - verdaccio-htpasswd@10.0.0-alpha.1
  - @verdaccio/hooks@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/mock@5.0.0-alpha.1
  - @verdaccio/node-api@5.0.0-alpha.1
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
  - @verdaccio/cli@5.0.0-alpha.1
  - verdaccio-htpasswd@10.0.0-alpha.0
  - @verdaccio/hooks@5.0.0-alpha.1
  - @verdaccio/logger@5.0.0-alpha.1
  - @verdaccio/mock@5.0.0-alpha.1
  - @verdaccio/node-api@5.0.0-alpha.1
  - @verdaccio/utils@5.0.0-alpha.1
