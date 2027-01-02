---
title: Install and set up EDGEanim
nav_title: Install and set up
section: EDGEanim
order: 1
description: "What EDGEanim needs, installing EDGEanim for VS Code (or getting it with EDGEkit), installing its app in the game, keys, updating and uninstalling."
reviewed: 2027-01-02
---

# Install and set up <span class="y">EDGEanim</span>

EDGEanim comes in two pieces you install apart. Most people want only the first.

| Piece | What it is | Install it if |
|---|---|---|
| [EDGEanim in VS Code](#edgeanim-in-vs-code) | An extension for VS Code. It brings REDcode, whose animation view is EDGEanim's editor | You want to make and edit animations for your mods |
| [EDGEanim in the game](#edgeanim-in-the-game) | A small app for REDnode | You want to make an animation from words while you play, and watch a character or V play it there |

> **Have the EDGEkit app?** [EDGEkit](../edgekit/) has EDGEanim for VS Code built in, from the app's 1.143.4. Skip to [Set up](#set-up). The [EDGEkit extension pack](../edgekit/install-pack.html) installs it in VS Code too, from pack 0.9.0.

| On this page | |
|---|---|
| [What you need](#what-you-need) | For each piece |
| [EDGEanim in VS Code](#edgeanim-in-vs-code) | Installing the extension |
| [Set up](#set-up) | The game folder, REDbridge, a project, keys |
| [EDGEanim in the game](#edgeanim-in-the-game) | Installing the app and switching it on |
| [Updating](#updating), [Uninstalling](#uninstalling) | |

## What you need

| You need | For | Notes |
|---|---|---|
| Cyberpunk 2077 on Windows, game 2.5 | Both | The game's own animations come from your copy of the game |
| [VS Code](https://code.visualstudio.com/) or the [EDGEkit app](../edgekit/install.html) | EDGEanim in VS Code | Both are free |
| [REDcode](../redcode/) 0.10.20 or later | EDGEanim in VS Code | Installed with EDGEanim. Its animation view is the editor EDGEanim opens. These pages describe the editor as it is in REDcode 0.10.21 |
| [REDbridge](../redbridge/) | Both | It reads and writes the game's animation files. REDcode 0.10.21 needs 0.26.0 or later and offers to install it |
| A [project](../redcode/projects.html) | Putting animations in your mod | Not needed to start one on the Desk |
| [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) | Playing [two people](pairs.html#make-for-game) from your mod, and EDGEanim in the game | Most players have it already |
| [REDnode](../rednode/) 0.98.1 or later | EDGEanim in the game | |
| An [Uthana](../glossary.html#uthana) account and its key | Only making an animation from words | Paid, on your own account. Posing, GLB files and the game's animations need none |

## EDGEanim in VS Code

In VS Code, open the Extensions view (**Ctrl+Shift+X**), search for **EDGEanim for Cyberpunk 2077** and press **Install**. It brings [REDcode](../redcode/install.html) with it, 0.10.20 or later. The first time, REDcode asks for your game folder and offers to install REDbridge.

Then click the EDGEanim icon in the activity bar: a small figure, waving.

It is on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgeanim) and [Open VSX](https://open-vsx.org/extension/edgemodders/edgeanim) as `edgemodders.edgeanim`, on [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41800), and on REDcode's [releases page on GitHub](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-vscode-v0.1.1). It runs on Windows.

## Set up

EDGEanim has no settings of its own: it uses REDcode's.

| Step | Where | Needed for |
|---|---|---|
| The game folder | REDcode asks the first time. Later, **Set Game Folder** in the Animations view when it is empty | The **Animations** view, and anything from the game |
| REDbridge | REDcode offers **Install REDbridge** the first time | Everything EDGEanim reads or writes |
| A project | **New Project** in the Project view when no project is open, or **Open Folder** on a WolvenKit or REDcode project | **Add to Project**, and putting an animation in your mod |
| The EDGE Library | **Set Up the Library...** in the Library view | The **Library** view, and **Add to Library** |
| An Uthana key | REDcode's [Keys view](../redcode/settings.html#the-keys-view), or **Add Key** in EDGEanim's Create view | Making an animation from words only |

See [REDcode's Install and set up](../redcode/install.html) for REDcode's own steps.

## EDGEanim in the game

Get it from REDcode's [releases page on GitHub](https://github.com/Edgemodders/REDcode/releases): the newest is [EDGEanim 0.2.0](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-v0.2.0). Download `EDGEanim-0.2.0.zip` under **Assets**. It isn't on Nexus Mods.

| You need | |
|---|---|
| REDnode 0.98.1 or later | [Install REDnode](../rednode/install.html) first |
| [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) 1.14 or later | Most players have it already |
| [REDbridge](../redbridge/) | It reads and writes the game's animation files. REDcode installs it, or REDnode's Mod Manager offers [Get REDbridge](../rednode/mod-manager.html#get-redbridge) |
| An Uthana account and its key | From [uthana.com](https://uthana.com). Set it once in REDnode's or REDcode's [Keys view](../redcode/settings.html#the-keys-view); the first Generate asks for it if it isn't set |
| REDcode, optional | Not needed to make and play animations. With a REDcode project open, they go into that project |

1. With the game closed, add the zip in EDGEdeck or Vortex and deploy, or extract it into the game folder. The app lands in `red4ext/plugins/REDnode/apps/edgeanim/`.
2. Start the game and load a save. Press **F10** and open REDnode's [Mod Manager](../rednode/mod-manager.html).
3. Select **EDGEanim**, switch it on, and allow what it asks for: **REDbridge** (to make the animations), **archives** (to swap them into the game) and the **Uthana key**.

Then see [EDGEanim in the game](game.html) for its window and a first try.

## Updating

| Piece | How |
|---|---|
| EDGEanim in VS Code | VS Code updates extensions by itself. EDGEkit keeps its built-in tools up to date too |
| REDcode | The same. EDGEanim's Create view says so when REDcode is older than 0.10.20: update it in the Extensions view |
| EDGEanim in the game | Download the new zip from GitHub and add it as before, with the game closed |

## Uninstalling

| Piece | How | What stays |
|---|---|---|
| EDGEanim in VS Code | Uninstall it in the Extensions view | The Desk, `%LOCALAPPDATA%\EDGEanim\desk`, stays. Delete that folder to remove what was on it. The cache beside it, `%LOCALAPPDATA%\EDGEanim\cache`, stays too and can be deleted. Your project's animations stay in your project |
| EDGEanim in the game | Remove it in your mod manager, or delete the `edgeanim` folder | Your animations stay in their project |
