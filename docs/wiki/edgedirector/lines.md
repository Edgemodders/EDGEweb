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

**Only the editor's half is built (0.0.54), and it has not been tested in VS Code yet.** Lines do not play in the game yet, and the preview does not speak them yet. The plan for the whole feature is on [EDGEdirector's own site](https://edgemodders.github.io/EDGEdirector/lines.html).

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

## Not built yet

| | |
|---|---|
| The voice heard and the words shown in the preview | Planned next |
| Lines in the game, with lips, voice and subtitle | Waits on parts of EDGEquest and REDnode |
| Lines you write yourself, with a made voice | Later |
| V speaking | Later |

An older game app (0.9.0 and before) refuses a scene that has a line lane: it needs the game app 0.10.0.
