---
'@verdaccio/api': major
'@verdaccio/core': patch
'@verdaccio/store': patch
'@verdaccio/types': major
'@verdaccio/ui-components': patch
---

fix: preserve the package manifest's `access` value

In 9.x pre-releases before this fix, publishing discarded package `access` metadata.
Explicit values are now stored and returned in full metadata. Publishing a later
version without an access value or with `null` preserves the previously stored value.
A new package defaults to `restricted` unless the publish explicitly sets `public`.

The registry previously discarded this field during publishing and removed it when
preparing the response, even when it was present in storage. Full metadata requests
now return it unchanged at the top level, while abbreviated install metadata responses
remain unchanged. This does not change the configured package access rules or grant
additional permissions. No configuration change is needed; republish with an explicit
access value to populate metadata that was previously lost.

Manifest and staged-version types now accept only `public` or `restricted` access
values. Newly staged packages normalize `private` to `restricted`; consumers of staged
version responses should handle `restricted` instead of `private`. Previously persisted
staged records may still contain `private`.

Since Verdaccio is a private registry, access defaults to `restricted` (private) for
new packages unless explicitly set to `public`.
