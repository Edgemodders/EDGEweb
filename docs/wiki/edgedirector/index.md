---
title: EDGEdirector
nav_title: Overview
section: EDGEdirector
order: 0
description: "EDGEdirector, a director's tool for Cyberpunk 2077: lay out what the game's people do over time on a timeline in VS Code, watch it in 3D, and play and adjust it in the running game with its app there. What it is, what it can do, and where it stands."
reviewed: 2026-12-30
---

# EDGE<span class="y">director</span>

EDGEdirector is a director's tool for Cyberpunk 2077. You make a **scene**: a timeline that says what each person does, and when. You pick the game's own characters as **actors** and give them **animations** as clips. The point is to make them move in new ways, for the scene you have in mind: the clips can be animations you made yourself, in [REDcode's animation view](../edgeanim/watching.html) or with [EDGEanim](../edgeanim/game.html), and any of the game's own animations beside them. You join the clips so they move as one, and watch it all in a 3D view. Then you play the scene in the running game, on real people, where it belongs.

An animation you made plays in the 3D view, and from 0.0.63 with the game app 0.12.1 it is built to play in the game too: the scene keeps a packed copy of its made clips beside its file, and the game app puts it into the running game before it plays. **That is untested in the game**: its editor half passed a test by script on 2026-12-21 against a stand-in for the game, and it has not run in the game. See [Actors and animations](actors.html#animations-made-in-edgefab).

It has two halves that work on the same scene:

| | EDGEdirector, in VS Code | The game app, in the game |
|---|---|---|
| Is | The editor: the timeline, the clips, the 3D preview | A window in the game: the same scene, on real people, in its real place |
| Best at | Building a scene: choosing animations, timing, transitions | Seeing it, and putting things right where they stand |

You don't write code for any of this.

**EDGEdirector is not released yet.** It is built and its tests in VS Code have passed. In the game, only the first steps have run so far: the game app played a scene of two people through on 2026-11-20. This section describes what is built; where something is untested, it says so. To try it now you build it from its source: see [Install and set up](install.html).

{% include shot.html src="/assets/shots/edgedirector/overview.png" caption="EDGEdirector's scene editor" shows="The scene editor: the 3D preview on top with two actors' bodies mid-animation, the transport and the toolbar under it, the timeline with one lane for each actor and their clips, and the inspector on the right." %}

| On this page | |
|---|---|
| [What it's for](#what-its-for) | Why a scene is hard to make by hand |
| [What it can do](#what-it-can-do) | The features, each with its page |
| [Words you'll meet](#words-youll-meet) | Scene, track, clip, actor, mark and the rest |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](#status) | What is built, what was tested, what is not |
| [In this section](#in-this-section) | Every page |

## What it's for

The game has about 6,600 characters and about 147,000 animations. Making a person stand somewhere and do three things in a row, in time with someone else, normally means writing game files by hand and restarting the game to see each try.

EDGEdirector reads the characters and animations from your own game and lets you lay them out on a timeline, as a video editor lays out film. The 3D preview shows the result at once, with no game running. When it looks right, EDGEdirector's app in the game plays it there: it spawns the people, starts each on their first animation, and moves each to their next one on time.

## What it can do

| You can | Where |
|---|---|
| **Make a scene** as a timeline with tracks and clips: move, trim, split, copy, undo | [The scene editor](editor.html) |
| **Pick actors** from the game's characters, and V | [Actors and animations](actors.html#actors) |
| **Find animations** by name among the game's, and put them on an actor's track | [Actors and animations](actors.html#animations) |
| **Watch it in 3D**: each actor's body plays the clip under the playhead | [The 3D preview](preview.html) |
| **Place the actors**: where each stands and which way they face | [The 3D preview](preview.html#marks) |
| **Join clips** with a transition, so two animations view as one movement | [Transitions and sequences](transitions.html) |
| **Reuse a run of clips** as a sequence, on any actor with the same skeleton | [Transitions and sequences](transitions.html#sequences) |
| **Use a stage**: play a scene on an [EDGEbuilder](../edgebuilder/) scene, with its props and people | [Sets](sets.html) |
| **Play it in the game**, from VS Code or from a window in the game | [Playing in the game](director.html) |
| **Adjust it in the game**: move an actor to where V stands, nudge and turn them, fix the scene to a spot | [Adjusting and pins](adjust.html) |
| **Name places** with pins, and have actors and the scene follow them | [Adjusting and pins](adjust.html#pins) |
| **Change the weather** for part of a scene | [Weather](weather.html) |
| **Add sound**: your own sound files, and the game's own sounds | [Sound](sound.html) |
| **Direct the camera**: shots the game's view cuts or glides to (built, not run in the game yet) | [Camera](camera.html) |

Not built yet: packing a scene into a mod other players install, and V acting in a scene in the game. The timeline already has script, video and AI tracks, which hold named blocks for now.

## Words you'll meet

| Word | Means |
|---|---|
| **Scene** | One timeline: who does what, and when. A file ending in `.edgedir` |
| **Track** | One lane of the timeline. An **actor track** is one person; there are also audio, camera, weather, script, video and AI tracks |
| **Clip** | A block on a track. On an actor's track a clip is one animation, played for as long as the block is |
| **Actor** | A character of the game chosen for a track, or V |
| **Animation** | One movement from the game's files, such as a wave or a walk |
| **Rig** | A character's skeleton. An animation is made for one rig, and plays only on actors with that rig |
| **Mark** | Where an actor stands in the scene and which way they face: metres right and forward of the scene's middle, and a turn in degrees |
| **Transition** | A short block over the join between two clips that blends one into the other |
| **Sequence** | A run of clips with their transitions, stored by itself and reused |
| **Set** | What a scene plays on, as on a film: an EDGEbuilder scene, with its props and people, once a scene of yours plays on it |
| **Pin** | A named place in the world, dropped where V stands. [REDnode](../rednode/)'s world pins |
| **The Desk** | Where EDGEdirector keeps the scenes you are working on, on this PC |
| **The game app** | EDGEdirector's app in the game: a REDnode app, which REDnode's Mod Manager lists as EDGEdirector. It plays and adjusts scenes there |

## How it fits into EDGE

| It needs | For |
|---|---|
| [REDbridge](../redbridge/) | Reading your game's characters and animations, and the bodies for the 3D preview. [REDcode](../redcode/) installs it; EDGEdirector can also use its own copy |
| [REDnode](../rednode/) in the game | The game app is a REDnode app. REDnode spawns the people, plays their animations and sets the weather |
| [EDGEbuilder](../edgebuilder/), optional | Making a set: the props and people a scene plays among |
| [EDGEdeck](../edgedeck/) or Vortex, optional | Installing the game app's file into the game |

## Status

**Version 0.0.103 with the game app 0.15.2, not released (2027-01-01).** The camera track is new in it, with shots that move (tested in the editor and in the game on 2026-12-31). Its newest part, [V as an actor](actors.html#actors), is built and tested by script in the editor and in the game (2027-01-01): it works, and Stop gives V back within about a second (with REDnode 0.107.5 or later). Its tests in the game ran on game 2.51 on 2026-12-28, with REDnode 0.105.3 and the game app 0.12.1; the table says what each showed. The tool was named EDGEdir until 2026-12-02, and its app in the game "EDGE Director" until 2026-11-30: scenes, settings and the Desk made under the old name are described under [Troubleshooting](troubleshooting.html#the-old-name).

| Part | Built | Tested |
|---|---|---|
| The scene editor, the Desk | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed. A clip's tooltip (0.0.39) passed by script and by hand (2026-12-08). Copy and paste between scenes' tabs (0.0.46): passed by script and by hand (2026-12-08) |
| Actors, the animation search, animations as clips | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: the game's animations, the actor picker, animations on a track, the rig rule and a made animation from the Library work: passed |
| The Library and Project views (0.0.41), the Animations filter (0.0.42) | Yes | In VS Code, by script: every step passed (2026-12-08) |
| The 3D preview, marks | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed |
| The viewpoint (new in 0.0.48) | Yes | In VS Code, by script: every step passed (2026-12-08). By hand, the owner, in the editor, the same day: passed. In the game, by script (2026-12-28): people stand where the viewpoint puts them |
| Transitions and sequences | Yes | In VS Code, by script: every step passed. By hand, the owner, 2026-12-07: passed |
| Sets | Yes | In VS Code, by script: every step passed, with a hand-written set file. By hand, the owner, 2026-12-08: passed |
| Play in Game from VS Code | Yes | Since 0.0.40 it reaches the game through REDnode, with your Allow in the game. In VS Code, by script against a stand-in for the game and for REDnode: every step passed (2026-12-08). In the game, by script, with the owner's Allow (2026-12-28): a scene plays from VS Code and stops from it |
| The game app's window: opening and playing a scene | Yes | By script against a stand-in for the game: every step passed. **In the game** (2026-11-20 and 2026-12-08 by the owner, 2026-12-28 by script): it lists the Desk and plays people through, on time and on the right sides; dragging the playhead, Start Again, Loop, the last pose held, the strip's size, the cast list and Go There, and Stop work. **Pause and Resume do not work right there yet:** people stop a little late, and at Resume they move again only at their next clip change. A fix waits on REDnode |
| The game app: adjust, pins | Yes | By script against a stand-in for the game, with VS Code open beside it: every step passed. Pins in the scene editor: every step passed. In the game, by script (2026-12-28): adjust passed, a playing actor moves and plays on, and a move takes about 10 seconds; pins worked as expected (how a pin looks, and typing its name on a real keyboard, are still to see) |
| Weather | Yes | In VS Code and against a stand-in, by script: 8 of 11 steps passed, and the three misses (a weather clip's inspector had no In the game lines) were fixed in 0.0.30 and passed when run again. By hand, the owner, in the editor, 2026-12-08: passed. The tint that fades with the blend (0.0.51) ran by script as expected (2026-12-08). In the game, by script (2026-12-28): passed. The rain came in over about 4 to 5 seconds where the clip asked for 3 |
| Sound | Yes | In VS Code and against a stand-in, by script: every step passed. By hand, the owner, in the editor, 2026-12-08: a sound file is heard in the preview, and Hear plays. A game sound heard when the preview plays (0.0.51): by script, measured and not heard (2026-12-29): it starts 0.1 to 0.3 seconds after its clip and stops with it; the first sound after a window opens came late, and with EDGEwave 0.6.0, which is not released yet, it comes within half a second (by script, 2026-12-29); with EDGEwave 0.5.0 the first one is still late. In the game, by script, measured with REDnode's sound trace and not heard (2026-12-29): a sound file starts at its clip and from its trim point, fades, stops at Pause and goes on at Resume, and fades out at Stop: passed |
| Spoken lines with lip sync | Yes | In VS Code and against a stand-in, by script: every step passed. In the game, by script (2026-12-28): the subtitle, the moving face and the timing are right, and a new line is swapped in with no reload. Each voice starts at its line's time (measured, 2026-12-29). The lips fit the voice (measured, 2026-12-29). **Nobody has judged yet** whether a voice comes from where its speaker stands. An actor's lines need about 4.5 seconds between them: with the game app 0.12.1 a line with barely 4 could be left out; 0.12.2 has it wait and say it late (passed in the game by script). It needs EDGEquest's speaking scene writer, which is not released yet, and REDnode 0.105.3 or later |
| Animations you made, in the game | Yes | In VS Code and against a stand-in, by script: every step passed. In the game, by script (2026-12-28): a made clip plays between the game's own, from the project and from the Library. Not tried: the same clip also packed into the game by REDcode |
| Camera: shots, cuts and glides | Yes (0.0.87, the game app 0.13.0) | In the editor and against a stand-in, by script (2026-12-30): every step passed. In the game, by script (2026-12-30): cuts, a glide, the view's return and V walking during a shot are right; the lens framed shots wider than the editor showed, which was mended in 0.0.89 and measured again: the two now frame a shot alike. |
| Camera: a shot that moves between keys | Yes (0.0.91, the game app 0.14.1) | In the editor and against a stand-in, by script (2026-12-30): every step passed, two of them after a mend in 0.0.91. In the game, by script (2026-12-31): it works, with small hitches in the move (about 50 camera steps a second against 60 frames) |
| Camera: a shot that travels a path of the set | Yes (0.0.94) | In the editor and against a stand-in, by script (2026-12-31): every step passed, four of them after a mend in 0.0.94. In the game, by script (2026-12-31): the camera travels the path, with the same small hitches |
| Camera: a shot from a clip made in REDcode | Yes (0.0.96) | In the editor, by script (2026-12-31, with a clip made in REDcode): every step passed, the look between keys after a mend in 0.0.96. In the game, by script (2026-12-31): the camera moves around the actor in time with the clip, with the same small hitches |
| Packing a scene into a mod | No | |

"By script" means a Claude session ran the test's steps with real mouse and key presses, in a VS Code window or in the game app's page in a browser; nobody watched. A "stand-in" runs the game app's own code with no game and prints each thing it would ask the game to do. In the game, "by script" means a Claude session pressed the app's buttons in the owner's running game and read the result from pictures and from the game; it cannot hear. What needs ears is still to come. The full record is on [EDGEdirector's Tests page](https://edgemodders.github.io/EDGEdirector/testing.html).

What is known not to match yet between the preview and the game is listed on [Playing in the game](director.html#what-the-game-will-not-match).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](install.html) | What you need, building it from source for now, and the game app in the game |
| [Your first scene](first-scene.html) | A walk-through: one actor, two animations, a transition, the preview |
| [The scene editor](editor.html) | The timeline, clips, the transport, the inspector, the Desk, keys |
| [Actors and animations](actors.html) | Choosing actors, reading the game, searching animations, the rig rule |
| [The 3D preview](preview.html) | The view, the bodies, marks |
| [Transitions and sequences](transitions.html) | Joining clips, and reusing a run of them |
| [Sets](sets.html) | Playing a scene on an EDGEbuilder scene |
| [Playing in the game](director.html) | The game app's window, Play in Game, what the game will not match |
| [Adjusting and pins](adjust.html) | Moving actors and the scene in the game, and named places |
| [Weather](weather.html) | The weather track |
| [Sound](sound.html) | Audio tracks: sound files and the game's own sounds |
| [Spoken lines](lines.html) | An actor's line lane and the game's own lines on it (the editor's half; not in the game yet) |
| [Camera](camera.html) | The camera track: shots, Through the Camera, cuts and glides (built, not run in the game yet) |
| [Settings, commands and keys](settings.html) | Every setting, command, view and key |
| [Troubleshooting](troubleshooting.html) | When something does not work |
