---
'verdaccio': patch
---

fix: declare Node.js 26 releases older than 26.15.1 as unsupported

The `engines` range is now `>=22 <26 || >=26.15.1`, so package managers warn about, or refuse, installing Verdaccio on Node.js 26.0.0 to 26.15.0.

Those Node.js releases carry a critical `JSON.parse` vulnerability (CVE-2026-143945) that a remote client can reach by sending JSON to the registry. Node.js 22 and 24 are not affected and stay supported, and the Docker image stays on Node.js 24.

If you run Verdaccio on Node.js 26, upgrade Node.js to 26.15.1 or newer and restart the process. Upgrading Verdaccio alone does not fix it, because the fault is in the runtime.
