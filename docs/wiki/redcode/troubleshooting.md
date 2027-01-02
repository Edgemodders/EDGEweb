---
title: Troubleshooting REDcode
nav_title: Troubleshooting
section: REDcode
order: 14
description: "What to do when REDcode can't find REDbridge or the game, a view is empty, REDbridge takes much memory, an edit vanishes, a sector script asks before it runs, lip sync shows no head, lips from the voice won't start, a tool gets no key, an import isn't offered, a mod doesn't show in the game, Pack and Play installs instead of swapping, or the game in a tab misbehaves."
reviewed: 2027-01-02
---

# Troubleshooting <span class="y">REDcode</span>

Find what you see in the left column of the group where you're stuck. If it isn't here, the [last section](#anything-else) says where to ask.

| Where you're stuck | |
|---|---|
| [Setting up](#setting-up) | Installing, REDbridge, .NET, an empty Game Assets view |
| [REDbridge and memory](#redbridge-and-memory) | What holds about 1 GB, and **Stop REDbridge** |
| [Browsing and viewing](#browsing-and-viewing) | Search and Filter, TweakDB, the 3D views, Find Items, animations, sectors, sector scripts, sounds, lip sync |
| [Making animations](#making-animations) | In [EDGEanim's troubleshooting](../edgeanim/troubleshooting.html) now |
| [Keys](#keys) | The Keys view, a tool that gets no key |
| [Editing, export and import](#editing-export-and-import) | Edits that vanish, a question before Add to Project, imports that aren't offered, Blender |
| [Pack, install and the game](#pack-install-and-the-game) | A mod that doesn't show, a game that won't start, Pack and Play, [the game in a tab](#the-game-in-a-tab) |
| [Other tools](#other-tools) | EDGEdeck, EDGEwave, EDGEmat, assistants |

## Start with the log

Click REDcode's item in the status bar, at the bottom of VS Code, or run **REDcode: Show REDbridge log** from the command palette (`Ctrl+Shift+P`). It's also under **View**, **Output**, then **REDcode** in the dropdown. It says which REDbridge started, where the game is, and what each command did. When you ask for help, include it.

## Setting up

| You see | Do this |
|---|---|
| Searching the Marketplace for "REDcode" finds an extension about Core War | That is another extension. Search for **REDcode for Cyberpunk 2077**, publisher Edgemodders, or install by id: `edgemodders.redcode-cyberpunk` |
| "the old ... extension is still installed or loaded" | You still have REDcode Core or the older REDcode from before the Marketplace release, and the two can't run together. Press **Show It** and uninstall the old one, press **Reload Window**, then run **REDcode: Install REDbridge** once more. See [Coming from an older REDcode](install.html#coming-from-an-older-redcode) |
| "bridge not found" in the status bar | REDcode can't find REDbridge. Run **REDcode: Install REDbridge**: it downloads it and sets everything up. If you set `redcode.bridgePath` yourself, check that it points to `REDbridge.exe` or its folder |
| "the bridge needs the .NET 10 runtime, which is not installed" | Press **Install with winget**, which runs the install in a terminal, or **Download page** to get it from Microsoft. Then run **REDcode: Restart REDbridge**. If .NET 10 is installed, but for your user only, set `redcode.dotnetRoot` to its folder. Don't set `DOTNET_ROOT` for your whole Windows account: it breaks other programs |
| "REDbridge ... is older than this extension needs" | A REDcode update needs a newer REDbridge. Press **Update REDbridge**, or run **REDcode: Update REDbridge** |
| Game Assets is empty, with **Set Game Folder**, **Show REDbridge log** and **Restart REDbridge** buttons | REDbridge isn't running, or has no game. Check the status bar for one of the messages above. Then run **REDcode: Set Game Folder** and pick the folder with `bin`, `archive` and `r6`. Then **REDcode: Restart REDbridge** |
| "the bridge stopped (exit code ...)" | REDbridge closed unexpectedly. Press **Restart REDbridge**. If it keeps happening, press **Show log** and include the last lines when you ask for help |
| "REDbridge is being updated in another window" | Another VS Code window is updating REDbridge. Wait: this window restarts its bridge when the update finishes |
| Install REDbridge says that version "is installed already and in use" | Another VS Code window or an assistant is using it. Close that and try again. The installed REDbridge stays whole: since REDcode 0.10.20 a failed install or download no longer damages it |
| The REDcode sidebar is empty or REDcode's tools can't see the project, and VS Code says **Restricted Mode** | VS Code doesn't trust the folder yet, and REDcode stays off until it does. Click **Restricted Mode** in the status bar and choose to trust the folder. New Project reminds you of this before it opens a new one |

### REDbridge and memory

REDbridge keeps the list of the game's files in memory, which takes about 1 GB. Each VS Code window has its own, and so has each assistant. Since REDcode 0.10.21 it frees that memory when nobody uses it:

- In a window, it ends after **30 minutes** without use. An assistant's ends after **15 minutes**.
- It starts again by itself at the next thing that needs it, which then takes about **7 seconds** longer.
- With several windows open, only the one in front starts its REDbridge.
- A game or project file open in the CR2W editor keeps it running.

To free the memory at once, such as before you play, run **REDcode: Stop REDbridge** from the command palette. It ends every REDbridge that isn't in use, in all windows and for your assistants, and says how much it freed.

| You see | Do this |
|---|---|
| The first click after a break takes some seconds | Normal: REDbridge is starting again |
| Stop REDbridge names a window or an assistant "In use" | It has game files open, or is in the middle of something. Close those files, or wait, and run it again |
| Stop REDbridge says some "did not answer" | They belong to another tool, or to an older REDcode or `redcode-mcp`. Close that tool, or update it |

## Browsing and viewing

| You see | Do this |
|---|---|
| A view looks empty, or shows less than it should | A search or a filter is on: read the line above the rows. Press **Clear the Filter**, and then **Clear the Search**, in the view's title bar. See [Both at once](game-assets.html#both-at-once) |
| **Find Every Copy** says no sector places the mesh | An entity, such as a door or a character, may still draw it. Find the `.ent` that uses the mesh, and look for that in a sector with [Search](sectors.html#search) |
| **Find Every Copy** asks to build the world index | It needs the index. **Build World Index** takes about half an hour, once. See [The world index](sectors.html#the-world-index) |
| I can't find the file for an item | Files and records go by internal names. See [Finding what you want to change](finding.html) |
| TweakDB takes a while the first time | Normal. Loading TweakDB takes about 12 seconds, once per session; the view says so while it loads |
| TweakDB doesn't load, on a game without Phantom Liberty | TweakDB hasn't been checked without Phantom Liberty. Please [tell us](https://github.com/Edgemodders/REDcode/issues) what the log says |
| Hovering a record in a tweak file shows nothing | The hover works once TweakDB is loaded. Open the TweakDB view once |
| A mesh shows in flat colours | Normal for game meshes. The 3D view colours each part by its material. With EDGEmat installed it shows EDGEmat's colours for the materials, still approximate. A GLB that carries its own textures shows them, unless **Shading** is set to flat colours |
| Find Items says it needs a newer REDbridge | Run **REDcode: Update REDbridge** |
| Find Items finds nothing for a weapon | Normal. Find Items works for clothing and similar items, not for weapons. For a mesh no item shows, it lists the `.app` looks that use it, to open instead |
| An animation file takes a long time to open | A large `.anims` file takes about a minute the first time, and is quick after that |
| An animation shows bones only, no body | Normal for rigs other than the game's base man, woman and big man, such as a vehicle's or the player's: only those have a base body |
| A synced set member says **not placed** | The game's sync tracks don't say where that clip goes beside this one. Hover the row for the reason. **placed, unsure** means another member fits the same track, so the two may be swapped |
| A sector shows markers but few or no meshes, the first time | Its meshes are still exporting: the line under the view counts them. A busy sector takes a few seconds, **Coarser levels** can take minutes. After that it opens at once. If the count stops, press **Show REDbridge log** |
| With **Materials** on, a building or the pavement is flat grey | Its material is a multilayered one. With EDGEmat 0.4.0 or later installed those are drawn; with an older EDGEmat they come out flat grey. Update [EDGEmat](../edgemat/) |
| Shift+drag in a sector no longer pans | Shift+drag now selects in a box. Pan with the middle button, or with the left and Ctrl held |
| **Overlaps** takes about a minute | Normal the first time at a place, without the [world index](sectors.html#the-world-index): REDcode reads every sector that might reach in. Build the index once, and every place answers in a second or two |
| REDcode says a sector in my project was copied from another version of the game | The game's update changed that sector. Press **Review and Update...**: it keeps your old copy as a backup. See [Old copies after a game update](sectors.html#old-copies-after-a-game-update) |
| **Show in Game** says to open EDGEbuilder | EDGEbuilder is in the game but closed. Press **Open EDGEbuilder** if the message has it. If not, press **F10** in the game, click its icon in the launcher, and press **Show in Game** again |
| **Show in Game** waits for the game | The game asks you once in each session. Press **F10** there and **Allow** REDcode |
| Car paint looks like a mirror, or too plain | It reflects what's round it. Pick **Outdoors** or **Room** beside the light. See [The light](viewers.html#the-light) |
| The **Game Assets** filter says the search stopped | Too many files match. Type more letters in a row |
| REDcode says REDbridge stopped, and starts it again | REDbridge crashed. REDcode starts it again by itself; do the same thing once more. If it keeps happening, press **Show REDbridge log** and [tell us](https://github.com/Edgemodders/REDcode/issues) |
| A change in the **Properties** tab leaves a layer's things alone | Normal: the Properties tab changes only the opened sector's own things. Open the layer's sector with the open icon on its row and change it there, or run a [script](sectors.html#sector-scripts) on **This Sector and Its Layers On** |
| The **Properties** tab shows **mixed** | The selected things have different values there. A value you set goes on all of them |
| A value I want to change isn't in the **Properties** tab | It shows only when every selected thing has it, as a plain value. Select fewer kinds of thing, or change it in the tree or with a [script](sectors.html#sector-scripts). `nodeIdx` and `instanceIndex` are left out on purpose |
| A sector script asks "It has not run on this computer before" | Normal for a script REDcode didn't make, such as one you copied or an assistant wrote. Read it in the tab beside, then press **Run**. It asks again only when the script was changed outside REDcode |
| Sector scripts don't run, and VS Code says **Restricted Mode** | Scripts run only in a trusted folder. Trust the folder (VS Code asks, or use **Manage Workspace Trust**) |
| A script seems to change nothing | It shows its changes first and makes them only on **Apply**, and only in a project's copy of the sector. Read the line under the view: it says what the script selected and changed |
| `Ctrl+A` or `F` does nothing in a sector | Click in the view first (the 3D view, the list or the line below it), so the view has the keys |
| I replaced a sound, but hear the game's sound some of the time | The event plays one of several sounds at random. Press **Replace…** again and choose **Replace All** |
| The game sound list shows numbers, not names | About a third of the sound events have no known name: WolvenKit's list doesn't cover them. Filter by a name that is known, or play your way to the sound |
| A voice line has no **Lip Sync** button | The game has no lip sync for that line, or the sound is no voice line. The button shows a moment after the sound loads |
| The Lip Sync tab shows a sketch of a mouth, not a head | The head is still loading. It takes a few seconds |
| A line I opened from elsewhere isn't in the Lip Sync tab's list | The scene filter holds that line's scene. Clear the box to see every scene |
| **Voice**, in the Lip Sync tab's **Lips** row, doesn't work | It needs Docker Desktop, installed and started, and an NVIDIA RTX graphics card with about 6 GB of its memory free: close the game or other programs that use the card. **Letters** needs none of it. See [Lips from the voice](lipsync.html#lips-from-the-voice) |
| The first lips from a voice take a minute | Normal: NVIDIA's program is starting. The next ones take about 6 to 11 seconds, until it has been idle for 5 minutes |
| A made line has no **Try in Game**, or it is grey | Add the line to your project first. If you changed its lips since, press **Update Line** |
| **Add to Project** in the Lip Sync tab says what is missing for the voice file | It needs [EDGEwave](../edgewave/) 0.5.0 or later and Wwise 2023.1.14. Install what it names, or press **Pick a .wem** and choose one you have |
| No sound plays after a game update, or EDGEwave says "could not read sound" | An old REDcode kept sound files from before the update. Update REDcode: it now empties that cache when the game changes |

## Making animations

Animations have a section of their own in this wiki: see [EDGEanim's troubleshooting](../edgeanim/troubleshooting.html) for the Make tab, Uthana, the Edit tab, the timeline, two people and Blender.

| You see | Do this |
|---|---|
| **Try in Game** says the speaking slots were installed in this run | Quit and start the game once. It's needed only the first time |
| **Try in Game** says a file of the speaking slots is missing | The game was installed again or cleaned. Press **Install Slots**, then quit and start the game once |
| Pack and Play says an animation has changes not applied yet | The game gets it as you last applied it. **Apply First** puts your changes in and then packs. **Pack Without Them** packs it as it was |

## Keys

| You see | Do this |
|---|---|
| The Keys view says the key store needs REDbridge 0.18.0 | Run **REDcode: Update REDbridge** |
| A tool says it has no key, but the Keys view shows one | You may have pressed **Don't Allow** for that tool. Hover the key's row: the tooltip names the tools you allowed and refused. Press its unlock button to forget the answers for that key, and the tool asks again |
| A key row says "can't be read here" | It was saved by another Windows user or on another PC. Set it again |
| A key row says "from" a variable, such as `OPENAI_API_KEY` | An environment variable on your PC holds the key, and wins over the store. Change or remove it where it is set |
| A key I set in the game doesn't show | It should show at once. If it doesn't, press **Refresh Keys** in the view's title bar |

## Editing, export and import

| You see | Do this |
|---|---|
| Add to Project says to open a project first | REDcode needs somewhere to put the file. Make one with **New Project** in the Project view. See [Projects](projects.html#make-a-new-project) |
| Add to Project says the file "is already in" the project | Your project has its own copy, maybe with your changes. **Open the Project's Copy** opens it. **Replace It** puts the game's file over it, and your changes to it are lost: an editor open on it closes first, and asks about unsaved changes. For a folder, **Add the Others** adds only the files not there yet, and **Replace All** replaces them all |
| Add to Project wrote over my project's copy without asking | Fixed in REDcode 0.10.16: it now asks first, as above. Update REDcode |
| Folders I shut with **Collapse All** open again after a reload | The Project view keeps the folders you open and shut by hand, but doesn't see Collapse All. Shut them one by one once, and they stay shut |
| The file is read-only | You opened the game's copy, from Game Assets. Press **Add to Project** on it, and open the copy under **Archive** in the Project view |
| My edit vanished after saving | Most likely it was inside `compiledData` in an `.ent` or `.app` file, which is rebuilt from `components` on every save. Make the same change under `components`. See [Why a value looks different after saving](editing.html#why-a-value-looks-different-after-saving) |
| A number reads back slightly different, such as `0.219999999` for `0.22` | Normal. The game stores numbers to about seven digits, and both are the same number to it |
| Save JSON to Project says values "did not survive" | The message names them, and the log lists them all. It is one of the two cases above: an edit inside `compiledData`, or a number with more digits than the game stores |
| Export to Raw or Import from Raw isn't on a file | Only files that can be converted show them: textures, meshes, sounds and a few more. Entities and appearances are edited in the CR2W editor instead. See [What converts](export-import.html#what-converts) |
| Import from Raw isn't offered on my sound | Only game sound effects import, from a WAV file named exactly after the sound's hash, such as `832549876.wav` (from **Copy Hash** in the game sound list). Voice lines (`.wem`) and WAVs with other names can't be imported. See [Replacing a sound](viewers.html#replacing-a-sound) |
| Edit in Blender says it can't find Blender | REDcode looks in Program Files and your Steam libraries. Press **Open Setting** and set `redcode.blenderPath` to `blender.exe` or its folder |
| After a save in Blender, REDcode names an object it left out | The import writes back only the mesh's own parts. Join the object into one of them: select it, then the part, press `Ctrl+J`, and save again. See [Edit in Blender](export-import.html#edit-in-blender) |
| Add to Project Onscreens isn't on a LocKeys entry | It needs a project open |

## Pack, install and the game

| You see | Do this |
|---|---|
| My mod doesn't show in the game | Go through [the checklist](#my-mod-doesnt-show-in-the-game) below |
| "nothing to pack" | Your project has no files under Archive or Resources yet. Add a file from Game Assets, or a tweak |
| "packed, but ... path(s) have capital letters or spaces" | The game may not find those files. Press **Show log** to see which. Rename them in small letters without spaces. If the path contains your mod's name, the project's name is the cause: a name such as `my_jacket` avoids it. See [Naming](projects.html#make-a-new-project) |
| "... not under r6\tweaks, so TweakXL will not load it" | Move the tweak file to `r6/tweaks/<mod name>/` under Resources |
| EDGEdeck asks about a mod with the same name | EDGEdeck already has a different mod called what your project is called. Cancel: nothing is installed. Then decide in EDGEdeck which mod keeps the name, and remove or rename the other |
| EDGEdeck asks me to quit the game | The game keeps mod files open, so a mod can't be put in while it runs. Quit the game, then answer. To change a mod while the game runs, use [Pack and Play](pack-install.html#pack-and-play-into-the-running-game) |
| The game doesn't start, or crashes, after I installed my mod | Take the mod out: **Uninstall** in the Project view's **`...`** menu, then start the game again. If that fixes it, the last file you changed is the likely cause: undo that change, or delete the file from your project and add it again from Game Assets. A missing framework can also do this: see step 3 of the checklist |
| Pack and Play installs instead of swapping | It swaps only into a running game, through REDnode. With REDnode 0.101.0 or later nothing has to be switched on. With an older one, update REDnode; or press **F10** in the game, open the launcher's **Settings** drawer and switch on **MCP server**. Then press Pack and Play again. REDnode's answer is in REDcode's log |
| Pack and Play waits, and says the game may ask | Press **F10** in the game and **Allow** REDcode. It asks once in each game session |
| "REDnode did not swap the archive: ..." | REDnode refused, and the message says why. The usual reason is that no save is loaded: swaps don't work at the main menu. See [When a swap does not show](../rednode/redswap.html#when-a-swap-does-not-show) |
| Pack and Play swapped, but says part of the mod is "not in the game yet" | A swap carries the archive only. Tweaks, scripts and `.xl` files are read when the game starts. Press **Install for Next Start** and restart the game |
| Pack and Play swapped, but nothing changed | The game still shows the copy it loaded before. Unequip and equip the item, or walk away and come back. See [Pack and Play](pack-install.html#pack-and-play-into-the-running-game) |
| The game closed at a swap | A broken archive crashes the game at a swap as it would at the start. Check that the mod loads after Pack and Install and a normal start |
| The Hot Folder button is gone | REDcode no longer uses Red Hot Tools, which has no build for game 2.5. **Pack and Play** swaps through REDnode instead. See [Red Hot Tools](pack-install.html#red-hot-tools) |
| Pack and Install asks to back up my own archive after Pack and Play | Fixed in REDcode 0.10.15: an archive swapped in through REDnode counts as the project's own. Update REDcode |
| After **Run Game**, REDnode's F10 shows only the cursor | Seen when REDcode started the game's exe directly (GOG, Epic, or `redcode.launch` set to `exe`) before REDcode 0.10.14. Update REDcode, or REDnode past 0.58.0 |
| **Run Game** asks about REDmod's files being older than the game | Seen after a game update, with `redcode.pack.redmod` on: the game could stop on a script error before its window appears. To build them again, move the folder `r6\cache\modded` out of the game, then deploy your REDmod mods. **Start Without REDmod Mods** starts the game without them; **Start Anyway** starts it as it is |

### My mod doesn't show in the game

1. Look in the Project view under **Packed**. If it's empty, **Pack** again and read any warning.
2. Make sure you pressed **Pack and Install**, or **Install**. With EDGEdeck, check the mod is on and deployed in EDGEdeck, and that no other mod higher in the list has the same files.
3. Check the frameworks. A tweak needs TweakXL in the game, and an `.xl` file, such as changed texts, needs ArchiveXL. Both need RED4ext. Install the frameworks your mod uses (see [EDGEdeck's frameworks page](../edgedeck/frameworks.html)).
4. Start the game again. Tweaks, scripts and texts are read only when the game starts.
5. A changed text shows only in the language its file is for. See [the LocKeys view](game-assets.html#the-lockeys-view).
6. A REDmod needs the game started with `-modded`. **Run Game** adds it when `redcode.pack.redmod` is on.
7. Check REDcode's log for paths with capital letters or spaces, which Pack reports.

### The game in a tab

For [Run Game in Tab](viewers.html#the-game-in-a-tab).

| You see | Do this |
|---|---|
| **Run Game in Tab** isn't in the command palette | It works on Windows only, and shows only there |
| "Run Game in Tab needs REDbridge, which is not running" | Run **REDcode: Restart REDbridge**, then try again |
| The tab says the game is in a tab of another VS Code window | One window has the game at a time. Close the Cyberpunk 2077 tab in the other window, then run it again |
| The **Size** list is greyed out | It needs [REDnode](../rednode/) in the game, and fills a little after the main menu shows. Without REDnode, set Windowed and a size that fits the tab in the game's own Video settings |
| "Another program holds ..." the release key | Alt+Tab still leaves the game. Pick another key in `redcode.gameView.releaseKey`, such as `pause` |
| The tab says the game is bigger than the tab, and a part of it shows | Make the tab bigger, or pick a smaller size in the **Size** list |
| "The game is not answering; it is let go until it does" | The game is busy and doesn't answer Windows for a moment. It goes back into the tab when it answers |
| The command palette or a menu is hidden behind the game | VS Code's popups go under the game where they overlap it. Press the release key, or move the tab aside |
| After a crash of REDbridge, or VS Code closed while the game wasn't answering, the game's window has no title bar | A known limit: only the REDbridge that docked the game could put its frame back. If a part of the picture is cut off too, **REDcode: Run Game in Tab** and then **Undock** put that right, but not the title bar. Quit the game and start it again: it has its title bar again |

## Other tools

| You see | Do this |
|---|---|
| Install doesn't use EDGEdeck | Install uses EDGEdeck when it's installed and enabled in the same VS Code. The old REDdeck doesn't count: install [EDGEdeck](../edgedeck/) instead, and reload the window |
| Open in EDGEwave offers to install EDGEwave | EDGEwave isn't installed. See [EDGEwave](../edgewave/) for how to get it |
| Adding a line in the Lip Sync tab says it needs EDGEwave | Install [EDGEwave](../edgewave/) 0.3.0 or later, and set your ElevenLabs key in the [Keys view](settings.html#the-keys-view) |
| EDGEwave says there is no voice for the character yet | Pick one with **EDGEwave: Character Voices…**. See [Character voices](../edgewave/voices.html#character-voices) |
| Open in EDGEmat says it needs EDGEmat | EDGEmat isn't installed. Press **Install EDGEmat**, or see [EDGEmat](../edgemat/) |
| A package called REDcode is in REDnode's Mod Manager | REDcode put it there. It tells REDnode mods which project is open. See [REDnode](other-tools.html#rednode) |
| An assistant's `redcode__projects` lists only one window, or the REDcode package in the game goes back to an older version | A window runs a REDcode older than 0.10.15, which puts its own older package back. Update REDcode in every window |
| An assistant has REDcode's tools twice | `redcode-mcp` is connected both by hand, or from REDcode's **Connect an Assistant**, and through EDGEchat. Run `/edge:setup` in Claude Code. See [Assistants and MCP](assistants.html#connect-it-the-easy-way) |
| **Connect an Assistant** says an assistant is "connected twice" | The EDGE plugin and REDcode's own entry are both there, so every tool runs twice. Press **Copy the Remove Command** and run that line in a terminal |
| **Connect an Assistant** leaves an assistant's settings file as it is | The file has comments, or isn't plain JSON. Pick that assistant's **Copy** row and add the entry yourself |
| **Connect an Assistant** says Claude Code's `claude` command was not found | Press **Copy the Command** and run it in a terminal where Claude Code works, then start a new Claude Code session. See [Connect it from REDcode](assistants.html#connect-it-from-redcode) |
| After **Connect Claude Code**, REDcode says it doesn't know your game folder | Run **REDcode: Set Game Folder**, then start a new Claude Code session |

## Anything else

Ask on [Discord]({{ site.discord }}) with your log, or [open an issue](https://github.com/Edgemodders/REDcode/issues) on REDcode's repo. Say which REDcode version you have (the Extensions view shows it).
