---
'@verdaccio/ui-components': patch
---

Restore reliable request mocking in the component development environment when using MSW 3.
Storybook now loads a matching service worker, initializes its mocks through the compatible addon,
and reports missing registry handlers instead of sending those requests to a real registry.
