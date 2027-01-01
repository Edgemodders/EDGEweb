---
title: Settings, commands and keys
nav_title: Settings, commands and keys
section: EDGEdirector
order: 14
description: "Every setting, view, command and key of EDGEdirector in VS Code, the buttons of the game app's window, and where EDGEdirector keeps its files on your PC."
reviewed: 2026-12-20
---

# Settings, commands and <span class="y">keys</span>

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](./) for what has been tested.

A reference for EDGEdirector 0.0.51 and the game app 0.9.0.

| On this page | |
|---|---|
| [Settings](#settings) | Three, all optional |
| [Views](#views) | |
| [Commands](#commands) | |
| [Keys in the scene editor](#keys-in-the-scene-editor) | |
| [The game app's window](#the-game-apps-window) | |
| [Where things are kept](#where-things-are-kept) | |

## Settings

In VS Code's settings, search for `edgedir`. All three can stay empty when REDcode is installed.

| Setting | Means |
|---|---|
| `edgedirector.gamePath` | The Cyberpunk 2077 folder. Empty: EDGEdirector uses REDcode's or EDGEdeck's, or looks for the game itself. A folder that is not the game's (no `bin\x64\Cyberpunk2077.exe` in it) is not used, and a warning says so |
| `edgedirector.bridgePath` | `REDbridge.exe`, or its folder. Empty: REDcode's copy |
| `edgedirector.dotnetRoot` | The folder of a .NET runtime installed for one user, for REDbridge. Empty: REDcode's setting, or the system's .NET |

## Views

| View | Shows |
|---|---|
| **Desk** | Your scenes and sequences; scenes opened from elsewhere under Recent |
| **Project** | The open REDcode project's made animations and EDGEbuilder scenes |
| **Library** | The EDGE Library's made animations and EDGEbuilder scenes; with its eye button, everything else in the Library too |
| **Sets** | The sets in use: each EDGEbuilder scene a scene plays on, with those scenes |
| **Animations** | The game's animations; a search also finds ones made in REDcode |

## Commands

From the command palette (`Ctrl+Shift+P`, type `EDGEdirector`), or from the views' buttons and right-click menus.

| Command | Does |
|---|---|
| **New Scene** | A new scene on the Desk |
| **New Sequence** | A new, empty sequence on the Desk, for one rig |
| **Open Scene**, **Rename...**, **Delete**, **Reveal in File Explorer** | On a scene or sequence of the Desk. Delete goes to the Recycle Bin |
| **Remove from Recent** | Forgets a scene opened from elsewhere; the file stays |
| **Refresh the Desk** | Looks at the Desk again |
| **Add to Track** | On an animation or a sequence: puts it on the selected actor track at the playhead |
| **Read the Game**, **Read the Game Again** | Reads characters and animations from your game; again after a game update |
| **Search...**, **Clear the Search** | In the Animations view (the magnifier): keywords; the hits are listed in the view until cleared. In the command palette: **EDGEdirector Animations: Search...** |
| **Filter...**, **Clear the Filter** | In every view (the funnel): part of a name or a path, every word required, with `*` and `?`; it narrows whatever the view is showing and stays on until cleared. In the command palette each is named for its view, such as **EDGEdirector Desk: Filter...**. New in the Desk, Project, Library and Sets views in 0.0.63; passed a test by script on 2026-12-21 |
| **Only What Fits the Selected Actor** | Hides animations for other rigs |
| **Only the Selected Actor's Own Files** | Shows only the animation files that character carries |
| **Copy Animation Name**, **Copy Path** | On an animation or a file |
| **Refresh** | Looks again for made animations |
| **New Scene on This Set**, **Reveal in File Explorer** | On an EDGEbuilder scene in the Library, Project and Sets views. **Refresh Sets** is in the Sets view |
| **Refresh the Library View**, **Refresh the Project View** | Looks again |
| **Show Everything in the Library**, **Show Only What EDGEdirector Uses** | The Library view's filter button |
| **Show Log** | EDGEdirector's log, for when something fails |
| **Copy the Development Game App into the Game** | For people working on EDGEdirector itself: copies a built game app into the game folder. Players install its zip instead |

In the scene editor's toolbar: the transport, **Play in Game**, **Add Track**, **Add Clip** (on an audio track **Add Sound File** and **Add Game Sound** instead), **Add Transition**, **Split**, **Save as Sequence**, **Delete**, zoom out and in, **Fit**, **Snap**.

## Keys in the scene editor

They work while the timeline has the focus, not while you type in a field.

| Key | Does |
|---|---|
| **Space** | Play, stop |
| **←**, **→** | One frame; with **Shift**, ten |
| **Ctrl+←**, **Ctrl+→** | To the previous or next clip edge |
| **Home**, **End** | The scene's start and end |
| **S** | Split the clip under the playhead |
| **Delete**, **Backspace** | Delete the selection |
| **Ctrl+A** | Select every clip |
| **Esc** | Clear the selection |
| **Ctrl+C**, **Ctrl+X**, **Ctrl+V**, **Ctrl+D** | Copy, cut, paste, duplicate |
| **Ctrl+Z**, **Ctrl+Y** | Undo, redo |
| **Ctrl+S** | Save |
| **+**, **-** | Zoom the timeline in and out |
| **Alt**, while dragging | No snapping for that drag |
| **Ctrl** + scroll | Zoom the timeline. **Shift** + scroll moves along it |

## The game app's window

| Where | Buttons |
|---|---|
| Scenes | A scene's row opens it; **Refresh** |
| The header | **Scenes** (back to the list), **The Scene Is Here**, **In Front of V** |
| The transport | **Play**, **Stop**, **Start Again**, **Loop** (**Pause** is not shown from the game app 0.14.4, until the game can hold an actor mid-clip); drag the playhead on the strip's ruler; drag the bar under the strip to size it |
| The strip | An actor's name chooses them |
| Adjust | **Move to V**, **Left**, **Right**, **Forward**, **Back**, **Turn -15**, **Turn +15** |
| Pins | The name box and **Drop a Pin Here** (or Enter); for each pin **Go There**, the actor **Here**, **Scene Here**, **Drop Again**, **Remove** |
| Cast | An actor's row chooses them; **Go There** |

It asks for two of REDnode's permissions, **bridge** and **archives**, to write each actor's animations into a form the game plays.

## Where things are kept

| What | Where |
|---|---|
| Your scenes and sequences (the Desk) | `%LOCALAPPDATA%\EDGEdirector\desk` |
| A scene's own pins | `<scene>.pins.json`, beside the scene's file on the Desk |
| A scene's sound files | A folder named `audio`, beside the scene's file. On the Desk it is inside the scene's own folder |
| What was read from the game, and bodies and animations for the preview | `%LOCALAPPDATA%\EDGEdirector\cache`. Safe to delete: EDGEdirector reads it again |
| The folder EDGEdirector and the game app share (where sets are, unsaved scenes, the last play's record; Play in Game itself goes through REDnode) | `%LOCALAPPDATA%\EDGEdirector\play` |
| The game app, in the game | `red4ext\plugins\REDnode\apps\edgedirector` |
| Your own pin sets from REDnode's Pins window | `%APPDATA%\@rednode\overlay\pins`. EDGEdirector reads them and never changes them |

EDGEdirector changes nothing in the game's own files, and keeps no game data in a scene: a scene names animations by where they are in your game.
