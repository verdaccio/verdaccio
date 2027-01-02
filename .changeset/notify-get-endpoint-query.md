---
'@verdaccio/hooks': patch
---

Notifications sent with `method: GET` keep the query string of the configured `endpoint`.

The query was replaced by the notification content, so an endpoint such as `https://example.org/hook?auth_token=mySecretToken` was called without its token and the service could reject the notification. The content is now added to the query of the endpoint. When both have a parameter with the same name, the value from the content is used, as before.

This affects Verdaccio 6 and 7 and requires no configuration changes. `POST` and `PUT` notifications were not affected.
