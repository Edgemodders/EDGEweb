---
title: EDGEmap
nav_title: Overview
section: EDGEmap
order: 0
description: "EDGEmap, map making for Cyberpunk 2077 in VS Code: make a new city for the game's map screen from 3D models, markers, districts and gangs, and bake it into a mod."
reviewed: 2026-12-13
---

# EDGE<span class="y">map</span>

EDGEmap is a map making tool for Cyberpunk 2077. You make a **map**: a new city for the game's map screen, built from 3D models, with its own markers, districts and gangs. One button turns it into a mod. In the game, the hub's MAP cell then reads MAPS, with your map beside Night City's.

You don't write code for any of this.

**EDGEmap 0.2.0 is the first release** (2026-12-13), tested on game 2.51. It has the map editor and Add to Project. Laying roads and placing buildings in the editor, and an in-game app, come later.

## What it's for

| You want to | EDGEmap gives you |
|---|---|
| Show a new city on the game's map screen | A map editor, and a bake that makes the mod |
| Give the city districts, gangs and places to go | Markers of the game's own kinds, districts you draw, gangs with icons |
| Let V travel to a place you built | A map can have a place in the world, with fast travel to it |
| See a finished map first | The Hong Kong starter, fetched with one command |

## What it can do

- **The map editor.** A map opens on an empty plane the size of the game's map. Load GLB models and they are drawn in the game map's look: pink buildings, teal roads, dark terrain and water. A map is one file, `<name>.edgemap.json`, with undo, redo and save as in any VS Code editor.
- **Markers.** Pick a kind (fast travel point, vendor, quest and the rest, in the game's own filter groups), click the map to place it, drag it to move it.
- **Districts.** Draw an outline from above, then name it, colour it and give it an icon.
- **Gangs and factions.** Each has a name and an icon, and is listed in the districts it operates in.
- **Add to Project.** Bakes the map into a WolvenKit project, ready to pack and deploy.
- **A place V can stand.** A map has a place in the world. With **V can stand in this place** on, V's marker shows on the map while V is there, and a fast travel marker takes V to it.
- **The Project view.** What the open mod project holds for EDGEmap: each map, and the files Add to Project wrote for it.
- **For AI assistants.** An MCP server, `@edgemodders/edgemap-mcp` on npm, lets an assistant read and change a map, draw its icons and run Add to Project.

## Install it

In VS Code, open the Extensions view, search for **EDGEmap** and install it. It is on the VS Code Marketplace and on Open VSX. It is not a game mod: do not install it with Vortex.

| It needs | For |
|---|---|
| VS Code 1.90 or later | The editor |
| REDbridge, which [REDcode](../redcode/) or [EDGEdeck](../edgedeck/) fetch by themselves, and the game installed | Add to Project |
| redscript, Codeware and TweakXL in the game | A baked map |

## Your first map

1. Click the EDGEmap icon in the activity bar, then **New Map** in the Maps view. Give it a name and a place to keep it.
2. Press **Load model** and pick your GLB files. The view frames them.
3. Press **Marker**, pick a kind, and click the map where it goes. Change its name in Properties.
4. Press **District**, click the corners of an area, and click the first corner again to close it. Name it in Properties.
5. In the district's sheet, press **Add a gang...** and type a new gang's name.
6. Save.

To start from a finished map: in the Maps view's menu, **Open the Hong Kong Starter**. It fetches the Hong Kong map's project (about 32 MB) into a folder you choose and opens it. Its models are made from OpenStreetMap data and are under the Open Database License.

## Into the game

1. Press **Add to Project**. For a map kept outside a mod project, EDGEmap asks whether to move the map's file into the project.
2. After about a minute a message says what was written. **Show the Details** lists every file.
3. Pack the project with REDcode's Pack, or WolvenKit, and deploy it with [EDGEdeck](../edgedeck/).
4. In the game, open the hub: the MAP cell reads MAPS, with your map's button beside NIGHT CITY.

| Good to know | |
|---|---|
| One map mod at a time | A baked map replaces the game's menu list to add its screen, so two map mods clash for now |
| A place V can stand needs ground | A fast travel marker sends V to the marker's place. Without ground there, V falls and the game puts V back. For ground a mod spawns while the game runs, switch on **The ground is spawned by a mod**: the marker then waits for it and shows a message otherwise |

## Reference

- [EDGEmap's docs](https://edgemodders.github.io/EDGEmap/): the design and every test.
- [Source and issues](https://github.com/Edgemodders/EDGEmap).
- [The Hong Kong mod](https://github.com/Edgemodders/HongKong): the first map made with EDGEmap.
