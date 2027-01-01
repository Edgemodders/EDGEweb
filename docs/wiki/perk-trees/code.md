---
title: Perks and your own code
nav_title: Your own code
section: REDcode Perk Trees
order: 6
description: "For modders who write redscript: open a perk screen made in REDcode, ask how often V has bought a perk, give points, hear when a perk is bought, and read perks as quest facts."
reviewed: 2027-01-01
---

# Perks and your own <span class="y">code</span>

You can skip this page if your perks only change stats or do what the game's perks do. It is for a perk that does something new, and for a mod that opens its screen by itself. It uses [redscript](../glossary.html#redscript).

**Apply** writes one script for each of the two kinds, and writes it again each time. So put your own code in a file of its own beside it, for example `source/resources/r6/scripts/my_first_mod/my_perks.reds`. The head of each written file names what to import.

In the examples the mod is called `my_first_mod`. Names with capital letters or spaces are written in small letters with `_`: `My Mod` becomes `my_mod`.

## Your own screen

Import the screen's module, then use `Perks`:

```swift
import EdgePerkScreens.my_first_mod.*
```

| Line | Does |
|---|---|
| `Perks.Open(n"netrunning")` | Opens the screen, from a menu or while playing |
| `Perks.Level(n"netrunning", n"deep_buffer")` | How often V has bought the perk. 0: not at all |
| `Perks.Points(n"netrunning")` | How many points are left |
| `Perks.GivePoints(n"netrunning", 1)` | Gives points |
| `Perks.Reset(n"netrunning")` | Gives all perks of the screen back |

The first name is the screen's. The panel shows it with nothing picked, under **In the game**. The second is the perk's, from **In code** in its panel.

### When a perk is bought

Codeware calls your script each time a level is bought or given back. The event is `PerkChanged`, and it carries `screen`, `perk` and `level`, the level V has now.

## Example: a perk that pays

This goes with the [netrunner screen](screen-tutorial.html). V gets 5,000 eddies when **Ghost Market** is bought.

1. In the Explorer, go to `source/resources/r6/scripts/my_first_mod`. It is there after the first **Apply**.
2. Make a new file in it called `my_perks.reds`, with this text:

```swift
module MyFirstMod

import EdgePerkScreens.my_first_mod.*

public class MyPerks extends ScriptableService {
  private cb func OnLoad() {
    GameInstance.GetCallbackSystem().RegisterCallback(n"EdgePerkScreens.my_first_mod.PerkChanged", this, n"OnPerk");
  }

  private cb func OnPerk(event: ref<PerkChanged>) {
    let player: ref<PlayerPuppet> = GetPlayer(GetGameInstance());
    if Equals(event.perk, n"ghost_market") && event.level == 1 && IsDefined(player) {
      GameInstance.GetTransactionSystem(player.GetGame()).GiveItem(player, MarketSystem.Money(), 5000);
    };
  }
}
```

3. Close the game, then **Pack and Install**, **Run Game**, and buy the perk.

A player can give the perk back and buy it again, and be paid again. To pay once, keep a quest fact of your own and look at it first.

## A new perk in the game's trees

```swift
import EdgePerks.my_first_mod.*
```

`TreePerks.Level(n"perk_1")` says how often V has bought it. The panel of a new perk shows its line under **In code**.

## Without a script of your own

Each perk's level is also a quest fact, a number the game keeps in the save. Quests, and tools such as [EDGEquest](../edgequest/) and [REDnode](../rednode/), can read it.

| | The fact's name | Example |
|---|---|---|
| A perk on your own screen | `<mod>_<screen>_<perk>` | `my_first_mod_netrunning_deep_buffer` |
| A new perk in the game's trees | `<mod>_<perk>` | `my_first_mod_perk_1` |

Read them, and never set them: the script keeps them in step with what V has bought.
