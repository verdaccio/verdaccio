---
'@verdaccio/auth': patch
'@verdaccio/web': patch
---

Apply the settings of the tokens created with `npm token create` to the web endpoints too, the same way the registry API does. Web sessions and `npm login` tokens are not affected, and no configuration change is required.
