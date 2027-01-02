---
'@verdaccio/web': patch
---

Stop web searches as soon as the browser that requested them disconnects.

Closing the tab or leaving the page already cancelled the requests to the uplinks, but the registry kept waiting for the local storage and for the package access checks, and could start those checks for a client that was no longer there. The search now ends at the moment of the disconnection, and it does not start at all when the client left before it began. Results, access rules, and error responses for connected clients are unchanged.

A storage or authentication plugin that is already running an operation still finishes it, but its result is discarded. This affects Verdaccio 7 and requires no configuration changes.
