---
title: Theme Editor troubleshooting
nav_title: Troubleshooting
section: REDcode Theme Editor
order: 9
description: "What you see in the Theme Editor or in the game, why, and what to do: an empty preview, a grey Apply, colors that do not change in the game, two theme mods together, a game update, and how to take a theme out again."
reviewed: 2027-01-01
---

# Theme Editor <span class="y">troubleshooting</span>

Find what you see, and do what the row says.

| On this page | |
|---|---|
| [In the editor](#in-the-editor) | It does not open, the preview is empty, Undo |
| [Fonts and pictures](#fonts-and-pictures) | A file is not taken, or missing |
| [Apply](#apply) | It is grey, it asks, it takes long |
| [In the game](#in-the-game) | No change, red places, gaps in the text |
| [Two theme mods together](#two-theme-mods-together) | |
| [After a game update](#after-a-game-update) | |
| [Take a theme out](#take-a-theme-out) | Of the game, of the project, for good |
| [Ask for help](#ask-for-help) | What to send |

## In the editor

| You see | Why | Do this |
|---|---|---|
| "The Theme Editor keeps its theme in a project. Open the folder of one, or make a new one." | No project is open | Click **New Project...**, or open your project's folder with **File**, **Open Folder...** |
| "Reading the game's colors and screens. The first time takes a moment." | The editor reads the game, once for each version of the game | Wait up to half a minute. If nothing comes, look at REDcode's item in the status bar: REDbridge must be running |
| "The game's colors could not be read. REDcode's output says why." | REDbridge was not running, or does not know the game | Run **REDcode: Set Game Folder** and **REDcode: Restart REDbridge**. Then close the Theme Editor's tab and open it again |
| "REDbridge is not running. Run REDcode: Restart REDbridge, then press Apply again." | As it says | Press `Ctrl+Shift+P`, type `Restart REDbridge`, Enter |
| "REDcode does not know the game's folder." | It is not set | Run **REDcode: Set Game Folder** and choose the folder with `bin`, `archive` and `r6` |
| "source/theme.json is from another version of REDcode." | A newer REDcode made the theme | Update REDcode |
| The right side is gone | It was folded away | Press `P`, or click the arrow at the right edge |
| `Ctrl+Z` does not undo the last color | The cursor is in a text field, where `Ctrl+Z` undoes your typing | Press Enter or click the preview, then press `Ctrl+Z` |
| All the colors I set by myself are gone | A set under **Start from** replaces all colors | Press `Ctrl+Z` |
| A color does not follow its main color | It was set by itself, and has a dot in the list | Click it, then **Reset** in the upper block |
| A click on a piece of the preview does nothing | The piece has a fixed color, or is a picture | Nothing to do: the editor cannot change it |
| **Size** jumped back after a drag | Seen once in a test, the reason is not known | Drag it again |

## Fonts and pictures

| You see | Why | Do this |
|---|---|---|
| "... is not a font the game takes. Choose a .ttf or an .otf." | Another kind of file, such as `.ttc` or `.woff` | See [Fonts the game does not take](fonts.html#fonts-the-game-does-not-take) |
| "REDcode found no .ttf or .otf font on this PC. Choose a font from a file." | Windows' list of fonts is empty or cannot be read | Use **Choose Font...** |
| My font is not in the list of **From This PC...** | It is a collection (`.ttc`), or not installed | Use **Choose Font...** with its `.ttf` file |
| "The font ... is not in the project's source/raw/theme any more. Choose it again." | The file was deleted or renamed in the project | Choose the font again |
| "The picture ... is not in the project's source/raw/theme any more. Choose it again." | The same, for the picture | Choose the picture again |
| "... is not a picture the editor can read" | Another kind of file, such as `.webp` | Save it as `.png` or `.jpg` |
| "Make it 8192 pixels or smaller each way; the game's own is 3840 by 2160." | The picture is very large | Make it smaller in a picture program |
| "The picture is being read. If it stays away, choose it again." | It takes a moment | Wait, or click **Choose...** |
| "From a Picture..." gives greys | The picture has hardly any color | Use another picture, or set the colors by hand |

## Apply

| You see | Why | Do this |
|---|---|---|
| **Apply** is grey, and it says "In the project" | The project holds this theme already | Nothing. If you delete one of its files, **Apply** can be clicked again when the editor is opened anew |
| **Apply** is grey, and it says "The game's own" | Nothing is changed yet | Change something |
| "The project already has its own version of a file of the game's colors, fonts and menu background. Replace it?" | You, or another tool, put such a file into the project | Read the names in the question. **Replace** writes over them. Choose **Cancel** if the file is work you want to keep, and copy it somewhere first |
| It takes more than a minute | The first time the editor reads and repaints some of the game's pictures. Later it writes only what changed | Wait. You can go on working in the editor |
| "WolvenKit's import wrote no texture at ..." | The picture could not be made into a game file | Read REDcode's log: run **REDcode: Show REDbridge log** |

## In the game

| You see | Why | Do this |
|---|---|---|
| Nothing changed at all | The mod is not in the game, or another mod wins | Go through [My mod doesn't show in the game](../redcode/troubleshooting.html#my-mod-doesnt-show-in-the-game). Was **Apply** pressed before you packed? |
| I changed a color while the game ran, and it does not show | The game reads its colors once, when it starts. To compare sets without a new start for each, use [Try in Game](colors.html#versions-and-try-in-game) | Close the game, **Pack and Install**, start it again. **Pack and Play** does not help with colors |
| Everything changed but one scene | In Johnny's scenes and a few story scenes the game uses other colors | Nothing. They are the game's |
| No colors of mine at all, but the font is there | A color-blind setting is on in the game | Turn it off in the game's settings, if you do not need it |
| Some places are still red | A few things keep their color | See [What keeps the game's colors](colors.html#what-keeps-the-games-colors) |
| With **Violet**, quests and money are pink | That is right: they take **Highlight**, and Violet's is pink | Set another **Highlight**, such as `#ffd27a` |
| Gaps or odd signs in the text | Your font has no letters for the game's language | See [Languages](fonts.html#languages) |
| A heading runs onto its icon | The font is too wide at this size | Make **Size** smaller, until the line says "as wide as the game's" |
| Text in Japanese, Chinese or Korean is unchanged | Those languages have fonts of their own | Nothing. They always keep them |
| Signs and ads in the city have another font | **Orbitron** is used by many ads too | Click **Orbitron** under **Fonts**, then **Reset** |

## Two theme mods together

A theme replaces files of the game. When two mods replace the same file, the game takes one of them, whole. They do not mix.

| Your theme changes | It clashes with mods that change |
|---|---|
| Colors | The list of interface colors. Most recolors of the HUD or the menus do |
| Fonts | The same font files |
| Background | The menu background, or the perk screen's pictures |

With [EDGEdeck](../edgedeck/) the [Conflicts page](../edgedeck/conflicts.html#the-conflicts-page) names both mods and the winner. There you choose who wins, or turn one off.

Two themes that touch different parts, one with only a font and one with only colors, do not replace the same files. How your theme gets on with a certain mod from Nexus was not tested: look at the conflicts, then try it.

Do you want the colors of one and the background of another? If you made both, set them together in one project.

## After a game update

Your theme holds copies of the game's files with your colors in them. When an update changes those files, your copies are the old ones.

1. Close the Theme Editor's tab, open it again and wait until the preview shows. It reads the new game.

   **You should see** "Game updated" in the top bar.

2. Click **Apply**. It makes all the files again, so it takes as long as the first time.
3. **Pack and Install**, and look at the game.

Your settings stay all the while. If you share the mod, upload the new file.

## Take a theme out

| You want to | Do this |
|---|---|
| Play without it for a while | With EDGEdeck: turn the mod off and deploy. Without: **Uninstall** in the Project view's **`...`** menu. Start the game again |
| Take its files out of the project, and keep the theme | Click **Back to the Game's** and **Take Out**. **Apply** puts them back |
| Give up one part only | Background: click **Game's Own**. Colors: click **Game's Own** under **Start from**. Fonts: **Reset** for each font with a dot. Then **Apply**, which takes the files of that part out |
| Delete the theme for good | First **Back to the Game's** and **Take Out**. Close the editor's tab. Then delete `source/theme.json` and the folder `source/raw/theme` in the project |

A file that somebody changed after **Apply** is not deleted. The question names it, and a message says that it stays.

A theme puts nothing into your save, and a save made with it loads without it.

## Ask for help

Ask on [Discord]({{ site.discord }}), and send:

- what you did and what you saw, with a picture;
- your `source/theme.json`. It holds the theme's settings and the names of its files, and nothing else about your PC;
- the last lines of REDcode's log, from **REDcode: Show REDbridge log**;
- your other mods that change menus, HUD or fonts.
