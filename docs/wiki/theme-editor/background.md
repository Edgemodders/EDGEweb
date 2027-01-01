---
title: Theme Editor background
nav_title: Background
section: REDcode Theme Editor
order: 3
description: "Change what lies behind Cyberpunk 2077's pause screens: a gradient of two to five colors that you drag on the preview, or a picture of your own, with the game's faint lines and dark edges over it."
reviewed: 2027-01-01
---

# The menu <span class="y">background</span>

Behind the inventory, cyberware, character and the other pause screens lies one picture of the game: dark red at the top left, nearly black at the bottom right, with faint lines. On this page you put a gradient or a picture of your own there.

To get here, open the Theme Editor (`Ctrl+Shift+P`, type `Open Theme Editor`, Enter) and click **Background** at the top left.

| On this page | |
|---|---|
| [Three kinds](#three-kinds) | Game's Own, Gradient, Picture |
| [A gradient](#a-gradient) | Colors, the line, straight and round |
| [A picture](#a-picture) | Place, size, Darker, Blur |
| [Over it](#over-it) | Game's lines and Dark edges |
| [Keep it dark](#keep-it-dark) | So that text stays readable |
| [What it changes in the game](#what-it-changes-in-the-game) | |

## Three kinds

| Under **Menu background** | What you get |
|---|---|
| **Game's Own** | The game's background, unchanged |
| **Gradient** | Two to five colors that run into each other |
| **Picture** | A picture from your PC |

Under **Start from** are seven ready gradients: **Harbor**, **Violet**, **Moss**, **Ember**, **Steel**, **Dawn** and **Lamp**. Lamp is a round one. A click on one keeps what you set for the lines and the edges.

To see it with a real screen on it, click **Colors** at the top left and then **Inventory**, **Cyberware** or **Character** above the preview. These three lie over your background. The Escape menu, the HUD and the map do not.

## A gradient

Try it with a blue one:

1. Under **Start from**, click **Harbor**.
2. On the preview there is a dashed line with a large circle at each end. Drag the upper circle into the top right corner, and the lower one into the bottom left corner.
3. On the right, under **Gradient**, click **Round**, and look. Then click **Straight** again.
4. On the right, click in the text field beside the first color box, type `#16344a` and press Enter.

**You should see** the gradient follow each step.

{% include shot.html caption="A gradient and its line" src="/assets/shots/theme-editor/background-gradient.webp" alt="A dark blue gradient on the preview with a dashed line, a circle at each end and a small square for the color in the middle; the color boxes and sliders on the right." shows="Part Background, Harbor clicked, its line dragged so that it runs from the top right to the bottom left. The right side must show Straight and Round, the three colors, Add Color, Turn Around, Game's lines and Dark edges." %}

| Control | What it does |
|---|---|
| **Straight** | The colors run from one end of the line to the other |
| **Round** | The colors run outwards: the first circle is the middle, the second is the edge |
| A large circle on the preview | Moves an end of the line |
| A small square on the line | A color between the ends. Drag it along the line |
| The color box on the right | Opens a color window |
| The text field beside it | Takes a color as `#16344a`, or in short as `#3bd` |
| The slider beside it | Moves the color along the line. It stops at its neighbors |
| **Remove** | Takes the color out. Two always stay |
| **Add Color** | Adds one in the widest gap, up to five |
| **Turn Around** | The colors the other way round |

For small steps, click a circle or a square on the preview and press an arrow key.

## A picture

1. Under **Menu background**, click **Picture**.
2. Choose a picture on your PC. Good ones are 3840 by 2160 pixels, as the game's own is, or at least 1920 by 1080.
3. Drag the picture on the preview to move it. Turn the mouse wheel over it to make it larger or smaller.
4. On the right, set **Darker** to about 60% and **Blur** to about 20%.

**You should see** your picture fill the preview, dark enough for light text. A new picture starts at **Darker** 50%.

{% include shot.html caption="A picture of your own" src="/assets/shots/theme-editor/background-picture.webp" alt="A night photo of a city on the preview, darkened and a little blurred, with the sliders Size, Darker and Blur on the right." shows="Part Background, kind Picture, with a free or own photo of a city at night, Size 110%, Darker 60%, Blur 20%. No people and no brand names in the photo." %}

| Control | What it does |
|---|---|
| **Choose...** | Another picture |
| **Fit** | Puts it in the middle, at the size that fills the screen |
| **Size** | 100% fills the screen. Below that the picture has a border |
| **Darker** | 0% is the picture as it is, 100% is black |
| **Blur** | Makes it soft, so it does not fight with what lies on it |

Where the picture does not reach, or where it is see-through, your gradient shows. So you can lay a logo on a gradient: make a `.png` with a see-through ground, click **Gradient** first to set the colors, then **Picture**.

The editor copies the picture into the project, into `source/raw/theme`. It may be up to 8,192 pixels wide and high.

Use pictures you may share: your own, or ones whose license allows it. The picture goes into your mod.

## Over it

Two sliders on the right work for gradients and pictures:

| Slider | What it does |
|---|---|
| **Game's lines** | The faint lines of the game's own background, in the colors they lie on. 0% is none, 100% as in the game, 200% twice as strong |
| **Dark edges** | Darkens the edges. The game darkens them a little itself, and this comes on top |

For a clean look set **Game's lines** to 0%.

## Keep it dark

The text on these screens is light. On a light background it is hard to read. The editor measures how light yours is and says under the preview: "This is light. The menus' text is light too, and may be hard to read on it." Then raise **Darker**, or choose darker colors.

Hold **Before** at the top to compare it with the game's own.

## What it changes in the game

- The background was seen in the game behind every pause screen that was opened: inventory, cyberware, character and the others.
- The perk screen has a darker copy of the picture. The editor changes that one along with it.
- The main menu and the Escape menu have other pictures. Their red band follows your [main colors](colors.html#what-follows-your-colors), not the background. The video behind the main menu belongs to the [Startup Editor](../startup-editor/).
- A mod that replaces the same picture cannot be used with yours. See [Two theme mods together](troubleshooting.html#two-theme-mods-together).

Painting and writing it takes about half a minute with **Apply**. When the background has not changed since the last time, the editor leaves it as it is, and **Apply** is quick.
