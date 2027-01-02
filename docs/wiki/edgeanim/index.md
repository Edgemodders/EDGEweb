---
title: EDGEanim
nav_title: Overview
section: EDGEanim
order: 0
description: "EDGEanim, the EDGE platform's animation tools for Cyberpunk 2077: an icon of its own in VS Code, REDcode's animation editor with its timeline and two people in one move, and an app in the game. What it is, what it's for, how it fits EDGE, and where to start."
reviewed: 2027-01-02
---

# EDGE<span class="y">anim</span>

EDGEanim is the EDGE platform's animation work for Cyberpunk 2077. You make a new animation, or change a copy of one of the game's, by clicking a part of the body and dragging it, on a timeline like a video editor's. You can put a second person beside the first, and write the move for the game so a mod plays it. You don't need to code.

{% include shot.html caption="EDGEanim's views" src="/assets/shots/redcode/edgeanim-views.webp" alt="EDGEanim's sidebar: Create with the body, length, name and New, and Describe it under it; the Desk with new_animation, not applied; Project with two animations that go together; and Animations filtered to guitar." shows="EDGEanim's sidebar with Create, Desk, Project, Library and Animations." %}

**New here?** Read this page, then [Install and set up](install.html), then [raise a hand](try-it.html#try-it-raise-a-hand) on a figure standing still, which takes about five minutes.

## Three parts

EDGEanim has three parts that work on the same animations:

| Part | What it is | Where it runs |
|---|---|---|
| [EDGEanim in VS Code](in-vscode.html) | A small extension, **EDGEanim for Cyberpunk 2077**, with an icon of its own, a small figure waving. Its views, **Create**, **Desk**, **Project**, **Library** and **Animations**, are where you start, keep and find animations | VS Code, or the [EDGEkit](../edgekit/) app, which has it built in |
| The animation editor | [REDcode](../redcode/)'s animation view, which every EDGEanim view opens: a body in 3D, the [Animation Timeline](timeline.html), [steps](editing.html), [V's camera](vs-eyes.html) and [two people](pairs.html). It comes with REDcode, and works without the extension too | VS Code, inside REDcode |
| [EDGEanim in the game](game.html) | A small app for [REDnode](../rednode/): pick a character or V, say what they should do, and watch them do it a minute later | The running game |

An animation made in any of them shows in the others: they all keep animations in the project open in REDcode.

Three words mean the same thing on every page here:

| Word | Means |
|---|---|
| **Animation** | The whole thing you open, play and save, such as a wave |
| **Clip** | One piece on the timeline, such as a hand going up or a second of walking |
| **Track** | A row of clips on the timeline |

## What it's for

Every move a person makes in Cyberpunk 2077 is an animation: bones turning over time, played on the game's skeleton. A mod that wants someone to do something new needs a new animation, and making one used to mean a 3D program, the game's rigs and a converter.

EDGEanim does it in the editor you mod in:

- **start an animation** from a figure standing still, a GLB from Blender, a copy of one from the game's 14,016 animation files, or a sentence;
- **pose it** by clicking any part of the body and dragging, or by typing a position, on a timeline with clips, blends, the game's own hand poses and its animations found by words;
- **fix it** in steps that are never lost: pin a sliding foot, turn the head, loop, freeze, or put things away at the end;
- **make it V's**: see it through V's eyes, say where V looks, put a phone in V's hand, and film a move from outside with the Action Camera;
- **put two people together**, a hand held on the other's body while both move, and write it for the game with a script your mod calls in one line;
- **keep it** in your mod's project, or in the [EDGE Library](../library.html) for any mod.

## Why you might want it

