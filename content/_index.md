---
title: "Overview"
description: "Home of the M.A.X.: Beyond Rust Horizon support site."
---

**M.A.X.: Beyond Rust Horizon** is a Rust port and HD remaster of the 1996 strategy game *M.A.X.: Mechanized Assault & Exploration*. This Hugo site collects player and contributor reference material for the project.

## The original game

*M.A.X.: Mechanized Assault & Exploration* is a turn-based strategy game developed and published by Interplay Productions in 1996 for DOS. The original game — the `MAXRUN.EXE` executable and its resources — is the project's primary reference, the Interplay Oracle, and is never modified; see [Analysis and reverse engineering]({{< relref "/dev/analysis-and-re" >}}) for the reverse-engineering bench.

## The Klei port

The Klei port, [M.A.X. Port](https://github.com/klei1984/max), is an open-source (MIT) C++ port of M.A.X. by klei1984, started in 2019. It replaces the DOS executable with an SDL-based runtime that runs natively on modern operating systems, with the goal of fixing the original's game-breaking defects; the original game data is still required. BRH keeps it as the Klei Oracle — a read-only secondary reference for structures, names and logic, consulted after the original game; its deviations from the original are not ported.

## Why a Rust port

BRH rebuilds the client in Rust around three goals:

- **A deterministic 1:1 simulation.** The whole simulation is ported bit-for-bit from the C++ reference and verified against the original game, with the same RNG (Xoshiro128\*\*), CRC16 barriers and a replay matched byte-for-byte ([Determinism, snapshot and CRC]({{< relref "/dev/determinism" >}})).
- **Core mechanics preserved.** The original's core mechanics are preserved, while the client is rebuilt as a clean, modular workspace (`max_core`, `max_net`, `max_assets`, `max_render`, `max_app`) with strict boundaries. The interface is not a pixel-for-pixel copy of the original: it is rebuilt for the modern stack and adds a few quality-of-life improvements.
- **A modern stack.** Rust and SDL3, a host-client star network, a binary protocol, and automated QA with golden frames, scripted scenarios and CI.

The site runs on the custom `brh` theme, which ports the visual language of the unit inventory at `game-assets/ui/units/index.html`: a dark palette, compact data tables with sticky headers, type badges, count summaries, a pixel-art lightbox and Mermaid diagrams.

Type badges: {{< badge "unit" "Unit" >}} mobile, {{< badge "building" "Building" >}} structure, {{< badge "effect" "Effect" >}} visual effect, {{< badge "todo" "TODO-i" >}} missing frame or sprite, {{< badge "screen" "Screen" >}} full-frame surface, {{< badge "popup" "POPUP" >}} modal window.

The site hosts two complete inventories:

- [Units, buildings & effects](units/) — all 93 `UnitType` entries: 38 units, 35 buildings and 20 effects, with portraits, sprite frames and animated effect GIFs.
- [UI screens](screens/) — the 41 screens and dialogs, the 18 sub-view frames and the screen transition diagram.

The [catalog example](catalog/) shows every themed element in one place.

The [Development](dev/) section collects the developer reference — build, architecture, engine, AI, determinism, domain model, contributing, QA and CI, the network protocol, the documentation system, the remaster, performance, release engineering and analysis — with reading paths by role and by task.
