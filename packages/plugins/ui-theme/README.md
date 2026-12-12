![verdaccio gif](https://user-images.githubusercontent.com/558752/52916111-fa4ba980-32db-11e9-8a64-f4e06eb920b3.png)

# @verdaccio/ui-theme - Verdaccio User Interface (Theme)

[![Verdaccio Home](https://img.shields.io/badge/Homepage-Verdaccio-405236?style=flat)](https://verdaccio.org)
[![MIT License](https://img.shields.io/github/license/verdaccio/verdaccio?label=License&color=405236)](https://github.com/verdaccio/verdaccio/blob/master/LICENSE)
[![Verdaccio Latest](https://img.shields.io/npm/v/verdaccio?label=Latest%20Version&color=405236)](https://github.com/verdaccio/verdaccio)
[![This Package Latest](https://img.shields.io/npm/v/@verdaccio/ui-theme?label=@verdaccio/ui-theme&color=405236)](https://npmjs.com/package/@verdaccio/ui-theme)

[![Documentation](https://img.shields.io/badge/Help-Verdaccio?style=flat&logo=Verdaccio&label=Verdaccio&color=cd4000)](https://verdaccio.org/docs)
[![Discord](https://img.shields.io/badge/Chat-Discord?style=flat&logo=Discord&label=Discord&color=cd4000)](https://discord.com/channels/388674437219745793)
[![Bluesky](https://img.shields.io/badge/Follow-Bluesky?style=flat&logo=Bluesky&label=Bluesky&color=cd4000)](https://bsky.app/profile/verdaccio.org)
[![Backers](https://img.shields.io/opencollective/backers/verdaccio?style=flat&logo=opencollective&label=Join%20Backers&color=cd4000)](https://opencollective.com/verdaccio/contribute)
[![Sponsors](https://img.shields.io/opencollective/sponsors/verdaccio?style=flat&logo=opencollective&label=Sponsor%20Us&color=cd4000)](https://opencollective.com/verdaccio/contribute)

[![Verdaccio Downloads](https://img.shields.io/npm/dm/verdaccio?style=flat&logo=npm&label=Npm%20Downloads&color=lightgrey)](https://www.npmjs.com/package/verdaccio)
[![Docker Pulls](https://img.shields.io/docker/pulls/verdaccio/verdaccio?style=flat&logo=docker&label=Docker%20Pulls&color=lightgrey)](https://hub.docker.com/r/verdaccio/verdaccio)
[![GitHub Stars](https://img.shields.io/github/stars/verdaccio?style=flat&logo=github&label=GitHub%20Stars%20%E2%AD%90&color=lightgrey)](https://github.com/verdaccio/verdaccio/stargazers)

[Verdaccio](https://verdaccio.org/) UI is a [theme plugin](https://verdaccio.org/docs/plugin-theme) build in React, Typescript and Emotion. It uses Vitest and Testing Library for Unit testing.

### Experimental server rendering

Set `web.experimental_ssr` in `config.yaml` and restart Verdaccio to serve a first view of public packages before JavaScript loads.

```yaml
web:
  experimental_ssr: true
```

The default is `false`. When this option is enabled, Verdaccio logs a warning at startup that server rendering is experimental. The bundled theme loads its Node renderer on demand. No extra service or production dependency is required.

- The home page includes up to 20 packages visible to an anonymous visitor. Verdaccio reads the local index to sort the list. The browser requests the full list if there are more packages.
- Package pages support scopes, versions and dist-tags. The first view shows the name, version, description and README as text. React hydrates that view and loads the interactive route, including Markdown formatting, local preferences and the browser session.
- The browser reuses complete anonymous responses. A signed-in session fetches its own data. Private package pages, requests with an Authorization header or query parameters, and login and staging routes use client rendering.
- Server-rendered responses bypass `web.html_cache` and send `Cache-Control: private, no-store`. Rendering falls back to the SPA on errors or after three seconds of waiting. The default theme also falls back when the initial JSON exceeds 512 KiB.

To check the result, fetch a public package page with `curl` and look for the package heading inside `#root` and the `verdaccio-state` JSON element. Set `web.experimental_ssr` to `false` to return to client rendering.

#### Custom themes

Existing themes can keep returning `staticPath`, `manifest` and `manifestFiles`. Verdaccio calls the optional `render` function only when server rendering is enabled. Build a separate Node entry with Vite or webpack, keep it outside `staticPath`, and load it on demand.

```js
// Add this method to the theme plugin object.
async function render({ options, data, signal }) {
  const renderer = await import('./server/entry-server.mjs');
  signal.throwIfAborted();
  return renderer.render({ options, data, signal });
}
```

`ThemeRenderer` in `@verdaccio/types` describes the hook. `options` contains the public UI options, and `data.kind` selects `home` (packages and a `partial` flag) or `detail` (name, optional requested version, sidebar and README). Use `signal` to stop pending work on disconnect or timeout.

Return `{ html, styles?, state? }` or a promise of that object. Verdaccio places the trusted `html` markup inside `#root` and any `styles` markup in the head. Escape package content with your renderer. Return JSON-serializable public data in `state` for Verdaccio to embed in an inert `script` element with ID `verdaccio-state`. Hydrate the same initial view in the browser when the state is present and mount normally otherwise. Returning `{ html: '' }` selects client rendering for that request.

### Translations

Translations are handled locally. I18n files can be found in the folder `i18n/translations/*` of this repository. We would love to provide translations from other languages, embracing all our users, but unfortunately we cannot do this without your help. Would you like to help us? Please feel **super welcome** to add a locale by opening a pull request.

Your PR should contain:

1 - A json file in the folder `i18n/translations/*` with the translations. The file must be named according to the new added language

2 - The files `i18n/config.ts` and `LanguageSwitch.tsx` updated with the new language. Please see the current structure

3 - The other translations containing the new language in the language of the file. Example:

New language: `cs_CZ `

The file `pt-BR ` should contain:

```
"lng": {
    ...,
    "czech": "Tcheco"
}
```

4 - A SVG flag of the new translated language in the the folder `src/components/Icon/img/*`. You maybe want to compress the svg file using https://jakearchibald.github.io/svgomg/

## Donations

Verdaccio is run by **volunteers**; nobody is working full-time on it. If you find this project to be useful and would like to support its development, consider making a donation - **your logo might end up in this readme.** 😉

**[Donate](https://opencollective.com/verdaccio)** 💵👍🏻 starting from _\$1/month_ or just one single contribution.

## Report a vulnerability

If you want to report a security vulnerability, please follow the steps which we have defined for you in our [security policy](https://github.com/verdaccio/verdaccio/security/policy).

## Open Collective Sponsors

Support this project by becoming a sponsor. Your logo will show up here with a link to your website. [[Become a sponsor](https://opencollective.com/verdaccio/contribute)]

[![sponsor](https://opencollective.com/verdaccio/sponsor/0/avatar.png)](https://opencollective.com/verdaccio/sponsor/0/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/1/avatar.png)](https://opencollective.com/verdaccio/sponsor/1/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/2/avatar.png)](https://opencollective.com/verdaccio/sponsor/2/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/3/avatar.png)](https://opencollective.com/verdaccio/sponsor/3/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/4/avatar.png)](https://opencollective.com/verdaccio/sponsor/4/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/5/avatar.png)](https://opencollective.com/verdaccio/sponsor/5/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/6/avatar.png)](https://opencollective.com/verdaccio/sponsor/6/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/7/avatar.png)](https://opencollective.com/verdaccio/sponsor/7/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/8/avatar.png)](https://opencollective.com/verdaccio/sponsor/8/website)
[![sponsor](https://opencollective.com/verdaccio/sponsor/9/avatar.png)](https://opencollective.com/verdaccio/sponsor/9/website)

## Open Collective Backers

Thank you to all our backers! 🙏 [[Become a backer](https://opencollective.com/verdaccio/contribute)]

[![backers](https://opencollective.com/verdaccio/backers.svg?width=890)](https://opencollective.com/verdaccio/contributes)

## Special Thanks

Thanks to the following companies to help us to achieve our goals providing free open source licenses.

[![jetbrains](https://github.com/verdaccio/verdaccio/blob/master/assets/thanks/jetbrains/logo.jpg?raw=true)](https://www.jetbrains.com/)
[![crowdin](https://github.com/verdaccio/verdaccio/blob/master/assets/thanks/crowdin/logo.png?raw=true)](https://crowdin.com/)

## Contributors

This project exists thanks to all the people who contribute. [[Contribute](https://github.com/verdaccio/verdaccio/blob/master/CONTRIBUTING.md)].

[![contributors](https://opencollective.com/verdaccio/contributors.svg?width=890&button=true)](https://github.com/verdaccio/verdaccio/graphs/contributors)

## FAQ / Contact / Troubleshoot

If you have any issue you can try the following options. Do not hesitate to ask or check our issues database. Perhaps someone has asked already what you are looking for.

- [Blog](https://verdaccio.org/blog/)
- [Donations](https://opencollective.com/verdaccio)
- [Reporting an issue](https://github.com/verdaccio/verdaccio/blob/master/CONTRIBUTING.md#reporting-a-bug)
- [Running discussions](https://github.com/orgs/verdaccio/discussions)
- [Chat](https://discord.com/channels/388674437219745793)
- [Logos](https://verdaccio.org/docs/logo)
- [Docker Examples](https://github.com/verdaccio/verdaccio/tree/master/docker-examples)
- [FAQ](https://github.com/verdaccio/verdaccio/issues?utf8=%E2%9C%93&q=is%3Aissue%20label%3Aquestion%20)

## License

Verdaccio is [MIT licensed](https://github.com/verdaccio/verdaccio/blob/master/LICENSE)

The Verdaccio documentation and logos (excluding /thanks, e.g., .md, .png, .sketch files within the /assets folder) are
[Creative Commons licensed](https://creativecommons.org/licenses/by/4.0/).
