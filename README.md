# M.A.X.: Beyond Rust Horizon — support site

Static support site for **M.A.X.: Beyond Rust Horizon**, built with
[Hugo](https://gohugo.io/) and the in-repository `brh` theme. The theme ports
the visual language of the unit inventory page at
`game-assets/ui/units/index.html`: the dark `#14161a` palette, system-ui type,
type badges, sticky table headers, count summaries, a pixel-art lightbox and
Mermaid diagrams.

## Requirements

- Hugo 0.172.3 (standard edition, the extended edition is not required); the
  Pages workflow pins this version.
- This repository checkout; the theme lives in `themes/brh/` and needs no
  external downloads. No Node.js or npm is involved.

## Build and preview

The site root is the root of the `max-site` repository. When the site is
checked out inside the superproject it lives in `game-website/`; run the
commands from the superproject root with `--source game-website`.

From a standalone `max-site` checkout (or from this directory inside the
superproject):

```sh
hugo server
```

From the superproject root:

```sh
hugo server --source game-website
```

Hugo prints the local URL (by default `http://localhost:1313/`). Drafts are
included with `-D`.

Production build (warnings treated as errors, matching the Pages workflow):

```sh
hugo --minify --panicOnWarning
```

Inside the superproject, add `--source game-website`. The generated site is
written to `public/` (`game-website/public/` inside the superproject), which is
ignored by Git.

## Layout

```text
game-website/
├── .github/
│   └── workflows/pages.yml       GitHub Pages build and deploy
├── hugo.toml                     site configuration
├── README.md                     this file
├── content/
│   ├── _index.md                 home page
│   ├── units.md                  full units, buildings & effects inventory
│   ├── screens.md                full UI screens inventory
│   ├── catalog.md                catalog example in the inventory style
│   └── dev/                      Development section
│       ├── _index.md             section hub
│       └── *.md                  build, architecture, engine, AI, determinism, ...
├── static/
│   ├── images/catalog/           example portraits, HUD previews, sprites and effect GIFs
│   ├── images/units/             full unit portraits, HUD previews, sprites and effect GIFs
│   └── images/screens/           full screen frames
├── archetypes/default.md         new-page template
└── themes/brh/                   the BRH theme (see its README)
```

## Configuration

- `baseURL` is `https://monadteq.github.io/max-site/` — the GitHub Pages
  project site for `MonadTeq/max-site`. The theme resolves stylesheet, script
  and image URLs through `RelPermalink`/`relURL`, so the `/max-site/` subpath
  is preserved. A custom domain would require a `static/CNAME` file and a
  matching `baseURL`.
- `theme = "brh"` selects the in-repository theme.
- `[menus]` defines the header links in weight order: `Wiki`, `Releases`,
  `Home`, `Units`, `Screens`, `Development`. The external `Wiki` and `Releases`
  entries use `url` to point at the project wiki and releases on GitHub; the
  internal entries use `pageRef`, which resolves each entry to a page.
- `[markup.goldmark.renderer] unsafe = true` lets the table shortcode
  re-render its inner Markdown (which may contain inline shortcode output),
  and allows raw HTML ported from the legacy inventory page. Only trusted,
  repository-authored content feeds this site.

## Publishing

The site is published to GitHub Pages at
<https://monadteq.github.io/max-site/> by the `Pages` workflow in
`.github/workflows/pages.yml`. The workflow lives in the `max-site` repository
itself; the superproject mounts that repository as the `game-website` submodule,
so the superproject's `.github/workflows/` neither builds nor publishes this
site. The site is built from content, static images and the in-repository `brh`
theme only — no game data is needed.

Pushes to `main` that touch the site (and manual `workflow_dispatch` runs)
execute the workflow:

1. `actions/checkout` checks out the `max-site` repository.
2. `peaceiris/actions-hugo` installs the pinned Hugo 0.172.3, standard edition.
3. `hugo --minify --panicOnWarning` builds `public/`.
4. `actions/upload-pages-artifact` packages `public/`, and
   `actions/deploy-pages` publishes the artifact to GitHub Pages through the
   `github-pages` environment.

One-time GitHub Pages setup for `MonadTeq/max-site`:

- **Source: GitHub Actions** — Settings → Pages → Build and deployment →
  Source: `GitHub Actions`. The workflow uses OIDC deployment
  (`pages: write`, `id-token: write`) and does not create a `gh-pages` branch.
- **Source: Deploy from a branch (`gh-pages`)** — if branch-based publishing is
  preferred, set Source to `Deploy from a branch` and the branch to `gh-pages`.
  That setup requires the workflow to publish `public/` to the `gh-pages`
  branch (for example with `peaceiris/actions-gh-pages`) instead of using
  `actions/deploy-pages`; it is not the current configuration.
- If a deployment environment protection rule is enabled, approve the
  `github-pages` deployment.

The deployed site's canonical URL is the `baseURL` in `hugo.toml`
(`https://monadteq.github.io/max-site/`), a project site on the
`monadteq.github.io` domain. `.github/workflows/pages.yml` builds only from the
max-site repository contents; no game assets or superproject data are copied in.

## Content

The two inventory pages are generated from the standalone inventory pages in
`game-assets/ui/units/index.html` and `game-assets/ui/screens/index.html`:

- `units.md` carries all 93 entries — 38 units, 35 buildings and 20 effects —
  with the legend, counts, classification map, three data tables (Portrait,
  Preview for the 70 units and buildings with an `F_*` FLC — animated GIFs for
  multi-frame FLCs and static PNGs for single-frame FLCs — and Sprite), the
  Mermaid classification diagram and a frame gallery.
- `screens.md` carries all 41 active screens and dialogs, the 18 sub-view
  frames, the screen map, the transition diagram and the reference-only frames.

The catalog page demonstrates every themed element in one place with a
representative subset of the 93-entry inventory. The canonical data lives in
`game-assets/ui/units/README.md`, `game-assets/ui/screens/README.md`, the
`UnitType` and `Screen` enums and the asset manifests.

The Development section in `content/dev/` ports the developer pages of the
project wiki (`wiki/Dev-*.md`) and routes to the canon under `docs/`:

- `_index.md` — the hub: reading paths by task and by role, the canon index
  and the FAQ.
- `build.md`, `architecture.md`, `engine.md`, `ai.md`, `determinism.md`,
  `domain-model.md`, `contributing.md`, `qa-and-ci.md`, `network.md`,
  `documentation.md`, `analysis-and-re.md`, `remaster.md`, `performance.md`
  and `release.md`.

Each page carries the canonical `**Canon:**` block with absolute `blob/master`
links, links its `Dev-*` wiki source, and opens wiki-only references (the
player hub, the oracle hub, the glossary and the quick start) on GitHub. The
Development entry is declared in `hugo.toml` with `pageRef = "/dev"`; the
section hub lists the child pages through the theme's section list.

To add a page, run `hugo new content/<name>.md` from this directory (or copy
`archetypes/default.md`) and write Markdown with the theme shortcodes. Images
referenced by `thumb` and `gallery` are served from `static/`; use paths
relative to the site root, such as `images/units/UNT.0002.png`.

## Theme and shortcodes

The theme reference is in [`themes/brh/README.md`](themes/brh/README.md).
Quick summary:

| Shortcode | Purpose |
|---|---|
| `badge` | Type badge (`unit`, `building`, `effect`, `todo`, `screen`, `popup`). |
| `id` | Monospaced inventory identifier. |
| `thumb` | Lightbox-enabled thumbnail for a table cell. |
| `table` | Wraps a Markdown table and applies an optional class. |
| `legend` | Badge legend row with overridable descriptions; `kind="screens"` renders the Screen/POPUP row. |
| `mermaid` | Mermaid diagram with a collapsible source. |
| `gallery` | Responsive grid of lightbox-enabled images. |

The lightbox and Mermaid runtime live in the theme's `assets/js/`; the
stylesheet lives in `assets/css/main.css`. Mermaid is loaded from the
jsDelivr CDN only on pages that contain a diagram. Without network access the
diagram source remains readable in its block and details element.

The site was verified with Hugo v0.172.3 (Windows, amd64).
