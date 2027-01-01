---
title: EDGEbuilder
nav_title: Overview
section: EDGEbuilder
order: 0
description: "EDGEbuilder, a world builder that runs inside Cyberpunk 2077: place objects and people, arrange them into scenes, and bake scenes into the world. What it does, what it needs, and where to start."
reviewed: 2027-01-01
---

# EDGE<span class="y">builder</span>

EDGEbuilder is a world builder for Cyberpunk 2077 that runs inside the game. You search the game's own 3D models and people, and your mods', drop one into the world in front of you, and move, turn and scale it until it sits right. You save your work as named scenes, and you can bake a scene into a mod, so the objects are part of Night City for anyone who installs it.

{% include shot.html src="/assets/shots/edgebuilder/overview.webp" caption="EDGEbuilder in the game" shows="The game with Edit on: a cargo crate selected with its gizmo (red, green and blue arrows and a yellow ring), the EDGEbuilder panel on the right with its six tabs (Assets, Scene, Library, Bake, Settings, About) and the Assets tab open, and the help line at the bottom centre." %}

**New here?** Read this page, then [Install and set up](install.html), then build [your first scene](first-scene.html). The first scene takes about 20 minutes. You don't need to code.

**In the game**, the book left of EDGEbuilder's **Edit** switch opens this wiki's page about the tab you are on, in a drawer beside the game, and each drawer has a book for its own page (0.14.1). See [The wiki in the game](settings.html#the-wiki-in-the-game).

## What it's for

Night City is built from hundreds of thousands of pieces: crates, signs, lamps, vending machines, walls. Adding your own furniture to an apartment, a barricade to a street or props for a photo has always meant guessing coordinates in a file, or learning a separate 3D tool, then starting the game to see whether it worked.

EDGEbuilder lets you do it where you can see it: in the game, with the real lighting, from any angle.

| You want to | You do this | Read |
|---|---|---|
| Find something to place | Search the game's models, the game's people, and the models in your mods, see them in 3D, or walk the game's folders in the Explorer | [Browsing and dropping](browsing.html) |
| Place a model of your own | Import a GLB from Blender, a store or an AI model maker into the game | [Importing a model](importing.html) |
| Put it in the world | Pick it and drop it where you look, or where you click | [Browsing and dropping](browsing.html#drop-it) |
| Get it exactly right | Move, turn and scale it with the mouse, with keys or with typed numbers | [Positioning objects](positioning.html) |
| See it from anywhere | Fly a camera of EDGEbuilder's own, while V stays put | [The camera and builder mode](camera.html) |
| Build something bigger | Select several objects, group them, copy and paste them, undo | [Arranging a scene](arranging.html) |
| Plan a camera move | Lay out a path of points for a camera or another tool to follow, and fly along it | [Paths](paths.html) |
| Keep your work | Save it as a named scene, and open it again later | [Scenes and the Library](scenes.html) |
| Open up a doorway | Remove one of the game's own doors, see it at once, and bake the removal into your mod | [Removing the game's doors](doors.html) |
| Clean up a wall | Remove graffiti, posters and stains the game painted on, live and in a bake | [Decals](doors.html#decals) |
| Clear a spot | Remove a prop the game placed with everything that belongs to it (a lid, what is in it or on it, its collision), or one trash can out of a row | [What a removal takes along](doors.html#what-a-removal-takes-along) |
| Hold a door open, or shut | Open, close or lock one of the game's doors, kept while your scene is open | [Opening, closing and locking](doors.html#opening-closing-and-locking) |
| Find what the game placed | Pick any mesh under the cursor, see whether it is solid, and drop a copy of it into your scene. Or list the entries of a streaming sector, and pick, fly to, pin, hide or remove one, or open its sector in REDcode | [Pick under the cursor](doors.html#pick-under-the-cursor), [Sectors](sectors.html) |
| Make it part of the game | Bake the scene into a mod | [Baking](baking.html) |
| Bake a scene a program wrote | Check and bake a scene file from the command line, with the game closed | [Baking from the command line](baking.html#baking-from-the-command-line) |

Two words you will meet on every page:

- A **preview** is an object you placed that is not baked yet. Only you see it, and only while EDGEbuilder is running. Loading a save removes previews from the world, but your scene remembers them, and EDGEbuilder puts them back a moment later.
- To **bake** a scene is to turn it into a mod. After a bake, the objects are in the world without EDGEbuilder, and for anyone who installs the mod.

## Why you'd want it

- **Build where you see it.** Place objects in the running game, in its own lighting, instead of guessing coordinates in a file.
- **The game's own models, with nothing to download.** EDGEbuilder reads a list of about 31,500 models from your own game files, in a few seconds, and about 6,600 of the game's people.
- **Your mods' models too.** The models in your installed mods are listed beside the game's, tagged with the mod they come from.
- **See it before you drop it.** Search results as small 3D pictures, an Explorer of the game's own folders, and the object's own outline under the cursor where a click would drop it.
- **Your own models.** Import a textured GLB and it is a prop in the running game a few minutes later, ready to drop. Change it, import it again, and every placed copy changes.
- **Precise placement.** Drag with the mouse, use the keys G, R and S, or type exact numbers. Snap to steps, and drop an object onto the floor.
- **A free camera that leaves V alone.** Fly anywhere to place objects from any angle. V stays where V stood.
- **Arrange like a 3D program.** Select several objects, group them, duplicate, copy and paste, and undo the last 100 changes.
- **Nothing is lost.** A scene is saved after every change, and opens again the next time you play.
- **Take things away too.** Remove the game's own doors, painted-on ones included, and see the doorway open at once. Graffiti, posters, breakable pieces and bent walls go the same way. A removal takes along what belongs to the thing, a lid, a bin's contents, its collision, and can take one copy out of a row. Restore or Undo brings them back.
- **Doors that do what your scene needs.** Keep a door open, closed or locked while your scene is open.
- **See what a place is made of.** Pick anything the game placed with the mouse, see whether it is solid and has collision data, and drop a copy into your scene. Or list everything one piece of the world places, and pick, fly to, pin, hide or remove any of it.
- **Paths for other tools.** Lay out a camera move in the world, point by point, and try it with Fly along. Other tools, EDGEdirector first, read it from your scene.
- **Help where you build.** The wiki opens inside the game, at the page about the tab or drawer you are using.
- **A real mod at the end.** A baked scene works with EDGEbuilder closed or uninstalled.

## What you need, in short

| To | You need |
|---|---|
| Place and arrange objects | Cyberpunk 2077 version 2.5 or 2.51 on PC, [REDnode](../rednode/) 0.81.0 or later (0.97.0 or later on 2.51), Codeware and [REDbridge](../redbridge/) |
| Bake a scene into a mod, or import a model | Also [REDcode](../redcode/) and [EDGEdeck](../edgedeck/), which run in VS Code (a free code editor), and ArchiveXL. Baking removed doors needs REDbridge 0.16.0 or later, and baking one copy of many or collision pieces 0.25.0 or later |

[Install and set up](install.html) has the full list, with versions and links.

## Status

**Released, as a public preview.** The latest is EDGEbuilder 0.14.3 (2027-01-01), for game 2.5 and 2.51, on [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/36627) and [GitHub](https://github.com/Edgemodders/EDGEbuilder/releases). Everything on these pages passed its test in the game, unless a page says otherwise.

| | |
|---|---|
| **Works today** | Meshes and entities from the game, your mods and your REDcode project. People (NPCs). The editor camera. Groups, copy and paste, undo. Named scenes, with an id other tools find them by, and Delete. Paths, with Fly along. Baking into a REDcode project, with solid meshes and a draw distance for each object. Bakes kept in the EDGE Library. Importing your own 3D model. Removing the game's own doors, meshes, decals and destruction nodes, live and baked, found again after a game update, with what belongs to them (a lid, a bin's contents, things standing on them, their collision) and one copy of many in a bake. Opening, closing and locking doors while a scene is open. World > Sectors, pins, Look At and Open in REDcode. Choosing between several open REDcode projects. Previews in 3D and the Explorer. Pick under the cursor, with Solid and Collision data, and Drop a copy. The wiki inside the game. A command line that checks and bakes a scene file with the game closed, and lists, adds and drops its removals, and a JSON Schema for each scene format |
| **Not baked yet** | People and paths. People show while EDGEbuilder is running; paths are data for other tools. A bake leaves both out |
| **A first probe** | Tools: another REDnode package can add a tool in a drawer of EDGEbuilder's. For tool makers; a Tools tab comes later |
| **Coming next** | Places for quests (spots, trigger areas and map markers a quest can use). Then, for big scenes a program writes, the level of detail a baked object is drawn at, and collision boxes. Then lights and the rest of the game's kinds of object |
| **Planned, not started** | Importing a model again each time you save it (Watch). Placing lights, decals, effects and sounds. Favourites and prefabs. Working on a scene in REDcode with the game closed |

EDGEbuilder is inspired by World Builder by keanuWheeze, a Cyber Engine Tweaks mod that showed a world editor can live inside the running game. EDGEbuilder is its own design and uses none of World Builder's code, files or data.

## How it fits into EDGE

EDGEbuilder is an add-on that [REDnode](../rednode/) runs inside the game. REDnode calls such an add-on a [package](../glossary.html#package). The other EDGE tools each do one job for it:

| Toolkit | What it does for EDGEbuilder |
|---|---|
| [REDnode](../rednode/) | Runs it. Draws the editor over the game, and places, moves and removes the objects |
| [REDbridge](../redbridge/) | Reads the game's files, and your mods', to build the list of models. Writes the files of a bake |
| [EDGEdeck](../edgedeck/) | Installs EDGEbuilder from its zip. Later it also installs the mod that holds your baked scenes |
| [REDcode](../redcode/) | Holds the project your bakes go into and packs it into a mod. The project's own models are listed in EDGEbuilder too. Its sector view opens a sector EDGEbuilder points at, and sends a thing you pick there to EDGEbuilder's camera |
| [EDGEfab](../edgefab/) | Its core, inside EDGEbuilder, prepares a model you import. Props you make with EDGEfab can be imported from its Desk |

## In this section

| Page | |
|---|---|
| [Install and set up](install.html) | What you need, installing, allowing its permissions, the three status pills |
| [Your first scene](first-scene.html) | A walk through from start to finish: make a scene, drop and stack crates, group and copy them, undo, bake them into the world |
| [Browsing and dropping](browsing.html) | Meshes, entities and people, search, Previews in 3D, the Explorer, your mods and project, appearances, dropping |
| [Importing a model](importing.html) | A GLB or an EDGEfab prop into your project and the game: what you need, the Import box, the wait, importing again |
| [Positioning objects](positioning.html) | The Edit switch, the gizmo, G R S, typed numbers, snapping, drop to floor |
| [The camera and builder mode](camera.html) | Flying the editor camera, orbit, pan, frame, the hidden HUD and other windows |
| [Arranging a scene](arranging.html) | Several objects at once, groups, duplicate, copy, cut and paste, undo and redo |
| [Paths](paths.html) | Paths for a camera or another tool: New path, P and Shift+P, corners, Fly along, and how other tools read them |
| [Scenes and the Library](scenes.html) | Previews and scenes, where scenes are kept, the Scene tab, Bring V, the Library tab, its drawer and filter, deleting a scene, the Objects drawer |
| [Removing the game's doors](doors.html) | The World tab, picking a door, Pick under the cursor and Show tooltip, decals, pins and Look At, Remove from world, what a removal takes along, one copy of many, Restore, stand-ins, baking the removals, and opening, closing and locking, with walkthroughs |
| [Sectors](sectors.html) | World > Sectors: finding the game's streaming sectors, the Sector drawer, picking, pinning, hiding and removing an entry, Open in REDcode |
| [Remove Doors](remove-doors.html) | A small REDnode app of its own, beside EDGEbuilder: remove doors near V while you play, no REDbridge or project needed |
| [Baking](baking.html) | Turning a scene into a mod: what you need, solid objects, draw distance, sharing, bakes in the Library, the command line and its removals |
| [Settings and keys](settings.html) | Every tab, setting, key and mouse control, and the wiki in the game. In the game, the About tab is a one-page quickstart |
| [Troubleshooting](troubleshooting.html) | What to do when something goes wrong |

## Reference

- [EDGEbuilder docs](https://edgemodders.github.io/EDGEbuilder/): the design, and the result of each test in the game
- [Changelog](https://edgemodders.github.io/EDGEbuilder/changelog.html): what changed in each release
- [Scene format](https://edgemodders.github.io/EDGEbuilder/scene.html), for mod makers, with a JSON Schema for each version
- [Generated scenes](https://edgemodders.github.io/EDGEbuilder/generated-scenes.html): the command line, for scenes a program writes
- [Source and issues](https://github.com/Edgemodders/EDGEbuilder)
