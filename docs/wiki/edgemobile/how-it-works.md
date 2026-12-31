---
title: How EDGEmobile works
nav_title: How it works
section: EDGEmobile
order: 2
description: "How EDGEmobile works: your PC as the phone's server, one phone on two screens, the private web address your phone reaches the game through and the two conditions that keep others out, the loader, and what happens when the game restarts."
reviewed: 2026-12-31
---

# How EDGEmobile <span class="y">works</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

You don't need this page to use EDGEmobile. It explains what happens behind the screens, so the rest of the section makes sense, and so you can judge for yourself what it does with your PC.

| On this page | |
|---|---|
| [Your PC is the phone's server](#your-pc-is-the-phones-server) | Everything comes from the game's own PC |
| [One phone, two screens](#one-phone-two-screens) | What is shared and what is not |
| [Reaching your PC from your phone](#reaching-your-pc-from-your-phone) | The tunnel, and the two conditions |
| [The loader](#the-loader) | The small fixed page your phone keeps |
| [When the game restarts](#when-the-game-restarts) | A new address, one scan |
| [Apps and their packages](#apps-and-their-packages) | How an app reaches the game |

## Your PC is the phone's server

EDGEmobile is a REDnode app with a Node mod: a small program REDnode runs beside the game. It starts a web server on your PC that serves the phone's software (the **shell**), the mobile apps you installed, and live news from the game: Night City's time, the district V is in, and whether it rains.

The server listens on `127.0.0.1` only, the address that means "this PC". Nothing on your home network can reach it directly.

Everything a phone shows comes from that server. So the phone always runs the version of EDGEmobile you installed, with the apps you installed, and the game's data comes straight from the game.

## One phone, two screens

The same shell runs in two places:

| | The phone in the game | Your real phone |
|---|---|---|
| Is | [EDGEphone](../edgephone/), a REDnode window drawn over the game, or the phone in V's hand | A web page in your phone's browser, or the installed app |
| Reaches the server | Directly, on your PC (`127.0.0.1`) | Through the tunnel: a private web address only your paired phones can use |
| Signs in with | A session EDGEmobile gives EDGEphone, which works only on your PC | The phone's own key, after you allowed it once |
| Has the dock | No | Yes: your phone's dialer, messages, camera and browser |

What the two share, because it is kept on your PC:

- the installed apps and the badges on their icons;
- the theme: change it on one screen and the other follows at once;
- each app's data, which its package keeps on your PC.

What they don't share: where you are. Opening an app on your real phone doesn't open it in the game. Each screen moves around on its own, like two phones signed in to the same account.

{% include shot.html src="/assets/shots/edgemobile/how-it-works-theme-both.png" caption="One theme on both screens" shows="The game with EDGEphone's phone and a real Android phone side by side, both showing the home screen in the yellow Edgemodders theme with the grid behind, a moment after the theme was changed on the real phone." %}

## Reaching your PC from your phone

Your phone may be on mobile data or another network, and your PC sits behind your router. To join them without any setup on your router, EDGEmobile starts a free **Cloudflare quick tunnel**. Cloudflare's program, `cloudflared`, runs on your PC and gives it a private web address, such as `https://some-random-words.trycloudflare.com`. Your phone reaches the game through that address from anywhere.

**The address alone lets no one in.** A phone gets in only when both of these are true:

| Condition | How it is checked | What it stops |
|---|---|---|
| **1. It has the QR code's link, with its one-time key** | The key is 128 random bits, carried in the QR code's link. It works once, and only for about a minute | Anyone who finds or guesses the address, and anyone who tries keys: 128 bits cannot be guessed. An old QR code from a screenshot or a stream has already run out |
| **2. You allowed it at the PC** | The game shows the phone's six-digit pairing code with **Allow** and **Deny**. Nothing happens until you press Allow | A phone that got a valid link anyway, for example a viewer who saw your QR code on a stream and scanned it first: you see a code that doesn't match your phone, and press Deny |

Neither is enough alone. A valid link without your Allow waits until it runs out. Your Allow can only go to a phone that brought a valid link.

Once paired, a phone comes back by **signing a fresh challenge from your PC with a key of its own**, which its browser keeps and will not give out. Your PC keeps only each phone's *public* key, which lets no one in. So a paired phone needs no new QR key and no new Allow, and a copy of the file of paired phones is useless to anyone else.

Before a phone is in, the address serves only files that are code: the phone's own software, the pairing screen, and the pages of the mobile apps you installed. They hold no game data and no secrets. The one way to the game is the phone's live connection, and only a phone with a valid key and your Allow, or a paired phone's signature, gets it. Any other request gets the same short refusal, with no hint of what was wrong, and nothing reaches the game.

The tunnel runs only while you want it: **Start** and **Stop the tunnel** in EDGEmobile's window, and it ends when the game does. [Privacy and security](security.html) has the rest of the rules, and what Cloudflare can see.

{% include shot.html src="/assets/shots/edgemobile/how-it-works-qr.png" caption="The tunnel running, with a QR code" shows="EDGEmobile's window in the game with the tunnel started: the QR code, the line 'Scan this with your phone's camera, or with Scan the code in the installed EDGEmobile app', the countdown line, the trycloudflare.com address in small type, and Stop the tunnel." %}

## The loader

When your phone scans the QR code, it doesn't open your PC's address directly. It opens the **loader**, a small web page at `https://mobile.edgemodders.ai/`. The loader:

- reads your PC's address and the one-time key from the QR code's link. They are written after a `#` in the link, a part that never leaves your phone, so the loader's own web server never sees them;
- shows your PC's phone page full screen, inside itself;
- keeps your phone's signing key, on its own address, apart from every other website;
- signs your PC's challenge, and only for the page it is showing, naming that page's address. A page somewhere else gets nothing it could use at your PC;
- is what you add to your phone's home screen. Its address never changes, so the installed app keeps working when your PC's address changes.

The loader holds no game data and almost never changes. Everything that matters still comes from your PC.

## When the game restarts

A quick tunnel gets a new random address each time it starts, so after you restart the game your phone has to find the PC again. A paired phone does this with **one scan** of the new QR code, with its camera or with **Scan the code** in the installed app, and is back at once: no pairing code, no Allow. See [Connecting your phone](connecting.html#after-the-game-restarts).

If REDnode only restarts EDGEmobile while the game runs (for example with REDnode's hot reload, a developer setting), the tunnel keeps its address and phones reconnect by themselves.

A fixed address that survives restarts would need a Cloudflare account for every player, or a lookup service. Neither is part of EDGEmobile now.

## Apps and their packages

A mobile app is a web page that runs inside the shell, in a walled-off frame of its own. It can't reach the network, your phone's key, other apps or REDnode. It can talk to exactly one thing on your PC: its own REDnode package, through EDGEmobile.

```
your phone ── private web address ──> EDGEmobile on your PC ──> the app's own package ──> the game
the phone in the game ──────────────> EDGEmobile on your PC ──> the app's own package ──> the game
```

So an app that shows where V is asks its package, the package asks the game through REDnode, and the answer comes back the same way. See [Mobile apps](mobile-apps.html#what-an-app-may-and-may-not-do), and for modders, [EDGEphone](../edgephone/).
