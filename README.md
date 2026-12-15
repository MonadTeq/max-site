# M.A.X.: Beyond Rust Horizon — support site

Static support site for **M.A.X.: Beyond Rust Horizon**, built with
[Hugo](https://gohugo.io/) and the in-repository `brh` theme. The theme ports
the visual language of the unit inventory page at
`game-assets/ui/units/index.html`: the dark `#14161a` palette, system-ui type,
type badges, sticky table headers, count summaries, a pixel-art lightbox and
Mermaid diagrams.

## Requirements

- Hugo 0.120 or later (standard edition, the extended edition is not required).
- This repository checkout; the theme lives in `themes/brh/` and needs no
  external downloads. No Node.js or npm is involved.

## Build and preview

From the repository root:

```sh
hugo server --source game-website
```

From this directory:

```sh
hugo server
```

Hugo prints the local URL (by default `http://localhost:1313/`). Drafts are
included with `-D`.

Production build:

```sh
hugo --source game-website --minify
```

The generated site is written to `game-website/public/`, which is ignored by
Git. Run a build with warnings treated as errors before publishing:

```sh
hugo --source game-website --panicOnWarning
```

## Layout

```text
game-website/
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
│   ├── images/catalog/           example portraits, sprites and effect GIFs
│   ├── images/units/             full unit portraits, sprites and effect GIFs
│   └── images/screens/           full screen frames
├── archetypes/default.md         new-page template
└── themes/brh/                   the BRH theme (see its README)
```

## Configuration

- `baseURL` is a placeholder (`https://example.org/`); set it to the deployed
  support-site URL before publishing.
- `theme = "brh"` selects the in-repository theme.
- `[menus]` defines the header links; `pageRef` resolves each entry to a page.
- `[markup.goldmark.renderer] unsafe = true` lets the table shortcode
  re-render its inner Markdown (which may contain inline shortcode output),
  and allows raw HTML ported from the legacy inventory page. Only trusted,
  repository-authored content feeds this site.

## Content

The two inventory pages are generated from the standalone inventory pages in
`game-assets/ui/units/index.html` and `game-assets/ui/screens/index.html`:

- `units.md` carries all 93 entries — 38 units, 35 buildings and 20 effects —
  with the legend, counts, classification map, three data tables, the Mermaid
  classification diagram and a frame gallery.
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
