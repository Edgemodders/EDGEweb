---
title: "Tutorial: a team's own start"
nav_title: "Tutorial: a team's start"
section: REDcode Startup Editor
order: 7
description: "Step by step with values to type: a card with a team's name that slides in, a short video, and a notice with credits, in place of Cyberpunk 2077's logos, warning and trailer."
reviewed: 2027-01-01
---

# Tutorial: a team's own <span class="y">start</span>

You make the start of a mod by a team called Nightfall: a card with the team's name, a video of a few seconds, and credits. They take the place of the game's logos, warning and trailer. Allow 30 minutes, and use your own names where you like.

| On this page | |
|---|---|
| [What you need](#what-you-need) | A short MP4, and a free program |
| [1. Make the project](#1-make-the-project) | |
| [2. The team's card](#2-the-teams-card) | A gradient, a name, a line, two moves |
| [3. The video](#3-the-video) | |
| [4. The credits](#4-the-credits) | A notice |
| [5. Watch it whole](#5-watch-it-whole) | |
| [6. Into the game](#6-into-the-game) | |
| [7. What to write on your mod's page](#7-what-to-write-on-your-mods-page) | |

## What you need

- [REDcode, installed and ready](../redcode/install.html#when-its-ready).
- A video of 3 to 8 seconds, as an MP4 of 1920 x 1080. Here it is called `team_intro.mp4`. No video? Leave part 3 out: the rest works without it.
- [RAD Video Tools](videos.html#install-rad-video-tools), a free program that makes the game's kind of video from the MP4. Only for part 3.

Players need nothing but the mod.

## 1. Make the project

1. Press `Ctrl+Shift+P`, type `REDcode: New Project` and press Enter.
2. Type the name `team_start`, press Enter, and choose a folder outside the game.
3. When VS Code has opened the folder, press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.

**You should see** **Logos**, **Warning** and **Trailer**, each **Skipped**, and **Logos** picked.

## 2. The team's card

**The card itself**

1. Click **Add Card**, under the list. A row **Card** comes under **Logos**, and an empty black picture shows.
2. In the settings at the right, type `Team card` into **Name**.
3. Type `4` into **Length** and press Enter.

**The background**

4. Under the picture, click **Gradient**.
5. At the right, click the color box at **From**. A color window opens. Set it to `#0b0f1c`, a dark blue. If the window shows three numbers for red, green and blue, click the small arrows beside them until it takes `#` and letters.
6. Do the same at **To** with `#3a0d3a`, a dark violet.
7. Type `90` into **Angle** and press Enter. The colors run from left to right now.

**The name**

8. Under the picture, click **Text**.
9. At the right, in **Words**, mark `TEXT` and type `TEAM NIGHTFALL`.
10. Type `100` into **Size**, and under **Place** type `512` into **Across** and `270` into **Down**. Press Enter after each.
11. Above the timeline, click **Add Move** and pick **Slide In from Left**.

**The line under it**

12. Under the picture, click **Box**. A yellow box comes, in front of the name.
13. Under **Place**, type `600` into **Width**, `6` into **Height**, `512` into **Across** and `345` into **Down**.
14. Click **Add Move** and pick **Wipe In**. On the timeline, drag the new clip **Wipe** to the right, so that it begins at about 0.8 seconds. The name is there first then, and the line follows.

**The end**

15. Under **Time** in the box's settings, type `0.5` into **Fade Out** and press Enter.
16. At the left of the timeline, click **TEAM NIGHTFALL**. That picks the name, also while it waits outside the picture. Give it a **Fade Out** of `0.5` too.
17. Click **Play** above the timeline.

**You should see** the name slide in from the left and slow down, the yellow line open under it from left to right, and both fade away at the end over the gradient.

{% include shot.html caption="The team's card" src="/assets/shots/startup-editor/team-card.webp" alt="The Team card in the Startup Editor: TEAM NIGHTFALL in white over a yellow line on a gradient from dark blue to dark violet, and three tracks on the timeline with a Slide and a Wipe clip." shows="The Startup Editor in the project team_start with Team card picked at about 2 seconds: TEAM NIGHTFALL in white, the thin yellow line under it, the gradient from dark blue at the left to dark violet at the right; on the timeline three tracks, with the clips Slide in from left and Wipe in, and hatched fade-outs." %}

## 3. The video

1. In the list at the left, click **Team card**, so that the video comes after it.
2. Click **Add Video...** and pick `team_intro.mp4`.

**You should see** a row **team_intro** under **Team card**, with its length, and a still of the video. At the right: "Apply makes the game's Bink video from it, with your RAD Video Tools." If you see **Get RAD Video Tools** instead, click it and [install them](videos.html#install-rad-video-tools).

The video has no sound in the game.

## 4. The credits

1. With **team_intro** still picked, click **Add Notice**.
2. The heading is marked at the right. Type `MADE BY`.
3. In the picture, click the second text. In **Words**, mark everything and type these lines, with Enter between them:

   ```text
   Story: Ana R.
   Models: Kestrel
   Testing: everybody on our Discord
   ```

4. Click the empty black of the picture. At the right, type `Credits` into **Name** and `6` into **Length**, and press Enter.

**You should see** the list: **Logos**, **Team card**, **team_intro**, **Credits**, **Warning**, **Trailer**. The game's three are **Skipped**. The line under the list says how long it all plays: 4 seconds, your video, and 6 seconds.

If a row stands in another place, click its name and press `Alt+Up` or `Alt+Down`. Your rows should be above **Trailer**: under it they might not play at every start.

**If your mod has flashing lights,** click **Skipped** on **Warning**, so that it says **Plays**. The game then shows its health warning after your credits.

## 5. Watch it whole

1. Click **Play** at the top right of the page.

**You should see** the card, the video and the credits, one after the other, and the strip under the picture follow them. Is a text gone before you have read it? Pick that row and make its **Length** larger.

## 6. Into the game

1. Click **Apply** at the top right. A notification counts the video up in percent. Then the top right says **In the project**.
2. Close the game. In the title bar of REDcode's **Project** view, click **Pack and Install**, the rocket.
3. Click **Run Game**, the play triangle beside it, and press no key.

**You should see**, after the black time the game always begins with, the card, the video, the credits, and then **Press any key**.

## 7. What to write on your mod's page

Your start replaces two files of the game's start screen. Only one mod can do that at a time, so say it:

> This mod replaces the videos at the start of the game with our own. It needs no other mod. It does not work together with other mods that change or skip the start videos: the one that wins in your load order is the one you see.

For others to enjoy your mod without your start each time, offer a second download without it: click **Plays** on each of your rows so that it says **Skipped**, **Apply**, and pack again.

## Try next

- Put your logo on the card: click **Team card**, then **Picture** under the picture.
- [A main menu of your own](tutorial-main-menu.html), in the same project.
- [Short examples](examples.html): a warning of your own, and a notice for a test version.
