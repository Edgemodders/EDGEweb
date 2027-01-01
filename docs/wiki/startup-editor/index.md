---
title: Startup Editor
nav_title: Overview
section: REDcode Startup Editor
order: 0
description: "REDcode's Startup Editor for Cyberpunk 2077: skip the logos, the warning and the trailer before the main menu, play your team's own videos, cards and notices there, and give the main menu a video, a panel and a logo of your own. What it is, what it needs, and which page to read."
reviewed: 2027-01-01
---

# Startup <span class="y">Editor</span>

The Startup Editor changes what a player sees from the start of Cyberpunk 2077 up to its main menu. It is a tab in [REDcode](../redcode/), with a list of what plays on the left and a preview beside it. You don't need to code.

**New here?** Do the [Quickstart](quickstart.html). It takes about ten minutes and ends with a game that goes to its menu without a single logo.

| On this page | |
|---|---|
| [What it is for](#what-it-is-for) | The three jobs |
| [Why you might want it](#why-you-might-want-it) | By what you make |
| [What you need](#what-you-need) | And what your players need |
| [A tour of the screen](#a-tour-of-the-screen) | What is where |
| [What was tried in the game](#what-was-tried-in-the-game) | And what was not |
| [What it cannot do](#what-it-cannot-do) | |
| [The pages](#the-pages) | What to read for what |

## What it is for

1. **Skip what the game plays first.** The logos (12 or 15 seconds), the warning about flashing lights (9 seconds) and the trailer (57 seconds), each by itself or all three.
2. **Play something of your own there.** Videos, and cards made of pictures, texts and colors that move: your team's name, credits, a warning, a thank you. They stand beside the game's parts or take their place.
3. **Change the main menu.** Put a video of yours behind it, and hide its red panel and the game's logo or put your own pictures there. It can also play [music of your own](menu-music.html).

Everything goes into a **project**, the folder of one mod. **Apply** writes the files the game needs, and **Back to the Game's** takes them out again. Your game folder changes only when you install the mod.

## Why you might want it

| If you... | The Startup Editor gives you |
|---|---|
| Start the game many times a day to test mods | About 78 seconds less of logos, warning and trailer at each start |
| Are a modding team | A start with your name, your video and your credits |
| Make a mod that flashes, or that is not finished | A notice the player sees before anything else |
| Make a large mod with its own story or city | A main menu that looks like your mod |
| Have never made a mod | A small first one that you can see at once |

## What you need

| You need | For | Where |
|---|---|---|
| REDcode, with the game's folder set and REDbridge running | Everything | [Install and set up REDcode](../redcode/install.html) |
| A project | Everything. The editor offers **New Project...** when none is open | [Projects](../redcode/projects.html) |
| [RAD Video Tools](videos.html#install-rad-video-tools), a free program | Only to use an MP4 | [Videos](videos.html) |

What **players** of your mod need depends on what you changed:

| Your mod has | Players need |
|---|---|
| Parts skipped, and videos, cards or notices before the menu | Nothing more than the mod |
| A menu video, or a changed panel or logo | [redscript](../glossary.html#redscript), a free framework that many mods need |
| Menu music | redscript and REDmod: see [What players need](menu-music.html#what-players-need) |

## A tour of the screen

Press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.

{% include shot.html caption="The Startup Editor" src="/assets/shots/startup-editor/overview.webp" alt="The Startup Editor's tab: the list with Logos, Warning and Trailer skipped and three rows of the modder's own, the Main menu rows under it, a team card in the picture with its timeline, and its settings at the right." shows="The Startup Editor's tab in the project team_start from the tutorial A team's own start: Logos, Warning and Trailer Skipped; Team card, a video row and Credits set to Plays; the heading Main menu with its rows. Team card is picked, so its picture, the timeline and the settings show. In the project at the top right." %}

| Where | What |
|---|---|
| At the top | The project's name, a word on how things stand (**Not applied yet**, **Writing**, **In the project** or **The game's own**), and the buttons **Play**, **Back to the Game's** and **Apply** |
| At the left, **Plays before the main menu** | The list, from top to bottom in the order it plays. Each row has its length and a button that says **Plays** or **Skipped** |
| Under the list | **Add Video...**, **Add Card**, **Add Notice**, and a line that adds up the time |
| At the left, **Main menu** | **Menu Video**, **Menu Panel**, **Menu Logo** and **Menu Music**. Each says **The game's own** or what you changed |
| In the middle | The picture of the picked row. Under it a strip shows what plays, each part as wide as it is long. For a card there is a timeline instead |
| At the right | The settings of the picked row. The arrow on its edge, or the key `P`, folds them away |

The editor keeps your list by itself as you work. There is no Save. What you see in the editor reaches the game only after **Apply**, and after you pack and install the mod.

## What was tried in the game

Tried on game version 2.51:

| Works | Not known yet |
|---|---|
| With all three parts skipped, about 7 seconds of black and then **Press any key** | What happens when the player presses a key during a video or card of yours |
| A card, a video and a notice, one after the other, with nothing of the game's between them | How a menu video looks on a screen wider than 16:9 |
| A video of your own behind the menu, over and over, also after **Settings** and **Load Game** | Two mods that both change the main menu |
| Your own panel and logo, or none. The pause menu keeps the game's | |

## What it cannot do

- **Press any key** stays. A mod cannot pass over it, but [a start option of the game can](examples.html#example-1-the-fastest-start).
- The wait called **Breaching** stays. The game reads the player's saves then.
- Videos and cards of yours have **no sound**.
- The game's three parts keep their order: logos, warning, trailer.
- The windows for the license and the patch notes are the game's own and stay.
- Two mods that both change what plays before the menu cannot both win. See [Another mod changes the start too](troubleshooting.html#another-mod-changes-the-start-too).

## The pages

Start here:

| Page | |
|---|---|
| [Quickstart](quickstart.html) | A project, all three parts skipped, and the result in the game |

The parts:

| Page | |
|---|---|
| [Before the menu](start.html) | The list: skip, add, move, time, and the preview |
| [Cards and notices](cards.html) | Pictures, texts and colors that move |
| [Videos](videos.html) | MP4 and Bink, RAD Video Tools, sizes and times |
| [The main menu](main-menu.html) | Its video, its red panel and its logo |
| [Menu music](menu-music.html) | A song of yours in the main menu |

Whole walk-throughs:

| Page | |
|---|---|
| [Tutorial: a team's own start](tutorial-team-start.html) | A card with your name, a short video, and credits |
| [Tutorial: a main menu of your own](tutorial-main-menu.html) | A video, no panel, and your logo |
| [Short examples](examples.html) | The fastest start, a warning of your own, a test version's notice |

When you need to look something up:

| Page | |
|---|---|
| [Troubleshooting](troubleshooting.html) | By what you see, and how to take it all out |
| [Reference](reference.html) | Keys, limits and every file it writes |
