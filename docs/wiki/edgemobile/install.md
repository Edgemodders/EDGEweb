---
title: Install and set up EDGEmobile
nav_title: Install and set up
section: EDGEmobile
order: 1
description: "What EDGEmobile needs, how to build its zip while it is not released, what goes where in the game folder, switching it on in REDnode's Mod Manager, the first fetch of the tunnel program, where it keeps things, updating and removing."
reviewed: 2027-01-01
---

# Install and set up <span class="y">EDGEmobile</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

EDGEmobile comes as one zip with two REDnode apps in it: **EDGEmobile**, the phone's software and the server on your PC, and **EDGEphone**, the phone in the game. You install the zip like any mod, switch both apps on in REDnode's Mod Manager, and let EDGEmobile fetch Cloudflare's tunnel program once. Allow about ten minutes.

| On this page | |
|---|---|
| [What you need](#what-you-need) | In the game, on your PC, and on your phone |
| [Get the zip](#get-the-zip) | Built from the source, until the first release |
| [What goes where](#what-goes-where) | The folders the zip fills |
| [First start](#first-start) | Switching the two apps on |
| [Get cloudflared](#get-cloudflared) | The tunnel program, fetched once |
| [Where EDGEmobile keeps things](#where-edgemobile-keeps-things) | Its data folder and its log lines |
| [Updating](#updating), [Removing](#removing) | |

## What you need

In the game:

| You need | Notes |
|---|---|
| Cyberpunk 2077 on Windows | Its tests ran on game 2.51. The tunnel program EDGEmobile fetches is Cloudflare's Windows build; under Proton on Linux it is untested |
| [REDnode](../rednode/install.html) | EDGEmobile asks for REDnode 0.47.2 or later, and EDGEphone for 0.105.1 or later (the phone in V's hand, its key and its taps need it) |

On your PC and your phone:

| You need | Notes |
|---|---|
| An internet connection on the PC | EDGEmobile fetches the tunnel program once (about 55 MB). The tunnel gives your PC a private web address your phone reaches it through; only a phone with the QR code's one-time key, that you allow at the PC, gets in |
| A phone with a camera and a modern browser | Tested on Android with Chrome. iPhones are **not tested** yet: see [Troubleshooting](troubleshooting.html#iphones) |
| Nothing else | No Cloudflare account, no other account, no setting on your router. The phone and the PC need not be on the same Wi-Fi |

You can use the phone in the game without ever connecting a real phone. Then EDGEmobile needs no internet at all.

## Get the zip

When EDGEmobile is released, its zip will be on its GitHub releases page and on Nexus Mods. Until then you build it from the source. You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) with npm.

1. Get the source: `git clone https://github.com/Edgemodders/EDGEmobile`.
2. In that folder run `node tools/release/zip.mjs edgemobile --draft`. It writes `release/EDGEmobile-<version>-draft.zip`, laid out like the game folder.
3. Install the zip with [EDGEdeck](../edgedeck/adding-mods.html) (add it, then deploy), with Vortex, or by extracting it into the game folder, the folder that holds `bin`, `archive` and `red4ext`.

EDGEdeck is the easiest: it records every file it puts into the game, and takes them out again exactly. See [Your first mod](../edgedeck/first-mod.html) if you haven't used it before.

## What goes where

| In the game folder | What it is |
|---|---|
| `red4ext/plugins/REDnode/apps/edgemobile/` | EDGEmobile: the server, the phone's software, the Connect window |
| `red4ext/plugins/REDnode/apps/edgephone/` | EDGEphone: the phone in the game |
| `archive/pc/mod/EDGEphone.archive` | V's animations of taking out a phone and putting it away, for the phone in V's hand. The game loads it when it starts |
| `red4ext/plugins/REDnode/mobile-apps/` | Not in the zip. Mobile apps go here, one folder each, beside REDnode's own `apps` folder. See [Mobile apps](mobile-apps.html) |

Nothing of the game's own is changed.

## First start

1. Start the game. Press **F10** to open REDnode's overlay, open the launcher and then the **Mod Manager**.
2. Find **EDGEmobile** and **EDGEphone**, and switch both on. EDGEphone needs EDGEmobile: on its own it says "EDGEphone needs EDGEmobile: switch it on in the Mod Manager."
3. Pin each to the launcher if you like, so it is one click away.
4. Open **EDGEphone**. The red phone appears at the right of the screen, with the home screen inside. At the main menu its clock is dimmed and it says "No signal from Night City"; load a save and the clock, the date and the district come in.
5. Open **EDGEmobile**. Its window, **EDGEmobile // Connect a phone**, is where you connect a real phone and choose how the phone in the game shows.

{% include shot.html src="/assets/shots/edgemobile/install-mod-manager.png" caption="EDGEmobile and EDGEphone in REDnode's Mod Manager" alt="REDnode's Mod Manager with EDGEmobile and EDGEphone running, one under the other. EDGEphone is picked: the phone's key F6, what it requires (REDnode and EDGEmobile, both installed), and immersive mode, Allowed." shows="The game with REDnode's Mod Manager open: EDGEmobile and EDGEphone listed one under the other, both switched on, with EDGEphone selected and its details on the right showing its key for the phone (F6), its requirements (REDnode and EDGEmobile) and its permissions, immersive mode and solo mode." %}

To keep the phone on screen while you play, use **Pin to HUD** on EDGEphone in the Mod Manager: see [Using the phone in the game](../edgephone/using.html).

EDGEphone asks for two permissions, **immersive mode** (REDnode 0.107.4 or later) and **solo mode** (for an older REDnode). They are only for tapping the phone's screen while V holds it, and you can leave it off until you try that: see [The phone in V's hand](../edgephone/in-vs-hand.html#tapping-its-screen).

## Get cloudflared

To reach your PC from your phone, EDGEmobile uses Cloudflare's free tunnel program, `cloudflared`. It is not in the zip. The first time you open EDGEmobile's window, it says what the tunnel is and offers to fetch it:

> EDGEmobile gives your PC a private web address through Cloudflare, so your phone can reach the game from anywhere. Only a phone that scans the code shown here, and that you allow here, can connect. You can disconnect it at any time, and the address closes when the game does.

1. Press **Get cloudflared**. A bar shows the download: about 55 MB from Cloudflare's own GitHub releases.
2. EDGEmobile checks the file against the checksum written into EDGEmobile's source, and keeps it only if it matches. A file that doesn't match is thrown away.
3. The window then offers **Start**. You don't have to start now: see [Connecting your phone](connecting.html).

The first time you press **Start**, your firewall may ask whether `cloudflared` may connect. **Allow it**, or the tunnel cannot start. Windows Firewall remembers programs by their path, so an EDGEmobile update that brings a new `cloudflared` version asks once more.

{% include shot.html src="/assets/shots/edgemobile/install-get-cloudflared.png" caption="The first time: Get cloudflared" shows="EDGEmobile's window in the game the first time it opens: the text on the private web address and how others are kept out, the line about cloudflared's version and size, and the Get cloudflared button; below, an empty Paired phones panel." %}

## Where EDGEmobile keeps things

| Where | What |
|---|---|
| `%APPDATA%\@rednode\overlay\packages\edgemobile\` | EDGEmobile's data folder: `settings.json` (your choices and the local port), `phones.json` (each paired phone's public key, its name and when it was last seen), `cloudflared\<version>\` (the tunnel program), `tunnel.json` and `tunnel.log` (the running tunnel) |
| `red4ext\logs\rednode-mods.log` | EDGEmobile's and EDGEphone's lines, starting `[edgemobile]` and `[edgephone]`. REDnode's [Mod log](../rednode/debugging.html#the-mod-log) shows them in the game |

Nothing in the data folder is secret: `phones.json` holds public keys only, which let no one in. See [Privacy and security](security.html#what-stays-on-your-pc).

## Updating

Install the new zip over the old one, with the game closed: with EDGEdeck, add the new version and deploy. Your paired phones, your theme and your choices are in the data folder, so they stay. A paired phone comes back as before.

## Removing

1. In EDGEmobile's window, **Disconnect** each paired phone if you want them forgotten for good (see [Connecting your phone](connecting.html#paired-phones-and-disconnect)).
2. Take the files out with the tool that put them in: remove the mod in EDGEdeck and deploy, or remove it in Vortex, or delete the two folders under `red4ext/plugins/REDnode/apps/` and `archive/pc/mod/EDGEphone.archive` by hand.
3. Delete `%APPDATA%\@rednode\overlay\packages\edgemobile\` if you want nothing left: your settings, the paired phones and the tunnel program.
4. On your phone, remove the EDGEmobile app like any other app.

Mobile apps you installed are in their own folder, `red4ext/plugins/REDnode/mobile-apps/`, and are not touched by any of this.
