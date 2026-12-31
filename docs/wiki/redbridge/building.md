---
title: "Building into the world with REDbridge"
nav_title: Building into the world
section: REDbridge
order: 2
description: "A short guide for tool makers and hand-written scenes: bake lights, effects, decals and solid objects into the game's world, copy the game's own things, and move or remove what the game placed, with REDbridge 0.25.0 and later."
reviewed: 2026-12-31
---

# Building into the <span class="y">world</span>

**Who this is for:** you want to change what stands in Night City without a visual editor: by hand, from a tool of your own, or through an AI assistant. If you use [EDGEbuilder](../edgebuilder/), it does all of this for you when you [bake a scene](../edgebuilder/baking.html), and you can skip this page.

Everything here is one REDbridge request, `sector.build`, available from REDbridge 0.25.0 (roads, cables and ground from 0.26.0). It writes into a REDcode project, never into the game: the game changes once you pack the project and install the mod. The [README](https://github.com/Edgemodders/REDbridge#scene-kinds) has every option; this page shows the common cases.

| On this page | |
|---|---|
| [How it works](#how-it-works) | A scene, and the three kinds of change |
| [1. Add things of your own](#1-add-things-of-your-own) | A lamp, sparks and a crate V cannot walk through |
| [2. Copy what the game placed](#2-copy-what-the-game-placed) | A second street lamp, taken from the game |
| [3. Move or remove the game's own things](#3-move-or-remove-the-games-own-things) | Lift a bin, take away a crate or one of three trash cans |
| [Finding the game's things](#finding-the-games-things) | The numbers a copy, change or removal needs |
| [Through an AI assistant](#through-an-ai-assistant) | The same, in plain words |
| [What has been seen in the game](#what-has-been-seen-in-the-game) | What is proven, and what is not yet |

## How it works

A **scene** is a list of objects with a place in the world, written in JSON. `sector.build` turns it into game files: a new piece of the world (a streaming sector) holding your objects, and a small ArchiveXL file that adds it to the game and carries your changes to the game's own things.

There are three kinds of change, and one request can hold all three:

| You want | You give | The game shows |
|---|---|---|
| New things | `objects` in the scene | Your objects, where you put them |
| A copy of something the game placed | an object of kind `copy` | A second one, at your place |
| The game's own things moved, changed or removed | `changes` and `removals` | The game's object moved, changed or gone |

Places are world places in metres, as REDnode's Console or a pin gives them: `position` [x, y, z], `rotation` as a quaternion [x, y, z, w] (`[0, 0, 0, 1]` is unturned) and `scale`.

## 1. Add things of your own

A street corner with a lamp, sparks from a cable, and a crate V cannot walk through:

```json
{ "format": 1, "name": "Corner", "objects": [
  { "id": "lamp", "kind": "light",
    "transform": { "position": [-1392, 1273, 125.6], "rotation": [0, 0, 0, 1], "scale": [1, 1, 1] },
    "props": { "color": [255, 180, 120], "intensity": 300, "radius": 6 } },
  { "id": "sparks", "kind": "effect",
    "resource": "base\\fx\\environment\\sparks\\e_sparks_cable_electric_failure_small_02.effect",
    "transform": { "position": [-1393.5, 1274.5, 125.4], "rotation": [0, 0, 0, 1], "scale": [1, 1, 1] } },
  { "id": "crate", "kind": "mesh",
    "resource": "base\\environment\\decoration\\containers\\cargo\\cargo_crate\\cargo_crate_a.mesh",
    "transform": { "position": [-1393.6, 1271.6, 123.07], "rotation": [0, 0, 0, 1], "scale": [1, 1, 1] },
    "props": { "collision": "box" } }
] }
```

- `"collision": "box"` gives the crate an invisible box the size of its mesh, so V bumps into it and can climb on it. Without it, a baked mesh is only drawn.
- Other kinds: `particle`, `decal` (a decal material projected through the object's box: its `scale` is its size), `occluder`, `entity`, and `collision` for invisible walls and blocks of your own (boxes, spheres and capsules). The [README's Scene kinds](https://github.com/Edgemodders/REDbridge#scene-kinds) lists each kind's settings and defaults.

## 2. Copy what the game placed

A `copy` names something the game placed, and REDbridge places a copy of it at your transform, with every setting the game gave it:

```json
{ "id": "second-lamp", "kind": "copy",
  "from": { "sector": "base\\worlds\\03_night_city\\_compiled\\default\\exterior_-3_-14_2_0.streamingsector",
            "index": 15, "kind": "staticLightNode" },
  "transform": { "position": [-176, -855, 177], "rotation": [0, 0, 0, 1], "scale": [1, 1, 1] } }
```

- `sector` and `index` name the thing in the game ([Finding the game's things](#finding-the-games-things)). `kind` must match what is there, so a copy never takes the wrong object.
- For one copy of a repeated object (fences, bins, posts kept as one instanced mesh), add `"instance": 0` to say which copy's look to take.
- Entities, lights, sound emitters, particles, effects, decals and meshes can be copied. Collision cannot: give a copied mesh `"collision": "box"` instead.

## 3. Move or remove the game's own things

These go beside the scene, not in it. A scene may have no objects at all.

```json
"changes": [
  { "sector": "...\\interior_-22_19_1_1.streamingsector", "index": 90, "kind": "instancedDestructibleMeshNode",
    "instances": [{ "index": 0, "position": [-1395.19, 1276.25, 124.58] }] },
  { "sector": "...\\interior_-44_39_3_0.streamingsector", "index": 697, "kind": "cookedStaticMeshNode",
    "scale": [3, 3, 3] }
],
"removals": [
  { "sector": "...\\exterior_-23_18_0_0.streamingsector", "index": 2614, "kind": "cookedStaticMeshNode" },
  { "sector": "...\\exterior_-23_18_0_0.streamingsector", "index": 3232, "kind": "instancedMeshNode", "instances": [0] },
  { "sector": "...\\exterior_-23_18_0_0.streamingsector", "index": 3581, "kind": "cookedCollisionNode", "actors": [4] }
]
```

- A **change** moves, turns or scales a thing, or gives it another mesh, look (`appearance`) or, for a spawn point, another character (`record`). `instances` and `actors` move single copies or single collision shapes.
- A **removal** takes a thing away, or only some of its copies (`instances`) or collision shapes (`actors`). A removed door or device takes its far-away stand-in mesh with it.
- **Safe across game updates:** each change and removal is checked against the game's sector before anything is written, and one that does not match comes back refused with the reason. In the game, ArchiveXL applies them only while the sector is the one they were made for, so a game update that changes the sector turns them off rather than hitting the wrong thing.
- Every player who installs your mod gets these changes.

## 4. Roads, cables and ground (0.26.0)

- A **road** or a **cable** names one of the game's bendable pieces (a road piece, or a cable tube) and the points it runs through. REDbridge cuts the curve into whole pieces and bends each as the game bends its own. A road gets invisible collision along it, so V stands on it and cars drive on it.
- A **ground** (`terrain`) comes from a greyscale height picture: where it starts, how far apart its pixels are, and the heights black and white stand for. Its collision is what V walks on. Its `surface` is what is seen: the game's own ground material, with its layers (sandy soil, grass, asphalt, gravel, rock and more) painted by a picture each.
- **Traffic lanes** are a request of their own, `traffic.build`: new lanes for cars or people, joined to the game's own. They replace the game's whole traffic, so only one mod's lanes work at a time for now.

## Finding the game's things

Copies, changes and removals name a thing by its **sector** and its **index** in that sector. Two REDbridge requests find them:

| Request | Answers |
|---|---|
| `sector.find` | The sectors around a place |
| `sector.nodes` | A sector's things: index, kind, mesh or effect, place, the copies of a repeated object (`instances`) and a collision entry's shapes (`actors`) |

In the game, REDnode's world tools point at things directly: see REDnode's [world API](https://edgemodders.github.io/REDnode/world.html).

## Through an AI assistant

REDcode's connection for assistants carries the same requests as tools (`sector_find`, `sector_entries`, `sector_build`, in redcode-mcp 0.9.0 and later). In plain words:

> Bake a scene into my project with a warm street lamp and a crate V can't walk through, three metres in front of V's apartment door.

> Find the trash cans in the sector around this place, and remove the middle one.

The assistant looks the entries up, writes the scene, and tells you what was written and what was refused. It writes into your project only: you decide when to pack and install it.

## What has been seen in the game

On game 2.51, with REDbridge's own tests on 2026-12-15 and 2026-12-30 and EDGEbuilder's on 2026-12-22:

| Seen working | Not yet seen in the game |
|---|---|
| Particles, effects, decals, and lights (0.25.0) | Occluders (they draw nothing, so they cannot be judged by eye) |
| Invisible collision blocks, and meshes with a fitted collision box | Changes of a look (appearance) or a character (record) |
| Copies of a mesh, a destructible and an entity | |
| Removals: whole things, single copies, single collision shapes | |
| Changes: a single copy moved, a mesh scaled, a mesh given another mesh | |
| Roads, cables, traffic lanes and ground V walks on (0.26.0) | The ground's surface, what is seen (0.26.0) |

The [changelog](https://github.com/Edgemodders/REDbridge/blob/main/CHANGELOG.md) says what changed in each release.
