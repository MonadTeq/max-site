---
title: "Units, buildings & effects — catalog example"
description: "Catalog example for the BRH Hugo theme: type badges, sticky tables, counts, a legend, a lightbox and a Mermaid diagram."
---

This catalog example reproduces the layout of the complete inventory at `game-assets/ui/units/index.html`: the same dark palette, type badges, sticky table headers, count summary, legend, lightbox and Mermaid diagram. The rows below are a representative subset of the 93-entry inventory with portraits, in-game HUD previews (animated GIFs for multi-frame FLCs), sprites and effect GIFs; the complete data comes from the `UnitType` enum and the asset manifests.

{{< legend >}}

## Summary

{{< table class="counts" >}}
| Total | Units | Buildings | Effects | With frame | With preview | With sprite | TODO-i |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | 3 | 3 | 3 | 8 | 5 | 5 | 1 |
{{< /table >}}

Every example entry has a portrait frame except `UNT.0001` (Master Builder), which has no `P_*` portrait, no sprite and no FLC in the resources. The Preview column shows the in-game HUD corner animation for the five units and buildings that have an FLC; the two multi-frame units are animated GIFs and `UNT.0001` carries a `no preview` badge. The Sprite column shows a canonical sprite frame for the five units and buildings that have one; the three effects link animated GIFs and omit the Preview and Sprite columns.

## Classification map

```text
UNT.*  Units (mobile + story decorations)                                 3
├─ Amphibious         UNT.0002 Constructor
├─ Ground             UNT.0004 Tank
└─ Story decoration   UNT.0001 Master Builder

BLD.*  Buildings & stationary structures                                  3
├─ Building (2×2)     BLD.0002 Power Station
├─ Alien derelict     BLD.0005 Monopole Mine
└─ Turret (1×1)       BLD.0027 Gun Turret

EFF.*  Effects & decorations                                              3
├─ Rubble             EFF.0001 Large Rubble
├─ Explosion          EFF.0009 Land
└─ Trail              EFF.0020 Torpedo Bubble
```

## Units

{{< table >}}
| ID | Type | Portrait | Preview | Sprite | Description |
| --- | --- | --- | --- | --- | --- |
| {{< id "UNT.0001" >}} | {{< badge "todo" "TODO-i" >}} | {{< badge "todo" "no frame" >}} | {{< badge "todo" "no preview" >}} | {{< badge "todo" "no sprite" >}} | **Master Builder** (`MasterBuilder`) — `MASTER`; story decoration, removed/hidden. No `P_*` portrait, sprite or FLC in the resources. |
| {{< id "UNT.0002" >}} | {{< badge "unit" "Amphibious" >}} | {{< thumb "images/catalog/UNT.0002.png" "UNT.0002 Constructor" >}} | {{< thumb "images/catalog/UNT.0002-preview.gif" "UNT.0002 Constructor preview" >}} | {{< thumb "images/catalog/UNT.0002-sprite.png" "UNT.0002 Constructor sprite" >}} | **Constructor** (`Constructor`) — `CONSTRCT`; large amphibious construction vehicle. |
| {{< id "UNT.0004" >}} | {{< badge "unit" "Ground" >}} | {{< thumb "images/catalog/UNT.0004.png" "UNT.0004 Tank" >}} | {{< thumb "images/catalog/UNT.0004-preview.gif" "UNT.0004 Tank preview" >}} | {{< thumb "images/catalog/UNT.0004-sprite.png" "UNT.0004 Tank sprite" >}} | **Tank** (`Tank`) — `TANK`; heavily armoured front-line fighting vehicle. |
{{< /table >}}

## Buildings & stationary structures

