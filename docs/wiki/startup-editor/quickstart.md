---
title: "Startup Editor: quickstart"
nav_title: Quickstart
section: REDcode Startup Editor
order: 1
description: "Make a small Cyberpunk 2077 mod with REDcode's Startup Editor that skips the logos, the warning and the trailer, install it, and see the game go to its menu, in about ten minutes."
reviewed: 2027-01-01
---

# Quick<span class="y">start</span>

You make a mod that skips everything the game plays before its main menu, and see it work. It takes about ten minutes, needs no pictures or videos of your own, and your players need nothing but the mod.

Before you start, [REDcode is installed and ready](../redcode/install.html#when-its-ready). These steps say VS Code. [EDGEkit](../edgekit/), which has REDcode built in, is the same.

## 1. Make a project

A **project** is a folder that holds everything your mod is made of.

1. Press `Ctrl+Shift+P`, type `REDcode: New Project` and press Enter.
2. Type the name `fast_start` and press Enter.
3. Choose where the folder goes: anywhere outside the game folder.
4. If VS Code asks whether you trust the folder, say yes. It is yours.

**You should see** VS Code open the folder, and REDcode's **Project** view show `fast_start`.

## 2. Open the editor

1. Press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.

**You should see** a tab with the list **Plays before the main menu**: **Logos**, **Warning** and **Trailer**, each **Skipped**. The line under the list says "Nothing plays before the menu. Skips about 78 s of the game's own." At the top right it says **Not applied yet**.

{% include shot.html caption="A new list: all three parts are skipped" src="/assets/shots/startup-editor/skip-list.webp" alt="The Startup Editor in the project fast_start: Logos, Warning and Trailer, each Skipped, the line Nothing plays before the menu, and Apply at the top right." shows="The Startup Editor just opened in a new project called fast_start: Logos, Warning and Trailer each Skipped, the line 'Nothing plays before the menu. Skips about 78 s of the game's own.', Not applied yet and the yellow Apply button at the top right." %}

A new list skips all three, so there is nothing to change. Two things to know:

- **Warning** is the game's health warning about flashing lights. To keep it, click its **Skipped** button, which then says **Plays**.
- The settings at the right say what the picked row is. Click a row's name to pick it.

## 3. Apply

1. Click **Apply**, the button at the top right.

**You should see** a notification for a few seconds, then **In the project** at the top right. Apply wrote one of the game's files, changed, into your project. The game itself is not changed yet.

## 4. Pack and install

1. Close the game if it is running.
2. In REDcode's sidebar, in the title bar of the **Project** view, click **Pack and Install**, the rocket.

**You should see** a message that the mod was installed. With [EDGEdeck](../edgedeck/), EDGE's mod manager, the mod is in its list as `fast_start`. Without it, REDcode copies the files. See [Pack, install and run](../redcode/pack-install.html).

## 5. Look

1. In the same title bar, click **Run Game**, the play triangle.
2. Wait, and press nothing.

**You should see** a black picture for some seconds where the logos were, and then **Press any key**. No logos, no warning, no trailer. **Press any key** always stays: see [the fastest start](examples.html#example-1-the-fastest-start) for a way past it.

If the logos still play, see [Nothing changed in the game](troubleshooting.html#nothing-changed-in-the-game).

## 6. Take it out again

To have the game's own start back, click the **`...`** menu in the **Project** view's title bar and pick **Uninstall**. Your project stays as it is, and **Pack and Install** puts the mod back.

## Where next

| To | Read |
|---|---|
| Show your team's name, a video and credits | [Tutorial: a team's own start](tutorial-team-start.html) |
| Change the main menu | [Tutorial: a main menu of your own](tutorial-main-menu.html) |
| Know every part of the list | [Before the menu](start.html) |
