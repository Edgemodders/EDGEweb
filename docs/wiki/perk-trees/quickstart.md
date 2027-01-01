---
title: "Perk Trees: quickstart"
nav_title: Quickstart
section: REDcode Perk Trees
order: 1
description: "Give a perk in Cyberpunk 2077 a second level with REDcode's Perk Trees, and buy it in the game: start to finish in about fifteen minutes, no code."
reviewed: 2027-01-01
---

# Quick<span class="y">start</span>

You give the perk **Fury Road** a second level that raises V's health by 100, and buy it in the game. Allow about fifteen minutes.

You need REDcode set up ([Install and set up](../redcode/install.html)), and TweakXL and redscript in the game ([Get the frameworks](../edgedeck/frameworks.html)). EDGEkit has REDcode built in, and every step is the same there.

For the last part you need a save where V has Body 4 or more and two perk points to spend.

## 1. Open the editor

1. Open your project's folder in VS Code. With no project yet, press `Ctrl+Shift+P`, type `New Project` and press Enter, name it `my_first_mod`, and choose where it goes. See [Make a new project](../redcode/projects.html#make-a-new-project).
2. Press `Ctrl+Shift+P`, type `Open Perk Trees` and press Enter.

The first time, REDcode reads the game's perk screens, which takes about half a minute. After that they open at once.

**You should see** the **Body** tree in gold, and at the top right **The game's own**.

## 2. Add the level

1. In the bottom row, click the large perk at the right. Its name shows when you point at it: **Fury Road**.
2. In the panel on the right, press **Add Level**. Below **Level 1** there is now a **Level 2**.
3. Under **Level 2**, press **Stats**.
4. Press **Add Stat...**, type `health` in the **Filter** box, and click **Health**.
5. Leave the list beside it on **Add**, and type `100` in the number box.

**You should see** **Health +100** as the text of Level 2. The perk in the tree says **2/2**, and a small cyan dot marks it as changed. At the top right it says **Not applied yet**.

{% include shot.html caption="A second level" src="/assets/shots/perk-trees/quickstart-level.webp" alt="Fury Road picked in the Body tree with 2/2 on its cell, and in the panel Level 2 with Stats lit, Health, Add and 100." shows="The Body tree with Fury Road picked. In the panel, Level 2 with Stats lit, the stat line Health, Add, 100, and the text Health +100. The cell in the tree says 2/2, and the bar says Not applied yet." %}

A line in the panel says that the game's scripts know this perk by name. Level 1 is as it was, so nothing is lost here. See [A perk the game's scripts know](changing.html#a-perk-the-games-scripts-know).

## 3. Apply

Press **Apply** at the top right.

**You should see** **In the project**. REDcode has written one small file for TweakXL under `source/resources/r6` in your project. Some changes, such as taking a perk out, also need a file for redscript, and REDcode then writes that too.

## 4. Into the game

1. Close the game if it is running.
2. In REDcode's **Project** view, press **Pack and Install** (the rocket). See [Pack, install and run](../redcode/pack-install.html).
3. Press **Run Game** (the play triangle).
4. Load your save. Save it under a new name before you buy anything, so you can go back.
5. Open the menu, click **Character**, then **Body**.
6. Point at **Fury Road**, in the bottom row at the right. Buy it twice.

**You should see** **Fury Road** with two levels, the second saying **Health +100**, and V's highest health 100 higher after the second one.

## What next

- Change more about the same perk: [Change the game's trees](changing.html).
- Copy a finished change: [Examples](examples.html).
- Take it out again: press **Back to the Game's** in the editor, then **Pack and Install** again. Your changes stay in the editor. Before you take a mod out that players have used, read [Before a player takes your mod out](troubleshooting.html#before-a-player-takes-your-mod-out).
