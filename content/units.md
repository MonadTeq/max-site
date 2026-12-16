---
title: "Units, buildings & effects — inventory"
description: "Complete inventory of the 93 UnitType entries: 38 units, 35 buildings and 20 effects, with portraits, in-game HUD previews, sprites and animated effect frames."
---

The complete inventory of the 93 `UnitType` entries of *M.A.X.: Beyond Rust Horizon*, split into three sections — Units (`UNT.*`), Buildings & stationary structures (`BLD.*`) and Effects & decorations (`EFF.*`). Portraits are linked to `images/units/<ID>.png` (the 300×240 own-palette `P_*` portrait, or the fallback first-frame portrait). Units and buildings also show the in-game HUD preview in the Preview column: for a multi-frame `F_*` FLC it is the looping animated GIF `images/units/preview/<ID>.gif` at 15 FPS, and for a single-frame FLC the static PNG `images/units/preview/<ID>.png`. The frames are drawn 1:1 at the top-left of a black 128×128 canvas through the window palette (`FRAMEPIC`), the top-left corner window (`WINDOW_CORNER_FLIC`), which the game pauses on frame 0 until clicked. Units and buildings also link a canonical sprite frame at `images/units/sprite/<ID>.png` in the Sprite column; the Effects table shows the animated GIF `images/units/anim/<ID>.gif` in its Portrait column and has no Preview column. Sources: the Rust `UnitType` enum (`game-client/crates/max_types/src/enums/unit_type.rs`), the `game-assets/units/manifest.csv` and `game-assets/effects/manifest.csv` and the classifier (`docs/object-classifier.md`). See `game-assets/ui/units/README.md` for the ID scheme, the counts and the per-entry image sources.

{{< legend >}}

## Summary

{{< table class="counts" >}}
| Total | Units | Buildings | Effects | With frame | With preview | With sprite | TODO-i |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 93 | 38 | 35 | 20 | 92 | 70 | 72 | 1 |
{{< /table >}}

Every entry has a portrait frame except `UNT.0001` (Master Builder), which has no `P_*` portrait, no sprite and no FLC in the resources — see the TODO-i entry. The Preview column shows the in-game HUD corner animation for the 70 units and buildings that have an `F_*` FLC: 35 multi-frame unit FLCs are looped as GIFs and 35 single-frame building FLCs are static PNGs; the three entries without an FLC (`UNT.0001`, `UNT.0037`, `UNT.0038`) carry a `no preview` badge. The Sprite column shows a canonical sprite frame for the 72 units and buildings that have one; the composed or state-specific previews are listed in `game-assets/ui/units/README.md`. The 20 effects have sprites too, but their table omits the Preview and Sprite columns and shows each effect as an animated GIF. The 20 effect portrait PNGs are also present under `images/units/` as fallback frames; the Effects Portrait column points at the animated GIFs.

## Classification map

```text
UNT.*  Units (mobile + story decorations)                                38
├─ Builder            UNT.0002 Constructor · UNT.0009 Mine Layer · UNT.0014 Engineer
│                     UNT.0015 Bulldozer · UNT.0027 Sea Mine Layer
├─ Ground combat      UNT.0004 Tank · UNT.0005 Assault Gun · UNT.0006 Rocket Launcher
│                     UNT.0007 Missile Crawler · UNT.0008 Mobile Anti-Air
├─ Amphibious         UNT.0003 Scout · UNT.0010 Surveyor · UNT.0018 Armoured Personnel Carrier
├─ Ground support     UNT.0011 Scanner · UNT.0012 Supply Truck · UNT.0013 Gold Truck
│                     UNT.0016 Repair Unit · UNT.0017 Fuel Truck
├─ Infantry           UNT.0019 Infiltrator · UNT.0020 Infantry
├─ Sea                UNT.0021 Escort · UNT.0022 Corvette · UNT.0023 Gunboat · UNT.0024 Submarine
│                     UNT.0025 Sea Transport · UNT.0026 Missile Cruiser · UNT.0028 Cargo Ship
├─ Air                UNT.0029 Fighter · UNT.0030 Ground Attack Plane · UNT.0031 Air Transport · UNT.0032 AWAC
├─ Alien              UNT.0033 Juggernaut · UNT.0034 Alien Tank · UNT.0035 Alien Assault Gun · UNT.0036 Alien Plane
└─ Story decoration   UNT.0001 Master Builder · UNT.0037 Harvester · UNT.0038 Dead Waldo

BLD.*  Buildings & stationary structures                                 35
├─ Building (2×2)     BLD.0001 Gold Refinery · BLD.0002 Power Station · BLD.0004 Barracks
│                     BLD.0010 Depot · BLD.0011 Hangar · BLD.0012 Dock · BLD.0016 Shipyard
│                     BLD.0017 Light Vehicle Plant · BLD.0018 Heavy Vehicle Plant · BLD.0020 Air Units Plant
│                     BLD.0021 Habitat · BLD.0022 Research Centre · BLD.0023 Eco-Sphere
│                     BLD.0025 Training Hall · BLD.0033 Mining Station
├─ Alien derelict     BLD.0005 Monopole Mine · BLD.0019 Support Plant · BLD.0024 Recreation Center
├─ Turret (1×1)       BLD.0027 Gun Turret · BLD.0028 Anti-Air · BLD.0029 Artillery · BLD.0030 Missile Launcher
├─ Stationary (1×1)   BLD.0003 Power Generator · BLD.0006 Radar · BLD.0007 Material Storage
│                     BLD.0008 Fuel Storage · BLD.0009 Gold Vault · BLD.0013 Connector
│                     BLD.0014 Road · BLD.0015 Landing Pad · BLD.0026 Water Platform
│                     BLD.0031 Concrete Block · BLD.0032 Bridge
└─ Mine               BLD.0034 Land Mine · BLD.0035 Sea Mine

EFF.*  Effects & decorations                                             20
├─ Rubble             EFF.0001 Large Rubble · EFF.0002 Small Rubble
├─ Decoration         EFF.0003 Large Tape · EFF.0004 Small Tape · EFF.0005 Large Slab
│                     EFF.0006 Small Slab · EFF.0007 Large Cones · EFF.0008 Small Cones
├─ Explosion          EFF.0009 Land · EFF.0010 Air · EFF.0011 Sea · EFF.0012 Building · EFF.0013 Hit
├─ Projectile         EFF.0014 Rocket · EFF.0015 Torpedo · EFF.0016 Alien Missile
│                     EFF.0017 Alien Tank Ball · EFF.0018 Alien Artillery Ball
└─ Trail              EFF.0019 Rocket Smoke · EFF.0020 Torpedo Bubble
```

## Units

