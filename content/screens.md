---
title: "UI screens — inventory"
description: "Complete inventory of the 41 game screens and dialogs (27 screens, 14 popups) and the 18 sub-view frames, with the full screen map and transition diagram."
---

The complete inventory of the game screens and dialogs of *M.A.X.: Beyond Rust Horizon*, rooted at the Main Menu (`SCR.0000`). Frames are linked to `images/screens/<ID>.png`. Sources: the Rust `Screen` enum (`ui/context.rs`), the in-session window state of `App` (`lib.rs`, `render/screens.rs`) and the setup/start-phase stage enums (`setup.rs`, `pregame.rs`). See `game-assets/ui/screens/README.md` for the counts, the frames and the porting notes.

{{< legend kind="screens" >}}

## Summary

{{< table class="counts" >}}
| Active | Screen | POPUP | With frame |
| --- | --- | --- | --- |
| 41 | 27 | 14 | 41 |
{{< /table >}}

Every active *screen/dialog* entry has a frame. Sub-views that are not separate entries — the `MissionSelect` category titles, the `Reports` tabs, the repair-shop holds, the DOCK pair and the Upgrade menu list rows — carry deeper frame IDs under the parent's canonical ID: [Sub-view frames](#sub-view-frames).

## Screen map

```text
SCR.0000   Main Menu                                            Screen
├─ SCR.0000.001   New Game Menu                                 Screen
│  ├─ SCR.0000.001.001   Mission Select (GameSetupMenu)         Screen
│  ├─ SCR.0000.001.002   Game Setup: Options (GameConfigMenu)   Screen
│  │  └─ SCR.0000.001.002.001   Game Setup: Planet Select       Screen
│  │     └─ SCR.0000.001.002.001.001   Game Setup: Players      Screen
│  │        └─ SCR.0000.001.002.001.001.001   Game Setup: Clan Select  Screen
│  └─ SCR.0000.001.003   Tips window                            POPUP
├─ SCR.0000.003   Multiplayer Menu                              Screen
│  ├─ SCR.0000.003.001   Network Menu (host/join)               Screen
│  │  ├─ SCR.0000.003.001.001   Party Options (GameConfigMenu)  Screen
│  │  └─ SCR.0000.003.001.002   Clan Select                     Screen
│  └─ SCR.0000.003.005   Load Hot Seat Game (SaveLoadMenu)      Screen
├─ SCR.0000.004   Setup dialog (Preferences/OptionsMenu)        POPUP
├─ SCR.0000.005   Introduction (MVE video)                      Screen
└─ SCR.0000.006   Credits                                       Screen

SCR.0000.100   Pre-game: Mobilization (CargoMenu)               Screen
SCR.0000.101   Pre-game: Landing Site Select                    Screen
SCR.0000.102   In-session game (map + HUD + panels)             Screen
├─ SCR.0000.102.001   Unit command menu                         POPUP
├─ SCR.0000.102.002   Unit stats dialog                         Screen
├─ SCR.0000.102.003   Build menu (factory)                      Screen
├─ SCR.0000.102.004   Quick build                               POPUP
├─ SCR.0000.102.005   Allocate menu (mine)                      Screen
├─ SCR.0000.102.006   Repair shop menu                          Screen
├─ SCR.0000.102.007   Reports menu                              Screen
├─ SCR.0000.102.008   Research menu                             Screen
├─ SCR.0000.102.009   Upgrade menu                              Screen
├─ SCR.0000.102.010   Transfer menu                             POPUP
├─ SCR.0000.102.011   Save/Load menu (FILES)                    Screen
├─ SCR.0000.102.012   Preferences dialog (in-game)              POPUP
├─ SCR.0000.102.013   Chat window                               POPUP
├─ SCR.0000.102.014   Pause dialog                              POPUP
├─ SCR.0000.102.015   Desync popup                              POPUP
├─ SCR.0000.102.016   OK/Cancel confirmation                    POPUP
├─ SCR.0000.102.017   Exit dialog                               POPUP
├─ SCR.0000.102.018   Self-destruct dialog                      POPUP
├─ SCR.0000.102.019   Turn notice (hot-seat)                    POPUP
├─ SCR.0000.102.020   Victory/Defeat (Game Over)                Screen
├─ SCR.0000.102.021   Campaign story screen                     Screen
└─ SCR.0000.102.022   Help window                               POPUP
```

## Table

