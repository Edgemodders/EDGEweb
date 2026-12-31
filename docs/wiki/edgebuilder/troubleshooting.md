---
title: Troubleshooting EDGEbuilder
nav_title: Troubleshooting
section: EDGEbuilder
order: 10
description: "What to do when EDGEbuilder's pills are red, REDbridge is missing, a search or a drop fails, keys do nothing, the camera is stuck, previews are missing, a pick or a removal goes wrong, or a bake doesn't show, isn't solid or pops in."
reviewed: 2026-12-31
---

# Troubleshooting <span class="y">EDGEbuilder</span>

Find the part where you are stuck, then what you see in the left column. If it isn't here, the [last section](#anything-else) says where to look and where to ask.

| Where you are stuck | |
|---|---|
| [Setting up and the three pills](#setting-up-and-the-three-pills) | EDGEbuilder is missing, or a pill isn't green |
| [Finding assets](#finding-assets) | Search, mods, the project |
| [Dropping](#dropping) | A drop fails or lands wrong |
| [Keys and mouse](#keys-and-mouse) | A key or a click does nothing |
| [The camera and the HUD](#the-camera-and-the-hud) | A stuck view, a missing HUD, other windows |
| [Scenes and previews](#scenes-and-previews) | Objects gone, or not in world |
| [People](#people) | NPCs |
| [Importing a model](#importing-a-model) | Import is off, or the prop isn't in the game |
| [Removing doors and other objects](#removing-doors) | Picking, removing, decals, a game update |
| [Baking](#baking) | The Bake tab, a bake that doesn't show, isn't solid or pops in |
| [Anything else](#anything-else) | The logs, and where to ask |

**Start with the pills.** The three pills at the top of the panel say what's wrong most of the time. Hover one that isn't green for the reason.

## Setting up and the three pills

| You see | Do this |
|---|---|
| EDGEbuilder isn't in the launcher | A new package is listed only in the Mod Manager. Press **F10**, open the launcher, switch on **Mod Manager**, click **EDGEbuilder**, and switch it on and **Pin to launcher** on. See [Open it and allow its permissions](install.html#3-open-it-and-allow-its-permissions) |
| EDGEbuilder isn't in the Mod Manager either | It isn't in the game folder. In EDGEdeck, check that EDGEbuilder is ticked and deployed. See [Install EDGEbuilder](install.html#2-install-edgebuilder) |
| The Mod Manager says EDGEbuilder needs a newer REDnode | EDGEbuilder 0.14.2 needs REDnode 0.81.0 or later, and 0.97.0 or later on game 2.51. Update REDnode. See [What you need](install.html#what-you-need) |
| First pill: **No game** | REDnode isn't connected to a running game. Searching still works, dropping doesn't. Start the game with REDnode deployed |
| First pill: **Load a save** | EDGEbuilder works in the world, not in the main menu. Load a save |
| First pill: **Needs Codeware 1.14+** | Add Codeware to EDGEdeck, deploy, and start the game again. In REDnode's Mod Manager, EDGEbuilder's **Requires** line shows a tick when it's right |
| Second pill: **Allow REDbridge (hover)** | You haven't allowed EDGEbuilder to use REDbridge. In the Mod Manager, click **EDGEbuilder**, and under **Permissions** switch **Allowed** on for the REDbridge line. EDGEbuilder looks again every five seconds |
| Second pill: **No REDbridge** | None was found on this PC. In EDGEdeck, press **Get REDbridge** in the Set up group. See [Get the frameworks and REDbridge](install.html#1-get-the-frameworks-and-redbridge) |
| Second pill: **REDbridge failed** | Hover the pill to see the error it reported. Press **Restart REDbridge** on the Settings tab. If you typed a path in **REDbridge.exe**, empty it and press **Save and restart REDbridge**. If the error says the game folder wasn't found, type it in **Game folder**. For more, see [REDbridge's troubleshooting](../redbridge/troubleshooting.html) |
| Third pill: **No index** or **Index failed** | The list of models needs REDbridge. Fix the second pill first, then press **Rebuild asset index** on the Settings tab |

## Finding assets

| You see | Do this |
|---|---|
| The list is empty before I type | That is on purpose from 0.14.0: type a name. **Mods** and **Project** still list everything they hold, and the [Explorer](browsing.html#the-explorer) shows the game's folders without a search |
| Search finds nothing | Check the third pill (see above). Then check the two rows of tabs: **Game** hides your mods' files, **Mods** hides the game's, and **Meshes**, **Entities** or **NPCs** hide the other kinds. Click **All** and **Everywhere** |
| A light, a decal or a sound isn't listed | Only meshes, entities and people can be placed today. The other kinds are planned |
| The **Mods** tab doesn't list my mod | EDGEbuilder reads the archives in the game's `archive\pc\mod` folder and REDmod's `mods\<name>\archives`. A mod in EDGEdeck counts once it's deployed. Only meshes and entities are listed, so a mod that changes only textures or items has nothing to show |
| **No REDcode project open**, though one is | See [The Bake tab doesn't see my REDcode project](#the-bake-tab-doesnt-see-my-redcode-project): the cause is the same |
| A mod's model has no size or appearances | Your REDbridge is older than 0.12.0, most likely a copy another tool fetched a while ago. Update it: EDGEdeck's **Update REDbridge**, or **Update REDbridge** in REDnode's Mod Manager |
| An entity has no size, and its selection box is a 1 m cube | Many entities have no size in the game's own files. They drop and move as usual |
| My project's file shows the game's version, or doesn't show | A project file is in the game only once the project is packed and loaded. Press **Pack and Play** in REDcode. See [Files from your project](browsing.html#files-from-your-project) |

## Dropping

The message line under the pills says why a drop failed:

| Message | Do this |
|---|---|
| "Not connected to the game..." | Start the game with REDnode, then load a save |
| "Load a save first." | Load a save |
| "The world is not ready yet; try again in a moment." | Wait a moment after a save loads, and try again |
| "No scene is open: open one or make one on the Library tab." | You closed the scene. Open one, or make a new one, on the Library tab. From 0.14.1 the Drop buttons are greyed out while no scene is open, and their tooltip says so |
| "Drop failed, nothing was added: ..." | The game refused the drop, and the rest of the line says why. Nothing is left behind. If it keeps happening with one asset, report it with the log |

| You see | Do this |
|---|---|
| **Drop where I look** and **Drop at click** are greyed out | No scene is open. Open one, or make one with **New scene here**, on the Library tab |
| **Drop at click** or **Drop to floor** finds nothing | The game makes its ground solid only near the camera, even where you can see it from afar. Fly closer and try again |
| Drop at click or Drop to floor goes through a baked floor, to the ground below | Update EDGEbuilder: from 0.14.0, both land on a bake's solid objects |
| Drop at click cancels when I try to look around | Hold the right button to look: a quick tap cancels. With **Use EDGEbuilder's own camera** off, any right-click cancels |
| An object dropped to the floor falls through another object of mine | Previews aren't solid. Drop to floor lands only on the game's own ground and objects. Lift the object with **G**, **Z** and a number instead |

## Keys and mouse

| You see | Do this |
|---|---|
| **Edit** does nothing, or the mouse still moves V | REDnode's windows don't have the mouse. Press **F10** once, so a cursor shows, then switch **Edit** on |
| G, R, S, Delete or a Ctrl key does nothing | Check three things. **Edit** must be on. The cursor must not be in a text field of the panel: click in the world first. And REDnode's windows must have the keyboard: press **F10** |
| Ctrl+Z undoes my typing, not the move | The cursor is still in a field. Click in the world, then press Ctrl+Z |
| **Esc** made the cursor vanish and the game took over | With nothing in progress, Esc leaves REDnode's interactive mode. Press **F10** to come back. To cancel a move, press Esc while it is still going, or right-click |
| Pressing **S** says "Only meshes scale" | An entity's size is fixed by its own file. Only meshes can be scaled |
| A person doesn't follow the gizmo while I drag | That is how people move: see [People](#people) |
| My clicks seem to do nothing, and a bar shows at the top | A long change is running, and your clicks wait behind it. Wait, or press **Stop**. See [When EDGEbuilder is busy](arranging.html#when-edgebuilder-is-busy) |

## The camera and the HUD

| You see | Do this |
|---|---|
| "No camera yet" in the help line | EDGEbuilder hasn't got the game's camera yet. Load a save if you haven't. After a save loads, it picks the camera up by itself |
| V's view is stuck on the editor camera, or the HUD is gone, with EDGEbuilder closed | EDGEbuilder stopped while Edit was on. **Load a save**: that gives V's camera back. EDGEbuilder also repairs it by itself the next time it starts. See [If V's view gets stuck](camera.html#if-vs-view-gets-stuck) |
| The right mouse button doesn't look around | **Use EDGEbuilder's own camera** is off on the Settings tab. Switch it on |
| The HUD stays on screen with Edit on | **Hide the game's HUD** is off on the Settings tab. Switch it on |
| After F10, V moves but the view doesn't | Update EDGEbuilder: from 0.12.5, F10 with Edit on gives V the view back, and F10 again returns to the editor camera |
| After F10, the green outline of my selected objects shows through walls while I play | Update EDGEbuilder: from 0.14.0, F10 takes it off, and F10 again puts it back |
| I can't click another REDnode window while Edit is on | EDGEbuilder's layer covers it. Switch **Edit** off, use the other window, and switch Edit back on |
| I closed EDGEbuilder with the **✕** in its title bar | Open it again from REDnode's launcher. The ✕ turned Edit off first, and your open scene stayed in the world |
| Other REDnode windows stay on screen while Edit is on | EDGEbuilder isn't allowed solo mode. See [Builder mode and other windows](camera.html#builder-mode-and-other-windows) |
| <a id="edgebuilder-disappears-when-i-open-a-menu"></a>EDGEbuilder disappears when I open a menu | That is on purpose. The whole window, with the gizmo, hides while the game shows a menu: pause, Settings, inventory or map. It comes back when the menu closes, with Edit and the camera as they were. A move under way when the menu opened is cancelled |
| The editor doesn't fill my ultrawide screen | It should cover the whole game view at any width. Check that EDGEbuilder and REDnode are up to date, and tell us on Discord |

## Scenes and previews

| You see | Do this |
|---|---|
| My objects are gone after loading a save | They're still in the scene, and they come back by themselves a moment after the save is in. If any stay missing, press **Rebuild previews** on the Scene tab |
| An object says **not in world**, and **Rebuild previews** doesn't bring it back | The game couldn't place it. Most often it comes from a mod that isn't installed any more: look at the **This scene needs:** line on the Scene tab, and install or deploy that mod. `rednode-mods.log` says why each one failed |
| Rebuild previews or Undo leaves objects out | The message says how many the game didn't place. They're still in the scene: press **Rebuild previews** again |
| "The scene open last time ... is no longer there" | The scene's file was moved, renamed or deleted outside the game, or the Library folder was moved. EDGEbuilder opened another scene instead. Put the file back and press **Refresh** on the Library tab. If you moved the Library, set **Library folder** on the Settings tab |
| "The scene file could not be read" | The file was damaged. EDGEbuilder set the damaged file aside, beside the scene, with `.unreadable-` and the time added to its name, and started the scene empty. Send us that file when you report it |
| An object I don't remember placing is in the scene | A scene is kept between sessions, including drops from earlier ones. Select it on the Scene tab and press **Delete** |
| My scene's previews came back after I took its bake out | That is on purpose: without a bake in the game, the open scene shows its objects as previews again, so you can keep editing. Press **Close** on the Scene tab to take them away. The scene stays saved |
| A path's gizmo stands where the camera was, its X, Y and Z show the wrong place, or a new path draws a line across the screen | Update EDGEbuilder: from 0.14.2, the fields show the path's first point, the gizmo stands at the middle of its points, and a path with no point has no gizmo. See [Change a path](paths.html#change-a-path) |

## People

| You see | Do this |
|---|---|
| A person doesn't follow the gizmo while I drag | That is how people move. Only the gizmo moves while you drag. When you let go, the person steps to the new place. The game moves its people only through their own behaviour, so a live drag would make them jump |
| A person won't tilt or scale | People always stand upright, and can't be scaled |
| A person I placed is gone after baking | People are not baked. They show only while EDGEbuilder is running and their scene is open. If the scene's bake is in the game, its previews stay off, people included: press **Rebuild previews** to see them |
| The NPCs tab is empty | The list of people is read from the game the first time, which takes a few seconds and needs REDbridge. Check the second pill |

## Importing a model

| You see | Do this |
|---|---|
| **Import** is greyed out | Rest the cursor on it: its tooltip says why. Import needs a REDcode project open in VS Code. Open one, then press **Refresh** in the same panel on the Library tab. It is also off while something else is busy |
| My GLB isn't on the Library tab | The tree lists GLBs in your Library's folders, in the open project's `source\raw` and props on EDGEfab's Desk. Anywhere else, press the folder button beside the path box above the tree and find the file, or type its full path in the box and press **Pick** |
| "It is not in the game yet", and Drop says so too | EDGEbuilder may not put the prop into the game. In REDnode's Mod Manager, EDGEbuilder, **Permissions**, allow **Archives**, then press **Drop**: it puts the prop in, with no second Import |
| An Import takes minutes | Making textures is slow: about 10 s for each large (4096 px) texture. A model with small textures takes seconds. **Stop** ends it within one texture |
| The prop is huge or tiny | Its file has no real size. Import it again with the same name and a **Height** |
| A placed copy didn't change after a second Import | Use the same **Name** as before: a new name makes a second prop beside the first |

See [Importing a model](importing.html).

## Removing doors

| You see | Do this |
|---|---|
| The World tab's list is empty, or a click on a door picks nothing, or picks what is behind it | The list, and the doors a click can pick, are within 30 m of **V**, not the camera: walk V closer, then **Scan Doors** (Look again before 0.13.2). **Doors** must be on. With Edit on, click the door itself |
| "Nothing to pick there" | What the click hit has no node EDGEbuilder can pick: a wall the game keeps only in a sector's collision, part of a bigger piece such as a road, or a machine or other device. Try a little to one side, or find the thing in [Sectors](sectors.html) |
| A click on a wall picks a road, or graffiti picks a road patch out of sight | Update EDGEbuilder: from 0.14.1, a long bent piece is picked only where the click hits it, and a decal only where the click lands inside its box |
| A click on graffiti picks the wall | Switch **Decals** on, on the World tab. See [Decals](doors.html#decals) |
| A bare spot near graffiti picks the graffiti, or dirt picks first | A decal is picked by its box, which is often bigger than its picture, and the nearest one wins. Switch **Decals** off to pick the wall |
| A row of trash cans, or another mesh placed as copies, can't be clicked and doesn't go when removed | On game 2.51, such a mesh gets no outline and isn't hidden live. Pick it in the [Sector drawer](sectors.html#the-sector-drawer) and use **Add Pin** to see it. The bake takes the whole entry, or one copy chosen with the **Copies** row (0.14.2). See [One copy of many](doors.html#one-copy-of-many) |
| I removed one copy, and it is still there | One copy goes only in a bake: the game can't hide it live. Bake the scene, Pack and Install, and restart |
| A removed crate is gone, but V still bumps into its place | Its collision piece is taken along only in a bake. Bake it. Before 0.14.2, a removal didn't take the collision at all, and a bake made with an older EDGEbuilder leaves it: pick the object again, check **Takes along**, and bake again. See [What a removal takes along](doors.html#what-a-removal-takes-along) |
| After a removal, a lid or bottles hang in the air | Update EDGEbuilder: from 0.14.2, a removal takes along what lies on it, what stands on it and what is in it. Make sure those rows are ticked under **Takes along** |
| Selected Node says "Reading its collision in coarser sectors..." for a long time | The first time in a place, reading the coarser sectors takes up to about a minute. Wait for it: Remove waits too, so the removal takes those pieces |
| A removal on the Scene tab says **not found** | A game update changed that part of the world, and EDGEbuilder can't find the object by its id or by its file and place. It hides and bakes nothing in its place. Restore it, and pick and remove the object again if it is still there |
| Selected Node stays on "Collision data: reading..." | Update EDGEbuilder: from 0.14.1 it says Yes, No, or that the file can't be read |
| The World tab says the registry "knows no part of the world yet" | EDGEbuilder started after your save loaded, so REDnode didn't see that part of the world load. **Load the save again**, or fast travel, and pick the door again |
| **Remove from world** is greyed | No scene is open: a removal is kept in the open scene. Open or make one on the Library tab. Or the panel says the door's node was not found: move away and back, or load the save again |
| A door I brought back looks right but doesn't open | It is the door's **stand-in**: after a save loads with a door removed, the real door never comes in. Fast travel away and back, or load a save. See [Stand-ins](doors.html#stand-ins) |
| On game 2.51, a scene made on 2.5 removes the wrong thing (a piece of trash instead of a door) | Update EDGEbuilder to 0.14.1. Game 2.51 numbered the objects again, and 0.14.1 finds each removal again by its id, or its file and place. See [After a game update](doors.html#after-a-game-update) |
| A removed door is back | Removals last while their scene is open in EDGEbuilder, or once baked. Open the scene, or bake it. Switching EDGEbuilder off brings every unbaked door back |
| The Bake tab says REDbridge "cannot bake removals" | Update REDbridge to 0.16.0 or later: **Get REDbridge** in EDGEdeck, or **Update REDbridge** in REDnode's Mod Manager. Then **Refresh** |
| The Bake tab says REDbridge "would remove whole entries where one copy or one collision piece is asked" | The scene removes one copy of many, or collision pieces, which need REDbridge 0.25.0 or later. Update REDbridge the same way, then **Refresh**. The command line's `bake` stops with the same error (`redbridge-old`) |
| A picked floor or wall's drawer says "Its file is not known", with no 3D picture | Update EDGEbuilder: from 0.14.0, a merged mesh (`worldCookedStaticMeshNode`) gets its file from its sector, so it shows in 3D, with its collision data, and **Drop a copy** works |
| A click on a bake's solid object picks what is behind it | Update EDGEbuilder: from 0.14.0, [Pick under the cursor](doors.html#pick-under-the-cursor) picks it |
| A baked door is still there in the game | ArchiveXL must be in the game, and the project packed and installed after the bake. ArchiveXL's log (`red4ext\plugins\ArchiveXL`) says "All patches have been applied" for each part of the world it changed |

## Baking

| You see | Do this |
|---|---|
| The Bake tab says "No scene is open" | On the **Library** tab, pick a scene and press **Open**, or make one with **New scene here** |
| The **Bake** button is off, or a check is red | A red check stops the bake. [The checks](baking.html#the-checks) lists each one with its fix |
| The Bake tab says "No REDcode project is open" | A bake goes into a REDcode project. Open or make one in REDcode, in VS Code, then press **Refresh** on the Bake tab. If it still says so, see [below](#the-bake-tab-doesnt-see-my-redcode-project) |
| The Bake tab bakes into the wrong project | The tab follows the project REDcode tells it about. With several VS Code windows open, that is the last one you used. Close the other windows. The line under the scene's name says which project: hover it for the folder |
| Baked objects pop in close, or vanish as I walk away | Each baked object is drawn only within its **Seen from** distance: about 40 m for a crate when the field is empty. Select the objects, type a larger distance in **Seen from, m**, and bake again. See [Seen from](baking.html#seen-from). If the Bake tab warns that REDbridge does not pass Seen from on, update REDbridge first. Hills and buildings hide objects too: check from the editor camera, high above |
| Objects are there twice, or flicker | The bake and the scene's previews are both in the world. That happens after **Rebuild previews** on a baked scene. Close the scene, or restart the game |
| A bake I renamed is in the world twice | A bake is named after its scene. After a rename, bake again, then take the old bake out with its trash icon in the **Bakes for** list, and Pack and Install |

<a id="my-bake-doesnt-show-in-the-game"></a>

### My bake doesn't show in the game

1. **Restart the game.** A bake comes in only as the game starts. Loading a save isn't enough, and neither is REDcode's **Pack and Play**.
2. **Pack and Install** after every bake. Baking writes into the project. Packing and installing puts it in the game.
3. **ArchiveXL** must be deployed in the game: the game reads a bake through it. In EDGEdeck, look for it in the Frameworks group. See [What you need to bake](baking.html#what-you-need-to-bake).
4. **Packed as a REDmod?** If you switched REDcode's `redcode.pack.redmod` setting on, the game must start with `-modded`. EDGEdeck's **Run game** does that for you.
5. Still nothing? Look at the Bake tab after the game starts. **Its bake is in the game** means the game has it, so look where the objects were placed: press **Objects** on the Library tab and click an object twice to fly to it. If the line isn't there, check in EDGEdeck that the project's mod is ticked and deployed.

### V walks through a baked mesh

| Cause | Fix |
|---|---|
| **Solid when baked** was off for that mesh | Select it on the Scene tab, switch it on, bake again, Pack and Install, restart |
| The mesh has no collision data | The Scene tab says **No collision data, so this mesh can't be solid.** Use another mesh, or an entity that is solid in the game, such as `crate_red.ent`. See [The Solid switch](baking.html#the-solid-switch) |
| REDbridge is older than 0.12.0 | The Bake tab warns that it writes no solid meshes. Update REDbridge, then bake again |
| It's a preview, not the bake | Previews are never solid. The Bake tab says whether the scene's bake is in the game |

### The Bake tab doesn't see my REDcode project

REDcode tells EDGEbuilder which project is open through a small REDnode package of its own, called `redcode`, which it puts in the game by itself.

1. Press **Refresh** on the Bake tab. It asks REDcode again.
2. If the tab says REDcode's package is not in the game, open VS Code's settings and search for REDcode. **Game Path** must be your game folder, and **REDnode: Install Package** must be on (it is by default). REDcode's output then says "Installed REDcode's REDnode package". Press **Refresh** again.
3. In REDnode's Mod Manager, check that a package called `redcode` is listed.
4. With several VS Code windows, the last one you used with a project open counts.
5. A project you just made with **New Project** opens in VS Code's **Restricted Mode** until you trust its folder, and REDcode stays off until then. Trust the folder when VS Code asks, and the project shows up in EDGEbuilder by itself.

## Anything else

REDnode writes its logs to `red4ext\logs` in the game folder (the folder where Cyberpunk 2077 is installed). Close the game before you read them.

| Log | What's in it |
|---|---|
| `rednode-mods.log` | EDGEbuilder's own lines, marked `[edgebuilder]`: REDbridge, the list of models, drops, builder mode |
| `rednode-overlay.log` | REDnode's side: the program that runs EDGEbuilder's window |
| `rednode-<date>.log` | REDnode inside the game. Useful when the cursor misbehaves |

To find EDGEbuilder's lines, open `rednode-mods.log` in Notepad and search for `[edgebuilder]`. While the game runs, REDnode's [Mod log](../rednode/debugging.html#the-mod-log) window shows the same lines.

Still stuck? Ask on [Discord]({{ site.discord }}) or [open an issue](https://github.com/Edgemodders/EDGEbuilder/issues). Say which EDGEbuilder, REDnode and REDbridge versions you have, and paste the `[edgebuilder]` lines.
