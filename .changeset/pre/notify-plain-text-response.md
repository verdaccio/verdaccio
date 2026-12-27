---
'@verdaccio/hooks': patch
---

Notifications are no longer logged as failed when the service receives them but does not reply with JSON, as Slack does with a plain `ok`. The result now depends only on the HTTP status of the reply, the same way as in 6.x. No configuration change is required.
