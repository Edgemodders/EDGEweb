---
title: EDGEmobile settings
nav_title: Settings
section: EDGEmobile
order: 7
description: "Every EDGEmobile setting and button: Settings on the phone, the Connect window's tunnel buttons, Paired phones, Start the tunnel when the game starts, The phone in the game with its sliders, EDGEphone's key and permission in REDnode's Mod Manager, and where each is kept."
reviewed: 2027-01-01
---

# <span class="y">Settings</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

A reference page. EDGEmobile has few settings: most people only connect a phone and pick a theme. They live in three places.

| Where | What |
|---|---|
| [Settings, on the phone](#settings-on-the-phone) | The theme |
| [EDGEmobile's window, in the game](#edgemobiles-window) | The tunnel, paired phones, the phone in the game |
| [REDnode's Mod Manager](#in-rednodes-mod-manager) | Switching the two apps on, Pin to HUD, EDGEphone's key and its permission |

## Settings, on the phone

The **Settings** icon, last on the home screen of either screen.

| Setting | Choices | Default | Notes |
|---|---|---|---|
| **Theme** | **Night City**, **Edgemodders** | Night City | For both screens and every app that uses the phone's colours. Kept on your PC. See [Themes](os.html#themes) |

## EDGEmobile's window

**EDGEmobile // Connect a phone**, opened from REDnode's launcher. From top to bottom:

### The tunnel

What shows depends on the tunnel's state.

| You see | Does |
|---|---|
| **Get cloudflared**, with a progress bar | Only until it is fetched: downloads Cloudflare's tunnel program (about 55 MB) and checks it against the checksum pinned in EDGEmobile. See [Install and set up](install.html#get-cloudflared) |
| **Start** | Starts the tunnel: your PC's private web address for your phone. Only a phone that scans the QR code and that you allow here can connect |
| "Starting the tunnel…" | A few seconds |
| The QR code, its countdown and the address | The tunnel is ready. Each code works once and runs out in about a minute; a new one follows by itself while the window is open. The address under it is the tunnel's, in small type |
| "A phone wants to connect", a six-digit code, **Allow** and **Deny** | A new phone is pairing: allow it only if your phone shows the same code. See [Connecting your phone](connecting.html#the-first-time) |
| **Stop the tunnel** | Ends the tunnel at once. Real phones lose the game until the next **Start** |
| A line in red at the top | Something went wrong, such as the firewall blocking `cloudflared`. It says what to do |

### Paired phones

Each phone you allowed, online (with its round trip) or offline (with when it was last seen), and **Disconnect**, which forgets the phone: it must pair again with a new QR code and your Allow. See [Paired phones and Disconnect](connecting.html#paired-phones-and-disconnect).

### Start the tunnel when the game starts

| Setting | Default | Does |
|---|---|---|
| **Start the tunnel when the game starts, if a phone is paired** | Off | Starts the tunnel by itself when the game starts, so you only open the window to scan. With no paired phone, nothing starts |

### The phone in the game

| Setting | Choices | Default | Does |
|---|---|---|---|
| **Show the phone** | **On screen (EDGEphone's window)**, **In V's hand (V takes it out)** | On screen | How EDGEphone shows the phone. See [Using the phone in the game](../edgephone/using.html) and [The phone in V's hand](../edgephone/in-vs-hand.html) |

With **In V's hand** chosen, more appears:

| Part | Does |
|---|---|
| A line about the key | "Key: F6 takes the phone out and puts it away. To change it: in the Mod Manager: EDGEphone, under "Keys EDGEphone listens for while you play", the row "Take out or put away the phone in V's hand".", or why there is no key |
| **Take out the phone**, **Put it away** | The same as the key |
| A status line | What EDGEphone did last, such as "V takes the phone out" or "load a save first: V is not in the world" |
| **The screen's place on the phone** (folded) | Sliders that move EDGEphone's screen on the phone in V's hand, if it doesn't sit right: **Out from the phone (X)**, **Along its width (Y)**, **Along its height (Z)** in millimetres, **Turn (yaw)**, **Tilt (pitch)** and **Roll** in degrees, **Width** and **Height** in millimetres. The line of numbers under them is the place in the phone's own frame. Kept until you change it |
| **Back to the measured place** | Puts the screen back where EDGEmobile's measurements put it: 67.5 by 125.7 mm, on the phone's display |

## In REDnode's Mod Manager

| Setting | Where | Does |
|---|---|---|
| Switch **EDGEmobile** on | Its row | Starts the server. Needed for both screens |
| Switch **EDGEphone** on | Its row | The phone in the game. It needs EDGEmobile on |
| **Pin to HUD** for EDGEphone | EDGEphone's details | Keeps the phone on screen while you play, with the overlay closed. See [Using the phone in the game](../edgephone/using.html#keep-it-on-screen-while-you-play) |
| **Key** for EDGEphone: **Take out or put away the phone in V's hand** | EDGEphone's details, under **Keys EDGEphone listens for while you play** (not **Key ... Set a key**, REDnode's key for opening EDGEphone's window) | **F6** by default. Change, remove or reset it there. Only with **In V's hand** chosen |
| **Immersive mode** permission for EDGEphone | EDGEphone's details, **Permissions** | Lets you tap the screen of the phone in V's hand with only the phone in view (REDnode 0.107.4 or later) |
| **Solo mode** permission for EDGEphone | EDGEphone's details, **Permissions** | With a REDnode older than 0.107.4: lets you tap the screen of the phone in V's hand. While V holds the phone, EDGEphone shows only its own windows. Off, the phone in V's hand is to look at only |

## Where it is all kept

| Setting | Kept in |
|---|---|
| The theme, the tunnel's local port, **Start the tunnel when the game starts**, **Show the phone**, the screen's place on the phone | `settings.json` in `%APPDATA%\@rednode\overlay\packages\edgemobile\` |
| Paired phones | `phones.json` in the same folder: each phone's public key, its name and when it was last seen |
| EDGEphone's key and permission, Pin to HUD | REDnode's own settings |
| **Not now** on the offer to install | On your phone, in the loader's storage |
| The last theme seen, so the phone opens in the right colours before your PC answers | In each screen's browser storage. Your PC's choice wins as soon as it answers |
