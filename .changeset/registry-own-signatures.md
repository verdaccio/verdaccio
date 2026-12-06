---
'@verdaccio/store': minor
'@verdaccio/admin-cli': minor
'@verdaccio/config': minor
'@verdaccio/types': minor
---

Sign locally published packages with an operator-provided EC P-256 key so they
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
