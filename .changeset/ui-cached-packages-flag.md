---
'@verdaccio/types': minor
'@verdaccio/config': minor
'@verdaccio/middleware': minor
'@verdaccio/store': minor
'@verdaccio/web': minor
'@verdaccio/ui-components': minor
'@verdaccio/ui-theme': minor
---

Set `flags.cachedPackages: true` to show packages cached from uplinks alongside private packages on the registry home page. This experimental option is off by default. It requires a storage plugin that implements `search`.

Each row shows a **Private** or **Cached** badge. Scrolling loads 50 cached packages at a time. Search and scope filters apply to the pages already loaded. When a filter is active or a page returns no visible packages, select **Load more packages** to extend the list. If a request fails, you can retry it without losing the rows already displayed.

Signing in again resets the cached pages, even if the username stays the same.

The new `GET /-/verdaccio/data/packages/cached` endpoint accepts a `limit` of up to 100 and returns `packages` and `next`. Pass the returned cursor as `after` until `next` is `null`. Each request checks access to at most 200 names, so even an empty page can have a next cursor. Manifest filters apply to cached packages. The existing private package endpoint adds an `origin` field only while the option is enabled.

The first request builds a sorted index of package names. Verdaccio reads cached manifests on demand as you browse and keeps up to 50,000 summaries in memory per process. Writes update the local index and summaries. For shared storage, the index refreshes on demand after five minutes and summaries after one hour.
