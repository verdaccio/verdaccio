# Cached package pagination

With `flags.cachedPackages` enabled, `GET /-/verdaccio/data/packages/cached`
returns `packages` and `next`. Omit `after` on the first request. For each
subsequent request, pass the previous `next` value unchanged as the URL-encoded
`after` parameter. Stop when `next` is `null`.

A page returns up to 50 packages by default, or at most 100 with `limit`.
Each request examines at most 200 names. A page can therefore be empty and
still have a continuation.

## How the cursor advances

[The route](./index.ts) records the **last name examined**. It uses
`indexAfter` to resume at the first name strictly greater than that boundary
in the current sorted index. Deleting the boundary or inserting a name before
it leaves the next position well defined. To see newly added names before
the boundary, start again from the first page.

For example, suppose the first 200 names require access the caller lacks
and the 201st name is `visible`. The first response contains an empty
`packages` array and an opaque `next` value. If an earlier package is
removed before the second request, the client can still reach `visible`
by passing that cursor. An offset of 200 would now skip it.

## What cachedCursor encodes

[The cursor helper](./cursor.ts) supports two forms. Clients can treat both
as opaque strings.

- When the last name appears in the response, the route returns it directly.
  For example, `next` equal to `@team/tool` becomes `after=%40team%2Ftool`.
- When the last name was skipped, `hide` encrypts it. A leading `:` distinguishes
  the token from a package name. The rest is base64url-encoded and contains a
  random 12-byte IV, a 16-byte authentication tag and the AES-256-GCM ciphertext.

The helper derives a cursor-specific key from the registry secret using
HMAC-SHA-256 and the label `verdaccio/cached-packages/cursor/v1`. Instances
sharing that secret can resume a scan without storing per-client state.
If `decode` cannot authenticate a token, including after secret rotation,
the API returns HTTP 400. Discard that cursor and restart without `after`.

A cursor grants no access. Each request checks permissions again before
reading summaries, even if the client supplies a package name directly.
