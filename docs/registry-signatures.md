# Signing locally published packages

With `flags.signatures: true` and `security.signing.key` configured, Verdaccio
signs each locally published version with an operator-provided EC P-256 key.
It computes SHA-512 integrity from the uploaded tarball, rejects mismatched
client checksums, and replaces client-supplied signatures with its own signature
over `name@version:integrity`. Staged publications use the same path on approval.
Cached uplink versions keep their original signatures.

This is registry signing, not a provenance attestation about who built a package.
Without the flag or without a key, publication behavior stays unchanged. With
only the flag enabled, Verdaccio continues proxying uplink keys and attestations.

## Configure a key

Generate a private key and restrict its permissions:

```sh
mkdir -p keys
openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:prime256v1 -out keys/registry-private.pem
chmod 600 keys/registry-private.pem
```

Add this to the registry configuration:

```yaml
flags:
  signatures: true
security:
  signing:
    key: ./keys/registry-private.pem
    # expires: '2030-01-01T00:00:00Z'
```

Paths are relative to the configuration file. Mount the key into containers at
the corresponding path. Verdaccio never generates a key or stores it in the
registry database. An unreadable key, unsupported curve, malformed expiry, or
expired active key prevents startup. If the key expires while running, new
signatures are refused until the operator rotates the key and restarts.

`GET /-/npm/v1/keys` returns the active public key, previous public keys, and
uplink keys, deduplicated by key ID in that order. Public keys use SPKI DER
encoded as base64; their IDs use the SHA-256 OpenSSH fingerprint. Private key
material is never returned. Own keys remain available when an uplink fails.

## Sign existing local versions before enabling the live registry

Once a registry advertises keys, `npm audit signatures` reports unsigned packages
as missing signatures. Plan a maintenance window: stop the registry, back up
storage, add the configuration above, and preview the migration using the same
configuration and an identity with publish permission:

```sh
verdaccio-admin storage sign --config ./config.yaml --user operator --dry-run
verdaccio-admin storage sign --config ./config.yaml --user operator --yes
```

The password is prompted interactively; `--token` and `--password` are also
available. Without credentials, the configured publish ACL applies to the
anonymous user. `--yes` suppresses confirmation; without it a non-interactive
write is refused. `--dry-run` reads and validates tarballs without writing.

The command visits the storage plugin's local-package list and signs only
versions recorded as local attachments, excluding uplink entries even if their
tarballs are cached. It streams the tarball to verify recorded integrity and
SHA-1 checksums, adds SHA-512 integrity when absent, and saves each package under
its storage lock. Publication dates, tags, and other metadata are preserved.
An already valid signature from the active key is left untouched.

Missing or corrupt tarballs and denied permissions are reported and produce a
nonzero exit code. Other valid versions can still be signed. Resolve every
failure and rerun before starting the registry. Pure uplink cache entries are
not re-signed; unsigned upstream packages still cannot pass signature auditing.

Install a local package in a fresh test project and run:

```sh
npm audit signatures --registry http://localhost:4873
```

## Rotate keys

Generate a new private key. Export the old public key before retiring its private
material, then keep it in `previous` with its original expiry, if one was set:

```sh
openssl pkey -in keys/registry-private.pem -pubout -out keys/previous-public.pem
```

```yaml
security:
  signing:
    key: ./keys/next-private.pem
    previous:
      - key: ./keys/previous-public.pem
        # expires: '2030-01-01T00:00:00Z'
```

Previous entries accept public or private PEM files; public files suffice.
Restart the registry to load the configuration. New publications use the new
key. Older signatures remain verifiable through the previous key. Re-running
`storage sign` replaces old signatures with one signature from the active key;
retain old public keys while clients may still hold metadata signed by them.
