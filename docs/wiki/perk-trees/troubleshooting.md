---
title: "Perk Trees: troubleshooting"
nav_title: Troubleshooting
section: REDcode Perk Trees
order: 9
description: "Fix problems with REDcode's Perk Trees for Cyberpunk 2077: the editor does not open, a change does not show in the game, a need has no line, and how to take a perk mod out without losing points."
reviewed: 2027-01-01
---

# Trouble<span class="y">shooting</span>

| On this page | |
|---|---|
| [The editor](#the-editor) | Messages when opening and applying |
| [In the game](#in-the-game) | A change is missing, or not as you meant |
| [Before a player takes your mod out](#before-a-player-takes-your-mod-out) | And text for your mod's page |
| [Take it all out](#take-it-all-out) | Your project as it was |

## The editor

| You see | Why | Do this |
|---|---|---|
| **REDbridge is not running. Run REDcode: Restart REDbridge, then open Perk Trees again.** | The helper that reads the game's files has stopped | Press `Ctrl+Shift+P`, run **REDcode: Restart REDbridge**, close the tab and open Perk Trees again |
| **REDcode has no game folder. Run REDcode: Set Game Folder, then open Perk Trees again.** | REDcode does not know where the game is | Press `Ctrl+Shift+P` and run **REDcode: Set Game Folder** |
| **Open a project to change the perks.** | You can look without a project, and change nothing | Open your project's folder, or press **New Project...** |
| Dragging a perk moves the whole picture | The same: no project is open | The same |
| **New Perk** is grey | Every place of this tree has a perk | Take one out first, or make [a screen of your own](screens.html) |
| **Put Back** is grey | Every place that perk could go to has one | Take one of those out |
| **...needs ... itself, so neither could be bought.** | The two would wait for each other | Take away the need the other way round first |
| **The project already has its own version of a file of the game's perks. Replace it?** | A file with the name **Apply** uses is there, and REDcode did not write it, or somebody changed it since | Look at it. **Replace** writes over it. To keep it, cancel, and give your own file another name |
| **...is from another version of REDcode. Update REDcode to open it.** | The project was worked on with a newer REDcode | Update REDcode |

## In the game

| You see | Why | Do this |
|---|---|---|
| Nothing has changed | The mod was installed while the game ran, or **Apply** was not pressed after the last change | Look at the editor's top right: it must say **In the project**. Close the game, **Pack and Install**, start it |
| Still nothing | TweakXL is missing, or too old for the game | See [Frameworks](../edgedeck/frameworks.html). TweakXL's log, `red4ext\plugins\TweakXL\TweakXL.log` in the game folder, names a file it could not read |
| The perks are changed, but an old save has a perk you took out | redscript is missing | Install redscript. Its logs are in `r6\logs` in the game folder |
| A perk looks locked, though V has the attribute | It needs another perk in full, all levels. The line may be missing | Look at **Needs** in the panel. See [A need with no line](changing.html#a-need-with-no-line) |
| The perks behind a changed perk are locked | You gave that perk another level, and it is no longer bought in full | Buy the new level, or take it away in the editor |
| The number beside the row does not match what the perk asks for | The number belongs to the row | Use the row's tier, or say it in the text |
| A perk still does part of what it did | The game's scripts know that perk | See [A perk the game's scripts know](changing.html#a-perk-the-games-scripts-know) |
| The name or text is not translated | A text you typed is the same in every language | Empty the box to have the game's own, translated text |
| Another mod's perk changes are gone | Both mods change the same perk, and one of them wins | Use one of the two, or change different perks |

## Before a player takes your mod out

Without your mod, nothing of yours runs, and the game goes on with what it knows. A perk you moved or took out is back in its place. But when your mod gave a perk **more levels**, the points for those extra levels are gone: the game knows nothing of them, and nothing gives them back.

A player avoids it by giving those levels back in the perk screen first. Put this on your mod's page:

> **Before you uninstall:** open your perks and refund every perk this mod gave extra levels. Save, then remove the mod. Otherwise the points you spent on those levels are lost.

Name the perks there. With a screen of your own that spends the game's points:

> **Before you uninstall:** open the mod's perk screen and press **RESET** twice. Save, then remove the mod. This gives your perk points back.

## Take it all out

To have the game as it was, and keep your work:

1. Press **Back to the Game's** in the editor and answer **Take Out**.
2. Close the game and press **Pack and Install** in the **Project** view. With nothing else in the project, press **Uninstall** in the **`...`** menu instead.

Your changes stay in the editor, and **Apply** puts them back.

To throw the changes away too, press **Reset Tree** in the panel of each changed tree, and **Delete Screen...** on each screen, then **Apply**. A tab at the top is marked when its tree is changed.
