---
title: The phone in V's hand
nav_title: The phone in V's hand
section: EDGEphone
order: 2
description: "V takes out a phone with EDGEphone's screen on it: choosing In V's hand, taking it out and putting it away from EDGEmobile's window or with the key F6, tapping its screen in immersive mode, Esc, what V can't do while holding it, the screen's place on the phone, and what is not tested yet."
reviewed: 2027-01-01
---

# The phone in V's <span class="y">hand</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

Instead of a phone at the side of your screen, V can take out a phone and hold it, in first person, with EDGEphone's screen drawn on its display. V's animations come in EDGEmobile's zip (`EDGEphone.archive`).

{% include shot.html src="/assets/shots/edgephone/in-vs-hand-held.png" caption="The phone in V's hand" alt="First person, looking down: V's right hand holds a phone, and EDGEphone's home screen fills its display, with the district, the clock, the date and three app icons." shows="First person in the game, outdoors: V's right hand holding a phone, with EDGEmobile's home screen (district, clock, date, app icons) drawn on the phone's display, filling it edge to edge." %}

| On this page | |
|---|---|
| [Status](#status) | What passed, what waits for its test |
| [Set it up](#set-it-up) | Once |
| [Take it out and put it away](#take-it-out-and-put-it-away) | The key F6, or the window's buttons |
| [Tapping its screen](#tapping-its-screen) | Immersive mode, the cursor, Esc |
| [While V holds the phone](#while-v-holds-the-phone) | No weapons, no looking round |
| [The screen's place on the phone](#the-screens-place-on-the-phone) | The sliders |
| [Good to know](#good-to-know) | Loads, a man V, the HUD |

## Status

| Part | Tested |
|---|---|
| Taking the phone out and putting it away from EDGEmobile's window, the screen drawn on it and moving with the hand, the clock running on it, no weapons and no mouse look while held, a load while held, back to On screen | **Passed** by scripted runs in the game on 2026-12-28 and 29 (game 2.51, a woman V) |
| The key (F6 by default), taking the phone out and putting it away with it, the cursor, opening apps, the bar, scrolling, Esc, a load while held | **Passed** in the game on 2026-12-31 (0.2.2): the owner's own run and scripted runs |
| Immersive mode while V holds the phone, the screen drawn only once the phone is still, nothing of EDGEphone beside the phone, Take out refused in a menu | **Passed** by scripted runs in the game on 2026-12-31 (0.2.2, REDnode 0.107.4) |
| Taps landing exactly where you click; the key showing EDGEphone when **On screen** is picked | **Not passed yet**: in the owner's run taps did not land precisely. Being looked into, with **Show where taps land** |

F6 is a key the game's own input files never name (P, the first default, was the game's perks key). Another mod may have it already: then EDGEmobile's window says so, and you pick another.

## Set it up

1. Switch on **EDGEmobile** and **EDGEphone** in REDnode's Mod Manager.
2. Open **EDGEmobile**'s window. Under **The phone in the game**, set **Show the phone** to **In V's hand (V takes it out)**.
3. To tap the phone's screen, allow EDGEphone's **immersive mode** (REDnode 0.107.4 or later): in the Mod Manager, select EDGEphone and switch it on under **Permissions**. With an older REDnode, allow its **solo mode** instead. Without either, the phone is to look at only.

EDGEphone's window then shows the screen alone, with no red frame, and the window shows more controls for the phone.

{% include shot.html src="/assets/shots/edgephone/in-vs-hand-window.png" caption="The phone in the game, In V's hand" alt="The panel The phone in the game: Show the phone is set to In V's hand, the key is P, with the buttons Take out the phone and Put it away, and the line that V holds the phone." shows="EDGEmobile's window in the game, the panel 'The phone in the game' with Show the phone set to In V's hand, the line 'Key: P takes the phone out and puts it away (change it in the Mod Manager, EDGEphone).', the Take out the phone and Put it away buttons, a status line, and the folded 'The screen's place on the phone'." %}

## Take it out and put it away

| With | Take it out | Put it away |
|---|---|---|
| **The key** | Press **F6**, with the overlay closed and a save loaded | Press **F6** again, or Esc on the phone's home screen |
| **EDGEmobile's window** | **Take out the phone** | **Put it away** |

V plays the animation of taking out a phone, about three and a half seconds. EDGEphone's screen appears on the phone once it is still in V's hand, not while it moves. Putting it away takes the screen off first, then plays the animation back into the pocket. With a game menu, the pause menu or a scene open, the phone stays in the pocket and EDGEmobile's window says to close the menu first.

**The key.** EDGEphone's key is **F6** unless you change it. Change, remove or reset it in the Mod Manager, in EDGEphone's details under **Keys EDGEphone listens for while you play**, the row **Take out or put away the phone in V's hand** (not **Key ... Set a key** above it, which is REDnode's key for opening EDGEphone's window); EDGEmobile's window says which key it is, or why there is none (for example, another app already has F6). With **Show the phone** set to **On screen**, the same key shows and hides EDGEphone on screen with the cursor, as REDnode's own window key does (REDnode 0.107.4 or later; not passed in the game yet). Like any key a REDnode app hears, it isn't heard while the overlay is open (**F10**), in a menu, or at the main menu.

The status line under the buttons says what EDGEphone did last, such as "V takes the phone out", "the phone is away", or "load a save first: V is not in the world".

## Tapping its screen

Passed in the game on 2026-12-31, but for taps landing exactly where you click (see Status). With immersive mode allowed:

1. Take the phone out. Once its screen shows, a cursor appears, and only the phone is on screen: REDnode's launcher, tools and other apps' windows are hidden until you put it away (REDnode's immersive mode).
2. Click on the phone's screen to tap: open an app, drag along the bar at the bottom for the next app, click the bar for home. The mouse wheel scrolls.
3. Press **Esc** in an app to go home. On the home screen, **Esc** puts the phone away, and the cursor goes.

| If | Then |
|---|---|
| You press **F10** | Immersive mode ends and REDnode's overlay opens. Close it: the phone stays out without a cursor, to look at; **F6** puts it away |
| You click beside the phone | Nothing happens; the cursor stays with the phone |
| Immersive mode isn't allowed, or REDnode is older than 0.107.4 | With solo mode allowed, the cursor comes with REDnode's solo mode instead: the launcher and REDnode's tools stay in view, and a click beside the phone shows the overlay. Without either, the phone comes out to look at only, and EDGEmobile's window says which to allow |
| You load a save or open a game menu | REDnode gives the mouse back by itself |

**Show where taps land.** In EDGEmobile's window, under **The screen's place on the phone**, this switch draws a small yellow ring wherever a press lands on the phone's screen, to see whether taps land where you click. It is off again at the next start.

## While V holds the phone

| | |
|---|---|
| Weapons and fights | V can't draw a weapon or fight |
| Looking round | The mouse doesn't turn the view |
| Walking | V stands still with the phone. After putting it away, V moves, aims and looks round as usual |

REDnode gives all of it back however the phone is put away, and none of it is saved into your save. Both passed in the game.

## The screen's place on the phone

EDGEphone's screen is drawn where EDGEmobile's measurements of the phone's display put it: 67.5 by 125.7 mm, just in front of the display. If it ever doesn't sit right (turned, flipped, too big, or off to one side), open **The screen's place on the phone** in EDGEmobile's window:

| Slider | Moves |
|---|---|
| **Out from the phone (X)**, **Along its width (Y)**, **Along its height (Z)** | The screen's middle, in millimetres, in the phone's own frame |
| **Turn (yaw)**, **Tilt (pitch)**, **Roll** | Its turn, in degrees |
| **Width**, **Height** | Its size, in millimetres |
| **Back to the measured place** | Back to the default |

The screen moves as you slide; close the overlay to look. The line of numbers under the sliders is the place itself: if you find a better one, please send it in an [issue](https://github.com/Edgemodders/EDGEmobile/issues). Your place is kept until you change it.

## Good to know

| | |
|---|---|
| **A load while V holds the phone** | After the load V stands free, with no phone and no screen. Passed in the game |
| **A man V** | Not yet. V's animations are made for a woman V. With a man V, use **On screen** |
| **Back to On screen** | Choosing **On screen** while V holds the phone puts it away first (checked outside the game) |
| **V's thumb** | The screen is drawn over the phone as a picture, so nothing in the game covers it, not even V's thumb, and the game's light doesn't fall on it |
| **The screen in V's hand and the window** | They are the same page: what EDGEphone's window shows is what's on the phone |
