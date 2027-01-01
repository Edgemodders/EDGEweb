---
title: "Startup Editor: short examples"
nav_title: Short examples
section: REDcode Startup Editor
order: 9
description: "Four complete small examples for the Startup Editor with every value to type: the fastest start, a flashing lights warning of your own, a notice for a test version of a mod, and your logo in place of the game's logos."
reviewed: 2027-01-01
---

# Short <span class="y">examples</span>

Four small starts, each complete. Every one begins with a [project](../redcode/projects.html#make-a-new-project) open in VS Code and the Startup Editor in sight: press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.

Every one ends the same way. Click **Apply** at the top right, close the game, click **Pack and Install** (the rocket) in the title bar of REDcode's **Project** view, and then **Run Game** (the play triangle).

| Example | For | Time |
|---|---|---|
| [1. The fastest start](#example-1-the-fastest-start) | Yourself, when you test mods | 3 minutes |
| [2. A warning of your own](#example-2-a-warning-of-your-own) | A mod with flashing lights | 5 minutes |
| [3. A notice for a test version](#example-3-a-notice-for-a-test-version) | A mod that is not finished | 5 minutes |
| [4. Your logo in place of the logos](#example-4-your-logo-in-place-of-the-logos) | A mod with a logo | 10 minutes |

Longer ones: [a team's own start](tutorial-team-start.html) and [a main menu of your own](tutorial-main-menu.html).

## Example 1: the fastest start

Nothing plays, and the game goes on to its menu by itself.

**In the editor**

1. Check that **Logos**, **Warning** and **Trailer** all say **Skipped**.
2. Click **Apply**, then pack and install as above.

The sounds of these three parts belong to the same files, so they should be gone too. Nobody has listened for that yet.

**Past Press any key**

No mod can do this. The game has a start option for it: `-skipStartScreen`.

| You start the game with | Do this |
|---|---|
| Steam | In Steam's library, right-click Cyberpunk 2077, pick **Properties**, and type `-skipStartScreen` into the launch options |
| A shortcut | Right-click the shortcut, pick **Properties**, and add a space and `-skipStartScreen` at the end of **Target** |

It was tried with the game's own `Cyberpunk2077.exe`. Through Steam, and together with REDcode's **Run Game**, it was not. It is a setting of your PC and not part of your mod, so players have to do it themselves.

**You should see** a black picture for a while, and then the main menu, with nothing pressed.

## Example 2: a warning of your own

Your mod has strobing lights. You skip the game's start, and say in your own words what comes.

1. Click the name **Logos** in the list, then **Add Notice** under it.
2. Type `FLASHING LIGHTS`. The heading is marked already, so this replaces it.
3. In the heading's settings, click the color box at **Color** and set `#fcee0a`, the game's yellow.
4. In the picture, click the second text. In **Words**, type:

   ```text
   This mod has strobing lights and fast cuts.
   They can cause seizures in some people.
   You can turn them off in the mod's settings.
   ```

   Leave the last line out if your mod has no such setting.

5. Click the empty black of the picture. At the right, type `Flashing lights` into **Name** and `8` into **Length**, and press Enter.
6. Click **Play** above the timeline, and read it at a calm pace. If 8 seconds are not enough, type more.

**You should see** in the list: **Logos** skipped, **Flashing lights** `8 s` **Plays**, **Warning** skipped, **Trailer** skipped. In the game your warning comes first and alone.

Your text is in one language. The game's own warning is in the player's language. To keep that one as well, click **Skipped** on **Warning**, so that it says **Plays**.

## Example 3: a notice for a test version

People try your mod before it is finished. Tell them the version and where to report faults.

1. Click the name **Logos** in the list, then **Add Notice** under it.
2. Type `TEST VERSION 0.3`.
3. In the picture, click the second text. In **Words**, type:

   ```text
   Things will break. Make a save of its own for this.
   Tell us what broke: the mod's page, under Bugs
   ```

4. Under the picture, click **Box**. At the right, under **Place**, type `1024` into **Width**, `24` into **Height**, `512` into **Across** and `12` into **Down**, and press Enter after each.
5. Click **Duplicate**, at the bottom of the box's settings. Type `564` into **Down** and press Enter, and `512` into **Across**.
6. Click the empty black between the texts. Type `Test version` into **Name** and `6` into **Length**, and press Enter.

**You should see** the notice between two yellow bars, one at the top edge and one at the bottom.

For the next version, click the heading in the picture and type the new number. For the finished mod, click **Plays** on the row so that it says **Skipped**, and **Apply** again. The notice stays in your project for the next test.

## Example 4: your logo in place of the logos

Your logo shows for four seconds, and the game's warning and trailer stay as they are. You need a logo as a PNG of 1000 pixels or wider.

1. Click the name **Logos** in the list, then **Add Card** under it.
2. Type `Our logo` into **Name** and `4` into **Length**, and press Enter.
3. Under the picture, click **Picture** and pick your PNG. It comes in at the middle, at most four fifths as large as the screen.
4. Drag one of its corners to make it smaller. It keeps its form.
5. Under **Place**, type `512` into **Across** and `288` into **Down**. That is the exact middle.
6. Under **Time**, type `0.5` into **Fade In** and `0.5` into **Fade Out**, and press Enter after each.
7. Click **Add Move** above the timeline and pick **Light**. Drag the new clip **Light** on the timeline so that it begins at 1.5 seconds.
8. In the list, click **Skipped** on **Warning** and on **Trailer**, so that both say **Plays**. **Logos** stays **Skipped**.
9. Click **Play** above the timeline.

**You should see** your logo come up softly, a band of light pass over it, and the logo fade. The line under the list says "Plays for about 70 s before the menu. Skips about 12 s of the game's own."

A light cannot be seen on a logo that is white all over. Give it a color with **Tint**, or use **Grow** instead.

{% include shot.html caption="A logo with a light passing over it" src="/assets/shots/startup-editor/our-logo.webp" alt="The card Our logo in the Startup Editor: a logo in the middle with a band of light on it, and its track with the clip Light." shows="The Startup Editor with a card Our logo picked: a colored logo made for this picture in the middle, the band of light halfway over it, the clip Light on its track at 1.5 to 2.5 seconds, and in the list Logos Skipped, Our logo Plays, Warning Plays, Trailer Plays." %}
