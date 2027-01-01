---
title: "Tutorial: a readable font for every language"
nav_title: "Tutorial: a readable font"
section: REDcode Theme Editor
order: 7
description: "Replace the main font of Cyberpunk 2077's menus and HUD with Fira Sans, a free font that also writes Polish, Czech, Turkish, Russian and Ukrainian, and share it correctly in a mod."
reviewed: 2027-01-01
---

# Tutorial: a <span class="y">readable font</span>

The game's main font, Rajdhani, is narrow and technical. Some players find it hard to read. In this tutorial you replace it with **Fira Sans**, a clear font made for screens, and you do it so that players with Polish or Russian text get it too. It takes about 15 minutes.

Fira Sans is free, its license lets you share it in a mod, and it has the letters of every language the editor checks: English, French, German, Italian, Spanish, Portuguese, Polish, Czech, Hungarian and Turkish, and Russian and Ukrainian too.

| On this page | |
|---|---|
| [1. Get the font](#1-get-the-font) | |
| [2. Put it in](#2-put-it-in) | Four weights at once |
| [3. Check the size](#3-check-the-size) | |
| [4. Check the languages](#4-check-the-languages) | |
| [5. Into the game](#5-into-the-game) | In Russian and Polish too |
| [6. Share it correctly](#6-share-it-correctly) | The license file |

## 1. Get the font

1. Open [Fira Sans on Google Fonts](https://fonts.google.com/specimen/Fira+Sans) and download the family. You get a `.zip` file.
2. Extract it into a folder of its own, for example `Downloads\Fira_Sans`.
3. In that folder find these five files: `FiraSans-Regular.ttf`, `FiraSans-Medium.ttf`, `FiraSans-SemiBold.ttf`, `FiraSans-Bold.ttf` and `OFL.txt`, the license.

You do not need to install the font in Windows.

Why these four? The game's main font has four weights: Regular, Medium, Semi-Bold and Bold. With a file for each, bold text stays bold.

## 2. Put it in

1. Make a project called `readable_font` with **REDcode: New Project...**.
2. Open the Theme Editor: `Ctrl+Shift+P`, type `Open Theme Editor`, Enter.
3. At the top left, click **Fonts**. On the left, click **Main**.
4. On the right, click **Choose Font...**.
5. In the file window open the `Fira_Sans` folder. Click `FiraSans-Regular.ttf`, hold `Ctrl`, and click `FiraSans-Medium.ttf`, `FiraSans-SemiBold.ttf` and `FiraSans-Bold.ttf`. Press **Choose**.

**You should see** the Escape menu in the new font. On the right, under **Weights**, each row names its file: **Regular** says Fira Sans Regular, **Medium** says Fira Sans Medium, **Semi-Bold** says Fira Sans SemiBold, and **Bold** says Fira Sans Bold.

{% include shot.html caption="Fira Sans for the main font" src="/assets/shots/theme-editor/font-fira.webp" alt="The character screen in the Theme Editor's preview with Fira Sans, and on the right the lines about languages and the license." shows="Project readable_font, part Fonts, row Main, Fira Sans in all four weights, screen Character in the preview. The right side scrolled so that Weights, 'Russian and Ukrainian get it too.', the line about Chinese and Japanese, and the line about the license are visible." %}

## 3. Check the size

Fira Sans is wider than Rajdhani. At the same size its text would run out of its place, so the editor sets **Size** to 89%. Under the slider it says: "Its text is as wide as the game's."

1. Click **Menu**, **HUD**, **Inventory**, **Cyberware**, **Character** and **Map** above the preview, and look for text that touches something.
2. Would you like it larger? Drag **Size** to 95%. The line now says that the text is 6% wider than the game's. That usually fits. From 9% on the editor warns you.

Look at **Character** in particular: TECHNICAL ABILITY is one of the longest headings.

## 4. Check the languages

Read the lines on the right, under **Weights**:

| The line | Means |
|---|---|
| "Russian and Ukrainian get it too." | The font has their letters |
| "Chinese, Japanese, Korean, Thai and Arabic keep the game's fonts." | Always so. Those players see no change |
| No line that begins with "It lacks letters of" | No other language has gaps |

If you try another font and the editor says, for example, "It lacks letters of Polish and Czech. A player with that language sees gaps in the text.", choose another font, or say on your mod's page which languages it is for.

## 5. Into the game

1. Click **Apply** and wait for "In the project". It takes about half a minute the first time.
2. Close the game, click **Pack and Install** in REDcode's Project view, then **Run Game**.
3. Load a save and look at the Escape menu, the inventory, a quest and a subtitle.
4. Open the game's **Settings**, then **Language**, and set the text language to Polish. Look at a menu. Then set it to Russian, and then back to yours.

**You should see** the new font in all of them, without gaps or empty boxes.

This way was tested in the game with another font, Comic Sans, in English, Polish and Russian: every letter was there, and no text was seen to run out of its place. Fira Sans was checked in the editor for its letters, its width and its license, but not looked at in the game.

## 6. Share it correctly

The font is now part of your mod, so its license goes along.

1. In REDcode's Project view click **Pack**.
2. Open the `packed` folder and make a `.zip` of what is inside it, as on [Sharing your mod](../redcode/pack-install.html#sharing-your-mod).
3. Put `OFL.txt` into the `.zip` too, beside the `archive` folder.
4. Write on your mod's page:

> This mod contains the font Fira Sans, Copyright (c) 2012-2015, The Mozilla Foundation and Telefonica S.A., under the SIL Open Font License 1.1. The license is in the file `OFL.txt` in the download. The font's size was adapted for the game.

Before you use another font, read [The font's license](fonts.html#the-fonts-license).

## Go on

- Add [High contrast](examples.html#a-high-contrast-theme) colors to the same project for a theme that is easy to read in every way.
- Leave **Code** as it is. Those lines are decoration, and the narrow look belongs to them.
