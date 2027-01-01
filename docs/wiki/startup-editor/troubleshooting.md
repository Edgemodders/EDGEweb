---
title: Troubleshooting the Startup Editor
nav_title: Troubleshooting
section: REDcode Startup Editor
order: 10
description: "What to do when the Startup Editor does not open, Apply does not write, a video is refused, nothing changed in the game, the menu stays as it was or another mod changes the start too, and how to take everything out again."
reviewed: 2027-01-01
---

# Trouble<span class="y">shooting</span>

Find what you see in the left column. The sections follow the order you work in.

| On this page | |
|---|---|
| [Opening the editor](#opening-the-editor) | Not in the list, no project, no menu |
| [Working in it](#working-in-it) | Keys, dropping files, letters |
| [Apply](#apply) | Questions and errors |
| [Nothing changed in the game](#nothing-changed-in-the-game) | In five steps |
| [The start works, the menu does not](#the-start-works-the-menu-does-not) | redscript |
| [Another mod changes the start too](#another-mod-changes-the-start-too) | Who wins |
| [Take it out of the project](#take-it-out-of-the-project) | Back to the Game's |
| [Take it out of the game](#take-it-out-of-the-game) | Uninstall |

REDcode writes what the editor does into its log: click **View**, then **Output**, and pick **REDcode** in the list at the right of that panel. Lines of this editor begin with `Startup Editor:`. Send them along when you ask for help.

For videos see also [What the editor says](videos.html#what-the-editor-says) on the page about videos. For music see [Menu music](menu-music.html#if-something-is-wrong).

## Opening the editor

| You see | Do this |
|---|---|
| **Open Startup Editor** is not in the command list | REDcode does not know your game yet. Press `Ctrl+Shift+P`, run **REDcode: Set Game Folder**, and pick the folder that has `bin`, `archive` and `r6` in it. If it is still missing, update REDcode in the Extensions view |
| "The Startup Editor keeps its list in a project. Open the folder of one, or make a new one." | Click **New Project...**, or open your project's folder with **File**, **Open Folder...** |
| "REDbridge is not running." | Press `Ctrl+Shift+P` and run **REDcode: Restart REDbridge**. REDbridge is the small program that reads the game's files for REDcode |
| "source/startup.json is from another version of REDcode." | The project was made with a newer REDcode. Update yours |
| "... startup.json cannot be read" | The file was changed by hand and is not right any more. Mend it, or move it out of the project to start with a new list |
| "The game's menu could not be read. REDcode's output says why." | See the log. Close the tab, run **REDcode: Restart REDbridge**, and open the editor again |
| The menu's picture takes long the first time | Normal: some ten seconds. The next time it is there at once, until the game is updated |

## Working in it

| You see | Do this |
|---|---|
| `Ctrl+Z` takes back only letters in a box | The cursor is in that box. Press Enter to leave it, or click the picture, and press `Ctrl+Z` again |
| A dropped file opens in a tab of its own | Hold `Shift` while you let go of it |
| "... is not a video that can be added. Drop an MP4 or a .bk2, or pick a card first." | A picture goes onto a card, or in the place of **Menu Panel** or **Menu Logo**. Click one of those in the list first, then drop it |
| It says "Game updated" | The game was updated since your last **Apply**, and your files hold parts of the older one. Press **Apply**, then pack and install again |
| **Alt+Up** and **Alt+Down** move a layer, not the row | The cursor is in the card. Click the row's name in the list first, or use **Up** and **Down** in the card's settings |
| A letter shows in another font | The font you picked does not have it, and the game may show nothing there. Pick another font. For Cyrillic and Japanese there are fonts of their own |
| The preview of a `.bk2` is empty | This page cannot play Bink. The game can |
| **Play** at the top does nothing | Nothing in the list plays. Click **Skipped** on a row |

## Apply

| You see | Do this |
|---|---|
| "The project already has its own version of a file of the game's start. Replace it?" | Somebody changed one of these files after the last Apply, or they come from another tool. **Replace** writes over it, and that change is lost. **Cancel** leaves everything as it is |
| "the game plays Bink videos, and RAD Video Tools, which make one from your MP4, are not on this PC." | Click **Get RAD Video Tools** and [install them](videos.html#install-rad-video-tools), or **Open Setting** if they are in a folder of your own choice. Then **Apply** again |
| It stays at **Not applied yet** | You clicked **Cancel**, or a message said what was wrong. Click **Apply** again |
| **Apply** cannot be clicked | It is done already: the top right says **In the project** or **The game's own** |

## Nothing changed in the game

1. Does the editor say **In the project** at the top right? If not, click **Apply**.
2. Did you pack after that? With the game closed, click **Pack and Install** (the rocket) in the title bar of the **Project** view. **Pack and Play** is not enough: the game reads its start only when it starts.
3. Is the mod on? In [EDGEdeck](../edgedeck/), look for your project's name in the list, switched on and deployed.
4. Does another mod change the start? See [below](#another-mod-changes-the-start-too).
5. Is the project packed as a REDmod (the setting `redcode.pack.redmod`)? Then the game loads it only when it is started for REDmods. REDcode's **Run Game** does that.

Only a row under **Trailer** is missing? The game does not play that part at every start. Move the row above **Trailer** and apply again.

## The start works, the menu does not

The menu's video, panel and logo are put there by a script, which needs **redscript** in the game.

1. Install redscript: see [Getting the frameworks](../edgedeck/frameworks.html#getting-the-frameworks). After a game update it may need a new version.
2. Check that the script is in the game: `r6\scripts\<your mod>\startup_menu.reds` in the game folder.
3. Start the game again. If a window tells of a script error, the named file may belong to another mod. All script mods stop until it is mended.

The **pause menu** always keeps the game's panel and logo. That is not a fault.

## Another mod changes the start too

What plays before the menu is in two files of the game:

```text
base\gameplay\gui\fullscreen\splash_screen_loading\splash_screen_loading.inkwidget
base\gameplay\gui\fullscreen\splash_screen_loading\splash_screen_loading_animations.inkanim
```

A mod made here replaces the second, and the first too when it has videos or cards of its own. If two mods replace the same file, the game takes one and leaves the other. So two mods with their own start cannot be added together, and a mixture of both is possible when each wins one of the two files.

Some mods skip the logos in another way: they replace the game's videos with empty ones. Beside such a mod, a part that you set to **Plays** can stay black.

**What to do:** keep one of them. In EDGEdeck, the mod higher in the list wins: see [Conflicts and who wins](../edgedeck/conflicts.html). Tell your players about it, with the text in [the tutorial](tutorial-team-start.html#7-what-to-write-on-your-mods-page).

The main menu is different. Its changes replace no file of the game, so they don't collide in this way.

## Take it out of the project

1. Click **Back to the Game's** at the top right.
2. A question lists the files that go. Click **Take Out**.

**You should see** the files gone from **Archive** and **Resources** in the **Project** view. Your list, your videos and your pictures stay, so **Apply** brings everything back.

A file that was changed after the last Apply is not deleted. The question and a message name it. Delete it by hand in the **Project** view if you don't want it.

To take out only one thing, don't use this button. Change the list (**Remove** a row, or **Game's Own** for the panel), and click **Apply** again: the files that are not needed any more go.

To begin from nothing, close the editor's tab, and delete `source/startup.json` and the folder `source/raw/startup` from the project. Do **Back to the Game's** before that, since the editor knows from this file what it wrote.

After either, **Pack and Install** again. The game has the old files until then.

## Take it out of the game

Click the **`...`** menu in the title bar of the **Project** view and pick **Uninstall**. See [Uninstall](../redcode/pack-install.html#uninstall). The game's own start is back at the next start. Nothing of this is kept in a save.
