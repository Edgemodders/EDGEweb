---
title: "Tutorial: a calm blue HUD"
nav_title: "Tutorial: calm blue"
section: REDcode Theme Editor
order: 5
description: "Build a complete Cyberpunk 2077 theme with exact values: six calm blue colors without glow, one color changed by itself, a dark blue background without lines, then into the game."
reviewed: 2027-01-01
---

# Tutorial: a calm <span class="y">blue HUD</span>

You build a whole theme by hand: soft blue lines, pale values, a warm line for what is picked, no neon glow, and a dark blue background. Each value is given, so you can type along. It takes about 20 minutes.

You learn to set all six main colors, to use **Glow**, to change one color by itself and to set a gradient's colors.

| On this page | |
|---|---|
| [1. A project](#1-a-project) | |
| [2. The six main colors](#2-the-six-main-colors) | |
| [3. One color by itself](#3-one-color-by-itself) | |
| [4. The background](#4-the-background) | |
| [5. Look at every screen](#5-look-at-every-screen) | |
| [6. Into the game](#6-into-the-game) | |
| [Make it yours](#make-it-yours) | |

## 1. A project

1. Make a new project called `calm_blue`: press `Ctrl+Shift+P`, type `New Project`, pick **REDcode: New Project...**, and follow its questions.
2. Press `Ctrl+Shift+P`, type `Open Theme Editor` and press Enter.
3. At the top left, click **Colors**.

**You should see** the game's Escape menu in red, and "The game's own" at the top right.

## 2. The six main colors

Do this for each row of the table:

1. On the left, under **Main colors**, click the color's name.
2. On the right, click in the text field, type the value and press Enter.
3. Where the table says so, drag **Glow** all the way to the left, to 100%.

| Color | Type | Glow | Why |
|---|---|---|---|
| **Main** | `#5fa8d8` | 100% | A soft blue for frames and most texts. The game's red glows at 118%, and this one should not |
| **Second** | `#cfe8f5` | 100%, as it is | A pale blue for values, close to white |
| **Highlight** | `#ffd27a` | 100% | The picked line stays warm, so you find it at once among blues |
| **Good** | `#7fd6a8` | 100%, as it is | A quiet green |
| **Dark** | `#0b141c` | none | A blue black behind text |
| **Text** | `#eef4f8` | 100%, as it is | White with a touch of blue |

**You should see** a blue Escape menu with one warm yellow line. Click **Main**: under its boxes it says "Contrast on Dark: 7.1 to 1. Texts want 4.5 or more." No warning stands under the preview.

{% include shot.html caption="The six colors in place" src="/assets/shots/theme-editor/blue-hud.webp" alt="The HUD in the Theme Editor's preview with soft blue frames, pale values and a warm yellow quest line; the six main colors on the left each with a dot." shows="Project calm_blue, part Colors, screen HUD, with the six values of this tutorial typed in: Main #5fa8d8, Second #cfe8f5, Highlight #ffd27a, Good #7fd6a8, Dark #0b141c, Text #eef4f8, all at Glow 100%. Main picked, so the right side shows 'Contrast on Dark: 7.1 to 1'." %}

## 3. One color by itself

The name of who speaks, in a subtitle, follows **Main**. Let it stand out a little more:

1. On the left, in the **Filter** box under **All colors**, type `subtitle`.
2. Click **Subtitle Speaker**.
3. On the right, in the upper block, type `#9fd0f0` and press Enter.
4. Click the × in the **Filter** box.

**You should see** "Set by itself." under the color. If you change **Main** later, this one stays.

The preview shows no subtitle, so you see this one in the game.

## 4. The background

1. At the top left, click **Background**.
2. Under **Start from**, click **Harbor**. It has three colors.
3. On the right, click the first color box. A color window opens. Type the numbers of the first row in its boxes for red, green and blue, and close it with OK. Do the same for the other two.

   | Color | Red | Green | Blue |
   |---|---|---|---|
   | 1, at the start | 22 | 52 | 74 |
   | 2, in the middle | 12 | 26 | 40 |
   | 3, at the end | 4 | 7 | 12 |

4. Under **Over it**, drag **Game's lines** to 0%. The background is now smooth.
5. Drag **Dark edges** to 25%.

**You should see** a dark blue that runs to nearly black at the bottom right, without lines. The line under the preview gives no warning.

## 5. Look at every screen

1. At the top left, click **Colors**.
2. Above the preview, click **Menu**, **HUD**, **Inventory**, **Cyberware**, **Character** and **Map**, one after another.
3. On each, hold **Before** for a moment and let go.

Ask yourself on each screen: do I find what is picked at once? Can I read the small text? If not, go back to step 2 of this tutorial and make **Highlight** stronger or **Main** lighter.

## 6. Into the game

1. Click **Apply** at the top right, and wait for "In the project".
2. Close the game. In REDcode's Project view click **Pack and Install**, then **Run Game**. See [Pack, install and run](../redcode/pack-install.html).
3. Load a save. Press `Esc`, open the inventory and the map, and look at the HUD. Talk to somebody, and read the name in the subtitle.

**You should see** the colors of the preview.

The way was tested in the game with the ready set Violet. These exact values were checked with the editor's own rules for reading, not looked at in the game. If a place is too pale for you, change it and apply again.

## Make it yours

| For | Change |
|---|---|
| A warmer theme | **Main** `#d8a05f`, **Second** `#f5e6cf`, **Highlight** `#8fd0ff` |
| A green one | **Main** `#7fc08a`, **Second** `#dcf2dd`, **Highlight** `#ffd27a` |
| A little neon again | **Glow** of **Main** to 120% |

After each change read the line under the preview. Then share it: [Sharing your mod](../redcode/pack-install.html#sharing-your-mod), with [the text for players](index.html#what-players-need).
