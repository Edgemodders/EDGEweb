---
title: REDcode settings and commands
nav_title: Settings and commands
section: REDcode
order: 13
description: "Every REDcode setting with its default and when to change it, the Keys view for the AI service keys the EDGE tools share, every REDcode command with its icon, the keyboard shortcuts, and the editors it adds to Open With."
reviewed: 2027-01-02
---

# Settings and <span class="y">commands</span>

| On this page | |
|---|---|
| [Settings](#settings) | [Game and REDbridge](#game-and-redbridge), [Projects and packing](#projects-and-packing), [The game in a tab](#the-game-in-a-tab), [Export and import](#export-and-import) |
| [The Keys view](#the-keys-view) | The AI service keys every EDGE tool shares, and which tools may read each |
| [Commands](#commands) | By where they live, with their icons |
| [Keyboard shortcuts](#keyboard-shortcuts) | The shortcuts in one place |
| [Editors under Open With](#editors-under-open-with) | Which editor opens which file |

## Settings

Open VS Code's settings (`Ctrl+,`) and search for `redcode`. Most people never change any of these: REDcode finds the game and fetches REDbridge on its own.

{% include shot.html caption="REDcode in VS Code's settings" src="/assets/shots/redcode/settings-editor.png" alt="The Settings editor filtered to redcode, 24 settings found: Author, Blender Path, Bridge Path, Bridge Repository and Bridge Update Check." shows="VS Code's Settings editor filtered to redcode, showing the game path, bridge path and pack settings." %}

### Game and REDbridge

| Setting | Default | What it does | Change it when |
|---|---|---|---|
| `redcode.gamePath` | Steam's default folder, `C:\Program Files (x86)\Steam\steamapps\common\Cyberpunk 2077` | The Cyberpunk 2077 folder, the one with `bin`, `archive` and `r6`. If it isn't the game, REDcode offers one it finds on start | The game is somewhere else. **REDcode: Set Game Folder** sets it for you: in your user settings, or in the workspace's when the workspace has its own value |
| `redcode.bridgePath` | empty | Path to `REDbridge.exe`, or its folder. **Install REDbridge** fills it in. While it is empty, REDcode only finds a REDbridge that is on your PATH; none comes inside the extension | Rarely. Write the old value down before you change it by hand, so you can go back: Install REDbridge overwrites it |
| `redcode.dotnetRoot` | empty | Where the .NET 10 runtime is, for REDbridge only, when it's installed for your user rather than the whole PC | REDbridge can't find a .NET runtime that is installed |
| `redcode.bridgeRepository` | `Edgemodders/REDbridge` | The GitHub repository Install and Update REDbridge download from | Only if told to, for example to test a REDbridge build |
| `redcode.bridgeUpdateCheck` | on | Asks GitHub once per session whether a newer REDbridge exists, and offers it | You'd rather update by hand |

> **Never set `DOTNET_ROOT` for your whole Windows account.** Every .NET program then looks only there, which breaks other tools. Use `redcode.dotnetRoot`, which applies to REDbridge alone.

### Projects and packing

| Setting | Default | What it does | Change it when |
|---|---|---|---|
| `redcode.author` | empty | Your name, written into new projects | Set it once |
| `redcode.pack.clean` | on | Empties `packed` before packing, so a file you removed doesn't linger in the mod | Rarely. Keep it on |
| `redcode.pack.redmod` | off | Packs the project as a REDmod under `packed/mods/<mod name>` | You want to ship a REDmod. See [Packing as a REDmod](pack-install.html#packing-as-a-redmod) |
| `redcode.statusBar.runGame` | on | Shows the **Run Game** button in the status bar, at the bottom of the window | You don't want it there |
| `redcode.launch` | `auto` | How Run Game starts the game: `auto` (through Steam for a Steam install, else the exe), `steam` or `exe` | Steam doesn't start the game the way you want |
| `redcode.rednode.installPackage` | on | When the game has REDnode, installs and updates REDcode's small REDnode package, `redcode`, in REDnode's apps folder. It tells REDnode mods, such as EDGEbuilder, and assistants which project is open in REDcode | You don't want REDcode to add anything to the game folder |
| `redcode.loc.language` | `en-us` | The language of the texts in the LocKeys view and the LocKey hover, and of the text file Add to Project Onscreens writes to. **LocKey Language...** sets it | You play or mod in another language |

### The game in a tab

For [Run Game in Tab](viewers.html#the-game-in-a-tab).

| Setting | Default | What it does | Change it when |
|---|---|---|---|
| `redcode.gameView.resolution` | `auto` | The size the game is started at in its tab. `auto` takes the larger of 1280x720 and 1920x1080 that fits the tab; or name a size from the game's own Video settings, such as `2560x1440`. The game starts Windowed at that size, and your own window mode and resolution come back after it ends | You want the same size every time, whatever the tab's size |
| `redcode.gameView.releaseKey` | `ctrl+alt+backspace` | The key that takes the mouse and keyboard back from the game, such as `pause`. Not `escape`: the game uses it | Another program already uses Ctrl+Alt+Backspace. The tab says so when it does |

### Export and import

| Setting | Default | What it does | Change it when |
|---|---|---|---|
| `redcode.export.textureFormat` | `png` | The image format Export to Raw writes for textures: `png`, `tga`, `dds`, `bmp`, `jpg` or `tiff` | Your image editor prefers another format |
| `redcode.export.meshFormat` | `glb` | Meshes as one `.glb` file, or `gltf` for a `.gltf` with its `.bin` | Your 3D tool prefers `.gltf` |
| `redcode.export.meshMaterials` | on | Exports a mesh's materials and their textures with it | You only want the shape |
| `redcode.export.meshLods` | off | Exports every level of detail (LOD) of a mesh, each named `_LOD_1`, `_LOD_2` and so on, not only the most detailed one | You want to edit the simpler copies the game shows at a distance too |
| `redcode.import.keepSettings` | on | Import keeps the settings of the file it replaces: a texture's format, compression and flags, a mesh's materials | You want WolvenKit's defaults instead |
| `redcode.blenderPath` | empty | `blender.exe`, or its folder, for Edit in Blender. REDcode fills it in when it finds Blender | REDcode can't find your Blender |
| `redcode.radVideoToolsPath` | empty | `radvideo64.exe` of the free RAD Video Tools, or its folder. The [Startup Editor](../startup-editor/) and the [Ad Editor](../ad-editor/) make the game's videos from your MP4 files with it. REDcode fills it in when it finds them | You installed RAD Video Tools somewhere else |

## The Keys view

Some EDGE tools use an AI service on your own account: Uthana for [making animations](../edgeanim/making.html#making-a-clip), and OpenAI, Anthropic, Gemini, ElevenLabs or Tripo in other tools. Each needs your **[API key](../glossary.html#api-key)** for it. The EDGE tools share one store of keys, in VS Code and in the game, so you type each key once. REDcode keeps that store for every EDGE tool in VS Code: the others ask REDcode for a key, and REDcode asks you.

The **Keys** view is in REDcode's sidebar, below LocKeys. It starts folded: click its title to open it. It needs REDbridge 0.18.0 or later, and says so on an older one.

| A row shows | Means |
|---|---|
| `…abcd · used by EDGEwave` | Set: the key's last 4 characters, and the tools that have read it. The key itself is never shown |
| `…abcd · not used yet` | Set, and no tool has read it yet |
| `…abcd from GEMINI_API_KEY` | An environment variable on your PC holds the key, and wins over the store. Change it where the variable is set |
| can't be read here | Saved by another Windows user or on another PC. Set it again |
| not set | No key yet |

Hover a row to see when the key was saved and which tools you allowed or refused.

| Button | Does |
|---|---|
| **Set Key...** (a pencil) | Opens a box that shows dots: paste the key and press Enter. A key that doesn't look right for its service is refused, with the reason, and the box asks again. Escape leaves the key as it was |
| **Remove Key...** (a bin) | Removes the key for every tool, after asking |
| **Forget Tool Permissions for This Key...** (an unlock) | Shows on a key some tool has asked for. It lists the tools and your answers, then forgets them for this key only: each tool asks again next time |
| **Add a Key for Another Service...** (a plus, in the title bar) | Adds a row for a service not in the list |
| **Refresh Keys** (a circling arrow, in the title bar) | Reads the store again |
| **Forget Tool Permissions for Keys** (in the view's **`...`** menu) | Forgets every answer, for every key |

**Asking you.** The first time a tool wants a key, REDcode asks, for example "EDGEwave wants your ElevenLabs key", with **Allow** and **Don't Allow**, and remembers your answer for that tool and that key. After a **Don't Allow**, the tool can tell that you said no, rather than that no key is set, so it doesn't keep asking you to type one. Closing the question without an answer saves nothing: it asks again next time.

The keys are the same ones REDnode's [Keys panel](../rednode/settings.html#shared-keys) shows in the game, kept encrypted for your Windows account in `%APPDATA%\Edgemodders\keys`. A key set in the game shows here at once, and the other way round.

{% include shot.html caption="The Keys view" src="/assets/shots/redcode/settings-keys.png" alt="REDcode's Keys view in the side bar: Anthropic set, showing its last four characters and used by REDagent, with the pencil and bin buttons on its row; Google Gemini, OpenAI, ElevenLabs, Tripo and Uthana not set. The key in the picture is a made-up one." shows="REDcode's Keys view in the sidebar: Anthropic, Gemini, OpenAI, ElevenLabs, Tripo and Uthana, one set with its last four characters and used by a tool, with the pencil, unlock and bin buttons on its row, the others not set, and the tooltip naming the tools allowed and refused." %}

## Commands

Open the command palette (`Ctrl+Shift+P`) and type `REDcode` to see them. Most are also buttons or right-click items in the REDcode sidebar, whose views are, from the top: Project, Library, Game Assets, TweakDB, LocKeys, Keys (folded at first) and Properties; the Icon column shows the button's picture where there is one. Commands marked *menu only* act on the row you clicked, so they don't appear in the palette.

**Search and Filter.** A view's own buttons are called **Search...** (a magnifier) and **Filter...** (a funnel), filled in while they are on, and **Clear the Filter** or **Clear the Search** (crossed-out lines) show beside them. In the palette they have longer names, given below, which work from anywhere. How they work together is under [Both at once](game-assets.html#both-at-once).

Some palette commands show only when they can work, for example once a project is open or the game is loaded.

### Projects

| Command | Icon | Does |
|---|---|---|
| New Project... | A folder with a plus | Asks for a name and a folder, creates a WolvenKit project and opens it, after a reminder to trust the folder if VS Code asks |
| New File... | A page with a plus | Makes a new game or text file in the project: a texture from an image, an atlas, a material instance and more. Also a hover button on folders, the roots and the project, and in the **`...`** menu |
| Pack | A package | Builds the project's `packed` folder. Also `Ctrl+Shift+B` |
| Pack and Install | A rocket | Packs, then installs |
| Pack and Play | A flame | Packs, then swaps the archive into the running game through REDnode. Without REDnode running, Pack and Install. It was called Pack and Try before 0.10.5, and the old command id, `redcode.packAndTry`, still works for keybindings |
| Install | | Puts the packed mod in the game, through EDGEdeck when it's installed. In the Project view's **`...`** menu |
| Uninstall | | Takes the mod out of the game again. In the **`...`** menu |
| Run Game | A play triangle | Starts the game. Also the **Run Game** item in the status bar |
| Run Game in Tab | | Starts the game in an editor tab, or docks the one that runs. Windows only, in the command palette. See [The game in a tab](viewers.html#the-game-in-a-tab) |
| Close Project | | Closes the project's folder; the Project view goes back to New Project. In the **`...`** menu |
| Connect an Assistant (MCP)... | A plug | Gives Claude Code or another AI assistant REDcode's tools. In the **`...`** menu, in a group of its own at the end. See [Connect it from REDcode](assistants.html#connect-it-from-redcode) |
| Refresh Project | A circling arrow | Re-reads the project folder |
| Filter the Project... | A funnel | Narrows the Project view to matching files. An empty box shows the whole project again |

### Project view items (menu only)

| Command | Icon | Does |
|---|---|---|
| New File... | A page with a plus | On a folder, a root or the project: makes a new file there |
| Export to Raw | An arrow out of a box | Converts a game file to PNG, glTF, Ogg and so on under Raw |
| Import from Raw | An arrow into a screen | Converts it back into the game's format under Archive. Also takes sound effect WAVs named after their hash |
| Edit in Blender | A pencil | On a `.mesh` under Archive or a `.glb`/`.gltf` under Raw: opens it in Blender and imports each save |
| Add an Animation from GLB | | On a `.glb` with an animation on the game's rig: makes an animation from it for your mod, in a set of its own. See [Making an animation](../edgeanim/making.html#making-a-clip) |
| Find Every Copy | A list with branches | On a `.mesh` under Archive: lists every sector of the city that places it. See [Find Every Copy](sectors.html#find-every-copy) |
| Add to Library... | Books | On a file under Archive: saves it with the files it needs as an item in the EDGE Library |
| Open as JSON | | Opens the game file as WolvenKit JSON |
| Open in CR2W Editor | | On a texture: opens it in the CR2W editor |
| Open With... | | VS Code's list of editors for the file |
| Copy Path | Two pages | Copies the full path on disk |
| Reveal in File Explorer | An open folder | Opens the folder in File Explorer |
| Delete | A bin | Sends the file or folder to the Recycle Bin, after asking |

### Library

The **Library** view sits right under Project, above Game Assets, since REDcode 0.10.20. If you moved REDcode's views yourself, your order stays. In the palette these are under **REDcode Library**.

| Command | Icon | Does |
|---|---|---|
| Refresh | A circling arrow | Reads the Library again |
| Filter the Library... | A funnel | Narrows the view to items with every word in their name or path |
| Set Up the Library... | | Makes a Library, or picks one you have. Shown when there is none |
| Refresh Project from Library | Two circling arrows | Brings in the project's Library items that have a newer version |
| Add to Project *(menu only)* | A plus | Copies the item, with the files it needs, into the project. Asks before replacing the project's own files |
| Open *(menu only)* | A page with an arrow | Opens the item's file |
| Reveal in File Explorer *(menu only)* | | Shows the item on disk |

### Game Assets

| Command | Icon | Does |
|---|---|---|
| Open game file as JSON | | Searches the game as you type and opens the file you pick as JSON |
| Search Game Files... | A magnifier | Shows in the view the files with every word in their path, and clothing by its name in the game or TweakDB id |
| Clear the Game Assets Search | Crossed-out lines | Takes the search off, and leaves a filter on |
| Browse Game Sounds | A speaker | Opens the game's sound effects as a list to filter and play. In the view's **`...`** menu |
| Refresh Game Assets | A circling arrow | Re-reads the tree |
| Filter Game Assets... | A funnel | Narrows the tree, or what the search found |
| Open In... *(menu only)* | | On a file type an EDGE tool you have opens: picks that tool or REDcode |
| Find Every Copy *(menu, and the palette)* | A list with branches | On a mesh: lists every sector of the city that places it. From the palette, for the mesh in the tab you are in, or one you name. See [Find Every Copy](sectors.html#find-every-copy) |
| Add to Project *(menu only)* | A page with a plus | Copies the file or folder into the project |
| Extract to... *(menu only)* | | Copies the file or folder to a folder you choose |
| Add to Library... *(menu only)* | Books | Saves the file with the files it needs as an item in the EDGE Library |
| Open in Editor *(menu only)* | | Opens the file read-only, as a click does |
| Open as JSON *(menu only)* | | Opens a copy of the file as JSON |
| Open Texture *(menu only)* | | Opens a texture in the texture viewer |
| Copy Game Path *(menu only)* | Two pages | Copies the path inside the game |

### TweakDB

| Command | Icon | Does |
|---|---|---|
| Open TweakDB Record... | A page with an arrow | Searches records as you type and opens the one you pick |
| Open In... *(menu only)* | | On a record another EDGE tool can open: lists the tools to open it in |
| New Tweak from This Record... | A page with a plus | Writes a TweakXL YAML file into the project that clones or changes the record. Needs a project |
| Copy Record Path *(menu only)* | Two pages | Copies the record's path |
| Filter TweakDB... | A funnel | Narrows the TweakDB view to records matching your words. An empty box shows the record types again |

### LocKeys

| Command | Icon | Does |
|---|---|---|
| Search LocKeys... | A magnifier | Finds the game's texts by words, by key or by secondary key |
| Filter LocKeys... | A funnel | Narrows what the search found, by key, secondary key or text |
| LocKey Language... | A globe | Picks the language of the texts |
| Clear the LocKeys Search | Crossed-out lines | Empties the LocKeys view |
| Add to Project Onscreens *(menu only)* | A page with a plus | Copies the entry into the project's own text file. Needs a project |
| Copy LocKey *(menu only)* | Two pages | Copies the entry's key |
| Copy Text *(menu only)* | | Copies the entry's text |
| Open in Its File *(menu only)* | | Opens the entry on its row in its localization file. A click on the entry does this |

### Keys

| Command | Icon | Does |
|---|---|---|
| Set Key... | A pencil | Sets or replaces a key, for every tool. On each row of the Keys view |
| Remove Key... | A bin | Removes a key, for every tool, after asking. On each set key's row |
| Forget Tool Permissions for This Key... *(menu only)* | An unlock | Forgets which tools you allowed or refused for this key only |
| Add a Key for Another Service... | A plus | Adds a key for a service not in the list. In the view's title bar |
| Refresh Keys | A circling arrow | Reads the key store again. In the view's title bar |
| Forget Tool Permissions for Keys | | Forgets every answer you gave tools, for every key. In the view's **`...`** menu |

### Animations

| Command | Icon | Does |
|---|---|---|
| Generate an Animation from Words | A sparkle | Asks the rig, the words and the length, makes the animation with Uthana and opens it. Paid, with your own key. Needs a project. See [Making an animation](../edgeanim/making.html#making-a-clip) |
| Add an Animation from GLB | | Makes an animation from a `.glb` on the game's rig, in a set of its own. Needs a project. Also on a `.glb` in the Project view. It was called Add a Clip from GLB before 0.10.21 |
| Replace a Game Animation | | Puts an animation from Uthana or a `.glb` in place of one of the game's, in a copy of its set. Needs a project. It was called Replace a Game Clip before 0.10.21 |
| Find Workspots... | | Searches the game's workspots by words and opens one on its animations. See [Workspots](../edgeanim/watching.html#workspots) |

The animation view's **Make** tab does all three with buttons. Editing an animation you made is in its **Edit** tab: see [Editing a made animation](../edgeanim/editing.html#editing-a-made-clip). On one of the game's animations, **Edit a Copy** in the animation view makes a copy of your own to edit: on [EDGEanim](../edgeanim/in-vscode.html)'s Desk when you have it, else in your project. Two people in one animation are in its **Pair** tab: see [Two people: the Pair tab](../edgeanim/pairs.html). EDGEanim's own commands are in [its Settings and commands](../edgeanim/settings.html).

### Lip Sync

| Command | Icon | Does |
|---|---|---|
| Open Lip Sync | Two speech bubbles | Asks for a character and opens the [Lip Sync editor](lipsync.html) on their lip synced lines. The audio player's **Lip Sync** button and the animation view's **Open in Lip Sync** open it at one line |

### Editors with a section of their own

| Command | Does |
|---|---|
| Open Perk Trees | The game's perk trees, to look at and to change. Also in the TweakDB view's **`...`** menu. See [Perk Trees](../perk-trees/) |
| Open Ad Editor | The city's billboard ads, and ads of your own. See [Ad Editor](../ad-editor/) |
| Open Startup Editor | What plays when the game starts, and the main menu. See [Startup Editor](../startup-editor/) |
| Open Theme Editor | The colors, fonts and background of the menus and the HUD. See [Theme Editor](../theme-editor/) |

### Editing

| Command | Icon | Does |
|---|---|---|
| Save JSON to Project | A yellow save mark | On JSON opened from a project file: rebuilds the game file from it. The button is in the editor's title bar |
| Add to Project | | In the CR2W editor's header, on a game file: copies it into the project at its game path. If the project has the file already, it asks first |

### Setup and REDbridge

| Command | Does |
|---|---|
| Set Game Folder | Lists the game installs REDcode found, or lets you browse for one |
| Install REDbridge | Downloads the latest REDbridge and points REDcode at it |
| Update REDbridge | Checks for a newer REDbridge and installs it |
| Restart REDbridge | Stops and starts REDbridge |
| Stop REDbridge | Frees the memory of every REDbridge that isn't in use, about 1 GB each, in every window and for your assistants. Each starts again by itself when needed. See [REDbridge and memory](troubleshooting.html#redbridge-and-memory) |
| Show REDbridge log | Opens REDcode's log. Clicking the status bar item does the same |
| Open the Wiki | Opens this guide in the editor's own browser, in a tab. The **book** button on a view's title bar, or on one of REDcode's editor tabs, opens the page about that view or tab. A view's buttons show when the pointer is over it |

### The world

| Command | Does |
|---|---|
| Open Sector Here | Opens the sector V stands in. See [In the game](sectors.html#in-the-game) |
| Build World Index | Reads every sector of the game once, so overlaps answer in a second or two and Find Every Copy works. See [The world index](sectors.html#the-world-index) |
| Rebuild World Index | Starts the index again from nothing |
| Check Sector Copies | Looks for sectors in your project copied before a game update. See [Old copies after a game update](sectors.html#old-copies-after-a-game-update) |

### For other tools

| Command | Does |
|---|---|
| Extract from a Mod Archive into the Project | Not for typing: EDGEdeck calls it for its **Add to Project** on a mod's `.archive` |
| Stop Watching Blender | Not in the palette: click the **Blender** item in the status bar to end Edit in Blender's watch |

## Keyboard shortcuts

REDcode adds no global shortcuts of its own. These work in its views:

| Key | Where | Does |
|---|---|---|
| `Ctrl+Shift+B` | Anywhere, with a project open | Pack, as VS Code's build task `redcode: pack` |
| `Ctrl+S`, `Ctrl+Z`, `Ctrl+Y` | The CR2W editor | Save, undo, redo |
| `Esc` | The CR2W editor's search | Clears the results |
| `Alt+Left`, `Alt+Right` | A TweakDB record page | Back and forward through the records you opened |
| `W`, `A`, `S`, `D`, `Q`, `E` | A sector's 3D view, while the right button is held or after a click on it | Fly the camera; with `Shift`, faster, with `Ctrl`, slower |
| `F` | A sector's 3D view | Frame the picked thing |
| `Ctrl+A`, `Esc` | A sector's 3D view, after a click in it | Select everything shown; select nothing, and take away the volume and Isolate |
| `P` | A mesh's, an animation's or a sector's 3D view | Hide or show the panel beside it |
| Arrow keys, `Space`, `Esc` | The Submeshes list of a mesh's 3D view | Select the next or previous part; show or hide it; select nothing |
| `Ctrl+S` | An animation's 3D view | Applies the changes on its timeline and in its Edit tab. More keys are in [EDGEanim's settings and commands](../edgeanim/settings.html#keyboard-shortcuts) |
| `Space` | The audio player | Play and pause |
| `Space`, arrow keys, `Home`, `End` | An animation's 3D view, after a click on it | Play or stop; step a frame; jump to the beginning or the end |
| `Space`, arrow keys, `Home`, `End` | The Lip Sync editor | Play or stop; step a frame; to the start or the end |
| `Ctrl+Z`, `Ctrl+Y` | The Lip Sync editor, with **Edit** on | Undo and redo a change to the lips |
| Arrow keys | The game sound list | Step through the sounds, playing each |
| `Ctrl+Alt+Backspace` | The game in a tab, while you play | Gives the mouse and keyboard back to VS Code. `redcode.gameView.releaseKey` changes it |
| `Ctrl+/` | A tweak file | Comment a line in or out |
| `Ctrl+K` then `Ctrl+T` | Anywhere | VS Code's theme picker, for the REDnode HUD theme |

To give a command your own shortcut, open VS Code's **Keyboard Shortcuts** (`Ctrl+K` then `Ctrl+S`) and search for `REDcode`.

## Editors under Open With

REDcode adds these to VS Code's **Open With...** list, by file type:

| Editor | Default for | Offered for |
|---|---|---|
| REDcode CR2W Editor | Entities, meshes, atlases, materials, animations, scenes and the other CR2W types | `.xbm`, `.json`, `.csv` |
| REDcode Texture | `.xbm`, `.dds`, `.tga` | PNG, JPG, BMP, TIFF |
| REDcode Mesh | `.glb`, `.gltf` | |
| REDcode Audio | `.wem`, `.opus` | WAV, Ogg, MP3, FLAC |
| REDcode Game Sounds | `.opusinfo` | |

Right-click a file in VS Code's Explorer, choose **Open With...**, and pick **Configure default editor** there to change a default.
