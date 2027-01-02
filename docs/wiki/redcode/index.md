---
title: REDcode
nav_title: Overview
section: REDcode
order: 0
description: "REDcode, the EDGE platform's Cyberpunk 2077 modding workspace in VS Code: what it is, what it's for, why you might want it, and where to start."
reviewed: 2027-01-02
---

# RED<span class="y">code</span>

REDcode is the EDGE platform's workspace for making mods that change the game's files: how an item looks, a texture, a sound, a line of text, a stat. It is an add-on (an extension) for VS Code, Microsoft's free code editor, where an AI assistant such as Claude Code can work beside you. In the extension stores it is listed as **REDcode for Cyberpunk 2077**.

REDcode does what [WolvenKit](https://github.com/WolvenKit/WolvenKit), the community's main modding tool, does, with WolvenKit's own engine. That engine runs in [REDbridge](../redbridge/), a small helper program REDcode downloads and starts for you.

{% include shot.html caption="REDcode in VS Code" src="/assets/shots/redcode/index-overview.png" alt="EDGEkit with the REDcode side bar showing its five views, Project, Game Assets, TweakDB, LocKeys and Properties, an entity file open in the CR2W editor with one component selected, and the status bar reading my_first_mod, 592,071 files, REDbridge 0.12.1." shows="VS Code with the REDcode sidebar open (Project, Game Assets, TweakDB, LocKeys and Properties views), a game file open in the CR2W editor, and the REDcode status bar item at the bottom." %}

**New here?** Read this page, then [Install and set up](install.html), then make [your first mod](first-mod.html). Allow about half an hour. You don't need to know how to code.

## What it's for

A Cyberpunk 2077 mod is mostly game files that have been changed. Those files live inside the game's **archives** (`.archive` files, each a package of many game files) in a binary format called **CR2W**, which no ordinary editor can open. REDcode gets them out, lets you change them, and packs your changed copies into a mod:

- **browse the game** in a folder tree, with a filter and a search;
- **keep your work in a project**, the same `.cpmodproj` project WolvenKit uses;
- **edit game files** in a tree and property grid, or as readable JSON text;
- **look and listen**: textures, atlases, 3D meshes, animations on a body, pieces of the world in 3D with their materials, voice lines and the game's sound effects;
- **work with spoken lines**: a character's lines played on their own head, with the mouth's curves under the voice, and new lines an NPC says in the game, their lips made from the letters or from the voice, and corrected by hand;
- **work on the world**: find every copy of a mesh in the city, see the sectors that add to one place as layers, change what many things share at once, and run small scripts that find, select or fix nodes;
- **find clothing by its name in the game**, find the items that wear a mesh, and open a mesh in EDGEmat to change its materials;
- **make new files**: a texture from an image, an atlas, a material and more;
- **make animations from words** with Uthana, an AI service, on your own key, or from a GLB made in Blender, and **edit them**: pin a sliding foot, turn a bone, give a hand one of the game's own poses, loop or freeze it, put a phone in V's hand and say where V looks, or reshape it in Blender;
- **put two people in one animation**, holding each other, film it with the Action Camera, and write it for the game as files your mod plays with one call (animations have a section of their own, [EDGEanim](../edgeanim/));
- **change the perk trees** in [Perk Trees](../perk-trees/): move perks, wire them differently, and change what they do;
- **make ads for the city's billboards**, with moves, effects and video, in the [Ad Editor](../ad-editor/);
- **change what plays when the game starts**, and the main menu, in the [Startup Editor](../startup-editor/);
- **change the colors, fonts and background of the menus and HUD** in the [Theme Editor](../theme-editor/);
- **play the game in an editor tab**, beside your files;
- **keep your AI service keys** in one place, for every EDGE tool, in VS Code and in the game;
- **look things up** in TweakDB, the game's database of items and stats, and start a tweak from any record;
- **find the game's texts** (LocKeys) in any of its 19 languages, and change them;
- **export and import** to formats other tools edit, such as PNG and glTF, and send a model to Blender and back;
- **replace game sound effects** with your own WAV files, in one step;
- **reuse your work** from the [EDGE Library](../library.html), the store the EDGE tools share;
- **pack, install and run**: build the mod, put it in the game (through [EDGEdeck](../edgedeck/) when you have it) and start the game, or swap it into the game while it runs, through [REDnode](../rednode/).

## Where to start

| You want to | Go to |
|---|---|
| Make something work, start to finish | [Your first mod](first-mod.html): rename an item, about 15 minutes |
| Change a name or a text | [The LocKeys view](game-assets.html#the-lockeys-view) |
| Change how something looks | [Finding what you want to change](finding.html), then [Export and import](export-import.html), or [EDGEmat](../edgemat/) for colours |
| Change a price or a stat | [TweakDB and tweaks](tweakdb.html) |
| Replace a sound | [Replacing a sound](viewers.html#replacing-a-sound) |
| Make or change an animation, put two people in one move, or play one in the game | [EDGEanim](../edgeanim/), which has a section of its own: REDcode's animation view is its editor. Start with [Try it](../edgeanim/try-it.html) |
| Move a perk, or change what it does | [Perk Trees](../perk-trees/), which has a section of its own, as the next three do. Start with its [Quickstart](../perk-trees/quickstart.html) |
| Put an ad of your own on a billboard | [Ad Editor](../ad-editor/quickstart.html) |
| Skip the logos at the start, or give the main menu your own video | [Startup Editor](../startup-editor/quickstart.html) |
| Give the menus and the HUD other colors | [Theme Editor](../theme-editor/quickstart.html) |
| Play the game beside your files | [The game in a tab](viewers.html#the-game-in-a-tab) |
| See how a character's lines are lip synced, or make a new one | [The Lip Sync editor](lipsync.html) |
| Find every place in the city where a mesh stands | [Find Every Copy](sectors.html#find-every-copy) |
| Change many things in a piece of the world at once | [The sector view](sectors.html): its Properties tab and sector scripts |
| Have an assistant do it | [Assistants and MCP](assistants.html) |
| Carry on from WolvenKit | [Projects](projects.html) and [Working with other tools](other-tools.html#wolvenkit) |

## Why you might want it

| If you... | REDcode gives you |
|---|---|
| Want an AI assistant to help you mod | REDcode turns the game's files into text an assistant can read. A companion tool, `redcode-mcp`, lets Claude Code open, search and change them for you |
| Already use WolvenKit | Your projects open in REDcode as they are, and a project made in REDcode opens in WolvenKit. Switch back and forth freely |
| Find big modding tools intimidating | One sidebar, a few lists and a handful of buttons. Plain messages that say what went wrong and offer the fix |
| Want to look before you change | Textures, meshes in 3D, sounds and TweakDB records open with a click, straight from the game, without extracting anything |
| Like VS Code already | Git, themes, extensions, search and your assistant, next to your mod |
| Use EDGEdeck | Install hands your mod to EDGEdeck, so one tool keeps track of everything in the game folder. Installing your mod does not push through other changes you have waiting in EDGEdeck |

## How it fits into EDGE

REDcode is the **Create** stage of the [EDGE platform](../index.html). It works on its own, and other toolkits add to it when they're present:

| Toolkit | What it adds to REDcode |
|---|---|
| [REDbridge](../redbridge/) | Needed. It runs WolvenKit's engine. REDcode downloads and updates it for you |
| [EDGEdeck](../edgedeck/) | Install goes through EDGEdeck, with its record of every file and its undo. EDGEdeck can also copy files from installed mods into your project |
| Claude Code and other assistants | `redcode-mcp` lets an assistant browse the archives, read and change game files, query TweakDB, export, import and pack, make and edit animations, make spoken lines, find, change and add things in the world, and run your sector scripts. VS Code's own chat sees it by itself. Connect any other with [EDGEchat](../edgechat/), or with **Connect an Assistant (MCP)...** in the Project view's **`...`** menu: see [Assistants and MCP](assistants.html) |
| [EDGEanim in VS Code](../edgeanim/in-vscode.html) | An icon of its own for animations: a figure to start from, a Desk, your project's animations, the Library's and the game's, all opening REDcode's animation view. **Edit a Copy** on a game animation puts the copy on its Desk |
| [EDGEwave](../edgewave/) | **Open in EDGEwave** hands a sound to the EDGE sound studio. In the Lip Sync editor, EDGEwave speaks a new line in the character's voice, and makes its voice file for the game |
| [EDGEmat](../edgemat/) | The 3D view shows a mesh's materials as EDGEmat renders them, approximately: since EDGEmat 0.4.0 with shine, bumps, glass, glow, car paint, decals, hair, skin and eyes, and layered materials drawn live as you edit them. The sector view's **Materials** draws a picked thing with EDGEmat's rendering. **Open in EDGEmat** puts the mesh on EDGEmat's Desk. The two share the list of clothing names |
| EDGE tools that use an AI service | They ask REDcode for your keys, from the [Keys view](settings.html#the-keys-view), and REDcode asks you the first time each tool wants one |
| [EDGEdirector](../edgedirector/) and [EDGEfab](../edgefab/) | They read the record REDcode keeps beside each animation it makes. The Lip Sync editor and animation editing began in EDGEfab and are REDcode's now |
| [REDnode](../rednode/) | **Pack and Play** swaps your mod into the running game through REDnode. In [the game's tab](viewers.html#the-game-in-a-tab), REDnode lets the **Size** list change the game's size while it runs. REDnode mods and assistants can ask which project is open, in every VS Code window. Editing and debugging a REDnode mod from REDcode is planned |
| [EDGEbuilder](../edgebuilder/) | Its scenes show in the Project view as **Scenes** |
| [EDGEfab](../edgefab/) and the [EDGE Library](../library.html) | The **Library** view, right under Project in the sidebar, shows the Library, EDGEfab's props included, and adds its items to your project |
| [EDGEhack](../edgehack/), [EDGEquest](../edgequest/) and other EDGE tools | They build on REDcode: a click on a TweakDB record can open it in the tool made for it, and they use REDcode's editors and its pack |

## Status

REDcode **0.10.21** is the latest release (2 January 2027). It is on the **VS Code Marketplace**, as a Preview, and on **Open VSX**, under the id `edgemodders.redcode-cyberpunk`, and on [GitHub](https://github.com/Edgemodders/REDcode/releases). [EDGEkit](../edgekit/) has it built in. It runs on Windows and needs REDbridge 0.26.0 or later, which it offers to fetch for you. Its companion for assistants, `redcode-mcp`, came out with it, at 0.11.0 on npm. [EDGEanim in VS Code](../edgeanim/in-vscode.html), an icon of its own for animations, and [EDGEanim in the game](../edgeanim/game.html), the REDnode app, have versions of their own, on their pages.

New in 0.10.21:

| Where | What |
|---|---|
| Four new editors | [Perk Trees](../perk-trees/), the [Ad Editor](../ad-editor/), the [Startup Editor](../startup-editor/) and the [Theme Editor](../theme-editor/), each with a section of its own |
| The world | [**Find Every Copy**](sectors.html#find-every-copy): every sector that places a mesh, with the number of copies in each. [**All Copies**](sectors.html#all-copies) in the sector view's list |
| The world, with other tools | A [**Tools** tab](sectors.html#what-other-tools-draw-the-tools-tab) in the sector view, for what a tool that supports it draws there, and for [what an assistant shows you](sectors.html#an-assistant-shows-you-a-place) |
| The sidebar | [**Search...** and **Filter...**](game-assets.html#search) work the same way in every view. Game Assets' search puts its hits in the view itself, and LocKeys and the Library have a filter |
| [Lip Sync](lipsync.html) | The voice file for the game made for you; [lips made from the voice itself](lipsync.html#lips-from-the-voice), on your own PC; and [**Edit**](lipsync.html#changing-the-lips-by-hand), to correct them by hand |
| [3D views](viewers.html#meshes-in-3d) | Click a part to select it, **Colour only**, and a panel that folds away with **P**. An open mesh follows its file |
| [Animations](../edgeanim/) | Two or four views at once, a bone's position in numbers, **Hold Here** and **Auto Key**. The **Clip** tab is now **Make** |
| [Pack and Play](pack-install.html#pack-and-play-into-the-running-game) | It no longer needs REDnode's MCP server, with REDnode 0.101.0 or later. **Show in Game** neither |
| [Assistants](assistants.html#connect-it-from-redcode) | A **Connect** row for each assistant on your PC. VS Code's own chat sees REDcode's tools by itself. New tools build in the world |
| REDbridge | It frees its memory, about 1 GB, after 30 minutes without use, and starts again by itself. [**Stop REDbridge**](troubleshooting.html#redbridge-and-memory) does it at once |

[Live editing](../live-editing.html) shows the loop that puts a change in the running game without a restart.

New in 0.10.20: [Run Game in Tab](viewers.html#the-game-in-a-tab); [two people in one animation](../edgeanim/pairs.html), held together and written for the game; the [Action Camera](../edgeanim/vs-eyes.html#the-action-camera); bodies with heads, posed by a click on any part; [**Edit a Copy**](../edgeanim/watching.html#edit-a-copy) on a game animation; and **Connect an Assistant (MCP)...**.

New in 0.10.19: [workspots](../edgeanim/watching.html#workspots) and **Make for V**; [V's eyes, where V looks, and a phone in V's hand](../edgeanim/vs-eyes.html); [loops, freezes and exit animations](../edgeanim/editing.html#how-a-clip-ends); the game's own [hand poses](../edgeanim/timeline.html#grabbing-a-joint) and [copying between animations](../edgeanim/timeline.html#copying-from-one-clip-to-another). In [Lip Sync](lipsync.html), [a new line into your mod](lipsync.html#into-your-mod-and-into-the-game), and someone in the game saying it. In the [sector view](sectors.html), [the world index](sectors.html#the-world-index), [old copies found after a game update](sectors.html#old-copies-after-a-game-update), and **View in 3D**. In the 3D views, [Room or Outdoors](viewers.html#the-light), and car paint, decals, hair and live materials with EDGEmat 0.4.0. **Run Game** in the status bar, and a book button that opens this guide at the right page.

New in 0.10.18: the [Animation Timeline](../edgeanim/timeline.html) (grab a joint, make a fist, lay a game animation found by words on a hand), [animations for V](../edgeanim/making.html#making-a-clip), muscles on the bodies, made animations in the EDGE Library, and [EDGEanim](../edgeanim/game.html), a REDnode app to make and play animations in the game. In the [sector view](sectors.html): [Open Sector Here and Show in Game](sectors.html#in-the-game), overlaps matched [thing to thing with Why](sectors.html#why-a-sector-is-listed), layers that draw only what matched, scripts over layers, [Links](sectors.html#links), [an instanced mesh's copies](sectors.html#copies-of-an-instanced-mesh) and positions in metres, the [tree beside the view](sectors.html#the-tree-beside-the-view), and [EDGEmat's edits drawn live](sectors.html#changing-its-look-with-edgemat).

New in 0.10.17: the [Lip Sync editor](lipsync.html), [editing made animations](../edgeanim/editing.html#editing-a-made-clip) in REDcode and in Blender, the animation view's tabs and its media buttons, and in the [sector view](sectors.html) the Overlaps and Properties tabs, search that selects, Back and Forward, and sector scripts. In the CR2W editor, a sector's nodeData entry shows the node and instance it names, and the search box goes to a pasted path.

"Tested" below means tested by hand by REDcode's developer, on game 2.5 with Phantom Liberty.

| State | What |
|---|---|
| **Works, tested** | Projects, Game Assets, the filter and the search, including clothing by its name in the game |
| | New File: textures from images, atlases, material instances and the rest, made, opened and packed |
| | The CR2W editor: tree, property grid, search, the table view for texts, the atlas view, the Properties view, and editing as JSON |
| | The texture viewer, the 3D mesh viewer, the audio player and the game sound list. Game meshes show a colour per material, not their textures |
| | The CR2W editor on a sector: a nodeData entry's node and instance, instanced mesh buffers as a tree, and going to a pasted path |
| | Animations: an `.anims` file plays on its rig, on the game's base body or a character's meshes, with root motion, and a synced set plays together; the Make, Edit and Animations tabs and the media buttons |
| | Making animations: the Make tab and its commands, from words with Uthana or from a GLB, as a new animation or in place of a game animation. A replaced one played in the game, and an In place one kept its feet still there |
| | Editing made animations: pins, keys, layers, trim and loop, with Undo and Redo, and Edit in Blender. An assistant's edits played in the game |
| | The Animation Timeline: moves posed by grabbing a joint, blends, game animations found by words, Use, Apply, and the result played in the game. Hand poses from the game, chosen bones, and copy and paste across animations |
| | Workspots opened and played through, Make for V, Eyes, the Camera track, an item in V's hand, Loop, Freeze and Exit Animation, and a phone animation with all of them played on V in the game |
| | The world index, built on the whole game, and Overlaps from it. Find Every Copy, its list and All Copies, checked by script |
| | The sector view's Tools tab, with a test tool and with an assistant's tools: marks, boxes, areas, meshes, handles and a clicked place, checked by script |
| | Old sector copies found and updated, and a material changed in the running game |
| | A made line said by a stand-in in the game, with its voice and moving lips, its voice file made by EDGEwave. Lips made from the voice, on one graphics card (an RTX 4090), and changing lips by hand, checked by script |
| | Car paint, decals, glass and glow, hair and live materials in the 3D views, beside the same things in the game, with a test version of EDGEmat before its 0.4.0 |
| | Run Game in Tab: starting the game in its tab, the release key, sizes through REDnode, hiding, splitting and moving the tab, Undock, docking a game that already ran, and closing VS Code with the game in its tab |
| | Two people in one animation: placing them, Hold Together and Make for Game, played in the game from a mod's script; heads, marks, the big man and the Action Camera, in the view and in the game |
| | EDGEanim in VS Code: its five views, New, Import a GLB, a copy of a game animation on the Desk, and Add to Project, Add to Library and Remove from the Desk. Make, from a description, was not tried, as it spends credit |
| | Connect an Assistant: the menu, **Copy the Claude Code command** and **Copy a JSON entry**, checked by script, and the server it places answering with its tools. Not every assistant's own **Connect** row has been tried for real |
| | Animations for V: made on V's skeleton, shown with V's arms, and played on V in the game through EDGEanim's game app. The app itself: spawn, Generate, Custom animations and Play |
| | The Lip Sync editor: a character's lines, played on their head with the curves, and its links from the audio player and the animation view |
| | Streaming sectors in 3D, with Coarser levels and Show in Tree, Materials on a picked thing, the camera row and controls, and selecting many things (Ctrl+click, a box, a Volume, Isolate, Only, Back and Forward, Add Meshes to Project, Copy) |
| | The sector view's Overlaps (the sectors that reach in, as layers) and Properties (changing what the selection shares), its search box selecting what it finds, and sector scripts, Debug included |
| | In 0.10.18's sector view: Open Sector Here and Show in Game with EDGEbuilder, overlaps matched thing to thing with Why, layers drawn by their matches in a tint you choose, Links, scripts over layers, the tree in its own tab, EDGEmat's Desk edits drawn on the picked thing, an instanced mesh's copies in the tree with their places in metres, and the paler copies round a picked one |
| | The Keys view, with each tool's permission, and the key API other EDGE tools use |
| | Find Items, Open in EDGEmat and EDGEmat's materials in the 3D view |
| | The TweakDB view, the record page, New Tweak from This Record and the hover |
| | The LocKeys view: the game's texts, hovers, Add to Project Onscreens |
| | Export and import, Edit in Blender (with Blender 5.3, skinned meshes included), and replacing a sound effect from a WAV file, heard in the game |
| | Pack: the archive matched a WolvenKit pack of the same project |
| | Install and Uninstall through EDGEdeck, and Run Game |
| | Pack and Play through REDnode, for an archive, a sound mod included |
| | Add to Library, the Library view, and EDGEbuilder's scenes in the Project view |
| | `redcode-mcp`: each group of tools was checked with an MCP client against the game when it was added |
| **Works, not yet tested in a real game** | Install without EDGEdeck: tested only against a stand-in game folder |
| | A REDmod's custom sound, heard in the game |
| | The game reading each kind of file New File makes |
| | A new mesh from a template with a different number of parts than the model |
| | TweakDB on a game without Phantom Liberty |
| | A made animation that travels across the floor (**In place** off) |
| | Speaking a brand-new line in the Lip Sync editor: its steps were tested with takes spoken earlier, so no credits were spent |
| **Planned** | Importing voice lines |
| | Lip sync: another head |
| | Animations: joining animations |
| | Editing and debugging a REDnode mod from REDcode |
| | A preview of the game's interface widgets, and a branded REDcode app. Graph views for quests and scenes are in [EDGEquest](../edgequest/) instead |

## In this section

| Page | |
|---|---|
| [Install and set up](install.html) | Requirements, installing, REDbridge, the HUD theme, updating |
| [Your first mod](first-mod.html) | A walkthrough: rename an item, from a new project to the game |
| [Projects](projects.html) | New projects, the Project view and its buttons, New File, and how a project is laid out |
| [Game Assets](game-assets.html) | Browsing, filtering and searching the game, taking files out, and the game's texts in the LocKeys view |
| [Finding what you want to change](finding.html) | From an item you know in the game to the files and records behind it |
| [Editing game files](editing.html) | The CR2W editor, the Properties view, and editing as JSON |
| [Textures, meshes and sounds](viewers.html) | The texture viewer, the 3D mesh viewer and Find Items, the audio player, the game's sound effects and replacing one, and the game in a tab |
| [The sector view](sectors.html) | A piece of the world in 3D: moving round, materials, copies and links, Find Every Copy, selecting many things, search, Overlaps, the Properties and Tools tabs, sector scripts, and the running game |
| [Animations, in EDGEanim's section](../edgeanim/) | REDcode's animation view and the rest of EDGEanim have a section of their own: play an animation on a body, make and edit one on the Animation Timeline, V's camera, two people in one animation, EDGEanim in VS Code and EDGEanim in the game |
| [The Lip Sync editor](lipsync.html) | A character's lip synced lines on their head, and new lines through EDGEwave, into your mod and into the game |
| [TweakDB and tweaks](tweakdb.html) | Looking up records, starting a tweak from one, and `.tweak` files |
| [Export and import](export-import.html) | Out to PNG, glTF and Ogg, and back into the game's formats; Blender |
| [Pack, install and run](pack-install.html) | Turning a project into a mod and trying it in the game, with Pack and Play; sharing it |
| [Assistants and MCP](assistants.html) | Let Claude work on your mod with you |
| [Working with other tools](other-tools.html) | EDGEdeck, WolvenKit, EDGEwave, EDGEmat, EDGEbuilder, the EDGE Library and its view, REDnode, redscript, and REDcode's API |
| [Settings and commands](settings.html) | Every setting, the Keys view, every command, button and shortcut |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

The [REDcode docs](https://edgemodders.github.io/REDcode/) are the developer reference this section draws on: the [design](https://edgemodders.github.io/REDcode/design.html), the [MCP server](https://edgemodders.github.io/REDcode/mcp.html), the [extension API](https://edgemodders.github.io/REDcode/api.html) and the [record of tests](https://edgemodders.github.io/REDcode/testing.html). Source and issues are on [GitHub](https://github.com/Edgemodders/REDcode).

REDcode stands on WolvenKit. Credit for the file formats, the archive reader, the importers and exporters, and years of research belongs to the WolvenKit team and contributors.
