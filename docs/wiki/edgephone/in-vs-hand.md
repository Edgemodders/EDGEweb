---
title: The phone in V's hand
nav_title: The phone in V's hand
section: EDGEphone
order: 2
description: "V takes out a phone with EDGEphone's screen on it: choosing In V's hand, taking it out and putting it away from EDGEmobile's window or with the key F6, tapping its screen with solo mode, Esc, what V can't do while holding it, the screen's place on the phone, and what is not tested yet."
reviewed: 2026-12-31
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
| [Tapping its screen](#tapping-its-screen) | Solo mode, the cursor, Esc |
| [While V holds the phone](#while-v-holds-the-phone) | No weapons, no looking round |
| [The screen's place on the phone](#the-screens-place-on-the-phone) | The sliders |
| [Good to know](#good-to-know) | Loads, a man V, the HUD |

## Status

| Part | Tested |
|---|---|
| Taking the phone out and putting it away from EDGEmobile's window, the screen drawn on it and moving with the hand, the clock running on it, no weapons and no mouse look while held, a load while held, back to On screen | **Passed** by scripted runs in the game on 2026-12-28 and 29 (game 2.51, a woman V) |
| The key **F6** (P in 0.2.1), the cursor and taps on the screen, Esc on the home screen to put it away, the window's line about solo mode | Built on 2026-12-30 (0.2.1). Checked outside the game; **not run in the game yet** |

Unknown until that test: whether taps on the phone reach the apps inside its screen; whether another mod already has **F6** (the game's own input files name no F6; P, the first default, was the game's perks key); and whether solo mode, which hides other apps' windows while V holds the phone, gets in your way.

## Set it up

1. Switch on **EDGEmobile** and **EDGEphone** in REDnode's Mod Manager.
2. Open **EDGEphone** and switch its **Pin to HUD** on. The phone in V's hand is drawn from EDGEphone's window, so the window must be open; pinned, it stays open while you play.
3. Open **EDGEmobile**'s window. Under **The phone in the game**, set **Show the phone** to **In V's hand (V takes it out)**.
4. To tap the phone's screen, also allow EDGEphone's **solo mode**: in the Mod Manager, select EDGEphone and switch **Allowed** on under **Permissions**. Without it, the phone is to look at only.

EDGEphone's window then shows the screen alone, with no red frame, and the window shows more controls for the phone.

{% include shot.html src="/assets/shots/edgephone/in-vs-hand-window.png" caption="The phone in the game, In V's hand" alt="The panel The phone in the game: Show the phone is set to In V's hand, the key is P, with the buttons Take out the phone and Put it away, and the line that V holds the phone." shows="EDGEmobile's window in the game, the panel 'The phone in the game' with Show the phone set to In V's hand, the line 'Key: P takes the phone out and puts it away (change it in the Mod Manager, EDGEphone).', the Take out the phone and Put it away buttons, a status line, and the folded 'The screen's place on the phone'." %}

## Take it out and put it away

| With | Take it out | Put it away |
|---|---|---|
| **The key** (0.2.2, not tested in the game yet) | Press **F6**, with the overlay closed and a save loaded | Press **F6** again, or Esc on the phone's home screen |
| **EDGEmobile's window** | **Take out the phone** | **Put it away** |

V plays the animation of taking out a phone. The phone is in V's right hand under a second in, and EDGEphone's screen appears on it. Putting it away plays the animation back into the pocket, about three and a half seconds, and the screen goes with the phone.

**The key.** EDGEphone's key is **F6** unless you change it. Change, remove or reset it in the Mod Manager, in EDGEphone's details under **Keys EDGEphone listens for while you play**, the row **Take out or put away the phone in V's hand** (not **Key ... Set a key** above it, which is REDnode's key for opening EDGEphone's window); EDGEmobile's window says which key it is, or why there is none (for example, another app already has F6). The key does nothing while **Show the phone** is **On screen**, and, like any key a REDnode app hears, it isn't heard while the overlay is open (**F10**), in a menu, or at the main menu.

The status line under the buttons says what EDGEphone did last, such as "V takes the phone out", "the phone is away", or "load a save first: V is not in the world".

## Tapping its screen

Built in 0.2.1; **not run in the game yet**. With solo mode allowed:

1. Take the phone out. Under a second after it is in V's hand, a cursor appears.
2. Click on the phone's screen to tap: open an app, drag along the bar at the bottom for the next app, click the bar for home. The mouse wheel scrolls.
3. Press **Esc** in an app to go home. On the home screen, **Esc** puts the phone away, and the cursor goes.

| If | Then |
|---|---|
| You press **F10** twice, or click away from the phone | REDnode gives the mouse back to you. The phone stays out without a cursor, to look at; **F6** puts it away |
| Solo mode isn't allowed | The phone comes out with no cursor, and EDGEmobile's window says "V holds the phone, to look at only: allow EDGEphone solo mode in the Mod Manager to tap its screen" |
| You load a save or open a game menu | REDnode gives the mouse back by itself |

While V holds the phone with the cursor, EDGEphone is in REDnode's [solo mode](../rednode/spaces.html#solo-mode): other apps' windows are hidden until it puts the phone away. That is why it asks for the permission.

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
