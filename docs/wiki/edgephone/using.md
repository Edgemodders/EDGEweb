---
title: Using the phone in the game
nav_title: Using the phone in the game
section: EDGEphone
order: 1
description: "EDGEphone on your screen: opening it, the red frame and dragging it by its edges, Pin to HUD to keep it up while you play, using it with the mouse and keys, a key to show it, and what it says when EDGEmobile is off."
reviewed: 2026-12-31
---

# Using the phone in the <span class="y">game</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

This page is about EDGEphone **on screen**, the way it shows unless you pick otherwise. For V holding the phone, see [The phone in V's hand](in-vs-hand.html).

| On this page | |
|---|---|
| [Open it](#open-it) | From REDnode's launcher |
| [The phone](#the-phone) | The frame and the screen |
| [Move it](#move-it) | Dragging by the frame |
| [Keep it on screen while you play](#keep-it-on-screen-while-you-play) | Pin to HUD |
| [Using it](#using-it) | The mouse, typing, keys |
| [A key to show it](#a-key-to-show-it) | REDnode's app keys |
| [When EDGEmobile is off](#when-edgemobile-is-off) | What it says |

## Open it

1. Make sure **EDGEmobile** and **EDGEphone** are both switched on in REDnode's Mod Manager. See [Install and set up](../edgemobile/install.html#first-start).
2. Press **F10** to open REDnode's overlay, then open **EDGEphone** from the launcher. Pin it to the launcher, so it's one click away.

The phone appears at the right of the screen. **Show the phone** in EDGEmobile's window must be **On screen**, the default.

## The phone

{% include shot.html src="/assets/shots/edgephone/using-on-screen.png" caption="EDGEphone on screen, dragged to the left by its frame" alt="Night City with REDnode's overlay open. At the left stands EDGEphone, a red phone with cut corners, showing the home screen: the district Watson, the clock, the date, and the icons of Chooms!, Night City Now and Settings." shows="The game with REDnode's overlay open and EDGEphone at the right of the screen: a phone in solid red (the game's own UI red) with cut corners at the top right and bottom left, a small speaker slot at the top, and EDGEmobile's home screen inside showing the district, the clock, the date and app icons." %}

| Part | What it is |
|---|---|
| **The frame** | Solid red, the same red as the game's own menus, with cut corners like the game's panels. It is the only part that moves the phone |
| **The screen** | EDGEmobile's OS: the same home screen and apps as your real phone, a little smaller. There is no dock in the game: the dock opens a real phone's own apps |

The screen shows the same things as your real phone: the district, the clock and date, your apps with their badges, Settings. See [The OS](../edgemobile/os.html).

## Move it

Drag the phone by its **red frame**: any of its four edges. Dragging on the screen doesn't move it; on the screen, the mouse goes to the phone's apps instead.

## Keep it on screen while you play

Normally REDnode's windows show only while the overlay is open (after **F10**). To keep the phone up during play:

1. Press **F10** and open the **Mod Manager**.
2. Find **EDGEphone** and switch **Pin to HUD** on.
3. Press **F10** again to go back to the game.

The phone stays on screen while you play, and its clock and status line keep running. While you play, the game has the mouse, so the phone takes clicks only when you open the overlay with **F10**.

You can pin EDGEphone and not EDGEmobile's window: they are separate apps, so each has its own **Pin to HUD**.

## Using it

| To | Do |
|---|---|
| Open an app | Click its icon |
| Go home | Click the bar at the bottom of the app, or press **Esc** |
| The next or previous app | Drag left or right along that bar |
| Change page on the home screen | Drag the icons sideways, or click a dot (with two pages or more) |
| Type in an app | Click into its text box and type |
| Scroll | The mouse wheel, or drag |
| Open Settings | The **Settings** icon, last on the home screen |

**Esc** goes home first, from an app or from Settings. An app that uses Esc itself, for example to close its own dialog, keeps it. Whether Esc reaches the phone or REDnode closes the overlay depends on what has the keyboard; in the scripted test on 2026-12-30, Esc in an app went home.

More on the home bar, apps kept open and themes on [The OS](../edgemobile/os.html#opening-and-switching-apps).

## A key to show it

REDnode can give any app a key of its own, which shows the app with the cursor and hides it again. Give EDGEphone one to bring the phone up quickly: in the Mod Manager, EDGEphone's **Key**, or **Key binding…** in the window's menu. See REDnode's [App keys](../rednode/overlay.html#app-keys).

This is REDnode's own feature, separate from EDGEphone's key **F6**, which takes out the phone in V's hand.

## When EDGEmobile is off

EDGEphone gets its screen from EDGEmobile. If EDGEmobile is off, or still starting, the phone says:

> EDGEphone needs EDGEmobile: switch it on in the Mod Manager.

It checks again every few seconds, and the screen comes back by itself once EDGEmobile is on. The same happens, briefly, when EDGEmobile restarts.
