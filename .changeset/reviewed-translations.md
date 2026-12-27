---
'@verdaccio/ui-components': patch
'@verdaccio/ui-theme': patch
---

Harden how the web UI handles community translations.

Translations come from Crowdin, where anyone can contribute. Only translations approved by a proofreader are now bundled with the UI, and each one is checked against its English source before a release: a string whose tags, variables or links differ from the source is left out. Strings that are not approved, or that are left out, are shown in English, so some languages can show more English text than before until their translations are reviewed. The settings dialog keeps showing the progress of each language.

The UI also renders translated text more strictly, and the `npm adduser` and `npm publish` commands of the help guide are no longer translatable. No configuration change is required.
