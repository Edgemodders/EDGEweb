---
title: New perks in the game's trees
nav_title: New perks
section: REDcode Perk Trees
order: 3
description: "Add perks the game does not have to Cyberpunk 2077's own trees with REDcode's Perk Trees: place them, name them, give them effects, and what happens to them in a save."
reviewed: 2027-01-01
---

# New <span class="y">perks</span>

A new perk stands in one of the game's own trees and behaves like the game's: V buys it with perk points, it needs other perks and is needed by them, and a reset of all perks gives its points back.

Players need TweakXL, redscript and Codeware for it.

## Add one

1. Open Perk Trees and click the tree, for example **Body**.
2. Click an empty part of the picture, so no perk is picked. Press **New Perk** in the panel.

   **You should see** the button lit, a cyan frame on every empty place, and **Click an empty place.** over the picture. `Esc` stops it.
3. Click one of the cyan frames.

   **You should see** a perk with an icon there, picked, and called **New Perk** in the panel.
4. Type its name, for example `Second Wind`, and pick an **Icon...**.
5. Give it an effect: press **Add Stat...**, pick **Health**, and type `40`. Everything about levels, stats and texts is as for the game's perks: see [Levels and what they do](changing.html#levels-and-what-they-do).
6. Say what it needs: drag from the round handle on another perk to yours. See [Say what a perk needs](changing.html#say-what-a-perk-needs).
7. Press **Apply**, then pack and install.

{% include shot.html caption="Choosing a place" src="/assets/shots/perk-trees/new-perk-places.webp" alt="The Body tree after pressing New Perk: cyan frames on all empty places and the line Click an empty place." shows="Body right after pressing New Perk: the button lit in the panel, cyan frames around every empty place in the tree, and the line Click an empty place. over the picture." %}

The place decides whether it is small, large or a diamond, and which tier it starts with, as when you [move a perk](changing.html#move-a-perk). You can move it, swap it and link it like any other.

## How many fit

A tree has as many new perks as it has empty places. **Body** has 17. **Relic** has none: take one of its perks out first, then press **New Perk** and click the place. A new perk in **Relic** costs one Relic point for each level.

Need more room? Make [a screen of your own](screens.html).

## One kind of effect more

Beside **From a Perk...** and **Stats**, a new perk has **Own Code**: the level does nothing by itself, and your mod's script asks whether V has it. The panel shows the line to use under **In code**. See [Perks and your own code](code.html#a-new-perk-in-the-games-trees).

## Take one out again

Before your first **Apply**, **Take Out** removes it and that is all.

After an **Apply**, somebody may have a save with it. So the perk stays listed under **Taken out** in the panel when no perk is picked, and your mod gives its points back to every save that has it. Press **Forget** beside it only when nobody has played with it: that leaves it out of your mod altogether.

A name in code, such as `perk_1`, is never used twice. The next new perk gets the next free number, so an old save never takes one for the other.

## New perks in a save

| | |
|---|---|
| V saves and loads | Everything as it was |
| V resets all perks | The new ones are given back too |
| The player takes your mod out | The game does not know the perk, so it is gone from the screen, with the points V spent on it. Say on your mod's page to refund these perks first |
| The player puts your mod in again | The script buys the perk back as it was, without asking for points again |
| A newer version of your mod has fewer levels, or no such perk | The points for what is missing come back |
