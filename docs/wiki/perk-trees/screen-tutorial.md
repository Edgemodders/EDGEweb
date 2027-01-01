---
title: "Tutorial: a netrunner perk screen"
nav_title: "Tutorial: a netrunner screen"
section: REDcode Perk Trees
order: 5
description: "A worked example: a new perk screen called Netrunning with four linked perks, its own points and colors, made in REDcode's Perk Trees and opened from Cyberpunk 2077's Character screen."
reviewed: 2027-01-01
---

# Tutorial: a netrunner <span class="y">screen</span>

You make a small screen called **Netrunning**: one perk in the middle, two that open from it, and a large one at the end, with points of its own. Allow twenty minutes. Every value to type is here.

You need a project open in REDcode, and redscript, Codeware and TweakXL in the game.

| Perk | Size | Does | Needs |
|---|---|---|---|
| **Deep Buffer** | Medium, two levels | One more RAM at each level | |
| **Hot Payload** | Small | 10% more quickhack damage | Deep Buffer |
| **Clean Trace** | Small | Quickhacks are harder to trace, as the game's **Encryption** | Deep Buffer |
| **Ghost Market** | Large | Nothing yet: [your script](code.html) can use it | Hot Payload and Clean Trace |

## 1. The screen

1. Press `Ctrl+Shift+P`, type `Open Perk Trees` and press Enter.
2. Press **New Screen...** at the top and pick **Empty**.
3. Type `Netrunning` and press Enter.

**You should see** **NETRUNNING** at the top left, and **Netrunning** lit beside the six trees.

## 2. Deep Buffer

1. Under **Add a perk**, press **Medium**. A perk stands in the middle, picked.
2. Drag it down, to about a third from the bottom of the screen.
3. In the panel, type `Deep Buffer` as its name.
4. Press **Icon...** and choose a picture.
5. Click in the box beside **In code**, type `deep_buffer` and press Enter.
6. Press **Add Stat...**, type `RAM` in **Filter**, and click **RAM**. Leave **Add** and `1`.
7. Press **Add Level**.

**You should see** **Level 1** and **Level 2**, both saying **RAM +1**. Levels add up, so V has two more RAM after both.

## 3. Two that open from it

1. Point at Deep Buffer. Drag the round handle at its top edge to an empty spot up and to the left, and let go. A small perk stands there, joined by a circuit.
2. Type `Hot Payload` as its name, and `hot_payload` beside **In code**.
3. Press **Add Stat...**, type `quickhack damage`, click **Quickhack Damage Bonus Multiplier**, and type `0.1`.
4. The automatic text is hard to read. In the text box type `+10% quickhack damage.`
5. Drag Deep Buffer's handle again, this time up and to the right. Name this one `Clean Trace`, and `clean_trace` beside **In code**.
6. Press **From a Perk...**, type `Encryption`, and click the row. The text is the game's own: 30% less traceability for all quickhacks.

Drag the two until they stand at the same height. A cyan line shows when they do.

## 4. Ghost Market

1. Press `Esc`, then **Large** under **Add a perk**.
2. Drag it to the top, above the middle of the other two.
3. Name it `Ghost Market`, and type `ghost_market` beside **In code**.
4. Type `3` in **Points a level**.
5. Press **Own Code**, and type `A buyer pays 5,000 eddies for your data.` as its text.
6. Drag the handle of Hot Payload to Ghost Market, then the handle of Clean Trace to Ghost Market.

**You should see** both under **Needs** in Ghost Market's panel, and a circuit to each. If the panel says **no circuit** beside one, move Ghost Market a little up or down.

{% include shot.html caption="The four perks" src="/assets/shots/perk-trees/tutorial-screen.webp" alt="The Netrunning screen: Deep Buffer below, Hot Payload and Clean Trace left and right above it, Ghost Market on top, joined by circuits in the screen's own green." shows="The finished Netrunning screen after step 5 with Bought lit at the top right: four linked perks in the color #00e5a0, the title NETRUNNING, and nothing picked, so the panel shows Points and Colors." %}

## 5. Points and colors

1. Press `Esc`. Under **Points**, leave **Own**. Type `3` beside **At first** and `1` beside **For each level of V**.
2. Under **Colors**, click the box beside **Bought** and choose `#00e5a0`.
3. Press **Locked**, **Ready** and **Bought** at the top right in turn, and see that you like all three.

## 6. Into the game

1. Press **Apply**. **You should see** **In the project**.
2. Close the game. In the **Project** view, press **Pack and Install**, then **Run Game**. See [Pack, install and run](../redcode/pack-install.html).
3. Load a save, and save it under a new name.
4. Open the menu and click **Character**. At the right, above **SKILLS**, click **NETRUNNING**.
5. Buy Deep Buffer twice.

**You should see** its count go to **2/2**, the circuits to Hot Payload and Clean Trace light up, and V with two more RAM.

## Make it pay

Ghost Market does nothing by itself. [Perks and your own code](code.html#example-a-perk-that-pays) has the small script that makes it pay, line by line.
