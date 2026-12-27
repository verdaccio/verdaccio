---
'@verdaccio/auth': patch
'@verdaccio/signature': patch
---

Update the format of the default (legacy) API tokens.

`npm login` and `npm token create` now create tokens in the new format, the same one that 6.x uses. Tokens created by earlier versions keep working, and a warning is logged once while they are still in use. Registries that configure `security.api.jwt` are not affected, and no configuration change is required.

Two-factor records are also saved in the new format when they change; existing ones are still read. Earlier versions do not read the new format: when several instances share the same storage, upgrade all of them.
