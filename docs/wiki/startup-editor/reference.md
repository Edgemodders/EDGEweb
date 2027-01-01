---
title: "Startup Editor: reference"
nav_title: Reference
section: REDcode Startup Editor
order: 11
description: "Look things up in the Startup Editor: every button of the page, the keys, sizes and limits, the setting for RAD Video Tools, and every file it writes into a project and into the game."
reviewed: 2027-01-01
---

# <span class="y">Reference</span>

Short tables to look things up in. The other pages say how to use each thing.

| On this page | |
|---|---|
| [Buttons](#buttons) | By place on the page |
| [Keys](#keys) | In the list, and in a card |
| [Sizes and limits](#sizes-and-limits) | Numbers to remember |
| [Files in your project](#files-in-your-project) | What is where |
| [Files in the game](#files-in-the-game) | After packing |
| [Settings](#settings) | In VS Code |

The command is **REDcode: Open Startup Editor**. One tab is open at a time, for the project that is open.

## Buttons

**At the top**

| Button | Does |
|---|---|
| **Play**, **Stop** | Plays the whole start in the preview |
| **Back to the Game's** | Takes the files of Apply out of the project. Your list stays |
| **Apply** | Writes the files for the game into the project |

**The word beside them**

| Word | Means |
|---|---|
| **Not applied yet** | The editor has changes that are not in the project's game files |
| **Writing** | Apply is at work |
| **Game updated** | The game was updated since the last **Apply**. Press it again: the files are made from the new game |
| **In the project** | The project has what you see. Pack and install it |
| **The game's own** | Nothing is changed, so there is nothing to write |

**At the left**

| Button | Does |
|---|---|
| **Plays**, **Skipped** | On a row: play it or leave it out |
| **Add Video...** | [A video](videos.html#add-a-video) |
| **Add Card** | [An empty card](cards.html#add-a-layer) |
| **Add Notice** | [A card with two texts](cards.html#a-notice-in-five-minutes) |
| **Menu Video**, **Menu Panel**, **Menu Logo**, **Menu Music** | The parts of [the main menu](main-menu.html) |

**At the right**

| For | Buttons |
|---|---|
| A video of yours | **Name**, **Up**, **Down**, **Remove**, and **Get RAD Video Tools** when they are missing |
| A card | **Name**, **Length**, **Background**, **Up**, **Down**, **Remove**. Its layers: [Add a layer](cards.html#add-a-layer) |
| Menu Video | **Choose Video...**, **Strength**, **Fill**, **Fit**, **Choose Another...**, **Remove** |
| Menu Panel, Menu Logo | **Game's Own**, **Hide**, **Picture...**, **Across**, **Down**, **Width**, **Fit** |

**Fit** means two things: for the video, all of it with black beside it; for a picture, back to the place of the game's part.

## Keys

**When a name in the list is marked** (click it first):

| Key | Does |
|---|---|
| `Up`, `Down` | The row above or below, also into **Main menu** |
| `Alt+Up`, `Alt+Down` | Moves a row of yours |
| `Space` | Plays or stops the whole start |
| `Delete` | Takes a row of yours out. On a menu row: back to the game's own |
| `Ctrl+Z` | Undo |
| `Ctrl+Y`, `Ctrl+Shift+Z` | Redo |
| `P` | Shows or hides the settings at the right |

**When you work in a card:**

| Key | Does |
|---|---|
| `Space` | Plays or stops the card |
| Arrow keys | Move the picked layer by 1. With `Shift` by 10. On the timeline, left and right move the time |
| `Home`, `End` | To the start or the end of the card |
| `Alt+Up`, `Alt+Down` | Brings the picked layer further to the front or the back |
| `Ctrl+C`, `Ctrl+V`, `Ctrl+D` | Copy, paste and duplicate a layer. A picked clip can be copied and pasted too |
| `Delete` | Deletes the picked clip, or else the picked layer |
| `Esc` | From the clip to its layer, then to the whole card |
| `Ctrl+Z`, `Ctrl+Y` | Undo and redo, in one history with the list |

**With the mouse in a card:** hold `Shift` while you drag a layer to keep it on a straight line, while you drag a picture's corner to stretch it, or while you turn a layer for steps of 15 degrees. Hold `Ctrl` to switch the snapping off. The timeline has more: see [The timeline](../ad-editor/timeline.html).

## Sizes and limits

| What | Number |
|---|---|
| The game's logos, warning and trailer | 12 or 15, 9 and 57 seconds |
| A card's places | 1024 wide, 576 high |
| The menu's places | 3840 wide, 2160 high |
| A card's length | 0.5 to 120 seconds. A new one has 5 |
| A video | At most 10 minutes. Dropped on the page: at most 1 GB |
| A picture | At most 8,192 pixels each way |
| The menu video's strength | 10 to 100%, in steps of 5. 70% at first |
| The width of a panel or logo | 20 to 7680 |
| Names in the list | At most 80 letters |
| Undo | 300 steps, until the tab is closed |
| Video files | `.mp4`, `.m4v`, `.bk2` |
| Picture files | `.png`, `.jpg`, `.jpeg`, `.tga`, `.dds`, `.bmp`, `.tif`, `.tiff` |

## Files in your project

`<mod>` is your project's name in small letters, with `_` for anything that is not a letter or a digit.

**Your own work.** It is not packed into the mod. Keep it, for example in Git.

| Path | What |
|---|---|
| `source/startup.json` | The list, the cards and what you changed of the menu |
| `source/raw/startup` | Copies of your videos and pictures, and the Bink videos made from your MP4s |

Removing a row leaves its file in `source/raw/startup`, so that Undo can bring the row back. Delete files there by hand once you are sure.

**Written by Apply.** Don't edit these: the next Apply writes them again, and asks first if you did.

| Path | Written when |
|---|---|
| `source/archive/base/gameplay/gui/fullscreen/splash_screen_loading/splash_screen_loading_animations.inkanim` | A part of the game is skipped, or something of yours plays |
| `source/archive/base/gameplay/gui/fullscreen/splash_screen_loading/splash_screen_loading.inkwidget` | Something of yours plays |
| `source/archive/<mod>/startup/<video>.bk2` | For each video that plays, and for the menu's |
| `source/archive/<mod>/startup/<card>.inkatlas` and three `.xbm` | For each card with pictures |
| `source/archive/<mod>/startup/menu/pictures.inkatlas` and three `.xbm` | The menu has a picture of yours |
| `source/resources/r6/scripts/<mod>/startup_menu.reds` | The menu's video, panel or logo is changed |

[Menu music](menu-music.html) writes three more: a WAV in `source/customSounds`, its line in `source/resources/info.json`, and `startup_music.reds` beside the other script.

## Files in the game

| In your mod | Where it goes | Needs |
|---|---|---|
| The start, the videos and the pictures | Into one archive, `archive\pc\mod\<your project>.archive` | Nothing |
| The menu's script | `r6\scripts\<mod>` | redscript |

Packed as a REDmod, the archive is in `mods\<your project>\archives` instead. See [Packing as a REDmod](../redcode/pack-install.html#packing-as-a-redmod).

When you share the mod, zip everything that is **inside** the `packed` folder: both `archive` and `r6`. See [Sharing your mod](../redcode/pack-install.html#sharing-your-mod).

## Settings

Open VS Code's settings with `Ctrl+,` and search for the name.

| Setting | For |
|---|---|
| `redcode.radVideoToolsPath` | `radvideo64.exe` of RAD Video Tools, or its folder. REDcode fills it in when it finds them. Empty means it found none |
| `redcode.pack.redmod` | Packs the project as a REDmod. Only menu music needs it |
