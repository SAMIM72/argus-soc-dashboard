# Security Policy

## Scope of this project

ARGUS is a **frontend-only** demonstration application. It does not connect to
a backend, does not process real telemetry, and does not perform real
vulnerability analysis. All indicators, scores, and findings are **simulated**
data defined in `src/data/mock.ts`. Actions such as "sync", "isolate", and
"export" are simulated and only surface a UI notification.

Because of this, the security-relevant surface is intentionally small, and this
document describes how the frontend itself is kept safe.

## Reporting a vulnerability

Please report suspected vulnerabilities privately rather than opening a public
issue. Include:

- A description of the issue and its potential impact.
- Steps to reproduce.
- Affected version or commit.

We will acknowledge reports and work on a fix. Please do not disclose publicly
until a fix is available.

✉ hello.0dvy@outlook.com

## Security practices followed

- **No secrets in source.** There are no API keys, tokens, or credentials in the
  repository. Any token references are environment-variable placeholders in
  documentation examples.
- **No unsafe HTML rendering.** The app does not use `dangerouslySetInnerHTML`,
  `eval`, or direct `innerHTML`/`document.write` assignment. React escapes
  rendered content by default.
- **Minimal storage.** The only value persisted to `localStorage` is a
  non-sensitive UI preference (sidebar collapsed state). No credentials or
  personal data are stored.
- **Dependency hygiene.** Dependencies are audited with `npm audit`. High and
  critical issues in production dependencies are addressed; remaining advisories
  that require major-version upgrades are documented in the README.
- **No tracking.** The app contains no analytics or telemetry collection.

## Known external request

Typography is loaded from Google Fonts (`fonts.googleapis.com`). This is a
standard font stylesheet request and not a script. To make the app fully
self-contained, self-host the Inter and JetBrains Mono font files and remove the
`<link>` tags in `index.html`.

## Reporting dependency issues

Dependabot or `npm audit` alerts are welcome as issues or pull requests. Please
confirm a proposed upgrade still passes `npm run typecheck` and `npm run build`
before submitting.