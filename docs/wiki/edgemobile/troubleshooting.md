---
title: Troubleshooting EDGEmobile
nav_title: Troubleshooting
section: EDGEmobile
order: 9
description: "What to do when the tunnel won't start, the firewall blocks cloudflared, a phone can't pair or shows Can't reach your game or Not connected, the clock says No signal, an app's icon is missing or an app says its package is off, and what is known about iPhones."
reviewed: 2026-12-31
---

# Troubleshooting <span class="y">EDGEmobile</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release. Some of what follows is what should help, not what has been seen to help; where so, it says.

Find what you see in the left column. If it isn't here, the [last section](#anything-else) says where to look and where to ask. For the phone in the game itself, see [EDGEphone's troubleshooting](../edgephone/troubleshooting.html).

| Where are you stuck? | |
|---|---|
| [Starting the tunnel](#starting-the-tunnel) | Get cloudflared, the firewall, Start |
| [Pairing](#pairing) | Scanning, the code, Allow |
| [On the phone](#on-the-phone) | Can't reach your game, Not connected, lost connection |
| [The home screen](#the-home-screen) | No signal, no district, the dock |
| [Mobile apps](#mobile-apps) | A missing icon, an app that says its package is off |
| [iPhones](#iphones) | Not tested yet |

## Starting the tunnel

The tunnel gives your PC a private web address for your phone. Whatever goes wrong with it, the way in stays guarded: a phone still needs the QR code's one-time key and your **Allow** at the PC.

| You see | Do this |
|---|---|
| **Get cloudflared** fails, or stops partway | Check the PC's internet connection and press it again. The file comes from Cloudflare's GitHub releases; a network that blocks GitHub blocks it too |
| "the download did not match the checksum pinned in EDGEmobile, so it was not kept" | The file that arrived isn't the one EDGEmobile expects, so it was thrown away. Try again later or from another network. If it keeps happening, [report it](https://github.com/Edgemodders/EDGEmobile/issues) |
| "Windows blocked cloudflared from connecting, most likely a firewall. If your firewall asked about cloudflared, allow it, then press Start again." | Your firewall stopped `cloudflared`. Allow it in the firewall's prompt or its settings, then press **Start** again. The first **Start** on a new PC often fails this way while the firewall's question is still open |
| The firewall asks about `cloudflared` again after an update | Normal: Windows Firewall remembers a program by its path, and a new `cloudflared` version lives in a new folder. Allow it once more |
| "the tunnel did not connect to Cloudflare, or its address was not found, in time" | Cloudflare's quick tunnels sometimes fail to start. Press **Start** again. A network that blocks outgoing connections (some work or school networks) may block it for good |
| "The tunnel keeper did not answer. See tunnel.log in EDGEmobile's data folder." | Open `%APPDATA%\@rednode\overlay\packages\edgemobile\tunnel.log`, and send its last lines with an [issue](https://github.com/Edgemodders/EDGEmobile/issues) |
| "The web server could not start on port …" | Another program uses the port EDGEmobile picked at its first start. Switch EDGEmobile off in the Mod Manager, delete the `"port"` line from `settings.json` in its data folder so it picks a new one, and switch it on again (not tried: should work, since EDGEmobile picks a free port when it has none) |

## Pairing

| You see | Do this |
|---|---|
| The phone's camera doesn't react to the QR code | Hold the phone so the whole code fills a good part of the screen, and make the game's window larger if you can. Some camera apps need QR scanning switched on in their settings |
| The phone opens the link but shows **Not connected** at once | The code had run out, or had been used. Wait for the next code (one follows every minute while the window is open) and scan again |
| The game shows a pairing code that doesn't match your phone's | Press **Deny**. Someone else scanned your code. Scan a fresh one yourself |
| The game shows no pairing code after you scan | Is EDGEmobile's window open, with the tunnel ready? The pairing code shows in the window; if the window is closed, open it from the launcher |
| You pressed **Allow** but the phone stays on "Waiting for the game to allow this phone…" | The phone may have lost its connection meanwhile. Reload the page on the phone, or scan a new code |

## On the phone

| You see | Do this |
|---|---|
| "Can't reach your game" | The installed app can't find the game at the address it knows. After a game restart that is normal: press **Scan the code** and scan the new QR code. With the game running: is the tunnel started (**Start** in EDGEmobile's window)? Does the phone have internet? |
| **Not connected**: "This phone is not paired with this game, or its code ran out." | Your PC doesn't know this phone: it was disconnected, denied, or its pairing ran out before Allow. Scan a fresh QR code and pair again, with **Allow** |
| "Lost the connection to your game. Trying again in … s" | The tunnel stopped, the game closed, or the network dropped. It tries again by itself. If the game started again since, scan the new code |
| A paired phone asks for a pairing code again | It lost its key: for example its browser's data for `mobile.edgemodders.ai` was cleared, or you used another browser. Pair again with **Allow**. Then **Disconnect** the old entry in **Paired phones** if you like |
| **Scan the code** says the camera did not start | Scan with the phone's camera app instead. The installed app shares the key with the browser, so it will be in afterwards too |
| The offer to install doesn't show | It shows only in a browser that can install apps (Chrome on Android), and hides for two weeks after **Not now**. Use the browser's menu: **Install app** or **Add to Home screen** |

## The home screen

| You see | Do this |
|---|---|
| The clock dimmed, "No signal from Night City" | The game is at the main menu or loading. Load a save, and it comes back as soon as V is in the world |
| No district on the status line, just "Night City" | The game didn't give a district at that moment. It usually comes on the next second's read. If it never does, send the lines starting `[edgemobile] Status line:` from REDnode's [Mod log](../rednode/debugging.html#the-mod-log) with an [issue](https://github.com/Edgemodders/EDGEmobile/issues) |
| No rain shown in the rain | The status line shows "Light rain" or "Heavy rain" only, as the game reports it. Fog, smog and other weathers can't be read |
| No dock on the phone in the game | Normal: the dock is on real phones only |
| **Phone** or **Messages** in the dock does nothing | Your phone needs a dialer or a messaging app. On a tablet without one, nothing opens |

## Mobile apps

| You see | Do this |
|---|---|
| An app's icon doesn't show | Check the folder: the app must be in `red4ext/plugins/REDnode/mobile-apps/<id>/`, with its `mobile-app.json` directly inside, not in a folder one level deeper. EDGEmobile writes a line starting `[edgemobile] Mobile apps:` to the [Mod log](../rednode/debugging.html#the-mod-log) for each app it can't read, with the reason |
| An app's icon is blank | The app named no picture, or a picture that isn't there. It still opens |
| "… needs its REDnode package switched on in the Mod Manager.", or a message from REDnode that a package is off | Open the **Mod Manager** and switch the app's package on. The app may need opening afresh before the message goes |
| "… has no package on the PC." | The app needs a package it doesn't name. Ask its maker |
| "Not connected to your game." inside an app | The phone lost the game. Go home; the phone reconnects by itself, or after a scan |
| An app shows an old version after an update | It was kept open. On a real phone, close the EDGEmobile app and open it again |
| An app's **Share** button doesn't show in the game | Normal: sharing works on a real phone only. The same for calls and texts |

## iPhones

**Not tested.** Nobody has tried EDGEmobile on an iPhone yet. What to expect, and what is unknown:

| | |
|---|---|
| Scanning the QR code with the camera app | Should open the loader in Safari, and pair as on Android |
| Installing | Safari has no install button: the page says "tap Share, then Add to Home Screen" |
| The installed app showing your PC's page | **Unknown.** iPhones may treat an installed app that shows another site inside it differently |
| **Scan the code** inside the app | Unknown. Where the browser has no barcode reader the app opens as usual: scan with the camera app instead |

If you try it, please [say what happened](https://github.com/Edgemodders/EDGEmobile/issues), good or bad.

## Anything else

| Look at | Where |
|---|---|
| EDGEmobile's and EDGEphone's lines | REDnode's [Mod log](../rednode/debugging.html#the-mod-log) in the game, or `red4ext\logs\rednode-mods.log`: the lines with `[edgemobile]` or `[edgephone]` |
| The tunnel's own log | `%APPDATA%\@rednode\overlay\packages\edgemobile\tunnel.log` |
| Known issues, and where to report | [EDGEmobile's issues](https://github.com/Edgemodders/EDGEmobile/issues) on GitHub, or the EDGEmodders [Discord](https://discord.gg/63qP3Erw43) |

When you report a problem, say which phone and browser you used, and send the log lines. Remove the tunnel's address from what you paste if the tunnel is still running.
