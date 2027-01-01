---
title: Camera
nav_title: Camera
section: EDGEdirector
order: 13
description: "EDGEdirector's camera track: each clip is a shot, with where the camera stands, where it looks, its lens and a glide. Making a shot from the preview's view, Through the Camera, and what the game does with the shots."
reviewed: 2026-12-30
---

# <span class="y">Camera</span>

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](./) for what has been tested.

A scene can take the game's view. Each clip on the **camera track** is a **shot**: where the camera stands, where it looks, and its lens. In the game the view cuts to each shot at its start, or glides to it, and comes back to V where no shot is.

**Tested by script, in the editor and in the game.** The camera track was built on 2026-12-30 (0.0.87 with the game app 0.13.0). In the editor and against a stand-in for the game, a test by script passed all of its 23 steps that day. In the game the same day, by script: the cuts are clean and on time, a glide is one smooth move, the view comes back to V at a shot's end and at Stop, and V can walk during a shot. One fault was found there and mended in 0.0.89: the lens (see [In the game](#in-the-game)). Measured again in the game with two lenses, the editor and the game frame a shot alike.

| On this page | |
|---|---|
| [Make a shot](#make-a-shot) | |
| [Through the Camera](#through-the-camera) | |
| [A shot's numbers](#a-shots-numbers) | |
| [A shot that moves](#a-shot-that-moves) | |
| [In the game](#in-the-game) | |
| [What it does not do yet](#what-it-does-not-do-yet) | |

## Make a shot

1. **Add Track**, then **Camera**. A scene has one camera track: the game shows one view at a time, so a second is refused.
2. In the preview, move the view to where the camera should be, looking the way it should look.
3. Select the camera lane, put the playhead where the shot should start, and click **Shot from View** (it stands where Add Clip does on other tracks). A double-click on the lane does the same.
4. Move and stretch the clip: its length is how long the shot is held.

With **Through the Camera** off, each shot is drawn in the preview as a small camera shape with its frame. The shot under the playhead is yellow.

{% include shot.html src="/assets/shots/edgedirector/camera-shots.png" caption="A camera track with two shots, and each shot's camera in the preview" alt="The EDGEdirector editor with two actors in the preview. A yellow camera shape on the left is the shot under the playhead and points at the first actor; a grey one on the right is the other shot; the pink one is the viewpoint, where V stands. Below, a pink camera lane holds Shot 1 and Shot 2, which glides in over 1 second, and the inspector shows Shot 2's numbers." %}

## Through the Camera

**Through the Camera**, beside **Frame** in the preview, shows the scene as the camera track has it: the view is the shot under the playhead, and it cuts or glides as the scene plays. Where no shot is, it shows V's own view, from the scene's [viewpoint](preview.html#the-viewpoint).

With it on and a shot's clip selected, **moving the view changes that shot** when the playhead is at the clip's start. Later in the clip the view stays where you put it and the shot does not change: press **Shot from View** to make it the shot's own place, or **Key from View** to [make the shot move](#a-shot-that-moves); moving the playhead puts the camera's view back. Outside the selected shot a moved view goes back when you let go. Click the button again for the free view, which is where you left it.

## A shot's numbers

Select a shot's clip. The inspector has:

| Field | What |
|---|---|
| **Right, Forward, Height (m)** | Where the camera stands, in metres from the scene's origin, as an actor's mark is; Height is above the scene's floor |
| **Aims** | **By its own angles**, with **Turn** (0 looks Forward, 90 to the left) and **Pitch** (above 0 looks up); or **At** one of the scene's actors, with **At height** (1.6 m is a standing person's face). A shot that aims at an actor follows the actor's mark when you move it |
| **Lens (°)** | The field of view, 10 to 120: the angle over the picture's height. A small number is a long lens: a narrow, close picture |
| **Glide in (s)** | How long the view takes to arrive at this shot from what was on before: the shot before it, or V's view. 0 is a cut. It cannot be longer than the clip. On the lane a glide is a ramp at the clip's start |
| **Shot from View** | Puts the shot where the preview's view is now. Its lens stays |

## In the game

The game app spawns two cameras with the cast and removes them with it. At each shot's start the camera that is off is put in place with its lens and switched on: at once for a cut, or over the glide's seconds, by the game's own blend between cameras. Where a shot ends with no other starting there, and at **Stop**, the view is V's own again.

| Thing | What happens |
|---|---|
| V during a shot | V can still walk and look around; the view stays the shot's |
| V in the picture | The game shows V's first person body, with no head. The inspector says so, under **In the game**, on a shot that has V's starting place in its frame. Frame V out, or keep the shot for V's hands or back |
| A glide | The preview shows a straight move; the game's own blend may look different |
| Play from the middle, a jump along the strip, Loop | The shot under the new moment goes on as a cut |
| Pause (not shown from the game app 0.14.4) | The shot stays on |
| A scene with only shots | It plays: a scene needs nobody to have a camera |

Shots need the game app 0.13.0 or later. If V is ever left without a view, switch the game app off in REDnode's Mod Manager: the game gives the view back by itself.

**The lens number** is the angle over the picture's height, in the preview and in the game alike (from 0.0.89). In the first camera builds the editor read it across the picture's width, and a test in the game on 2026-12-30 showed every shot wider there than in the editor; that is mended in the editor, and measured again with two lenses: the editor and the game now frame a shot alike.

A glide that starts from V's own view passes through V's body on its way out: for about half a second V's clothes fill the bottom of the picture. The inspector says so on such a shot.

## A shot that moves

**Built on 2026-12-30 (0.0.91 with the game app 0.14.1), tested in the editor only:** in the editor and against a stand-in for the game, a test by script passed all of its 19 steps (two missed at first and were mended in 0.0.91: the first key landed on the shot's own place, and the stand-in's steps were slow). In the game, by script on 2026-12-31, it works: the camera travels, holds at Pause, and starts at the right place from the middle of a shot. **The move is not perfectly smooth there yet** (see below).

A shot can move while it is held. The shot's own place is its first key; add later ones:

1. Select the shot's clip and switch **Through the Camera** on.
2. Put the playhead later in the shot, move the view to where the camera should be by then, and press **Key from View**.

The camera travels from the shot's place to each key in turn, turning and changing its lens on the way, and holds the last key. Each key is a small diamond on the clip, and with Through the Camera off the preview draws the camera's way as a line with a small camera shape at each key.

| In the inspector | What |
|---|---|
| **Key 2 at (s)**, **Key 2 lens (°)** | A key's time in the shot, and its lens |
| **Go to Key 2** | Puts the playhead on the key. Moving the view there, with Through the Camera on, changes the key's place and look |
| **Remove Key 2** | Takes the key out |
| **Ease** | **Smooth** (slow out and slow in) or **Linear** (an even speed) |

A change is always made at a key: between keys a moved view changes nothing until you press Key from View, and goes back when the playhead moves. A shot that aims at an actor keeps the actor in the middle all the way; only its place and lens are keyed. A key past the clip's end is never reached, and the inspector says so.

In the game the game app moves the camera itself, a step at a time.

**How smooth it is in the game:** measured twice on 2026-12-31, the camera took about 50 steps a second in one run and about 30 to 35 in another, while the game drew about 60 frames, and once or twice in a move it stood still for 3 to 6 frames. So a moving shot can show small hitches in the game that the preview does not have. Cuts and glides are not affected. A way to move the camera with every frame is asked of REDnode.

### Along a path

**Built on 2026-12-31 (0.0.94), tested in the editor only:** in the editor and against a stand-in for the game, with a set written by hand, a test by script passed all of its 16 steps (four faults found on the way were mended). It has not run in the game, and has not been tried with a path EDGEbuilder itself saved.

On a scene that plays on a [set](sets.html) whose EDGEbuilder scene has paths, a shot can travel one. Select the shot and choose the path under **Travels**. The camera travels it over the clip's length.

| In the inspector | What |
|---|---|
| **Travels** | The path, or **No path** for a shot that stands still or is keyed by hand |
| **From (%)**, **To (%)** | The part of the path travelled. To below From travels it backwards |
| **Ease** | **Smooth** or **Linear**, over the whole travel |
| **Looks** | **As the path's points face**: the way EDGEbuilder's camera faced when each point was set, turning evenly from one such point to the next (a point with no facing is passed over); or **Along the path**. A shot that aims at an actor looks at the actor instead |

A travelling shot's place and keys come from the path, so its place fields, Shot from View and Key from View are not shown. It follows the path when the set changes: the scene then shows as unsaved, as it does when a set's people move. If the path is taken out of the set, the shot keeps the travel it had and the inspector says so.

### From a clip made in REDcode

**Built on 2026-12-31 (0.0.96), tested in the editor only:** in the editor, with a clip made in REDcode, a test by script passed all of its steps: the camera stands and looks as REDcode's does, at the keys and between them (the look between keys was wrong at first and was mended). It has not run in the game.

In the game a clip always plays from its beginning at normal speed. A shot made from a clip that plays only a part on its lane, or at another speed, is then out of step with it in the game; the shot's inspector says so. Play the clip whole and at normal speed for a shot made from it.

A clip you made in [REDcode](../redcode/) can have a camera of its own, keyed on the clip's timeline there (its Action Camera, made with Key Camera). Put the clip on an actor's lane, select it, and press **Shot from the Clip**: a shot is made on the camera track over the clip's time, with the clip's camera placed around the actor, turned as the actor is turned.

The shot follows the clip's camera as REDcode moves it, so its place and its keys are not made in the scene; a diamond marks each of the clip's own keys. To change it, change the camera in REDcode and press the button again, which makes the shot anew (it does not follow REDcode by itself). Or press **Key It by Hand** in the shot's inspector: the shot keeps a key at each of the clip's own, and is yours to change as any other; between keys it then looks a little differently than REDcode's camera does. When the clip or its actor has moved since the shot was made, the shot's inspector says they no longer line up.

## What it does not do yet

| Thing | State |
|---|---|
| A camera that follows an actor who moves | Not planned: actors play in place in the game |
| A V with a head in a shot | Waits on V acting in a scene |
| Holding V still during a shot | Not built |
| A shot at a pin | Not built |
