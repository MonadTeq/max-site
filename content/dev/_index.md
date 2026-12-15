---
title: "Development"
description: "Development: reading paths by role and task, plus the developer reference pages for the build, architecture, engine, AI, determinism, network, QA, documentation, remaster, performance, release and analysis."
summary: "Developer reference: build, architecture, engine, AI, determinism, domain model, contributing, QA and CI, network, documentation, remaster, performance, release and analysis."
weight: 40
---

The entrance to the developer section of the support site: reading paths by
role and by task, and the reference pages for the build, the architecture, the
engine, the AI, determinism, the domain model, contributing, QA and CI, the
network protocol, the documentation system, analysis and reverse engineering,
the HD remaster, performance and release engineering. The player-facing pages
live on the project wiki in the [Player hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Player-Hub).

**Canon:** [PLAN.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/PLAN.md) §6 — the document map;
[development/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/README.md) — the development documents index;
[architecture/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/README.md) — the architecture documents index;
[AGENTS.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/AGENTS.md) — the roles and the working rules.

**Wiki source:** [Developer hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Dev-Hub) on the project wiki.

## Start here

1. [Contributing]({{< relref "/dev/contributing" >}}) — the rules, the workflow and the pre-commit checklist.
2. [Architecture and layers]({{< relref "/dev/architecture" >}}) — the layers and where new code belongs.
3. [The engine (max_core)]({{< relref "/dev/engine" >}}) — the state model and the facade.
4. [Domain model]({{< relref "/dev/domain-model" >}}) — the domain language every role shares.
5. [conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) — the compendium of the project norms.

## By task

{{< table >}}
| I want to ... | Read ... |
|---|---|
| Build and run the client | [Build and toolchain]({{< relref "/dev/build" >}}), [Quick start](https://github.com/MonadTeq/max-beyond-horizon/wiki/Start-Quick-Start) |
| Place new code in the right layer | [Architecture and layers]({{< relref "/dev/architecture" >}}) |
| Name a domain entity correctly | [Domain model]({{< relref "/dev/domain-model" >}}) |
| Change the simulation | [The engine (max_core)]({{< relref "/dev/engine" >}}) |
| Keep the simulation bit-for-bit | [Determinism, snapshot and CRC]({{< relref "/dev/determinism" >}}) |
| Work on the session protocol | [Network protocol]({{< relref "/dev/network" >}}) |
| Add or change an AI driver | [AI as an order source]({{< relref "/dev/ai" >}}) |
| Produce or change HD assets | [HD remaster]({{< relref "/dev/remaster" >}}) |
| Add tests or wire CI | [QA and CI]({{< relref "/dev/qa-and-ci" >}}) |
| Measure performance | [Performance and profiling]({{< relref "/dev/performance" >}}) |
| Analyze behavior against the oracles | [Analysis and reverse engineering]({{< relref "/dev/analysis-and-re" >}}) |
| Ship a release | [Release engineering]({{< relref "/dev/release" >}}) |
| Update the documentation | [The documentation system]({{< relref "/dev/documentation" >}}) |
{{< /table >}}

## By role

{{< table >}}
| Role | Path |
|---|---|
| Developer | [The engine (max_core)]({{< relref "/dev/engine" >}}), [Build and toolchain]({{< relref "/dev/build" >}}), [QA and CI]({{< relref "/dev/qa-and-ci" >}}) |
| Architect | [Architecture and layers]({{< relref "/dev/architecture" >}}), [Network protocol]({{< relref "/dev/network" >}}), [AI as an order source]({{< relref "/dev/ai" >}}) |
| Analyst | [Domain model]({{< relref "/dev/domain-model" >}}), [Analysis and reverse engineering]({{< relref "/dev/analysis-and-re" >}}) |
| QA | [QA and CI]({{< relref "/dev/qa-and-ci" >}}), [Determinism, snapshot and CRC]({{< relref "/dev/determinism" >}}) |
| Release Engineer | [Release engineering]({{< relref "/dev/release" >}}), [Build and toolchain]({{< relref "/dev/build" >}}) |
| Graphics Programmer | [HD remaster]({{< relref "/dev/remaster" >}}), [Performance and profiling]({{< relref "/dev/performance" >}}) |
{{< /table >}}

## Canon index

- [development/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/README.md) — the development documents.
- [architecture/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/README.md) — the architecture documents.
- [analysis/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/analysis/README.md) — the analysis reports.
- [qa/README.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/qa/README.md) — the QA hub.
- [PLAN.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/PLAN.md) §6 — the document map with the area assignments.

## FAQ

**Where do I start as a new developer?**
[Contributing]({{< relref "/dev/contributing" >}}), then
[AGENTS.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/AGENTS.md) and
[conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) — in that order.

**Which rules are non-negotiable?**
The hard requirements bind humans and agents alike —
[hard-requirements.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/hard-requirements.md) HR-1.1–HR-7.x.

**Where do the facts live?**
In `docs/`, `AGENTS.md`, `CHANGELOG.md` and the oracles; this site and the wiki
only point at them ([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §4.2).

**Who maintains these pages?**
Each page has an owner-role that reviews it; the catalogue assigns the roles —
the [migration plan](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/wiki-design-migration.md) §3.

## See also

- [Player hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Player-Hub) — the same game from the player side.
- [Oracles hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Oracle-Hub) — the sources the code is checked against.
- [Glossary](https://github.com/MonadTeq/max-beyond-horizon/wiki/Ref-Glossary) — the domain terms.
- [Home](https://github.com/MonadTeq/max-beyond-horizon/wiki/Home) — the project overview.
