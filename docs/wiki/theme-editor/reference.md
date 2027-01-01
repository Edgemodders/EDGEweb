---
title: Theme Editor reference
nav_title: Reference
section: REDcode Theme Editor
order: 10
description: "Every button, key and limit of the Theme Editor, the values of its ready sets, the files it writes into the project, and how to move a theme to another project."
reviewed: 2027-01-01
---

# Theme Editor <span class="y">reference</span>

Short lists to look things up. The other pages explain them.

| On this page | |
|---|---|
| [The top bar](#the-top-bar) | Words and buttons |
| [Keys and mouse](#keys-and-mouse) | |
| [Limits](#limits) | |
| [The ready sets](#the-ready-sets) | Values of each |
| [The groups of colors](#the-groups-of-colors) | |
| [Files in the project](#files-in-the-project) | What you keep, what Apply writes |
| [Move a theme to another project](#move-a-theme-to-another-project) | |

## The top bar

| Word or button | Means |
|---|---|
| **The game's own** | No theme in the project, and nothing changed |
| **Not applied yet** | You changed something since the last **Apply** |
| **Painting** | **Apply** is at work |
| **In the project** | The project's files hold this theme |
| **Game updated** | The game was updated since the last **Apply**. Press it again: the files are made from the new game |
| **Before** | Hold it to see the game's own look |
| **Back to the Game's** | Takes the theme's files out of the project. The theme stays in the editor |
| **Apply** | Writes the theme's files into the project |

## Keys and mouse

| Press | For |
|---|---|
| `Ctrl+Z` | Undo, over colors, fonts and background. The editor opens the part that changed |
| `Ctrl+Y` or `Ctrl+Shift+Z` | Redo |
| `Enter` in a text field | Take the value, and leave the field |
| `P` | Hide or show the right side |
| Arrow keys on a slider | One step of 1% |
| Arrow keys on a circle or square of the gradient | One small step |
| Click on the preview | In **Colors**: pick the color. In **Fonts**: pick the font of a text |
| Mouse over a color in the list | Outline the pieces that take it |
| Drag the picture, mouse wheel over it | Move it, change its size |
| Drag the divider before the right side | Its width. Double-click it for the usual width |

Undo works while the tab is open. It is empty after you close it.

## Limits

| What | Limit |
|---|---|
| Glow | 100% to 200% |
| Colors in a gradient | 2 to 5 |
| A picture | `.png`, `.jpg`, `.jpeg`, `.tga`, `.dds`, `.bmp`, `.tif`, `.tiff`, up to 8,192 pixels each way |
| A font | `.ttf` or `.otf`, up to 12 MB |
| Font size | 50% to 200% |
| Themes in a project | One |

## The ready sets

Type these if you want one color of a set, or a set with a change. **Main** has Glow 118% and **Highlight** 112% in all of them, as in the game.

| Set | Main | Second | Highlight | Good | Dark | Text |
|---|---|---|---|---|---|---|
| The game's own | `#ff534b` | `#5ef6ff` | `#ffc03a` | `#1ded83` | `#121221` | `#ffffff` |
| **Harbor** | `#38b6d8` | `#ffcf87` | `#ffe066` | `#74e0a0` | `#0a1820` | `#eef7fa` |
| **Violet** | `#b070ff` | `#6ce6ff` | `#ff9fd8` | `#88efb2` | `#130e26` | `#f4efff` |
| **Moss** | `#94c25c` | `#ffdc84` | `#ffb050` | `#4be29c` | `#0d1610` | `#f3f6ea` |
| **Ember** | `#ff8a2b` | `#ffe3b4` | `#ffd43a` | `#9ae36a` | `#190e08` | `#fff5ea` |
| **Steel** | `#b6c0cb` | `#7cc4ff` | `#ffd67a` | `#84e0a6` | `#0f1216` | `#ffffff` |
| **Dawn** | `#ff7da0` | `#ffcaa2` | `#ffe28c` | `#8ee6c0` | `#161127` | `#fff2f4` |

The gradients of the same names, from start to end:

| Background | Colors |
|---|---|
| **Harbor** | `#0b3a4a`, `#071a2b`, `#03060d` |
| **Violet** | `#3b1450`, `#1a1038`, `#05050f` |
| **Moss** | `#173a22`, `#0c1f1b`, `#040807` |
| **Ember** | `#4a2408`, `#24100c`, `#080405` |
| **Steel** | `#2b3138`, `#15181d`, `#07080a` |
| **Dawn** | `#41203a`, `#2a1a3e`, `#0a1430`, `#03060d`, from top to bottom |
| **Lamp**, round | `#33303f`, `#14131f`, `#050509` |

## The groups of colors

| Group under **All colors** | How many | Follows |
|---|---|---|
| **Main** | 22 | Main |
| **Second** | 17 | Second |
| **Highlight** | 10 | Highlight |
| **Good** | 6 | Good |
| **Dark** | 8 | Dark |
| **Text** | 13 | Text |
| **Damage** | 9 | Nothing: thermal, chemical, EMP and physical damage, and their critical hits |
| **Enemies** | 5 | Nothing |
| **Hacking** | 4 | Nothing |
| **Map** | 2 | Nothing: fast travel |
| **Others** | 13 | Nothing: Black, Orange, Warning, the relic's blue, tutorials, Street Cred and more |

These are the counts on game 2.5 with Phantom Liberty.

## Files in the project

What you made, which stays when you click **Back to the Game's**:

| File | What |
|---|---|
| `source/theme.json` | The theme: all settings, and a list of the files **Apply** wrote |
| `source/raw/theme/` | Your picture and your fonts |

What **Apply** writes, all under `source/archive/base/`. These go into your mod:

| Folder | Files | When |
|---|---|---|
| `gameplay/gui/common/` | `main_colors.inkstyle`, the list of colors | With any color |
| `gameplay/gui/fullscreen/main_menu/` and `death_menu/` | Nine textures: the red band, the difficulty cards, the death screen | With a main color |
| `gameplay/gui/` in several folders | Up to 17 `.inkstyle` files of screens with colors of their own | With a main color |
| `entities/cameras/3dmap/` | Up to eight files of the map's city | When a color of the map changes |
| `gameplay/gui/fonts/` | One `.fnt` file for each weight you changed | With a font or a size |
| `gameplay/gui/fullscreen/pause_menu/tex/` | `menu_bg_texture.xbm` and a smaller copy | With a background |
| `gameplay/gui/fullscreen/perks/` | The perk screen's copy, in three sizes | With a background |

Do not change these by hand: the next **Apply** would ask whether to write over them. To change one more thing in such a file, finish the theme first, and then edit the file in REDcode's [editor](../redcode/editing.html).

## Move a theme to another project

To use a theme again, or to give it to another modder:

1. In the new project, close the Theme Editor's tab.
2. Copy `source/theme.json` from the old project into the new project's `source` folder.
3. Copy the folder `source/raw/theme` into the new project's `source/raw` folder, if the old project has one.
4. Open the Theme Editor in the new project. It shows the theme, and says "Not applied yet".
5. Click **Apply**.

**You should see** the same theme, and its files under **Archive**.

Give a font or a picture to others only if its license allows it: see [The font's license](fonts.html#the-fonts-license).
