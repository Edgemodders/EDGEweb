---
title: "The main menu: video, panel and logo"
nav_title: The main menu
section: REDcode Startup Editor
order: 5
description: "Change Cyberpunk 2077's main menu in the Startup Editor: a video of your own behind it with its strength, Fill and Fit, and the red panel and the game's logo hidden or replaced by your own pictures, which you drag into place."
reviewed: 2027-01-01
---

# The main <span class="y">menu</span>

This page is about the rows under **Main menu**, at the left of the Startup Editor. They change the screen with **CONTINUE**, **NEW GAME** and **LOAD GAME**. Each part is by itself: change one and leave the rest as the game has it.

| On this page | |
|---|---|
| [What the menu is made of](#what-the-menu-is-made-of) | Four parts |
| [The menu's video](#the-menus-video) | Choose, strength |
| [Fill or Fit](#fill-or-fit) | For a video of another shape |
| [The panel and the logo](#the-panel-and-the-logo) | Hide, or a picture |
| [Place your picture](#place-your-picture) | Drag, or type |
| [Pictures that work](#pictures-that-work) | Sizes to start from |
| [What players need](#what-players-need) | redscript |

To see the menu, press `Ctrl+Shift+P`, type `Open Startup Editor`, press Enter, and click **Menu Video** at the left. The first time, "Reading the game's menu" shows for some ten seconds. Then the picture is the real menu, drawn from your own copy of the game.

## What the menu is made of

| Row | The game's own | You can |
|---|---|---|
| **Menu Video** | The loading screen of the player's newest save fills the background | Put a video there that plays over and over |
| **Menu Panel** | The red band behind the menu's lines, with its small signs | Hide it, or put a picture there |
| **Menu Logo** | The game's name over the menu | Hide it, or put a picture there |
| **Menu Music** | The game's song | See [Menu music](menu-music.html) |

The menu's lines stay where they are and keep their colors. Their colors and letters belong to the [Theme Editor](../theme-editor/).

**The pause menu**, which Escape opens during play, looks much the same. It **keeps the game's own** panel and logo. So do the plates at the right of the main menu, such as the one for Phantom Liberty: they are not part of the panel.

## The menu's video

1. Click **Menu Video** at the left.
2. Click **Choose Video...** at the right and pick an MP4 or a `.bk2`. An MP4 needs [RAD Video Tools](videos.html#install-rad-video-tools).

**You should see** your video playing behind the menu, and beginning again when it ends. The row says **Yours** and its length. A `.bk2` cannot play here: the picture stays dark behind the menu, and a line says so.

3. Drag **Strength** until the menu's lines are easy to read. It is 70% at first, as the game's own menu video has it. 100% is the video as it is, 10% almost black. A bright video needs 40 to 60%.

{% include shot.html caption="A video behind the menu" src="/assets/shots/startup-editor/menu-video.webp" alt="The Startup Editor with Menu Video picked: the game's main menu with its red panel and logo over a video of rain on a street, and Strength, Choose Another and Remove at the right." shows="The Startup Editor with Menu Video picked and an MP4 chosen: the real menu (red panel, logo, CONTINUE to QUIT GAME) over the video, the row saying Yours and its length, and at the right the video's name and size, Strength 50%, Choose Another..., Remove and the line about redscript." %}

- **Choose Another...** puts another video in its place. The strength stays.
- **Remove** goes back to the game's own background.
- The video has no sound.

## Fill or Fit

These two buttons show only when the video is not 16:9:

| Button | What you see |
|---|---|
| **Fill** | The video covers the whole screen. What does not fit is cut off, at the top and bottom or at the sides |
| **Fit** | All of the video shows, with black beside it |

A video for the menu is best made in 16:9, such as 1920 x 1080. Screens wider than 16:9 have not been tried.

## The panel and the logo

1. Click **Menu Panel** or **Menu Logo** at the left.
2. At the right, click one of three:

| Button | What it does |
|---|---|
| **Game's Own** | As the game has it. Use this to go back |
| **Hide** | It is gone. Without the panel the menu's lines keep a soft shadow behind them, so they can be read over a video |
| **Picture...** | Asks for a picture from your PC and puts it in that place |

**You should see** the change in the picture at once, and **Hidden** or **Yours** in the row.

A picture can be dropped on the page too. Pick the row first, drag the file from Windows Explorer, hold `Shift` and let go. `Delete`, while the row's name is marked in the list, goes back to the game's own.

Your logo is over the menu's background and your panel is behind the lines, as in the game.

## Place your picture

A new picture stands where the game's part was: a panel over the whole height at the left, a logo over the menu's lines. To move it:

- **drag it** in the picture, while its row is picked; or
- **type** into the three boxes and press Enter.

| Box | Means | From | To |
|---|---|---|---|
| **Across** | Where the picture's middle is, from the left | 0 | 3840 |
| **Down** | Where its middle is, from the top | 0 | 2160 |
| **Width** | How wide it is drawn. The height follows, so it is never stretched | 20 | 7680 |

The menu is **3840 wide and 2160 high** for these numbers, whatever the player's screen. (A [card's](cards.html#place-a-layer) numbers are smaller: 1024 by 576.)

**Fit**, under the boxes, puts the picture back to where the game's part is.

{% include shot.html caption="Your own logo, dragged into place" src="/assets/shots/startup-editor/menu-logo.webp" alt="The Startup Editor with Menu Logo picked: no red panel, the modder's own logo over the menu's lines, and Across, Down, Width and Fit at the right." shows="The Startup Editor with Menu Logo picked, Menu Panel Hidden and a menu video playing: the modder's own logo (a PNG with see-through parts, made for this picture) over the menu's lines, and at the right Game's Own, Hide, Picture..., the picture's name and size, Across, Down, Width and Fit." %}

## Pictures that work

Use a **PNG with see-through parts**, so the video shows around your drawing. JPG, TGA, DDS, BMP and TIFF work too, at most 8,192 pixels each way.

| For | Draw it at | Where it lands at first |
|---|---|---|
| A logo | 1020 x 340 or 2040 x 680, wide and low | **Across** `735`, **Down** `540`, **Width** `1020` |
| A panel | 1000 x 2160, as high as the menu | **Across** `735`, **Down** `1080`, **Width** `1000` |
| A picture over the whole screen | 3840 x 2160, as **Menu Panel** | **Across** `1920`, **Down** `1080`, **Width** `3840` |

The last row is a way to a still background, with no video tools. It covers the background, and the menu's lines stand over it. It takes the place of the panel, so draw a dark part at the left where the lines are.

A picture drawn smaller than its **Width** gets soft on a 4K screen.

## Into the game

1. Click **Apply** at the top right, and wait for **In the project**.
2. With the game closed, click **Pack and Install** (the rocket) in the title bar of REDcode's **Project** view.
3. Start the game and go to the main menu. Open **Settings** and come back.

**You should see** your menu both times.

Apply writes a small script for this, and no file of the game's is replaced. So a mod that changes other parts of the menu can be on as well. Two mods that change the same part have not been tried together.

## What players need

**redscript**, a free framework that many mods need. Without it the menu looks as the game has it, and the rest of your mod works. Put this on your mod's page:

> Needs redscript for the changed main menu. Install it with your mod manager, or from its own page, before you start the game.

You need it in your own game too, to see the result. [EDGEdeck's frameworks page](../edgedeck/frameworks.html#getting-the-frameworks) installs it.
