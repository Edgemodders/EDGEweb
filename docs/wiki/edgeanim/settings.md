---
title: EDGEanim settings and commands
nav_title: Settings and commands
section: EDGEanim
order: 11
description: "Every command of EDGEanim for VS Code (version 0.1.1): in the Command Palette, on its views' title bars and on their rows; where its settings and keys live; and the animation commands REDcode adds."
reviewed: 2027-01-02
---

# Settings and <span class="y">commands</span>

This page lists every command of EDGEanim for VS Code 0.1.1. Every one is in the **EDGEanim** category, so in the Command Palette (`Ctrl+Shift+P`) they read `EDGEanim: ...`.

| On this page | |
|---|---|
| [Settings](#settings) | None of its own: REDcode's |
| [In the Command Palette](#in-the-command-palette) | The commands you can run from anywhere |
| [On the views](#on-the-views) | Title-bar buttons and row buttons, which act on what they're on |
| [REDcode's animation commands](#redcodes-animation-commands) | What REDcode adds for animations |
| [Keyboard shortcuts](#keyboard-shortcuts) | |

## Settings

EDGEanim has no settings of its own. It works through REDcode and uses REDcode's: the game folder (`redcode.gamePath`), REDbridge (`redcode.bridgePath`), Blender for **Edit in Blender** (`redcode.blenderPath`) and the rest. See [REDcode's settings](../redcode/settings.html#settings).

Your Uthana key, for **Make** and **Generate**, is kept in REDcode's [Keys view](../redcode/settings.html#the-keys-view), which every EDGE tool shares.

| Kept where | What |
|---|---|
| `%LOCALAPPDATA%\EDGEanim\desk` | The Desk: what you're working on, outside any mod |
| Your project, `source\archive\<mod>\anims\<name>\` | The animations you add to your project, each in a set of its own, with its record under `source\raw` |
| Your project, `source\raw\<mod>\pairs\` | [Pairs](pairs.html): two people in one animation |
| The [EDGE Library](../library.html) | Animations you add to the Library |

## In the Command Palette

| Command | Does |
|---|---|
| New Animation | Shows the **Create** view |
| New Animation from Scratch... | Asks who it's for, then puts a figure standing still, 5 seconds long, on the Desk and opens it |
| Import a GLB... | Asks for a `.glb` with an animation on the game's skeleton and who it's for, then puts it on the Desk. Also in the Desk's title bar |
| Open an Animation... | A list of the animations on the Desk and in your project, by name, who they're for, length and words. Pick one to open it |
| Set Up the Library... | Makes an [EDGE Library](../library.html), or picks one you have, through REDcode's command of the same name. Also in the Library view when there is none |
| Filter the Desk... | Shows the Desk and asks for words to filter it by |
| Filter the Project... | The same for the Project view |
| Filter the Library... | The same for the Library view |
| Filter Animations... | The same for the game's Animations view |
| Open Animations in the Wiki | Opens EDGEanim's part of this wiki in your browser. Also a book in the Create and Desk views' title bars |

## On the views

These act on the view or row they're on, so they aren't in the Command Palette. See [The five views](in-vscode.html#the-five-views) for where each one shows.

| Command | Icon | Where | Does |
|---|---|---|---|
| Refresh | A circling arrow | Desk, Project and Library title bars | Reads the Desk, the project and the Library again |
| Filter... | A funnel | Each view's title bar but Create's; the Library's once it has animations in it | Narrows the list to the animations with every word you type, in their name, folder or who they're for |
| Clear the Filter | Lines with a small cross | The same, while a filter is on | Shows the whole list again |
| Refresh Project from Library | Two circling arrows | Library title bar, with a project open and animations in the Library | Brings in the project's Library items that have a newer version, through REDcode's command of the same name |
| Open the Library in the Wiki | A book | Library title bar | Opens [The EDGE Library](../library.html) page in your browser |
| Edit | A pencil | Desk and Project rows, right-click | Opens the animation in the animation editor |
| Add to Project | A new file | Desk rows; Library rows | Copies the animation into your open project. The Desk keeps its copy |
| Add to Library... | Books | Desk and Project rows | Makes the animation an item in the EDGE Library |
| Remove from the Desk | A bin | Desk rows | Moves the animation to the Recycle Bin |
| Show in REDcode's Project View | | Project rows, right-click | Shows the animation's files in REDcode's Project view |
| Reveal in File Explorer | | Desk, Project and Library rows, right-click | Opens the folder that holds it in File Explorer |
| Watch | | Library rows, right-click | Opens a Library animation to play it |
| Edit on the Desk | A pencil | Library rows | Puts a copy of a Library animation on the Desk to change |
| Open | | Animations rows, right-click; a click | Opens one of the game's animation files to watch |
| Edit a Copy on the Desk... | A pencil | Animations rows | Puts a copy of one of the game's animations on the Desk, with a timeline, and opens it. The game's file stays as it was |
| Copy Path | | Animations rows, right-click | Copies the game file's path |

REDcode's animation view also uses one of EDGEanim's commands, **Copy a Game Animation to the Desk**: its **Edit a Copy** button runs it when EDGEanim is installed. It isn't in the Command Palette.

## REDcode's animation commands

The editor EDGEanim opens is REDcode's, and so are its commands: **Generate an Animation from Words**, **Add an Animation from GLB**, **Replace a Game Animation** and **Find Workspots...**, in the REDcode category. Before REDcode 0.10.21 the second and third were called Add a Clip from GLB and Replace a Game Clip. They're listed with REDcode's commands, in [Animations](../redcode/settings.html#animations).

## Keyboard shortcuts

EDGEanim adds no shortcuts of its own. These are the animation editor's. `Ctrl+Z`, `Ctrl+Y`, `H` and `Esc` also work right after you press a button, tick a box or drag a slider. While you type in a box, the letter keys type:

| Key | Where | Does |
|---|---|---|
| `Ctrl+S` | The animation's tab | Applies the changes waiting on the timeline and in the Edit tab, as **Apply** does |
| `Ctrl+Z`, `Ctrl+Y` | The timeline, or the Pair tab after a click in it | Undo and redo |
| `Space`, arrow keys, `Home`, `End` | The 3D view | Play or stop; step a frame; jump to the beginning or the end |
| `P` | The 3D view or its panel | Hides or shows [the panel beside it](watching.html#the-animation-view) |
| `H` | The timeline | Hides or shows its tracks, for more room. While they're hidden, the keys that change clips do nothing |
| `W`, `E`, `Esc` | A grabbed bone | **Move**, **Turn**, **Let Go**. See [Grabbing a joint](timeline.html#grabbing-a-joint) |
| `S`, `Delete` | The timeline | Split the clip at the time marker; delete the selected clip |
| `Ctrl+C`, `Ctrl+V` | The timeline | Copy and paste, across animations too. See [Copying from one animation to another](timeline.html#copying-from-one-clip-to-another) |
| `[`, `]` | The timeline | Go from clip to clip |
| `B` | The timeline | Play one clip round and round |
| `I`, `O` | The timeline | Mark the start and the end of a range to copy |
| `Alt` while dragging | The timeline | Drag without snapping |
| `Ctrl`+wheel, `Shift`+wheel | The timeline | Zoom; scroll time |
| `Ctrl+S` | Blender, with **Edit in Blender** | Each save comes back to REDcode as the animation's new start. See [Edit in Blender](editing.html#edit-in-blender) |

To give a command your own shortcut, open VS Code's **Keyboard Shortcuts** (`Ctrl+K` then `Ctrl+S`) and search for `EDGEanim`.
