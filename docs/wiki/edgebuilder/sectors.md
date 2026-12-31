---
title: Sectors
nav_title: Sectors
section: EDGEbuilder
order: 7.6
description: "World > Sectors in EDGEbuilder: find the pieces the game's world is cut into, see everything one piece places, pick, fly to, pin, hide or remove an entry, and open a sector in REDcode's 3D view."
reviewed: 2026-12-31
---

# <span class="y">Sectors</span>: what the game placed, piece by piece

Night City is too big to load at once. The game cuts it into pieces called **streaming sectors**, and loads each piece as V comes near. Every crate, door, light and wall the game placed belongs to one sector. From 0.13.2, the **World** tab has a **Sectors** part that finds the sectors around you and lists what each one places.

Use it to find something a click can't reach, to see what a place is made of, or to check which part of the game's files your scene takes things out of.

| On this page | |
|---|---|
| [What you need](#what-you-need) | Versions |
| [Finding sectors](#finding-sectors) | Near V, near the camera, by name or grid cell |
| [The Sector drawer](#the-sector-drawer) | Everything one sector places |
| [What you can do with an entry](#what-you-can-do-with-an-entry) | Pick, fly to, pin, hide, remove |
| [Open in REDcode](#open-in-redcode) | The sector in REDcode's 3D sector view |
| [Try it](#try-it) | A short walkthrough |
| [Good to know](#good-to-know) | Limits |

## What you need

EDGEbuilder 0.13.2 or later, [REDnode](../rednode/) 0.67.3 or later, and [REDbridge](../redbridge/) running (the pill at the top says so): EDGEbuilder reads the sectors from the game's files through it. To remove an entry you also need a scene open, as with [doors](doors.html). **Open in REDcode** needs EDGEbuilder 0.14.1 or later and [REDcode](../redcode/) 0.10.18 or later in VS Code.

## Finding sectors

Open the **World** tab and choose **Sectors**.

| Control | Finds |
|---|---|
| **Near V** | The sectors whose box holds the spot where V stands |
| **Near the camera** | The same around EDGEbuilder's camera, with Edit on. Fly somewhere first |
| The text box | Sectors by name, or by grid cell: type `-22 19` for the cell V's apartment is in |
| **Exterior**, **Interior**, **Quest**, **Other** | Which kinds of sector the list shows |
| **All levels**, **Level 0**, **1**, **2**, **3 and up** | How fine a sector is. Level 0 holds the small things near you; higher levels hold what is seen from far away |

The list shows up to 200 sectors, the finest level first. A sector the game has loaded now is marked **in**.

There are many more sectors at one spot than you'd expect: thousands of boxes hold V's apartment, most of them large ones for things seen from across the city. Start with **Level 0**.

## The Sector drawer

Click a sector. A drawer opens to the left of the window with everything that sector places, one row per **entry**: its number, its kind (an entity, a mesh, a light, a spot for a person to stand) and its file.

| In the drawer | Means |
|---|---|
| The first lines | The sector's kind and level, how many entries it has, and whether it is loaded now |
| The filter | Narrows the rows by kind, file name or entry number. The drawer shows the first 300 that match |
| ● | The entry is in the game now. ○ means it isn't: go nearer |
| ×12 | One entry that places twelve copies of the same model |
| The eye | Hides the entry until EDGEbuilder stops. It is not kept in your scene |
| The arrow in its title row | Opens the sector in REDcode (0.14.1). See [Open in REDcode](#open-in-redcode) |
| The book in its title row | Opens this page of the wiki, in the game (0.14.1) |

{% include shot.html caption="The Sector drawer" src="/assets/shots/edgebuilder/sectors-the-sector-drawer.png" alt="EDGEbuilder's World tab on Sectors with the Sector drawer open to its left on exterior_-22_19_1_0: the filter box, numbered entries with an eye on each, entry 288, single_door.ent, picked, and the Selected Node panel with its quest warning and Remove from world." shows="EDGEbuilder with the World tab on Sectors and the Sector drawer open to its left on exterior_-22_19_1_0: the filter box, rows of entries with their numbers, kinds and files, the streamed-in dots and eyes, and entry 288, V's door, picked." %}

## What you can do with an entry

| Do | Result |
|---|---|
| Click a row | The entry is picked: the **Selected Node** panel on the World tab describes it, and it gets an outline in the game when it is loaded and draws something. A quick tap of the right button in the world unpicks it (0.14.0) |
| Click it twice | Edit goes on and the camera flies to it. For an entry that places several copies (×3), it flies to the first copy (0.14.1) |
| **Add Pin** in the panel | A pin at the entry, seen from far off and through walls: the way to see an entry that has no outline. See [Pins and Look At](doors.html#pins-and-look-at) |
| Press its eye | It disappears from the game until you press the eye again or EDGEbuilder stops |
| **Remove from world** in the panel | The entry is removed as part of the open scene, and the bake keeps it removed, exactly as with a [door](doors.html#removing-and-bringing-back). **Restore** on the Scene tab brings it back. From 0.14.2 it takes along what the panel lists under **Takes along** (see [What a removal takes along](doors.html#what-a-removal-takes-along)) |
| **Copies** in the panel, for a ×2 or ×12 entry | Choose **All** or one copy before **Remove from world**. One copy is removed in a bake only (0.14.2). See [One copy of many](doors.html#one-copy-of-many) |

An entry that places a working door is picked as that door, so it also has **Open**, **Close** and **Lock**.

**The other way round.** To find which sector and entry placed something you can see, switch on [Pick under the cursor](doors.html#pick-under-the-cursor) and click it: its drawer names the **Node** and the **Sector** (0.14.0).

## Open in REDcode

From 0.14.1, a sector you see in the game opens in [REDcode's sector view](../redcode/sectors.html), the 3D view of a sector in VS Code, with the entry you picked picked there too.

| From | Press |
|---|---|
| The Sector drawer | The arrow in its title row, beside the ✕ |
| The Selected Node panel on the World tab | **Open in REDcode** |

Both show only when REDcode's REDnode package is in the game: REDcode puts it there itself. You need REDcode 0.10.18 or later, with a project open in VS Code. The REDcode window you used last opens the sector; VS Code doesn't come to the front.

**The first time, it needs your OK.** The message says so: in REDnode's Mod Manager, click **EDGEbuilder**, and under **Calls** allow `redcode.openSector`. Press the button again after that. Pressed again before the OK, it says it is still waiting, and counts the presses.

| The message says | Means |
|---|---|
| "Opened in REDcode" and the sector and entry | It worked: look at VS Code |
| "No REDcode window answered" | After about 4 seconds, no REDcode window took it. Start VS Code with REDcode and a project open |

It works the other way too: REDcode's **Show in Game** flies EDGEbuilder's camera to a thing you pick in its sector view. When the game's overlay is not taking the mouse, the camera still goes there, and EDGEbuilder says to press **F10** to look around and fly. With the editor camera switched off in Settings, it says the camera stays with V.

## Try it

Load a save at V's apartment in Megabuilding H10, with a scene open.

1. **World** tab, **Sectors**, **Near V**. Choose **Level 0**.
2. Type `-22 19` in the text box and click **exterior_-22_19_1_0**. The drawer says it has 853 entries and is streamed in now.
3. Type `door` in the drawer's filter and click **#288**. The panel shows V's door, and the door gets an outline.
4. Click **#289** twice: the camera flies to the elevator door.
5. Clear the filter, type `mesh`, and press the eye on a row with ●: that model disappears. Press it again: back.
6. With REDcode open in VS Code, press the arrow in the drawer's title row. Allow the call in the Mod Manager the first time, and press it again: the sector opens in VS Code.

The numbers above are game 2.5's. Game 2.51 numbered the entries again, so there they differ: V's door is **#238**. Filter by `door` and look for `single_door.ent`.

## Good to know

- **Entries that draw nothing** (a spot for a person, a light channel, a sound area) have nothing to outline. The panel still describes them.
- **Copies placed as one, on game 2.51.** An entry that places several copies of a mesh (×2, ×12) gets no outline on game 2.51, and doesn't disappear live when you remove it. Use **Add Pin** to see where it is. The panel says how many copies a removal takes, and its **Copies** row lets you remove just one, in a bake (0.14.2).
- **Levels and collision.** The game keeps some of an object's collision in coarser sectors, at levels 1 and up, not only beside the object at level 0. From 0.14.2, a removal looks in those too, for the outdoor parts of the world: the panel lists such pieces as "collision, 1 piece, level 1".
- **Bakes have sectors too.** A thing picked from a bake, yours or another mod's, has its sector read from the mod that holds it, or from your REDcode project before it is packed. Selected Node names the sector, with the details its record gives, and the Sector drawer can open it (0.14.1).
- **A project that replaces a sector.** If your REDcode project holds its own copy of a sector your scene removes from, ArchiveXL refuses those removals. The Bake tab warns you, and so does the command line's `bake --project` (0.14.2).
- **For other tools and assistants.** EDGEbuilder offers `select`, `focus` and `scenesEditing` through REDnode, so another tool or an AI assistant can pick an entry in the game or fly the camera to it. REDcode's sector view uses them for **Show in Game**.
- **A 3D view of a sector** and previews of changes are planned. See [EDGEbuilder's design](https://edgemodders.github.io/EDGEbuilder/world-objects.html).
