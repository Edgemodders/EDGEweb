---
title: "V's eyes and V's hands: the camera and items"
nav_title: V's eyes and hands
section: EDGEanim
order: 8
description: "On a clip for V: see it through V's eyes, say where V looks with a camera track, film a move from outside with the Action Camera, and put a phone or another item in V's hand."
reviewed: 2026-12-24
---

# V's eyes and V's <span class="y">hands</span>

On a clip [for V](making.html#making-a-clip), you can see what V sees, decide where V looks, film a move from outside V's eyes, and put something in V's hand.

## Eyes and the Action Camera

The picker that reads **Orbit** in the view's bar has three views:

| View | Shows |
|---|---|
| **Orbit** | The body from outside, as usual. V's eye camera is drawn where it is and where it looks |
| **Eyes** | The clip from V's first-person camera, with V's head hidden and the body below, as the game shows it. Another person in a [pair](pairs.html) shows with their head, so you see how close their face comes. It uses your own Field of View from the game's settings; the box beside it changes it. The part outside the game's 16:9 picture is dimmed |
| **Action** | The [Action Camera](#the-action-camera): a camera of your own, keyed on the timeline, gliding out of V's eyes and back as the game will show it |

## The Action Camera

For a kick, a throw or any move that drops V's head, the game's first-person view shows little. The Action Camera pulls the view out of V's eyes, films the move from where you put it, and goes back into V's eyes at the end.

1. Leave the view on **Orbit**. Put the time marker where the camera should be somewhere, turn the view to look from there, and press **Key Camera** in the view's bar. An **Action Camera** lane appears under the tracks, with a diamond for the key.
2. Do the same at each moment the camera should be somewhere else. A key on the same frame takes the place of the one there.
3. Pick **Action** in the view list and press **Play**. On a clip for V, the view starts in V's eyes, glides out to the first key, moves from key to key (place, aim and field of view), and glides back into V's eyes after the last.

| On the lane | Does |
|---|---|
| Click a diamond | Picks that key. The bar shows **Glide in** and **Glide out**, in seconds: how long the view takes to leave V's eyes before the first key (0.2 at first), and to come back after the last (0.25). 0 cuts straight |
| Drag a diamond | Moves the key in time |
| Right-click | **Delete Camera Key**, or **Remove the Action Camera** (Undo puts it back) |

**Apply** keeps the camera in the clip's record (`<name>.edgefab.json`), in the game's axes, ready for the game. In a pair, **Make for Game** puts the camera of V's clip into the pair's script, so the game shows it too: see [Make for Game](pairs.html#make-for-game). On a clip that isn't on V's skeleton there are no eyes to glide from, so the view holds the first key before it and the last after it.

The Action Camera was called **Shot** before REDcode 0.10.20. Clips keyed then keep their camera.

{% include shot.html caption="The Action Camera" src="/assets/shots/redcode/animations-the-action-camera.png" alt="A made clip for V in the animation view with the view list on Action: V and a woman in profile, a hand of each on the other's shoulder, seen from V's right side. Under the tracks, the Action Camera lane with three diamond keys, the third one picked, and Glide in 0.2 and Glide out 0.25 in the timeline's bar." %}

## Where V looks

Right-click a track and choose **New Camera Track**. Its blocks move V's camera only, never V's body.

| Block | Does |
|---|---|
| **Look** | Holds keys of where V looks. In **Eyes**, drag to aim, use the wheel to move closer or farther, right-drag to slide, then press **Key View** |
| **Follow Head** | Takes part of the head's own turn, smoothed so small sway drops out |
| A blend | Eases from one camera block into the next. **Add Blend Here**, where two blocks meet |

**Apply** writes it into the clip, and the game shows what Eyes showed.

> **Made a camera move before REDcode 0.10.19?** Open the clip and press **Apply** again. The game turned the camera about another point than REDcode did, so V's eye ended up about 15 cm off.

## A phone in V's hand

Right-click a track and choose **Equip an Item at the Marker…**. Type the item's name and pick the slot it goes in, the right hand first. A **Props** lane shows where the item is taken and put away. Drag the marks to move them. The 3D view shows the item in the hand between them, in Eyes too, and **Apply** writes them into the clip, so the game does the same.

**Try it: V looks at a phone.** Start from a made clip for V in which a hand comes up.

1. Put the playhead where the hand is up. Grab the hand in the view, pick **Phone grip** under **Pose**, and drag **Amount** to the right.
2. Right-click a track, **Equip an Item at the Marker…**, and type `phone`.
3. Switch the view to **Eyes**. Right-click a track, **New Camera Track**, aim down at the phone and press **Key View**.
4. Select the last animation block and turn on **Freeze**, so V keeps holding it.
5. Press **Apply**, then **Exit Clip** in the **Edit** tab.
6. In the game, play it on V with [EDGEanim](game.html), and press **Stop**: V puts the phone away.

Tested in the game by REDcode's developer, with a phone clip like this one.