{{< table >}}
| ID | Type | Portrait | Preview | Sprite | Description |
| --- | --- | --- | --- | --- | --- |
| {{< id "BLD.0002" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/catalog/BLD.0002.png" "BLD.0002 Power Station" >}} | {{< thumb "images/catalog/BLD.0002-preview.png" "BLD.0002 Power Station preview" >}} | {{< thumb "images/catalog/BLD.0002-sprite.png" "BLD.0002 Power Station sprite" >}} | **Power Station** (`PowerStation`) — `POWERSTN`; 2×2, 6 fuel → 6 power. |
| {{< id "BLD.0005" >}} | {{< badge "building" "Building" >}} | {{< thumb "images/catalog/BLD.0005.png" "BLD.0005 Monopole Mine" >}} | {{< thumb "images/catalog/BLD.0005-preview.png" "BLD.0005 Monopole Mine preview" >}} | {{< thumb "images/catalog/BLD.0005-sprite.png" "BLD.0005 Monopole Mine sprite" >}} | **Monopole Mine** (`MonopoleMine`) — `SHIELDGN`; 2×2 alien derelict, not buildable by the player. |
| {{< id "BLD.0027" >}} | {{< badge "building" "Turret" >}} | {{< thumb "images/catalog/BLD.0027.png" "BLD.0027 Gun Turret" >}} | {{< thumb "images/catalog/BLD.0027-preview.png" "BLD.0027 Gun Turret preview" >}} | {{< thumb "images/catalog/BLD.0027-sprite.png" "BLD.0027 Gun Turret sprite" >}} | **Gun Turret** (`GunTurret`) — `GUNTURRT`; stationary armoured gun. |
{{< /table >}}

## Effects & decorations

{{< table >}}
| ID | Type | Portrait | Description |
| --- | --- | --- | --- |
| {{< id "EFF.0001" >}} | {{< badge "effect" "Rubble" >}} | {{< thumb "images/catalog/EFF.0001.gif" "EFF.0001 Large Rubble" >}} | **Large Rubble** (`LargeRubble`) — `LRGRUBLE`; large debris. |
| {{< id "EFF.0009" >}} | {{< badge "effect" "Explosion" >}} | {{< thumb "images/catalog/EFF.0009.gif" "EFF.0009 Land Explosion" >}} | **Land Explosion** (`LandExplosion`) — `LNDEXPLD`; ground explosion effect. |
| {{< id "EFF.0020" >}} | {{< badge "effect" "Trail" >}} | {{< thumb "images/catalog/EFF.0020.gif" "EFF.0020 Torpedo Bubble" >}} | **Torpedo Bubble** (`TorpedoBubble`) — `TRPBUBLE`; bubble trail. |
{{< /table >}}

## Classification diagram

{{< mermaid >}}
flowchart TB
    subgraph INV["Inventory — example subset (9 entries)"]
        direction TB
        u_unt["Units — UNT.* (3)<br/>UNT.0001 Master Builder (TODO-i)<br/>UNT.0002 Constructor · UNT.0004 Tank"]
        u_bld["Buildings — BLD.* (3)<br/>BLD.0002 Power Station · BLD.0005 Monopole Mine<br/>BLD.0027 Gun Turret"]
        u_eff["Effects — EFF.* (3)<br/>EFF.0001 Large Rubble · EFF.0009 Land Explosion<br/>EFF.0020 Torpedo Bubble"]
    end
    INV --> u_unt
    INV --> u_bld
    INV --> u_eff
{{< /mermaid >}}

## Gallery

The lightbox opens the same frames from the tables and from this grid. The gallery shortcode reads one pipe-separated item per line: a source path, an alt text and an optional caption.

{{< gallery >}}
images/catalog/UNT.0002.png|UNT.0002 Constructor portrait|Constructor — portrait frame
images/catalog/UNT.0002-sprite.png|UNT.0002 Constructor sprite|Constructor — canonical sprite frame
images/catalog/UNT.0004-sprite.png|UNT.0004 Tank sprite|Tank — canonical sprite frame
images/catalog/BLD.0027.png|BLD.0027 Gun Turret|Gun Turret — portrait frame
images/catalog/EFF.0001.gif|EFF.0001 Large Rubble|Large Rubble — animated GIF
images/catalog/EFF.0009.gif|EFF.0009 Land Explosion|Land Explosion — animated GIF
{{< /gallery >}}
