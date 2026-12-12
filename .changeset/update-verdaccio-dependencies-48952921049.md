---
'verdaccio': minor
---

Update the `@verdaccio/*` modules to the `next-9` npm dist-tag.

**Minor changes**

- `@verdaccio/config`, `@verdaccio/store`: Sign locally published packages with an operator-provided EC P-256 key so they ([#6547](https://github.com/verdaccio/verdaccio/pull/6547) by [@dianmorales](https://github.com/dianmorales))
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

**Patch changes**

- `@verdaccio/store`: Fail the search when a package listed by the storage plugin cannot be read. ([#6507](https://github.com/verdaccio/verdaccio/pull/6507) by [@lsobolew](https://github.com/lsobolew))

  Search skips a package whose manifest cannot be read or mapped, so one bad package does not break the results for every other one. That skip also hid I/O errors: a failed manifest read returned `200` with partial results. Now only a package that is not found is skipped, for example a name left in the plugin's package list after an unpublish, with a warning in the log. Any other error reading a package fails the search. A manifest that cannot be mapped is still skipped.
- `@verdaccio/package-filter`: Keep the `latest` dist-tag on the same major line when `@verdaccio/package-filter` removes the version it pointed to. ([#6499](https://github.com/verdaccio/verdaccio/pull/6499) by [@yuminn-k](https://github.com/yuminn-k))

  When a filtered or deprecated version was the target of `latest`, the plugin used to reassign `latest` to the most recently published remaining stable version, even if that version belonged to a different major line. For a package with several release tracks (for example `5.2.1` filtered out while `4.22.2` was published later), `latest` could jump from `5.x` to `4.x`.

  The replacement is now the newest stable version of the same major as the original `latest`, even if a custom tag such as `latest-5` also points to it. If no stable version of that major line remains, the previous selection is used, so `latest` always exists. Custom dist-tags such as `latest-4`, `next` or `beta` are still not recomputed.
