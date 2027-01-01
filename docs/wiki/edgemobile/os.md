---
title: The OS
nav_title: The OS
section: EDGEmobile
order: 5
description: "EDGEmobile's phone OS on both screens: the home screen with Night City's clock, date, district and rain, the app icons, pages and badges, the dock on a real phone, opening apps, the home bar, apps kept open, Esc, Settings and the two themes."
reviewed: 2026-12-31
---

# The <span class="y">OS</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

The OS is the phone's own software: the home screen, Settings, and the frame each app opens in. It is the same on your real phone and on the phone in the game, with one difference: only the real phone has the dock.

| On this page | |
|---|---|
| [The home screen](#the-home-screen) | The status line, the clock, the apps |
| [The dock](#the-dock) | Your phone's own dialer, messages, camera and browser |
| [Opening and switching apps](#opening-and-switching-apps) | The home bar, apps kept open, Esc |
| [Settings](#settings) | What is in it |
| [Themes](#themes) | Night City and Edgemodders |
| [When the game is away](#when-the-game-is-away) | No signal, lost connection |

## The home screen

{% include shot.html src="/assets/shots/edgemobile/os-home.png" caption="The home screen" shows="EDGEmobile's home screen on a real phone in the Night City theme: the status line 'WATSON · LIGHT RAIN' in small cyan type, the clock in large type, a short red rule, the date such as 'Friday, 4 April 2077', a row of app icons (Night City Now and Settings), and the dock with four buttons at the bottom." %}

From the top:

| Part | Shows |
|---|---|
| **The status line** | The district V is in, and the rain when it rains: "Watson · Light rain". Only what the game itself knows: there is no temperature, since the game has none, and the named weathers (fog, smog, sandstorm) can't be read, so only rain shows. District names are in the game's language |
| **The clock** | Night City's time, from the game, in 24-hour time |
| **The date** | The game has no calendar date. EDGEmobile counts from 1 January 2077, the first day of the playthrough, and adds the game's days, so the date turns with Night City's nights |
| **The apps** | An icon for each mobile app you installed, then **Settings**. Each icon is the app's picture with its name below. A small number in the corner is the app's **badge**: something new in it |
| **The page dots** | With more apps than fit, the icons go on further pages. Four rows of four fit on a page. Swipe sideways to change page (drag with the mouse in the game), or tap a dot. The dots show only when there are two pages or more |
| **The dock** | On a real phone only. See [below](#the-dock) |

With no apps installed, the home screen holds only **Settings**, and says "Mobile apps you install show here." That is what every player sees first. See [Mobile apps](mobile-apps.html) to get some.

## The dock

The four buttons at the bottom of the home screen on your real phone open your phone's own apps. They do nothing in the game: the phone in the game has no dock.

| Button | On your real phone |
|---|---|
| **Phone** | Your phone's dialer |
| **Messages** | Your phone's messaging app |
| **Camera** | Your phone's camera. The photo stays on your phone: "Photo taken. Nothing was sent to the game." |
| **Browser** | A new browser tab |

Passed on an Android phone in October 2026.

## Opening and switching apps

**Tap an icon** to open its app. It fills the screen, with a thin bar at the bottom: the **home bar**.

| Do this on the home bar | Real phone | In the game | Does |
|---|---|---|---|
| Tap it, or swipe up from it | Thumb | Click it | Back to the home screen |
| Swipe left along it | Thumb | Drag left with the mouse | The next app, in home screen order. After the last, the first |
| Swipe right along it | Thumb | Drag right | The previous app |
| Arrow keys, with the bar focused | | **←** and **→** | The previous and next app |

The swipes work on the bar only, so an app that scrolls sideways (a gallery, a map) still scrolls as it should.

{% include shot.html src="/assets/shots/edgemobile/os-home-bar.png" alt="EDGEphone in the game with the sample app Night City Now open, and a thin bar at the very bottom of its screen" caption="An open app and its home bar, here on EDGEphone in the game" shows="EDGEphone with the sample app Night City Now open full screen, and the thin home bar at the very bottom of the screen, under the app." %}

**Apps stay open.** Going home, or to another app, doesn't close an app: it keeps running behind, and comes back exactly as you left it, scrolled to the same place, with no loading. The phone keeps up to **three** apps open. Open a fourth, and the one you used longest ago closes; it starts afresh next time.

**Esc goes home.** On the phone in the game, Esc takes you from an app or from Settings back to the home screen. An app that needs Esc for itself, for example to close its own dialog, keeps it. On the home screen of the phone in V's hand, Esc puts the phone away: see [EDGEphone](../edgephone/in-vs-hand.html#tapping-its-screen).

Status: the home bar, apps kept open and Esc passed in the game by a scripted run on 2026-12-30. On a real phone they are not tested yet. Pages with dots were checked outside the game only.

## Settings

**Settings** is the last icon on the home screen. It has one choice for now, **Theme**, which applies to both screens. The **‹** at the top goes back, as does Esc.

The rest of EDGEmobile's settings are in its window in the game: see [Settings](settings.html).

## Themes

| Theme | Looks |
|---|---|
| **Night City** (the default) | The look of Night City's own phones: red titles, cyan for what you can tap, yellow for attention, on near-black |
| **Edgemodders** | The Edgemodders house style: yellow titles, cyan for what you can tap, red for attention, a fine cyan grid behind, and corner brackets round the clock |

{% include shot.html src="/assets/shots/edgemobile/os-themes.png" alt="Settings on EDGEphone: the Theme panel, marked both screens, with Night City selected and Edgemodders below it" caption="Settings, with the two themes, here on EDGEphone in the game" shows="Settings on EDGEphone: the Theme panel marked 'both screens', with Night City (red, cyan and yellow swatches, 'Red titles, cyan selection. The default.') and Edgemodders (yellow, cyan and green swatches) as two choices, Night City selected." %}

The theme is kept on your PC. Change it on either screen and every connected screen switches at once, apps included: apps that use the phone's own colours follow the theme.

## When the game is away

| You see | Means |
|---|---|
| The clock dimmed, "No signal from Night City" | The game is at the main menu, or loading. The clock shows the last time it read. It comes back as soon as V is in the world |
| "Lost the connection to your game. Trying again in 1 s…" | On a real phone: the tunnel stopped or the network dropped. It tries again by itself, waiting a little longer each time, up to 10 seconds |
| "Can't reach your game" | The installed app found no game at the address it knows. See [Installing on your phone](installing-on-phone.html#cant-reach-your-game) |
