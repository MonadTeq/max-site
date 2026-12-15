---
title: "Network protocol"
description: "Network protocol: the lockstep model, the packet space, the barriers, the max_net crate and the host (P2P) mode."
summary: "Network protocol: the lockstep model, the packet space, the barriers, the max_net crate and the host (P2P) mode."
weight: 90
---

For architects and developers working on the session protocol: the topology,
the packet space, the lockstep barriers and the `max_net` crate. Packet
layouts and byte orders stay in the canon; this page routes to them.

**Canon:** [protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) — the normative protocol specification;
[packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md) — every packet with its codec entry point;
[barrier-flow.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/barrier-flow.md) — the barrier finite-state machine;
[max_net FILES.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/game-client/crates/max_net/FILES.md) — the crate module map;
[PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md) — the host (P2P) mode plan.

**Wiki source:** [Network protocol](https://github.com/MonadTeq/max-beyond-horizon/wiki/Dev-Network) on the project wiki.

## 1. The model

The game is a deterministic lockstep: every participant simulates the whole
world, and only orders, input events and barriers travel over the network.
There are no snapshot or delta packets — the audit and synchronization
packets are the analogues, not snapshots
([protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §1,
[packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md)).

Two channels over ENet/UDP in a host-client star: channel 0 carries the `TP`
handshake and channel 1 the game (`APPL`) packets; every client talks to the
host. The channel mapping and the packet byte framing are fixed in
[protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §1–§3.

## 2. The packet space

[packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md) is the lookup table: per
packet — direction, purpose, layout and the codec entry point in
`max_net::wire`. The number space is organized by category: the lobby
packets, the orders, the team state and upgrades, the game start, the audit
and synchronization, and the BRH extensions absent from the original. The
per-packet direction, purpose, layout and codec entry point are in
[packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md).

## 3. Barriers

The lockstep is held by the turn-start, turn-end, CRC and per-frame
barriers. The client finite-state machine, the session authority's wait logic,
the exchange diagram and the timeout table are fixed in
[barrier-flow.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/barrier-flow.md). Barriers repeat on retransmit and
time out per the canon; on a timeout the team is marked eliminated
([packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md)).

## 4. The max_net crate

[max_net FILES.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/game-client/crates/max_net/FILES.md) maps the crate: the ENet session and
host transport, the `wire` codecs (bit-for-bit with
[protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §8), the lobby and the state projections.
`max_net → max_core` is a read-only projection only, locked by
`check_maxnet_boundary.sh`
([conventions.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/conventions.md) §2.2).

## 5. Host mode and the session authority

The native host mode has one player as the host (the session authority and
relay) and the rest connect directly. Host migration, quorum and split-brain
are designed in
[PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md). The current state is
fixed in [PLAN.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/PLAN.md) §2.

The host mode is specified in stages H1–H5
([PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md) §5):

{{< table >}}
| Stage | Scope | Gate |
|---|---|---|
| H1 | `max_net::host`: the ENet server, the TP handshake, the relay and the heartbeat | `cargo test -p max_net` green; `NetworkDispatcher` and `max_app` untouched |
| H2 | The host lobby (28…34) and the `--host`/`--listen` CLI | Two headless processes reach 34; `host_node`, `team_nodes` and `rng_seed` match |
| H3 | The host as a player and the relay-arbiter (lockstep) | Host + guest 10 turns, 0 desync, matching digests, CRC 45 converges; 3 clients match packet histograms |
| H4 | Host migration, quorum/split-brain and `SessionPolicy` | Kill the host → successor; split-brain pauses and resumes after the merge; the elimination gates pass |
| H5 | The desync audit and the native smoke | `host-smoke.sh` with 2× and 3× clients passes; host + guest against the AI for 10 turns, 0 desync |
{{< /table >}}

The host is a player and the session authority: `App<NetworkDispatcher>`
plays for its own team, `max_app::host` composes the lobby authority, the relay,
quorum and migration, and `max_net::host::HostSession` is the ENet server
(accept, TP, relay). The guest is the same client, connected directly with
`--connect <host-ip:port>`. `max_net::host` is pure transport and knows neither
`GameState` nor `Dispatcher`; all game policy lives in `max_app::host`, and the
relay is copy-forward — it does not interpret, reorder or drop valid `APPL`
packets ([PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md) §2).

Host migration is ordered by sequence number. The successor is
`min(player_node)` among the reachable survivors, and a monotonic `host_epoch`
decides between two hosts after a partition. A guest that hears no heartbeat
for longer than `host_timeout` nominates that successor, which raises the
server and sends `Takeover` (packet 56) with the next epoch and the current
counters; the position is validated (a mismatch stops the match), the guest
reconnects by TP 00 without a new lobby and resumes at 54. Recovery is a resume
from the same point: lockstep keeps the survivors byte-identical, and a laggard
from a minority partition does not catch up
([PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md) §3).

The quorum is `floor(N_active/2) + 1`. The host closes a barrier only when
every remote has sent its counter and `reachable_peers + 1 >= quorum`.
Split-brain does not diverge by construction: the barrier requires unanimity of
all remotes, and without the host relay a guest does not advance. Elimination
is host-authoritative and quorum-gated; the session policy is serialized to
the guests as `Pause` (the default) or `EliminateAfter { ticks: u32 }`, which
emits a deterministic `PlayerEliminated{team, sequence}` rather than a
timestamp ([PLAN-host-mode.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/development/PLAN-host-mode.md) §4).

## FAQ

**Where is a packet layout?**
In [protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §8 with the codec entry points in
[packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md).

**Why are there no snapshot packets?**
The game is a deterministic lockstep; the audit and synchronization packets
are the analogues, not snapshots
([protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §8.1).

**What happens when a barrier times out?**
The peer is dropped and the team is marked eliminated
([packets-quickref.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/packets-quickref.md)).

**Where does the RNG seed come from?**
The seed packet, from the host, fixes the simulation RNG for the whole
session ([protocol.md](https://github.com/MonadTeq/max-beyond-horizon/blob/master/docs/architecture/client/protocol.md) §8.3).

## See also

- [Determinism, snapshot and CRC]({{< relref "/dev/determinism" >}}) — the lockstep the protocol carries.
- [The engine (max_core)]({{< relref "/dev/engine" >}}) — the facade the transport exchanges DTOs with.
- [AI as an order source]({{< relref "/dev/ai" >}}) — the remote bot as an ordinary client.
- [Player hub](https://github.com/MonadTeq/max-beyond-horizon/wiki/Player-Hub) — the network from the player's side.
