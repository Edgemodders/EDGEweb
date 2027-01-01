---
title: EDGEmobile
nav_title: Overview
section: EDGEmobile
order: 0
description: "EDGEmobile, a phone for Cyberpunk 2077 that shows in the game and on your real phone: what it is, what it's for, how it fits EDGE, where it stands, and every page in this section."
reviewed: 2027-01-01
---

# EDGE<span class="y">mobile</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

EDGEmobile is a phone operating system for Cyberpunk 2077. One phone, with Night City's clock, its own home screen and its own apps, shows in two places at once:

- **In the game**, as a phone drawn over the game. That part is [EDGEphone](../edgephone/), which comes with EDGEmobile. It can sit on your screen, or V can take it out and hold it.
- **On your real phone**, as a web app you open by scanning a QR code in the game, and can add to your phone's home screen like any other app.

Both screens show the same phone, kept on your PC: the same apps, the same theme, the same news on the icons. You don't need to code to use it, and you need no account anywhere.

{% include shot.html src="/assets/shots/edgemobile/index-two-screens.png" caption="One phone on two screens" shows="Side by side: the game with EDGEphone's red phone at the right of the screen showing the home screen (district, clock, date, app icons), and a real Android phone showing the same home screen, with the dock (Phone, Messages, Camera, Browser) at the bottom." %}

**New here?** Read this page, then [Install and set up](install.html), then [connect your phone](connecting.html). Allow about fifteen minutes.

