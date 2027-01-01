---
title: "Tutorial: colors out of a picture"
nav_title: "Tutorial: from a picture"
section: REDcode Theme Editor
order: 6
description: "Take the colors of a photo or wallpaper for Cyberpunk 2077's menus and HUD, correct them by hand, and put the same picture, darkened and blurred, behind the inventory."
reviewed: 2027-01-01
---

# Tutorial: colors out of a <span class="y">picture</span>

You have a photo or a wallpaper whose colors you like. In this tutorial the game's interface gets those colors, and the picture itself goes behind the inventory. It takes about 15 minutes.

You learn what **From a Picture...** does well, and how to correct what it does not.

| On this page | |
|---|---|
| [1. Choose the picture](#1-choose-the-picture) | |
| [2. Take its colors](#2-take-its-colors) | |
| [3. Correct them](#3-correct-them) | |
| [4. Put the picture behind the menus](#4-put-the-picture-behind-the-menus) | |
| [5. Into the game](#5-into-the-game) | |

## 1. Choose the picture

Good pictures for this have two or three strong colors and some dark parts: a street with neon at night, a sunset over the sea, a flower on a dark ground. A grey, foggy photo gives a grey theme.

- It should be at least 1920 by 1080 pixels, and no side longer than 8,192.
- For a mod you share, use a picture you took yourself, or one whose license lets you share it.
- Save it where you find it again, for example `sunset.jpg` in your Pictures folder. This tutorial uses a sunset: orange sky, a strip of pink, dark blue water.

Then make a project called `sunset_theme` with **REDcode: New Project...**, and open the Theme Editor: `Ctrl+Shift+P`, type `Open Theme Editor`, Enter.

## 2. Take its colors

1. At the top left, click **Colors**.
2. On the left, under **Start from**, click **From a Picture...**.
3. Choose `sunset.jpg` and press **Take Colors**.

**You should see** all six main colors change at once. What comes from where:

| Color | Comes from |
|---|---|
| **Main** | The strongest color in the picture. Here the orange of the sky |
| **Second** | The next strong color that is clearly another one. Here pink or blue |
| **Highlight** | A third one, if the picture has it. Else a yellow. When orange or yellow is already one of the first two, a near white |
| **Good** | Always the same green, so that "safe" and "done" keep their meaning |
| **Dark** | Nearly black, with the tint of the picture's dark parts |
| **Text** | Nearly white, with a touch of **Main** |

The colors are not copied dot for dot. Each is made light enough to read on **Dark**.

{% include shot.html caption="Six colors out of a sunset" src="/assets/shots/theme-editor/from-picture.webp" alt="The inventory in the Theme Editor's preview in orange and pink over a darkened, blurred sunset." shows="Project sunset_theme after step 4 of this tutorial: part Colors, screen Inventory, colors taken from an own or free photo of a sunset, the same photo behind the inventory with Darker 65% and Blur 30%." %}

## 3. Correct them

Look at **Menu** and **HUD** above the preview. Three things often need a hand:

**Main and Second would be better the other way round.**

1. Click **Main** under **Main colors**. Select the value in the text field on the right and copy it with `Ctrl+C`. Paste it somewhere, for example into an empty file.
2. Click **Second**. Copy its value too.
3. Paste the value of **Main** into the field of **Second** and press Enter. Then click **Main** and paste the other one.

**The picked line does not stand out.** The editor may say "Main and Highlight look much alike". Click **Highlight** and type a color far from **Main**. Beside orange, a light blue such as `#8fd8ff` works.

**It is too loud.** Click **Main** and drag **Glow** to 100%.

Is it not what you hoped for? Press `Ctrl+Z` until the old colors are back, and try another picture. Nothing of the picture went into your project in this step.

## 4. Put the picture behind the menus

1. At the top left, click **Background**.
2. On the left, click **Picture** and choose `sunset.jpg` again. This time the editor copies it into the project.
3. Drag the picture on the preview until the horizon is where you want it. Turn the mouse wheel over it to make it larger.
4. On the right, set:

   | Slider | Value | Why |
   |---|---|---|
   | **Darker** | 65% | A sky is bright, and the menus' text is light |
   | **Blur** | 30% | Fine detail behind small text is tiring |
   | **Game's lines** | 0% | The picture has enough in it |
   | **Dark edges** | 20% | Draws the eye to the middle |

5. Read the line under the preview. If it says "This is light.", raise **Darker** to 75%.
6. At the top left click **Colors**, and then **Inventory** above the preview.

**You should see** the inventory in your picture's colors, with the picture itself soft and dark behind it.

## 5. Into the game

1. Click **Apply** and wait for "In the project".
2. Close the game, click **Pack and Install** in REDcode's Project view, then **Run Game**.
3. Load a save and open the inventory from the game's menu.

**You should see** your picture behind the inventory, and behind the cyberware and the character screen too.

When you share the mod, say on its page who took the picture. [What players need](index.html#what-players-need) has the rest of the text.

## Good to know

- Without many colors in the picture, **Main** and **Second** become greys. Set them by hand and keep the rest.
- The same picture always gives the same colors.
- A cut-out of the picture often works better than the whole. Crop it to the part whose colors you like, take the colors from that, and use the whole picture for the background.
