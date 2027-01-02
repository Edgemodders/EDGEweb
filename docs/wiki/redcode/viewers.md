---
title: Textures, meshes and sounds
section: REDcode
order: 7
description: "See and hear what a mod is made of in REDcode: the texture viewer, the 3D mesh viewer and Find Items, the audio player, the game's 73,000 sound effects, and replacing one. And the game itself in an editor tab, with Run Game in Tab. Animations and streaming sectors have their own pages."
reviewed: 2027-01-02
---

# Textures, meshes and <span class="y">sounds</span>

REDcode shows game files the way they look and sound, not only as data. Each viewer opens with a click, from your project or straight from Game Assets, with nothing to extract first.

| On this page | |
|---|---|
| [Textures](#textures) | The texture viewer |
| [Meshes in 3D](#meshes-in-3d) | The 3D view, [picking a part](#picking-a-part), [its light](#the-light), [models other tools open](#models-other-tools-open), and [which items use a mesh](#which-items-use-a-mesh) |
| [Animations](#animations) | In a section of their own, [EDGEanim](../edgeanim/): play, make and edit animations, with the Animation Timeline |
| [Streaming sectors](#streaming-sectors) | A piece of the game's world in 3D: on its own page, [The sector view](sectors.html) |
| [Sounds](#sounds) | The audio player, and its link to the [Lip Sync editor](lipsync.html) |
| [The game's sound effects](#the-games-sound-effects) | Browse and play all 73,000, and [replace one](#replacing-a-sound) |
| [The game in a tab](#the-game-in-a-tab) | **Run Game in Tab**: the game itself in an editor tab, beside your files |

## Textures

A texture (`.xbm`) is a picture the game wraps onto a shape or shows in its interface. It opens in the **texture viewer**: the image over a checkerboard, so you can see what's transparent, with its size.

| Button | Does |
|---|---|
| **Fit** | Scales the image to the pane |
| **1:1** | One texture pixel per screen pixel |
| **Pixels** | Sharp, blocky scaling, to see single pixels |

The same viewer opens `.dds` and `.tga` files, which VS Code can't show. In the Project view, PNG, JPG, BMP and TIFF open in it too, because a black texture is invisible in VS Code's own preview on a dark theme. In VS Code's own Explorer those files keep VS Code's preview: right-click one there and choose **Open With...**, then **REDcode Texture**, to get the viewer.

To see a texture's settings (its format, compression, flags), open it in the CR2W editor: see [Editing game files](editing.html#which-files-open-in-it). To change the picture, [export](export-import.html) it to PNG, edit it in any image editor, and import it back.

{% include shot.html caption="The texture viewer" src="/assets/shots/redcode/viewers-texture.png" alt="A normal map of a pair of shoes in the texture viewer, over a checkerboard, with the Fit, 1:1 and Pixels buttons at the top right." shows="A game texture open in the texture viewer, over the checkerboard, with the size and the Fit, 1:1 and Pixels buttons." %}

## Meshes in 3D

A mesh (`.mesh`) is a 3D shape. It opens on a **3D view** inside the CR2W editor. **Tree** shows the file's data; **3D** goes back.

| To | Do |
|---|---|
| Orbit | Drag |
| Pan | Right-drag, or Shift-drag |
| Zoom | Mouse wheel |
| Fit the model in view | **Frame** |

Two words first. A mesh is made of parts, called **submeshes**, and each part has a material. An **appearance** is one set of materials for those parts: the same jacket shape in black leather, in red, with a logo. One mesh usually has several.

- The **Appearance** list switches between the mesh's appearances. Each submesh then shows the material that appearance gives it.
- The **Submeshes** list on the right shows every part, with its material name and triangle count. Its checkbox shows or hides the part. When all the names begin the same way, the list leaves that beginning out; hover a row for the whole name.
- The toolbar picks the **LOD**, the level of detail: the game keeps simpler copies of a shape to draw at a distance. The most detailed comes first.
- It also turns on and off the **wireframe**, the **bounding box** and the **ground grid**, and shows the triangle count and the size in metres.
- **Find Items** lists the items in the game that wear this mesh. See [Which items use a mesh](#which-items-use-a-mesh).
- **Open in EDGEmat** puts the mesh on [EDGEmat](../edgemat/)'s Desk with the appearance shown open, to change its materials.
- Drag the **splitter** between the 3D view and the list to widen the list for long names. Double-click it for the default width. The width is kept for the window, and the animation view shares it.
- The panel is a **drawer**: the small arrow on the splitter, **P**, or a drag to the edge hides it, and the model gets its space. A narrow strip with the tab's name stays at the edge. Click the name to open it again.
- **Tree** and back to **3D** keeps the view as you left it: the camera, and in the other 3D views the animation and the sectors loaded.

{% include shot.html caption="The 3D mesh viewer" src="/assets/shots/redcode/viewers-mesh.png" alt="The Nokota Osprey rifle in the 3D view in flat colours on a ground grid: the LOD and appearance pickers, Wireframe, Bounds, Grid, Frame, Find Items and Open in EDGEmat in the toolbar, the triangle and size line, and the submesh list on the right." shows="A vehicle or weapon mesh from the game in the 3D view: the model coloured by material, the LOD picker and toggles in the toolbar, and the submesh list on the right." %}

Good to know:

- Game meshes are **coloured by material**, not textured.
- With [EDGEmat](../edgemat/) installed, the view shows the materials as EDGEmat renders them, approximately. See [EDGEmat in 3D](../edgemat/view-in-3d.html).
- With EDGEmat 0.4.0 or later, the view also draws glass and glowing parts, car paint with its mirror finish, graffiti and stickers as their shapes, hair as strands, and layered materials sharp up close, redrawn as you drag a slider in EDGEmat. An older EDGEmat doesn't send these.
- The view comes back on the appearance you were looking at after a window reload.
- Another tool can open the view on a given look, or switch an open tab to it, such as EDGEmat's **View in 3D** on a look's row.
- The view shows the **saved** file. Save to see your edits.
- An open mesh follows its file. When another tool changes it, such as EDGEmat adding a look, the tab reads it again by itself, with the camera and the hidden parts where you left them. A mesh with changes you haven't saved is left alone.
- A file that is open already comes forward where it is, also when another EDGE tool opens it.
- `.glb` and `.gltf` files, such as a mesh you exported to Raw, open in the same viewer. A model that carries its own materials and textures, such as one from Blender, shows them; **Shading** switches to flat colours.

### Picking a part

Click a part of the model to select it. It is outlined, fainter where other parts stand in front of it, and its row in **Submeshes** is marked. A click on a row does the same.

| To | Do |
|---|---|
| Bring the camera to a part | Double-click its row |
| Go to the next or the one before | The arrow keys, in the list |
| Show or hide the selected part | `Space`, or its checkbox |
| Show or hide every part | **Select All** and **De-select All**, the icons above the list |
| Select nothing | `Esc`, or click beside the model |

A click goes through what you can't see: through the gap in a fence, or an invisible part in front of graffiti, to the part you see behind it.

### The light

The mesh, animation and sector views light a model more like the game does. There is an environment for metal and gloss to reflect, and highlights are toned down so they don't turn flat white.

| Control | Does |
|---|---|
| **Light** | Sets the brightness, from 0.5× to 2.5×. A dark material is easier to read at 1.5× or more |
| **Fixed light** | Keeps the light still while you turn the model, to see how shine moves over it |
| **Room** or **Outdoors** | What shiny things reflect: a soft white room, or a street with sky, towers and ground. Polished car paint only looks polished with something to reflect, so it starts in **Outdoors**. Everything else starts in **Room**, until you pick |
| **Colour only** | On a mesh or a model: the colours exactly as the textures have them, with no light, shine, shadow or glow. Use it to compare a colour with another picture. The light controls do nothing while it is on |

The light you pick is the one the next 3D view opens with, in the same window.

{% include shot.html caption="Lit, and Colour only" shows="The same mesh in two REDcode 3D views side by side, with EDGEmat's materials: on the left lit as usual, on the right with Colour only on, the light controls faded. A jacket with a coloured print shows the difference well." %}

### Models other tools open

Another EDGE tool can open a model of its own in this view, such as a prop you are making. REDcode 0.10.21 lets such a tool do more here. Each tool adds its side in its own time, and its pages say when it has.

| In the view of a tool that supports it | |
|---|---|
| **Right-click a part** | A small menu opens at the cursor: the part's material, then what the tool can do with that part. Dragging with the right button still pans |
| **A tab beside Submeshes** | The tool shows its work there, a row per part: waiting, working, done. Each part changes on the model as it is done, and the one being worked on has a pulsing outline. **Before** and **After** switch between the model's own materials and the new ones |
| **Motion** | A part that will spin, swing, bob or slide in the game does so here. **Pause** stops it, such as to click a part, and **Play** goes on |
| **After a window reload** | The model keeps its tab, its camera and its hidden parts |

A model you open yourself, from the Explorer or a project, has no such menu.

### Which items use a mesh

**Find Items**, in the 3D view's toolbar, answers "which item is this?". It looks through TweakDB, the game's database, for the items whose look shows the mesh. The first time takes about 10 seconds, while TweakDB loads.

- Items that show the **appearance you're looking at** come first, then items showing **other appearances** of the mesh.
- Pick a row to open the item's [TweakDB record](tweakdb.html). The buttons on a row copy the record name, for [REDnode's Console](../rednode/overlay.html#the-console) or a tweak, or open the item's `.app` file.

Each row shows how the item reaches the mesh:

| On the row | What it is |
|---|---|
| The item's name in the game, and its record | The item, as the inventory shows it and as TweakDB knows it |
| The record's appearance name | The look the item asks for |
| The `.app` look | The entry in an `.app` file that the name leads to. An `.app` file is a list of looks, each naming the meshes it shows |
| The mesh appearance | The set of materials that look uses on this mesh |

It works for clothing and similar items: shoes, jackets, outfit sets, glasses, helmets, masks, food and drinks. It does not work for weapons, which choose their look another way. For a mesh no item shows, it lists the `.app` looks that use it, to open instead.

{% include shot.html caption="Find Items" src="/assets/shots/redcode/viewers-find-items.png" alt="The shoe mesh in the 3D view with the red_yellow_graphic appearance, and the Find Items list over it: three records under Shows red_yellow_graphic, named Sunny Ammo synthetic high-tops, then the other appearances of the mesh." shows="Find Items open over the 3D view of a pair of shoes: under Shows red_yellow_graphic, three item records with their names in the game, then the other appearances of the mesh below." %}

**Try it.** In Game Assets, filter for `converse mesh` and open `s1_055_pma_shoe__converse.mesh`. Pick `red_yellow_graphic` in the Appearance list and press **Find Items**. You should see `Items.CasualShoes_01_basic_01`, the Sunny Ammo synthetic high-tops, at the top.

## Animations

An animation file (`.anims`) opens on a 3D view of a body playing it. Animations have a section of their own in this wiki, [EDGEanim](../edgeanim/), starting with [the animation view](../edgeanim/watching.html): playing an animation on a body with its muscles, two or four views at once, synced sets, making animations from words for an average man or woman, a big man or V, two people in one animation, editing them in steps or on the Animation Timeline, Edit in Blender, and keeping them in the EDGE Library.

## Streaming sectors

A streaming sector (`.streamingsector`), a piece of the game's world, opens on a 3D view with every mesh drawn where the game puts it. It has its own page: [The sector view](sectors.html), with moving round, picking a thing and its materials, finding every copy of a mesh in the city, selecting many things, the sectors that reach in as layers, changing many things at once, and sector scripts.

## Sounds

A sound file opens in the **audio player**. Most `.wem` files in the game are voice lines, in the `localization` folders. `.opus` files open in it too.

- The player shows the sound's **waveform**. Click or drag on it to jump to a point.
- **Play** and **Loop** sit below it. `Space` plays and pauses.
- The toolbar shows the time, codec, channels and sample rate.
- **Save...** writes the sound to a file.
- **Open in EDGEwave** hands the sound to EDGEwave, the EDGE sound studio. See [Working with other tools](other-tools.html#edgewave).
- **Lip Sync** shows on a voice line the game has lip sync for, a moment after the sound loads. It opens the [Lip Sync editor](lipsync.html) at that line.

WAV, Ogg, MP3 and FLAC files keep VS Code's own preview, and offer the player under **Open With...**.

{% include shot.html caption="The audio player" src="/assets/shots/redcode/viewers-audio.png" alt="A voice line, a .wem file, in the audio player: its waveform, the Play and Loop buttons, the time 0:00.0 of 0:06.2, and Vorbis, mono, 48 kHz at the right." shows="A voice line (.wem) open in the audio player: the waveform with the play position, the Play and Loop buttons, and the codec and rate in the toolbar." %}

## The game's sound effects

The game's sound effects aren't separate files you can browse. About **73,000 sounds** are packed together, with an index file that groups them into **events**, such as a gunshot or a door, each with a few variations. Each sound is known by a number, its **hash**.

**REDcode: Browse Game Sounds**, in the Game Assets **`...`** menu, opens that index as a list.

- Type in the filter box to narrow the list by event name, tag or hash. All the words must match, for example `revol reload`.
- Click a row to play its first sound, or a number to play that variation.
- The arrow keys step through the list and play as they go.
- **Copy Hash** copies the hash of the sound that's playing. **Replace…** [replaces it](#replacing-a-sound) with your own. **Save...** writes it as an `.opus` file.
- **Open in EDGEwave** works here too.

Event names come from WolvenKit's list of events for game version 1.6. It names about 10,900 of the 16,100 events that have sounds; the rest show only their hash.

{% include shot.html caption="The game sound list" src="/assets/shots/redcode/viewers-sounds.png" alt="Browse Game Sounds with revol reload in the filter, 2 of 16,175 events: two reload events with numbered variations, the first variation playing, its waveform above with Pause and Loop." shows="Browse Game Sounds open: the filter box with a search such as revol reload, the list of events with numbered variations, one playing." %}

### Replacing a sound

You can replace any of the game's **sound effects** with a WAV file of your own, in one step. It needs a project open; without one, **Replace…** offers **New Project** or **Open Folder**.

1. In the game sound list, play the sound you want to replace and press **Replace…**.
2. If the event plays one of several sounds at random, REDcode asks: **Replace All** puts your WAV in for every one of them, **Only This One** for the one you picked. Replace only one and you hear yours only some of the time.
3. Pick your WAV.
4. Press **Pack and Play** in the message, with the game running under [REDnode](../rednode/), or **Pack and Install** and start the game.

| After | You should see |
|---|---|
| Step 3 | Your WAV copied to `source\raw\sounds\<hash>.wav`, named by the sound's hash, and imported at once: the Project view selects the new sound pack (`sfx_container_<number>.opuspak`) under **Archive**, beside a new sound index (`sfx_container.opusinfo`). Earlier replacements in the project stay. Replacing a sound you already replaced asks first |
| Step 4 | In the game, your sound plays where the old one did |

**Try it.** Filter the list for `cmn_generic_work_inhaler`, the sound of an NPC using an inhaler. It plays one of four sounds: press **Replace…**, then **Replace All 4**, and pick a WAV. Pack and Play, and watch an NPC use an inhaler.

Good to know:

- This was tested in the game by REDcode's developer, with the inhaler above.
- You can still do it by hand: save a WAV named by the hash (**Copy Hash**) anywhere under `source\raw`, and press **Import from Raw** on it.
- No rules for the WAV (length, mono or stereo, sample rate) are written down. Staying close to the original's length and channels is the careful choice.
- Every mod that replaces sounds carries its own copy of the game's one sound index. Two such mods can't both win: the game uses one index.
- With REDnode in the game, **Pack and Play** can swap a sound mod into the running game. See [Sound mods](pack-install.html#sound-mods).

**Voice lines** (`.wem`) can be exported to Ogg to listen to or edit elsewhere, but not imported back yet. See [Export and import](export-import.html#what-converts). A **new** line, with a voice and moving lips, is made in the [Lip Sync editor](lipsync.html#adding-a-line).

[EDGEwave](../edgewave/), the EDGE sound studio, builds on this to edit and mix sounds.

## The game in a tab

**Run Game in Tab** puts Cyberpunk 2077 itself in an editor tab, beside your files: change something, swap it in with [Pack and Play](pack-install.html#pack-and-play-into-the-running-game), and look, without leaving VS Code. It works on Windows only. It needs REDbridge running, as everything in REDcode does.

1. Open the command palette (`Ctrl+Shift+P`) and run **REDcode: Run Game in Tab**.
2. A tab named **Cyberpunk 2077** opens, black at first. If the game isn't running, REDcode starts it in Windowed mode at a size that fits the tab. If it is running, REDcode takes its window; with REDnode it first sets the game to a size that fits the tab.
3. When the game's window appears, it goes into the tab by itself, with no title bar.
4. Click the game to play. Press `Ctrl+Alt+Backspace` to give the mouse and keyboard back to VS Code.

{% include shot.html src="/assets/shots/redcode/viewers-the-game-in-a-tab.png" caption="The game in a tab" alt="A project's neon sign open in 3D on the left. On the right the Cyberpunk 2077 tab with V on a street in Little China, and under the game the line: Click the game to play, a Size list at 1280x720, Undock, and ctrl+alt+backspace returns to VS Code." shows="VS Code with a project's file open on the left and the Cyberpunk 2077 tab on the right showing the game, with the line at the tab's bottom: Click the game to play, the Size list, Undock and the release key." %}

The line at the bottom of the tab:

| Part | Does |
|---|---|
| The status | Says what is happening: starting the game, waiting for its window, **Playing.** while the game has the mouse, **Click the game to play.** when VS Code has it. It also says so when the tab is smaller than the game |
| **Size** | Changes the game's size while it runs. The game leaves the tab for about two seconds and comes back at the new size. It needs [REDnode](../rednode/) in the game, and fills a little after the main menu shows. Without REDnode it stays greyed out |
| **Undock** | Lets the game go: the tab closes and the game runs on as an ordinary window. With REDnode it is back at your own window mode, size and place within a few seconds; without it, those come back after the game ends. Closing the tab does the same |
| The key | Reminds you which key gives VS Code the mouse back: `Ctrl+Alt+Backspace`, or the one you set |

The tab behaves like any other:

- Cover it with another tab and the game hides; click the tab and it comes back.
- Split the editor, or drag the line between two halves, and the game follows, cut clean at the tab's edge.
- Drag the tab out into a window of its own, or back, and the game is on it again within a few seconds.
- With a game already running in its main menu, Run Game in Tab docks it and, with REDnode, sets it to a size that fits the tab.

Good to know:

- **Your settings come back.** To start the game windowed at a fitting size, REDcode changes the window mode and resolution in the game's settings file first. It puts your own back after the game ends, so the next normal start looks as it always did.
- **One VS Code window at a time.** If another window's tab has the game, the new tab says so and starts nothing. Close that tab first.
- **Closing VS Code** with the game in its tab leaves the game running as an ordinary window.
- **VS Code's popups**, such as the command palette, menus and hovers, are hidden under the game where they overlap it. Press the release key, then use them, or move the tab aside.
- The game is started from its own exe, not through Steam.
- With `redcode.pack.redmod` on, REDcode first checks that REDmod's files in the game are newer than the game, and asks if they aren't. See [Troubleshooting](troubleshooting.html#pack-install-and-the-game).
- Two settings change it: `redcode.gameView.resolution`, the size it starts the game at, and `redcode.gameView.releaseKey`, the key that gives VS Code the mouse back. See [Settings](settings.html#the-game-in-a-tab).
- Other extensions can open the tab through REDcode's API, and an assistant's `game_start` tool can ask for it: see [Assistants and MCP](assistants.html#what-it-can-do).

This was tested by hand in the game by REDcode's developer: starting the game in the tab, the release key, the sizes through REDnode, hiding and splitting, moving the tab to another window, Undock, docking a game that already ran, and closing VS Code with the game in its tab.
