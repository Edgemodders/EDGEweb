---
title: Working with other tools
section: REDcode
order: 12
description: "How REDcode works with EDGEanim, EDGEdeck, EDGEmat, EDGEwave, EDGEbuilder, the EDGE Library, REDnode, EDGEdirector and EDGEfab, the EDGE tools that use your AI keys, Uthana, WolvenKit, Blender and the redscript extension, and the API it offers other VS Code extensions."
reviewed: 2026-12-22
---

# Working with other <span class="y">tools</span>

REDcode does one job, making mods from game files, and leaves the rest to tools that do theirs well. This page covers each of them.

| EDGE toolkits | Other tools |
|---|---|
| [EDGEanim](#edgeanim), [EDGEdeck](#edgedeck), [EDGEmat](#edgemat), [EDGEwave](#edgewave), [EDGEbuilder](#edgebuilder), [the EDGE Library](#the-edge-library), [REDnode](#rednode), [EDGEhack and EDGEquest](#edgehack-and-edgequest), [EDGEdirector and EDGEfab](#edgedirector-and-edgefab), [your AI keys](#your-ai-keys-for-every-edge-tool) | [WolvenKit](#wolvenkit), [Blender](#blender), [Uthana](#uthana), [redscript](#redscript), [REDcode's API](#for-extension-authors-redcodes-api) |

## EDGEanim

EDGEanim is the name for REDcode's animation work, and has [a section of its own](../edgeanim/) in this wiki. Its editor is REDcode's animation view, and its other two parts use REDcode:

| Part | What it is | Where |
|---|---|---|
| [EDGEanim in VS Code](../edgeanim/in-vscode.html) | A small extension, new on 20 December 2026 (0.1.0; 0.1.1 on 21 December), that gives animations an icon of their own: **Create**, **Desk**, **Project**, **Library** and **Animations** views. It opens REDcode's own [animation view](../edgeanim/watching.html), so every button there works the same | The VS Code Marketplace and Open VSX, as **EDGEanim for Cyberpunk 2077**. It needs REDcode 0.10.20 or later and installs it with itself |
| [EDGEanim in the game](../edgeanim/game.html) | A REDnode app: make a clip from words in the game and watch a character or V play it | Its own GitHub release |

How EDGEanim in VS Code sits on REDcode:

- It adds views and a Desk, not an editor of its own. A click on an animation in any of its views opens REDcode's animation view.
- Its **Desk** is a folder outside any mod, `%LOCALAPPDATA%\EDGEanim\desk`. Since 0.10.20 REDcode's animation editor edits a made clip in any project folder, not only the open project's, which is what lets the Desk work.
- **Edit a Copy** on one of the game's animations, in REDcode's animation view, puts the copy on EDGEanim's Desk when EDGEanim is installed, and in your project when it isn't.
- Its **Project** and **Library** views list the same clips REDcode makes, with the same record beside each, so [EDGEdirector and EDGEfab](#edgedirector-and-edgefab) read them too.

You don't need EDGEanim to make animations: everything is in REDcode's animation view. EDGEanim gives them a place of their own, and a figure to start from.

## EDGEdeck

[EDGEdeck](../edgedeck/), the EDGE mod manager, is REDcode's partner. Both run in the same VS Code window.

| You press | In | What happens |
|---|---|---|
| **Install** or **Pack and Install** | REDcode | Your packed project becomes an EDGEdeck mod, version `dev`, and EDGEdeck deploys that mod alone. Each later Install refreshes the same mod. See [Pack, install and run](pack-install.html#install) |
| **Add from REDcode project** | EDGEdeck | The same, started from EDGEdeck's side |
| **Add to Project** | EDGEdeck | Copies files from a mod you have installed into your REDcode project. For a mod's `.archive`, you pick the files, and REDcode extracts them into `source/archive` |

All of this is in [EDGEdeck and REDcode](../edgedeck/redcode.html), from EDGEdeck's side.

EDGEdeck used to be called REDdeck. REDcode looks only for EDGEdeck; with only the old REDdeck installed, it installs directly, as with no mod manager.

Today REDcode and EDGEdeck each download their own copy of REDbridge. Sharing one copy is planned on REDcode's side.

## EDGEmat

[EDGEmat](../edgemat/), the EDGE material editor, draws its materials on REDcode's 3D mesh view when both are installed. See [EDGEmat in 3D](../edgemat/view-in-3d.html).

**Open in EDGEmat**, in the 3D view's toolbar, puts the mesh on EDGEmat's Desk with the appearance you're looking at open, ready to change its materials. Without EDGEmat installed, it offers to install it. EDGEmat's own **Open in EDGEmat** shows when you right-click a `.mesh` or `.mlsetup`.

- When EDGEmat adds a mesh to a project, REDcode's Project view selects it, so you see where it went.
- REDcode's [search for clothing by name](game-assets.html#search) uses the same list of item names as EDGEmat, so whichever tool loads it first spares the other the wait.
- The 3D views' [light](viewers.html#the-light), with reflections and Fixed light, was made for judging EDGEmat's materials: metals and gloss look like metals and gloss.
- In a [streaming sector](sectors.html#picking-a-thing-and-its-materials), **Materials** draws the thing you pick as EDGEmat renders it, and **Open in EDGEmat** opens its mesh at the appearance that thing uses. Without EDGEmat, REDcode draws the materials itself with EDGEmat's renderer. Once the mesh is on EDGEmat's Desk, the picked thing is drawn with your [Desk edits](sectors.html#picking-a-thing-and-its-materials) as you make them.
- See-through materials are drawn as glass, and glowing parts glow, lit or not, in the mesh view and the sector view. EDGEmat sends them from version 0.4.0, out now.
- EDGEmat's **View in 3D** on a look's row opens REDcode's 3D view on that look, or switches a mesh's open tab to it.

## EDGEwave

[EDGEwave](../edgewave/) is the EDGE platform's sound studio, for editing, mixing and re-voicing the game's sounds. REDcode finds sounds; EDGEwave works on them.

**Open in EDGEwave**, in REDcode's audio player and the game sound list, hands the sound that's playing to EDGEwave. Without EDGEwave installed, it offers to install it.

In REDcode's [Lip Sync editor](lipsync.html), **Adding a line** asks EDGEwave 0.3.0 or later to speak your words in the character's voice, with your ElevenLabs key; REDcode then makes the lip sync from EDGEwave's timing. EDGEwave asks once whether REDcode may spend your credits. A take can then go [into your mod](lipsync.html#into-your-mod-and-into-the-game). See [Adding a line](lipsync.html#adding-a-line).

## EDGEbuilder

[EDGEbuilder](../edgebuilder/), the world builder, keeps its scenes in your project's `source\scenes` folder. The Project view shows that folder as **Scenes**, and a `<name>.scene.json` there opens as JSON. Scenes aren't packed: turning them into a mod comes with EDGEbuilder's bake, which is planned. EDGEbuilder finds the project through REDnode, as below.

In the game, EDGEbuilder can open a sector in REDcode at a node. In REDcode's sector view, **Show in Game** sends the thing you pick to EDGEbuilder's selection. See [the sector view](sectors.html).

## The EDGE Library

The [EDGE Library](../library.html) is one folder of your own where the EDGE tools keep things for good, outside any project.

**Add to Library...**, in the right-click menu of a file in Game Assets or under a project's Archive, saves that file as one Library item, together with the files it needs: a mesh takes its materials, masks and textures, and an entity also its appearances and meshes. Files the whole game shares, such as base materials, stay in the game and are only referred to.

- It asks which Library folder the item goes in, offers **New Folder...**, and **Use the game path**, which files the item under its game folders.
- With no Library yet, it asks where to make one, and suggests `Documents\EDGE Library`.
- An item that is already there can be replaced or added again beside it.

### The Library view

The **Library** view in REDcode's sidebar, right under Project and above Game Assets, shows the Library: your folders, the items in them by name, and loose model files. It refreshes as soon as Add to Library writes. (It sat below LocKeys before REDcode 0.10.20; if you moved REDcode's views yourself, your order stays.)

| Action | Does |
|---|---|
| **Add to Project** (the **+** on an item) | Copies a mesh, entity, texture or other game file item into the open project, with the files it needs. If the project already has files of its own at those paths, it asks before replacing them, and closes REDcode's editors on them first |
| **Refresh Project from Library** (in the view's title bar) | Brings in the items your project took from the Library that have a newer version there |
| **Open**, **Reveal in File Explorer** | Opens an item's file, or shows it on disk |
| **Set Up the Library...** | Makes a Library, or picks the folder of one you have, when there is none yet |

Items from other tools, such as [EDGEfab](../edgefab/)'s props and weathering recipes, show too; their own tool adds those to a project. [EDGEwave](../edgewave/)'s sounds get **Add to Project** and **Edit on the Desk** here once EDGEwave's version after 0.3.0 is out. The view doesn't rename or delete: do that in the tool that made the item, or in File Explorer. Each EDGE tool keeps its own Library view of the same Library, so you needn't switch tools to see it.

{% include shot.html caption="The Library view" src="/assets/shots/redcode/other-tools-library.png" alt="REDcode's Library view with the folders Clothing, Props and Weapons opened to their mesh items, the Add to Project button on the Osprey rifle's row with its tooltip (version, game path and Library folder), and the Refresh Project from Library button in the title bar." shows="REDcode's Library view in the sidebar: a few Library folders opened to items named in plain words, one with the Add to Project button on its row, and the Refresh Project from Library button in the title bar." %}

## REDnode

[REDnode](../rednode/) runs mods written in JavaScript inside the game. Two things already work between them:

- **Pack and Play** hands your packed archive to REDnode, which swaps it into the running game. See [Pack and Play](pack-install.html#pack-and-play-into-the-running-game).
- **A package called REDcode in REDnode's Mod Manager.** When the game has REDnode, REDcode puts a small package named `redcode` into REDnode's apps folder. It has no window. It tells REDnode mods, such as EDGEbuilder, which project is open in REDcode, so they can save into it. It also lets EDGEbuilder and assistants in the game open a sector in REDcode at a node; the REDcode window you last used with a project opens it. You can leave it alone. To stop REDcode adding it, turn off `redcode.rednode.installPackage`.

For developers: the package answers with the project's name, mod name and folders, and says when the project changes. Assistants connected to REDnode get it as the read-only tool `redcode__project`. With several VS Code windows, the one you last used with a project open counts, and `redcode__projects` lists every window's project, the last used first, so a tool such as EDGEbuilder can offer them all. Every window needs REDcode 0.10.15 or later for that: an older one puts back its older package.

The bigger loop is still **planned, not built**: write a REDnode mod in REDcode, send it into the running game without restarting, and see the game's logs and a debugger in VS Code.

## EDGEhack and EDGEquest

[EDGEhack](../edgehack/) (quickhacks) and [EDGEquest](../edgequest/) (quests) are their own extensions and build on REDcode through its API: its REDbridge, its editors, its import and its pack. A tool like these can claim the TweakDB records it is made for, so a click on one in REDcode's TweakDB view opens it in that tool. See [The TweakDB view](tweakdb.html#the-tweakdb-view).

## EDGEdirector and EDGEfab

Each animation REDcode [makes](../edgeanim/making.html#making-a-clip) gets a set of its own and a record beside it, `<name>.edgefab.json` under Raw, saying what it was made from. That is the layout [EDGEfab](../edgefab/) uses for made animations, so [EDGEdirector](../edgedirector/) and EDGEfab read REDcode's clips as their own: see [Animations made in EDGEfab](../edgedirector/actors.html#animations-made-in-edgefab). If EDGEfab has edited a clip, REDcode says so before you make it again. The steps you add in REDcode's [Edit tab](../edgeanim/editing.html#editing-a-made-clip) are kept in the same record.

EDGEfab now covers props and clothing. Animation editing and the [Lip Sync editor](lipsync.html), which began in EDGEfab, are REDcode's.

## Your AI keys, for every EDGE tool

Some EDGE tools use an AI service on your own account, such as OpenAI, ElevenLabs or Tripo, and need your key for it. REDcode keeps one store of those keys for every EDGE tool in VS Code, shared with REDnode in the game.

- A tool that needs a key asks REDcode, not you. The first time, REDcode asks you whether that tool may read it (**Allow** or **Don't Allow**) and remembers your answer.
- You see, set and remove every key, and which tools read each, in REDcode's [Keys view](settings.html#the-keys-view). A key set there works in the game too, and the other way round.
- The other tools keep no key code of their own. Each tool's own pages say which keys it uses.

## WolvenKit

REDcode isn't a replacement for [WolvenKit](https://github.com/WolvenKit/WolvenKit); it's built on it. WolvenKit's libraries read and write every game file in REDcode, so the results are the same.

- **Projects are shared.** A `.cpmodproj` project opens in both, and REDcode writes the project file exactly as WolvenKit does. Use whichever tool suits the task.
- **Packs match.** REDcode's Pack produces the same `packed` folder as WolvenKit's: on the developer's test project, the archives matched file for file. One difference, on purpose: REDcode keeps TweakXL `.tweak` files in `r6/tweaks`, which WolvenKit leaves out.
- **Not in REDcode:** graph editors for quest, scene and behaviour files, a preview of the game's interface widgets, and importing voice lines. Quest and scene graphs are in EDGEquest, and a widget preview is planned for REDcode. For that kind of work, open the same project in WolvenKit.

## Blender

**Edit in Blender** opens a project model in [Blender](https://www.blender.org/) and imports it back each time you save there. See [Edit in Blender](export-import.html#edit-in-blender).

An animation made in Blender on the game's rig becomes a clip with **From a GLB…** in the animation view's Make panel, or **Add a Clip from GLB** on the `.glb`. See [Making a clip](../edgeanim/making.html#making-a-clip).

A clip you made opens in Blender too, on the base body, with **Edit in Blender** in the animation view's Edit tab. Each save there becomes the clip's new start. See [Edit in Blender](../edgeanim/editing.html#edit-in-blender) for animations.

## Uthana

[Uthana](https://uthana.com) is an AI service that makes body motion from a sentence. REDcode's **Generate** sends your words there and fits the motion it sends back onto the game's own skeleton. It is paid, at $0.10 a second for its main model, with your own Uthana account and key, which you set in the [Keys view](settings.html#the-keys-view). You are charged only when a clip finishes. See [Making a clip](../edgeanim/making.html#making-a-clip).

## redscript

REDcode doesn't handle [redscript](../glossary.html#game-and-modding-terms), the game's scripting language. The community's **Redscript IDE** extension for VS Code (`jac3km4.redscript-ide-vscode`, on the VS Code Marketplace) already does, and EDGE reuses it rather than rebuilding it. Install it beside REDcode if you write redscript. Pack copies your `.reds` files under `source/resources` into the mod like any other resource.

## For extension authors: REDcode's API

REDcode hands other VS Code extensions an API, so they can use its REDbridge, its project, its editors, its import and its pack without copying its code. EDGEanim, EDGEwave, EDGEmat, EDGEquest and EDGEhack use it. Among its calls: select a file in the Project view (`revealInProject`), open a model in a titled 3D tab and close it again (`openModel`, `closeModel`, made for EDGEfab's props), open a mesh on a given look (`openMesh` with `appearance`, made for EDGEmat's View in 3D), open an animation on a character's meshes or with its synced set (`openAnimation`), open a streaming sector with one entry or a list of entries selected (`openSector`), read the shared AI keys, with your permission (`keys`: `get`, `ask`, `status`, `onDidChange`), make an animation with Uthana on your key (`generateAnimation`), open the Lip Sync editor on a character, at one of their lines (`openLipSync`), open the game in an editor tab as [Run Game in Tab](viewers.html#the-game-in-a-tab) does (`gameTab`, new in 0.10.20), and say whether the animation editor edits a made clip in any project folder (`editsAnyClip`, new in 0.10.20, which EDGEanim's Desk needs). See [Extension API](https://edgemodders.github.io/REDcode/api.html) on REDcode's docs site.
