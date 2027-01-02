---
title: The sector view
section: REDcode
order: 7.3
description: "A piece of the game's world in 3D in REDcode: moving round, picking a thing, its copies, links and materials (with EDGEmat's live edits), finding every copy of a mesh in the city, selecting many things, searching, the sectors that reach into this one as layers, changing what the selection shares at once, what other tools and an assistant draw there, sector scripts, and the running game: Open Sector Here and Show in Game."
reviewed: 2027-01-02
---

# The sector <span class="y">view</span>

The game's world is cut into **streaming [sectors](../glossary.html#sector)** (`.streamingsector` files), each a list of what stands in one piece of the map: buildings, props, decals, lights. A sector from the game or your project opens on a **3D view**, with every mesh drawn where the sector places it. **Tree** shows the file's data in the [CR2W editor](editing.html#sectors-nodedata-and-instanced-meshes); **3D** goes back, as you left it. To see both at once, put the [tree in its own tab](#the-tree-beside-the-view).

The view draws the sector; it does not move things. To change values, use the [Properties tab](#changing-many-at-once-the-properties-tab), a [script](#sector-scripts) or the tree, on your project's copy of the sector. To add, move or take out things without changing the game's sector files, ask [an assistant](#an-assistant-builds-there), or use [EDGEbuilder](../edgebuilder/) in the game.

| On this page | |
|---|---|
| [Moving round](#moving-round) | The mouse, the keys and the camera row |
| [Picking a thing and its materials](#picking-a-thing-and-its-materials) | What a thing is, how it really looks, and [changing its look live with EDGEmat](#changing-its-look-with-edgemat) |
| [Copies of an instanced mesh](#copies-of-an-instanced-mesh) | One entry, many copies |
| [Find Every Copy](#find-every-copy) | Every sector of the city that places a mesh |
| [Links](#links) | A thing's other entries, its node and its files |
| [More in the toolbar](#more-in-the-toolbar) | Markers, By material, Streamed, Coarser levels |
| [Selecting many things](#selecting-many-things) | Ctrl+click, a box, a Volume, the list, Only, Back and Forward |
| [Search](#search) | Select what a word finds |
| [Overlaps: the sectors that reach in](#overlaps-the-sectors-that-reach-in) | Other sectors in the same place, as layers, why each is listed, and [the world index](#the-world-index) that makes it quick |
| [Changing many at once: the Properties tab](#changing-many-at-once-the-properties-tab) | What the selection shares, set on all of it |
| [What other tools draw: the Tools tab](#what-other-tools-draw-the-tools-tab) | Another tool's places and things over the sector, [what an assistant shows you](#an-assistant-shows-you-a-place), and [what it can build](#an-assistant-builds-there) |
| [Sector scripts](#sector-scripts) | Small JavaScript files that find, select or change nodes, here and in layers |
| [The tree beside the view](#the-tree-beside-the-view) | To Tab, and the Sector tab in the bottom panel |
| [In the game](#in-the-game) | Open the sector where V stands; show a thing in the running game |
| [Old copies after a game update](#old-copies-after-a-game-update) | Finding and updating them |

**Try it.** In Game Assets, press **Search...**, type `exterior_-22_7_0_0.streamingsector` and open it: about 105 meshes drawn nearly 9,000 times, and 202 markers. Click the cardboard and bottles on the street, then turn on **Materials**: the cardboard is drawn with its own texture. Then Shift+drag a box over part of the street, and the list fills.

{% include shot.html caption="A streaming sector in 3D" src="/assets/shots/redcode/viewers-sector.png" alt="A streaming sector open on the 3D view: two blocks of buildings and a piece of street seen from above, the toolbar with Frame, Coarser levels, Streamed, Markers, By mesh, Materials, Volume, Touching, Scripts and Light, the camera row under it, four things in the selected list on the right, and the line below naming the picked mesh with Show in Tree, Open Mesh, Open in EDGEmat and Add Mesh to Project." shows="A streaming sector open on the 3D view: buildings and street seen from above, a few things selected and one outlined in the accent colour, the toolbar with Markers, By material, Materials, Streamed, Coarser levels, Volume, Scripts and Light, the camera row under it, the Selections, Overlaps and Properties tabs on the right, and the line below naming the picked mesh." %}

## Moving round

| To | Do |
|---|---|
| Orbit | Drag |
| Look round and fly | Hold the right button: move the mouse to look round where the camera stands, W, A, S and D to fly, Q and E to go down and up. The wheel changes the fly speed while you hold it. The cursor stays in place while you look round. As in [EDGEbuilder](../edgebuilder/) |
| Pan | Drag with the middle button, or with the left and Ctrl held |
| Zoom | The wheel. It goes towards the thing under the cursor, not the middle of the view |
| Fly close to a thing | Double-click it |
| Frame the picked thing | `F`, or **Frame** |

Shift makes any move faster, and Ctrl slower. Once you have clicked in the view, W, A, S, D, Q and E fly without the right button too.

The **camera row** under the toolbar does the same with buttons, for a touchpad, or when you'd rather click. **Zoom**, **Move** (forward, back, left and right), **Pan**, **Height** and **Orbit** move the camera while a button is held. **Speed** sets the fly speed (shown as ×1.0). **Top** looks down from above, on the picked thing or the sector, and **Reset** goes back to the view the sector opened with. **?** shows a line naming the mouse and keys.

The panel on the right is a drawer: the arrow on its divider, **P**, or a drag to the edge hides it, and the view takes its space. A strip with the tabs' names stays at the edge. Click a name to open the panel there.

## Picking a thing and its materials

Click a thing to pick it. It is outlined, and the Properties view shows its entry. The line under the view names its id, its mesh's file name, the appearance it uses and its materials; hover that line for the mesh's path and the material of each part. For a stand-in mesh the game draws only from far away (a proxy), the line ends with when the game hides it, such as "hidden closer than 102 m, farther than 348 m" (with REDbridge 0.21.0 or later). Beside it:

| Button | Does |
|---|---|
| **Show in Tree** | Goes to the thing's entry in the file |
| **Show in Game** | Shows the thing in the running game. See [In the game](#in-the-game) |
| **View in 3D** | Opens its mesh on its own in the [3D mesh view](viewers.html#meshes-in-3d), on the appearance it has here |
| **Open in EDGEmat** | Puts the mesh on [EDGEmat](../edgemat/)'s Desk, at the appearance this thing uses |
| **Add Mesh to Project** | Copies the mesh into your project. It asks first, because a change to the mesh then shows everywhere the game uses it |
| **Find Every Copy** | Lists every sector of the city that places the mesh. See [below](#find-every-copy) |

**Materials**, in the toolbar, draws the picked thing with its own materials, textures included. With EDGEmat installed, EDGEmat renders them; without it, REDcode does, with EDGEmat's renderer. A note says which. Like the mesh view's colours, it is approximate. Parts whose material can't be drawn show plain grey. With EDGEmat 0.4.0 or later installed, the world's **multilayered** materials (most buildings and the pavement), glass, glowing signs, graffiti and stickers are drawn too; with an older EDGEmat the layered ones come out a flat grey.

On a project's copy of a sector, a thing whose mesh is in the project too is drawn with the project's own materials.

### Changing its look with EDGEmat

With [EDGEmat](../edgemat/) 0.3.4 or later, you can change a thing's materials and watch the sector follow.

1. Turn on **Materials** and pick a thing, such as a building or a piece of sidewalk.
2. Press **Open in EDGEmat**. Its mesh goes on EDGEmat's Desk, and the note under the view says "Materials by EDGEmat, from its Desk".
3. In EDGEmat, change a layer's colour, or put another material on a part.
4. Within a few seconds the picked thing in the sector shows the change.

Only the picked thing is drawn from the Desk; the mesh's other copies keep the game's look. Pick another copy and it takes the Desk's look instead. Take the mesh off the Desk in EDGEmat, and turn **Materials** off and on, to see the game's look again.

## Copies of an instanced mesh

Some entries place one mesh many times, such as the panels of a canopy or the posts of a railing. Each copy is its own thing in the view, with an id ending `.<number>`, such as `#2579.3`.

- Pick one copy, and the entry's other copies are drawn in a paler shade round it, so you can see the whole entry. The selection list still counts the one you picked.
- **Show in Tree** goes to the entry, with that copy's line marked in its list of copies. See [nodeData and instanced meshes](editing.html#sectors-nodedata-and-instanced-meshes).
- **Transform**, in [Links](#links), goes to the copy's own transform, where its place is shown in metres. On a project's copy of the sector you can type a new place there.

**Try it.** Open `exterior_-6_4_0_2.streamingsector`, type `tech_canopy_a_underside` in the search box and press Enter: the canopy's pieces are selected. Press **Frame All**, then click one piece: its id ends `.<number>`, and its entry's other pieces turn pale round it. Press **Transform**: the tree shows that piece's place in metres.

## Find Every Copy

A change to a mesh shows everywhere the game uses it. **Find Every Copy** tells you where that is: every sector of the city that places the mesh, and how many copies stand in each. You find it:

- on the picked line in the sector view;
- in the right-click menu of a `.mesh` in Game Assets, and of one under **Archive** in the Project view;
- as the link **Every copy** beside a mesh's path in a file's tree;
- as **REDcode: Find Every Copy** in the Command Palette, for the mesh in the tab you are in, or one whose game path you paste.

**Try it.**

1. In Game Assets, press **Search...** and type `soda_can_f_trash.mesh`.
2. Right-click the mesh and pick **Find Every Copy**. The first time, REDcode needs the [world index](#the-world-index) and offers to build it, which takes about half an hour.
3. The list opens, titled with the count: in game 2.51, this can has 66,125 copies in 4,043 sectors. Type part of a sector's name to narrow it.
4. Press Enter on a row.

**You should see** that sector open in 3D, its cans selected and the camera at the nearest.

- From a picked thing, the nearest sectors come first, each with its distance. Otherwise the ones with the most copies do.
- Your project's own sectors count as you have them now, in place of the game's.
- **Copy path** on a row copies the sector's path.
- A mesh inside an entity, such as a door, a character or a device, isn't found: the sector places the entity, and the entity draws the mesh. REDcode says so when no sector places it.
- The very first search gets the index ready, which takes about 10 seconds more.

Tested by script.

{% include shot.html caption="Every copy of one can" shows="The Find Every Copy list over a sector's 3D view with one soda can picked: the title with the mesh's name, its number of copies and sectors, and rows of sectors, the first marked as this sector, the next with their number of copies, distance in metres and level, and the Copy path button on the highlighted row." %}

## Links

Under the picked line, **Links** names everything the picked thing is tied to. Click one to go there.

| Link | Goes to |
|---|---|
| **Node** | The thing's definition, in the tree (`nodes.<n>`) |
| **Inner** | For a cooked or instanced mesh: its inner record in the node's buffer |
| **Transform** | For one copy of an instanced mesh: its own transform |
| **2 placements** | When more than one entry places the same node, such as a fan placed twice: selects them all |
| The files | The mesh and the other files it uses. Each opens in REDcode, the mesh in its 3D view |
| **Show My Ad** | For an ad screen: asks which of your project's ads this one screen shows, and opens it in the [Ad Editor](../ad-editor/where.html#from-a-sectors-3d-view) |
| **Open Its Sector** | For a [layer's](#overlaps-the-sectors-that-reach-in) thing: opens its own sector in a tab, with it picked |

It works the other way too: in the tree, right-click a node or one of its inner records and pick **Select Placements in 3D**. The view goes to 3D with every entry that places it selected.

## More in the toolbar

- **Markers** shows the things that aren't meshes, such as entities, decals and lights, as markers.
- **By material** colours each thing by the materials its appearance names, instead of by mesh. Things that share a material share a colour: the tall buildings of a plaza are often one. The first time, a line counts the meshes as their material names are read.
- **Streamed** shows only what the game would draw from where the camera is. Fly closer and more appears. With REDbridge 0.21.0 or later it also goes by each mesh's hide distances: a stand-in for far away goes when you come close, as in the game, and a mesh goes when you fly farther away than the game shows it.
- **Coarser levels** adds the sectors that hold what is seen from far away over this one. There can be hundreds, so a bar over the view counts them as they are read, then as their meshes export. On a big street that can take several minutes the first time: click **Coarser levels** again to stop it and take them away. Hover the counts under the view to see each sector's own things, so you can tell whether one sector is drawn whole.
- **Light** and **Fixed light** work as in the [mesh view](viewers.html#the-light).
- When another EDGE tool adds buttons of its own, they are on the bar too. See [the Tools tab](#what-other-tools-draw-the-tools-tab).
- The first time, each mesh is exported, which takes a few seconds for a busy sector (Coarser levels can take minutes). After that a sector opens at once.
- After a window reload, the view comes back where you left it: the camera, what you had selected, and **Materials**.

## Selecting many things

The side panel has three tabs: **Selections**, **Overlaps** and **Properties**. A fourth, [**Tools**](#what-other-tools-draw-the-tools-tab), comes when another tool draws something. **Selections** lists what is selected. Empty, it says how to select.

| To | Do |
|---|---|
| Add a thing, or take it out | Ctrl+click it. The last one added is the current one, in the accent colour; the line below and the Properties view follow it |
| Select what is in a box on the screen | Shift+drag. Everything whose middle is in the box is selected. Hold Ctrl as well to add to what you had |
| Select what is in a box in the world | **Volume**: drag its base on the ground, move the mouse up for its height, and click. Everything inside is selected |
| Take long things too | **Touching**: roads, walls and other long things whose box reaches into yours count as well |
| Select what a word finds | Type it in the [search box](#search) at the bottom |
| Select everything shown, or nothing | `Ctrl+A`, or `Esc`, after a click in the view |

A volume keeps a handle on each face, to resize it, and a round one above, to move it along the ground. The selection follows. A click inside the volume still picks the thing there. `Esc` takes away the selection, the volume and Isolate; pressed before you draw, it turns Volume off.

In the list, click a row to fly to it and make it the current one. Hover a row for its buttons, icons named in their tooltips:

| Row button | Does |
|---|---|
| **Fly To** | Flies the camera to it |
| **Show in Tree** | Goes to its entry in the file |
| **Only** | Keeps just the selected things that draw this row's mesh |
| **All Copies** | Selects everything drawn here with this row's mesh too |
| **View in 3D**, **Open in EDGEmat**, **Add Mesh to Project** | As on the [picked line](#picking-a-thing-and-its-materials) |
| **Take Out** | Takes it out of the selection |

The buttons above the list act on the whole selection. They are icons too:

| Button | Does |
|---|---|
| **Back**, **Forward** | Go to the selection before or after, as a browser does with pages. Also after Clear or a script. A fast change, such as dragging a volume, is one step. The arrows grey out at either end |
| **Frame All** | Fits the view to everything selected |
| **Isolate** | Makes everything else see-through and ghostly. It follows the selection while it is on, and ends when nothing is selected. Press it again to see everything |
| **Add Meshes to Project** | Copies each selected thing's mesh into your project, each mesh once. One question names how many first |
| **Copy** | Copies one line per thing, its id and its mesh, to paste anywhere |
| **Clear** | Empties the selection. **Back** brings it back |

### All Copies

**Try it: every copy of one mesh here.** Click one soda can. In **Selections**, hover its row and press **All Copies**: every can drawn in the view with that mesh is selected. Press **Isolate** to see only them. **Back** returns to the one can. With several things selected, **Only** on one row first narrows the selection to that mesh. For the copies in the rest of the city, use [Find Every Copy](#find-every-copy).

{% include shot.html caption="A volume in a sector" src="/assets/shots/redcode/viewers-volume.png" alt="A see-through Volume box drawn on a street in a sector's 3D view, with a handle on each face and a round one above, 58 things selected and listed on the right, and Isolate on: what is outside the selection is drawn as faint red outlines." shows="A see-through Volume box drawn on a street in a sector's 3D view, with a handle on each face and the round one above, the things inside it selected and listed on the right, and Isolate on so everything else is ghostly." %}

## Search

The search box at the bottom of a sector's 3D view selects what it finds when you press Enter:

| You type | It selects |
|---|---|
| Part of a value, such as a mesh's path or a debug name | Every thing whose node data or node holds it. `soda` selects the soda cans |
| A class, such as `worldEntityNode` | Every thing of that class |
| Part of a cooked or instanced mesh's name, such as `catwalk` | The things that draw that mesh, and only those, not everything else its node places |

The status line says how many matched and how many things were selected. Esc clears the box and that line and keeps the selection; the selection list's **Back** returns to the one before.

Tested by script.

On a mesh's or an animation's 3D view, the same box finds values in the file, and shows the matches in **Tree**.

## Overlaps: the sectors that reach in

One sector alone doesn't show everything the player sees in a place. The cells next to it, the coarser sectors drawn from far away, and quest sectors all add things there. **Overlaps**, the side panel's second tab, lists the sectors whose things meet the one you opened, and lets you draw each of them as a **layer**.

A sector is listed when one of its things meets one of the opened sector's own things, each by its own box. A box around a whole sector would list far too much, because a sector's few far-flung things stretch it.

### Finding them

1. Click **Overlaps**. A spinner counts the sectors checked ("Checking 120 of 3,107…"), and rows appear as they are found.
2. The rows come in groups, each with its colour, such as **Neighbours** (the cells beside this one), **Other levels** (the coarser sectors over it) and **Global** (quest and always-loaded sectors, collapsed at first, since many load only while their quest runs).
3. Hover a row for its level, how many of its things matched, and its variants.

Above the list, these change what counts:

| Control | Does |
|---|---|
| **Helpers** | Lets occluders, collision and other helpers that are never drawn take part. Off at first |
| **Proxies** | Lets the stand-in meshes for far away take part. Off at first. A stand-in the game never hides up close counts as detail, so it always takes part |
| **Nearby** | Grows each box by this many metres, to find things that almost touch |
| **Sector**, **Area** | Search against the whole opened sector, or only a box: the [Volume](#selecting-many-things), six typed numbers, or **Camera**, a 50 m box round the point the view orbits. Drag the Volume's handles and it searches again |

A box that is plainly wrong, such as an occluder placed at the world's origin, is left out, and the status line says so.

### The world index

**REDcode: Build World Index** reads every sector of the game once, and writes down what stands where. It takes about half an hour and about 900 MB on your PC. After that, Overlaps answers in a second or two anywhere in the city, and it also finds things that reach out past their own sector. [Find Every Copy](#find-every-copy) needs it.

- A notification shows how far it is. You can keep working, and **Cancel** it: the next build goes on from where it stopped.
- The first time you search without it, REDcode asks whether to build it, once per session. **Build World Index** also stays in the Overlaps tab.
- A game update makes it out of date, and REDcode says so. **REDcode: Rebuild World Index** starts it again from nothing.
- The other EDGE tools and your assistant can use the same index. Nothing from the game is shared or uploaded: it's made on your PC, from your own game.

### Why a sector is listed

Click a row to open its **Why** lines: each of that sector's things beside the opened sector's thing it meets. Hover a line for both boxes. Click a line to select both things and frame them; if the layer was off, it's turned on first.

**Copy Diagnostics**, the copy icon at the top, copies the whole search to paste into a bug report: what was searched, the counts, what was left out and why, and every match with its boxes.

### Drawing layers

Set a layer to **Ghost** to draw its things see-through in one tint, dark red unless you choose another, or **Shown** to draw them like the opened sector's. **Off** hides it again. A spinner shows on the row while its meshes load.

The swatch at the top of the tab is the ghost tint. Click it to open a colour picker: ghosted layers change as you move the colour, and your choice is kept for every window. **Default Tint**, beside it once you've changed it, brings back dark red.

A layer draws only its things that matched, so turning one on is quick and the view stays readable. Tick **Full** on its row to draw the whole sector.

| You can | How |
|---|---|
| Turn a whole group on or off | The switch on the group's heading |
| Turn every layer off | The **×** at the top of the tab |
| Pick a layer's thing | Click it, ghosted or shown. The line under the view names its sector and says "(a layer's)" |
| Select a layer's things | Ctrl+click, a box or a volume, as in the opened sector. In **Selections** their rows start with their sector's name, such as `exterior_-22_6_0_0#455.2` |
| Open a layer's sector | The open icon on its row, or **Open Its Sector** in a picked thing's [Links](#links): the sector opens in its own tab |
| Change a layer's things | Run a [script](#sector-scripts) on **This Sector and Its Layers On** |

- Without the [world index](#the-world-index), the first look at a place takes about a minute and a half, because REDcode reads every sector that might reach in. It keeps what it found, so the next time takes about a second. With the index, every place answers in a second or two.
- **Search Again** beside the count runs the same search on the files as they are now.
- Every layer starts **Off** when you open a sector. Layers are not kept when the tab closes.
- A layer is drawn from your project's copy of its sector when the project has one. Its matches are worked out on the game's copy, so use **Full** if you have moved things in the project's.
- The [Properties tab](#changing-many-at-once-the-properties-tab) changes only the opened sector's own things.

**Try it.** Open `exterior_-22_7_0_0.streamingsector` and click **Overlaps**. After a moment: "4 sectors reach in". Click `exterior_-21_7_0_0` to see its Why lines, and click one: both things are selected and framed. Then set the row to **Ghost**, and tick **Full** to see the whole neighbour.

Tested by REDcode's developer and by script.

{% include shot.html src="/assets/shots/redcode/sectors-overlaps-why.png" caption="Why a sector is listed" alt="A sector's 3D view with the Overlaps tab open: 4 sectors reach in, Sector, Area, Nearby, Helpers and Proxies above the list, the row exterior_-21_7_0_0 set to Shown and opened to its three Why lines, and in the view a planter and the piece of sidewalk it meets, selected and framed." shows="The Overlaps tab with Helpers, Proxies, Nearby and Sector and Area above the list, one row opened to its Why lines (each of its things beside the opened sector's thing it meets), and in the 3D view the two things of the clicked line selected and framed." %}

{% include shot.html src="/assets/shots/redcode/sectors-the-overlaps-tab.png" caption="The Overlaps tab" shows="A sector's 3D view with the Overlaps tab open: rows grouped as Neighbours, Other levels and Global, each row with its Off, Ghost and Shown switch and an open icon, one row set to Ghost and its things drawn see-through in light blue around the opened sector." %}

## Changing many at once: the Properties tab

**Properties**, the side panel's third tab, shows what every selected thing shares, so you can change a value on all of them in one go. Select the things first, in any way above.

The tab has two parts:

| Part | What it holds |
|---|---|
| **Node data** | How each placement streams: its streaming distance, priority, flags and the like |
| **Node** | What is drawn and how: its appearance, whether it casts shadows, whether it shows in the game, and the like |

Several placements can share one node, such as the copies of an instanced mesh: that node is changed once. With things of several kinds selected, the heading says how many kinds, and only what every kind has shows.

- A value shows when every selected thing has it. Where they differ it says **mixed**.
- Only plain values show: numbers, text, names, yes or no, and choices from a list. The numbers that tie a sector together, such as `nodeIdx` and `instanceIndex`, are left out on purpose: one value for all of them would break it.
- Change a value (type it and press Enter, tick a box, or pick from a list). A question says how many values change. **Apply** sets them as one edit, which one `Ctrl+Z` takes back. **Show List** writes each change to the REDcode output first, then asks again.
- On the game's copy of a sector, the question offers **Add to Project and Apply** (or **Open the Project's Copy and Apply** when the project has one): REDcode adds the sector to your project, opens the copy with the same things selected, and makes the changes there, unsaved. The game's files never change.

**Try it.** In your project's copy of `exterior_-22_7_0_0`, type `soda` in the search box to select the soda cans, open **Properties**, set `streamingPriority` to `5` and press Enter. The question names the changes; **Apply**. One `Ctrl+Z` takes them all back.

Tested by REDcode's developer and by script.

{% include shot.html caption="The Properties tab" src="/assets/shots/redcode/sectors-the-properties-tab.png" alt="A project's copy of a sector in the 3D view with four soda cans selected and the Properties tab open: the Node data and Node sections with their values, several reading mixed, streamingPriority set to 5, and the question saying the change would set 4 values, with Apply, Show List and Cancel." shows="A sector's 3D view with soda cans selected and the Properties tab open: the heading naming how many node data entries and nodes are selected, the Node data and Node sections with their values, one reading mixed, and the question after a change: how many values change, with Apply and Show List." %}

## What other tools draw: the Tools tab

Another EDGE tool that supports it can draw its own things over the sector you have open: the places and areas of a quest, where people stand in a scene, what a camera sees, or whole meshes standing in the street. So can [an assistant](#an-assistant-shows-you-a-place). None of it is written to the sector: it is there to look at and work with. It works since REDcode 0.10.21, and each tool adds its own side in its own time; its pages say when it does.

**Tools**, the side panel's fourth tab, comes when something is drawn. It lists what each tool shows, under the tool's name:

| You can | How |
|---|---|
| Show or hide a group | The checkbox on its row |
| Fly to it | Click the row, or **Fly To** |
| Work on one thing | Click it in the view. The tool is told which, and can put its own buttons on the line under the view |
| Move a thing that the tool lets you move | Pick it, then **Move**, **Turn** or **Scale**, and drag a handle. Several at once works. Hold Ctrl for even steps, and press Esc before you let go to put it back |
| Give a tool a place | When it asks, click the spot in the street. Esc stops |
| See what is missing | A row says how many of its things could not be drawn or found |

What you move belongs to the tool, so undo it there: `Ctrl+Z` in the sector view takes back the sector's own changes.

A tool can also make the sector's own things see-through, hide them or light them up, and show another material on every copy of a mesh. Its checkbox in **Tools** shows the sector as it is again.

### An assistant shows you a place

An [assistant](assistants.html) connected to REDcode can draw in the sector view too, so you see what it means before anything is made.

**Try it.** Connect an assistant, keep VS Code open with REDcode 0.10.21 or later, and ask: *"Show me in REDcode's sector view where you would put a street lamp near this bench"*, with the id from the picked line, such as `exterior_-22_7_0_0#455.2`.

1. The sector opens, or comes forward, and the camera goes to the place. You see a mark with a name, or a box the size of the lamp. It can draw the lamp itself too.
2. **Tools** lists it under **Assistant**. Hide it with its checkbox.
3. Ask for changes in words: *"two metres to the left, and turn it to the road"*. It draws the new place instead.
4. When it's right, ask it to [build it](#an-assistant-builds-there), or press **Take Away**.

Closing the tab takes the drawing away too. Nothing is written until you ask for it to be built.

{% include shot.html caption="An assistant shows where a lamp would stand" shows="A sector's 3D view with an assistant's drawing over it: a named mark and a box where a street lamp would stand beside a bench, the bench lit up, and the Tools tab open on the right with the rows under Assistant, their checkboxes and the Take Away button." %}

### An assistant builds there

With REDbridge 0.25.0 or later, which REDcode 0.10.21 brings, an assistant can put new things into the world and change the game's own, without replacing one of the game's sector files. It writes a small sector of your own into your project, and a file beside it, ending `.archive.xl`, which tells [ArchiveXL](../glossary.html#game-and-modding-terms) what to add, move or take out. Your mod then needs ArchiveXL in the game.

| You ask | What happens |
|---|---|
| *"Put a street lamp where you showed me, one I can't walk through"* | It finds a lamp among the game's meshes and adds it, with a collision box fitted to it. Without one, V walks through a placed mesh |
| *"Copy this light and this bench to the other side of the street"* | It finds both in their sector and adds copies of them, as the game has them, at the new places |
| *"Move the parked car two metres back, and take out the bin"* | It finds their entries in the game's sector, and writes one as moved and the other as removed |
| *"Take out just the third piece of this fence"* | The fence is one entry with many [copies](#copies-of-an-instanced-mesh). Only that copy goes. The rest stays |

Give it the id from the line under the view, and it knows exactly which thing you mean.

- Nothing changes in the game until the project is packed and installed and the game has started again. Then it applies to everyone who installs your mod.
- It writes only into your project. If something in the request doesn't fit, it writes nothing and says everything that is wrong.
- A copied **entity**, such as a device put together from several parts, can lose what the sector said about its parts, such as how bright its light is. A copied light or mesh keeps everything.

[Assistants and MCP](assistants.html#building-in-the-world) goes through one from start to finish.

## Sector scripts

A sector has thousands of nodes. Finding the few with a wrong value by hand is hopeless; a short script does it in a moment. A **sector script** is a small JavaScript file that visits every node, or the selected ones, and selects them, changes a value, or hands them to an assistant.

**Scripts**, in the sector view's toolbar, opens VS Code's own menu of scripts, grouped by where they live:

| Group | Where the files are |
|---|---|
| The project's scripts | `.redcode\scripts` in the project folder. Never packed into the mod |
| Your scripts | `%APPDATA%\Edgemodders\redcode\scripts`, offered in every project |
| Examples | Shipped with REDcode, read-only: **Short streaming distance**, **Raise short streaming distances** and **Every copy of these meshes** |

- **Enter** runs a script on every node. The buttons on its row are **Run on Selection**, **Debug**, **Edit** and **Remove**. An example has **View** and **Copy to My Scripts** instead.
- With [layers](#overlaps-the-sectors-that-reach-in) on, a run first asks: **This Sector**, or **This Sector and Its Layers On**. With the layers, the script visits their drawn things too, and can select and change them. Changes in several sectors are asked about once, and each lands in that sector's own tab, so `Ctrl+Z` in one takes back only its changes. The game's sectors are added to the project together.
- **New Script…** asks for a name and where it goes (this project or your scripts), and opens a new file from a template. **Open Scripts Folder** opens the folder.
- While a script runs, the button shows a spinner, and **Stop** ends it at once. VS Code stays responsive: a script runs in its own process.
- When it ends, the line under the view says what it did, such as "Short streaming distance: 68 selected, 0 changed, 1,233 nodes", and how the selection changed, such as "selection 20 → 72". Its log lines go to the REDcode output.

**Changes** are shown before they're made. A script that sets values asks first, with the number of changes, **Apply** and **Show List**, and Apply makes them one edit, which one `Ctrl+Z` takes back. As with the Properties tab, values change only in a project's copy of a sector: on the game's, one answer, **Add to Project and Apply**, adds the sector, opens its copy and makes the changes there.

**Safety.** A script is code that runs with your rights. Scripts run only in a trusted folder (VS Code's Workspace Trust). A script REDcode did not make, such as one you were sent, first opens beside a question, "It has not run on this computer before", and runs only after **Run**. REDcode then knows the script by what it says. If it changes outside REDcode, such as when an assistant rewrites it, it's shown and asked about again: "It was changed outside REDcode since it last ran here". A script you change and save in VS Code's own editor stays known.

### Writing one

A script is one `.mjs` file. This is the example that raises short streaming distances:

```js
export default {
  name: "Raise short streaming distances",
  description: "Sets streaming distances under 45 m to 90 m",
  visit(node, ctx) {
    if (node.streamingDistance < 45) {
      ctx.select(node);
      node.set("streamingDistance", 90);
    }
  },
};
```

`visit` is called once for each node. A script can give `run(ctx)` instead, to work through `ctx.nodes()` itself.

| A `node` has | |
|---|---|
| `id`, `entry` | Its id, `<sector>#<entry>`, as the sector view, ArchiveXL and REDnode name it |
| `type`, `mesh`, `appearance`, `position`, `streamingDistance` | The usual facts, read from the node and its node data entry |
| `get(path)`, `set(path, value)` | Any value by its path in the node's JSON. `set` only proposes a change, made on **Apply** |

| `ctx` has | |
|---|---|
| `nodes()`, `selected()` | Every node, and the ones selected in the view |
| `select(node)`, `deselect(node)` | Build the selection the view shows when the script ends |
| `log(...)` | A line in the REDcode output |
| `game.read(path)` | Another game or project file, as JSON |
| `tools.call(extension, method, ...)` | Another EDGE tool's API, such as EDGEmat's |
| `agent.request(text, nodes)` | Hands nodes to an assistant, below |

**Debug**, on a script's row, runs it under VS Code's own debugger: it stops at your breakpoints, and you can hover values and step through.

### Handing work to an assistant

`ctx.agent.request("Check these for wrong values", nodes)` saves a request in the project's `.redcode\requests` folder and copies a short prompt, such as "Do REDcode request 1…". Paste it to Claude Code: it reads the request with `redcode-mcp`'s `request_get`, does the work with the sector tools, and marks it done with `request_done`. An assistant can also write a script for you with `script_write`; it shows in the Scripts menu at once, and runs only after the first-run question. See [Assistants and MCP](assistants.html#what-it-can-do).

**Try it.** Open `exterior_-22_7_0_0.streamingsector` from Game Assets, press **Scripts** and pick **Short streaming distance**: 68 of its 1,233 nodes are selected, the ones the game stops drawing closer than 45 m. Then pick **Raise short streaming distances** and **Show List** to see the 68 changes it would make.

Tested by REDcode's developer, Debug and the requests included.

{% include shot.html src="/assets/shots/redcode/sectors-the-scripts-menu.png" caption="The Scripts menu" shows="The Scripts menu open over a sector's 3D view: the project's scripts, your scripts and the three examples, the row buttons Run on Selection, Debug, Edit and Remove on the highlighted one, and New Script… and Open Scripts Folder at the bottom." %}

## The tree beside the view

**Tree** swaps the 3D view for the file's data. To see both at once:

| Where | How |
|---|---|
| **An editor tab of its own** | On the Tree, press **To Tab**. Drag the new tab beside or below the 3D view, or out into its own window |
| **The bottom panel** | The **Sector** tab, beside Output and Terminal, shows the tree of the file you're on |

They stay in step: a pick in the 3D view selects its entry in the tree, and a click on an entry in the tree picks the thing in 3D. **To Tab** works on a mesh's and a table's Tree too.

{% include shot.html src="/assets/shots/redcode/sectors-tree-beside.png" caption="The tree beside the view" alt="A sector's 3D view on the left with one soda can selected, drawn in green beside a planter, and the same file's tree in its own tab on the right, open at the can's nodeData entry 54 with its values." shows="A sector's 3D view with the tree in its own tab beside it: a soda can picked in 3D, and its nodeData entry selected and shown in the tree on the right." %}

## In the game

With the game running with [REDnode](../rednode/) and a save loaded, REDcode and the game work on the same place.

| Command or button | Does | Needs |
|---|---|---|
| **REDcode: Open Sector Here**, in the Command Palette | Opens the sector V stands in, in the sector view, with the thing nearest V picked: the interior when V is inside one, else the street's level 0 sector. Your project's copy when the project has one | REDnode |
| **Show in Game**, on the picked line and on each selected row | [EDGEbuilder](../edgebuilder/) flies its camera to the thing in the running game, with Edit on. A thing too far away says it's not streamed in yet. If EDGEbuilder is closed in the game, REDcode asks you to open it first | REDnode 0.101.0 or later, and EDGEbuilder 0.13.2 or later in the game. An older REDnode needs its MCP server on |
| A pick in REDcode | EDGEbuilder's Sector drawer picks the same thing | The same, after the first **Show in Game** you allowed |

**The first time in each game session, the game asks.** Press **F10** in the game for the mouse, and **Allow** REDcode. After that it goes straight through until you close the game.

**Change it and see it live.** Show in Game is also how you see a changed material without restarting: change it in EDGEmat, switch EDGEbuilder's Edit off, press Pack and Play, and press Show in Game again. [Live editing](../live-editing.html#the-camera-loop) has the steps.

It also works from the game's side: EDGEbuilder's **Open in REDcode**, or an assistant in the game, opens a sector in REDcode at a thing, through REDcode's REDnode package. The REDcode window you used last with a project opens it.

If the game isn't running, **Show in Game** says so and offers **Run Game**. When the game has REDnode but no EDGEbuilder, REDcode offers EDGEbuilder's Nexus page, once.

**Try it.**

1. Start the game with REDnode and load a save. Stand V in a street.
2. In VS Code, open the Command Palette (`Ctrl+Shift+P`) and run **REDcode: Open Sector Here**. The street's sector opens, with a thing near V picked.
3. With EDGEbuilder in the game, press **Show in Game** on the picked line, and press **F10** and **Allow** in the game if it asks. EDGEbuilder's camera flies to the thing.
4. Pick something else in REDcode: EDGEbuilder picks it too.

## Old copies after a game update

When the game updates, it can renumber what's inside a sector. A copy you put in your project before the update then no longer fits: things can be missing in the game, or a change lands on the wrong one.

REDcode looks for this when a project opens. If it finds an old copy, it says so:

1. Press **Review and Update...**. It shows which sectors are old and what differs.
2. Confirm. REDcode puts the game's current sector in place of your copy, and keeps the old one in the project's `.redcode\backup\sectors`.
3. Make your own changes again in the new copy. They aren't carried over.

**REDcode: Check Sector Copies** looks again at any time.
