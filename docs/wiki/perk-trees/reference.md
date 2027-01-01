---
title: "Perk Trees: reference"
nav_title: Reference
section: REDcode Perk Trees
order: 8
description: "Keys, mouse, limits and files of REDcode's Perk Trees for Cyberpunk 2077: what each key does, how many levels and perks fit, and what Apply writes into the project."
reviewed: 2027-01-01
---

# <span class="y">Reference</span>

## Mouse

| On the picture | Does |
|---|---|
| Wheel | Zooms at the pointer |
| Drag beside the perks | Moves the picture |
| Click a perk | Picks it and opens its panel |
| Drag a perk | Moves it, or swaps it with the one you let go on |
| Drag the round handle | Links: the perk you let go on needs the first |
| `Ctrl`+click or `Shift`+click | On your own screen: picks one more |
| `Shift`+drag from an empty spot | On your own screen: picks everything in the box |
| `Alt` while dragging | On your own screen: no snapping |

The panel's edge can be dragged to make it wider, and the arrow on it folds the panel away. Picking a perk opens it again.

## Keys

| Key | Does |
|---|---|
| `F` | Shows the whole screen, as **Fit** |
| `Ctrl+Z`, `Ctrl+Y` | Undo and Redo. A row of letters typed in one box is one step |
| `Delete` | Takes out what is picked |
| `Esc` | Leaves a box, closes a list, stops **New Perk**, or picks nothing |
| `Ctrl+A` | On your own screen: picks everything |
| Arrow keys | On your own screen: move what is picked. With `Shift`, in larger steps |
| `Enter` in a list | Takes the first row that matches the **Filter** |

## Limits

| | The game's trees | Your own screens |
|---|---|---|
| Levels for each perk | 3 | 10 |
| Points for each level | 1 | 0 to 100 |
| Places | The empty ones of the tree | Anywhere |
| Points at first, and for each level of V | | Up to 1,000, and up to 100 |
| Text size | The game's | 16 to 300 |

## Files

What you change is kept under `source/perks` in your project. These files are yours to keep, for example in Git, and are not packed:

| File | Holds |
|---|---|
| `source/perks/game.redcode-perks.json` | Your changes to the game's trees, and your new perks |
| `source/perks/<screen>.redcode-perkscreen.json` | One screen of your own |

**Apply** writes what the game reads, under `source/resources`. `<mod>` is your mod's name in small letters:

| File | When |
|---|---|
| `r6/tweaks/<mod>/perk_trees.yaml` | The game's trees are changed, or have new perks |
| `r6/scripts/<mod>/perk_trees.reds` | A save has to be put right, or there are new perks |
| `r6/scripts/<mod>/perk_screens.reds` | There is a screen of your own. All of them are in this one file |
| `r6/tweaks/<mod>/perk_screens.yaml` | A level on your screens does something by itself |

Don't edit these four: the next **Apply** writes them again. It asks first when one was changed since, or when a file of that name is there already. Keep your own tweaks and scripts in files with other names.

**Back to the Game's** takes out what **Apply** wrote. A file somebody changed since stays, and REDcode names it.

## Where else to open it

- The **`...`** menu of the **TweakDB** view has **Open Perk Trees**.
- **TweakDB Record** in a perk's panel opens its record, with everything the game keeps about it. See [TweakDB and tweaks](../redcode/tweakdb.html).