| If you... | EDGEanim gives you |
|---|---|
| Have never animated | A figure to start from, and posing by clicking the body. No 3D program needed |
| Want V to do something in your mod | Animations on V's own skeleton, with V's camera and items in V's hand, played on V in the game |
| Make a fight, a handshake or a hug | Two people in one move, held together, written as files and a script your mod plays, with nothing of the game's replaced |
| Want to change one of the game's moves | **Edit a Copy**: your own copy to change, while the game's stays as it was |
| Need a hand in the same place in several animations | A bone's [position in numbers](timeline.html#a-bones-position-in-numbers), to copy and paste |
| Use Blender | GLB files in, and **Edit in Blender** both ways |
| Would rather describe it | **Make** turns a sentence into motion with Uthana, on your own key. Everything else costs nothing |
| Want an AI assistant to help | REDcode's MCP server lets Claude Code make animations and edit their steps. See [REDcode's Assistants and MCP](../redcode/assistants.html) |

## How it fits into EDGE

| Tool | What it does for EDGEanim |
|---|---|
| [REDcode](../redcode/) | Needed. Its animation view is EDGEanim's editor, and its project is where your animations go into a mod. EDGEanim for VS Code installs it |
| [REDbridge](../redbridge/) | Needed. It reads and writes the game's animation files. REDcode fetches it |
| [REDnode](../rednode/) | Runs EDGEanim's app in the game, and **Pack and Play** swaps your mod into the running game |
| The [EDGE Library](../library.html) | **Add to Library** keeps an animation for any mod, and EDGEanim's Library view brings it back |
| [EDGEdirector](../edgedirector/) | Uses your animations for an actor in a scene, from your project or the Library |
| [EDGEfab](../edgefab/) | Reads the record kept beside each animation you make, and REDcode says so before it makes again an animation EDGEfab changed. See [EDGEdirector and EDGEfab](../redcode/other-tools.html#edgedirector-and-edgefab) |
| [EDGEkit](../edgekit/) | Has EDGEanim for VS Code built in, and its extension pack installs it |
| [Blender](../redcode/other-tools.html#blender) | **Edit in Blender** opens an animation there; each save comes back as the animation's new start |

## Status

| Part | Latest | Where |
|---|---|---|
| EDGEanim for VS Code | **0.1.1** (2026-12-21), a preview. 0.1.0 came out on 2026-12-20. Needs REDcode 0.10.20 or later | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgeanim), [Open VSX](https://open-vsx.org/extension/edgemodders/edgeanim), [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41800), [GitHub](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-vscode-v0.1.1), and built into [EDGEkit](../edgekit/) from 1.143.4, which comes with 0.1.0: newer versions come from Open VSX |
| The animation editor | In **REDcode 0.10.21** (2027-01-02), a preview. Needs REDbridge 0.26.0 or later | With [REDcode](../redcode/#status) |
| EDGEanim in the game | **0.2.0** (2026-12-17), for game 2.5. Needs REDnode 0.98.1 or later, Codeware and REDbridge | [GitHub](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-v0.2.0) only |

All run on Windows. "Tested" below means tested by hand by REDcode's developer, on game 2.5.

| State | What |
|---|---|
| **New in the editor** (REDcode 0.10.21) | [Two or four views at once](watching.html#two-or-four-views-at-once) |
| | [A bone's position in numbers](timeline.html#a-bones-position-in-numbers), to copy, paste and type, and [Hold Here](timeline.html#hold-here), which keeps a hand or a foot on its spot |
| | [Auto Key](vs-eyes.html#where-v-looks) for V's eyes, and new clips on the Camera track that ease in and out by themselves |
| | The side panel folds away ([a drawer](watching.html#the-animation-view)), **H** hides the tracks, and **Ctrl+S** applies |
| | Pack and Play and Pack and Install ask when an animation has changes you haven't applied |
| | One word for each thing: **animation**, **clip** and **track**. The **Clip** tab is now **Make**, and **Exit Clip** is **Exit Animation** |
| **New in the extension** (0.1.1) | [Filter](in-vscode.html#the-five-views) on the Desk, Project and Library views, as Animations has, also from the Command Palette. Folders you opened are open again after you clear a filter. An animation or pair from someone else's Library item can no longer place or remove files outside the Desk or your project (reported by a modder) |
| **Works, tested** | EDGEanim in VS Code: its five views, New, Import a GLB, a copy of a game animation on the Desk, and Add to Project, Add to Library and Remove from the Desk. Make, from a description, was not tried, as it spends credit |
| | The animation view: an `.anims` file plays on its rig, on the game's base body or a character's meshes, with root motion, and a synced set plays together; the tabs, the media buttons, and two and four views |
| | Making animations: the Make panel and its commands, from words with Uthana or from a GLB, as a new animation or in place of a game animation. A replaced animation played in the game, and an In place one kept its feet still there |
| | Editing them: pins, keys, layers, trim and loop, with Undo and Redo, and Edit in Blender. An assistant's edits played in the game |
| | The Animation Timeline: moves posed by grabbing a joint, blends, game animations found by words, Use, Apply, and the result played in the game. Hand poses from the game, chosen bones, and copy and paste across animations. Positions in numbers, Hold Here and Auto Key |
| | Workspots opened and played through, Make for V, Eyes, the Camera track, an item in V's hand, Loop, Freeze and Exit Animation, and a phone animation with all of them played on V in the game |
| | Two people in one animation: placing them, Hold Together and Make for Game, played in the game from a mod's script; heads, marks, the big man and the Action Camera, in the view and in the game |
| | Animations for V: made on V's skeleton, shown with V's arms, and played on V in the game through EDGEanim's game app. The app itself: spawn, Generate, Custom animations and Play |
| **Works, not yet tested in a real game** | An animation that travels across the floor (**In place** off) |
| | `StopCamera()`, which ends a pair's Action Camera early |
| **Planned** | Joining animations |
| | A third-person view of V in the game app, which waits on REDnode, and animations that walk somewhere |
| | Importing an FBX, a plan still in draft |

## In this section

Start here:

| Page | |
|---|---|
| [Install and set up](install.html) | What you need, installing the extension and the app in the game, updating and uninstalling |
| [Try it: walkthroughs](try-it.html) | Short ones, from raising a hand to a fist and two people |

Everyday use:

| Page | |
|---|---|
| [EDGEanim in VS Code](in-vscode.html) | The five views, their buttons and Filter |
| [The animation view](watching.html) | Playing an animation on a body, two or four views at once, synced sets, Edit a Copy and the game's workspots |
| [Making and keeping animations](making.html) | From words, a GLB or a game animation, for an NPC, a big man or V; the Library, packing, the game |
| [Editing an animation](editing.html) | Steps in the Edit tab, how an animation ends, Edit in Blender |
| [The Animation Timeline](timeline.html) | Tracks and clips, posing by clicking the body, positions in numbers, hand poses, game animations by words, copying between animations |
| [V's eyes and V's hands](vs-eyes.html) | Eyes, the Action Camera, where V looks, a phone in V's hand |
| [Two people](pairs.html) | The Pair tab: placing, Hold Together, a punch that lands, marks, other builds, Make for Game |
| [EDGEanim in the game](game.html) | The REDnode app: make an animation from words in the game and watch a character or V play it |

Reference:

| Page | |
|---|---|
| [Settings and commands](settings.html) | Every command of EDGEanim, and REDcode's animation commands |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Reference

- [Changelog of EDGEanim for VS Code](https://github.com/Edgemodders/REDcode/blob/main/extensions/edgeanim/CHANGELOG.md), [of EDGEanim in the game](https://github.com/Edgemodders/REDcode/blob/main/packs/edgeanim/changelog.md) and [of REDcode](https://github.com/Edgemodders/REDcode/blob/main/extensions/redcode/CHANGELOG.md), which has the editor's changes
- [REDcode docs](https://edgemodders.github.io/REDcode/), the developer reference, with the [record of tests](https://edgemodders.github.io/REDcode/testing.html)
- [Source and issues](https://github.com/Edgemodders/REDcode): EDGEanim lives in REDcode's repository
