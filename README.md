<p align="center"><a href="README-fa.md">📖 نسخه فارسی</a></p>

<p align="center">
  <img src="logo.svg" alt="seo-link-checker logo" width="200" height="200">
</p>

<h1 align="center">seo-link-checker</h1>

<p align="center">Find broken links. No server needed.</p>

<p align="center">
  <a href="https://d1yak0.github.io/seo-link-checker/"><strong>Explore the live demo »</strong></a>
</p>

<p align="center">
  <a href="https://github.com/D1YAK0/seo-link-checker/releases"><img src="https://img.shields.io/badge/version-1.0.0-blue" alt="version 1.0.0"></a>
  <a href="https://d1yak0.github.io/seo-link-checker/"><img src="https://img.shields.io/badge/demo-live-brightgreen" alt="live demo"></a>
  <img src="https://img.shields.io/badge/dependencies-zero-blueviolet" alt="zero dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="MIT license"></a>
</p>

<p align="center">
  <img src="banner.jpg" alt="seo-link-checker banner — glass chain link in gray" width="100%">
</p>

Broken links hurt your visitors and your Google ranking. seo-link-checker finds them without any server: one file, zero dependencies, everything runs in your browser. Paste a page's HTML, a page URL, or a sitemap, and get a full report with a downloadable CSV.

## Table of contents

- [Quick start](#quick-start)
- [Status](#status)
- [Features](#features)
- [What's included](#whats-included)
- [How it works](#how-it-works)
- [Honest limits](#honest-limits)
- [Bugs and feature requests](#bugs-and-feature-requests)
- [Contact](#contact)
- [Versioning](#versioning)
- [Copyright and license](#copyright-and-license)

## Quick start

No install, no build step, no server. Open `index.html` in any browser, or use the [live demo](https://d1yak0.github.io/seo-link-checker/).

1. Paste your page's HTML, a page URL, or a `sitemap.xml`.
2. Click check.
3. Read the report, filter the table, and download the CSV.

## Status

**v1.0.0 — stable.** Verified with 84 hard automated checks (`test/runner.html`), all passing, run twice in real time: 250-link pages, malformed HTML, weird URLs, Persian paths, anchors, redirect chains, HTTP 500s, timeouts, concurrency, and a 120-URL sitemap.

## Features

Everything the tool does, in plain language:

- **Paste-HTML mode** — extracts links and assets from pasted HTML: `a[href]`, `img[src]`, `link[href]`, `script[src]`, `source[src]`, `iframe[src]`.
- **Live check** — fetches a page on the same origin as the tool and verifies each same-origin link's real HTTP status, with redirects followed to the final URL.
- **Sitemap mode** — paste a `sitemap.xml` (including a sitemap index) and live-check every URL in it.
- **Broken assets** — images, CSS, and JavaScript files are checked like links, so a missing stylesheet or script shows up too.
- **Anchor checking** — `#anchor` targets are checked against the page's `id` and `name` attributes, including URL-encoded and Persian anchors.
- **Smart classification** — every link is classified: internal, external, anchor, mailto, tel, javascript, data, empty, or malformed. Duplicates are merged with counts.
- **Real status codes** — same-origin links are checked with `HEAD`, falling back to `GET` on 405, 501, 403, or 400. Network errors, redirects, and timeouts are reported honestly.
- **Fast and polite** — up to 6 links checked at once, 15-second timeout per link, with a progress bar and elapsed time.
- **Full report** — summary cards, a filterable results table, a copy-summary button, and a complete CSV download.
- **Light and dark** — a glassy theme toggle, and it works on mobile and desktop widths.

## What's included

Within the download you'll find the following files:

```
seo-link-checker/
├── index.html          # the whole tool (39 KB, 776 lines)
├── logo.svg            # logo
├── icon.svg            # icon
├── icon.png            # icon (1024x1024)
├── banner.jpg          # banner (1200x630)
├── banner.html         # banner render source
├── icon.html           # icon render source
├── test/               # 84 automated checks
│   ├── runner.html     # the test runner (open in a browser)
│   ├── cdp-run.js      # headless-Chrome runner
│   ├── server.js       # tiny local server for the live-check tests
│   ├── fixture.html    # test page
│   ├── page-a.html     # redirect-chain fixture
│   ├── page-b.html     # redirect target fixture
│   └── sitemap.xml     # sitemap fixture
├── README.md           # English docs
├── README-fa.md        # Persian docs (فارسی)
└── LICENSE             # MIT
```

## How it works

Three ways in, one report out:

1. **Paste HTML** — the tool reads the markup in your browser, extracts every link and asset, and checks anchors locally. Nothing is uploaded anywhere.
2. **Live check** — give it a page URL on the same origin as the tool (for example, your own site when the tool runs on it). It fetches the page, extracts the links, and checks each same-origin link with real HTTP requests.
3. **Sitemap** — paste a sitemap or sitemap index. The tool reads every `<loc>` and live-checks the same-origin URLs.

Every result lands in one filterable table with its status, and the CSV export has the full list for your records.

## Honest limits

What v1.0.0 can and cannot do:

- **External links cannot be verified without a server.** Browsers block cross-origin requests (CORS), so an external link's liveness cannot be checked from this tool. External links are listed separately as "Can't verify", with a button to open them in a new tab. The tool says so honestly instead of guessing.
- **Live checking works only for pages on the same origin as the tool.** That is the same browser rule: a page on another domain cannot be fetched from here. Paste its HTML instead, or run the tool on the same site.
- **Anchor checks need the page's HTML.** In live-check mode, anchors are checked against the fetched page's own `id` and `name` attributes.

The honest limit: this tool finds every broken link it can reach from your browser, with no server and no upload. It does not pretend to check what the browser will not let it touch.

## Bugs and feature requests

Have a bug or a feature request? Please first search for existing and closed issues. If your problem or idea is not addressed yet, [please open a new issue](https://github.com/D1YAK0/seo-link-checker/issues/new).

## Contact

Questions, ideas, or commercial use — email me: **diyako1968@gmail.com**

## Versioning

For transparency into the release cycle and in striving to maintain backward compatibility, seo-link-checker is maintained under [the Semantic Versioning guidelines](https://semver.org/). See [the Releases section](https://github.com/D1YAK0/seo-link-checker/releases) for changelogs.

## Copyright and license

Code and documentation copyright 2026 D1YAK0. Code released under the [MIT License](LICENSE).
