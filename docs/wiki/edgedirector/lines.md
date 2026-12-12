---
title: Spoken lines
nav_title: Spoken lines
section: EDGEdirector
order: 12
description: "EDGEdirector's line lane: an actor's spoken lines on a lane under their track, picked from the game's own lines by a voice. Adding the lane, choosing a voice and a line, the rules of a line clip, and what is not built yet."
reviewed: 2026-12-12
---

# <span class="y">Spoken</span> lines

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](./) for what has been tested.

An actor can have spoken lines beside the body's clips. They go on a **line lane**, a lane of its own under the actor's track, so a line starts and ends at its own times while the body goes on with its clips.

**Only the editor's half is built (0.0.56).** Lines do not play in the game yet, and the preview shows their words without the voice. The line lane and its lines passed a test by script in VS Code on 2026-12-12 (0.0.55); writing the lines' game scenes (0.0.56) has not been tested in VS Code yet. The plan for the whole feature is on [EDGEdirector's own site](https://edgemodders.github.io/EDGEdirector/lines.html).

## Add a line lane

1. Select the actor's track: click its name.
2. In the inspector, click **Add Line Lane**.

The lane stands right under the actor's track and names the actor as its speaker. An actor has one lane at most. The lane moves, is copied and is removed with its actor's track; it cannot be dragged away by itself.

## Add a line

A line is one of the game's own lines. It needs the game's files, as the Animations view does.

1. Select the line lane and put the playhead where the line should start.
2. Click **Add Line** in the toolbar (or double-click the lane).
3. The first time, choose whose voice the lane picks from. The list has the game's voices by name; the one that fits the actor's name comes first.
4. Choose a line. The list fills as the game is read; each row has the line's words, its length and its scene's file name. Type words to narrow it.

The line lands as a clip as long as its voice, labelled with its words. **Change Voice...** in the lane's inspector picks another voice for the lines added after it.

## What a line clip can do

| | |
|---|---|
| Move | Drag it along the lane, or type its Start |
| Trim, split | No: a line is as long as its voice |
| Copy | With its actor's track (Copy Track), or by itself onto another line lane |
| The inspector | The words, the speaker, the line's id, its voice file and its lip sync clip |

## Too soon

In the game each line will be a small scene of its own, and a person is in one scene at a time. So the same actor needs about 3 seconds after a line before the next one. A line that starts sooner says so under **In the game** in the inspector and in its tooltip. It stays where you put it.

## In the preview

While the playhead is in a line, the line at the bottom of the preview starts with who speaks and the words. The voice is not heard yet, and the face does not move.

## The lines' game scenes

In the game each line is a small scene of the game's own kind. When you save a scene that has lines, EDGEdirector writes those scenes and packs them into a `lines` folder beside the scene's file. It needs [EDGEquest](../edgequest/) with its speaking scene writer (EDGEquest 0.2.0 or later; not released yet). Without it the lines stay on their lane and nothing is written; the output channel says so.

**EDGEdirector: Write the Lines' Scenes** in the Command Palette does the same on demand and says how it went. A scene speaks 32 lines at most in the game. A line added with 0.0.54 or 0.0.55 says to delete it and add it again.

## Not built yet

| | |
|---|---|
| The voice heard in the preview | No way to play the game's voice files in VS Code yet |
| Lines in the game, with lips, voice and subtitle | The next part; its scenes are written already |
| Lines you write yourself, with a made voice | Later |
| V speaking | Later |

An older game app (0.9.0 and before) refuses a scene that has a line lane: it needs the game app 0.10.0.
