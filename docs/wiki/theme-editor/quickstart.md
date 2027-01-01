---
title: "Theme Editor quickstart: violet menus"
nav_title: Quickstart
section: REDcode Theme Editor
order: 1
description: "A first theme from start to finish in about 15 minutes: make a project, pick the ready set Violet, give it a violet background, apply, pack, install and see it in the game."
reviewed: 2027-01-01
---

# Theme Editor <span class="y">quickstart</span>

You give the game's menus and HUD a violet look and see it in your own game. Allow about 15 minutes. You write no code, and you can take it all out again.

You need REDcode, set up as on [Install and set up REDcode](../redcode/install.html): it knows your game folder, and REDbridge runs. The [EDGEkit](../edgekit/) app has REDcode built in. Where this page says VS Code, EDGEkit is the same.

## 1. Make a project

A project is the folder your mod lives in.

1. In VS Code press `Ctrl+Shift+P`, type `New Project` and pick **REDcode: New Project...**.
2. Type `violet_theme` as the name and press Enter. Use small letters and no spaces.
3. Choose where the folder goes, for example your Documents folder. Do not choose the game's folder.
4. Let VS Code open the new folder. If it asks whether you trust the authors, answer yes.

**You should see** `violet_theme` in REDcode's Project view, with **Archive**, **Raw**, **Resources** and **Packed** under it.

## 2. Open the Theme Editor

1. Press `Ctrl+Shift+P`, type `Open Theme Editor` and press Enter.
2. Wait. The first time, the editor reads the game's colors and screens, which takes up to half a minute.

**You should see** the game's Escape menu in its own red, with **SAVE GAME** picked in yellow. On the left are six **Main colors**. At the top right it says "The game's own".

## 3. Pick the colors

1. At the top left, click **Colors** if it is not picked yet.
2. On the left, under **Start from**, click **Violet**.
3. Above the preview, click **HUD**, then **Inventory**, then **Map** to look at other screens.
4. Press **Before** at the top and hold it. Then let go.

**You should see** violet lines and frames on every screen, and red ones while you hold **Before**. At the top right it says "Not applied yet".

{% include shot.html caption="Violet in the preview" src="/assets/shots/theme-editor/quickstart-violet.webp" alt="The Theme Editor with Violet picked under Start from and the HUD in the preview: health bar, quest and ammo in violet, light blue and pink." shows="The Theme Editor in the project violet_theme, part Colors, Violet clicked under Start from, and the screen HUD in the preview. The status at the top right must read 'Not applied yet'." %}

## 4. Pick the background

1. At the top left, click **Background**.
2. Under **Start from**, click **Violet**.

**You should see** a gradient from violet at the top left to nearly black at the bottom right, with a dashed line over it. The line is for changing the gradient. It is not in the game.

## 5. Write it into the project

1. At the top right, click **Apply**.
2. Wait until it says "In the project". The first time takes one to two minutes, since the editor reads and repaints some of the game's own pictures. Later it is much faster.

**You should see** new files under **Archive** in the Project view, in `base\gameplay\gui`.

## 6. Into the game

1. Close the game if it is running.
2. In the title bar of REDcode's Project view, click **Pack and Install**, the rocket. See [Pack and Install](../redcode/pack-install.html#install) for what it does with and without [EDGEdeck](../edgedeck/).
3. Click **Run Game**, the play triangle beside it, and load a save.
4. Press `Esc`. Then open **Inventory**, **Cyberware**, **Character** and **Map** from the game's menu.

**You should see** violet menus with light blue and pink in them, the violet background behind the inventory, and violet houses on the map. In the HUD the minimap's frame and the health corner are violet.

{% include shot.html caption="The Escape menu in the game" src="/assets/shots/theme-editor/quickstart-in-game.webp" alt="Cyberpunk 2077's Escape menu in violet, with the line the player is on in pink." shows="In the game, with violet_theme installed: the Escape menu, with the band behind the lines violet and the picked line pink." %}

A few things stay red or in another color, and that is right: see [What keeps the game's colors](colors.html#what-keeps-the-games-colors).

Something else looks wrong? See [Troubleshooting](troubleshooting.html#in-the-game).

## Change something and look again

1. Go back to the Theme Editor and change a color.
2. Click **Apply** and wait for "In the project".
3. Close the game, click **Pack and Install**, and start the game again.

Always start the game again. It reads its colors once, when it starts.

## Take it out again

| You want to | Do this |
|---|---|
| Have the game as it was, and keep your theme | In REDcode's Project view open the **`...`** menu and click **Uninstall**, with the game closed |
| Take the theme out of the project too | In the Theme Editor click **Back to the Game's**, then **Take Out**. Your settings stay in the editor |

## Where next

| To | Read |
|---|---|
| Choose your own colors | [Colors](colors.html) |
| Build a full theme with values to type | [Tutorial: a calm blue HUD](tutorial-calm-blue.html) |
| Put a photo behind the inventory | [Background](background.html#a-picture) |
| Change the font | [Fonts](fonts.html) |
| Share your theme | [Sharing your mod](../redcode/pack-install.html#sharing-your-mod), and [what to tell players](index.html#what-players-need) |
