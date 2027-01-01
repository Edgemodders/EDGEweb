---
title: The Ad Editor's timeline
nav_title: The timeline
section: REDcode Ad Editor
order: 3
description: "Let an ad move in REDcode's Ad Editor: bars and clips, Add Move and its kinds, easings, Record, fades, the loop, a shape with its own time, and all shapes playing at once."
reviewed: 2027-01-01
---

# The <span class="y">timeline</span>

An ad in the city plays round and round, without an end. The timeline under the picture says what happens in one round. If you know [EDGEanim's timeline](../edgeanim/timeline.html), this one looks and works like it.

| On this page | |
|---|---|
| [Bars, clips and the time marker](#bars-clips-and-the-time-marker) | The three things to know |
| [Your first move](#your-first-move) | Two minutes |
| [Add Move](#add-move) | Every kind, and what it starts as |
| [Change a clip](#change-a-clip) | Times, easings, values |
| [Record](#record) | Move it in the picture, and the clip is made |
| [When a layer is there](#when-a-layer-is-there) | Bars and fades |
| [The length and the loop](#the-length-and-the-loop) | The way back to the start |
| [A shape with its own time](#a-shape-with-its-own-time) | |

## Bars, clips and the time marker

- Each layer has a **track**, the front one on top. The **bar** on it shows when the layer is there.
- A **clip** is one move of that layer. Clips lie on the bar. Each kind has a row of its own, so a track grows as you add kinds.
- The **time marker** is the yellow line. The picture shows the ad at that moment. Click or drag on the **ruler**, the strip with the seconds, to put it somewhere.

`Space` plays and stops, as the **Play** button does. Play in one shape, or press **All Shapes** first and watch all of them.

{% include shot.html caption="The timeline" src="/assets/shots/ad-editor/timeline.webp" alt="The Ad Editor's timeline with four tracks: clips named Slide in from left, Grow and Fade on the picked track, the hatched loop at the right end and the time marker at 3 seconds." shows="Close view of the timeline of an 8 second ad: the buttons Play, Add Move, Delete Clip, Record and Fit; four tracks with names at the left; the picked track with a Slide in from left, a Light and a Grow clip and the small fade triangles at its bar's ends; one bar that starts at 3 s with a hatched fade; the hatched last second for the loop; the time marker at 3 s." %}

## Your first move

1. Press **New Ad**, type `Moving` and press Enter. Press **Gradient**, then **Text**.
2. The text is picked. Above the timeline, press **Add Move**, then **Slide In from Left**.
3. Click in the dark area beside the picture, and press `Space`.

**You should see** the text come in from the left, stand, and in the last second go out again. Then the next round begins, without a jump.

The text is not in the picture at `0s`: it waits outside the screen until its clip begins. REDcode puts it far enough out for every shape the ad has.

## Add Move

Pick a layer, click the ruler where the move should begin, and press **Add Move**. A right-click on a track opens the same list for the moment you clicked. A new clip lasts a second.

| Move | What it does | A new one |
|---|---|---|
| **Slide In from Left**, **Right**, **Top**, **Bottom** | Comes from outside the screen | Begins where the layer's bar begins |
| **Slide** | Goes to another place | 20% of the screen to the right |
| **Grow** | Gets larger or smaller | To 130%. Back to 100% when it is large already |
| **Turn** | Turns | To 15 degrees |
| **Slant** | Leans over | 0.3 across (shown as 30) |
| **Fade** | Gets more or less see-through | To 20%. Back to 100% when it is faded already |
| **Color** | Changes color, or a picture's tint. Not for a gradient | To a color far from the one it has |
| **Slide Out to Left**, **Right**, **Top**, **Bottom** | Leaves the screen | Ends where the bar ends, or where the way back begins |

**Wipe In**, **Wipe Out**, **Glitch**, **Light** and **Blur** are in the same list. They are on [Effects and videos](effects-video.html).

**Blending goes by itself.** A clip starts from how the layer looks at that moment, so nothing jumps. Two clips of different kinds can run at once: a text can slide, grow and change color together. Two of the same kind cannot. Where they overlap, the later one takes over, and the cut-off end of the first is hatched.

## Change a clip

Drag a clip to move it in time, or drag one of its ends. Clips stop at each other, at the time marker and at steps of 0.05 seconds. Hold `Alt` to go past them.

Click a clip, and its settings are at the right:

| Setting | What it does |
|---|---|
| **Start**, **Length** | In seconds |
| **Easing** | How it speeds up and slows down. See below |
| **To** | What it moves to. For **Slide**, **Across** and **Down** are parts of the screen from the layer's own place, and `0` is that place. For **Grow**, `100` is its own size. For **Turn**, `360` is once around |
| **Start Value** | Ticked, the clip begins at the **From** you set and not from how the layer is then. The layer waits there until the clip begins |
| **Delete Clip** | Takes it off. The `Delete` key does too |
| **Layer** | Back to the settings of the layer itself |

With a **Slide**, **Grow** or **Turn** clip picked you can also drag, size or turn the layer in the picture. That changes where the clip ends.

| Easing | Use it for |
|---|---|
| **Smooth** | Most moves. Starts and stops softly |
| **Even** | The same speed all the time: a slow zoom, a light |
| **Slow Start** | Things that leave |
| **Slow End** | Things that arrive |
| **Smoother**, **Slower Start**, **Slower End** | The same three, stronger |
| **Overshoot** | Goes a little too far and comes back. Lively headlines |
| **Jump at End** | Stays as it is, then changes at once. A light that switches on and off |

`Ctrl+C` copies the picked clip. Click another layer's name and the ruler, then press `Ctrl+V`: the clip is there too, at the time marker.

## Record

**Record** makes clips out of what you do in the picture.

1. Pick a layer and press **Record**. The button turns red, and so does a line around the picture.
2. Click the ruler at the moment the layer should have arrived, such as `3s`.
3. In the picture, drag the layer where it should be then. Drag a corner to let it grow, or the round handle to let it turn.
4. Press **Record** again to switch it off.

**You should see** a clip that ends at 3 s for each thing you did: a **Slide**, a **Grow**, a **Turn**. Each is a second long. Drag its left end for a slower move.

**While Record is off**, and no clip is picked, a drag in the picture moves the layer's own place, and all its moves go with it. That is how you put a finished, moving layer somewhere else.

## When a layer is there

Drag the ends of a bar, or type into **From** and **Until** under **Time** at the right. Drag the bar itself to move it with all its clips.

A layer that comes or goes while the ad runs **fades** there by itself, over half a second. The hatched ends show it. Drag the small triangle at the bar's top, or type into **Fade In** and **Fade Out**. With `0` it comes or goes at once.

> A layer that is there until the end of the ad but not at its start is gone in an instant when the next round begins. End its bar where the loop begins, and it fades out first.

## The length and the loop

A new ad is 10 seconds long. To change that, click beside the picture so that nothing is picked, and type into **Length** at the right, or drag the small white triangle at the right end of the ruler. Half a second is the shortest, 120 seconds the longest. Bars that went to the end still do. What no longer fits is cut off.

**Loop** is the hatched part at the end: the last seconds, in which every layer goes back to how it starts. Your first move switches it on, with one second. So a text that slid in goes out again in that second, and the round begins without a jump.

- Want no way back? Type `0` into **Loop**. Then the picture jumps to its start.
- Want a layer to leave in its own way? Give it a **Slide Out** or a fade before the loop begins.
- Clips stop where the loop begins. If one is longer, its settings say that its end is cut off.

Half of the game's moving ads run 9 seconds or less. Short rounds read well from the street.

## A shape with its own time

Moves follow from shape to shape, as places do: a slide of 20% is 20% of every screen. Mostly that is enough. When a tall screen needs other moves:

1. Press the shape above the picture, such as **9:16**.
2. Click beside the picture, so that nothing is picked.
3. At the right, under **Time**, tick **Own Time in 9:16**.

Now 9:16 has its own length, loop, bars, fades and clips. What you change there changes only there, and a line at the right says so. Words, pictures, colors and the order stay the same in all shapes. Untick it, and the shape runs as the ad's own shape does again, and its own clips are gone (`Ctrl+Z` brings them back).

With **All Shapes** in sight, the time above the timeline is the longest shape's. The shorter ones go round again meanwhile.

**50 More** or a similar number under the track names means that some layers are not in this shape. Click it to see their tracks too, in grey. **Hide Others** puts them away. You meet this mostly in [copies of the game's ads](copy.html).

## Moving round in the timeline

| Do | What happens |
|---|---|
| Turn the wheel | Scrolls the tracks when they do not all fit, else the time |
| `Shift` and the wheel | Scrolls the time |
| `Ctrl` and the wheel | Zooms in and out |
| **Fit** | Shows all of it |
| Drag the line above the timeline | Gives it more or less height |

All keys are in the [Reference](reference.html#keys).
