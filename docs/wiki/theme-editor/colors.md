---
title: Theme Editor colors
nav_title: Colors
section: REDcode Theme Editor
order: 2
description: "How colors work in the Theme Editor: six main colors that about 70 others follow, every color by itself, Glow, picking by a click on the preview, starting from a set or a picture, and what keeps the game's own colors."
reviewed: 2027-01-01
---

# Theme Editor <span class="y">colors</span>

Nearly all of the game's interface takes its colors from one list in the game: colors with names such as Red, Panel Red and Faint Blue. This page explains how to change that list, with six clicks or color by color, and what follows along.

To get here, open the Theme Editor (`Ctrl+Shift+P`, type `Open Theme Editor`, Enter) and click **Colors** at the top left.

| On this page | |
|---|---|
| [The six main colors](#the-six-main-colors) | What each one is for |
| [Change a main color](#change-a-main-color) | The box, the text field, Contrast |
| [Glow](#glow) | The neon shine |
| [Pick by a click on the preview](#pick-by-a-click-on-the-preview) | "What color is this?" |
| [One color by itself](#one-color-by-itself) | All colors, Filter, Reset |
| [Start from a set or a picture](#start-from-a-set-or-a-picture) | |
| [Versions, and Try in Game](#versions-and-try-in-game) | Keep several, compare them in the running game |
| [What follows your colors](#what-follows-your-colors) | Red pictures, screens with colors of their own, the map |
| [What keeps the game's colors](#what-keeps-the-games-colors) | And what was seen to stay red |
| [Lines under the preview](#lines-under-the-preview) | Hard to read, too much alike |

## The six main colors

They stand under **Main colors** on the left.

| Color | What takes it | The game's own |
|---|---|---|
| **Main** | Most texts, frames and the health bar | `#ff534b`, red |
| **Second** | What stands out from it: values, notices, ammo | `#5ef6ff`, light blue |
| **Highlight** | The line you are on in a menu, quests and money | `#ffc03a`, yellow |
| **Good** | What is safe, done or yours | `#1ded83`, green |
| **Dark** | Behind texts and in windows | `#121221`, blue black |
| **Text** | Reading texts and greys | `#ffffff`, white |

Each of them leads a group. The group of Main has the darker red of a panel, the pale red of a line that is not picked, and more. When you change Main, each of them moves with it and stays as much darker, paler or brighter as it is in the game. So you choose six colors, and the editor works out about 70 more.

## Change a main color

1. On the left, under **Main colors**, click **Main**.
2. On the right, click in the text field beside the color box, type `#38b6d8` and press Enter. You can type a short form too, such as `#3bd`.
3. Or click the color box itself. A color window opens, and the preview follows while you choose.

**You should see** every piece that was red turn blue in the preview, and a dot beside **Main** on the left. The dot means: changed.

Under the boxes stands a line such as "Contrast on Dark: 7.6 to 1. Texts want 4.5 or more." It compares your color with **Dark**, which lies behind most text. A higher number is easier to read.

**Reset** under it gives the game's own color back. `Ctrl+Z` takes back the last step.

## Glow

Some of the game's colors are brighter than the white of a normal screen. That gives the neon shine. The slider **Glow**, under the color box, sets it from 100% (no glow) to 200%.

- In the game, **Main** has 118% and **Highlight** 112%. The other main colors have none.
- When you type a new color, Glow stays where it was. For a calm, flat look drag it to 100% too.
- Colors that glow more than their main color in the game keep doing so. A picked line stays brighter than the others.
- **Dark** has no Glow, since what lies behind text must not shine. The colors of the city on the map have none either.

In the list, a color with glow has a shine round its little square.

## Pick by a click on the preview

You do not need to know a color's name.

1. Above the preview, click the screen you want: **Menu**, **HUD**, **Inventory**, **Cyberware**, **Character** or **Map**.
2. Click the piece you want to change, such as the ammo number on **HUD**.

**You should see** the name of its color picked in the list on the left and shown on the right. For a moment, everything on that screen that takes the same color has a white outline.

It works the other way round too: move the mouse over a color in the list, and its pieces get the outline.

{% include shot.html caption="A click on the preview picks the color" src="/assets/shots/theme-editor/colors-picked.webp" alt="The HUD in the preview with outlines round the pieces that take Red, Red picked in the list on the left, and its color on the right, with Main and all that follow under it." shows="Part Colors, set Violet, screen HUD, directly after a click on the ammo number at the bottom right: Red picked in the list, the white outlines still visible on the preview, and on the right the two blocks 'Red' and 'Main, with all that follow'." %}

After such a click the right side often has two blocks:

| Block | What it changes |
|---|---|
| The color's own name, such as **Red** | This one color |
| **Main, with all that follow** | The main color it follows, and the whole group |

Some pieces have a color from a file of their own. A click on one of those picks the main color it follows.

## One color by itself

Under **All colors** is the whole list, in groups: first what follows each main color, then **Damage**, **Enemies**, **Hacking**, **Map** and **Others**.

An example: the Golds on their own, with the rest as it is.

1. On the left, in the **Filter** box over the list, type `gold`.
2. Click **Gold**.
3. On the right, in the upper block, type `#ffe9a0` and press Enter.
4. Click the × in the **Filter** box to see the whole list again.

**You should see** "Set by itself." under the color, and a dot beside it in the list. From now on it does not follow **Highlight**. **Reset** in the same block lets it follow again.

The filter wants every word you type, in any order. It looks in names and in groups, so `damage` shows all damage colors.

> **Enemies, Damage and Hacking mean something.** A player reads them in a fight. No main color moves them. Change them by hand only if the meaning stays clear.

## Start from a set or a picture

Under **Start from**:

| Button | What it does |
|---|---|
| **Game's Own** | All colors as the game has them |
| **Harbor**, **Violet**, **Moss**, **Ember**, **Steel**, **Dawn** | Ready sets of six main colors. Their values are in the [Reference](reference.html#the-ready-sets) |
| **From a Picture...** | Takes six colors out of a picture on your PC. The picture does not go into the project |

What **From a Picture...** looks for: the strongest color becomes **Main**, and the next ones that differ enough become **Second** and **Highlight**. They are made light enough to read. **Dark** gets the tint of the picture's dark parts. **Good** is always a green. See [Tutorial: colors out of a picture](tutorial-picture.html).

> **A set replaces all your colors**, also those you set by themselves. The top bar says so, and `Ctrl+Z` brings them back.

A set does not change the background. Most sets have a background with the same name: click **Background** at the top left and pick it there.

## Versions, and Try in Game

Not sure between two sets? Keep both.

| Button | What it does |
|---|---|
| **Keep** | Keeps the colors as they are now as a version, up to eight. Click its name to change it |
| A version's colors | Brings that version back |
| **Update** | Gives the version you clicked last the colors as they are now |
| **×** | Deletes the version. `Ctrl+Z` brings it back |

Versions are only for you. They stay in the project, and players get the theme that **Apply** wrote.

With **Try in Game** you look at them in the real menus, without a start of the game for each. It needs REDnode in your game. Your players do not need it.

1. Keep two versions or more.
2. Click **Try in Game**, and **Try in Game** again in the question. REDcode applies the theme, packs it and installs it.
3. Start the game and load a save. Open a menu, such as the inventory.
4. Back in REDcode, click a version's colors.

**You should see** the open menu change at once, and under the versions the line "The game shows ..." with the version's name. **Game's Own** under **Start from** shows the game's own colors.

- Only the colors of the list switch. The red pictures, the menu background, the fonts and the city on the map stay as they were when the game started.
- A **!** beside a version: you changed it, or kept it, after it went into the game. Click **Apply**, then **Pack and Install**, and start the game again.
- **Stop Trying** takes the versions out of the project. Then **Pack and Install** once more. Do this before you share your mod.

## What follows your colors

Some parts of the game's interface have colors outside the list. The editor moves these along with the six main colors:

| Part | How |
|---|---|
| The red band behind the lines of the Escape menu and the main menu | Repainted. The Cyberpunk logo on it stays as it is |
| The cards where a new game's difficulty is picked, and the screen after a death | Repainted |
| Perks, backpack, journal, the breach minigame, ripperdoc, pop-ups, tooltips, health bar, minimap and some more | Each of their colors follows the main color it is nearest to |
| The city on the world map | Houses follow **Main**, roads follow **Second**, the ground takes the tint of **Dark**. In the list they are called **City Map Buildings**, **City Map Roads** and so on, and each can be set by itself |

Only main colors move the first three. A color you change by itself changes that color alone.

{% include shot.html caption="The map's city follows too" src="/assets/shots/theme-editor/colors-map.webp" alt="The screen Map in the preview with the set Violet: violet houses, pale blue roads, a dark violet ground and the map's filters and pins over them." shows="Part Colors, set Violet, screen Map, with City Map Buildings picked in the list after a click on a house." %}

The city in the preview is made of boxes. In the game it is the real one.

## What keeps the game's colors

On purpose, since there a color tells the player something or belongs to somebody:

- item rarities, with the card of an iconic weapon;
- damage types, enemies and their name plates;
- hacking colors, and fast travel on the map;
- vehicles' displays, scopes, and the screens of the world and its corporations.

Seen in the game with a violet theme, and still red:

| What | Why | Can you change it? |
|---|---|---|
| The outlines of some districts on the map | They take a color of the **Enemies** group. Watson's is **Combat Red** | Yes, set **Combat Red** by itself. It then changes everywhere the game uses it |
| The emblems of some districts | They are pictures | No |
| The account label in the Escape menu | Not known | No |

A few other colors are fixed inside single files of the game, or set by its scripts and animations. They stay too.

Also kept: a life path's or a story moment's own version of a color, and the other lists that the game uses in Johnny's scenes, in a few story scenes and with a color-blind setting on.

## Lines under the preview

| The line says | Do this |
|---|---|
| "Dark is too light: texts are hard to read on it." | Choose a darker **Dark**. Something as dark as `#101018` is safe |
| "Main is hard to read on Dark." (or another name) | Make that color lighter, or **Dark** darker |
| "Main and Highlight look much alike, so the line you are on in a menu hardly shows." | Move one of the two to another hue, such as yellow against blue |

They are advice. **Apply** works all the same.
