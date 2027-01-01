---
title: Change the game's perk trees
nav_title: Change the game's trees
section: REDcode Perk Trees
order: 2
description: "Move, swap, link and take out Cyberpunk 2077's perks in REDcode's Perk Trees, and give each its own name, icon, tier, texts and levels. What changes in older saves, and what the game's scripts keep."
reviewed: 2027-01-01
---

# Change the game's <span class="y">trees</span>

Everything you can do with the game's own perks. Open the editor first: press `Ctrl+Shift+P`, type `Open Perk Trees` and press Enter, with your project open.

| On this page | |
|---|---|
| [Move a perk](#move-a-perk) | To an empty place, or to change places with another |
| [Say what a perk needs](#say-what-a-perk-needs) | The lines between perks |
| [Name and icon](#name-and-icon) | |
| [Tier](#tier) | How much of the attribute it asks for |
| [Levels and what they do](#levels-and-what-they-do) | Effects, stats, and the text the player reads |
| [Take a perk out](#take-a-perk-out) | And put it back |
| [Undo, Reset and Back to the Game's](#undo-reset-and-back-to-the-games) | |
| [A perk the game's scripts know](#a-perk-the-games-scripts-know) | What does not go along |
| [Saves made before your mod](#saves-made-before-your-mod) | |

## Move a perk

1. Click the tree's name at the top, for example **Body**.
2. Press the mouse button on a perk and drag it. Dashed frames show the empty places. The cyan ones are places where the game has a line for everything this perk is joined to.
3. Let go on an empty place. Or let go on another perk: the two change places.

A place decides how a perk in it looks, and how much of the attribute it asks for:

| In a place for | The perk is |
|---|---|
| A small, large or diamond cell | Small, large or a diamond, whatever it was before |
| The row of Body 4, 9, 15 or 20 | Of that row's [tier](#tier). You can pick another afterwards |

A perk takes its needs along. If the new place has no line to them, the perk still works: see [A need with no line](#a-need-with-no-line).

A perk stays in its own tree. To have the effect of a perk from **Cool** in **Body**, give a perk in Body [that perk's effect](#levels-and-what-they-do).

## Say what a perk needs

A perk can be bought when every perk it needs is bought in full, all levels.

1. Point at the perk that comes first. A round handle shows at its top edge.
2. Drag from the handle to the perk that should need it, and let go.

**You should see** the line between the two, and the second perk picked, with the first one under **Needs** in the panel.

The panel does the same with buttons. **Needs** lists what the picked perk needs, with **Add Need...**. **Opens** lists the perks that need it, with **Add...**. The cross at the end of a row takes that need away. Clicking a name picks that perk.

Two perks that would each need the other are refused, since neither could then be bought. A line of text over the picture says so.

### A need with no line

The game's screen has lines only between certain places. Where it has none, the editor draws a dotted yellow line and the panel says **no line**. The need works in the game, but the player does not see it. Two ways to help the player:

- move one of the two perks to a place with a cyan frame;
- say it in the perk's text, for example `Requires Painkiller.`

## Name and icon

Click the perk. In the panel:

- **Icon...** opens the game's own perk icons. Type a part of a name in **Filter**, or click one.
- The box below it is the name. Empty it to have the game's name again.

A name you type is the same in every language the game can be set to. A name you leave alone stays translated.

## Tier

The four buttons under **Tier** say how much of the attribute the perk asks for. In Body they are:

| Tier | Asks for |
|---|---|
| **Rookie** | Body 4 |
| **Pro** | Body 9 |
| **Phenom** | Body 15 |
| **Legend** | Body 20 |

The number printed beside the row in the game belongs to the row, not to the perk. When you pick a tier other than the row's, a line in the panel reminds you. Relic perks have no tiers.

## Levels and what they do

A perk has one to three levels. Each costs one perk point. **Add Level** adds one that starts as a copy of the last, and the cross beside **Level 2** takes that level away.

Each level has a text and one of three kinds of effect:

| Button | The level |
|---|---|
| **The Game's** | Does what the game gives it |
| **From a Perk...** | Does what another of the game's perks does, from any tree. V can have both, and they don't get in each other's way |
| **Stats** | Changes V's stats by numbers you type |

**Levels add up.** Level 2 comes on top of Level 1, so its numbers are what it adds, not the total. When you give a level **Stats**, it can start with the numbers the level had before: take away the ones you don't want with the cross beside each.

### Stats

Press **Add Stat...** and pick one. Each line has three parts: the stat, how it changes, and the number.

| How | Example | V gets |
|---|---|---|
| **Add** | **Health**, `50` | 50 more health |
| **Add %** | **Health**, `10` | A tenth more. Two such levels add up to a fifth |
| **Multiply by** | **Health**, `1.5` | One and a half times the health |

A minus sign makes it less. The list begins with the stats the game's own perks change, and says what each does there: start with those, and with the numbers they use. Some stats have the same name in the game, so the game's own word for it stands beside those.

Many stats are switches in the game, such as **Can Weapon Shoot While Sliding**. With **Add** and `1` they are on.

### The text

The box under **Level 1** is what the player reads when they point at the perk. It writes itself from what the level does, so **Health** with `50` says **Health +50**. Type over it to say it in your own words, and empty the box to have the automatic one back.

A perk in a small cell can have more levels too, but the game shows how many are bought only on the larger cells. Say it in the text if it matters.

## Take a perk out

Click the perk and press **Take Out** in the panel, or the `Delete` key. It goes from the tree, and no perk needs it any more.

To have it back, click an empty part of the picture. The panel lists it under **Taken out**, with **Put Back**. It comes back to its place with its needs. **Put Back** is grey when every place it could go to has a perk: take one of those out first.

## Undo, Reset and Back to the Game's

| | Takes back |
|---|---|
| `Ctrl+Z` and `Ctrl+Y` | One step, also in another tree: the editor goes there and shows it |
| **Reset**, in a perk's panel | This perk, to what the game has |
| **Reset Tree**, in the panel with no perk picked | Every perk of this tree |
| **Back to the Game's**, at the top | The files for the game, out of the project. Your changes stay in the editor, and **Apply** writes them again |

## A perk the game's scripts know

About 80 of the game's perks do a part of their work in the game's own scripts, which look for the perk by its name. **Fury Road**, **Adrenaline Rush** and **Finisher: Savage Sling** in Body are examples. Two things follow:

- **From a Perk...** brings what the game's database says such a perk does, not the part in the scripts. A line under it says so.
- When you give such a perk another effect, the part in the scripts stays with it.

Moving, linking, renaming and changing the icon of these perks works as with any other.

## Saves made before your mod

Most players add your mod to a save they already have. A small script in your mod puts their perks right when the save loads:

| In the save | After your mod |
|---|---|
| V has a perk you took out | Gone, and its points are back |
| V has more levels of a perk than it has now | The extra levels' points are back |
| V has a perk that now needs more | V keeps it |
| A perk V has not bought now needs more | Closed until V has what it needs |
| A perk V has not bought now needs less | Open |

What happens when a player takes your mod out again is another matter: see [Before a player takes your mod out](troubleshooting.html#before-a-player-takes-your-mod-out).
