---
title: Troubleshooting EDGEphone
nav_title: Troubleshooting
section: EDGEphone
order: 7
description: "What to do when EDGEphone says it needs EDGEmobile, doesn't take clicks, the phone in V's hand doesn't come out or shows no screen, the key F6 does nothing, and, for modders, when an app's icon is missing, its page is blank, a call fails, news doesn't arrive or a change doesn't show."
reviewed: 2027-01-01
---

# Troubleshooting <span class="y">EDGEphone</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release. Some of what follows is what should help, not what has been seen to help; where so, it says.

Find what you see in the left column. For connecting a real phone, see [EDGEmobile's troubleshooting](../edgemobile/troubleshooting.html).

| Where are you stuck? | |
|---|---|
| [The phone on screen](#the-phone-on-screen) | It doesn't show, doesn't take clicks, says it needs EDGEmobile |
| [The phone in V's hand](#the-phone-in-vs-hand) | It doesn't come out, no screen, no cursor, F6 does nothing |
| [Building apps](#building-apps) | Icons, blank pages, failed calls, news, changes that don't show |
| [Anything else](#anything-else) | Logs, and where to ask |

## The phone on screen

| You see | Do this |
|---|---|
| "EDGEphone needs EDGEmobile: switch it on in the Mod Manager." | Switch **EDGEmobile** on in the Mod Manager. If it is on, it may still be starting: wait a few seconds, EDGEphone checks again by itself |
| "Starting…" for a long time | EDGEphone waits for EDGEmobile's answer. If EDGEmobile's window shows a red line such as "The web server could not start on port …", see [EDGEmobile's troubleshooting](../edgemobile/troubleshooting.html#starting-the-tunnel) |
| The phone disappears when you close the overlay | Normal for REDnode windows. Switch on **Pin to HUD** for EDGEphone in the Mod Manager. See [Keep it on screen](using.html#keep-it-on-screen-while-you-play) |
| The pinned phone doesn't take clicks while you play | Normal: while you play, the game has the mouse. Press **F10**, use the phone, press **F10** again |
| Clicks on the phone's screen do nothing at all | Update REDnode: EDGEphone asks for 0.105.1 or later |
| Dragging on the screen doesn't move the phone | Normal: drag it by the red frame, any of its four edges |
| The screen shows no district or time, "No signal from Night City" | The game is at the main menu or loading. Load a save |
| No dock in the game | Normal: the dock opens a real phone's own apps |
| Esc closes REDnode's overlay instead of going home | The keyboard was probably with REDnode, not the phone. Click on the phone's screen first, then press Esc (should help; in the test in the game, Esc in an app went home) |
| The phone shows the screen alone, with no red frame | **Show the phone** in EDGEmobile's window is set to **In V's hand**. Set it to **On screen** |

## The phone in V's hand

| You see | Do this |
|---|---|
| **Take out the phone** does nothing, and the status line says "load a save first: V is not in the world" | Load a save, then try again |
| The status line says "V did not take the phone out: …" | The animation couldn't start. Check that `archive/pc/mod/EDGEphone.archive` is in the game folder: the game loads archives only when it starts, so restart the game after installing. If it is there, send the line with an [issue](https://github.com/Edgemodders/EDGEmobile/issues) |
| V takes the phone out but no screen shows on it | EDGEphone's window must be open: open EDGEphone and switch on its **Pin to HUD**. Also check EDGEphone is switched on |
| The screen is turned, flipped, too big or beside the phone's display | Open **The screen's place on the phone** in EDGEmobile's window and move the sliders, or press **Back to the measured place**. See [The screen's place](in-vs-hand.html#the-screens-place-on-the-phone) |
| **F6** does nothing | The key works only with **Show the phone** set to **In V's hand**, the overlay closed, a save loaded and no menu open. Check the key in EDGEmobile's window: it says which key it is, or why there is none (for example, another app has F6). Change it in the Mod Manager, in EDGEphone's details under **Keys EDGEphone listens for while you play**, the row **Take out or put away the phone in V's hand** (not **Key ... Set a key** above it, which is REDnode's key for opening EDGEphone's window). Not run in the game yet |
| No cursor once the phone is out | Allow EDGEphone's **immersive mode** in the Mod Manager (EDGEphone, **Permissions**; REDnode 0.107.4 or later), or its **solo mode** with an older REDnode. EDGEmobile's window says which. Not run in the game yet |
| Taps on the phone's screen don't reach an app | Not tested in the game yet. Try tapping the home screen's icons first, and please [report](https://github.com/Edgemodders/EDGEmobile/issues) what happens |
| Other apps' windows vanish while V holds the phone | That is immersive mode (or solo mode), which comes with the cursor. They come back when the phone is put away |
| Taps land beside where you click | Switch on **Show where taps land** in EDGEmobile's window and see where the rings fall; please [report](https://github.com/Edgemodders/EDGEmobile/issues) which way and how far. Being looked into |
| The cursor went, but the phone is still out | You pressed **F10** or clicked away, which gives the mouse back. Press **F6** to put the phone away |
| A man V | Not supported yet: V's animations are made for a woman V. Use **On screen** |
| V can't draw a weapon or turn the view | Normal while V holds the phone. Put it away |

## Building apps

| You see | Do this |
|---|---|
| The app's icon doesn't show | Check `red4ext/plugins/REDnode/mobile-apps/<id>/mobile-app.json`: `id` must be the folder's name (lowercase letters, digits, `-`), `name` must be there, and the `entry` page (default `index.html`) must exist. The Mod log names the problem in a line starting `Mobile apps:`. A JSON mistake, such as a trailing comma, shows there too |
| The icon is blank | `icon` names a file that isn't there, or isn't a picture the phone can show. Use SVG, PNG or WebP, 64 × 64 |
| The page is blank or unstyled | A script written inside the HTML doesn't run: move it into a `.js` file. A file with a space or another unusual character in its name isn't served: use letters, digits, `-`, `_`, `.` and `/`. Open REDnode's [window debugger](../rednode/debugging.html#the-window-debugger) on EDGEphone to see the errors |
| `fetch` fails, even for a file in your own folder | Apps can fetch nothing. Put data in a script file, or ask your package with `mobile.call` |
| `localStorage` throws an error | A sandboxed app has no storage that lasts. Keep data in your package, on the PC |
| `alert`, `confirm` or a link that opens a new window does nothing | The sandbox doesn't allow them. Draw your own dialog |
| A call fails with "… has no package on the PC." | Add `"package": "<id>"` to `mobile-app.json` |
| A call fails, saying the package is off, or with "… needs its REDnode package switched on in the Mod Manager." | Switch the package on in the Mod Manager |
| A call fails with your package's own error | Read it: it is what your `mobile` function threw. "Only EDGEmobile may call" means the check on `service.caller()` failed, for example because you called your service from another package to test it |
| A call fails with "Not a call." | The call's name must start with a letter and use only letters, digits, `_` and `-` |
| A call fails after 15 seconds | Your package took too long. Answer at once, do the slow work after, and send the result as news with `service.emit` |
| News from the package doesn't arrive | The screen must have the app open: shown, or kept open behind another app. Check the event name is the same in `service.emit` and `mobile.on`. After your package restarts (Hot reload), news may need the app to make one call first before it flows again (not tried) |
| A badge doesn't show | Send `{ event: 'badge', data: { count } }` with a number above 0. After EDGEmobile restarts, badges start empty |
| A picture from the package is `null` | `{ $media }` must name a picture file inside your package's own data folder (`pkg.dataDir`), with a path relative to it |
| Esc goes home even though your dialog handles it | Listen on `document`, not `window`, and call `preventDefault()`. See [Keeping Esc](examples.html#keeping-esc) |
| A change to the app's files doesn't show | The phone keeps open apps as they were. On a real phone, close the EDGEmobile app or tab and open it again. In the game, switch EDGEphone off and on in the Mod Manager and open it again (should work; not tried as a working loop) |
| A change to the package doesn't take | Switch **Hot reload** on in REDnode's launcher settings, or switch the package off and on in the Mod Manager |
| `share`, `dial` or `message` fails in the game | Normal: they work on a real phone only. Hide those buttons when `mobile.screen` is `'game'`, or when `mobile.canShare` is false |
| `share` fails with "Tap Share again: the phone allows sharing only right after a tap." | Call `mobile.share` straight from the tap's handler. Slow work before it, such as drawing a big picture, can use up the phone's allowance: draw the picture first, then share on the tap |

## Anything else

| Look at | Where |
|---|---|
| EDGEphone's and EDGEmobile's lines | REDnode's [Mod log](../rednode/debugging.html#the-mod-log) in the game, or `red4ext\logs\rednode-mods.log`: the lines with `[edgephone]` or `[edgemobile]` |
| Your app's own errors | REDnode's [window debugger](../rednode/debugging.html#the-window-debugger) on EDGEphone. Your app is a frame inside EDGEphone's page: pick it in the Console's list of frames to see its messages. On a real Android phone, Chrome's remote debugging on a PC shows the same |
| Your package's errors | The Mod log, with your package's id |
| Where to report or ask | [EDGEmobile's issues](https://github.com/Edgemodders/EDGEmobile/issues) on GitHub, or the EDGEmodders [Discord](https://discord.gg/63qP3Erw43) |
