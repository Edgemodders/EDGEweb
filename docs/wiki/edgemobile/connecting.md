---
title: Connecting your phone
nav_title: Connecting your phone
section: EDGEmobile
order: 3
description: "Connect your real phone to EDGEmobile: start the tunnel, scan the QR code, check the pairing code and press Allow; come back after a restart with one scan; Paired phones and Disconnect; and Deny."
reviewed: 2026-12-31
---

# Connecting your <span class="y">phone</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

You connect a phone once, with a QR code and your **Allow** in the game. After that it comes back with one scan whenever the game starts again. All of it happens in EDGEmobile's window in the game, **EDGEmobile // Connect a phone**.

**How others are kept out.** EDGEmobile gives your PC a private web address that your phone can reach from anywhere. A phone gets in only with **both** the QR code's one-time key, which works once and runs out in about a minute, **and** your **Allow** at the PC after you check its pairing code. Once paired, it comes back by signing your PC's challenge with a key of its own. [How it works](how-it-works.html#reaching-your-pc-from-your-phone) explains why that is enough.

| On this page | |
|---|---|
| [The first time](#the-first-time) | Start, scan, check the code, Allow |
| [After the game restarts](#after-the-game-restarts) | One scan, no Allow |
| [Paired phones and Disconnect](#paired-phones-and-disconnect) | The list, and removing a phone |
| [Deny](#deny) | When a code doesn't match |
| [Starting the tunnel with the game](#starting-the-tunnel-with-the-game) | A setting |
| [Stopping the tunnel](#stopping-the-tunnel) | And what ends it by itself |

## The first time

You need [cloudflared fetched](install.html#get-cloudflared) once. Then:

1. Start the game. Press **F10** and open **EDGEmobile** from the launcher. You can connect at the main menu, but the phone shows Night City's time and place only once a save is loaded.
2. Press **Start**. "Starting the tunnel…" shows for a few seconds. The first time, your firewall may ask about `cloudflared`: allow it.
3. A QR code appears, with a countdown. The code works once and runs out after about a minute; while the window is open, a new one follows by itself.
4. On your phone, open the camera and point it at the QR code. Open the link it offers. Your phone's browser opens `mobile.edgemodders.ai` (the [loader](how-it-works.html#the-loader)), which then shows your PC's phone page.
5. The phone shows a **Pairing code**, six digits such as `482 913`, and "Check that the game shows the same code, then press Allow there."
6. The game shows "A phone wants to connect:" with your phone's browser and system, the same six digits, and **Allow** and **Deny**.
7. Check that the two codes match. Then press **Allow**.
8. Your phone shows EDGEmobile's home screen. The window lists it under **Paired phones**, as online.

{% include shot.html src="/assets/shots/edgemobile/connecting-pairing-code.png" caption="The same code on both screens" shows="Side by side: EDGEmobile's window in the game showing 'A phone wants to connect' with a phone's browser and system, a six-digit code in large type, 'Allow it only if your phone shows the same code', and the Allow and Deny buttons; and the real phone showing the Pairing code panel with the same six digits." %}

Your browser may then offer to add EDGEmobile to your home screen. That's worth doing: see [Installing on your phone](installing-on-phone.html).

**Why check the code?** Someone else could see your QR code, for example on a stream, and scan it before you. Their phone would show a different code from yours. If the codes don't match, press **Deny**.

## After the game restarts

Each time the tunnel starts, its address is new. A phone you paired before needs to learn the new one, and nothing more: no pairing code and no Allow.

1. In the game, open EDGEmobile and press **Start** (or let it start by itself: see [the setting](#starting-the-tunnel-with-the-game)).
2. On your phone, either:
   - open the installed EDGEmobile app. It says "Can't reach your game"; press **Scan the code** and point the camera at the QR code; or
   - hold the installed app's icon and pick **Scan**, which goes straight to the camera; or
   - scan the QR code with your phone's camera app, as the first time.
3. The home screen comes back at once.

The window's text says the same: "A new phone needs your Allow here. A paired phone is back as soon as it scans."

**Scan the code** reads the QR code with the camera inside the app. It uses Chrome's barcode reader, which Android has. Where the browser has none, scan with the phone's camera app instead: the installed app shares the loader's key with the browser, so either way works. See [Installing on your phone](installing-on-phone.html#opening-it-each-day).

If the game only restarts EDGEmobile while it runs, the address stays the same and the phone reconnects by itself, with no scan.

## Paired phones and Disconnect

**Paired phones**, in EDGEmobile's window, lists every phone you allowed:

| It shows | Means |
|---|---|
| The phone's name, from its browser and system | Which phone it is |
| **online**, with its round trip in milliseconds | Connected now. The round trip is how long a message takes to the phone and back |
| **offline · last seen** and a date | Paired, not connected now |
| **Disconnect** | Forgets this phone |

**Disconnect** closes the phone's connection at once and drops its key from your PC. The phone shows "Not connected". To use it again, it must pair from the start: a fresh QR code and your Allow. Disconnect a phone you sold, lost or lent, or one you don't recognise.

{% include shot.html src="/assets/shots/edgemobile/connecting-paired-phones.png" caption="Paired phones" shows="EDGEmobile's window in the game, the Paired phones panel with two phones: one online with its round trip in ms, one offline with its last-seen date, each with a Disconnect button." %}

## Deny

Press **Deny** when the codes don't match, or when you didn't expect a phone at all. The phone shows **Not connected**: "This phone is not paired with this game, or its code ran out. In the game, open EDGEmobile and scan the QR code it shows." Its one-time key is used up.

Only one phone can wait for your answer at a time, and repeated tries from one address are answered more slowly, so nobody can flood you with requests.

## Starting the tunnel with the game

**Start the tunnel when the game starts, if a phone is paired**, a switch in EDGEmobile's window, does what it says. It is off by default. On, you don't need to open the window each session: the tunnel starts when the game does, and you open the window only to scan its QR code. With no paired phone, nothing starts.

To be exact, it starts whenever EDGEmobile itself starts with a phone paired: normally with the game, but also when EDGEmobile starts later, such as when you switch it on in the Mod Manager. In one test, opening EDGEmobile's window while it was not running started it, and the tunnel with it; it ended a few seconds after the window was closed. Either way, the two conditions above still keep others out.

## Stopping the tunnel

| What | Happens |
|---|---|
| **Stop the tunnel**, in the window | The tunnel stops at once. Connected real phones lose the game; the phone in the game is not affected |
| Quitting the game | The tunnel and `cloudflared` end with it. Nothing stays running after the game (checked after quitting on the developer's PC) |
| Switching EDGEmobile off in the Mod Manager | The tunnel stops about 15 seconds later (checked outside the game). Switched on again sooner, it should find the running tunnel and keep its address, as it does after a hot reload (not tried for a switch off and on) |

The private address is gone once the tunnel stops. The next **Start** makes a new one.
