---
'@verdaccio/package-filter': minor
---

Block and allow rules of the package filter accept glob patterns for package and scope names.

A rule had to name each package or scope exactly. It can now use a pattern, so one rule covers a family of packages:

```yaml
filters:
  '@verdaccio/package-filter':
    block:
      - scope: '@my-org-*'
      - package: 'react-*'
      - package: '@legacy/*'
        versions: '>=3.0.0'
```

A scope pattern is matched against the scope name only, for example `@babel`, so write `@babel*` and not `@babel/*`. Exact names keep working as before, and an exact name is checked before a pattern of the same kind. Scope rules are still evaluated before package rules, so a scope that matches, by name or by pattern, covers every package in it. Existing configuration does not need to change. This brings the 8.x plugin to the same behaviour as the one shipped with Verdaccio 7; it arrives with the next `verdaccio` 6.x release.
