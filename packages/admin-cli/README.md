# @verdaccio/admin-cli

The Verdaccio admin CLI (`verdaccio-admin`) — operator-facing maintenance
commands, kept separate from the `verdaccio` binary that runs the server.

It currently ships the experimental `storage` command group for inspecting,
cleaning, repairing, moving, snapshotting and measuring the storage:

```bash
verdaccio-admin storage cache            # list cached uplink packages
verdaccio-admin storage cache --clean    # delete them (asks for confirmation)
verdaccio-admin storage view             # interactive storage browser
verdaccio-admin storage doctor [--fix]   # find (and repair) storage problems
verdaccio-admin storage migrate --to <dir>
verdaccio-admin storage backup <location>
verdaccio-admin storage stats
verdaccio-admin storage sign --dry-run   # preview signatures for local versions
verdaccio-admin storage sign --yes       # sign with security.signing.key
```

The group is experimental and may change or be removed.

`storage sign` requires `flags.signatures`, an EC P-256 key in
`security.signing.key`, and publish permission for each package. It validates
tarballs, skips uplink versions and already valid signatures, and reports
failures with a nonzero exit code. See [registry signatures](https://verdaccio.org/docs/signatures)
for configuration, migration, and rotation.

## License

Verdaccio is [MIT licensed](https://github.com/verdaccio/verdaccio/blob/master/LICENSE).
