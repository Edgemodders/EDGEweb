---
title: Baking a scene into the world
nav_title: Baking
section: EDGEbuilder
order: 8
description: "Bake an EDGEbuilder scene into a mod: what baking is, what you need, the steps from scene to world, solid objects, people in a baked scene, draw distance (Seen from), changing and removing a bake, sharing it, bakes kept in the EDGE Library, and baking and editing removals from the command line."
reviewed: 2027-01-01
---

# Baking a scene <span class="y">into the world</span>

**Baking turns a scene into a mod.** Until you bake, your objects are previews: only you see them, only while EDGEbuilder runs, and V walks through them. After a bake they are part of Night City: solid, there without EDGEbuilder, and there for anyone who installs your mod.

How it works, in one line: the **Bake** tab writes your scene into a [REDcode](../redcode/) project as a **sector**, the game's own file format for one piece of the world. REDcode packs the project into a mod, and the game loads it at its next start.

| On this page | |
|---|---|
| [What you need to bake](#what-you-need-to-bake) | |
| [From scene to world](#from-scene-to-world) | The four steps, and the checks |
| [What a bake keeps, and what is solid](#what-a-bake-keeps-and-what-is-solid) | |
| [People in a baked scene](#people-in-a-baked-scene) | Spawning them from a script |
| [The Solid switch](#the-solid-switch) | Whether a mesh stops V |
| [Seen from](#seen-from) | How far away an object is drawn |
| [After a bake](#after-a-bake) | Changing, removing and renaming |
| [Sharing a baked scene](#sharing-a-baked-scene) | Giving your mod to others |
| [Try it](#try-it-solid-seen-from-and-taking-a-bake-out) | Solid, Seen from and taking a bake out |
| [Bakes in the Library](#bakes-in-the-library) | One bake for several projects |
| [Baking from the command line](#baking-from-the-command-line) | For scenes a program writes, with the game closed, and a scene's removals |

New to baking? [Your first scene](first-scene.html#10-bake-it-into-the-world) walks through one bake, step by step.

## What you need to bake

| You need | Why | Where |
|---|---|---|
| [REDcode](../redcode/), with a project open in VS Code | The bake is written into the project, and REDcode packs it into a mod. Any project will do, even a new empty one. With projects open in several VS Code windows, a **Project** row on the Bake tab lets you follow the window you used last or keep to one project (0.13.2, REDcode 0.10.15 or later) | [REDcode projects](../redcode/projects.html) |
| [REDbridge](../redbridge/) 0.12.1 or later; **0.16.0** or later for a scene that removes the game's doors; **0.25.0** or later for a scene that removes one copy of many, or collision pieces taken along (0.14.2) | It writes the baked files | EDGEdeck's **Get REDbridge** or **Update REDbridge** |
| [EDGEdeck](../edgedeck/) | REDcode's **Pack and Install** puts the mod in the game through it | [Install EDGEdeck](../edgedeck/install.html) |
| ArchiveXL, deployed in the game | A framework mod. The game reads a baked scene through it, so without it the bake never shows. Everyone who plays your mod needs it too | EDGEdeck's [Get the frameworks](../edgedeck/frameworks.html#getting-the-frameworks), or [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/4198) |

EDGEbuilder does not check for ArchiveXL. If a bake doesn't show in the game, look there first.

{% include shot.html src="/assets/shots/edgebuilder/scenes-bake.webp" caption="The Bake tab" shows="EDGEbuilder's Bake tab: the open scene and its object count, the REDcode project it bakes into, what the checks say, the Bake button, The last bake panel with what it wrote, and the list of the project's bakes." %}

## From scene to world

1. Open the project in REDcode, and the scene in EDGEbuilder.
2. On the **Bake** tab, check the top line: **Scene:** and the scene's name, with what it adds and removes at the right, such as **5 added, 2 removed** (from 0.14.0; hover the name for its file). The line under it names the project. Read the checks, then press **Bake**. The **The last bake** panel lists the files it wrote.
3. Quit the game. In REDcode, press **Pack and Install** (the rocket button). It packs the project and installs it through EDGEdeck.
4. Start the game and load a save.

**What you should see:** the objects in the world, with EDGEbuilder closed. On the Bake tab, the scene's line says **Its bake is in the game**.

Two things to know:

- **A bake comes in only at a game start.** Loading a save without restarting won't show it, and neither will REDcode's Pack and Play.
- **The first Pack and Install adds your project to EDGEdeck as a mod**, with the version `dev`. Later ones refresh that same mod. There is nothing to add or tick in EDGEdeck yourself.

### The checks

The Bake tab lists what it found before you bake. A red check stops the bake. The others are for you to read.

| The check says | Kind | What to do |
|---|---|---|
| No scene is open | Stops the bake | Open a scene, or make one, on the Library tab |
| The scene has nothing to bake yet | Stops the bake | Drop a mesh or an entity. People alone can't be baked |
| No REDcode project is open | Stops the bake | Open or make a project in REDcode, then press **Refresh** |
| No REDcode project can be seen: REDcode's REDnode package is not in the game | Stops the bake | See [Troubleshooting](troubleshooting.html#baking) |
| REDbridge is not ready | Stops the bake | Look at the pills at the top of the panel |
| Anyone playing this bake needs: and a mod's name | Warning | The scene uses that mod's files. Tell the people you share it with |
| A mesh has no collision data, so V walks through it | Warning | See [The Solid switch](#the-solid-switch) |
| This project has a bake with this name, from another scene | Warning | Baking replaces it. Rename your scene to keep both |
| REDbridge writes no solid meshes, or does not pass Seen from on | Warning | Your REDbridge is older than 0.12.1. Update it |
| An NPC is never baked | Note | People are left out of the bake. They still show while EDGEbuilder runs |
| A path is not baked | Note | Paths are data for other tools, which read them from the scene file. See [Paths](paths.html) (0.14.1) |
| So many of the game's own objects are removed | Note | The bake writes the removals for ArchiveXL. See [Doors and other things you removed](#doors-you-removed) |
| So many removals take several copies of a mesh at once | Note | The game placed those copies as one entry, and a removal takes the whole entry (0.14.1) |
| So many removals take only some copies of an entry (1 of 2) | Note | The bake removes just the copies you chose with the **Copies** row; the game kept them in view until then (0.14.2). See [One copy of many](doors.html#one-copy-of-many) |
| Taken along: so many parts at the same place, and so many collision pieces, which go only in the bake | Note | What the removals take along: lids, bins' contents, blockers, collision (0.14.2). See [What a removal takes along](doors.html#what-a-removal-takes-along) |
| REDbridge would remove whole entries where one copy or one collision piece is asked | Stops the bake | One copy and collision pieces need REDbridge 0.25.0 or later (0.14.2). Update REDbridge, then **Refresh** |
| This project has its own copy of a sector, which replaces the game's | Warning | ArchiveXL refuses the scene's removals in that sector. Remove them from the project's sector instead, or leave that sector out of the project |
| Removed meshes: from far off the game may still draw them | Note | The game's far views are merged meshes of many objects, which a removal can't change (0.14.1) |
| A removal was left out, not found after a game update | Warning | See [After a game update](doors.html#after-a-game-update) |
| So many meshes will stop V, bullets and cars | Note | Those meshes will be solid |
| A mesh gets one collision box of its size at the bake | Note | The scene asks for a collision box for that part (EDGEfab's buildings do), and the bake makes it: solid once baked (0.14.3). See [The Solid switch](#the-solid-switch) |
| REDbridge makes no fitted collision box | Warning | Your REDbridge is older than 0.25.0, so those parts stay walk-through. Update it (0.14.3) |
| So many meshes have no collision data, so they only draw | Note | V walks through them. A part asking for a collision box, or an entity with a collider, can stand in (0.14.3) |
| So many meshes are set not solid | Note | V will walk through those. See [The Solid switch](#the-solid-switch) |

### Packing as a REDmod

REDcode's setting `redcode.pack.redmod` is off by default, and most people can skip this. If you switched it on, the bake installs as a REDmod, and the game must start with `-modded`. EDGEdeck's **Run game** does that for you.

## What a bake keeps, and what is solid

**Collision data** is the invisible shape the game uses to stop V, bullets and cars. An object with it is **solid**. Many of the game's models have none, because the game never needed them to be solid.

| Object | In the baked world |
|---|---|
| **An entity** that is solid in the game, such as `crate_red.ent` | Solid, and keeps its look |
| **A mesh, Solid on** | Stops V, bullets, melee and cars, stays put and keeps its look. If you scaled it, the solid shape is scaled too. The mesh must have collision data |
| **A mesh, Solid off** | Only drawn: V, bullets and cars pass through |
| **A mesh from a mod** | Bakes too, and the Bake tab names the mod. If a player doesn't have that mod, the game doesn't crash: that object is missing, and the rest are there |
| **A person (NPC)** | Left out. The Bake tab says which |
| **A path** | Left out: a path is data for other tools. See [Paths](paths.html) |

**People walk through solid objects.** Solid stops V, bullets and cars, but the game's people don't look at collision: they follow walking routes and crowd lanes the game made ahead of time. A passing NPC walks straight through a solid crate standing on their route. Keep baked objects off pavements, doorways and the paths people use.

You can bake several scenes into one project. They can be far apart, indoors or in Dogtown.

## People in a baked scene

A bake never holds people. In your finished mod, someone has to spawn them, and that is a script: an [EDGEquest](../edgequest/) quest or any [REDnode](../rednode/) package. REDnode reads EDGEbuilder's scene files itself, so the people stand where you placed them, facing the way you turned them, in the look you picked. EDGEbuilder isn't needed for that, but REDnode is, for everyone who plays the mod.

How to lay out your scenes:

| Your people | Scenes | Why |
|---|---|---|
| Belong with the place, there whenever it is (a bar and its staff) | **One scene** with the props and the people | You place people against the props and see them together while you build. Bake it, and the script spawns only its people |
| Come and go on their own events (a meeting at night, guards after a quest step) | **A scene of props, and a scene for each group of people** | Each group is loaded and removed on its own event. Bake the props scene |
| Several setups of the same place (before and after a fight) | **One props scene, and a people scene for each setup** | The place stays baked; the script swaps the people |

The props come in from the bake when V gets near, as the game's own do. The people come in when the script loads them.

**Spawning only the people of a scene.** REDnode's `world.load` spawns every object in a scene, so loading a baked scene as it is would put each prop in the world twice. Read the scene and keep only its people:

```ts
const scene = JSON.parse(await fs.readFile(file, 'utf8'));
await world.load({ ...scene, objects: scene.objects.filter((o) => o.kind === 'npc') }, { name: 'alley_people', wait: false });
// later, on another event
await world.unload('alley_people');
```

`wait: false` lets the people load even when V is far away: they come in once V gets near. `world.unload` removes only what that load spawned, so the baked props stay. A people-only scene needs no filter: `world.load` it as it is. An option to do the filtering for you is [asked of REDnode](https://github.com/Edgemodders/REDnode/issues/49). [The world](../rednode/world.html#scenes-and-whats-near-v) has more on `world.load`.

For now the people stand friendly and idle. Walking, sitting and talking are for later tools.

## Doors you removed

A scene that removes some of the game's own doors bakes them too: the bake writes instructions for ArchiveXL to leave those doors out of the world, with the stand-in copies the game shows of them from afar. A scene can do nothing but remove things; its bake is then one small `.archive.xl` file and no objects. The Bake tab and the list of bakes say both numbers, **0 added, 2 removed**. See [Removing the game's doors](doors.html#baking-the-removals), with a walkthrough.

Meshes, decals and anything else you removed are baked the same way, without stand-ins: they have none. Before a bake, the Bake tab says when a removal takes several copies of a mesh at once, and that removed meshes may still show from far off. See [What a removal takes](doors.html#what-a-removal-takes).

From 0.14.2, a removal also bakes what it takes along (a lid, a bin's contents, a player blocker, things standing on it, and the object's collision pieces, also those in coarser sectors), and can bake one copy of a mesh the game placed as several. Collision pieces and single copies go only in a bake, and need REDbridge 0.25.0 or later. Before the bake, EDGEbuilder finds each part again, as it does the removal. See [What a removal takes along](doors.html#what-a-removal-takes-along) and [One copy of many](doors.html#one-copy-of-many).

A door the scene keeps open, closed or locked is **not** baked: the game's files cannot hold a door's state. See [Opening, closing and locking](doors.html#opening-closing-and-locking).

## The Solid switch

Select one mesh, several or a group on the **Scene** tab and switch **Solid when baked** on or off. New meshes start solid. Previews in the world are never solid, so you can walk through them while you build.

About 4 in 10 crate-sized meshes have no collision data, and those can't be made solid. The Scene tab says so under the switch: **No collision data, so this mesh can't be solid.** The Bake tab names them too. Use an entity that is already solid instead, such as `crate_red.ent`.

**A part that asks for a collision box.** Some scenes give a mesh a box of its own size for collision, whatever its file holds: an unseen solid part of a building [EDGEfab](../edgefab/) placed is one. The bake makes that box (with REDbridge 0.25.0 or later), so the part is solid once baked. From 0.14.3, the Scene tab shows the switch on and greyed, with **Solid: one box of the mesh's size, made at the bake.**, and the Bake tab says **A mesh gets one collision box of its size at the bake**. Before 0.14.3 it read "can't be solid", which wasn't so.

With several meshes selected, the line under the switch counts them, for example **3 of 4 solid.** The switch acts on all of them.

{% include shot.html src="/assets/shots/edgebuilder/scenes-solid.webp" caption="The Solid switch" shows="The Selected Object panel for one mesh with Solid when baked switched off and the line under it saying No collision data, so this mesh can't be solid., with the switch's tooltip open." %}

## Seen from

**Seen from** is an object's draw distance: how many metres away the game still shows it, once baked. Set it in the **Seen from, m** field on the Scene tab, for one object, several or a group.

| The field | Means |
|---|---|
| Empty | The game goes by the object's size: 40 m for small things, up to 400 m for big ones. The field's grey hint shows the distance, for example **40 by size** |
| A number, from 5 to 2000 | The object is drawn from that many metres away. A crate set to 120 shows from 120 m |
| **mixed** as the hint | Several objects are selected, with different distances |

Type the metres and press **Enter**. To go back to the distance by size, empty the field and press **Enter**.

A larger distance makes the game draw more at once, which can lower the frame rate in a busy scene. Previews are not affected: they are seen from any distance.

On frame rate: in the tests, 200 baked crates in one place made no measurable difference to the frame rate. As previews, the same 200 cost about 6 frames per second.

{% include shot.html src="/assets/shots/edgebuilder/scenes-seen-from.webp" caption="Seen from" shows="The Selected Object panel with a group of crates selected and Seen from, m reading 120, the message line saying 4 objects: seen from 120 m once baked." %}

## After a bake

**A baked object can't be moved in the game.** You move its preview, then bake again. While a scene's bake is in the game, EDGEbuilder places no previews for it, so that no object is there twice. The Bake tab says **Its bake is in the game**.

To change a baked scene:

1. On the Scene tab, press **Rebuild previews**. The previews come back. Each object is now there twice, the baked one and its preview, so it may flicker. Drag a preview away and the baked object stays behind.
2. Make your changes. The Bake tab says **The scene changed since: bake again to bring it in.**
3. Press **Bake**, quit, **Pack and Install** in REDcode, and start the game. The objects are in their new places, with no copies at the old ones.

| To | Do | Good to know |
|---|---|---|
| Take a bake out | On the Bake tab, press the trash icon beside it in the list titled **Bakes for** and your project's name, then **Yes**. Then Pack and Install, and restart | Removing a bake does not harm your save games. The scene stays. If it is still open, its objects show as previews again: press **Close** on the Scene tab to take those away |
| Rename a baked scene | Rename it, bake again, and take the old bake out | A bake is named after its scene, so the existing bake keeps the old name. If you leave both, the objects are in the world twice. EDGEbuilder warns you before it renames |

## Sharing a baked scene

A baked scene is part of your REDcode project's mod, so you share it the way you share any REDcode mod:

1. In REDcode, press **Pack**.
2. Zip what is inside the project's `packed` folder.
3. Give people the zip. They install it with a mod manager such as EDGEdeck or Vortex.

REDcode's [Sharing your mod](../redcode/pack-install.html#sharing-your-mod) has the steps in full.

Tell the people who install it what the mod needs:

| They need | Why |
|---|---|
| ArchiveXL, and RED4ext | The game reads a baked scene through ArchiveXL |
| Every mod named under **Anyone playing this bake needs:** | Your scene uses those mods' models. Without the mod, those objects are missing |

They don't need EDGEbuilder, REDnode or REDbridge.

## Try it: Solid, Seen from and taking a bake out

1. Open a scene with a few meshes, and the REDcode project to bake into.
2. On the Scene tab, select one mesh and switch **Solid when baked** off.
3. Select a group, type `80` in **Seen from, m** and press **Enter**. The message says the objects will be seen from 80 m once baked.
4. Open the **Bake** tab and read the checks. One says a mesh is set not solid. Press **Bake**.
5. Quit, **Pack and Install** in REDcode, start the game: V walks through the one mesh and bumps into the rest.
6. To take the bake out again: on the Bake tab, press the trash icon beside it in the **Bakes for** list, then **Yes**. Quit, **Pack and Install** again, and start. The objects are gone from the world, and the scene is still in the Library.

## Bakes in the Library

Say you have built three street corners and want them in two different mods. Bake them once into the [EDGE Library](../library.html), then include that bake in each project.

A **Library bake** lives in the Library beside your scenes, instead of in one project.

- Making one needs no REDcode project.
- It can hold several scenes. Each scene is baked as its own piece of the world, so the game loads it only when V is near it.
- It has a **version**. Each time the bake changes, its version goes up by one, so a project can tell that its copy is out of date.

On disk, a Library bake is a folder named `<name>.bake`. The Library tab's tree shows it with a **bake** tag, how many scenes it holds and its version, for example `2 scenes · v2`. Pick it, and the **Selected Scene** panel says where it is and whether the open project has it, and lists its scenes.

| Button | Does |
|---|---|
| **Bake into Library** | With a scene picked: bakes it into a new Library bake in the same folder. The bake is named by the **Name** field, or after the scene if Name is empty |
| **Include in project** | Copies the bake's files into the REDcode project open in VS Code. The scenes stay in the Library, which is still where you edit them. When the project has an older version, the button reads **Update in project to v3** (or whichever version is newest) |
| **Add open scene** | Bakes the open scene into this bake, as one more scene. The version goes up |
| **Bake again** | Bakes each of its scenes as it is now. The version goes up |
| **Delete** | Deletes the bake from the Library, after asking. The scenes stay, and so do copies already in projects |
| The trash icon by a scene | Takes that scene out of the bake, after asking. The version goes up. The scene itself stays |

After **Include in project**, do as for any bake: Pack and Install in REDcode, and restart the game.

In a project that includes a Library bake, the Bake tab shows where each scene came from, for example **from Kabuki Bakes v2**. Three rules:

- **Updating.** When the Library has a newer version, the Bake tab offers **Update to v3**. If a scene was taken out of the Library bake since, the update takes it out of the project too.
- **No doubles.** **Include in project** stops when the project already has its own bake of one of the same scenes, because the two would overwrite each other. Take that bake out on the Bake tab first.
- **Making a scene the project's own.** If you bake one of those scenes with **Bake** on the Bake tab, it becomes the project's own bake and no longer follows the Library.

The project notes where the files came from in `source\library.json`, a file every EDGE tool shares.

Tags in the tree and the Selected Scene panel tell you about a Library bake:

| Tag | Means | Do this |
|---|---|---|
| **stale** | A scene changed since the bake | Press **Bake again** |
| **scene missing** | A scene in the bake was moved or deleted. The bake still works, and **Bake again** keeps that scene as it was baked | Put the scene back, or take it out with its trash icon |
| **collides** | Another Library bake holds the same scene. With both in one game, its objects would be there twice. The Selected Scene panel says which bake | Take the scene out of one of the two bakes |
| **in project** | The open REDcode project includes it | |
| **in game** | The game loaded it at its last start | |

{% include shot.html src="/assets/shots/edgebuilder/scenes-library-bake.webp" caption="A bake in the Library" shows="The Library tab: the tree with Kabuki Bakes tagged bake and in project, 2 scenes · v2, beside its scenes, and the Selected Scene panel with its place, version and two scenes, each with a trash icon, and Include in project, Add open scene, Bake again and Delete." %}

### Try it: a bake in the Library

1. On the Library tab, pick a scene with a few objects, type `My Bakes` in **Name** and press **Bake into Library**. **My Bakes** shows in the tree, tagged **bake**, with `1 scene · v1`.
2. Open a second scene, pick **My Bakes** and press **Add open scene**. It now holds 2 scenes, at version 2.
3. Open the REDcode project, pick **My Bakes** and press **Include in project**. On the Bake tab, both scenes show **from My Bakes v2**.
4. Quit, **Pack and Install** in REDcode, and start: both scenes are in the world.
5. Move one object in one of the scenes. **My Bakes** is tagged **stale**. Press **Bake again**: version 3. On the Bake tab, press **Update to v3**, then Pack and Install again.

## Baking from the command line

This part is for scenes a program writes, such as a map generator, and for anyone who wants to check or bake a scene file with the game closed. From 0.14.0, EDGEbuilder has a command line, `cli.mjs`, in its package folder: `red4ext\plugins\REDnode\apps\edgebuilder\` in your game folder, or in the release zip. It runs with [Node.js](https://nodejs.org/), and needs REDbridge and the game's files on disk, which it finds as EDGEbuilder does.

In a terminal, in your game folder's `red4ext\plugins\REDnode\apps` folder:

```
node edgebuilder/cli.mjs check my_scene.scene.json
node edgebuilder/cli.mjs bake my_scene.scene.json --out build/my_scene --pack
```

| Command or option | Does |
|---|---|
| `check <scene>` | Checks the scene file as the Bake tab does, and more: its format, missing files, appearances a mesh doesn't have, objects placed twice in the same spot. Writes nothing |
| `bake <scene> --out <folder>` | Checks, then bakes into a plain folder laid out like a project |
| `bake <scene> --project <path>` | Bakes into a REDcode or WolvenKit project, exactly as the Bake tab does |
| `--pack` | With `--out`: also packs the bake, so the folder's `packed` part is a mod, ready for a mod manager such as EDGEdeck |
| `--dry-run` | Does everything but write, and lists what a bake would write |
| `--json` | Prints one report as JSON, for a program to read: what was left out and why, what is wrong, what was written |

From 0.14.2, `bake` stops with an error when the scene removes one copy of many, or collision pieces, and REDbridge is older than 0.25.0 (an older one would remove whole entries). With `--project`, it warns when the project has its own copy of a sector the scene removes from, since ArchiveXL then refuses those removals.

### Removals from the command line

From 0.14.2, the command line can also edit a scene's removals of the game's own objects, by the same rules as the **Selected Node** panel: what lies at the object's place is taken along, and one copy of many can be chosen. It is made for [REDcode's sector view](../redcode/sectors.html), which names entries from its own view of the game's files, but anyone can run it.

```
node edgebuilder/cli.mjs removals list --scene my_scene.scene.json
node edgebuilder/cli.mjs removals add  --scene my_scene.scene.json --sector <sector path> --entry 2614
node edgebuilder/cli.mjs removals drop --scene my_scene.scene.json --sector <sector path> --entry 2614
```

| Command | Does |
|---|---|
| `removals list` | Lists the scene's removals, all or in one sector (`--sector`), and which kinds of the game's objects can be removed. Needs nothing else |
| `removals add` | Removes an entry, with what lies at its place (a lid, a bin's contents, its collision pieces), as Selected Node does. `--alone` takes the entry by itself. `--copy <n>` removes one copy of many (counting from 0, so the panel's copy **1** is `--copy 0`), and joins an earlier removal of other copies. Makes the scene file when it isn't there. Needs REDbridge, and takes `--archive`, `--root`, `--bridge` and `--game` as `bake` does |
| `removals drop` | Takes a removal out of the scene. `--copy <n>` takes out one copy and keeps the others |

Add `--json` for one report a program can read. A kind EDGEbuilder doesn't remove, such as a stand-in or a collision piece on its own, is refused with the reason. If the same scene is open in EDGEbuilder in the game, the game's changes win at its next save, so close it there first. Every option and the report's fields: [`removals`](https://edgemodders.github.io/EDGEbuilder/generated-scenes.html#removals-2026-12-30-15-for-redcodes-sector-view), in EDGEbuilder's docs.

A scene a program writes can say which program wrote it (`generator`), and carry the program's own data on each object (`meta`). EDGEbuilder keeps both when you open and save the scene in the game, copies `meta` to a duplicate, and never bakes them.

Every option, the report and each error and warning: [Generated scenes](https://edgemodders.github.io/EDGEbuilder/generated-scenes.html), in EDGEbuilder's docs. The scene format, with a JSON Schema for each version and the rules for how the format may change: [Scene format](https://edgemodders.github.io/EDGEbuilder/scene.html).