{{< table >}}
| ID | Type | Portrait | Preview | Sprite | Description |
| --- | --- | --- | --- | --- | --- |
| {{< id "UNT.0001" >}} | {{< badge "todo" "TODO-i" >}} | {{< badge "todo" "no frame" >}} | {{< badge "todo" "no preview" >}} | {{< badge "todo" "no sprite" >}} | **Master Builder** (`MasterBuilder`) — `MASTER`; story decoration, removed/hidden. No `P_*` portrait, sprite or FLC in the resources. |
| {{< id "UNT.0002" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/units/UNT.0002.png" "UNT.0002 Constructor" >}} | {{< thumb "images/units/preview/UNT.0002.gif" "UNT.0002 Constructor preview" >}} | {{< thumb "images/units/sprite/UNT.0002.png" "UNT.0002 Constructor sprite" >}} | **Constructor** (`Constructor`) — `CONSTRCT`; large amphibious construction vehicle. |
| {{< id "UNT.0003" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/units/UNT.0003.png" "UNT.0003 Scout" >}} | {{< thumb "images/units/preview/UNT.0003.gif" "UNT.0003 Scout preview" >}} | {{< thumb "images/units/sprite/UNT.0003.png" "UNT.0003 Scout sprite" >}} | **Scout** (`Scout`) — `SCOUT`; high-speed amphibious scouting vehicle. |
| {{< id "UNT.0004" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0004.png" "UNT.0004 Tank" >}} | {{< thumb "images/units/preview/UNT.0004.gif" "UNT.0004 Tank preview" >}} | {{< thumb "images/units/sprite/UNT.0004.png" "UNT.0004 Tank sprite" >}} | **Tank** (`Tank`) — `TANK`; heavily armoured front-line fighting vehicle. |
| {{< id "UNT.0005" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0005.png" "UNT.0005 Assault Gun" >}} | {{< thumb "images/units/preview/UNT.0005.gif" "UNT.0005 Assault Gun preview" >}} | {{< thumb "images/units/sprite/UNT.0005.png" "UNT.0005 Assault Gun sprite" >}} | **Assault Gun** (`AssaultGun`) — `ARTILLRY`; light, long-range high-explosive gun. |
| {{< id "UNT.0006" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0006.png" "UNT.0006 Rocket Launcher" >}} | {{< thumb "images/units/preview/UNT.0006.gif" "UNT.0006 Rocket Launcher preview" >}} | {{< thumb "images/units/sprite/UNT.0006.png" "UNT.0006 Rocket Launcher sprite" >}} | **Rocket Launcher** (`RocketLauncher`) — `ROCKTLCH`; medium-range area rockets. |
| {{< id "UNT.0007" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0007.png" "UNT.0007 Missile Crawler" >}} | {{< thumb "images/units/preview/UNT.0007.gif" "UNT.0007 Missile Crawler preview" >}} | {{< thumb "images/units/sprite/UNT.0007.png" "UNT.0007 Missile Crawler sprite" >}} | **Missile Crawler** (`MissileCrawler`) — `MISSLLCH`; mobile long-range missile launcher. |
| {{< id "UNT.0008" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0008.png" "UNT.0008 Mobile Anti-Air" >}} | {{< thumb "images/units/preview/UNT.0008.gif" "UNT.0008 Mobile Anti-Air preview" >}} | {{< thumb "images/units/sprite/UNT.0008.png" "UNT.0008 Mobile Anti-Air sprite" >}} | **Mobile Anti-Air** (`MobileAntiAir`) — `SP_FLAK`; rapid-fire anti-aircraft vehicle. |
| {{< id "UNT.0009" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0009.png" "UNT.0009 Mine Layer" >}} | {{< thumb "images/units/preview/UNT.0009.gif" "UNT.0009 Mine Layer preview" >}} | {{< thumb "images/units/sprite/UNT.0009.png" "UNT.0009 Mine Layer sprite" >}} | **Mine Layer** (`MineLayer`) — `MINELAYR`; lays, detects and removes mines. |
| {{< id "UNT.0010" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/units/UNT.0010.png" "UNT.0010 Surveyor" >}} | {{< thumb "images/units/preview/UNT.0010.gif" "UNT.0010 Surveyor preview" >}} | {{< thumb "images/units/sprite/UNT.0010.png" "UNT.0010 Surveyor sprite" >}} | **Surveyor** (`Surveyor`) — `SURVEYOR`; amphibious sensor vehicle for minerals and mines. |
| {{< id "UNT.0011" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0011.png" "UNT.0011 Scanner" >}} | {{< thumb "images/units/preview/UNT.0011.gif" "UNT.0011 Scanner preview" >}} | {{< thumb "images/units/sprite/UNT.0011.png" "UNT.0011 Scanner sprite" >}} | **Scanner** (`Scanner`) — `SCANNER`; mobile radar platform. |
| {{< id "UNT.0012" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0012.png" "UNT.0012 Supply Truck" >}} | {{< thumb "images/units/preview/UNT.0012.gif" "UNT.0012 Supply Truck preview" >}} | {{< thumb "images/units/sprite/UNT.0012.png" "UNT.0012 Supply Truck sprite" >}} | **Supply Truck** (`SupplyTruck`) — `SPLYTRCK`; hauls raw material. |
| {{< id "UNT.0013" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0013.png" "UNT.0013 Gold Truck" >}} | {{< thumb "images/units/preview/UNT.0013.gif" "UNT.0013 Gold Truck preview" >}} | {{< thumb "images/units/sprite/UNT.0013.png" "UNT.0013 Gold Truck sprite" >}} | **Gold Truck** (`GoldTruck`) — `GOLDTRCK`; moves gold ore. |
| {{< id "UNT.0014" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/units/UNT.0014.png" "UNT.0014 Engineer" >}} | {{< thumb "images/units/preview/UNT.0014.gif" "UNT.0014 Engineer preview" >}} | {{< thumb "images/units/sprite/UNT.0014.png" "UNT.0014 Engineer sprite" >}} | **Engineer** (`Engineer`) — `ENGINEER`; small amphibious construction vehicle. |
| {{< id "UNT.0015" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0015.png" "UNT.0015 Bulldozer" >}} | {{< thumb "images/units/preview/UNT.0015.gif" "UNT.0015 Bulldozer preview" >}} | {{< thumb "images/units/sprite/UNT.0015.png" "UNT.0015 Bulldozer sprite" >}} | **Bulldozer** (`Bulldozer`) — `BULLDOZR`; clears rubble and demolishes buildings. |
| {{< id "UNT.0016" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0016.png" "UNT.0016 Repair Unit" >}} | {{< thumb "images/units/preview/UNT.0016.gif" "UNT.0016 Repair Unit preview" >}} | {{< thumb "images/units/sprite/UNT.0016.png" "UNT.0016 Repair Unit sprite" >}} | **Repair Unit** (`RepairUnit`) — `REPAIR`; repairs ground units and buildings. |
| {{< id "UNT.0017" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/units/UNT.0017.png" "UNT.0017 Fuel Truck" >}} | {{< thumb "images/units/preview/UNT.0017.gif" "UNT.0017 Fuel Truck preview" >}} | {{< thumb "images/units/sprite/UNT.0017.png" "UNT.0017 Fuel Truck sprite" >}} | **Fuel Truck** (`FuelTruck`) — `FUELTRCK`; moves fuel. |
| {{< id "UNT.0018" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/units/UNT.0018.png" "UNT.0018 Armoured Personnel Carrier" >}} | {{< thumb "images/units/preview/UNT.0018.gif" "UNT.0018 Armoured Personnel Carrier preview" >}} | {{< thumb "images/units/sprite/UNT.0018.png" "UNT.0018 Armoured Personnel Carrier sprite" >}} | **Armoured Personnel Carrier** (`ArmouredPersonnelCarrier`) — `CLNTRANS`; transports infantry and infiltrators. |
| {{< id "UNT.0019" >}} | {{< badge "unit" "Infantry" >}} | {{< thumb "images/units/UNT.0019.png" "UNT.0019 Infiltrator" >}} | {{< thumb "images/units/preview/UNT.0019.gif" "UNT.0019 Infiltrator preview" >}} | {{< thumb "images/units/sprite/UNT.0019.png" "UNT.0019 Infiltrator sprite" >}} | **Infiltrator** (`Infiltrator`) — `COMMANDO`; stealth/electronic-warfare commando. |
| {{< id "UNT.0020" >}} | {{< badge "unit" "Infantry" >}} | {{< thumb "images/units/UNT.0020.png" "UNT.0020 Infantry" >}} | {{< thumb "images/units/preview/UNT.0020.gif" "UNT.0020 Infantry preview" >}} | {{< thumb "images/units/sprite/UNT.0020.png" "UNT.0020 Infantry sprite" >}} | **Infantry** (`Infantry`) — `INFANTRY`; soldiers with light anti-tank weapons. |
| {{< id "UNT.0021" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0021.png" "UNT.0021 Escort" >}} | {{< thumb "images/units/preview/UNT.0021.gif" "UNT.0021 Escort preview" >}} | {{< thumb "images/units/sprite/UNT.0021.png" "UNT.0021 Escort sprite" >}} | **Escort** (`Escort`) — `FASTBOAT`; fast anti-aircraft boat with radar. |
| {{< id "UNT.0022" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0022.png" "UNT.0022 Corvette" >}} | {{< thumb "images/units/preview/UNT.0022.gif" "UNT.0022 Corvette preview" >}} | {{< thumb "images/units/sprite/UNT.0022.png" "UNT.0022 Corvette sprite" >}} | **Corvette** (`Corvette`) — `CORVETTE`; fast torpedo boat with sonar. |
| {{< id "UNT.0023" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0023.png" "UNT.0023 Gunboat" >}} | {{< thumb "images/units/preview/UNT.0023.gif" "UNT.0023 Gunboat preview" >}} | {{< thumb "images/units/sprite/UNT.0023.png" "UNT.0023 Gunboat sprite" >}} | **Gunboat** (`Gunboat`) — `BATTLSHP`; heavily armoured medium-range cannon ship. |
| {{< id "UNT.0024" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0024.png" "UNT.0024 Submarine" >}} | {{< thumb "images/units/preview/UNT.0024.gif" "UNT.0024 Submarine preview" >}} | {{< thumb "images/units/sprite/UNT.0024.png" "UNT.0024 Submarine sprite" >}} | **Submarine** (`Submarine`) — `SUBMARNE`; sneaks close and fires torpedoes. |
| {{< id "UNT.0025" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0025.png" "UNT.0025 Sea Transport" >}} | {{< thumb "images/units/preview/UNT.0025.gif" "UNT.0025 Sea Transport preview" >}} | {{< thumb "images/units/sprite/UNT.0025.png" "UNT.0025 Sea Transport sprite" >}} | **Sea Transport** (`SeaTransport`) — `SEATRANS`; carries up to six land units. |
| {{< id "UNT.0026" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0026.png" "UNT.0026 Missile Cruiser" >}} | {{< thumb "images/units/preview/UNT.0026.gif" "UNT.0026 Missile Cruiser preview" >}} | {{< thumb "images/units/sprite/UNT.0026.png" "UNT.0026 Missile Cruiser sprite" >}} | **Missile Cruiser** (`MissileCruiser`) — `MSSLBOAT`; ship-mounted missile launcher. |
| {{< id "UNT.0027" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0027.png" "UNT.0027 Sea Mine Layer" >}} | {{< thumb "images/units/preview/UNT.0027.gif" "UNT.0027 Sea Mine Layer preview" >}} | {{< thumb "images/units/sprite/UNT.0027.png" "UNT.0027 Sea Mine Layer sprite" >}} | **Sea Mine Layer** (`SeaMineLayer`) — `SEAMNLYR`; seaborne minelayer. |
| {{< id "UNT.0028" >}} | {{< badge "unit" "Sea" >}} | {{< thumb "images/units/UNT.0028.png" "UNT.0028 Cargo Ship" >}} | {{< thumb "images/units/preview/UNT.0028.gif" "UNT.0028 Cargo Ship preview" >}} | {{< thumb "images/units/sprite/UNT.0028.png" "UNT.0028 Cargo Ship sprite" >}} | **Cargo Ship** (`CargoShip`) — `CARGOSHP`; hauls raw material at sea. |
| {{< id "UNT.0029" >}} | {{< badge "unit" "Air" >}} | {{< thumb "images/units/UNT.0029.png" "UNT.0029 Fighter" >}} | {{< thumb "images/units/preview/UNT.0029.gif" "UNT.0029 Fighter preview" >}} | {{< thumb "images/units/sprite/UNT.0029.png" "UNT.0029 Fighter sprite" >}} | **Fighter** (`Fighter`) — `FIGHTER`; fast air-to-air aircraft. |
| {{< id "UNT.0030" >}} | {{< badge "unit" "Air" >}} | {{< thumb "images/units/UNT.0030.png" "UNT.0030 Ground Attack Plane" >}} | {{< thumb "images/units/preview/UNT.0030.gif" "UNT.0030 Ground Attack Plane preview" >}} | {{< thumb "images/units/sprite/UNT.0030.png" "UNT.0030 Ground Attack Plane sprite" >}} | **Ground Attack Plane** (`Bomber`) — `BOMBER`; heavy air-to-ground missile plane. |
| {{< id "UNT.0031" >}} | {{< badge "unit" "Air" >}} | {{< thumb "images/units/UNT.0031.png" "UNT.0031 Air Transport" >}} | {{< thumb "images/units/preview/UNT.0031.gif" "UNT.0031 Air Transport preview" >}} | {{< thumb "images/units/sprite/UNT.0031.png" "UNT.0031 Air Transport sprite" >}} | **Air Transport** (`AirTransport`) — `AIRTRANS`; carries up to three ground units. |
| {{< id "UNT.0032" >}} | {{< badge "unit" "Air" >}} | {{< thumb "images/units/UNT.0032.png" "UNT.0032 AWAC" >}} | {{< thumb "images/units/preview/UNT.0032.gif" "UNT.0032 AWAC preview" >}} | {{< thumb "images/units/sprite/UNT.0032.png" "UNT.0032 AWAC sprite" >}} | **AWAC** (`Awac`) — `AWAC`; airborne radar/command plane. |
| {{< id "UNT.0033" >}} | {{< badge "unit" "Alien" >}} | {{< thumb "images/units/UNT.0033.png" "UNT.0033 Juggernaut" >}} | {{< thumb "images/units/preview/UNT.0033.gif" "UNT.0033 Juggernaut preview" >}} | {{< thumb "images/units/sprite/UNT.0033.png" "UNT.0033 Juggernaut sprite" >}} | **Juggernaut** (`Juggernaut`) — `JUGGRNT`; alien warship, self-repairing. |
| {{< id "UNT.0034" >}} | {{< badge "unit" "Alien" >}} | {{< thumb "images/units/UNT.0034.png" "UNT.0034 Alien Tank" >}} | {{< thumb "images/units/preview/UNT.0034.gif" "UNT.0034 Alien Tank preview" >}} | {{< thumb "images/units/sprite/UNT.0034.png" "UNT.0034 Alien Tank sprite" >}} | **Alien Tank** (`AlienTank`) — `ALNTANK`; heavily armoured alien tank. |
| {{< id "UNT.0035" >}} | {{< badge "unit" "Alien" >}} | {{< thumb "images/units/UNT.0035.png" "UNT.0035 Alien Assault Gun" >}} | {{< thumb "images/units/preview/UNT.0035.gif" "UNT.0035 Alien Assault Gun preview" >}} | {{< thumb "images/units/sprite/UNT.0035.png" "UNT.0035 Alien Assault Gun sprite" >}} | **Alien Assault Gun** (`AlienAssaultGun`) — `ALNASGUN`; fast alien plasma weapon. |
| {{< id "UNT.0036" >}} | {{< badge "unit" "Alien" >}} | {{< thumb "images/units/UNT.0036.png" "UNT.0036 Alien Plane" >}} | {{< thumb "images/units/preview/UNT.0036.gif" "UNT.0036 Alien Plane preview" >}} | {{< thumb "images/units/sprite/UNT.0036.png" "UNT.0036 Alien Plane sprite" >}} | **Alien Plane** (`AlienPlane`) — `ALNPLANE`; alien fighter-bomber. |
| {{< id "UNT.0037" >}} | {{< badge "unit" "Story" >}} | {{< thumb "images/units/UNT.0037.png" "UNT.0037 Harvester" >}} | {{< badge "todo" "no preview" >}} | {{< thumb "images/units/sprite/UNT.0037.png" "UNT.0037 Harvester sprite" >}} | **Harvester** (`Harvester`) — `HARVSTER`; story decoration, removed/hidden. Fallback portrait (first sprite frame ×4). |
| {{< id "UNT.0038" >}} | {{< badge "unit" "Story" >}} | {{< thumb "images/units/UNT.0038.png" "UNT.0038 Dead Waldo" >}} | {{< badge "todo" "no preview" >}} | {{< thumb "images/units/sprite/UNT.0038.png" "UNT.0038 Dead Waldo sprite" >}} | **Dead Waldo** (`DeadWaldo`) — `WALDO`; story decoration, removed/hidden. Fallback portrait (first sprite frame ×4). |
{{< /table >}}

## Buildings & stationary structures

{{< table >}}
| ID | Type | Portrait | Preview | Sprite | Description |
| --- | --- | --- | --- | --- | --- |
| {{< id "BLD.0001" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0001.png" "BLD.0001 Gold Refinery" >}} | {{< thumb "images/units/preview/BLD.0001.png" "BLD.0001 Gold Refinery preview" >}} | {{< thumb "images/units/sprite/BLD.0001.png" "BLD.0001 Gold Refinery sprite" >}} | **Gold Refinery** (`GoldRefinery`) — `COMMTWR`; 2×2, refines gold into credits. |
| {{< id "BLD.0002" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0002.png" "BLD.0002 Power Station" >}} | {{< thumb "images/units/preview/BLD.0002.png" "BLD.0002 Power Station preview" >}} | {{< thumb "images/units/sprite/BLD.0002.png" "BLD.0002 Power Station sprite" >}} | **Power Station** (`PowerStation`) — `POWERSTN`; 2×2, 6 fuel → 6 power. |
| {{< id "BLD.0003" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0003.png" "BLD.0003 Power Generator" >}} | {{< thumb "images/units/preview/BLD.0003.png" "BLD.0003 Power Generator preview" >}} | {{< thumb "images/units/sprite/BLD.0003.png" "BLD.0003 Power Generator sprite" >}} | **Power Generator** (`PowerGenerator`) — `POWGEN`; 1×1, 2 fuel → 1 power. |
| {{< id "BLD.0004" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0004.png" "BLD.0004 Barracks" >}} | {{< thumb "images/units/preview/BLD.0004.png" "BLD.0004 Barracks preview" >}} | {{< thumb "images/units/sprite/BLD.0004.png" "BLD.0004 Barracks sprite" >}} | **Barracks** (`Barracks`) — `BARRACKS`; 2×2, holds/repairs infantry and infiltrators. |
| {{< id "BLD.0005" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0005.png" "BLD.0005 Monopole Mine" >}} | {{< thumb "images/units/preview/BLD.0005.png" "BLD.0005 Monopole Mine preview" >}} | {{< thumb "images/units/sprite/BLD.0005.png" "BLD.0005 Monopole Mine sprite" >}} | **Monopole Mine** (`MonopoleMine`) — `SHIELDGN`; 2×2 alien derelict, not buildable by the player. |
| {{< id "BLD.0006" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0006.png" "BLD.0006 Radar" >}} | {{< thumb "images/units/preview/BLD.0006.png" "BLD.0006 Radar preview" >}} | {{< thumb "images/units/sprite/BLD.0006.png" "BLD.0006 Radar sprite" >}} | **Radar** (`Radar`) — `RADAR`; 1×1 long-range radar. |
| {{< id "BLD.0007" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0007.png" "BLD.0007 Material Storage" >}} | {{< thumb "images/units/preview/BLD.0007.png" "BLD.0007 Material Storage preview" >}} | {{< thumb "images/units/sprite/BLD.0007.png" "BLD.0007 Material Storage sprite" >}} | **Material Storage** (`MaterialStorage`) — `ADUMP`; 1×1 raw-material storage. |
| {{< id "BLD.0008" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0008.png" "BLD.0008 Fuel Storage" >}} | {{< thumb "images/units/preview/BLD.0008.png" "BLD.0008 Fuel Storage preview" >}} | {{< thumb "images/units/sprite/BLD.0008.png" "BLD.0008 Fuel Storage sprite" >}} | **Fuel Storage** (`FuelStorage`) — `FDUMP`; 1×1 fuel tank. |
| {{< id "BLD.0009" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0009.png" "BLD.0009 Gold Vault" >}} | {{< thumb "images/units/preview/BLD.0009.png" "BLD.0009 Gold Vault preview" >}} | {{< thumb "images/units/sprite/BLD.0009.png" "BLD.0009 Gold Vault sprite" >}} | **Gold Vault** (`GoldVault`) — `GOLDSM`; 1×1 gold-ore storage. |
| {{< id "BLD.0010" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0010.png" "BLD.0010 Depot" >}} | {{< thumb "images/units/preview/BLD.0010.png" "BLD.0010 Depot preview" >}} | {{< thumb "images/units/sprite/BLD.0010.png" "BLD.0010 Depot sprite" >}} | **Depot** (`Depot`) — `DEPOT`; 2×2 ground repair/reload/upgrade shop. |
| {{< id "BLD.0011" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0011.png" "BLD.0011 Hangar" >}} | {{< thumb "images/units/preview/BLD.0011.png" "BLD.0011 Hangar preview" >}} | {{< thumb "images/units/sprite/BLD.0011.png" "BLD.0011 Hangar sprite" >}} | **Hangar** (`Hangar`) — `HANGAR`; 2×2 air repair/reload/upgrade shop. |
| {{< id "BLD.0012" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0012.png" "BLD.0012 Dock" >}} | {{< thumb "images/units/preview/BLD.0012.png" "BLD.0012 Dock preview" >}} | {{< thumb "images/units/sprite/BLD.0012.png" "BLD.0012 Dock sprite" >}} | **Dock** (`Dock`) — `DOCK`; 2×2 sea repair/reload/upgrade shop. |
| {{< id "BLD.0013" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0013.png" "BLD.0013 Connector" >}} | {{< thumb "images/units/preview/BLD.0013.png" "BLD.0013 Connector preview" >}} | {{< thumb "images/units/sprite/BLD.0013.png" "BLD.0013 Connector sprite" >}} | **Connector** (`Connector`) — `CNCT_4W`; 1×1 four-way complex connector. |
| {{< id "BLD.0014" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0014.png" "BLD.0014 Road" >}} | {{< thumb "images/units/preview/BLD.0014.png" "BLD.0014 Road preview" >}} | {{< thumb "images/units/sprite/BLD.0014.png" "BLD.0014 Road sprite" >}} | **Road** (`Road`) — `ROAD`; units move twice as fast over it. |
| {{< id "BLD.0015" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0015.png" "BLD.0015 Landing Pad" >}} | {{< thumb "images/units/preview/BLD.0015.png" "BLD.0015 Landing Pad preview" >}} | {{< thumb "images/units/sprite/BLD.0015.png" "BLD.0015 Landing Pad sprite" >}} | **Landing Pad** (`LandingPad`) — `LANDPAD`; 1×1 plane landing facility. |
| {{< id "BLD.0016" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0016.png" "BLD.0016 Shipyard" >}} | {{< thumb "images/units/preview/BLD.0016.png" "BLD.0016 Shipyard preview" >}} | {{< thumb "images/units/sprite/BLD.0016.png" "BLD.0016 Shipyard sprite" >}} | **Shipyard** (`Shipyard`) — `SHIPYARD`; 2×2 ship production plant. |
| {{< id "BLD.0017" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0017.png" "BLD.0017 Light Vehicle Plant" >}} | {{< thumb "images/units/preview/BLD.0017.png" "BLD.0017 Light Vehicle Plant preview" >}} | {{< thumb "images/units/sprite/BLD.0017.png" "BLD.0017 Light Vehicle Plant sprite" >}} | **Light Vehicle Plant** (`LightVehiclePlant`) — `LIGHTPLT`; 2×2 light-vehicle production plant. |
| {{< id "BLD.0018" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0018.png" "BLD.0018 Heavy Vehicle Plant" >}} | {{< thumb "images/units/preview/BLD.0018.png" "BLD.0018 Heavy Vehicle Plant preview" >}} | {{< thumb "images/units/sprite/BLD.0018.png" "BLD.0018 Heavy Vehicle Plant sprite" >}} | **Heavy Vehicle Plant** (`HeavyVehiclePlant`) — `LANDPLT`; 2×2 heavy-vehicle production plant. |
| {{< id "BLD.0019" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0019.png" "BLD.0019 Support Plant" >}} | {{< thumb "images/units/preview/BLD.0019.png" "BLD.0019 Support Plant preview" >}} | {{< thumb "images/units/sprite/BLD.0019.png" "BLD.0019 Support Plant sprite" >}} | **Support Plant** (`SupportPlant`) — `SUPRTPLT`; 2×2 alien derelict, not buildable by the player. |
| {{< id "BLD.0020" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0020.png" "BLD.0020 Air Units Plant" >}} | {{< thumb "images/units/preview/BLD.0020.png" "BLD.0020 Air Units Plant preview" >}} | {{< thumb "images/units/sprite/BLD.0020.png" "BLD.0020 Air Units Plant sprite" >}} | **Air Units Plant** (`AirUnitsPlant`) — `AIRPLT`; 2×2 air production plant. |
| {{< id "BLD.0021" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0021.png" "BLD.0021 Habitat" >}} | {{< thumb "images/units/preview/BLD.0021.png" "BLD.0021 Habitat preview" >}} | {{< thumb "images/units/sprite/BLD.0021.png" "BLD.0021 Habitat sprite" >}} | **Habitat** (`Habitat`) — `HABITAT`; 2×2, houses colonists (+3 workers). |
| {{< id "BLD.0022" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0022.png" "BLD.0022 Research Centre" >}} | {{< thumb "images/units/preview/BLD.0022.png" "BLD.0022 Research Centre preview" >}} | {{< thumb "images/units/sprite/BLD.0022.png" "BLD.0022 Research Centre sprite" >}} | **Research Centre** (`ResearchCentre`) — `RESEARCH`; 2×2 unit research. |
| {{< id "BLD.0023" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0023.png" "BLD.0023 Eco-Sphere" >}} | {{< thumb "images/units/preview/BLD.0023.png" "BLD.0023 Eco-Sphere preview" >}} | {{< thumb "images/units/sprite/BLD.0023.png" "BLD.0023 Eco-Sphere sprite" >}} | **Eco-Sphere** (`EcoSphere`) — `GREENHSE`; 2×2, domed colony-rating building. |
| {{< id "BLD.0024" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0024.png" "BLD.0024 Recreation Center" >}} | {{< thumb "images/units/preview/BLD.0024.png" "BLD.0024 Recreation Center preview" >}} | {{< thumb "images/units/sprite/BLD.0024.png" "BLD.0024 Recreation Center sprite" >}} | **Recreation Center** (`RecreationCenter`) — `RECCENTR`; 2×2 alien derelict, not buildable by the player. |
| {{< id "BLD.0025" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0025.png" "BLD.0025 Training Hall" >}} | {{< thumb "images/units/preview/BLD.0025.png" "BLD.0025 Training Hall preview" >}} | {{< thumb "images/units/sprite/BLD.0025.png" "BLD.0025 Training Hall sprite" >}} | **Training Hall** (`TrainingHall`) — `TRAINHAL`; 2×2, trains infantry and infiltrators. |
| {{< id "BLD.0026" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0026.png" "BLD.0026 Water Platform" >}} | {{< thumb "images/units/preview/BLD.0026.png" "BLD.0026 Water Platform preview" >}} | {{< thumb "images/units/sprite/BLD.0026.png" "BLD.0026 Water Platform sprite" >}} | **Water Platform** (`WaterPlatform`) — `WTRPLTFM`; 1×1 surface for building over water. |
| {{< id "BLD.0027" >}} | {{< badge "building" "Turret" >}} | {{< thumb "images/units/BLD.0027.png" "BLD.0027 Gun Turret" >}} | {{< thumb "images/units/preview/BLD.0027.png" "BLD.0027 Gun Turret preview" >}} | {{< thumb "images/units/sprite/BLD.0027.png" "BLD.0027 Gun Turret sprite" >}} | **Gun Turret** (`GunTurret`) — `GUNTURRT`; stationary armoured gun. |
| {{< id "BLD.0028" >}} | {{< badge "building" "Turret" >}} | {{< thumb "images/units/BLD.0028.png" "BLD.0028 Anti-Air" >}} | {{< thumb "images/units/preview/BLD.0028.png" "BLD.0028 Anti-Air preview" >}} | {{< thumb "images/units/sprite/BLD.0028.png" "BLD.0028 Anti-Air sprite" >}} | **Anti-Air** (`AntiAir`) — `ANTIAIR`; stationary anti-aircraft cannon. |
| {{< id "BLD.0029" >}} | {{< badge "building" "Turret" >}} | {{< thumb "images/units/BLD.0029.png" "BLD.0029 Artillery" >}} | {{< thumb "images/units/preview/BLD.0029.png" "BLD.0029 Artillery preview" >}} | {{< thumb "images/units/sprite/BLD.0029.png" "BLD.0029 Artillery sprite" >}} | **Artillery** (`Artillery`) — `ARTYTRRT`; stationary high-powered gun. |
| {{< id "BLD.0030" >}} | {{< badge "building" "Turret" >}} | {{< thumb "images/units/BLD.0030.png" "BLD.0030 Missile Launcher" >}} | {{< thumb "images/units/preview/BLD.0030.png" "BLD.0030 Missile Launcher preview" >}} | {{< thumb "images/units/sprite/BLD.0030.png" "BLD.0030 Missile Launcher sprite" >}} | **Missile Launcher** (`MissileLauncher`) — `ANTIMSSL`; stationary long-range missile turret. |
| {{< id "BLD.0031" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0031.png" "BLD.0031 Concrete Block" >}} | {{< thumb "images/units/preview/BLD.0031.png" "BLD.0031 Concrete Block preview" >}} | {{< thumb "images/units/sprite/BLD.0031.png" "BLD.0031 Concrete Block sprite" >}} | **Concrete Block** (`ConcreteBlock`) — `BLOCK`; armoured movement-blocking block. |
| {{< id "BLD.0032" >}} | {{< badge "building" "Stationary" >}} | {{< thumb "images/units/BLD.0032.png" "BLD.0032 Bridge" >}} | {{< thumb "images/units/preview/BLD.0032.png" "BLD.0032 Bridge preview" >}} | {{< thumb "images/units/sprite/BLD.0032.png" "BLD.0032 Bridge sprite" >}} | **Bridge** (`Bridge`) — `BRIDGE`; pontoon bridge for crossing water. |
| {{< id "BLD.0033" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/units/BLD.0033.png" "BLD.0033 Mining Station" >}} | {{< thumb "images/units/preview/BLD.0033.png" "BLD.0033 Mining Station preview" >}} | {{< thumb "images/units/sprite/BLD.0033.png" "BLD.0033 Mining Station sprite" >}} | **Mining Station** (`MiningStation`) — `MININGST`; 2×2, extracts raw/fuel/gold. |
| {{< id "BLD.0034" >}} | {{< badge "building" "Mine" >}} | {{< thumb "images/units/BLD.0034.png" "BLD.0034 Land Mine" >}} | {{< thumb "images/units/preview/BLD.0034.png" "BLD.0034 Land Mine preview" >}} | {{< thumb "images/units/sprite/BLD.0034.png" "BLD.0034 Land Mine sprite" >}} | **Land Mine** (`LandMine`) — `LANDMINE`; stationary explosive unit. |
| {{< id "BLD.0035" >}} | {{< badge "building" "Mine" >}} | {{< thumb "images/units/BLD.0035.png" "BLD.0035 Sea Mine" >}} | {{< thumb "images/units/preview/BLD.0035.png" "BLD.0035 Sea Mine preview" >}} | {{< thumb "images/units/sprite/BLD.0035.png" "BLD.0035 Sea Mine sprite" >}} | **Sea Mine** (`SeaMine`) — `SEAMINE`; stationary explosive unit. |
{{< /table >}}

## Effects & decorations

The effects have no `F_*` FLC and are never selected as a unit, so this table has no Preview column; the Portrait column shows each animated effect GIF.

{{< table >}}
| ID | Type | Portrait | Description |
| --- | --- | --- | --- |
| {{< id "EFF.0001" >}} | {{< badge "effect" "Rubble" >}} | {{< thumb "images/units/anim/EFF.0001.gif" "EFF.0001 Large Rubble" >}} | **Large Rubble** (`LargeRubble`) — `LRGRUBLE`; large debris. |
| {{< id "EFF.0002" >}} | {{< badge "effect" "Rubble" >}} | {{< thumb "images/units/anim/EFF.0002.gif" "EFF.0002 Small Rubble" >}} | **Small Rubble** (`SmallRubble`) — `SMLRUBLE`; small debris. |
| {{< id "EFF.0003" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0003.gif" "EFF.0003 Large Tape" >}} | **Large Tape** (`LargeTape`) — `LRGTAPE`; construction-site decoration. |
| {{< id "EFF.0004" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0004.gif" "EFF.0004 Small Tape" >}} | **Small Tape** (`SmallTape`) — `SMLTAPE`; construction-site decoration. |
| {{< id "EFF.0005" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0005.gif" "EFF.0005 Large Slab" >}} | **Large Slab** (`LargeSlab`) — `LRGSLAB`; construction-site decoration. |
| {{< id "EFF.0006" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0006.gif" "EFF.0006 Small Slab" >}} | **Small Slab** (`SmallSlab`) — `SMLSLAB`; construction-site decoration. |
| {{< id "EFF.0007" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0007.gif" "EFF.0007 Large Cones" >}} | **Large Cones** (`LargeCones`) — `LRGCONES`; construction-site decoration. |
| {{< id "EFF.0008" >}} | {{< badge "effect" "Decoration" >}} | {{< thumb "images/units/anim/EFF.0008.gif" "EFF.0008 Small Cones" >}} | **Small Cones** (`SmallCones`) — `SMLCONES`; construction-site decoration. |
| {{< id "EFF.0009" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/units/anim/EFF.0009.gif" "EFF.0009 Land Explosion" >}} | **Land Explosion** (`LandExplosion`) — `LNDEXPLD`; ground explosion effect. |
| {{< id "EFF.0010" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/units/anim/EFF.0010.gif" "EFF.0010 Air Explosion" >}} | **Air Explosion** (`AirExplosion`) — `AIREXPLD`; air explosion effect. |
| {{< id "EFF.0011" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/units/anim/EFF.0011.gif" "EFF.0011 Sea Explosion" >}} | **Sea Explosion** (`SeaExplosion`) — `SEAEXPLD`; sea explosion effect. |
| {{< id "EFF.0012" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/units/anim/EFF.0012.gif" "EFF.0012 Building Explosion" >}} | **Building Explosion** (`BuildingExplosion`) — `BLDEXPLD`; building destruction effect. |
| {{< id "EFF.0013" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/units/anim/EFF.0013.gif" "EFF.0013 Hit Explosion" >}} | **Hit Explosion** (`HitExplosion`) — `HITEXPLD`; weapon-hit effect. |
| {{< id "EFF.0014" >}} | {{< badge "effect" "Projectile" >}} | {{< thumb "images/units/anim/EFF.0014.gif" "EFF.0014 Rocket" >}} | **Rocket** (`Rocket`) — `ROCKET`; missile projectile. |
| {{< id "EFF.0015" >}} | {{< badge "effect" "Projectile" >}} | {{< thumb "images/units/anim/EFF.0015.gif" "EFF.0015 Torpedo" >}} | **Torpedo** (`Torpedo`) — `TORPEDO`; torpedo projectile. |
| {{< id "EFF.0016" >}} | {{< badge "effect" "Projectile" >}} | {{< thumb "images/units/anim/EFF.0016.gif" "EFF.0016 Alien Missile" >}} | **Alien Missile** (`AlienMissile`) — `ALNMISSL`; alien missile projectile. |
| {{< id "EFF.0017" >}} | {{< badge "effect" "Projectile" >}} | {{< thumb "images/units/anim/EFF.0017.gif" "EFF.0017 Alien Tank Ball" >}} | **Alien Tank Ball** (`AlienTankBall`) — `ALNTBALL`; tank plasma ball. |
| {{< id "EFF.0018" >}} | {{< badge "effect" "Projectile" >}} | {{< thumb "images/units/anim/EFF.0018.gif" "EFF.0018 Alien Artillery Ball" >}} | **Alien Artillery Ball** (`AlienArtilleryBall`) — `ALNABALL`; artillery plasma ball. |
| {{< id "EFF.0019" >}} | {{< badge "effect" "Trail" >}} | {{< thumb "images/units/anim/EFF.0019.gif" "EFF.0019 Rocket Smoke" >}} | **Rocket Smoke** (`RocketSmoke`) — `RKTSMOKE`; smoke trail. |
| {{< id "EFF.0020" >}} | {{< badge "effect" "Trail" >}} | {{< thumb "images/units/anim/EFF.0020.gif" "EFF.0020 Torpedo Bubble" >}} | **Torpedo Bubble** (`TorpedoBubble`) — `TRPBUBLE`; bubble trail. |
{{< /table >}}

## Classification diagram

{{< mermaid >}}
flowchart TB
    subgraph UNT["Units — UNT.* (38)"]
        direction TB
        u_builder["Builders<br/>UNT.0002 Constructor · UNT.0009 Mine Layer<br/>UNT.0014 Engineer · UNT.0015 Bulldozer · UNT.0027 Sea Mine Layer"]
        u_ground["Ground combat<br/>UNT.0004 Tank · UNT.0005 Assault Gun<br/>UNT.0006 Rocket Launcher · UNT.0007 Missile Crawler · UNT.0008 Mobile Anti-Air"]
        u_amphib["Amphibious<br/>UNT.0003 Scout · UNT.0010 Surveyor · UNT.0018 Armoured Personnel Carrier"]
        u_support["Ground support<br/>UNT.0011 Scanner · UNT.0012 Supply Truck · UNT.0013 Gold Truck<br/>UNT.0016 Repair Unit · UNT.0017 Fuel Truck"]
        u_inf["Infantry<br/>UNT.0019 Infiltrator · UNT.0020 Infantry"]
        u_sea["Sea<br/>UNT.0021 Escort · UNT.0022 Corvette · UNT.0023 Gunboat · UNT.0024 Submarine<br/>UNT.0025 Sea Transport · UNT.0026 Missile Cruiser · UNT.0028 Cargo Ship"]
        u_air["Air<br/>UNT.0029 Fighter · UNT.0030 Ground Attack Plane<br/>UNT.0031 Air Transport · UNT.0032 AWAC"]
        u_alien["Alien<br/>UNT.0033 Juggernaut · UNT.0034 Alien Tank<br/>UNT.0035 Alien Assault Gun · UNT.0036 Alien Plane"]
        u_story["Story decoration<br/>UNT.0001 Master Builder · UNT.0037 Harvester · UNT.0038 Dead Waldo"]
    end

    subgraph BLD["Buildings &amp; stationary structures — BLD.* (35)"]
        direction TB
        b_bld["Building (2×2)<br/>BLD.0001 Gold Refinery · BLD.0002 Power Station · BLD.0004 Barracks<br/>BLD.0010 Depot · BLD.0011 Hangar · BLD.0012 Dock · BLD.0016 Shipyard<br/>BLD.0017 Light Vehicle Plant · BLD.0018 Heavy Vehicle Plant · BLD.0020 Air Units Plant<br/>BLD.0021 Habitat · BLD.0022 Research Centre · BLD.0023 Eco-Sphere<br/>BLD.0025 Training Hall · BLD.0033 Mining Station"]
        b_alien["Alien derelict (2×2)<br/>BLD.0005 Monopole Mine · BLD.0019 Support Plant · BLD.0024 Recreation Center"]
        b_turret["Turret (1×1)<br/>BLD.0027 Gun Turret · BLD.0028 Anti-Air<br/>BLD.0029 Artillery · BLD.0030 Missile Launcher"]
        b_stat["Stationary (1×1)<br/>BLD.0003 Power Generator · BLD.0006 Radar · BLD.0007 Material Storage<br/>BLD.0008 Fuel Storage · BLD.0009 Gold Vault · BLD.0013 Connector<br/>BLD.0014 Road · BLD.0015 Landing Pad · BLD.0026 Water Platform<br/>BLD.0031 Concrete Block · BLD.0032 Bridge"]
        b_mine["Mine (stationary unit)<br/>BLD.0034 Land Mine · BLD.0035 Sea Mine"]
    end

    subgraph EFF["Effects &amp; decorations — EFF.* (20)"]
        direction TB
        e_rubble["Rubble<br/>EFF.0001 Large Rubble · EFF.0002 Small Rubble"]
        e_deco["Decoration (construction site)<br/>EFF.0003 Large Tape · EFF.0004 Small Tape · EFF.0005 Large Slab<br/>EFF.0006 Small Slab · EFF.0007 Large Cones · EFF.0008 Small Cones"]
        e_expl["Explosion<br/>EFF.0009 Land · EFF.0010 Air · EFF.0011 Sea<br/>EFF.0012 Building · EFF.0013 Hit"]
        e_proj["Projectile<br/>EFF.0014 Rocket · EFF.0015 Torpedo · EFF.0016 Alien Missile<br/>EFF.0017 Alien Tank Ball · EFF.0018 Alien Artillery Ball"]
        e_trail["Trail<br/>EFF.0019 Rocket Smoke · EFF.0020 Torpedo Bubble"]
    end
{{< /mermaid >}}

## Frame gallery

Every portrait frame and animated effect frame in the inventory, in catalog order. Select a frame to open it in the lightbox.

{{< gallery >}}
images/units/UNT.0002.png|UNT.0002 Constructor|Constructor — portrait frame
images/units/UNT.0003.png|UNT.0003 Scout|Scout — portrait frame
images/units/UNT.0004.png|UNT.0004 Tank|Tank — portrait frame
images/units/UNT.0005.png|UNT.0005 Assault Gun|Assault Gun — portrait frame
images/units/UNT.0006.png|UNT.0006 Rocket Launcher|Rocket Launcher — portrait frame
images/units/UNT.0007.png|UNT.0007 Missile Crawler|Missile Crawler — portrait frame
images/units/UNT.0008.png|UNT.0008 Mobile Anti-Air|Mobile Anti-Air — portrait frame
images/units/UNT.0009.png|UNT.0009 Mine Layer|Mine Layer — portrait frame
images/units/UNT.0010.png|UNT.0010 Surveyor|Surveyor — portrait frame
images/units/UNT.0011.png|UNT.0011 Scanner|Scanner — portrait frame
images/units/UNT.0012.png|UNT.0012 Supply Truck|Supply Truck — portrait frame
images/units/UNT.0013.png|UNT.0013 Gold Truck|Gold Truck — portrait frame
images/units/UNT.0014.png|UNT.0014 Engineer|Engineer — portrait frame
images/units/UNT.0015.png|UNT.0015 Bulldozer|Bulldozer — portrait frame
images/units/UNT.0016.png|UNT.0016 Repair Unit|Repair Unit — portrait frame
images/units/UNT.0017.png|UNT.0017 Fuel Truck|Fuel Truck — portrait frame
images/units/UNT.0018.png|UNT.0018 Armoured Personnel Carrier|Armoured Personnel Carrier — portrait frame
images/units/UNT.0019.png|UNT.0019 Infiltrator|Infiltrator — portrait frame
images/units/UNT.0020.png|UNT.0020 Infantry|Infantry — portrait frame
images/units/UNT.0021.png|UNT.0021 Escort|Escort — portrait frame
images/units/UNT.0022.png|UNT.0022 Corvette|Corvette — portrait frame
images/units/UNT.0023.png|UNT.0023 Gunboat|Gunboat — portrait frame
images/units/UNT.0024.png|UNT.0024 Submarine|Submarine — portrait frame
images/units/UNT.0025.png|UNT.0025 Sea Transport|Sea Transport — portrait frame
images/units/UNT.0026.png|UNT.0026 Missile Cruiser|Missile Cruiser — portrait frame
images/units/UNT.0027.png|UNT.0027 Sea Mine Layer|Sea Mine Layer — portrait frame
images/units/UNT.0028.png|UNT.0028 Cargo Ship|Cargo Ship — portrait frame
images/units/UNT.0029.png|UNT.0029 Fighter|Fighter — portrait frame
images/units/UNT.0030.png|UNT.0030 Ground Attack Plane|Ground Attack Plane — portrait frame
images/units/UNT.0031.png|UNT.0031 Air Transport|Air Transport — portrait frame
images/units/UNT.0032.png|UNT.0032 AWAC|AWAC — portrait frame
images/units/UNT.0033.png|UNT.0033 Juggernaut|Juggernaut — portrait frame
images/units/UNT.0034.png|UNT.0034 Alien Tank|Alien Tank — portrait frame
images/units/UNT.0035.png|UNT.0035 Alien Assault Gun|Alien Assault Gun — portrait frame
images/units/UNT.0036.png|UNT.0036 Alien Plane|Alien Plane — portrait frame
images/units/UNT.0037.png|UNT.0037 Harvester|Harvester — portrait frame
images/units/UNT.0038.png|UNT.0038 Dead Waldo|Dead Waldo — portrait frame
images/units/BLD.0001.png|BLD.0001 Gold Refinery|Gold Refinery — portrait frame
images/units/BLD.0002.png|BLD.0002 Power Station|Power Station — portrait frame
images/units/BLD.0003.png|BLD.0003 Power Generator|Power Generator — portrait frame
images/units/BLD.0004.png|BLD.0004 Barracks|Barracks — portrait frame
images/units/BLD.0005.png|BLD.0005 Monopole Mine|Monopole Mine — portrait frame
images/units/BLD.0006.png|BLD.0006 Radar|Radar — portrait frame
images/units/BLD.0007.png|BLD.0007 Material Storage|Material Storage — portrait frame
images/units/BLD.0008.png|BLD.0008 Fuel Storage|Fuel Storage — portrait frame
images/units/BLD.0009.png|BLD.0009 Gold Vault|Gold Vault — portrait frame
images/units/BLD.0010.png|BLD.0010 Depot|Depot — portrait frame
images/units/BLD.0011.png|BLD.0011 Hangar|Hangar — portrait frame
images/units/BLD.0012.png|BLD.0012 Dock|Dock — portrait frame
images/units/BLD.0013.png|BLD.0013 Connector|Connector — portrait frame
images/units/BLD.0014.png|BLD.0014 Road|Road — portrait frame
images/units/BLD.0015.png|BLD.0015 Landing Pad|Landing Pad — portrait frame
images/units/BLD.0016.png|BLD.0016 Shipyard|Shipyard — portrait frame
images/units/BLD.0017.png|BLD.0017 Light Vehicle Plant|Light Vehicle Plant — portrait frame
images/units/BLD.0018.png|BLD.0018 Heavy Vehicle Plant|Heavy Vehicle Plant — portrait frame
images/units/BLD.0019.png|BLD.0019 Support Plant|Support Plant — portrait frame
images/units/BLD.0020.png|BLD.0020 Air Units Plant|Air Units Plant — portrait frame
images/units/BLD.0021.png|BLD.0021 Habitat|Habitat — portrait frame
images/units/BLD.0022.png|BLD.0022 Research Centre|Research Centre — portrait frame
images/units/BLD.0023.png|BLD.0023 Eco-Sphere|Eco-Sphere — portrait frame
images/units/BLD.0024.png|BLD.0024 Recreation Center|Recreation Center — portrait frame
images/units/BLD.0025.png|BLD.0025 Training Hall|Training Hall — portrait frame
images/units/BLD.0026.png|BLD.0026 Water Platform|Water Platform — portrait frame
images/units/BLD.0027.png|BLD.0027 Gun Turret|Gun Turret — portrait frame
images/units/BLD.0028.png|BLD.0028 Anti-Air|Anti-Air — portrait frame
images/units/BLD.0029.png|BLD.0029 Artillery|Artillery — portrait frame
images/units/BLD.0030.png|BLD.0030 Missile Launcher|Missile Launcher — portrait frame
images/units/BLD.0031.png|BLD.0031 Concrete Block|Concrete Block — portrait frame
images/units/BLD.0032.png|BLD.0032 Bridge|Bridge — portrait frame
images/units/BLD.0033.png|BLD.0033 Mining Station|Mining Station — portrait frame
images/units/BLD.0034.png|BLD.0034 Land Mine|Land Mine — portrait frame
images/units/BLD.0035.png|BLD.0035 Sea Mine|Sea Mine — portrait frame
images/units/anim/EFF.0001.gif|EFF.0001 Large Rubble|Large Rubble — animated GIF
images/units/anim/EFF.0002.gif|EFF.0002 Small Rubble|Small Rubble — animated GIF
images/units/anim/EFF.0003.gif|EFF.0003 Large Tape|Large Tape — animated GIF
images/units/anim/EFF.0004.gif|EFF.0004 Small Tape|Small Tape — animated GIF
images/units/anim/EFF.0005.gif|EFF.0005 Large Slab|Large Slab — animated GIF
images/units/anim/EFF.0006.gif|EFF.0006 Small Slab|Small Slab — animated GIF
images/units/anim/EFF.0007.gif|EFF.0007 Large Cones|Large Cones — animated GIF
images/units/anim/EFF.0008.gif|EFF.0008 Small Cones|Small Cones — animated GIF
images/units/anim/EFF.0009.gif|EFF.0009 Land Explosion|Land Explosion — animated GIF
images/units/anim/EFF.0010.gif|EFF.0010 Air Explosion|Air Explosion — animated GIF
images/units/anim/EFF.0011.gif|EFF.0011 Sea Explosion|Sea Explosion — animated GIF
images/units/anim/EFF.0012.gif|EFF.0012 Building Explosion|Building Explosion — animated GIF
images/units/anim/EFF.0013.gif|EFF.0013 Hit Explosion|Hit Explosion — animated GIF
images/units/anim/EFF.0014.gif|EFF.0014 Rocket|Rocket — animated GIF
images/units/anim/EFF.0015.gif|EFF.0015 Torpedo|Torpedo — animated GIF
images/units/anim/EFF.0016.gif|EFF.0016 Alien Missile|Alien Missile — animated GIF
images/units/anim/EFF.0017.gif|EFF.0017 Alien Tank Ball|Alien Tank Ball — animated GIF
images/units/anim/EFF.0018.gif|EFF.0018 Alien Artillery Ball|Alien Artillery Ball — animated GIF
images/units/anim/EFF.0019.gif|EFF.0019 Rocket Smoke|Rocket Smoke — animated GIF
images/units/anim/EFF.0020.gif|EFF.0020 Torpedo Bubble|Torpedo Bubble — animated GIF
{{< /gallery >}}
