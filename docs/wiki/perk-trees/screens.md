---
title: Your own perk screens
section: REDcode Perk Trees
order: 4
description: "Make a perk screen of your own for Cyberpunk 2077 in REDcode's Perk Trees: perks anywhere, the game's own circuits between them, your title, colors and points, and a button on the Character screen."
reviewed: 2027-01-01
---

# Your own perk <span class="y">screens</span>

A perk screen of your own has room for anything: perks where you put them, the game's own circuits between them, a title, colors and points of its own. A mod can have several. The player opens it with a button on the Character screen, or your mod's script does.

Players need redscript and Codeware, and TweakXL when a level does something by itself. The panel says which.

To learn it by doing, follow [Tutorial: a netrunner screen](screen-tutorial.html). This page explains each part.

| On this page | |
|---|---|
| [Start a screen](#start-a-screen) | Empty, or from one of the game's trees |
| [Perks](#perks) | Put, move, size, and what they do |
| [Links and circuits](#links-and-circuits) | And choosing another circuit |
| [Decoration](#decoration) | Loose circuits and texts |
| [Points](#points) | Its own, or the game's |
| [Colors](#colors) | |
| [In the game](#in-the-game) | The button, buying, giving back |
| [Delete a screen](#delete-a-screen) | |

## Start a screen

1. Open Perk Trees with your project open, and press **New Screen...** at the top.
2. Pick **Empty**, or one of the game's trees to start with a copy of its perks as your own.
3. Type its title, as the player will read it, and press Enter.

**You should see** a dark screen with the title at the top left and the points at the top right, and a tab with its name beside the six trees.

A copy of a tree is yours: nothing you do to it changes the game's tree. Both can be in the game at once.

The screen is a file in your project, `source/perks/<name>.redcode-perkscreen.json`, kept as you work. Its name comes from the title you typed first, and stays when you change the title later.

## Perks

With nothing picked (press `Esc`), the panel has **Add a perk** with five sizes: **Small**, **Medium**, **Large**, and **Relic** and **Large Relic**. Press one, and the perk stands near the middle of what you see.

| To | Do |
|---|---|
| Move | Drag it. Near the same height or column as another perk, a cyan line shows and it snaps there. Hold `Alt` to place it freely |
| Move a little | The arrow keys, and with `Shift` in larger steps |
| Pick several | Hold `Shift` and drag a box around them from an empty spot, or `Ctrl`+click one after another. They move together. `Ctrl+A` picks everything |
| Change its frame | **Size** in its panel |
| Set its price | **Points a level** in its panel, 0 to 100 |
| Take it off | **Delete** in its panel, or the `Delete` key |

Name, icon, levels and texts work as in [the game's trees](changing.html#levels-and-what-they-do), with two differences: a perk can have up to ten levels, and in place of **The Game's** there is **Own Code**, for a level that [your mod's script](code.html) handles. The game's frames show how many levels are bought only on **Medium**.

**In code** is what your script calls the perk, such as `perk_1`. Change it to something you can read, such as `deep_buffer`, before you publish: a save keeps the perk by this name, so a later change looks to the save like another perk.

## Links and circuits

Drag the round handle at a perk's top edge:

- to another perk, and that one needs the first from then on;
- to an empty spot, and a new small perk stands there, linked.

A perk can be bought when everything it needs is bought in full.

The editor joins the two with one of the game's own circuits, turned, mirrored and made longer as needed, and picks again while you move a perk. Click a circuit to choose by hand:

| Button | Does |
|---|---|
| **Next Circuit**, **Previous** | Another one that fits here. The panel says how many there are |
| **Turn** | The same one, turned or mirrored |
| **Automatic** | Lets the editor pick again |
| **Unlink** | Takes the link away |

A circuit you picked stays as long as it fits.

When two perks stand too close or at an odd angle, no circuit may fit. The panel then says **no circuit** beside the link, and with nothing picked it lists all such links. Move one of the two perks a little. The link works in the game either way.

{% include shot.html caption="Choosing a circuit" src="/assets/shots/perk-trees/screen-circuit.webp" alt="A screen of one's own with the circuit between two perks picked, and Next Circuit, Previous, Turn and Automatic in the panel." shows="A screen with a few linked perks. The circuit between two of them is picked, and the panel shows its picture, how many fit, Next Circuit, Previous, Turn, Automatic and Unlink." %}

## Decoration

With nothing picked:

- **Circuit...** puts one of the game's circuits anywhere. It belongs to no perk. In its panel, **Turn** and **Mirror** lay it another way, **Length** or **Height** makes it longer where its picture allows that, and **Locked**, **Ready** and **Bought** choose its color. It keeps that color in the game.
- **Text** puts words on the screen, with a size and a color.

Circuits with small print on them can't be turned or mirrored, since the print would read wrong.

## Points

| Under **Points** | The screen spends | If a player takes your mod out |
|---|---|---|
| **Own** | Points of its own: **At first** is how many V has to begin with, and **For each level of V** how many each level brings | No perk point of the game's is lost |
| **Perk Points** | The game's perk points | Points spent here stay spent. **Reset** in the screen first gives them back |
| **Relic Points** | The game's Relic points | The same |

**Own** is the safer choice. With `3` at first and `1` for each level, a V of level 10 has 12 points: 3, and one for each of the nine levels after the first. Your script can [give more](code.html#your-own-screen), as a reward for a job for example.

## Colors

Three colors dress the whole screen: **Bought**, **Ready** and **Locked**. Frames, icons and circuits follow them, as bright and as dark as in the game. **The Game's** beside each goes back. **Background** is the color behind everything.

Look at each with **Locked**, **Ready** and **Bought** at the top right.

## In the game

**Button on the Character screen**, under **In the game**, is on for a new screen. Apply, pack and install, then open **Character**: a button with your title stands at the right, above **SKILLS**. Turn it off when only your script should open the screen.

In the screen:

| To | Do |
|---|---|
| Read a perk | Point at it: its name, level, what each level does, what it still needs, and the cost |
| Buy a level | Click it |
| Give the last level back | The key named **Refund** at the bottom. Not while another bought perk needs it |
| Give everything back | **RESET** at the bottom left, twice: the first press asks |
| Leave | `Esc` |

What V buys is kept in the save. A level taken from one of the game's perks shows the game's own text, in the player's language.

## Delete a screen

With nothing picked, press **Delete Screen...** at the bottom of the panel and answer **Delete**. The file goes to the recycle bin. Press **Apply** afterwards, so the mod no longer has it.
