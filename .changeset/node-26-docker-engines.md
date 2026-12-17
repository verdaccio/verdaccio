---
'verdaccio': patch
---

fix: move the Docker image to Node.js 26.15.1 and declare older Node.js 26 releases as unsupported

The Docker image is now built on `node:26.15.1-alpine` instead of Node.js 24, and the `engines` range is now `>=24 <26 || >=26.15.1`, so package managers warn about, or refuse, installing Verdaccio on Node.js 26.0.0 to 26.15.0.

Those Node.js releases carry a critical `JSON.parse` vulnerability (CVE-2026-143945) that a remote client can reach by sending JSON to the registry. Node.js 26.15.1 contains the fix, and Node.js 24 is not affected and stays supported.

If you run the Docker image, pull the new one; plugins with native addons must support Node.js 26. If you run Verdaccio on your own Node.js 26, upgrade Node.js to 26.15.1 or newer and restart the process. Upgrading Verdaccio alone does not fix it, because the fault is in the runtime.
