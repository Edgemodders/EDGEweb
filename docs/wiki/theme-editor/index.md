---
title: REDcode Theme Editor
nav_title: Overview
section: REDcode Theme Editor
order: 0
description: "REDcode's Theme Editor: give Cyberpunk 2077's menus and HUD new colors, new fonts and a new menu background, and see the game's own screens change as you work. What it is, what it needs, and which page to read."
reviewed: 2027-01-01
---

# Theme <span class="y">Editor</span>

The Theme Editor is a part of [REDcode](../redcode/) that changes how the menus and the HUD of Cyberpunk 2077 look. The HUD is what the game draws over the picture while you play: health, minimap, quest, ammo. You pick colors, fonts and a background, you see the game's own screens change while you work, and the editor writes the files your mod needs. You write no code.

{% include shot.html caption="The Theme Editor with the Violet set" src="/assets/shots/theme-editor/overview.webp" alt="The Theme Editor: Colors, Fonts and Background at the top left, six main colors under them, the game's Escape menu in violet in the middle, and the color Main on the right." shows="The Theme Editor in a project called violet_theme, part Colors, the set Violet picked under Start from, the screen Menu in the preview, Main picked. The whole tab must be visible: the three parts and the main colors on the left, the Escape menu in the middle, the picked color with its box and Glow on the right, and Before, Back to the Game's and Apply at the top right." %}

**New here?** Do the [Quickstart](quickstart.html). In about 15 minutes you have a violet interface in your own game.

| On this page | |
|---|---|
| [What you can change](#what-you-can-change) | Colors, fonts, background |
| [Why you might want it](#why-you-might-want-it) | |
| [What you need](#what-you-need) and [what players need](#what-players-need) | Players need nothing extra |
| [A tour of the screen](#a-tour-of-the-screen) | |
| [What it cannot do](#what-it-cannot-do) | Read this before you plan a big theme |
| [In this section](#in-this-section) | Every page |

## What you can change

| Part | What it does | Page |
|---|---|---|
| **Colors** | You pick six main colors. About 70 other colors of the menus and the HUD follow them. You can also change any color by itself, and how much it glows | [Colors](colors.html) |
| **Fonts** | Puts your own font in the place of any of six of the game's fonts, and makes the text larger or smaller | [Fonts](fonts.html) |
| **Background** | Puts a gradient or a picture behind the pause screens: inventory, cyberware, character and the others | [Background](background.html) |

You can use one part and leave the others alone. A part you do not touch stays the game's own.

## Why you might want it

| If you... | The Theme Editor gives you |
|---|---|
| Are tired of red menus | A new look in six clicks, or one click on a ready set |
| Find the text hard to read | Higher contrast, another font, larger text. See [A high-contrast theme](examples.html#a-high-contrast-theme) |
| Make a mod with a style of its own | Menus and HUD in the colors of your mod |
| Have a picture you love | Its colors for the interface, and the picture behind the inventory. See [Tutorial: colors out of a picture](tutorial-picture.html) |
| Have changed such files by hand before | One tab in place of dozens of game files, and a button that takes them all out again |

## What you need

| You need | Notes |
|---|---|
| [REDcode](../redcode/install.html) with the Theme Editor | It comes with the REDcode release after 0.10.20. In the [EDGEkit](../edgekit/) app REDcode is built in, and everything here works the same |
| The game, and REDbridge running | REDbridge is the small program that reads the game's files for REDcode. REDcode installs it on its first start |
| A project | The folder your mod lives in. The [Quickstart](quickstart.html#1-make-a-project) makes one. A project holds one theme, so use one project for each theme |
| A font or a picture of your own | Only if you want one. `.ttf` and `.otf` fonts, and `.png`, `.jpg`, `.tga`, `.dds`, `.bmp` and `.tiff` pictures |

## What players need

Nothing. A theme is one `.archive` file that replaces files of the game. Players need no [framework](../glossary.html#framework): not ArchiveXL, not redscript, not Codeware.

You can paste this on your mod's page:

> **Requirements:** none. **Install:** with a mod manager, or put the `archive` folder into your Cyberpunk 2077 folder. Start the game again after you install or remove it. **Not compatible** with other mods that replace the menu colors, the interface fonts or the menu background: only one of them can win. If you use one of the game's color-blind settings, the game keeps its own colors for you.

Did you put a font in? Add who made it and its license. See [The font's license](fonts.html#the-fonts-license).

## A tour of the screen

Open it from a project: press `Ctrl+Shift+P`, type `Open Theme Editor` and press Enter. The command is called **REDcode: Open Theme Editor**.

| Where | What |
|---|---|
| Top bar, left | The name of your project |
| Top bar, right | How the theme stands: **The game's own**, **Not applied yet**, **Painting** or **In the project**. Then **Before**, **Back to the Game's** and **Apply** |
| Left side, top | The three parts: **Colors**, **Fonts** and **Background** |
| Left side, below | What there is to pick: colors, fonts, or kinds of background |
| Middle | The preview. For colors and fonts it shows six screens: **Menu**, **HUD**, **Inventory**, **Cyberware**, **Character** and **Map**. For the background it shows the background alone |
| Right side | The settings of what you picked. Press `P` to hide or show this side |

Three buttons matter most:

- **Before**: hold it down to see the game's own look. Let go to see yours.
- **Apply** writes the theme into the project as game files. Nothing reaches the game before you also pack and install.
- **Back to the Game's** takes those files out of the project again. Your settings stay, so **Apply** puts them back.

You never have to save. The editor keeps each change in the project, in `source/theme.json`, and opens again as you left it. `Ctrl+Z` goes one step back, and `Ctrl+Y` forward, over all three parts.

The preview is drawn from your own copy of the game. Where the game would fill in your save, such as the quest, the weapons and the money, the editor puts samples.

## What it cannot do

| | |
|---|---|
| Show changes in the running game | The game reads its colors once, when it starts. Start it again to see new ones |
| Work together with another mod that replaces the same files | One of the two wins. See [Two theme mods together](troubleshooting.html#two-theme-mods-together) |
| Recolor everything | Item rarities, damage types and enemies keep the game's colors, since there a color tells you something. A few single pieces stay red too. The list is on [What keeps the game's colors](colors.html#what-keeps-the-games-colors) |
| Change a theme for some moments only | While a color-blind setting is on, in Johnny's scenes and in a few story scenes, the game uses other lists of colors. Those stay the game's |
| Move, resize or add parts of the interface | It changes colors, fonts and one background, not the layout |
| Change the main menu's video, logo or music | That is the [Startup Editor](../startup-editor/). The red band behind the main menu's lines does follow your colors |

## In this section

| Page | Read it to |
|---|---|
| [Quickstart](quickstart.html) | Get a first theme into the game, from nothing |
| [Colors](colors.html) | Learn the six main colors, Glow, picking by a click, and what follows what |
| [Background](background.html) | Make a gradient, or use a picture |
| [Fonts](fonts.html) | Change a font or the size of the text, and check languages and the license |
| [Tutorial: a calm blue HUD](tutorial-calm-blue.html) | Build a whole theme with exact values |
| [Tutorial: colors out of a picture](tutorial-picture.html) | Start from a photo or a wallpaper |
| [Tutorial: a readable font](tutorial-font.html) | Use a font that also writes Russian and Polish |
| [Short examples](examples.html) | High contrast, larger text, one color alone and more |
| [Troubleshooting](troubleshooting.html) | Find what you see, and what to do |
| [Reference](reference.html) | Every button, key, limit and file |