{{< table >}}
| ID | Type | Image | Description |
| --- | --- | --- | --- |
| {{< id "SCR.0000" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.png" "SCR.0000" >}} | Root menu: New Game, Load Game, Multiplayer Game, Setup, Introduction, Credits, Exit. The `Load Game` button is not ported and prints a status line. |
| {{< id "SCR.0000.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.png" "SCR.0000.001" >}} | New Game submenu: `Training Missions`, `Stand Alone Missions`, `Custom Game`, `Custom Scenarios`, `Campaign Game`, `Tips`, `Cancel` (`Screen::NewGameMenu`). The four mission buttons open `MissionSelect`; `Custom Game` opens the `LocalSetup` chain. |
| {{< id "SCR.0000.001.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.001.png" "SCR.0000.001.001" >}} | Mission/scenario list of one category (`Screen::MissionSelect`, `gamesetupmenu.rs`) — one screen, six entry points: the four `New Game` categories, the `Multiplayer Menu` `Hot Seat Scenarios` item and the host lobby `Scenarios` button (`Screen::NetworkScenario`, folded here — the same `Multiplayer Scenarios` list, returning to the lobby). Titles per category: `Training Missions`, `Stand Alone Missions`, `Custom Scenarios`/`Multiplayer Scenarios`, `Campaign Game`. The four category titles are captured as `images/screens/SCR.0000.001.001.001..004.png` — [Sub-view frames](#sub-view-frames). |
| {{< id "SCR.0000.001.002" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.002.png" "SCR.0000.001.002" >}} | Game configuration — stage 1 of `Screen::LocalSetup` (`SetupScreen::Options`, `GameConfigMenu`, `OPTNFRM`): AI difficulty, timers, play mode, credits, resources, victory condition. |
| {{< id "SCR.0000.001.002.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.002.001.png" "SCR.0000.001.002.001" >}} | 24-planet picker — stage 2 (`SetupScreen::Planet`, `PLANETSE`). |
| {{< id "SCR.0000.001.002.001.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.002.001.001.png" "SCR.0000.001.002.001.001" >}} | Team slots (Human/Computer/None) and the clan emblem — stage 3 (`SetupScreen::Players`, `CHOSPLYR`); the title is `Hot Seat Menu` in hot-seat mode. |
| {{< id "SCR.0000.001.002.001.001.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.001.002.001.001.001.png" "SCR.0000.001.002.001.001.001" >}} | Eight clan cards — stage 4 (`SetupScreen::Clan`, `CLANSEL`). |
| {{< id "SCR.0000.001.003" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.001.003.png" "SCR.0000.001.003" >}} | Tips window over the New Game menu (`TipsWindow`). |
| {{< id "SCR.0000.003" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.003.png" "SCR.0000.003" >}} | Multiplayer submenu: Host Network Game, Join Network Game, Hot Seat Game, Hot Seat Scenarios, Load Hot Seat Game, Cancel. |
| {{< id "SCR.0000.003.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.003.001.png" "SCR.0000.003.001" >}} | Multiplayer Setup Menu (`Screen::NetworkMenu`, `MULTGAME`) — one screen, two modes: host party + four team jars + `Start`, or join host list + `Ready`. |
| {{< id "SCR.0000.003.001.001" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.003.001.001.png" "SCR.0000.003.001.001" >}} | Party settings over the host lobby (`Screen::NetworkOptions`, `GameConfigMenu`): timers, play mode, credits, resources, victory. |
| {{< id "SCR.0000.003.001.002" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.003.001.002.png" "SCR.0000.003.001.002" >}} | Clan picker over the Network Menu (`Screen::ClanSelect`), opened from either host or join mode. |
| {{< id "SCR.0000.003.005" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.003.005.png" "SCR.0000.003.005" >}} | Save/load menu for hot-seat (`Screen::SaveLoad`, load-only `SaveLoadMenu`); a chosen slot returns `Transition::LoadSave`. |
| {{< id "SCR.0000.004" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.004.png" "SCR.0000.004" >}} | Setup dialog (`Screen::Preferences`, variant `Setup`; `OptionsMenu`, `SETUPPIC`) over the main menu. The port-only video block is three cyclic buttons — `Resolution` (the nine standard window targets), `Filter` (`nearest`/`linear`) and `GPU adapter` (`Auto` + the Vulkan adapters SDL reported); the glow rows and the anti-aliasing row were removed (2026-12-15). The `Video` volume slider stays in the oracle volume block under `Voice`, and `Auto-Save Enabled` is drawn in the right column under `Disable Video` (owner requests, 2026-12-15). |
| {{< id "SCR.0000.005" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.005.png" "SCR.0000.005" >}} | MVE intro video `maxint.mve` (`Screen::Introduction`). |
| {{< id "SCR.0000.006" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.006.png" "SCR.0000.006" >}} | Scrolling credits over `CREDITS` (`Screen::Credits`). |
| {{< id "SCR.0000.100" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.100.png" "SCR.0000.100" >}} | Pre-game mobilization: buy starting units for `team_gold` (`PreGameStage::Mobilize`, `CargoMenu`, `CARGOPIC`). |
| {{< id "SCR.0000.101" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.101.png" "SCR.0000.101" >}} | Pre-game landing point choice (`PreGameStage::Landing`, `GAME_STATE_7_SITE_SELECT`). |
| {{< id "SCR.0000.102" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.png" "SCR.0000.102" >}} | Running match: map + HUD + panels + minimap (`Screen::InSession`). |
| {{< id "SCR.0000.102.001" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.001.png" "SCR.0000.102.001" >}} | Unit order buttons over the map (`UnitMenu`, `UNTBTN`). |
| {{< id "SCR.0000.102.002" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.002.png" "SCR.0000.102.002" >}} | Selected-unit statistics — a full 640×480 `STATS` window (`UnitStatsMenu`). |
| {{< id "SCR.0000.102.003" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.003.png" "SCR.0000.102.003" >}} | Factory build list and production queue (`BuildMenu`). |
| {{< id "SCR.0000.102.004" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.004.png" "SCR.0000.102.004" >}} | Quick-build panel (`QuickBuildMenu`, `QWKBUILD`), debug-only `Alt+Z`. |
| {{< id "SCR.0000.102.005" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.005.png" "SCR.0000.102.005" >}} | Mine production allocation: raw/fuel/gold — a full 640×480 `ALLOCFRM` window (`AllocMenu`). |
| {{< id "SCR.0000.102.006" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.006.png" "SCR.0000.102.006" >}} | Repair/reload/upgrade/activate shop — a full 640×480 `DEPOTFRM`/`HANGRFRM` window (`RepairShopMenu`). The canonical frame shows the empty slot list of a newly deployed Depot; the four holds with a unit inside (Hangar, Depot, Barracks, transport) are captured as `images/screens/SCR.0000.102.006.001..004.png` — [Repair shop with stored units](#repair-shop-with-stored-units); the DOCK pair (empty and holding a Corvette) is `images/screens/SCR.0000.102.006.005..006.png` — [DOCK variant](#dock-variant). |
| {{< id "SCR.0000.102.007" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.007.png" "SCR.0000.102.007" >}} | Reports: `Units`/`Casualties`/`Score` tabs (default `Units`) and the eight filters (`ReportsMenu`, `REP_FRME`). The canonical frame is the `Score` tab; the three tabs are captured as `images/screens/SCR.0000.102.007.001..003.png` — [Sub-view frames](#sub-view-frames). |
| {{< id "SCR.0000.102.008" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.008.png" "SCR.0000.102.008" >}} | Research topic allocation (`ResearchMenu`, `RSRCHPIC`). |
| {{< id "SCR.0000.102.009" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.009.png" "SCR.0000.102.009" >}} | Team-wide unit upgrade screen — a full 640×480 `UPGRADE` window (`UpgradeMenu`). Opened from the Gold Refinery's `buy upg` item (hotkey `1`, `unitmenu::ItemId::BuyUpgrade`) or by the `U` key for a selected own unit. The list covers every upgradable unit type; the selected row drives the portrait, the statistics table, the upgrade arrows and the price column (`PopulateTeamUnitsList`). The canonical frame shows the Scout row (the default list selection); the five list variants are `images/screens/SCR.0000.102.009.001..005.png` — [Upgrade menu sub-views](#upgrade-menu-sub-views). |
| {{< id "SCR.0000.102.010" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.010.png" "SCR.0000.102.010" >}} | Cargo transfer between units — a 308×162 `XFERPIC` window over the map (`TransferMenu`). |
| {{< id "SCR.0000.102.011" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.011.png" "SCR.0000.102.011" >}} | In-game FILES save/load (`SaveLoadMenu`, `LOADPIC`). |
| {{< id "SCR.0000.102.012" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.012.png" "SCR.0000.102.012" >}} | In-game options (`OptionsMenu`, `PREFSPIC`). |
| {{< id "SCR.0000.102.013" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.013.png" "SCR.0000.102.013" >}} | Team-target chat window (`ChatMenu`, `CHATWNDO`). |
| {{< id "SCR.0000.102.014" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.014.png" "SCR.0000.102.014" >}} | Pause modal (“Game paused”; `DialogMenu`, `Alt+P`). |
| {{< id "SCR.0000.102.015" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.015.png" "SCR.0000.102.015" >}} | Restart/Quit on a confirmed CRC mismatch (`DesyncMenu`). |
| {{< id "SCR.0000.102.016" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.016.png" "SCR.0000.102.016" >}} | Modal confirmation (`SaveConfirm`, `OKCancelMenu`); the frame is the quick-save confirmation (`OK to save file?`). |
| {{< id "SCR.0000.102.017" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.017.png" "SCR.0000.102.017" >}} | Exit-to-menu/desktop confirmation (`ExitDialog`); the frame is the `Esc` confirmation over the match. |
| {{< id "SCR.0000.102.018" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.018.png" "SCR.0000.102.018" >}} | Unit self-destruct confirmation (`SelfDestructMenu`, `SELFDSTR`). |
| {{< id "SCR.0000.102.019" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.019.png" "SCR.0000.102.019" >}} | Hot-seat “X Team: Begin turn.” modal (`TurnNotice`). |
| {{< id "SCR.0000.102.020" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.020.png" "SCR.0000.102.020" >}} | Game Over screen with team columns and `ENDARM` (`Screen::GameOver`, `winloss.rs`). |
| {{< id "SCR.0000.102.021" >}} | {{< badge "screen" "Screen" >}} | {{< thumb "images/screens/SCR.0000.102.021.png" "SCR.0000.102.021" >}} | Campaign intro/victory/defeat teletype (`Screen::MissionStory`, `story.rs`). |
| {{< id "SCR.0000.102.022" >}} | {{< badge "popup" "POPUP" >}} | {{< thumb "images/screens/SCR.0000.102.022.png" "SCR.0000.102.022" >}} | Modal `HELPFRAM` help window (`HelpMenu`) — reachable over both the menu screens and the game. |
{{< /table >}}

## Transitions diagram

{{< mermaid >}}
flowchart LR
    subgraph MENU["Menu flow"]
        m["SCR.0000 Main Menu"]
        ng["SCR.0000.001 New Game Menu"]
        ms["SCR.0000.001.001 Mission Select"]
        opt["SCR.0000.001.002 Game Setup: Options"]
        pl["SCR.0000.001.002.001 Planet Select"]
        ply["SCR.0000.001.002.001.001 Players"]
        cl["SCR.0000.001.002.001.001.001 Clan Select"]
        tips["SCR.0000.001.003 Tips window"]
        mp["SCR.0000.003 Multiplayer Menu"]
        nw["SCR.0000.003.001 Network Menu (host/join)"]
        nopt["SCR.0000.003.001.001 Party Options"]
        ncl["SCR.0000.003.001.002 Clan Select"]
        hsl["SCR.0000.003.005 Load Hot Seat Game"]
        setup["SCR.0000.004 Setup dialog"]
        intro["SCR.0000.005 Introduction"]
        credits["SCR.0000.006 Credits"]
    end

    subgraph PRE["Start phases"]
        mob["SCR.0000.100 Mobilization"]
        land["SCR.0000.101 Landing Site Select"]
    end

    subgraph SES["In-session"]
        game["SCR.0000.102 In-session game"]
        um["SCR.0000.102.001 Unit command menu"]
        us["SCR.0000.102.002 Unit stats dialog"]
        bm["SCR.0000.102.003 Build menu"]
        qb["SCR.0000.102.004 Quick build"]
        am["SCR.0000.102.005 Allocate menu"]
        rs["SCR.0000.102.006 Repair shop menu"]
        rep["SCR.0000.102.007 Reports menu"]
        res["SCR.0000.102.008 Research menu"]
        upg["SCR.0000.102.009 Upgrade menu"]
        xf["SCR.0000.102.010 Transfer menu"]
        sl["SCR.0000.102.011 Save/Load menu"]
        pr["SCR.0000.102.012 Preferences dialog"]
        ch["SCR.0000.102.013 Chat window"]
        pa["SCR.0000.102.014 Pause dialog"]
        ds["SCR.0000.102.015 Desync popup"]
        ok["SCR.0000.102.016 OK/Cancel confirmation"]
        ex["SCR.0000.102.017 Exit dialog"]
        sd["SCR.0000.102.018 Self-destruct dialog"]
        tn["SCR.0000.102.019 Turn notice"]
        gl["SCR.0000.102.020 Victory/Defeat"]
        st["SCR.0000.102.021 Campaign story"]
        hp["SCR.0000.102.022 Help window"]
    end

    m --> ng
    m --> mp
    m --> setup
    m --> intro
    m --> credits

    ng -->|"Training Missions / Stand Alone Missions / Custom Scenarios / Campaign Game"| ms
    ng -->|"Custom Game"| opt
    ng --> tips
    opt --> pl
    pl --> ply
    ply --> cl
    cl -->|"Done / Cancel"| ply
    ply -->|"Done"| mob

    mp -->|"Host Network Game"| nw
    mp -->|"Join Network Game"| nw
    mp -->|"Hot Seat Game"| opt
    mp -->|"Hot Seat Scenarios"| ms
    mp -->|"Load Hot Seat Game"| hsl

    nw --> nopt
    nw --> ncl
    nw -->|"Scenarios"| ms
    nopt --> nw
    ncl --> nw
    nw -->|"Start / Ready"| game

    hsl -->|"load chosen slot"| game

    mob --> land
    land --> game

    game --> um
    game --> us
    game --> bm
    game --> qb
    game --> am
    game --> rs
    game --> rep
    game --> res
    game -->|"Gold Refinery: buy upg / U"| upg
    game --> xf
    game --> sl
    game --> pr
    game --> ch
    game --> pa
    game --> ds
    game --> ok
    game --> ex
    game --> sd
    game --> tn
    game --> hp
    game -->|"match end"| gl
    game -->|"campaign story"| st
    st -->|"resume session"| game
    gl -->|"to menu"| m
{{< /mermaid >}}

## Sub-view frames

Sub-views of an already-listed screen that are **not** separate entries (a mission category title, a report tab, a shop with a loaded hold, an upgrade list row) keep the parent's canonical ID and get a deeper frame ID — the "one screen, one canonical ID" rule is preserved. All eighteen frames are 640×480 `qa_run` captures: the four `MissionSelect` titles and the three `Reports` tabs come from `qa/scripts/screens-subviews.qa`, the four repair-shop holds from `qa/scripts/screens-repair-shops.qa`, the DOCK pair from `qa/scripts/screens-repair-shops-dock.qa` and the five Upgrade menu list rows from `qa/scripts/upgrade.qa` (golden `qa/golden/upgrade/`). Two runs of each script give byte-identical PNGs.

{{< table >}}
| ID | Parent | Sub-view | Image |
| --- | --- | --- | --- |
| {{< id "SCR.0000.001.001.001" >}} | {{< id "SCR.0000.001.001" >}} | Mission Select — Training Missions | {{< thumb "images/screens/SCR.0000.001.001.001.png" "SCR.0000.001.001.001" >}} |
| {{< id "SCR.0000.001.001.002" >}} | {{< id "SCR.0000.001.001" >}} | Mission Select — Stand Alone Missions | {{< thumb "images/screens/SCR.0000.001.001.002.png" "SCR.0000.001.001.002" >}} |
| {{< id "SCR.0000.001.001.003" >}} | {{< id "SCR.0000.001.001" >}} | Mission Select — Campaign Game | {{< thumb "images/screens/SCR.0000.001.001.003.png" "SCR.0000.001.001.003" >}} |
| {{< id "SCR.0000.001.001.004" >}} | {{< id "SCR.0000.001.001" >}} | Mission Select — Custom Scenarios | {{< thumb "images/screens/SCR.0000.001.001.004.png" "SCR.0000.001.001.004" >}} |
| {{< id "SCR.0000.102.007.001" >}} | {{< id "SCR.0000.102.007" >}} | Reports — Units tab | {{< thumb "images/screens/SCR.0000.102.007.001.png" "SCR.0000.102.007.001" >}} |
| {{< id "SCR.0000.102.007.002" >}} | {{< id "SCR.0000.102.007" >}} | Reports — Casualties tab | {{< thumb "images/screens/SCR.0000.102.007.002.png" "SCR.0000.102.007.002" >}} |
| {{< id "SCR.0000.102.007.003" >}} | {{< id "SCR.0000.102.007" >}} | Reports — Score tab | {{< thumb "images/screens/SCR.0000.102.007.003.png" "SCR.0000.102.007.003" >}} |
| {{< id "SCR.0000.102.006.001" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — Hangar with a Fighter | {{< thumb "images/screens/SCR.0000.102.006.001.png" "SCR.0000.102.006.001" >}} |
| {{< id "SCR.0000.102.006.002" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — Depot with a Tank | {{< thumb "images/screens/SCR.0000.102.006.002.png" "SCR.0000.102.006.002" >}} |
| {{< id "SCR.0000.102.006.003" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — Barracks with Infantry | {{< thumb "images/screens/SCR.0000.102.006.003.png" "SCR.0000.102.006.003" >}} |
| {{< id "SCR.0000.102.006.004" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — transport with an Infiltrator | {{< thumb "images/screens/SCR.0000.102.006.004.png" "SCR.0000.102.006.004" >}} |
| {{< id "SCR.0000.102.006.005" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — DOCK with an empty hold | {{< thumb "images/screens/SCR.0000.102.006.005.png" "SCR.0000.102.006.005" >}} |
| {{< id "SCR.0000.102.006.006" >}} | {{< id "SCR.0000.102.006" >}} | Repair shop — DOCK with a Corvette | {{< thumb "images/screens/SCR.0000.102.006.006.png" "SCR.0000.102.006.006" >}} |
| {{< id "SCR.0000.102.009.001" >}} | {{< id "SCR.0000.102.009" >}} | Upgrade menu — Gold Refinery | {{< thumb "images/screens/SCR.0000.102.009.001.png" "SCR.0000.102.009.001" >}} |
| {{< id "SCR.0000.102.009.002" >}} | {{< id "SCR.0000.102.009" >}} | Upgrade menu — Heavy Vehicle Plant / Tank | {{< thumb "images/screens/SCR.0000.102.009.002.png" "SCR.0000.102.009.002" >}} |
| {{< id "SCR.0000.102.009.003" >}} | {{< id "SCR.0000.102.009" >}} | Upgrade menu — Air Units Plant / Fighter | {{< thumb "images/screens/SCR.0000.102.009.003.png" "SCR.0000.102.009.003" >}} |
| {{< id "SCR.0000.102.009.004" >}} | {{< id "SCR.0000.102.009" >}} | Upgrade menu — Shipyard / Cargo Ship | {{< thumb "images/screens/SCR.0000.102.009.004.png" "SCR.0000.102.009.004" >}} |
| {{< id "SCR.0000.102.009.005" >}} | {{< id "SCR.0000.102.009" >}} | Upgrade menu — Light Vehicle Plant | {{< thumb "images/screens/SCR.0000.102.009.005.png" "SCR.0000.102.009.005" >}} |
{{< /table >}}

The canonical `images/screens/SCR.0000.001.001.png` is the Custom Scenarios capture (byte-identical to `images/screens/SCR.0000.001.001.004.png`); `images/screens/SCR.0000.102.007.png` is the Score tab (byte-identical to `images/screens/SCR.0000.102.007.003.png`).

### Upgrade menu sub-views

`UpgradeMenu` (`SCR.0000.102.009`) is one team-wide screen: the `UPGRADE` window lists every upgradable unit type, and the selected row drives the portrait, the statistics table, the upgrade arrows and the price column (`PopulateTeamUnitsList`, `abstractupgrademenu.cpp:412-435`). The only building that opens it is the **Gold Refinery**, through the `buy upg` item of its unit command menu (hotkey `1`, `UnitsManager_Popup_OnClick_BuyUpgrade`, `units_manager.cpp:956-960`); the `U` key is the shortcut for a selected own unit. The production plants do not open this screen — their Build button opens the `CargoMenu` — so the Tank, Fighter, Cargo Ship and Light Vehicle Plant variants below are rows of the shared list, not separate openings from those buildings. The canonical `images/screens/SCR.0000.102.009.png` frame shows the Scout row; the five list variants are:

{{< table >}}
| Frame | Selected row | Building context | List window and upgrade rows |
| --- | --- | --- | --- |
| {{< id "images/screens/SCR.0000.102.009.001.png" >}} | Gold Refinery | the Gold Refinery building itself — the screen's entry building (`buy upg`) | stationary list: Depot, Dock, Hangar, Radar, Light Vehicle Plant, Habitat, Eco-Sphere, Training Hall, Gold Refinery; rows: Uses, Armor, Hits, Scan, Cost |
| {{< id "images/screens/SCR.0000.102.009.002.png" >}} | Tank | product of the Heavy Vehicle Plant | ground list: Scout, Surveyor, Armoured Personnel, Engineer, Constructor, Infantry, Tank, Mobile Anti-Air, Assault Gun; rows: Attack, Shots, Range, Ammo, Armor, Hits, Scan, Speed, Cost |
| {{< id "images/screens/SCR.0000.102.009.003.png" >}} | Fighter | product of the Air Units Plant | list window: Escort, Corvette, Submarine, Gunboat, Missile Cruiser, Sea Transport, Cargo Ship, Sea Mine Layer, Fighter; rows: Attack, Shots, Range, Ammo, Armor, Hits, Scan, Speed, Cost |
| {{< id "images/screens/SCR.0000.102.009.004.png" >}} | Cargo Ship | product of the Shipyard | list window: Escort, Corvette, Submarine, Gunboat, Missile Cruiser, Sea Transport, Cargo Ship, Sea Mine Layer, Fighter; rows: Cargo, Armor, Hits, Scan, Speed, Cost |
| {{< id "images/screens/SCR.0000.102.009.005.png" >}} | Light Vehicle Plant | the Light Vehicle Plant building | stationary list: Gold Vault, Landing Pad, Power Generator, Barracks, Depot, Dock, Hangar, Radar, Light Vehicle Plant; rows: Uses, Armor, Hits, Scan, Cost |
{{< /table >}}

The same steps are the `qa/scripts/upgrade.qa` scenario. Run it with the QA driver from `game-client/`:

```text
cargo run -p max_app --no-default-features --example qa_run -- \
    ../qa/scripts/upgrade.qa ../qa/out/upgrade
```

### Mission Select category titles

`Screen::MissionSelect` (`SCR.0000.001.001`) draws a different title and list per category (`MissionSelectForm::title`, `gamesetupmenu.rs:260`). The canonical frame holds one category; the four titles are captured below. The `New Game` button rectangles are `newgame.rs::NEW_GAME_BUTTONS` (`Training Missions` 385,175 / `Stand Alone Missions` 385,210 / `Custom Scenarios` 385,280 / `Campaign Game` 385,315 — click the centre of each):

```text
# From the main menu: New Game (485,189), then a category button.
click 485 189                 # New Game -> NewGameMenu
click 485 189                 # Training Missions   -> MissionSelect (Training)
assert screen=MissionSelect
shot training-missions
key ESC
click 485 224                 # Stand Alone Missions -> MissionSelect (Scenario)
shot stand-alone-missions
key ESC
click 485 329                 # Campaign Game        -> MissionSelect (Campaign)
shot campaign-game
key ESC
click 485 294                 # Custom Scenarios     -> MissionSelect (MPS single)
shot custom-scenarios
key ESC
```

Frames: `images/screens/SCR.0000.001.001.001.png` (Training Missions), `images/screens/SCR.0000.001.001.002.png` (Stand Alone Missions), `images/screens/SCR.0000.001.001.003.png` (Campaign Game), `images/screens/SCR.0000.001.001.004.png` (Custom Scenarios). The hot-seat title `Multiplayer Scenarios` is already the pre-collapse capture `images/screens/SCR.0000.003.004.png` (kept on disk for reference).

### Reports tabs

`ReportsMenu` (`SCR.0000.102.007`) has three tabs (`reports.rs`): `Units` (509,71), `Casualties` (509,100), `Score` (509,129); the default is `Units`. The canonical frame shows the Score tab; all three tabs are captured below:

```text
# In a match: the REPT_OFF panel button (51,252 48×19) opens the Reports.
click 75 261                  # Reports panel button -> ReportMenu (Units tab)
shot reports-units
click 557 112                 # Casualties tab
shot reports-casualties
click 557 141                 # Score tab
shot reports-score
```

Frames: `images/screens/SCR.0000.102.007.001.png` (Units), `images/screens/SCR.0000.102.007.002.png` (Casualties) and `images/screens/SCR.0000.102.007.003.png` (Score).

The same steps are the `qa/scripts/screens-subviews.qa` scenario. Run it with the QA driver from `game-client/`:

```text
cargo run -p max_app --no-default-features --example qa_run -- \
    ../qa/scripts/screens-subviews.qa ../qa/out/screens-subviews
```

### Repair shop with stored units

`RepairShopMenu` (`SCR.0000.102.006`) lists the units stored in one container, one numbered slot per unit, with the per-slot `Activate`/`Reload`/`Repair`/`Upgrade` buttons and the `… All` column of a stationary shop. A freshly deployed container is empty, so the canonical frame shows the empty slot list; these four frames capture the screen with a hold that really contains a unit:

{{< table >}}
| Frame | Shop | Window | Stored unit |
| --- | --- | --- | --- |
| {{< id "images/screens/SCR.0000.102.006.001.png" >}} | `HANGAR` | `HANGRFRM`, four wide slots | `FIGHTER` (Mk I Fighter 1: Hits 12/12, Ammo 4/4) |
| {{< id "images/screens/SCR.0000.102.006.002.png" >}} | `DEPOT` | `DEPOTFRM`, six slots | `TANK` (Mk I Tank 1: Hits 24/24, Ammo 13/13) |
| {{< id "images/screens/SCR.0000.102.006.003.png" >}} | `BARRACKS` | `DEPOTFRM`, six slots | `INFANTRY` (Mk I Infantry 1: Hits 8/8, Ammo 4/4) |
| {{< id "images/screens/SCR.0000.102.006.004.png" >}} | `CLNTRANS` (transport) | `DEPOTFRM`, six slots, only `Activate` | `COMMANDO` (Mk I Infiltrator 1: Hits 8/8, Ammo 12/12) |
{{< /table >}}

The slot statistics are the oracle's `ReportStats_DrawRow` rows (`reportstats.cpp:213-284`): the `current/base` value coloured by the ratio, the `Hits`/`Ammo`/`Cargo` label and the `SI_*`/`EI_*` pips — the same primitive the reports and the corner panel use. The `… All` and `Done` captions are the oracle's `GNW_TEXT_FONT_5` (`repairshopmenu.cpp:438`), so they fit the 90×23 button. The match runs a 180 s Turn Limit: the repair shop is a full-screen modal and `GameManager_DrawTimer` (`game_manager.cpp:2141-2191`) repaints the live `MM:SS` countdown over it at `(524,10)`; with `No Limit` the oracle draws nothing there. The QA clock steps with `dt = 0`, so the frame shows `03:00`.

The hold is filled through the player's own input path — the `load` item of the unit command menu arms `CURSOR_LOAD`, a click on the passenger issues `ORDER_MOVE_TO_UNIT`, the passenger walks/flies to the shop and the shop takes it into the hold (`ORDER_IDLE` with the shop as parent) — not by writing the state directly:

```text
select type Hangar
spawn Fighter                  # QA-only: the passenger next to the shop
select type Hangar
unit-menu open
unit-menu item load
assert cursor=load
click unit Fighter             # CURSOR_LOAD: the fighter flies to the hangar
tick 200                       # the flight and the landing into the hold
select type Hangar
assert unit-storage=1          # the hold really carries one unit
unit-menu open
unit-menu item activate        # RepairShopMenu on HANGRFRM
shot repair-shop-hangar
key ESC
```

The scenario spawns the shops and their passengers into a local match (RED human, GREEN computer, Turn Based, Turn Limit 180 s, landing site `30 22`). Every passenger type is unique (Fighter, Tank, Infantry, Infiltrator) because the `click unit NAME` helper resolves a type name to the newest unit of that type, and a hold already carrying a unit keeps it in the unit lists — two shops with the same passenger type would make that click ambiguous. The same steps are the `qa/scripts/screens-repair-shops.qa` scenario:

```text
cargo run -p max_app --no-default-features --example qa_run -- \
    ../qa/scripts/screens-repair-shops.qa ../qa/out/screens-repair-shops
```

### DOCK variant

A `DOCK` is a repair shop for the sea domain: its slots carry the `E_DOCK` 128×128 frame behind the armory portrait (`repairshopmenu.cpp:412-415`), so an empty slot shows the dock frame and a stored ship its portrait over it. Only a sea unit can be loaded (`Access_GetReceiverUnit`). The pair is captured: the empty `DEPOTFRM` slot list and the same list with a Corvette in slot 1.

{{< table >}}
| Frame | Shop | Window | Stored unit |
| --- | --- | --- | --- |
| {{< id "images/screens/SCR.0000.102.006.005.png" >}} | `DOCK` (empty) | `DEPOTFRM`, six slots | — |
| {{< id "images/screens/SCR.0000.102.006.006.png" >}} | `DOCK` | `DEPOTFRM`, six slots | `CORVETTE` (Mk I Corvette 1: Hits 32/32, Ammo 14/14) |
{{< /table >}}

The same steps are the `qa/scripts/screens-repair-shops-dock.qa` scenario (a `DOCK` at `(37,22)` on the SNOW_1 lake and a `CORVETTE` at `(39,22)`); two runs give byte-identical PNGs:

```text
cargo run -p max_app --no-default-features --example qa_run -- \
    ../qa/scripts/screens-repair-shops-dock.qa ../qa/out/screens-repair-shops-dock
```

## Reference-only frames

These pre-collapse mode captures are kept on disk for reference but are not inventory entries. `SCR.0000.003.004` is the hot-seat `MissionSelect` title; the four remaining frames are pre-collapse mode captures of the setup flow.

{{< gallery >}}
images/screens/SCR.0000.002.png|SCR.0000.002|Pre-collapse mode capture — reference-only frame
images/screens/SCR.0000.003.002.png|SCR.0000.003.002|Pre-collapse mode capture — reference-only frame
images/screens/SCR.0000.003.002.001.png|SCR.0000.003.002.001|Pre-collapse mode capture — reference-only frame
images/screens/SCR.0000.003.003.png|SCR.0000.003.003|Pre-collapse mode capture — reference-only frame
images/screens/SCR.0000.003.004.png|SCR.0000.003.004|Hot-seat Mission Select capture — reference-only frame
{{< /gallery >}}
