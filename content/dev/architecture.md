---
title: "Architecture and layers"
description: "Architecture and layers: the three-layer dependency direction, the crate map, the boundary locks and where new code belongs."
summary: "Architecture and layers: the three-layer dependency direction, the crate map, the boundary locks and where new code belongs."
weight: 20
---

For developers and architects: how the client workspace is layered, which
crate belongs to which layer, and where new code goes. The page explains the
boundaries and points at the rules; it does not restate crate internals.

**Canon:** [rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rules 4–5 — the layer structure and the crate map;
[architect-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/architect-rules.md) — who guards the boundaries and how;
[architecture/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/README.md) — the crate overview and the overall diagram;
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2 — the layer refinements and the boundary locks.

**Wiki source:** [Architecture and layers](https://github.com/MonadTeq/max-beyond-horizon/wiki/Dev-Architecture) on the project wiki.

## 1. The three layers

Development follows a strict three-layer structure with dependencies only
downward:

```
UI  →  Application  →  Infrastructure
```

- **UI (presentation):** `max_app` (the loop, UI and orchestration) and
  `max_render` (drawing).
- **Application (logic):** `max_core` — the deterministic simulation, pure
  functions without I/O.
- **Infrastructure (foundation):** `max_net` (network transport and protocol),
  `max_assets` (resource formats).

A dependency that crosses a boundary upward is a bug and is fixed immediately;
the application layer never depends on presentation. The rules and the crate
mapping are fixed in [rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rules 4–5.

## 2. The crate map

The crate map is the three-layer summary of §1. The layer refinements for
the crates added after that map are fixed in
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2, and the crate-by-crate overview with
the overall diagram lives in
[architecture/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/README.md).
A new crate is added only with a layer justification and the Architect's
consent ([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §1).

{{< table >}}
| Crate | Layer or role | Responsibility |
|---|---|---|
| `max_types` | Foundation | Base domain types; depends on nothing. |
| `max_core` | Application | The deterministic simulation, pure functions without I/O. |
| `max_net` | Infrastructure | Network transport and protocol. |
| `max_assets` | Infrastructure | Resource formats. |
| `max_render` | UI (presentation) | Drawing. |
| `max_app` | UI (presentation) | The loop, UI and orchestration. |
| `max_drivers` | Command-injection layer | Between the match runtime and the order sources; does not depend on `max_app`. |
| `max_ai_llm` | LLM adapter | On top of `max_drivers`. |
| `max_tests` | Test harness | The cross-crate integration scenarios in `tests/`; test-only. |
{{< /table >}}

The crate list is the workspace member list of `game-client/Cargo.toml`; the
role of the newer crates is the refinement in
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2.

### Dependency graph and vendor entry points

The diagram reads the crate map of §2 together with its vendor entry points.
Solid arrows are workspace dependencies; dashed arrows lead to third-party
libraries, and the `vendor` style marks every third-party node. The three
layer subgraphs are the canonical map from rule 5 of
[rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md):
UI — `max_app`, `max_render`; Application — `max_core`; Infrastructure —
`max_net`, `max_assets` and the `max_types` foundation. Of the crates added
after that map, `max_types` is the foundation crate and the two
application-side refinements from
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2
(`max_drivers`, `max_ai_llm`) are shown in their own nested group; neither
depends on `max_app`. The locked `max_net → max_core` read-only projection
(§3) is left out of the graph so that the layer direction stays clear.

{{< mermaid >}}
flowchart TB
    subgraph UI["UI (presentation)"]
        max_app["max_app<br/>loop · UI · orchestration"]
        max_render["max_render<br/>drawing"]
    end

    subgraph APP["Application (logic)"]
        max_core["max_core<br/>deterministic simulation · no I/O"]

        subgraph REFINE["Driver refinements (conventions §2.2)"]
            max_drivers["max_drivers<br/>command-injection layer"]
            max_ai_llm["max_ai_llm<br/>LLM adapter"]
        end
    end

    subgraph INFRA["Infrastructure (foundation)"]
        max_net["max_net<br/>network transport · protocol"]
        max_assets["max_assets<br/>resource formats"]
        max_types["max_types<br/>base domain types · lowest crate"]

        subgraph VENDOR["Vendor / third-party libraries"]
            sdl3["sdl3 0.22.1<br/>vendor/sdl3-fork (patch)"]
            sdl3_sys["sdl3-sys 0.7.3<br/>SDL3 wrapper crate"]
            sdl3_src["sdl3-src 3.4.20<br/>vendor/sdl3-src-fork (patch)"]
            sdl["SDL 3.5.0 C source<br/>vendor/SDL submodule"]
            enet["ENet 1.3.18 (C)<br/>max_net/vendor/enet"]
            basisu["basisu 0.1.0<br/>Basis Universal transcoder"]
            ruzstd["ruzstd 0.7<br/>Zstandard decoder"]
            twox["twox-hash 1.6<br/>via ruzstd"]
        end
    end

    max_app --> max_render
    max_app --> max_core
    max_app --> max_net
    max_app --> max_assets
    max_app --> max_drivers
    max_app --> max_ai_llm

    max_render --> max_core
    max_render --> max_assets

    max_net --> max_types
    max_assets --> max_types
    max_core --> max_types

    max_drivers --> max_core
    max_drivers --> max_types
    max_ai_llm --> max_drivers
    max_ai_llm --> max_core
    max_ai_llm --> max_types

    max_render -. sdl feature .-> sdl3
    sdl3 -.-> sdl3_sys
    sdl3_sys -. build-from-source .-> sdl3_src
    sdl3_src -. SOURCE_DIR .-> sdl

    max_net -. C sources .-> enet
    max_assets -. KTX2 .-> basisu
    max_assets -. Zstd .-> ruzstd
    basisu -.-> ruzstd
    ruzstd -.-> twox

    %% Invisible layout hints: keep the driver chain below UI and the
    %% Infrastructure crates below Application.
    max_render ~~~ max_drivers
    max_render ~~~ max_ai_llm
    max_core ~~~ max_net
    max_core ~~~ max_assets

    classDef vendor fill:#33270f,stroke:#e0a458,stroke-width:2px,color:#f5e6c8;
    class sdl3,sdl3_sys,sdl3_src,sdl,enet,basisu,ruzstd,twox vendor;
{{< /mermaid >}}

Vendor entry points:

- **SDL3 — `max_render`.** The `sdl` feature links `sdl3` (enabled by the
  default `sdl-from-source`). `[patch.crates-io]` in `game-client/Cargo.toml`
  resolves `sdl3` to `vendor/sdl3-fork` and `sdl3-src` — the source crate
  behind `sdl3-sys` — to `vendor/sdl3-src-fork`; the fork's `SOURCE_DIR`
  points at the `vendor/SDL` submodule (SDL 3.5.0). Chain:
  `sdl3 → sdl3-sys → sdl3-src → vendor/SDL`
  ([vendor/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/vendor/README.md)).
- **ENet — `max_net`.** `build.rs` compiles the vendored C sources in
  `crates/max_net/vendor/enet` into a static library (ENet 1.3.18); no system
  ENet is used.
- **Asset codecs — `max_assets`.** `basisu` 0.1.0 is the pure-Rust Basis
  Universal transcoder for KTX2; `ruzstd` 0.7 inflates the Zstandard stream.
  `ruzstd` pulls `twox-hash`, and `basisu` also depends on `ruzstd`.

General-purpose crates (serde, tokio, tracing, anyhow, the optional telemetry
and audio stacks) are outside the scope of the diagram.

## 3. Boundaries and locks

Three boundaries are enforced mechanically in the local gate:

- `max_net → max_core` is a read-only projection only; the gate
  `check_maxnet_boundary.sh` fails any wider access
  ([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2).
- The render layer is read-only; the gate `check_render_readonly.py`
  enforces it ([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2).
- Presentation vs simulation is the defect-classification criterion:
  animation/frame/color are presentation (frame tests and golden); state/CRC
  are simulation (invariants and vectors)
  ([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.5).

The Architect guards layer purity and accepts layer violations under no
circumstances; when a component's membership in a layer or context is unclear,
the Analyst is consulted
([architect-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/architect-rules.md) rule 1).

## 4. Where new code goes

- Classification is done with `enum`, behavior with behavioral traits; "is-a"
  inheritance is not used ([rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rule 1).
- Code lands in the layer it belongs to; presentation data reaches the UI
  through pure data and events, never through upward calls
  ([rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rule 4).
- A doubt about a name or the domain goes to the Analyst; a doubt about a
  layer or boundary goes to the Architect
  ([rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rule 8).
- An unsure architectural decision is a question to the owner, not a guess
  ([architect-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/architect-rules.md) rule 2).
- The public API is the only entry point for integration tests; widening
  `pub` "for a test" is a signal to the Architect
  ([test-organization.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/test-organization.md) Ar2).

## FAQ

**Which layer does a new crate belong to?**
The crate-to-layer map in
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2 decides; a new crate needs a layer justification and the Architect's consent.

**What counts as a layer violation?**
Any dependency crossing a boundary upward, and any application-layer
dependency on presentation — both are fixed immediately per
[rust-programming-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/rust-programming-rules.md) rules 4–5.

**May `max_net` read the simulation state?**
Only through the read-only projection; the boundary is locked by
`check_maxnet_boundary.sh`
([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2).

**Who decides when a boundary question is unclear?**
The Architect, consulting the Analyst; if the Architect cannot decide with
confidence, the question goes to the owner
([architect-rules.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/architect-rules.md) rules 1–2).

## See also

- [Domain model]({{< relref "/dev/domain-model" >}}) — the domain language the layers share.
- [The engine (max_core)]({{< relref "/dev/engine" >}}) — the Application layer from the inside.
- [Contributing]({{< relref "/dev/contributing" >}}) — the rules every code change follows.
- [Oracles hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Oracle-Hub) — the references the code is checked against.
