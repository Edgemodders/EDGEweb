---
title: EDGEdeck
nav_title: Overview
section: EDGEdeck
order: 0
description: "EDGEdeck, the EDGE platform's mod manager for Cyberpunk 2077: what it is, what it's for, why you might want it, and where to start."
reviewed: 2027-01-01
---

# EDGE<span class="y">deck</span>

EDGEdeck is the EDGE platform's mod manager for Cyberpunk 2077. It looks after the mods you download: it keeps them, puts the ones you want into the game, takes them out again, and tells you when two of them change the same thing. You don't need to code to use it.

EDGEdeck is an add-on (an **extension**) for [VS Code](https://code.visualstudio.com/), a free editor from Microsoft. It also comes built into the [EDGEkit app](../edgekit/), EDGE's own editor.

{% include shot.html caption="EDGEdeck in VS Code" src="/assets/shots/edgedeck/index-vscode.png" alt="VS Code with the Mods view in the sidebar, Frameworks above Mods, and the EDGEdeck page beside it: search, filter chips, and a table of fifteen mods with version, kind, size, status and action buttons, three of them with an update available." shows="The EDGEdeck Mods view in VS Code's sidebar with a typical list of mods, the Frameworks group at the top, and the EDGEdeck page open beside it." %}

**New here?** Read this page, then [Install and set up](install.html), then put [your first mod](first-mod.html) in the game. Allow about twenty minutes. **Coming from Vortex?** After installing, go to [Switch from Vortex](switch-from-vortex.html) instead.

## What it's for

Cyberpunk 2077 has no built-in list of mods. A mod is a set of files dropped into the right folders inside the game folder: archives in one place, scripts in another, plugins in a third. Doing that by hand works for two or three mods. With twenty, you lose track of which file came from which mod, removing a mod means hunting for its files, and a game update can quietly break everything.

A mod manager does that bookkeeping for you. EDGEdeck:

- **keeps your mods in a library**, a folder of its own outside the game folder, so turning a mod off doesn't mean deleting it;
- **deploys** the mods you switch on: it puts their files into the game folder, and records every file it puts there;
- **undoes** a deploy exactly, removing only the files it placed;
- **shows conflicts** when two mods change the same thing, and lets you choose the winner;
- **checks Nexus Mods** for updates and downloads them for you.

There are four things to learn: **add** a mod, **turn it on or off**, **deploy**, **remove**.

## Why you might want it

| If you... | EDGEdeck gives you |
|---|---|
| Find other mod managers confusing | One list of mods and four verbs: add, turn on or off, deploy, remove. Plain words throughout |
| Worry about breaking your game | Every deploy is recorded and can be undone. EDGEdeck never deletes a file it didn't put there |
| Have mods that clash in strange ways | EDGEdeck sees conflicts *inside* mod archives, which managers that only compare file names can't see, and says who wins |
| Don't want to hunt down frameworks | **Get the frameworks** fetches the six that most mods need in one go, and **Update all** brings every mod up to date after one question |
| Already use Vortex | A guided import of your Vortex mods, with the choices you made in their installers. Vortex keeps its copies, so you can go back |
| Want an AI assistant to manage mods for you | Claude or another assistant can list, add, switch and deploy your mods, and asks before it touches the game. See [Assistants](assistants.html) |
| Make mods in REDcode | Your project becomes a mod in the list that refreshes every time you pack it |

## How it fits into EDGE

EDGEdeck is the part of EDGE that puts mods into the game. It works on its own, and other EDGE tools add to it when they're present:

| Tool | What it adds to EDGEdeck |
|---|---|
| [REDbridge](../redbridge/) | Reads inside mod archives, so EDGEdeck can show conflicts between them. EDGEdeck downloads and updates it for you |
| [REDcode](../redcode/) | A REDcode project can become an EDGEdeck mod, and EDGEdeck mods can feed files back into a project |
| [EDGEchat](../edgechat/) and other assistants | EDGEchat connects Claude Code to EDGEdeck, so an AI assistant can manage your mods. Without it, EDGEdeck's own **Connect an Assistant (MCP)...** connects Claude Code or Codex, and since 0.38.0 Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode: see [Assistants](assistants.html#connect-an-assistant) |

## Status

**Released.** The latest is EDGEdeck 0.38.1 (2027-01-01), for Windows only, on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgedeck) and [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/35420). [Open VSX](https://open-vsx.org/extension/edgemodders/edgedeck) still has 0.37.1: it was down for maintenance, and gets the new version once it takes releases again. It updates itself. It is young: its developer uses it daily on two PCs, so expect rough edges and [report them](https://github.com/Edgemodders/EDGEdeck/issues).

| | |
|---|---|
| **In daily use** | The library, deploy, undo, conflicts, loadouts |
| **Passed the developer's tests, little use beyond them** | Nexus downloads and updates, Get the frameworks, REDmod deploys |
| **Fixed in 0.38.1** | After a library change, only the VS Code window you are looking at reads the archives for conflicts; before, every open window started a [REDbridge](install.html#getting-redbridge) of its own, about 1 GB each. Another window no longer reads a library file half written ("Unexpected end of JSON input"). Both passed the developer's runs. 0.38.1 also brings 0.38.0, which reached only the VS Code Marketplace, to Nexus Mods |
| **New in 0.38.0** | **Connect an Assistant (MCP)...** also connects [Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode](assistants.html#apps-connected-by-their-settings-file) when their settings folder is on your PC: it writes EDGEdeck's entry into the app's own settings file and keeps a copy of the file as it was beside it (tried with Claude Desktop, which lists the mods after a restart; the writing for all five passed by script; the other four apps not tried, since the developer has none). **Switch version...** is a button in a mod's detail panel too, which lists the versions, and in the Mods view's [right-click menu](mods-view.html#the-right-click-menu). [REDbridge](install.html#getting-redbridge) ends after 5 minutes without reading an archive, and when REDcode's **Stop REDbridge** asks, instead of holding about 1 GB per editor window. The detail panel's button and REDbridge's stop passed the developer's runs. The game's version is read from `Cyberpunk2077.exe` itself, about 2 seconds sooner than through PowerShell |
| **Fixed in 0.38.0** | An [EDGEmobile phone app](adding-mods.html#edgemobile-phone-apps) is added as a REDnode app under Mods, no longer as a framework. **Keep the changed file**, for a [mod that is off](deploying.html#changes-made-outside-edgedeck), now leaves the changed file in the game instead of deleting it, and the question offers **Take it out**. "1 file", not "1 files". Each passed the developer's runs. Also fixed: **Switch version...** shows the day a version was added by your PC's clock, not UTC |
| **New in 0.37.1** | A [Filter](mods-view.html#the-filter) in the Mods view's title bar, and the EDGEdeck page's box is a Filter too: both stay on until you clear them. [Files in the game not from EDGEdeck](deploying.html#files-not-from-edgedeck) are shown, with **Take out...** to move them into the library (tried on a test game folder only). **Get the frameworks** offers the [official release in place of your own build](frameworks.html#your-own-framework-builds). **Connect an Assistant (MCP)...** has a [row for each assistant](assistants.html#connect-an-assistant) on your PC (tried with Claude Code; Codex not tried, since the developer has no Codex). The update notice and **Update all** count only mods that are on. Turning a mod off keeps a [hand copy it had replaced](deploying.html#files-in-the-way) in the library. Deploy shows its progress as soon as you click. Each of these passed the developer's test |
| **Fixed in 0.37.1** | [One deploy or Undo deploy at a time](deploying.html#one-deploy-at-a-time) per game folder, so two at once no longer lose one's record, and the Set up steps update at once after **Import from Vortex** (both passed the developer's runs). A deploy of thousands of files is several times faster (3,000 files: 7 s before, under 2 s now, in the developer's measurements). Also fixed, without a recorded test of their own: a deploy stopped partway records what it put in; a file in the way is moved aside also when the library is on another drive; VS Code no longer stalls at start with a large Vortex mods folder; `edgedeck add` reads the version from the file name |
| **New in 0.37.0** | A book button in the [Mods view's title bar](mods-view.html#the-title-bar) and on EDGEdeck's own tabs opens that part of this wiki in an editor tab, and **EDGEdeck: Open the Wiki** opens this page (passed the developer's test) |
| **Fixed in 0.37.0** | On the EDGEdeck page, a mod's own Deploy button no longer draws as a solid yellow square. An open REDcode project whose `packed` folder is empty is told to pack in REDcode first (both passed the developer's test) |
| **New in 0.36.0** | A mod's [Needs list](nexus.html#requirements) shows the version in your library that meets each requirement, a requirement's name opens that mod's page, and a From column links to Nexus (passed the developer's test). For mod makers, the [EDGEdeck page](mods-view.html#the-edgedeck-page-part-by-part) marks the open REDcode project's row, or offers to add the project (passed the developer's test) |
| **Fixed in 0.36.0** | A framework you built yourself, switched on beside its Nexus download switched off, now meets requirements; mods no longer say they need it (passed the developer's test) |
| **New in 0.35.0** | [Requirements](nexus.html#requirements): after a Nexus download, EDGEdeck says what the mod needs that your library lacks and can get it for you, and a mod that lacks one says `needs N mods` in red. Run by script against Nexus; the developer's own tests are still to come. On the [EDGEdeck page](mods-view.html#the-edgedeck-page), a click on a column heading sorts by it (passed the developer's test). No longer marked as a preview in the stores |
| **Fixed in 0.35.0** | REDmod mods were never prepared when the game's path has a space, as every Steam install has (checked with REDmod's own tool, not yet on a real game). Adding a folder that holds a WolvenKit project adds the project. Mods imported from Vortex arrive on. Installing a FOMOD mod again with other options no longer stops with `EPERM` (passed the developer's test) |
| **Fixed in 0.34.4** | Files in folders under `r6`, such as the settings a mod keeps in `r6\storages`, were left out when adding the mod; now they are placed. A mod added before needs removing and adding again ([Troubleshooting](troubleshooting.html#adding-mods)) |
| **Fixed in 0.34.2** | After EDGEdeck updated in the background, adding or updating a mod failed with `7za.exe ENOENT`; now it offers **Reload window** ([Troubleshooting](troubleshooting.html#adding-mods)) |
| **Fixed in 0.34.1** | Packing a [REDcode project](redcode.html) again no longer changes the game folder before you deploy |
| **New in 0.34.0** | In the [Mods view](mods-view.html), **Deploy**, **Check for updates** and **Update** buttons on each mod's row, and icon colors: cyan while changes wait for a deploy, green with an update on Nexus |
| **New in 0.33.0** | A [security fix for Nexus download links](nexus.html#download-links), and **Keep all** and **Put all back** when [several files changed in the game folder](deploying.html#changes-made-outside-edgedeck) |
| **New in 0.32.0** | [FOMOD installers](adding-mods.html#mods-with-an-installer-fomod): pick a mod's options, keep them across updates, bring them over from Vortex. Tested by its contributor. The developer used it on 2026-12-04 with a real mod: a first install went through the installer window, bringing options over from Vortex passed its test, and installing again with other options passed with 0.35.0. A mod update that changes its installer has not been met yet |
| **Game version** | EDGEdeck places files and isn't tied to one game version. Its recorded tests ran on game 2.31; a test on game 2.5 is not recorded in its repo |
| **Signing in to Nexus** | With a personal key you copy from your Nexus account page and paste in once: see [Signing in](nexus.html#signing-in). Signing in through the browser isn't available, and none is planned for now |

## In this section

Start here:

| Page | |
|---|---|
| [Install and set up](install.html) | What you need, installing, the Set up steps, updating and uninstalling |
| [Your first mod](first-mod.html) | From an empty list to one mod working in the game, step by step |
| [Frameworks and game patches](frameworks.html) | The tools most mods need, and what to do after a game update |

Everyday use:

| Page | |
|---|---|
| [Adding and removing mods](adding-mods.html) | From files, folders and Nexus; versions; removing |
| [Deploying and undo](deploying.html) | What deploy does, closing the game first, Run game, one mod at a time, undo |
| [Conflicts and who wins](conflicts.html) | What conflicts are, the order rule, and how to choose the winner |
| [Nexus Mods](nexus.html) | Signing in, download links, updates, Update all, several files from one page |
| [Switch from Vortex](switch-from-vortex.html) | Move your mods over safely |

Going further, and reference:

| Page | |
|---|---|
| [The Mods view and the EDGEdeck page](mods-view.html) | A tour of the two places you work in, then every button, status and column |
| [Library and disk space](library.html) | Where everything is kept, moving it, what uses space |
| [Loadouts](loadouts.html) | Named sets of mods you switch between |
| [EDGEdeck and REDcode](redcode.html) | For mod makers: testing your own mods, and borrowing files from installed ones |
| [Assistants and the command line](assistants.html) | Let Claude manage your mods, or script EDGEdeck |
| [Settings and commands](settings.html) | Every setting and command |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Coming from REDdeck

EDGEdeck was called REDdeck up to version 0.26.6. EDGEdeck is a separate extension with its own library folder, so it does not see REDdeck's mods or settings. To move:

1. In REDdeck, turn every mod off and deploy. That takes REDdeck's files out of the game.
2. Uninstall REDdeck, then [install EDGEdeck](install.html).
3. Add your mods again. REDdeck kept the original downloads in `%USERPROFILE%\REDdeck\downloads`, so you can [add them](adding-mods.html) from there.

## Reference

- [EDGEdeck guide](https://edgemodders.github.io/EDGEdeck/guide.html): the project's own short guide
- [Changelog](https://github.com/Edgemodders/EDGEdeck/blob/main/CHANGELOG.md): what changed in each release
- [Design](https://edgemodders.github.io/EDGEdeck/design.html), for developers
- [Source and issues](https://github.com/Edgemodders/EDGEdeck)
