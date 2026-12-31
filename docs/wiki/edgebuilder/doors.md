---
title: Removing the game's doors
section: EDGEbuilder
order: 7.5
description: "Pick the game's own doors, meshes and decals with EDGEbuilder, remove them from the world as part of a scene, bring them back, bake the removals into a mod so they stay gone, and open, close or lock a door: the World tab, Pick under the cursor, Show tooltip, Decals, pins and Look At, Remove from world, what a removal takes along (a lid, a bin's contents, its collision), one copy of many, stand-ins, door states, and walkthroughs."
reviewed: 2026-12-31
---

# Removing the game's <span class="y">doors</span>

Everything else in EDGEbuilder adds things to the world. This page is about taking something away: a door the game placed, and from there anything else it placed, down to graffiti on a wall. Open up a doorway for a scene, take a painted-on door off a wall, or clear a blocked passage. You pick the thing in the game, remove it, and see the result at once. When you bake the scene, the removal goes into your mod, and it stays gone for anyone who installs it.

| On this page | |
|---|---|
| [What you need](#what-you-need) | For removing live, and for baking |
| [Three kinds of door](#three-kinds-of-door) | Doors, painted-on doors, other meshes, and the Decals switch |
| [Finding a door](#finding-a-door) | The World tab, or a click in the world |
| [Pick under the cursor](#pick-under-the-cursor) | Any mesh the game placed, its details, Drop a copy, and Show tooltip |
| [Decals](#decals) | Graffiti, posters, stains and road markings |
| [Pins and Look At](#pins-and-look-at) | Finding what you picked again |
| [Removing and bringing back](#removing-and-bringing-back) | Remove from world, Restore, Undo, what a removal takes along, and one copy of many |
| [Stand-ins](#stand-ins) | The copy the game shows in a door's place |
| [Opening, closing and locking](#opening-closing-and-locking) | A door kept open, closed or locked while your scene is open |
| [Baking the removals](#baking-the-removals) | Making it last, without EDGEbuilder |
| [Try it](#try-it-remove-vs-door) | Nine short walkthroughs, graffiti, a crate with its lid and one trash can of two included |
| [Good to know](#good-to-know) | Quests, saves, game updates, and what comes later |

## What you need

| To | You need |
|---|---|
| **Find and remove doors while you play** | EDGEbuilder 0.12.5 or later, [REDnode](../rednode/) 0.67.3 or later, and a scene open on the [Scene tab](scenes.html). A removal is kept in the open scene |
| **Open, close and lock doors** | EDGEbuilder 0.13.2 or later |
| **Pick under the cursor and Show tooltip** | EDGEbuilder 0.14.0 or later |
| **Decals, Add Pin and Look At** | EDGEbuilder 0.14.1 or later, with REDnode 0.81.0 or later (0.97.0 or later on game 2.51) |
| **Take along what belongs to an object, and remove one copy of many** | EDGEbuilder 0.14.2 or later, with [REDbridge](../redbridge/) running: it reads the object's sector to find its parts |
| **Bake removals into a mod** | Also [REDbridge](../redbridge/) **0.16.0** or later, a [REDcode](../redcode/) project open in VS Code, and ArchiveXL in the game. To bake one copy of many, or collision pieces taken along, REDbridge **0.25.0** or later. Get the newest REDbridge with **Get REDbridge** in EDGEdeck, or **Update REDbridge** in REDnode's Mod Manager |

## Three kinds of door

The game has doors that work and doors that are only painted on. EDGEbuilder knows both, and its **World** tab has a switch for each kind:

| Kind | What it is | Starts |
|---|---|---|
| **Doors** | Doors that open and close: apartment doors, elevator doors, shutters. EDGEbuilder shows whether each is open, closed or locked | On |
| **Painted-on doors** | Doors that never open, placed as decoration on walls where there is nothing behind | On |
| **Meshes** | Any model the game placed: a bin, a bench, a sign, a wall. Some painted-on doors are plain meshes and are only found this way | Off, so a click on a wall doesn't pick the wall |

A fourth switch, **Decals** (0.14.1, off at first), is not about doors: with it on, a click picks graffiti, a poster or a stain instead of the wall it is painted on. See [Decals](#decals).

## Finding a door

**On the World tab.** The tab has two parts, **Nearby** and **Sectors**. Nearby lists the doors within 30 m of V, nearest first, with their state and distance. **Scan Doors** reads the list once more after you move (before 0.13.2 the button was called Look again). [Sectors](sectors.html) lists everything a part of the world places, doors included. Hover over a row and the door gets an outline in the game. Click a row to pick that door, and the camera flies to it. The list is around V, not the camera, so walk V near the doors you want.

**In the world.** With **Edit** on, click a door. EDGEbuilder picks the first door your click passes, up to the first wall, and the World tab shows it. A click on one of your own scene's objects still picks your object. With **Meshes** on, a click that finds no door picks the mesh it hits. To see what a click would pick before you click, switch on [Pick under the cursor](#pick-under-the-cursor).

**Unpicking.** With Edit on and EDGEbuilder's own camera, a quick tap of the right button unpicks the door or object you picked and closes its drawer (0.14.0). Holding the right button still looks around, and keeps the pick. With V's own camera, a right-click unpicks at once.

The **Selected Node** panel on the World tab says what you picked (before 0.14.0 it was called **Picked in the world**):

- its file and appearance, such as `single_door.ent` and `doors_single_kitsch_g_frameless`;
- for a working door, its state: open or closed, locked, how it starts, and whether it closes by itself;
- where it is, and which part of the world's files placed it;
- **Solid: Yes** or **No**, and for a mesh **Collision data: Yes** or **No** (0.14.0; see [Pick under the cursor](#pick-under-the-cursor)). When a mesh's file can't be read, it says so;
- **warnings**: a door a quest uses (V's own apartment door is one), or a door in one of the game's quest areas;
- **what a removal would take**, before you remove it (0.14.1): how many copies go with it, and that it may still show from far off. See [What a removal takes](#what-a-removal-takes);
- **Copies**, for a mesh the game places as several copies in one entry: a button for each copy, to remove just one (0.14.2). See [One copy of many](#one-copy-of-many);
- **Takes along**, a ticked list of what belongs to the object and goes with it: a lid, a bin's contents, things standing on it, its collision (0.14.2). See [What a removal takes along](#what-a-removal-takes-along).

Under the details are the panel's buttons: **Remove from world**, a door's **Open**, **Close** and **Lock**, **Go to** (the camera flies to it), **Look At** and **Add Pin** (see [Pins and Look At](#pins-and-look-at)), and **Open in REDcode**, which opens its sector in REDcode (see [Sectors](sectors.html#open-in-redcode)).

{% include shot.html caption="The World tab" src="/assets/shots/edgebuilder/doors-the-world-tab.png" alt="V's apartment door outlined in the game, with EDGEbuilder's World tab beside it: the Doors, Painted-on doors and Meshes switches on, Scan Doors, four doors listed with their state and distance, and the Selected Node panel for the door with its quest warning and the Remove from world, Open, Close, Lock and Go to buttons." shows="EDGEbuilder's World tab at V's apartment: the Doors, Painted-on doors and Meshes switches, the list of doors near V with their state and distance, and the Selected Node panel for V's door with its quest warning and the Remove from world button." %}

## Pick under the cursor

From 0.14.0, the **Selected Node** panel has two switches for picking with the mouse. EDGEbuilder remembers both.

**Pick under the cursor.** With Edit on, whatever a click would pick gets an outline as the mouse moves: a door, or any mesh the game placed, such as a wall, a floor, a bench or a crate. Your own scene's objects are left out. A click picks it, whatever the **Meshes** switch says. This also picks meshes the game places as solid props, and the solid objects of a bake.

From 0.14.1 it also picks:

- **destruction nodes**: the game's breakable pieces, and some barriers that block the player. Selected Node names them, such as `worldBakedDestructionNode`, and they can be removed like any mesh;
- **bent walls and railings**, which game 2.51 places as cooked bent meshes.

A long bent piece, such as a road, is picked only where the click hits the piece itself. Before 0.14.1, a click on a wall could pick a road whose box reached over it. Where a wall has no node of its own (the game keeps some walls only in a sector's collision), nothing is picked, and the message line says **Nothing to pick there**, with why. The same goes for a vending machine or another device.

The picked object's details open in a drawer at the left edge of the screen, so the middle stays clear:

| In the drawer | Means |
|---|---|
| The picture | The model in 3D. Drag to turn it, the wheel to come nearer |
| **Name**, **Kind**, **Path**, look | What it is, the kind of node that placed it, and its file |
| **Solid** | **Yes** when the game's physics stopped your click on it, **No** when the click went through. A door says Yes while closed and No when open |
| **Collision data** | For a mesh: whether its file carries collision data. A mesh with **Solid: No** but **Collision data: Yes** can be made solid in a copy of your own; one with **No** needs a collision box |
| **Size**, **At**, **Node**, **Sector** | How big it is, where it is, and which entry of which [sector](sectors.html) placed it |
| **Drop a copy** | Closes the drawer and starts [Drop at click](browsing.html#drop-it) with a copy. Move the mouse into the world and click: the copy goes into the open scene |

The drawer's **✕** closes it, and so does a click on nothing in the world. A door picked from the Nearby list doesn't open the drawer. While a click is being looked up, a yellow disc turns at the top centre of the screen with **Picking...**. A quick pick shows nothing.

**Show tooltip.** With Edit on, whatever is under the mouse gets a small tooltip that follows the cursor, hanging just off its tip, up and to the left. Near the left or top of the screen, or an open drawer, it moves to the right of the cursor or below it. It says the thing's name and kind, about how big it is, **Solid** and **Collision data**, a door's state, and how many metres it is from the camera. There is none over the sky or over your own scene's objects, and it goes while you hold the right button to look around. It works with Pick under the cursor on or off: off, the **Doors**, **Painted-on doors** and **Meshes** switches decide what it describes.

Before 0.14.0, a click on a bake's solid object picked whatever was behind it, and a merged mesh (the game's `worldCookedStaticMeshNode`) had no 3D picture and no Drop a copy.

## Decals

A **decal** is a picture the game lays on a surface: graffiti, a poster, a stain, a road marking. It is not part of the wall. It is a thing of its own, placed on top, so it can be taken away.

From 0.14.1, the World tab has a **Decals** switch, after **Meshes**. It starts off. With it on and Edit on:

| Do | What happens |
|---|---|
| Move the mouse over graffiti, with [Pick under the cursor](#pick-under-the-cursor) on | The graffiti gets an outline, not the wall under it |
| Click it | It is picked. Selected Node names it, such as `worldCookedStaticDecalNode`, with its entry and sector, and a moment later its file (a material, ending in `.mi`). The Preview drawer says "No 3D preview for this kind of file." |
| **Remove from world** | The decal goes, and the wall stays. The removal is kept in the open scene, as for a door |
| **Restore** on the Scene tab, or **Ctrl+Z** | The decal is back |

A bake removes the decal too. A decal has no [stand-in](#stand-ins), so there is nothing else to remove with it.

A click takes a decal only where the surface you clicked is inside the decal's box. A decal out of sight whose box the click only passed through, such as a road patch on the deck above, is not picked.

**Good to know.** A pick goes by a decal's box, not by what it draws, and the box is often bigger than the picture. So a bare spot close to graffiti can still pick the graffiti. Where a dirt decal lies over the graffiti, the dirt is picked first. With **Decals** off, a click on the same spot picks the wall, or says **Nothing to pick there**.

## Pins and Look At

Two buttons in the Selected Node panel help you find what you picked (0.14.1):

| Button | Does |
|---|---|
| **Add Pin** | Puts a pin at the picked object, seen from far off and through walls, labelled with its file, entry and sector. The button then reads **Remove Pin**. One pin per object. Pins are not saved: they go when you load a save or EDGEbuilder stops |
| **Look At** | Turns the camera to face the picked object, where the camera is. With Edit off, it switches Edit on first |

A pin is for objects the game cannot outline, such as a row of trash cans placed as one: pick it in the [Sector drawer](sectors.html#the-sector-drawer) and add a pin to see where it stands. You can add a pin to anything you picked, though, and keep several.

## Removing and bringing back

Press **Remove from world** in the panel, or **Delete**. The door goes, and so does what makes it solid: V walks through the doorway. The removal is kept in the open scene, saved like everything else.

| To bring it back | Do |
|---|---|
| Right after removing | **Ctrl+Z** (Undo). **Ctrl+Y** removes it again |
| Any time | **Restore** next to it in the **World edits** list on the Scene tab, under the scene's name and counts. Or pick the door again and press **Restore** in the panel |
| For now, without changing the scene | **Close** the scene on the Scene tab. Its doors come back; open the scene again and they go again |

{% include shot.html caption="World edits on the Scene tab" src="/assets/shots/edgebuilder/doors-world-edits-on-the-scene-tab.png" alt="EDGEbuilder's Scene tab on a scene named Removed Doors: the count 0 added, 2 removed, and the World edits list with a door and a sliding door's mesh, each with a Restore button." shows="The Scene tab of a scene that removes two doors: the count 0 added, 2 removed, and the World edits list with V's door and the elevator door, each with a Restore button." %}

The Scene tab counts what a scene does to the world: **"3 added, 2 removed"** means three objects of yours and two of the game's removed. The Library tab shows the same as **+3 −2**.

A removal follows the scene: it comes back after you load a save, when you open the scene, and when the scene is shown beside the one you edit. Switching EDGEbuilder off in REDnode's Mod Manager brings every door back until it runs again.

Press **Remove from world** with a mesh, a decal or anything else picked, and it works the same way. A door is only the most common case. From 0.14.2, a removal also takes along the parts that belong to the object, and can take one copy of a mesh the game placed as several. Both are below.

### What a removal takes

Before you remove one of the game's own objects, the **Selected Node** panel says what the removal takes beyond what you clicked, and what it can't take (0.14.1):

| The panel says | Means |
|---|---|
| "Its entry places 2 copies of this mesh as one: Remove takes all 2, or pick one copy below (that one goes only in a bake)." | The game placed several copies of the mesh as one entry, such as a row of trash cans. A removal takes the whole entry, so every copy goes, unless you choose one copy with the **Copies** row (0.14.2). See [One copy of many](#one-copy-of-many) |
| "From far off the game may still draw it: far views are merged meshes of many objects, and a removal cannot change them." | Seen from a long way off, the game draws a merged copy of a whole area. A removed mesh can still show in that copy, though it is gone up close |

A door shows neither line: its stand-in goes with it (see [Stand-ins](#stand-ins)). The Bake tab says both again before a bake.

### What a removal takes along

One thing you see in the game is often several things in the game's files: a crate and its lid, a bin and the sand and rubbish in it, an ad stand and the invisible blocker that stops V at it, and the crate's collision, kept apart from the crate. Remove only the crate, and the lid hangs in the air and V still bumps into nothing.

So from 0.14.2, when you pick one of the game's objects, the **Selected Node** panel lists under **Takes along:** what belongs to it, each ticked:

| A row says | Means |
|---|---|
| **(on it)** | A part lying on it, such as a crate's lid |
| **(in it)** | A part inside it, such as the sand and rubbish in a bin |
| **(same place)** | Something placed at the very same spot, such as a player blocker under an ad stand |
| **(stands on it)** | A thing standing on it, such as bottles or a milk crate on a lid, two layers up. Only for props up to about 3 × 3 m, so removing a pavement doesn't take everything on it |
| **collision, 1 piece (its collision)** | The invisible shape the game keeps apart for it, which stops V. **level 1**, **level 2** and so on mark pieces the game keeps in its coarser sectors (see [Sectors](sectors.html#finding-sectors)) |

**Untick** a row to leave that part in the world. **Remove from world** then takes the object and every ticked row. The message says how many parts went with it.

Reading the coarser sectors takes a while the first time in a place, up to about a minute. Until then the panel says **Reading its collision in coarser sectors (2 of 7)...** and the count goes up. Press Remove meanwhile and it waits for them, with the busy bar and **Stop**, so the removal takes those pieces too.

| Part | Live, while your scene is open | In a bake |
|---|---|---|
| A lid, a bin's contents, a blocker, things standing on it | Hidden with the object, where the game can hide them | Removed |
| Collision pieces | **Stay.** The panel says "only in a bake, V may still bump into it until then" | Removed: V walks through where the object stood |

Collision pieces are looked for in the outdoor parts of the world. Inside buildings, the game's sectors are laid out another way, and EDGEbuilder doesn't look in coarser ones there yet.

### One copy of many

Some meshes are placed as several copies in one entry: a row of trash cans, a stack of soda cans. Before 0.14.2, a removal took them all. From 0.14.2, the **Selected Node** panel has a **Copies** row for such an entry:

| Press | Means |
|---|---|
| **All 2** (the number of copies) | The whole entry, every copy. Pressed at first |
| **1**, **2**, ... | Just that copy. The **Takes along** list changes to what belongs to that copy: the second bin's rubbish, not the first's |

Choose a copy and press **Remove from world**. The message says the copy is in the scene's removals and stays in view until you bake: the game can't hide one copy live. Pick the entry again later and the removed copy's button is struck through. Choose another copy and remove it, and it joins the same removal: "the bake removes copies 1, 2". When every copy has been removed one by one, the removal becomes the whole entry.

| | Live | In a bake |
|---|---|---|
| One copy | Stays in view | Removed, and the other copies stay |
| The whole entry | Hidden for some kinds (soda cans); others, such as the row of trash cans, stay in view and the panel says so | Removed |

A click can't pick one copy yet: pick the entry, then choose the copy with the buttons. A row of trash cans can't be clicked at all on game 2.51, so pick it in the [Sector drawer](sectors.html#the-sector-drawer). The row shows up to 16 copies.

### After a game update

Game 2.51 numbered the objects in each part of the world again: V's door went from number 288 to 238. From 0.14.1, EDGEbuilder checks each removal before it hides or bakes it, and finds the object again by its id, or by its file and place. A scene made before the update removes the right objects after it, and its file is updated to the new numbers.

A removal whose object can't be found any more is neither hidden nor baked. The Scene tab marks it **not found** in its World edits, and its tooltip says why.

## Stand-ins

Seen from far away, a door is not the real door: the game draws a cheap copy of it, a **stand-in** (the game calls it a proxy mesh), and swaps in the real door as you come near. EDGEbuilder takes care of both. When you remove a door, its stand-in goes too, so the doorway is really open.

One thing to know: after you load a save with a door removed, the real door never comes into the game. If you bring that door back then (Restore, Undo, Close, or EDGEbuilder switched off), you see its **stand-in**: it looks like the door but doesn't open. EDGEbuilder says so in its message. Fast travel away and back, or load a save, and the working door is there again.

## Opening, closing and locking

From 0.13.2, a working door you picked has three more buttons in the **Selected Node** panel: **Open**, **Close** and **Lock** (which reads **Unlock** once the door is locked). They run the door's own actions, the ones its panel and a quickhack use, so the door moves as it does in the game. A painted-on door has none of them.

The open scene **keeps** the door that way. The row in the list says **kept**, and the Scene tab lists the door under **World edits** with its state, such as "open, locked". The scene's count ends "1 door set".

| What happens | When |
|---|---|
| The door is set again | After you load a save, after a fast travel, when you open the scene, and each time the door comes back into the world |
| A door kept open stays open | It no longer closes by itself while the scene keeps it |
| An elevator's door is **sealed** | An elevator unlocks its own doors when it arrives, whatever their lock. So for an elevator's door, Lock closes and seals it, and the elevator cannot open it. Unlock takes the seal off. The panel says "an elevator's door" |
| The door goes back as it was | **Restore** on the Scene tab, **Ctrl+Z**, or closing the scene. It closes by itself again too |

Between those moments the door is still a door: V can open a door the scene keeps closed, unless it is also locked.

**A bake leaves door states out.** The game's files cannot hold a door's state, so it is EDGEbuilder that sets it while your scene is open. The Bake tab says so. The state the door has when you save the game is in your save, as with any door.

## Baking the removals

A bake writes the scene's removals into your mod, as instructions for ArchiveXL to leave those doors out of the world, and their stand-ins with them. With the mod installed, the doors are gone for anyone, with EDGEbuilder closed or uninstalled. Meshes and decals you removed are baked the same way; they have no stand-ins.

- A scene can **only** remove things. Its bake has no objects, just the instructions, in one small file (`<scene>.archive.xl`).
- The **Bake** tab says how many of the game's objects the bake removes and that the mod needs ArchiveXL. After the bake, the bake's line says **"0 added, 2 removed (and their 2 stand-ins)"**, and the list of bakes shows **+0 −2**.
- From 0.14.1, the Bake tab also says when a removal takes several copies of a mesh at once, and that removed meshes may still show from far off. See [What a removal takes](#what-a-removal-takes). It speaks of stand-ins only for doors and other entities.
- From 0.14.2, it also says when a removal takes only some copies of an entry, such as "1 removal takes only some copies of an entry (1 of 2)", and what the removals take along: "Taken along: 2 parts at the same place (a lid, a player blocker) and 2 collision pieces, which go only in the bake".
- One copy of many and collision pieces need REDbridge **0.25.0** or later. An older REDbridge would remove the whole entry instead, so the Bake tab shows an error naming 0.25.0 and doesn't bake. Update REDbridge, then **Refresh**.
- A removal marked **not found** after a game update is left out, and the Bake tab warns you.
- Finding the stand-ins reads part of the world's files. The first bake around a place can take half a minute; after that it's quick.
- Once the bake is in the game, EDGEbuilder knows: opening that scene doesn't hide the doors a second time.

Everything else about baking, packing and sharing is on [Baking](baking.html).

## Try it: remove V's door

Load a save at V's apartment in Megabuilding H10, open EDGEbuilder, and make a new scene on the Library tab (call it **Doors**).

1. Open the **World** tab. V's door is near the top of the list: `Door single_door.ent (doors_single_kitsch_g_frameless)`, closed.
2. Hover over its row: the door gets an outline. Click the row: Edit goes on and the camera flies to the door.
3. Read the panel: the door's file, "closed; starts closed; closes by itself", and a warning that a quest uses it.
4. Press **Remove from world**. The door is gone. Switch Edit off and walk V through the doorway.

## Try it: bring it back, three ways

1. Press **Ctrl+Z**: the door is back. **Ctrl+Y**: gone again.
2. On the **Scene** tab, under the counts ("0 added, 1 removed"), press **Restore** next to the door: back again.
3. Remove it once more, then **Close** the scene: the door is back. Open **Doors** on the Library tab: gone again.

## Try it: bake two doors away

You need a REDcode project open in VS Code (the Bake tab names it) and REDbridge 0.16.0 or later.

1. With **Doors** open and V's door removed, pick the **elevator door** next to it on the World tab (`megabuilding_elevator_double_door.ent`) and remove it too. The Scene tab says "0 added, 2 removed".
2. Open the **Bake** tab. There is no error, and a line says the bake removes 2 of the game's objects and needs ArchiveXL.
3. Press **Bake**. The message says "2 removals of the game's own objects (and 2 stand-ins)". The project's list of bakes shows **doors** with **+0 −2**.
4. Pack and install the project as you would any bake ([After a bake](baking.html#after-a-bake)), and quit the game.
5. Start the game. Before loading a save, switch **EDGEbuilder off** in REDnode's Mod Manager. Load the save: both doorways are open, with no stand-ins, and V walks through.

## Try it: take the bake out

1. Switch EDGEbuilder on again and open the **Bake** tab.
2. Press the bin next to **doors** in the list of bakes. The bake's files leave the project; the scene stays as it was.
3. Pack and install the project again, and restart the game: the doors are back.

## Try it: hold the elevator

1. Pick the **elevator door** on the World tab. The panel's state line ends "an elevator's door".
2. Press **Lock**. Switch Edit off and call the elevator: the door stays shut.
3. Press **Unlock** and call it again: it opens.
4. Pick **V's door** and press **Open**. Wait half a minute: it stays open. Press **Restore** on the Scene tab: it closes, and closes by itself again.

## Try it: copy something the game placed

1. On the **World** tab, switch on **Pick under the cursor** and **Show tooltip** in the Selected Node panel. Switch **Edit** on.
2. Move the mouse over a bench, a wall and a door, without clicking. Each gets an outline, and the tooltip beside the cursor says what it is, whether it is solid there and how far away it is.
3. Click the bench. Its drawer opens at the left of the screen, with the bench in 3D and **Solid** and **Collision data**.
4. Press **Drop a copy**, move the mouse to an empty spot and click. A copy of the bench is in your scene.
5. Click the wall, then give the right button a quick tap: the wall is unpicked and its drawer closes.

## Try it: take graffiti off a wall

Find a wall with graffiti or a poster on it, with a scene open.

1. On the **World** tab, switch on **Decals**, and **Pick under the cursor** in the Selected Node panel. Switch **Edit** on.
2. Move the mouse over the graffiti: it gets an outline, not the wall.
3. Click it. Selected Node names the decal and its sector, and then its `.mi` file.
4. Press **Add Pin**: a pin stands at the graffiti. Turn the camera away and press **Look At**: the camera turns back to face it.
5. Press **Remove from world**. The graffiti is gone, and the wall is still there. The Scene tab lists the removal.
6. Press **Restore** next to it on the Scene tab: the graffiti is back. Press **Remove Pin**.

## Try it: a crate with its lid

Find a cargo crate with a lid in a street, with a scene open, Edit on, and [Pick under the cursor](#pick-under-the-cursor) on.

1. Click the crate. A few seconds later, Selected Node lists under **Takes along:** the lid "(on it)" and "collision, 1 piece (its collision; only in a bake, V may still bump into it until then)", both ticked. Wait for any **Reading its collision in coarser sectors** line to go.
2. Press **Remove from world**. The crate and its lid are gone. The message says its collision goes only in the bake.
3. Switch Edit off and walk V into where the crate stood: V still stops there. That is the collision piece, which a bake removes.
4. Press **Ctrl+Z**: the crate and its lid are back.

## Try it: one trash can of two

1. On the World tab, open **Sectors** and find an entry of a trash can placed twice, shown **×2** in the [Sector drawer](sectors.html#the-sector-drawer). Click it.
2. Selected Node shows **Copies: All 2, 1, 2**, with All pressed, and what lies in the bins under Takes along.
3. Press **1**, then **2**: the Takes along list changes to what is in that bin.
4. With **2** pressed, untick anything you want to keep and press **Remove from world**. The message says copy 2 stays in view until you bake.
5. Open the **Bake** tab: a line says "1 removal takes only some copies of an entry (1 of 2)". Bake it, and after Pack and Install and a restart, the second bin is gone and the first still stands.

## Good to know

- **Quests.** Removing a door a quest opens, locks or walks you through can break that mission, or let V into places that aren't finished. EDGEbuilder warns you; it doesn't stop you.
- **Saves.** A removal isn't written into your save. Without EDGEbuilder running and without a bake, the door is back.
- **Door states are not baked.** A door stays open, closed or locked only while the scene is open in EDGEbuilder.
- **Doors far from V.** The doors a click can pick are looked up around V, within 30 m. A click on a door far from V can pick what is behind it instead: walk V nearer, or pick the door in [Sectors](sectors.html).
- **Copies placed as one, on game 2.51.** A mesh the game places as several copies in one entry, such as the row of trash cans, can't be picked with a click on game 2.51, and doesn't disappear live when you remove it. Pick it in the [Sector drawer](sectors.html#the-sector-drawer), and use **Add Pin** to see where it is. The removal is still kept in the scene, and the bake takes the whole entry, or only the copies you chose (see [One copy of many](#one-copy-of-many)).
- **Collision stays until the bake.** A removed object's collision pieces are taken along only in a bake. Until then V can bump into the empty spot where it stood.
- **Picking around the camera** rather than V: the [Sectors](sectors.html) part of the World tab finds what is around the camera. [Pick under the cursor](#pick-under-the-cursor) picks any mesh where you click, and **Drop a copy** copies it into your scene. See [EDGEbuilder's design](https://edgemodders.github.io/EDGEbuilder/world-objects.html) for what comes later.
- **From outside the game.** EDGEbuilder's command line lists, adds and drops a scene's removals by the same rules as Selected Node, parts and copies included (0.14.2). It is made for REDcode's sector view. See [Baking from the command line](baking.html#removals-from-the-command-line).
- **Other mods** that load your scene through REDnode see its objects but not yet its removals.
- **Just want doors gone while you play?** [Remove Doors](remove-doors.html), a small app of its own, does that without scenes, REDbridge or a project.