| On this page | |
|---|---|
| [What it's for](#what-its-for) | A phone for Night City, in your hand and in V's |
| [What it does](#what-it-does) | The features, each with its page |
| [Words you'll meet](#words-youll-meet) | Pairing, the loader, mobile app and the rest |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs and what builds on it |
| [Status](#status) | What is built, what was tested, what is not |
| [In this section](#in-this-section) | Every page |

## What it's for

Cyberpunk 2077 has a phone, but it belongs to the game: you can't add apps to it, and it lives only on your monitor. EDGEmobile is a phone that modders can build apps for, and that players can carry in their pocket.

- **For players**, it is a second screen for the game. Glance at your real phone and see where V is and what time it is in Night City, with apps that other modders make.
- **For modders**, it is a platform. A mobile app is a small web page with, if it needs the game, a REDnode package behind it. Write it once, and it runs on the phone in the game and on every player's real phone. See [EDGEphone](../edgephone/) for building apps.

## What it does

| You can | Where |
|---|---|
| **Connect your real phone** by scanning a QR code in the game and pressing **Allow** | [Connecting your phone](connecting.html) |
| **Come back after a restart** with one scan, and no new Allow | [Connecting your phone](connecting.html#after-the-game-restarts) |
| **Add it to your phone's home screen**, with its own icon and **Scan the code** on that icon | [Installing on your phone](installing-on-phone.html) |
| **Use the home screen**: Night City's clock and date, the district and the rain, app icons with badges, pages of apps | [The OS](os.html#the-home-screen) |
| **Open and switch apps**: tap an icon, swipe along the bar at the bottom for the next app, tap the bar for home | [The OS](os.html#opening-and-switching-apps) |
| **Use your phone's own dialer, messages, camera and browser** from the dock | [The OS](os.html#the-dock) |
| **Pick a theme**, Night City or Edgemodders, for both screens at once | [The OS](os.html#themes) |
| **Install mobile apps** that other modders make | [Mobile apps](mobile-apps.html) |
| **See the phone in the game**, on screen or in V's hand | [EDGEphone](../edgephone/using.html) |
| **Disconnect a phone** at any time | [Connecting your phone](connecting.html#paired-phones-and-disconnect) |

## Words you'll meet

| Word | Means |
|---|---|
| **EDGEmobile** | The phone's operating system and the server behind it, on your PC. In the game it has one window, **EDGEmobile // Connect a phone**, where you connect phones and choose how the phone in the game shows |
| **EDGEphone** | The phone in the game: a red phone on your screen, or the phone in V's hand. It comes with EDGEmobile. See [EDGEphone](../edgephone/) |
| **The shell** | The phone's software itself: the home screen, Settings, and the frame apps open in. The same shell runs on both screens |
| **The tunnel** | A free Cloudflare quick tunnel that gives your PC a private web address your phone can reach. Only a phone with the QR code's one-time key, that you allowed at the PC, gets in. See [How it works](how-it-works.html) |
| **Pairing** | Introducing a new phone to your game: it scans the QR code, shows a six-digit pairing code, and you press **Allow** in the game after checking the code matches |
| **Paired phone** | A phone you allowed once. It comes back by proving who it is with a key of its own, with no new Allow |
| **The loader** | A small, fixed web page at `https://mobile.edgemodders.ai/` that your phone opens from the QR code. It keeps your phone's key and shows your PC's phone page full screen. It is what you add to your home screen |
| **Mobile app** | An app for the phone, made by a modder. It shows as an icon on the home screen of both screens |
| **The home bar** | The strip at the bottom of an open app: tap it or swipe up for home, swipe along it for the next app |

## How it fits into EDGE

| It needs | For |
|---|---|
| [REDnode](../rednode/) in the game | EDGEmobile and EDGEphone are REDnode apps. REDnode runs EDGEmobile's server, draws EDGEphone over the game, and lets apps read the game |
| [EDGEdeck](../edgedeck/), Vortex or your hands, any one | Putting the files into the game folder |
| An internet connection, on the PC and the phone | The tunnel your phone reaches the PC through. The phone and the PC need not be on the same network |

What builds on it:

| | |
|---|---|
| [EDGEphone](../edgephone/) | The phone in the game, and the guide to building mobile apps |
| Mobile apps | Apps by other modders. The sample app **Night City Now** is in EDGEmobile's repository; see [Mobile apps](mobile-apps.html#the-sample-app-night-city-now) |

## Status

**EDGEmobile and EDGEphone 0.2.2, not released (2026-12-31).** Both are built in EDGEmobile's repository and tried in the game on game 2.51 and on an Android phone. Their first release waits for the remaining tests below, this wiki, a Nexus Mods page and the owner's go.

| Part | Built | Tested |
|---|---|---|
| Connecting a phone: the tunnel, the QR code, the pairing code with **Allow** and **Deny**, paired phones coming back by their own key, **Disconnect** | Yes | Passed in the game and on the developer's Android phone (2026-10-29) |
| The home screen, the dock on a real phone, Settings with the two themes, the phone in the game | Yes | Passed in the game and on Android (2026-10-30) |
| Mobile apps: icons, badges, the walled-off frame apps run in, apps talking to their package on the PC | Yes | Passed in the game and on Android (2026-11-10) |
| The home bar, apps kept open, Esc, badges for news | Yes (0.2.0) | In the game: passed by a scripted run (2026-12-30). On a real phone: not run yet. Whether the switch between apps *feels* right is still the owner's to judge |
| Home screen pages with dots, for more than 15 apps | Yes (0.2.0) | Checked outside the game only, in a browser |
| The installed app: the full-size Android icon, **Scan the code** on the icon, **Not now** kept two weeks, the iPhone hint | Yes (2026-12-21) | Checked outside the game in a browser. The test on Android is ready and not run yet. The older parts (installing, **Scan the code** inside the app, "Can't reach your game") passed on Android in October |
| The phone in V's hand: taking it out and putting it away from EDGEmobile's window, its screen on the phone | Yes (0.2.0) | Passed by scripted runs in the game (2026-12-28 and 29), with a woman V |
| The key **F6** and tapping the screen in V's hand | Yes (0.2.2, 2026-12-31) | **Passed** in the game on 2026-12-31, but for taps landing exactly and the key on screen |
| iPhones | | **Not tested.** Nobody has tried EDGEmobile on an iPhone. How Safari treats the installed app is unknown |

"A scripted run" means a Claude session pressed the buttons in the developer's running game and judged the result from pictures. The full record is in EDGEmobile's [design document](https://edgemodders.github.io/EDGEmobile/design.html), under each phase's test.

## In this section

Start here:

| Page | |
|---|---|
| [Install and set up](install.html) | What you need, the files and where they go, the first start |
| [How it works](how-it-works.html) | Your PC as the phone's server, the two screens, the private web address, the loader |
| [Connecting your phone](connecting.html) | The QR code, the pairing code, Allow, coming back after a restart, Disconnect |
| [Installing on your phone](installing-on-phone.html) | Adding it to your phone's home screen, and opening it each day |

Everyday use:

| Page | |
|---|---|
| [The OS](os.html) | The home screen, the dock, apps, the home bar, themes |
| [Mobile apps](mobile-apps.html) | Finding, installing and removing apps, and what they may and may not do |

Reference:

| Page | |
|---|---|
| [Settings](settings.html) | Every setting, on the phone and in EDGEmobile's window |
| [Privacy and security](security.html) | What a phone can reach, what stays on your PC, what Cloudflare sees |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

For the phone in the game and for building apps, see [EDGEphone](../edgephone/).

## Reference

- [EDGEmobile's docs site](https://edgemodders.github.io/EDGEmobile/), with the [design document](https://edgemodders.github.io/EDGEmobile/design.html) for developers
- [Mobile apps](https://edgemodders.github.io/EDGEmobile/mobile-apps.html), the guide for modders
- [Changelog](https://github.com/Edgemodders/EDGEmobile/blob/main/docs/changelog.md)
- [Source and issues](https://github.com/Edgemodders/EDGEmobile)
