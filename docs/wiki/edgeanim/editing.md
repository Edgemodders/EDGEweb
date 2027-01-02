---
title: "Editing an animation: steps, endings and Blender"
nav_title: Editing an animation
section: EDGEanim
order: 6
description: "Change an animation you made in steps that are never lost: pin a sliding foot, key a bone, lay another animation on a hand, trim and loop; end it with a loop, a freeze or an exit animation; or pose it in Blender and see it back in REDcode on save."
reviewed: 2027-01-02
---

# Editing an <span class="y">animation</span>

| On this page | |
|---|---|
| [Editing an animation you made](#editing-a-made-clip) | The Edit tab and its steps: pin a sliding foot, turn the head, lay another animation on a hand |
| [How an animation ends](#how-a-clip-ends) | Loop, Repeat, Freeze, and an exit animation that puts things away |
| [Edit in Blender](#edit-in-blender) | Pose the animation in Blender, back in REDcode on save |

Dragging clips and posing by clicking the body are on [the Animation Timeline](timeline.html), which shares its steps with the Edit tab. So are [a bone's position in numbers](timeline.html#a-bones-position-in-numbers) and [Hold Here](timeline.html#hold-here), which keeps a hand or a foot on its spot.

## Editing an animation you made {#editing-a-made-clip}

A new animation is rarely exactly right: a foot slides a few centimetres, the head should turn, a hand should do something else. You change it in **steps**. The unedited animation is kept, and the steps are applied to it each time, so any step can be changed or taken out later. Nothing is lost.

Open an animation you made from your project (its set under `anims` in the Project view), or from EDGEanim's Desk. There are two places to change it, and they share one list of steps: the **Edit** tab, a form with exact numbers, and the [Animation Timeline](timeline.html) under the view, where you drag. A change in one shows in the other. The game's own animations can't be edited there: press [Edit a Copy](watching.html#edit-a-copy), make a copy with **Replace Animation**, or lay them on an animation of yours with [Use](timeline.html#using-a-game-clip).

| In the Edit tab | Does |
|---|---|
| The steps | The list of steps, in the order they apply. Click one to go to its time and fill the form with it, to change it (**Update Step**). ↑ and ↓ reorder; × takes one out |
| **Feet** | Each place a foot rests, and how far it slides there. **Pin** holds a foot that slides, lit when it slides more than 1 cm. **Pin All Sliding** adds a pin for each |
| **Add a Step** | A form for a new step, below. **Now** puts the time marker's time in a time box |
| **Apply** | Rebuilds the animation from the steps. **Ctrl+S** does the same. The view comes back at the same moment, camera and speed. Steps not applied yet are shown in the accent colour |
| **Revert** | Back to the steps applied last, without rebuilding. The timeline's Undo (**Ctrl+Z**) brings back what it took out |
| **Undo**, **Redo** | The steps before the last Apply, and back again. Kept while VS Code runs |
| **Clear** | No steps: the unedited animation, after **Apply** |
| **Exit Animation** | Makes the animation played backwards, to end it by putting things away. See [How an animation ends](#how-a-clip-ends) |
| **Edit in Blender** | Opens the animation in Blender. See [Edit in Blender](#edit-in-blender) |

Clicking a step here selects its clip on the timeline, and clicking a clip marks its step here.

The steps:

| Step | Does |
|---|---|
| **Pin a foot or hand** | Holds a foot or a hand where it is from one time to another; the leg or arm bends to keep it there |
| **Key a bone** | Turns a bone at a moment (yaw, pitch and roll, in degrees), or moves a hand or foot (in cm), with an easing and a blend time. Pick the bone from the list, or click that part of the body in the view: a yellow dot marks it once you have chosen it |
| **Layer another animation** | Lays another animation's motion on chosen bones only, such as the right arm or a hand, from a time, with a weight and a blend in and out. The other animation can be one you made or one of the game's on the same rig |
| **Trim** | Cuts the start or the end |
| **Loop** | Blends the end back into the start |

**Saved as you go.** Steps you change and haven't applied yet are kept in the animation's record as you make them. Close the tab before **Apply**, and they come back, still waiting for Apply, when you open the animation again. The status line says how many are waiting. In the game, the animation plays as you last applied it, so **Pack and Play** and **Pack and Install** ask first when something is waiting: see [Applying](timeline.html#applying).

{% include shot.html caption="The Edit tab" src="/assets/shots/redcode/animations-edit.png" alt="An animation you made in the animation view with the Edit tab open: five steps in the list with their move and remove buttons, Apply, Revert, Undo, Redo, Clear and Edit in Blender, the Feet with one row and its slide in cm, Pin All Sliding, the Add a Step form set to Key a bone with Head picked and marked in yellow above the body, and the seven media buttons under the view." shows="An animation you made in the animation view with the Edit tab open: its steps in the list, the Feet with their slide in cm, Pin All Sliding (greyed when nothing slides), the Add a Step form for Key a bone with Head picked, Apply, Revert, Undo, Redo, Clear, Exit Animation and Edit in Blender, and the seven media buttons under the view." %}

## How an animation ends {#how-a-clip-ends}

Select an animation clip on the timeline, and its settings in the bar say what happens at its end:

| Setting | Does |
|---|---|
| **Loop** | The animation plays up to this clip's end, then this clip repeats for as long as the animation plays, such as a phone looked at after it's pulled out. **Apply** writes the repeating part as an animation of its own, `<name>_loop`, in the same file. **Blend back** eases its end into its own start |
| **Repeat** | The clip plays that many times in a row, and what comes after moves along. Dragging its right edge changes the count |
| **Freeze** | The animation plays up to this clip's end, then holds that pose completely still. Use it where V holds something while you look at it |

One clip in an animation can loop or freeze. What comes after it is dimmed, because it doesn't play.

**Exit Animation**, in the **Edit** tab, makes `<name>_out`: your animation as applied, played backwards, up to its loop or freeze. If V pulls out a phone, the exit puts it away the way it came. It ends by easing V's view to straight ahead, so your own view takes over without a jump. Change and **Apply** the animation again, and REDcode offers **Make Exit Animation Again**.

In the game, [EDGEanim](game.html) plays the looping part over and over, and **Stop** plays the exit first.

## Edit in Blender

**Edit in Blender**, in the Edit tab, opens the animation as it plays now, steps and all, on the base body in [Blender](../redcode/other-tools.html#blender), at 30 frames a second with the animation's frames as Blender's range. Pose it there and key what you change.

- Each time you save in Blender (`Ctrl+S`), what you saved becomes the **new unedited animation**: REDcode fits it onto the rig, folds the steps into it and empties the list, and the view here rebuilds in place.
- **Undo** in the Edit tab brings back the animation before Blender, with its steps. **Redo** takes the Blender version again.
- While Blender is open, a **Blender** item shows in the status bar. Closing Blender ends the watch.
- The animation has a key on every frame, so a key you add on one frame changes that frame only: a one-frame flick. Delete the bone's keys around the moment first, or key a few frames.
