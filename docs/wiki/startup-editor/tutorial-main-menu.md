---
title: "Tutorial: a main menu of your own"
nav_title: "Tutorial: a main menu"
section: REDcode Startup Editor
order: 8
description: "Step by step with values to type: a looping video behind Cyberpunk 2077's main menu, no red panel, and your own logo in place of the game's, from a new project to the game."
reviewed: 2027-01-01
---

# Tutorial: a main menu of your <span class="y">own</span>

You give the main menu a video of a rainy street, take the red panel away, and put your own logo where the game's name was. Allow 20 minutes, and some minutes more for a long video.

| On this page | |
|---|---|
| [What you need](#what-you-need) | A video, a logo, two free programs |
| [1. Make the project](#1-make-the-project) | |
| [2. The video](#2-the-video) | Strength so the menu can be read |
| [3. No panel](#3-no-panel) | |
| [4. Your logo](#4-your-logo) | Placed by numbers, or dragged |
| [5. Into the game](#5-into-the-game) | |
| [6. What to write on your mod's page](#6-what-to-write-on-your-mods-page) | |
| [Without a video](#without-a-video) | A still picture instead |

## What you need

- [REDcode, installed and ready](../redcode/install.html#when-its-ready).
- A video for the background, as an MP4 of 1920 x 1080, 15 to 60 seconds long. Here it is `rain_street.mp4`. Let its last picture be like its first, since it plays over and over.
- A logo as a PNG with a see-through background, about 2040 x 680 pixels. Here it is `my_logo.png`.
- [RAD Video Tools](videos.html#install-rad-video-tools), a free program that makes the game's kind of video from the MP4.
- **redscript** in your game. It is a free framework for script mods, and your players need it too. [EDGEdeck installs it](../edgedeck/frameworks.html#getting-the-frameworks).

## 1. Make the project

1. Press `Ctrl+Shift+P`, type `REDcode: New Project` and press Enter.
2. Type the name `rain_menu`, press Enter, and choose a folder outside the game.
3. When VS Code has opened the folder, press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.
4. The three rows at the top skip the game's logos, warning and trailer. To change **only** the menu, click **Skipped** on each of the three, so that all say **Plays**. Your mod then replaces none of the game's files. To skip them too, leave them as they are.

## 2. The video

1. At the left, under **Main menu**, click **Menu Video**.
2. Wait until the menu shows. The first time it takes some ten seconds.
3. At the right, click **Choose Video...** and pick `rain_street.mp4`.
4. Drag **Strength** to 50%.

**You should see** the video behind the game's menu, darker than the file is. Look at the lines **CONTINUE**, **NEW GAME** and the others while the video runs to its end. If a bright moment makes them hard to read, take the strength down further.

Do you see **Fill** and **Fit**? Then the video is not 16:9. Stay on **Fill** to cover the screen.

## 3. No panel

1. Click **Menu Panel** at the left.
2. Click **Hide** at the right.

**You should see** the red band and its small signs go. A soft shadow stays behind the menu's lines. The row says **Hidden**.

## 4. Your logo

1. Click **Menu Logo** at the left.
2. Click **Picture...** at the right and pick `my_logo.png`.
3. Type `735` into **Across**, `420` into **Down** and `900` into **Width**, and press Enter after each.
4. Or drag the logo in the picture to where you like it. **Fit** puts it back to the game's place.

**You should see** your logo over the menu's lines, with the video around it. The game's name is gone.

{% include shot.html caption="The finished menu in the editor" src="/assets/shots/startup-editor/rain-menu-editor.webp" alt="The Startup Editor in the project rain_menu: a rainy street behind the menu's lines, no red panel, an own logo over the lines, and the Menu Logo settings at the right." shows="The Startup Editor in the project rain_menu with Menu Logo picked: the video of a rainy street behind the menu, no red band, the modder's own logo over CONTINUE, and at the right Across 735, Down 420, Width 900. The rows say Yours with the length, Hidden, and Yours." %}

If a step went wrong, press `Ctrl+Z`. Each drag and each click is one step.

## 5. Into the game

1. Click **Apply** at the top right. A notification counts the video up in percent: for a minute of video, about two minutes. Then the top right says **In the project**.
2. Close the game. In the title bar of REDcode's **Project** view, click **Pack and Install**, the rocket.
3. Click **Run Game**, the play triangle beside it, and go to the main menu.

**You should see** your street, your logo, and the menu's lines with a soft shadow.

4. Open **Settings** and come back. The video is there again.
5. Load a save and press Escape. The pause menu still has the game's own red panel and logo. That is as it should be.

{% include shot.html caption="The finished menu in the game" src="/assets/shots/startup-editor/rain-menu-game.webp" alt="Cyberpunk 2077's main menu with a rainy street behind it, no red panel, and an own logo over the menu's lines." shows="Cyberpunk 2077's main menu in the game with the mod rain_menu installed: the street video behind, the modder's own logo, the menu's lines without the red panel." %}

If the menu looks as before, redscript is the first thing to check: see [The start works, the menu does not](troubleshooting.html#the-start-works-the-menu-does-not).

## 6. What to write on your mod's page

> Changes the main menu: a video behind it, no red panel, and our own logo. Needs redscript. The pause menu stays as it is. No file of the game's menu is replaced.

If you left the logos, the warning or the trailer **Skipped** in part 1, add:

> It also skips the videos at the start of the game, so it does not work together with other mods that change them.

## Without a video

A still picture needs no RAD Video Tools:

1. Leave **Menu Video** as the game's own.
2. Draw a picture of 3840 x 2160, dark at the left where the menu's lines are.
3. Click **Menu Panel**, then **Picture...**, and pick it. It lands at **Across** `1920`, **Down** `1080` and **Width** `3840`, over the whole screen.
4. Do [Your logo](#4-your-logo), or click **Menu Logo** and **Hide** if the logo is in your picture.

## Try next

- [A team's own start](tutorial-team-start.html) in the same project, so your start and your menu belong together.
- [Music of your own](menu-music.html) for this menu.
- The colors of the menu's lines: the [Theme Editor](../theme-editor/).
