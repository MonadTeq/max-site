# BRH Hugo theme

Dark, data-first theme for the **M.A.X.: Beyond Rust Horizon** support site.
It ports the visual language of the unit inventory page at
`game-assets/ui/units/index.html`: the dark `#14161a` palette, type badges,
sticky table headers, count summaries, a pixel-art lightbox and Mermaid
diagrams.

## Layout

```text
themes/brh/
├── theme.toml
├── assets/
│   ├── css/main.css        the complete stylesheet
│   └── js/lightbox.js      the lightbox behaviour
│   └── js/mermaid.js       the Mermaid CDN loader and renderer
├── layouts/
│   ├── _default/baseof.html
│   ├── _default/list.html
│   ├── _default/single.html
│   ├── partials/head.html
│   ├── partials/footer.html
│   ├── partials/lightbox.html
│   └── shortcodes/
│       ├── badge.html
│       ├── gallery.html
│       ├── id.html
│       ├── legend.html
│       ├── mermaid.html
│       ├── table.html
│       └── thumb.html
└── archetypes/default.md
```

`head.html` pipes `main.css`, `lightbox.js` and `mermaid.js` through Hugo's
asset pipeline (minify and fingerprint). No CSS or JavaScript is inlined in
the layouts; the only inline data URI is the transparent idle-state GIF in
`partials/lightbox.html`.

## Shortcodes

| Shortcode | Usage | Purpose |
|---|---|---|
| `badge` | `{{< badge "unit" "Unit" >}}` or `{{< badge kind="unit" text="Unit" >}}` | Type badge: `unit`, `building`, `effect`, `todo`, `screen` or `popup`. |
| `id` | `{{< id "UNT.0002" >}}` | Monospaced `.id` inventory identifier. |
| `thumb` | `{{< thumb "images/catalog/foo.png" "Alt text" >}}` | Lightbox-enabled thumbnail (class `img`). Local paths go through `relURL`. |
| `table` | `{{< table class="counts" >}}` … markdown table … `{{< /table >}}` | Wraps a Markdown table in `.table-wrap` and adds an optional class. Inline shortcodes in the inner Markdown are supported when the site sets `markup.goldmark.renderer.unsafe = true`. |
| `legend` | `{{< legend >}}` or `{{< legend kind="screens" >}}` | The badge legend row; `unit`, `building`, `effect` and `todo` description strings can be overridden, and the `screens` kind renders the Screen/POPUP row. |
| `mermaid` | `{{< mermaid >}}` … Mermaid source … `{{< /mermaid >}}` | Renders a Mermaid diagram and a collapsible copy of its source. |
| `gallery` | One `path\|alt\|caption` line per image inside `{{< gallery >}}` … `{{< /gallery >}}` | Responsive grid of lightbox-enabled images. The caption is optional. |

## Notes

- The lightbox binds every `img.img` on the page, including table thumbnails
  and gallery items. Images get keyboard focus, open on Enter or Space, close
  on Escape, the close button or a backdrop click, and return focus to the
  opener.
- `table` calls `RenderString` on its inner Markdown. Hugo expands inline
  shortcodes before that call, so the HTML they produce survives only when
  the site allows raw HTML. The support site sets
  `markup.goldmark.renderer.unsafe = true` for trusted, repository-authored
  content. Tables without inner shortcodes render the same with the default
  setting.
- Mermaid is loaded from `https://cdn.jsdelivr.net/npm/mermaid@10/` only when
  the page contains a diagram. If the CDN is unreachable, the source stays
  visible in the diagram block and in the details block.
- The theme requires Hugo 0.120 or later.
