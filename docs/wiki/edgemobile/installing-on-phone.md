---
title: Installing EDGEmobile on your phone
nav_title: Installing on your phone
section: EDGEmobile
order: 4
description: "Add EDGEmobile to your phone's home screen as an app: the offer to install, Install app in Chrome, the icon and its Scan shortcut, opening it each day, Can't reach your game, iPhones, and removing it."
reviewed: 2026-12-31
---

# Installing on your <span class="y">phone</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

After you [connect your phone](connecting.html) the first time, you can add EDGEmobile to its home screen. It then opens like any app: full screen, with its own icon, and without the browser's address bar. Nothing comes from an app store. What you install is the [loader](how-it-works.html#the-loader), the small page at `https://mobile.edgemodders.ai/`, which shows your PC's phone page inside it.

| On this page | |
|---|---|
| [Install it](#install-it) | The offer, or the browser's menu |
| [Opening it each day](#opening-it-each-day) | Same session, new session, the Scan shortcut |
| [Can't reach your game](#cant-reach-your-game) | What the app shows when the game is off |
| [On an iPhone](#on-an-iphone) | Not tested yet |
| [Removing it](#removing-it) | And forgetting the phone for good |

Status: installing, opening the installed app and **Scan the code** inside it passed on the developer's Android phone in October 2026. The full-size Android icon, **Scan** on the icon, **Not now** being kept, and the iPhone hint were built on 2026-12-21 and checked outside the game in a browser; their test on Android is ready and not run yet.

## Install it

**From the offer.** Once your phone is connected in Chrome on Android, a panel at the top of the screen asks "Add EDGEmobile to your home screen?":

| Button | Does |
|---|---|
| **Install** | Opens the browser's own install question. Say yes, and EDGEmobile's icon is on your home screen |
| **Not now** | Hides the offer for two weeks. It comes back after that, until you install |

**From the browser's menu.** In Chrome, open the menu (**⋮**) and pick **Install app** (on some phones, **Add to Home screen**), then **Install**.

{% include shot.html src="/assets/shots/edgemobile/installing-offer.png" caption="The offer to install, on a real phone" shows="An Android phone in Chrome showing EDGEmobile's home screen, with the panel 'Add EDGEmobile to your home screen?' at the top of the screen and its Install and Not now buttons, the phone's dock still clear at the bottom." %}

On Android the icon fills the phone's icon shape: a dark square with **EM** in the middle, not a small icon on a white circle.

{% include shot.html src="/assets/shots/edgemobile/installing-icon.png" caption="The installed icon" shows="An Android home screen with EDGEmobile's installed icon among other apps: the dark ground filling the phone's icon shape to its edge, EM in the middle, the label EDGEmobile below." %}

## Opening it each day

| When | Open the app and |
|---|---|
| The game is running with the same tunnel as before | You're in, with no scan |
| The game started again since (a new tunnel address) | It says "Can't reach your game". Press **Scan the code** and point the camera at the game's QR code. You're in, with no Allow |
| You want to go straight to the camera | **Hold the icon** on your home screen and pick **Scan**. The camera opens at once, where the phone has Chrome's barcode reader; elsewhere the app opens as usual |

**Cancel** on the camera tries the game the phone knows, in case it is still there.

Scanning with the phone's ordinary camera app works too. It opens the page in Chrome rather than in the installed app, but the two share the same key, so the installed app is in afterwards as well.

{% include shot.html src="/assets/shots/edgemobile/installing-scan-shortcut.png" caption="Scan, on the icon" shows="An Android home screen with EDGEmobile's icon held down and its small menu open, showing the Scan shortcut." %}

## Can't reach your game

When the app opens, it shows "Connecting to your game…" for a moment. If the game isn't there, it shows:

> **Can't reach your game.** Is the game running, with EDGEmobile's tunnel started? Each time the game starts, its address is new: scan the QR code it shows again.

with **Scan the code** and **Try again**. This also shows with no internet at all: the app opens from its own copy on the phone and says it can't reach the game, rather than showing the browser's broken page.

| You see | It usually means |
|---|---|
| "Can't reach your game" right after a game restart | Normal: scan the new code |
| "Can't reach your game" with the game running | The tunnel is stopped: press **Start** in EDGEmobile's window. Or the phone has no internet |
| **Connect to your game**: "In Cyberpunk 2077, open EDGEmobile and scan the QR code it shows." | The app knows no game yet. Press **Scan the code** |
| **Not connected** | The PC doesn't know this phone: it was disconnected, or the pairing was denied or ran out. Scan a fresh code and pair again, with **Allow** |

More in [Troubleshooting](troubleshooting.html#on-the-phone).

## On an iPhone

**Not tested.** Nobody has tried EDGEmobile on an iPhone yet. What is built for it:

- Safari has no install button for a page, so outside the installed app the page says how: "To add EDGEmobile to your home screen, tap Share, then Add to Home Screen", with **OK**, which hides the hint for two weeks.
- An iPhone icon, so the home screen shows EDGEmobile's own picture.

Unknown until someone tries: whether an installed app on an iPhone shows your PC's page inside the loader as Android does, and whether **Scan the code** inside the app can use the camera. Scanning with the iPhone's camera app should still work in Safari. If you try it, please [tell us what happened](https://github.com/Edgemodders/EDGEmobile/issues).

## Removing it

Remove the EDGEmobile app like any other: hold its icon and pick **Uninstall** or **Remove**.

That removes the icon, but your phone may keep the loader's key in the browser, and your PC still lists the phone as paired. To forget the phone for good, also press **Disconnect** beside it in EDGEmobile's window: that drops its key from your PC, so it can never come back without a new pairing. See [Paired phones and Disconnect](connecting.html#paired-phones-and-disconnect).
