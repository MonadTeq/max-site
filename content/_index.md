---
title: "Support site"
description: "Home of the M.A.X.: Beyond Rust Horizon support site."
---

**M.A.X.: Beyond Rust Horizon** is a Rust port and HD remaster of the 1996 strategy game *M.A.X.: Mechanized Assault & Exploration*. This Hugo site collects player and contributor reference material for the project.

The site runs on the custom `brh` theme, which ports the visual language of the unit inventory at `game-assets/ui/units/index.html`: a dark palette, compact data tables with sticky headers, type badges, count summaries, a pixel-art lightbox and Mermaid diagrams.

Type badges: {{< badge "unit" "Unit" >}} mobile, {{< badge "building" "Building" >}} structure, {{< badge "effect" "Effect" >}} visual effect, {{< badge "todo" "TODO-i" >}} missing frame or sprite, {{< badge "screen" "Screen" >}} full-frame surface, {{< badge "popup" "POPUP" >}} modal window.

The site hosts two complete inventories:

- [Units, buildings & effects](units/) — all 93 `UnitType` entries: 38 units, 35 buildings and 20 effects, with portraits, sprite frames and animated effect GIFs.
- [UI screens](screens/) — the 41 screens and dialogs, the 18 sub-view frames and the screen transition diagram.

The [catalog example](catalog/) shows every themed element in one place.

The [Development](dev/) section collects the developer reference — build, architecture, engine, AI, determinism, domain model, contributing, QA and CI, the network protocol, the documentation system, the remaster, performance, release engineering and analysis — with reading paths by role and by task.
