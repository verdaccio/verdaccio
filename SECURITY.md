# Security Policy

## Supported versions

| Line          | Status                       | Security fixes                                                               |
| ------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| 7.x           | current stable (`latest`)    | yes, expedited releases                                                      |
| 6.x           | maintenance                  | security fixes only, for 8 months after the 7.0.0 release (until 2027-06-25) |
| 9.x           | next (`next-9`, pre-release) | yes: 7.x runs the 9.x modules, so a fix for one is a fix for both            |
| 5.x and older | deprecated                   | no                                                                           |

The full table, including Node.js, npm tags and Docker images per line, is in the [version history](https://github.com/verdaccio/verdaccio/blob/master/VERSIONS.md).

If you are running Verdaccio in production, please use the latest supported stable version listed in [VERSIONS.md](https://github.com/verdaccio/verdaccio/blob/master/VERSIONS.md).

## Responsible disclosure security policy

A responsible disclosure policy helps protect users of the project from publicly disclosed security vulnerabilities without a fix by employing a process where vulnerabilities are first triaged in a private manner, and only publicly disclosed after a reasonable time period that allows patching the vulnerability and provides an upgrade path for users.

We will do our best efforts to respond to a private report in a reasonable time and to resolve the issue. Public disclosure happens when the advisory is published, together with the fixed release.

We kindly ask you to refrain from malicious acts that put our users, the project, or any of the project’s team members at risk.

## Reporting a security issue

> Please do not open a public issue, pull request or discussion to report a security vulnerability.

At Verdaccio, we consider the security of our systems a top priority. But no matter how much effort we put into system security, there can still be vulnerabilities present.

All security vulnerabilities must be reported privately through **GitHub Security Advisories**:

- Open a report at [Report a vulnerability](https://github.com/verdaccio/verdaccio/security/advisories/new). GitHub keeps the report private between you and the maintainers until an advisory is published.
- Include reproduction steps, the affected versions and any logs or stack traces inline as text. If the report targets a different repository of the [verdaccio organization](https://github.com/verdaccio), use that repository's **Security** tab instead.
- Reports sent by email to verdaccio@pm.me are read, but they are not handled over email: the maintainers will redirect you to open the report on GitHub, and the triage and the fix happen in the advisory. Do not include the vulnerability details in the email.

### What makes a report valid

- **Keep it brief.** A short description of the issue, the affected versions and the steps to reproduce it is enough. Long reports take longer to triage, not less.
- **Text only, no attachments.** Only the text of the report is evaluated. Do not attach archives, videos, screenshots, PDFs or scripts; paste the relevant commands, configuration and output inline instead.
- **Duplicate reports are closed.** Check the [published advisories](https://github.com/verdaccio/verdaccio/security/advisories) before reporting. A report of an issue that has already been reported or published is closed as a duplicate.
- **Already patched versions are out of scope.** A report against an old version is not valid when the issue is already fixed in a later release of a supported line. Reproduce it on the latest release of a line listed in [Supported versions](#supported-versions) before reporting.
- **Overstated reports are adjusted.** A report that claims more impact or a higher severity than the issue has is still evaluated, but the maintainers judge it by what can actually be reproduced, and the severity of the advisory is set to the real impact, not to the one claimed.
- **Feature flags are experiments.** Anything behind a flag in the `flags` configuration can be reported as a security issue, but it may be handled as a regular bug, with no advisory, because the feature is experimental and not enabled by default.

### CVE identifiers

CVEs for Verdaccio are requested through the GitHub Security Advisory (GHSA) once the advisory is ready to be published; GitHub is a CVE Numbering Authority and assigns the identifier. Whether a CVE is assigned, and which one, is decided by GitHub, not by the maintainers, so please do not ask us for a CVE for a report that has not gone through an advisory.

Your efforts to responsibly disclose your findings are sincerely appreciated. **There isn't a security bounty program available**, but any security contributions will be duly acknowledged in the published advisory.
