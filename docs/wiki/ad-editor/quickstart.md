---
title: "Quickstart: your first ad"
nav_title: Quickstart
section: REDcode Ad Editor
order: 1
description: "Make a first ad in REDcode's Ad Editor and see it on the screens of Kabuki: a new project, a gradient, a box and two texts with the values to type, where it shows, Apply, pack and install."
reviewed: 2027-01-01
---

# Quick<span class="y">start</span>

You make one still ad for a noodle shop, and look at it on a screen in Kabuki. Allow 10 to 15 minutes. Everything you type is given here, and you need no pictures of your own.

| Before you start | |
|---|---|
| REDcode is ready | [When it's ready](../redcode/install.html#when-its-ready). REDcode runs in VS Code. [EDGEkit](../edgekit/) is the same editor with REDcode built in, so every step here is the same in it |
| TweakXL and RED4ext are in your game | They are **frameworks**: free mods that other mods need. [Getting the frameworks](../edgedeck/frameworks.html#getting-the-frameworks) |
| The game is closed | Ads are read when the game starts |

| On this page | |
|---|---|
| [1. Make a project](#1-make-a-project) | A folder for your mod |
| [2. Make the ad](#2-make-the-ad) | An empty one |
| [3. Draw it](#3-draw-it) | A gradient, a box, two texts |
| [4. Look at the other shapes](#4-look-at-the-other-shapes) | |
| [5. Say where it shows](#5-say-where-it-shows) | So that you meet it soon |
| [6. Apply, pack and install](#6-apply-pack-and-install) | Into the game |
| [7. Look in the game](#7-look-in-the-game) | Kabuki |

## 1. Make a project

1. Press `Ctrl+Shift+P`, type `New Project` and pick **REDcode: New Project...**.
2. Type `my_first_ad` and press Enter.
3. Choose a folder outside the game's folder, such as one in your Documents.

VS Code opens the new folder. If it asks whether you trust it, say yes.

**You should see** `my_first_ad` in REDcode's Project view.

## 2. Make the ad

1. Press `Ctrl+Shift+P`, type `Open Ad Editor` and press Enter.
2. Wait until the list at the left has pictures in it. The first time this takes up to half a minute.
3. At the top left, beside **Yours**, press **New Ad**.
4. Type `Noodle Night` and press Enter.

**You should see** a dark, empty picture, **Noodle Night** under **Yours**, and the word **Empty** at the top right.

## 3. Draw it

New things go in front of what is there, so start with the back. The buttons are in the row under the picture that begins with **Add**. After each one, its settings are in the column at the right.

1. Press **Gradient**. At the right, press the color box **From** and choose `#2a0845`, then the color box **To** and choose `#ff5f1f`.

   In the color window, press the small arrows beside the numbers until it says HEX. Then you can type the color.

2. Press **Box**. At the right set:

   | Setting | Value |
   |---|---|
   | **Color** | `#0a0614` |
   | **Opacity** | 80% |
   | **Across** | `512` |
   | **Down** | `250` |
   | **Width** | `860` |
   | **Height** | `190` |

3. Press **Text**. At the right set:

   | Setting | Value |
   |---|---|
   | **Words** | `NOODLE NIGHT` |
   | **Font** | Orbitron |
   | **Style** | Black |
   | **Size** | `70` |
   | **Color** | `#ffe14d` |
   | **Down** | `250` |

4. Press **Text** again. Set **Words** to `OPEN UNTIL SUNRISE`, **Size** to `56` and **Down** to `440`.

**You should see** yellow letters on a dark band, over a ground that runs from violet to orange, and white words under the band. The timeline under the picture has four tracks, the last text on top.

{% include shot.html caption="The finished ad" src="/assets/shots/ad-editor/quickstart-ad.webp" alt="The Ad Editor with the Noodle Night ad: a violet to orange gradient, a dark band with NOODLE NIGHT in yellow, and OPEN UNTIL SUNRISE below it." shows="The Ad Editor after step 3 of the quickstart, with the exact values from the page: gradient #2a0845 to #ff5f1f, the dark band, NOODLE NIGHT in Orbitron Black 70 in yellow, OPEN UNTIL SUNRISE in white below, four tracks in the timeline, nothing picked." %}

Something went wrong? `Ctrl+Z` takes the last change back.

## 4. Look at the other shapes

Press **All Shapes** above the picture.

**You should see** nine small pictures, from very wide to very tall, each with all its parts. REDcode made eight of them from the one you drew. Press **16:9** to go back. [Drawing](drawing.html#the-nine-shapes) says how to change one by hand.

## 5. Say where it shows

1. Click in the dark area beside the picture, so that nothing is picked. The right column now has the settings of the whole ad.
2. Look at **In the City**. Every district has a tick, which is how a new ad begins. Leave it so.
3. A district's list has dozens of ads, and the game chooses which one a screen shows. To meet yours soon, let it also take the place of some of the game's: under **Instead of**, press **Choose Ads**.
4. In the box at the top, type `techtronika` and tick **Techtronika** and **Techtronika Animated**. Delete the word, type `real water` and tick **Real Water** and **Real Water Animated**. In the same way tick **Sojasil**, **Tiancha** and **All Foods 2**, each also with **Animated**. Your earlier ticks stay.
5. Press Enter.

**You should see** ten names under **Instead of**, each with **Remove** beside it. All of them are in Kabuki's list. Take them off again later if you only want to add to the game.

## 6. Apply, pack and install

1. At the top right, press **Apply**.

   **You should see** a short progress message, then **In the project** in place of **Not applied yet**.

2. Click the REDcode icon in the activity bar, the strip of icons at the left edge of VS Code.
3. In the title bar of the Project view, press **Pack and Install**, the rocket. See [Pack, install and run](../redcode/pack-install.html) if it asks something.

Pack builds the mod from your project, and Install puts it into the game. **Pack and Play** is not enough for a new ad: the small file that tells the game about it is read only when the game starts.

## 7. Look in the game

1. Press **Run Game**, the play button in the same title bar, and load a save.
2. Travel to **Kabuki: Central**.
3. Look at the screens near you: in shop windows, on street signs, over the benches.

**You should see** NOODLE NIGHT on some of them. In the game it looks brighter and paler than in the editor, mostly because of the game's own light and glow.

{% include shot.html caption="Noodle Night in Kabuki" src="/assets/shots/ad-editor/quickstart-game.webp" alt="A street in Kabuki at night with the Noodle Night ad on a screen in a shop window." shows="In the game, in Kabuki near the fast travel point Kabuki: Central, at night: the quickstart's Noodle Night ad on at least one screen close by, readable, with other ads of the game around it. No ad with nudity in the picture." %}

Not there? Walk on a little: each screen has one of many ads, and posters and the tall light boxes never take yours. Then see [The ad does not show](troubleshooting.html#the-ad-does-not-show). To be certain of one screen, use [On This Screen](where.html#on-this-screen).

## What to do next

| To | Read |
|---|---|
| Let it move | [The timeline](timeline.html), or the [neon sign](examples.html#1-a-neon-sign-that-blinks) |
| Use your own picture | [Pictures](drawing.html#pictures), or the [poster](examples.html#2-a-poster-with-a-moving-headline) |
| Take the ad out again | [Taking an ad out](troubleshooting.html#taking-an-ad-out-again) |
| Share it | [What to tell your players](where.html#what-to-tell-your-players) |
