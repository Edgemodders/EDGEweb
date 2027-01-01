---
title: Theme Editor examples
nav_title: Short examples
section: REDcode Theme Editor
order: 8
description: "Short recipes for the Theme Editor with every value to type: high contrast, larger text in the game's own font, colors for red-green weak eyes, a background alone, the map alone, and the same theme with and without neon."
reviewed: 2027-01-01
---

# Short <span class="y">examples</span>

Each example here is complete: values, clicks, and what you should see. Each takes five to ten minutes in the editor.

For all of them: make a project with **REDcode: New Project...**, then open the Theme Editor with `Ctrl+Shift+P`, `Open Theme Editor`, Enter. At the end click **Apply**, wait for "In the project", close the game, and click **Pack and Install** in REDcode's Project view. The [Quickstart](quickstart.html) shows these steps one by one.

| Example | For |
|---|---|
| [A high-contrast theme](#a-high-contrast-theme) | Text that is easy to read |
| [Larger text, the game's own look](#larger-text-the-games-own-look) | Small screens, tired eyes |
| [Blue and orange](#blue-and-orange) | Eyes that mix up red and green |
| [Only the background: a low sun](#only-the-background-a-low-sun) | New menus without new colors |
| [Only the map](#only-the-map) | One screen, the rest untouched |
| [The same theme, with and without neon](#the-same-theme-with-and-without-neon) | What Glow does |

The values were checked with the editor's own rules for reading. They were not looked at in the game one by one, so look at them yourself before you share a theme.

## A high-contrast theme

White lines on black, yellow for what is picked. Project: `high_contrast`.

1. At the top left click **Colors**. For each row: click the name under **Main colors**, type the value in the text field on the right, and press Enter.

   | Color | Type | Glow | Contrast on Dark |
   |---|---|---|---|
   | **Dark** | `#000000` | none | |
   | **Main** | `#ffffff` | 100% | 21.0 to 1 |
   | **Second** | `#66e0ff` | 100% | 13.7 to 1 |
   | **Highlight** | `#ffe600` | 100% | 16.6 to 1 |
   | **Good** | `#7dff9b` | 100% | 16.6 to 1 |
   | **Text** | `#ffffff` | 100% | 21.0 to 1 |

2. Click **Background**, then **Gradient**. On the right, type `#14161a` into the first color's text field and `#000000` into the second's, and press Enter after each.
3. Drag **Game's lines** to 0%.
4. Click **Fonts**, then **Main**, and drag **Size** to 105%.

**You should see** white frames on black, and the picked line in yellow. Panels are grey, since the darker colors of Main follow it.

Enemies stay red, and damage keeps its colors.

{% include shot.html caption="High contrast" src="/assets/shots/theme-editor/examples-contrast.webp" alt="The Escape menu in the Theme Editor's preview with white lines on black and the picked line in yellow." shows="Project high_contrast with all values of this example, part Colors, screen Menu, Main picked so the right side shows 'Contrast on Dark: 21.0 to 1'." %}

## Larger text, the game's own look

The game's font and colors stay. Only the text grows. Project: `larger_text`.

1. Click **Fonts**, then **Main**.
2. On the right, drag **Size** to 108%. Do not choose a font.
3. Click **Code**, and drag **Size** to 108% too.
4. Look at all six screens above the preview.

**You should see** larger text everywhere, and no warning under the slider. At 109% and more it says "Long headings can run over what stands beside them."

Do you want more than that? Choose a narrower font, which leaves room to grow. In a narrow font, text at **Size** 110% can be as wide as the game's.

Russian and Ukrainian text grows too. Chinese, Japanese, Korean, Thai and Arabic stay as they are.

## Blue and orange

Red and green look alike to many people. Blue and orange do not. Project: `blue_orange`.

| Color | Type | Glow |
|---|---|---|
| **Main** | `#6fb4ff` | 100% |
| **Second** | `#ffffff` | 100% |
| **Highlight** | `#ffb000` | 110% |
| **Good** | `#56d8c8` | 100% |
| **Dark** | `#0c0f16` | none |
| **Text** | `#ffffff` | 100% |

Enemies stay red in this theme. To change them as well, type `combat` in the **Filter** box, click **Combat Red**, and type `#ff8a00`. That color also draws the outline of some districts on the map.

> **The game has color-blind settings of its own.** While one of them is on, the game uses its own colors and not yours. Say on your mod's page that your theme is for players who leave them off.

This set was made by that rule, and has not been tried by players with such eyes. Ask some before you call it a color-blind mod.

## Only the background: a low sun

The game's red stays, and an orange light rises from the bottom. Project: `low_sun`.

1. Click **Background**. Under **Start from** click **Ember**.
2. On the right click **Round**.
3. On the preview drag the first circle, the middle, to the middle of the lower edge. Drag the second one, the edge, to the right side, a little below the upper corner.
4. Set **Game's lines** to 50% and **Dark edges** to 30%.

**You should see** a warm glow at the bottom that fades to nearly black at the top corners.

Click **Colors** and **Inventory** to see it behind a real screen. **Apply** writes five files for this, and no colors.

## Only the map

The houses become a cool blue grey, and nothing else changes. Project: `blue_map`.

1. Click **Colors**, and **Map** above the preview.
2. Click a house on the preview. **City Map Buildings** is picked in the list.
3. On the right, in the upper block, type `#3a5a78` and press Enter.
4. Type `city map` in the **Filter** box, click **City Map Building Edges**, and type `#7fb8e8`.

**You should see** blue houses with light edges. The roads, the pins and all other screens stay the game's.

These colors have no **Glow**. The editor shows them as you will see them on the map: the game's map light makes them darker than its files say, and **Apply** allows for that.

## The same theme, with and without neon

Glow makes the largest difference to the mood of a theme. Project: `glow_test`.

1. Click **Colors**, and **Harbor** under **Start from**.
2. Click **HUD** above the preview, and **Main** on the left. **Glow** is at 118%.
3. Drag it to 200%, look, and then drag it to 100%.
4. Do the same with **Highlight**.

**You should see** the lines shine at 200%, and lie flat at 100%. Many players like the HUD calm and the menus loud, but both take the same **Main**. 120% is a fair middle.

Strong glow makes small text harder to read. Keep **Text** at 100%.

## More ideas

| Idea | How |
|---|---|
| A theme for each life path | One project for each, so that only one is on at a time. With EDGEdeck use a [loadout](../edgedeck/loadouts.html) for each |
| The colors of your clan or team | Type its two colors as **Main** and **Highlight**, and a tint of the darker one as **Dark** |
| A black and white HUD | **Steel** under **Start from**, then **Second** `#ffffff` |
| The theme of somebody else as your start | See [Move a theme to another project](reference.html#move-a-theme-to-another-project) |
