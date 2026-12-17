---
'verdaccio': patch
---

Update the Docker image to Node.js 26.15.1, which fixes a `JSON.parse` vulnerability in Node.js 26.0.0 to 26.15.0 (CVE-2026-143945).

The image is now pinned to `node:26.15.1-alpine` instead of the floating `node:26-alpine` tag. If you run Verdaccio on your own Node.js 26 installation, upgrade Node.js to 26.15.1 or newer; Node.js 24 is not affected.
