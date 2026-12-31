---
title: Mobile apps
nav_title: Mobile apps
section: EDGEmobile
order: 6
description: "Mobile apps for EDGEmobile's phone: what they are, where they come from, installing, updating and removing them, their packages in REDnode's Mod Manager, badges, what an app may and may not do, and the sample app Night City Now."
reviewed: 2026-12-31
---

# Mobile <span class="y">apps</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

A **mobile app** is an app for EDGEmobile's phone, made by a modder. Install it once on your PC, and its icon shows on the home screen of both screens: the phone in the game and your real phone. Your real phone installs nothing: it gets the app from your PC.

| On this page | |
|---|---|
| [Two parts: the app and its package](#two-parts-the-app-and-its-package) | What a mobile app is made of |
| [Installing an app](#installing-an-app) | Where its files go |
| [Updating and removing](#updating-and-removing) | |
| [Badges](#badges) | The numbers on the icons |
| [What an app may and may not do](#what-an-app-may-and-may-not-do) | The walls round each app |
| [The sample app: Night City Now](#the-sample-app-night-city-now) | Try one now |

## Two parts: the app and its package

| Part | Where it goes in the game folder | What it is |
|---|---|---|
| **The app** | `red4ext/plugins/REDnode/mobile-apps/<app>/` | The screens you see on the phone: a small web page with its icon |
| **Its package** (if it has one) | `red4ext/plugins/REDnode/apps/<package>/` | An ordinary REDnode package on your PC that answers the app: it reads the game, keeps the app's data, and sends it news |

An app that needs nothing from the game, such as a calculator, has no package. An app that shows where V is, or remembers things for you, has one.

## Installing an app

A mobile app comes as a zip laid out like the game folder, as other mods are. Install it the usual way:

1. Add the zip to [EDGEdeck](../edgedeck/adding-mods.html) and deploy, or install it with Vortex, or extract it into the game folder.
2. If it has a package, open REDnode's **Mod Manager** (**F10**, the launcher) and switch the package on. Allow any permission it asks for only if you trust it with that: see [Permissions](../rednode/mod-manager.html#permissions).
3. Look at the phone: the app's icon is there. EDGEmobile notices a new app folder within a second, even while the game runs, so there is no need to restart anything.

If an app's icon doesn't show, its folder may be in the wrong place or its files may be broken: see [Troubleshooting](troubleshooting.html#mobile-apps).

## Updating and removing

**Updating:** install the new version over the old one. With the game closed, as EDGEdeck's deploys are, the new version is what opens next time. An app updated while the game runs, and kept open on a phone, shows its old version until the phone loads it afresh: on a real phone, close the EDGEmobile app and open it again.

**Removing:** remove the mod in EDGEdeck and deploy, or delete the app's folder from `mobile-apps/` (and its package's folder from `apps/`, if it had one). The icon goes from both screens within a second; an app that was open closes.

An app's own data is kept by its package, usually in REDnode's data folder for that package (`%APPDATA%\@rednode\overlay\packages\<package>\`). Removing the package's files leaves that data, as REDnode does for any package; delete the folder too if you want it gone.

## Badges

A number on an app's icon is its **badge**: the app's package says how many new things there are, such as new messages. It shows on both screens, and goes when the package says so, usually once you look at the app. A badge above 99 shows as **99+**.

EDGEmobile keeps the count only while it runs. After a game restart, an icon has no badge until the app's package sends one again.

## What an app may and may not do

Each app runs in a walled-off frame inside the phone. These walls come with every app and cannot be turned off by it:

| An app can | An app cannot |
|---|---|
| Show its own screens, with the phone's own fonts and colours | Reach the internet, or fetch anything at all, not even from your PC |
| Talk to **its own package** on your PC, and only that one | Talk to any other package, or REDnode itself, its MCP server or your files |
| Hear news from its package, and show a badge | Read the phone's sign-in, its paired-phone key, or the page around it |
| Open your real phone's share sheet, dialer or messages, with something filled in, when you tap. You still choose where to share, and press call or send yourself | Read other apps, or what they show |
| Open another installed app, while it is the app on screen | Take over the screen while it is open behind another app |

On your real phone, an app reaches your PC only through the private web address, which only phones you paired can use: each needed the QR code's one-time key and your **Allow** at the PC.

**The package is a REDnode package.** The walls above are round the app's screens. Its package, on your PC, is an ordinary REDnode package, with what REDnode lets any package do, and the permissions you allow it in the Mod Manager. Install apps from people you trust, as you would any mod. A paired phone itself never reaches REDnode: it reaches the app's package only through the one door EDGEmobile opens for it. See [Privacy and security](security.html).

## The sample app: Night City Now

**Night City Now** is the sample app that comes with EDGEmobile's guide for modders. It shows where V is (the district, in the game's language), Night City's time, the day and the rain. Each new district V enters puts a badge on its icon, which goes once you look. On a real phone, **Share a postcard** draws the place and the time on a picture and opens your phone's share sheet.

{% include shot.html src="/assets/shots/edgemobile/mobile-apps-night-city-now.png" caption="Night City Now" shows="The sample app Night City Now open on the phone: the eyebrow '// NIGHT CITY NOW', a panel with 'WHERE V IS', the district in large red letters such as CITY CENTER, then the time in yellow, 'DAY 94' and 'DRY', and below the Share a postcard and Home buttons." %}

It isn't in EDGEmobile's zip. To try it, get it from EDGEmobile's repository, [`samples/night-city-now/`](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/night-city-now):

1. Copy its `mobile` folder to `red4ext/plugins/REDnode/mobile-apps/night-city-now/`.
2. Copy its `rednode` folder to `red4ext/plugins/REDnode/apps/night-city-now/`.
3. Start the game, switch **Night City Now** on in the Mod Manager, load a save, and open Night City Now on the phone.

Status: in the game, a scripted run on 2026-12-30 saw its district, time, day and rain, and the badge after V drove into another district. On a real phone, and its postcard, it is not tested yet.

To make an app of your own, start at [EDGEphone](../edgephone/), which has quickstarts and a tutorial.
