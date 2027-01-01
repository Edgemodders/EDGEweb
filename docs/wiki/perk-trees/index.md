---
title: REDcode Perk Trees
nav_title: Overview
section: REDcode Perk Trees
order: 0
description: "Perk Trees, REDcode's editor for Cyberpunk 2077's perks: see the six trees as the game draws them, move and change perks, add new ones, and make perk screens of your own. What it is, what it needs, and where to start."
reviewed: 2027-01-01
---

# Perk <span class="y">Trees</span>

Perk Trees is an editor in [REDcode](../redcode/) for the perks of Cyberpunk 2077. It draws the game's six perk screens as the game does, and you change them with the mouse: drag a perk to another place, draw a line between two, or give one a new name, icon and effect. You can also make a perk screen of your own. You don't need to code.

{% include shot.html caption="Perk Trees" src="/assets/shots/perk-trees/overview.webp" alt="Perk Trees in REDcode: the Body tree in gold, with the Painkiller perk picked and its settings in the panel on the right." shows="A project open, Perk Trees open on Body with Bought lit at the top right, and the large perk Painkiller picked, so the panel on the right shows its picture, name, Tier, level text and what it opens. The whole bar at the top is visible." %}

**New here?** Read this page, then do the [Quickstart](quickstart.html). It gives one perk a second level and ends in the game, in about fifteen minutes.

## What it's for

| You want to | Page |
|---|---|
| Get a first change into the game | [Quickstart](quickstart.html) |
| Move, link and change the game's own perks | [Change the game's trees](changing.html) |
| Add a perk the game does not have | [New perks](new-perks.html) |
| Make a whole perk screen of your own | [Your own perk screens](screens.html), then [Tutorial: a netrunner screen](screen-tutorial.html) |
| Let your mod's script ask what V has bought | [Perks and your own code](code.html) |
| Copy something that works | [Examples](examples.html) |
| Find a key, a limit or a file | [Reference](reference.html) |
| Fix something, or take it all out again | [Troubleshooting](troubleshooting.html) |

## Two kinds of work

| | The game's trees | Your own screens |
|---|---|---|
| What you get | **Body**, **Reflexes**, **Technical Ability**, **Intelligence**, **Cool** and **Relic**, changed | A new screen with its own title, perks, colors and points |
| Places | The places the game's screen has. A perk goes into an empty one, or changes places with another | Anywhere on the screen |
| Levels for each perk | Up to three | Up to ten |
| Points | The game's perk points and Relic points | Points of its own, or the game's |
| How V opens it | As always, from the Character screen | A button on the Character screen, or your mod's script |
| Two mods at once | Both work if they change different perks | Any number: each mod's screens stand by themselves |

Nothing of the game's files is replaced in either case. A mod made here is small text files that tell the game what to change.

## What you need

| | |
|---|---|
| [REDcode](../redcode/install.html) with REDbridge | The editor reads the perks from your own copy of the game |
| A [project](../redcode/projects.html) | To change anything. Without one you can still look at the trees |

## What players need

Players need a few free [frameworks](../glossary.html#framework), which most players have already:

| Your mod has | TweakXL | redscript | Codeware |
|---|---|---|---|
| Changes to the game's perks | Yes | Yes | |
| New perks in the game's trees | Yes | Yes | Yes |
| A perk screen of your own | When a level does something by itself | Yes | Yes |

List them as requirements on your mod's page. On some small changes, such as a new icon only, no script is written and TweakXL alone is enough. The list of files **Apply** wrote shows it: see [Files](reference.html#files).

## The screen

| Where | What |
|---|---|
| Top left | A tab for each of the six trees. Beside them, your own screens and **New Screen...** |
| Top right | **Preview** with **Locked**, **Ready** and **Bought**: how the tree looks for a new V, with everything ready to buy, and with everything bought. They change only the picture |
| | **Fit** shows the whole screen again, and the two arrows are Undo and Redo |
| | How things stand: **The game's own**, **Not applied yet** or **In the project** |
| | **Back to the Game's** and **Apply** |
| Middle | The tree. Turn the wheel to zoom, and drag beside the perks to move the picture |
| Right | The panel: the settings of what you clicked. With nothing picked it has the settings of the tree or the screen |

Your changes are kept in the project as you make them. **Apply** is the step that writes them for the game, and after that you pack and install as with any mod.

## What it cannot do

- Add places or lines to the game's own six screens. Somebody who needs more room makes [a screen of their own](screens.html).
- Move what a perk does in the game's scripts. About 80 of the game's perks have a part there, and the panel says so when it matters. See [A perk the game's scripts know](changing.html#a-perk-the-games-scripts-know).
- Invent behavior. A level can change V's stats, do what another of the game's perks does, or leave it to [your own script](code.html).
- Show a change in the running game. The game reads perks when it starts, so close it before you install.
