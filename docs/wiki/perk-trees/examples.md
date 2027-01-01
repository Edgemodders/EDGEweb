---
title: "Perk Trees: examples"
nav_title: Examples
section: REDcode Perk Trees
order: 7
description: "Worked examples for REDcode's Perk Trees in Cyberpunk 2077: a small perk with three levels, two perks swapped, a late perk made early, a new order to buy in, and more RAM, each with the values to type."
reviewed: 2027-01-01
---

# <span class="y">Examples</span>

Each example is a complete change with the values to type. Open your project, then Perk Trees, and press **Apply** at the end of each. See the [Quickstart](quickstart.html) for getting a change into the game.

| Example | Shows |
|---|---|
| [A small perk with three levels](#a-small-perk-with-three-levels) | The three kinds of effect, one after another |
| [Two perks change places](#two-perks-change-places) | Swapping |
| [A late perk, early](#a-late-perk-early) | Another row, and a need taken away |
| [Another order to buy in](#another-order-to-buy-in) | A new need |
| [More RAM for a netrunner](#more-ram-for-a-netrunner) | A level added to one of the larger perks |
| [A tree for a harder game](#a-tree-for-a-harder-game) | Numbers below zero |

For a perk of your own, see [New perks](new-perks.html), and for a whole screen [the tutorial](screen-tutorial.html).

## A small perk with three levels

**Army of One** in **Body** becomes a health perk with three levels.

1. Click **Body**, then the small perk **Army of One** in the bottom row. Point at the small ones to see their names.
2. In the panel, type `Thick Skin` as its name, and choose an **Icon...**.
3. Under **What it does**, press **From a Perk...**, type `Adrenaline Rush`, and click the row with **+35 Max Health**.
4. Press **Add Level**. Under **Level 2** press **Stats**, and take away any lines it starts with. Press **Add Stat...**, pick **Health**, and type `100`.
5. Press **Add Level**. Under **Level 3**, change **Add** to **Add %** and type `10`.
6. In Level 3's text box, type `Your skin is armor now. Health +10%.`

In the game it costs three points, and gives 35 health, then 100 more, then a tenth of everything.

## Two perks change places

**Speed Junkie** gets the large cell of **Fury Road**.

1. In **Body**, drag **Speed Junkie** onto **Fury Road**, the large one at the right of the bottom row, and let go.

Speed Junkie is large now, and Fury Road small. What they do is the same as before. Speed Junkie still needs **Painkiller**: the dotted line shows that the game has no line there. To make it free to buy, click the cross beside **Painkiller** under **Needs**.

## A late perk, early

**Fly Swatter** asks for Body 9 and **Wrecking Ball**. Here V can have it at Body 4, with nothing before it.

1. In **Body**, drag **Fly Swatter** from the right of the second row to the large empty place at the left of the bottom row.
2. In the panel, click the cross beside **Wrecking Ball** under **Needs**.

The panel says **Rookie** and **Asks for Body 4**, since a perk takes the tier of its new row.

## Another order to buy in

**Dorph-head** should come only after **Army of One**.

1. In **Body**, point at **Army of One** and drag from its round handle to **Dorph-head**.

There is no line in the game between these two, so tell the player: click Dorph-head, and add a line to its text, for example `Requires Army of One.`

## More RAM for a netrunner

**Carhacker** in **Intelligence** gets a second level with one more RAM.

1. Click **Intelligence**, then the large perk **Carhacker** in the bottom row.
2. Press **Add Level**. Under **Level 2** press **Stats**, and take away any lines it starts with.
3. Press **Add Stat...**, type `RAM`, click **RAM**, and leave **Add** and `1`.

**Why Carhacker?** No other perk needs it. When you add a level to a perk that others need, such as **Optimization**, V must buy the new level too before those open. Good to know before you choose, and a fine way to make a branch cost more.

## A tree for a harder game

Perks can cost something too. **Painkiller** keeps its slow healing and takes 20 health.

1. In **Body**, click **Painkiller**.
2. Under **What it does**, press **Stats**. Its three lines stay there as numbers.
3. Press **Add Stat...**, pick **Health**, leave **Add**, and type `-20`.
4. Type in the text box: `Unlocks slow Health Regen in combat. Health -20.`

Do this only with perks whose numbers are all in the list. Where the panel says that the game's scripts know the perk, or where **Stats** starts empty, a part of what the perk did is not in numbers and would be lost.
