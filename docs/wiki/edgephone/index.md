---
title: EDGEphone
nav_title: Overview
section: EDGEphone
order: 0
description: "EDGEphone, the phone in Cyberpunk 2077 that runs EDGEmobile's OS: on your screen or in V's hand. And the place to start building mobile apps for it, with quickstarts, coding examples and a tutorial."
reviewed: 2027-01-01
---

# EDGE<span class="y">phone</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

EDGEphone is the phone in the game. It runs [EDGEmobile](../edgemobile/)'s OS, the same home screen and apps your real phone shows, and it can appear two ways:

| | On screen | In V's hand |
|---|---|---|
| Looks like | A phone in the game's own UI red, drawn over the game at the side of your screen | A phone V takes out and holds, with EDGEphone's screen on it |
| You use it | With the mouse, while REDnode's overlay is open (**F10**) | With a key (**F6**) to take it out and put it away, and a cursor to tap its screen |
| Page | [Using the phone in the game](using.html) | [The phone in V's hand](in-vs-hand.html) |

{% include shot.html src="/assets/shots/edgephone/index-both-ways.png" caption="EDGEphone, on screen and in V's hand" alt="Two pictures of the game: on the left, EDGEphone as a red phone on the screen; on the right, first person, V holding a phone with the same home screen on its display." shows="Two pictures of the game side by side: on the left, EDGEphone's red phone at the right of the screen showing the home screen; on the right, first person, V holding a phone in the right hand with EDGEphone's home screen drawn on its display." %}

EDGEphone is also where this wiki teaches **building mobile apps**: small web apps that run on EDGEphone and on every player's real phone, with a REDnode package behind them when they need the game.

| On this page | |
|---|---|
| [For players](#for-players) | Getting it and using it |
| [For modders: building mobile apps](#for-modders-building-mobile-apps) | Where to start |
| [Status](#status) | What is built and tested |
| [In this section](#in-this-section) | Every page |

## For players

EDGEphone comes in EDGEmobile's zip: install EDGEmobile and you have both. See [Install and set up](../edgemobile/install.html). In REDnode's Mod Manager they are two apps, so you can switch, pin and place each on its own. EDGEphone needs EDGEmobile switched on.

Connecting your real phone stays in EDGEmobile's window, not in EDGEphone: see [Connecting your phone](../edgemobile/connecting.html).

## For modders: building mobile apps

A mobile app is a folder of web files: a small manifest, an HTML page, scripts, styles and an icon. It runs in a walled-off frame inside the phone and uses one library, `/mobile.js`, for everything: which screen it's on, the theme, its package on the PC, badges, sharing. If it needs the game, a normal [REDnode](../rednode/) package beside it answers its calls.

You write it once. The same app runs on EDGEphone in the game and on every player's real phone.

| If you want to | Read |
|---|---|
| See something on the phone in five minutes | [Quickstarts](quickstarts.html#hello-in-five-minutes) |
| Build a whole small app, step by step | [Tutorial: a mini phone app](tutorial.html) |
| Copy a pattern: a badge, a picture, the theme, sharing | [Coding examples](examples.html) |
| Look up a field or a call | [Reference](reference.html), and the full [guide for modders](https://edgemodders.github.io/EDGEmobile/mobile-apps.html) on EDGEmobile's docs site |
| Read a finished app | The sample **Night City Now**, in [`samples/night-city-now/`](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/night-city-now) |

You need to know a little HTML and JavaScript. For the package side, REDnode's [Making mods and apps](../rednode/making-mods.html) is the place to learn REDnode itself.

## Status

**0.2.2, with EDGEmobile 0.2.2, not released (2026-12-31).** EDGEphone asks for REDnode 0.105.1 or later and EDGEmobile 0.2.1 or later; immersive mode and the key on screen need REDnode 0.107.4.

| Part | Built | Tested |
|---|---|---|
| The phone on screen: the red frame, dragging it by its edges, Pin to HUD, clicks and typing on its screen | Yes | Passed in the game (October and November 2026) |
| The home bar, apps kept open, Esc | Yes (0.2.0) | Passed in the game by a scripted run (2026-12-30) |
| The phone in V's hand, taken out from EDGEmobile's window, its screen on the phone, the screen's place | Yes (0.2.0) | Passed by scripted runs in the game (2026-12-28 and 29), with a woman V |
| The key **F6**, tapping the screen in V's hand in immersive mode, Esc to put it away | Yes (0.2.2, 2026-12-31) | **Passed** in the game on 2026-12-31, but for taps landing exactly where you click and the key on screen |
| A man V | No | V's animations are for a woman V so far |
| Mobile apps: the manifest, the frame, `/mobile.js`, the bridge to a package | Yes | The parts from 0.1.0 passed in the game and on Android (2026-11-10). `dial`, `message`, `open` and the `visible` event (0.2.0) passed checks outside the game in a browser; `open` and `visible` also as part of the in-game run. `share` passed on Android with another app (2026-11-21) |

## In this section

Using the phone:

| Page | |
|---|---|
| [Using the phone in the game](using.html) | The frame, dragging, Pin to HUD, the mouse and keys |
| [The phone in V's hand](in-vs-hand.html) | Taking it out, the key, tapping its screen, the screen's place |

Building apps:

| Page | |
|---|---|
| [Quickstarts](quickstarts.html) | Hello in five minutes; an app with a package; reading the game |
| [Coding examples](examples.html) | Short patterns for each part of the library |
| [Tutorial: a mini phone app](tutorial.html) | Street Log, step by step, ending in a zip you can share |
| [Reference](reference.html) | The manifest, the library, the package's side, the rules, in brief |
| [Troubleshooting](troubleshooting.html) | For players and for modders |
