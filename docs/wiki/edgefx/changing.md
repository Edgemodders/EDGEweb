---
title: Changing an effect
nav_title: Changing an effect
section: EDGEfx
order: 6
description: "Changing an effect in EDGEfx 0.1.1: Change... (bigger, more, longer, faster), the colour wheel, what fire, sparks and lightning do with a colour, the light, Recolour as a Group, Replace the Game's Own, Rename and Duplicate."
reviewed: 2027-01-02
---

# Changing an <span class="y">effect</span>

This page covers what EDGEfx 0.1.1 can change about an effect of your own: its size, how many particles it makes, how long they live, how fast they go, and its colour. It also covers giving many effects one colour at once, putting your copy in place of the game's own, and renaming and duplicating what is on your Desk.

Another picture for an emitter has [its own page](pictures.html). Adding and removing parts and lights, and when each starts, is on [Parts](parts.html). Playing what you changed in the game is on [Play in the game](play.html).

| On this page | |
|---|---|
| [Before you start](#before-you-start) | Only your own copies change |
| [Change...](#change) | Bigger, more, longer, faster |
| [Colour](#colour) | The wheel, fire and sparks, other materials, the light |
| [Recolour as a Group](#recolour-as-a-group) | One colour for many effects at once |
| [Replace the Game's Own](#replace-the-games-own) | So the game plays yours everywhere it played its own |
| [Rename and Duplicate](#rename-and-duplicate) | On the Desk |
| [What happens to the file](#what-happens-to-the-file) | Saved at once, both copies of each setting |
| [Try it](#try-it) | Five short runs, each passed in the game |
| [Not in 0.1.1](#not-in-011) | |

## Before you start

EDGEfx never changes the game's own files. You change a **copy of your own**: an effect on the Desk, in your REDcode project, or in the EDGE Library.

| You have | To change it |
|---|---|
| One of the game's effects | Press **Clone to the Desk** on its page (or the plus on its row), give the copy a name, and change the copy. See [Your first effect](first-effect.html) |
| An effect you made in Create | It is on the Desk already |
| An effect on the Desk, in the Project view or in the Library | Change it where it is |

If you try to change one of the game's own, EDGEfx says: "This is the game's own effect. Clone it to the Desk, and change the copy."

The page of a copy of your own shows **Change...** where the game's page shows **Clone to the Desk**. **Colour...** sits beside it when something in the effect can take a colour, or the effect has a light.

## Change...

**Change...** is on the page of every copy of your own, and on a right-click of its row on the Desk, in the Project view and in the Library view.

{% include shot.html src="/assets/shots/edgefx/change-menu.webp" caption="Change... on a copy of the game's medium fire" alt="The list Change My Blue Fire, asking What should change?, with Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower and Colour, on a wheel. Behind it, the page of My Blue Fire with Change..., Colour..., Check the Packed Copy, Copy the Path and Open in REDcode." shows="The list Change... opens on a copy of lib_fire_medium called My Blue Fire: Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower, and Colour, on a wheel." %}

It asks three things:

1. **What should change?** Pick one of the five.
2. **How many times?** Type a number above 0. `2` is twice, `0.5` is half, `3` is three times.
3. **Which emitters?** **Every emitter**, or one of them by its number and name. It asks only when the effect has more than one.

Then it saves the file, says what it did, and opens the page again with the new numbers. Press **Play Live** to see it in the game.

| Change | What it changes | Type, for example |
|---|---|---|
| **Bigger or smaller** | The size each particle starts at | `3` for three times as big, `0.5` for half |
| **More or fewer** | How many particles there are: the birth rate, the bursts, how many it starts with and the most there can be at once, all together, since any one of them can be what holds the number down | `4` for four times as many |
| **Live longer or shorter** | How long each particle lives before it goes | `3` for three times as long |
| **Faster or slower** | The speed particles start with | `3` for three times as fast, so they also fly further |
| **Colour, on a wheel** | Opens the colour wheel: [below](#colour) | |

### Good to know

- **A change multiplies what is there now.** **Bigger or smaller** with `2`, done twice, makes the particles four times their first size. To go back, change by the opposite number: `0.5` undoes `2`.
- **A number above 0.** EDGEfx will not take 0 or a minus number.
- **Ranges keep their shape.** Where an emitter gives a range, such as "each lives 0.8 to 1.2 s", both ends are multiplied.
- **The message says what was done**, for example "7 of 7 emitters changed: size times 3." An emitter with nothing that fits the change is left alone, and if none fits it says "Nothing it has fits that change."
- **An emitter EDGEfx cannot write safely is left as it is**, and the message names it and says why. See [What happens to the file](#what-happens-to-the-file).

## Colour

Press **Colour...** on the page, or **Change...** and **Colour, on a wheel**. A box with a colour wheel opens over the page.

{% include shot.html src="/assets/shots/edgefx/colour-wheel.webp" caption="The colour wheel on a copy of the medium fire" alt="The Colour box over the page of My Blue Fire: a colour wheel, the colour it has now (orange) beside the new one (blue), Brightness, As a number #286eff, nine colour squares, For: Every part that has a colour, and the light, a note that the colour comes from heat, and the buttons Save and Play, Save and Cancel. Beside it, Check the Packed Copy's report says the game plays what the editor shows, for all 7 emitters." shows="The Colour box on My Blue Fire: the wheel, the old and new colour side by side, Brightness, the colour as a number, nine colour squares, which parts it is for, the note about heat, and Save and Play, Save, Cancel." %}

| Part of the box | What it does |
|---|---|
| The wheel | Round the wheel is the colour; from the middle out it goes from pale to full. Drag on it. With the wheel picked, the arrow keys turn it (left and right) and go in and out (up and down) |
| The two squares | The colour it has now, and the new one |
| **Brightness** | From dark to full |
| **As a number** | The colour as `#rrggbb`, such as `#286eff`. Type one in, or copy it out |
| Nine squares | Red, orange, yellow, green, cyan, blue, purple, pink and white, as quick picks. Point at one to see its name |
| **For** | Which parts take the colour: **Every part that has a colour** (with **, and the light** when the effect has one), **Only the light**, or one emitter whose colour can change. An emitter whose colour comes from heat says **(from heat)** after its name. **For** shows only when the effect has more than one emitter, or a light |
| **Save and Play** | Saves it and plays it in the game at once |
| **Save** | Saves it, and plays nothing |
| **Cancel** | Closes the box and changes nothing |

### Fire, sparks and lightning: colour from heat

Fire, sparks and lightning, and smoke drawn the same way as fire, have no colour of their own to set. The game works out their colour from how hot each bit is. What EDGEfx can change is how far that colour is **turned round the wheel**. So when you pick a colour, EDGEfx turns the heat's colour as near to yours as it goes. The box says so when it applies: "The colour here comes from heat, as with fire and sparks."

What that means for you:

| You pick | You get |
|---|---|
| A full colour, such as green, blue or red | Flames, sparks or bolts in that colour. Green came out green and red came out red in the owner's run of 2026-12-19. Blue flames can show pale pink to violet in their hottest patches, like a flame's core |
| A pale or dark version of a colour | The same colour as a full one: the fire's brightness and paleness stay its own. A very pale one counts as white |
| White, grey or black | Nothing, for these parts. A colour from heat can be turned to another colour but not to white or grey. The message says the emitter "was left as it is" and why |

The pale and dark rows are read from EDGEfx's code; only full colours were tried in the game.

Picking a colour again starts from the heat's own colour each time, so colours never pile up on one another. The game's own red fires work the same way: it is how the game makes them red.

**Fixed in 0.1.1.** In 0.1.0 a picked colour could go a little too far round the wheel on these parts: a red fire could play pink, and a blue one cyan. EDGEfx 0.1.1 turns the heat by points measured in the game, so red plays red and blue plays blue. Both were seen in EDGEweb's runs in the game (2026-12-28 and 2026-12-29), on a medium fire coloured through EDGEfactory's Change effect, which uses EDGEfx's own colour code. Colours between those points are worked out from them; green's point is a guess.

### Other materials: their own colour

Other materials have a colour setting of their own, such as the Blackwall's red. EDGEfx sets it to the colour you pick.

- **Found where it lives.** Many emitters name no colour and take it from their material. EDGEfx finds it there and gives the emitter its own, so only your copy changes.
- **Two colours turn together.** Where a part has two colours, such as the Blackwall's red and blue, the main one becomes yours and the other turns round the wheel as far, so they stay as far apart as they were. The box says so.
- **A white or grey second colour stays.** There is no colour in it to turn, so it is left as it was.
- **A white main colour from the material is left too**, since the picture gives that emitter its colour. To change it anyway, pick that one emitter in **For**.

### The light

Many effects carry a light, such as the glow a fire throws on the ground. It shows on the page's **Timeline** as **Light**, with its colour in numbers.

- With **Every part that has a colour, and the light**, the light takes your colour too, at the brightness it had. The owner saw a blue fire throw blue light on the ground on 2026-12-19.
- **Only the light** changes the light and nothing else.
- Picking one emitter in **For** leaves the light as it is.

{% include shot.html src="/assets/shots/edgefx/changing-a-copy-of-the-medium-fire-in-green-in-the-game.webp" caption="A copy of the medium fire in green, in the game" alt="A fire with pale green flames burns in front of V at night and colours the ground and two crates green." shows="In the game, at night: a copy of lib_fire_medium turned green with the colour wheel, played in front of V with Play Live. Green flames, and green light on the ground around them." %}

## Recolour as a Group

**Recolour as a Group** gives many effects one colour in one go: every pistol's muzzle flash, every medium fire, every Blackwall effect.

### Gathering the group

| From | Do this |
|---|---|
| A search in **Effects** | Find the effects, then press the palette on top of the Effects view: **Recolour All Found as a Group...**. It shows while a search is on, and takes every effect the search left |
| Effects you pick | Hold Ctrl and click several in Effects, on the Desk or in the Project view, then right-click one: **Recolour as a Group...** |
| A folder on the Desk | Right-click the folder: **Recolour as a Group...** takes every effect in it |

A page called **Recolour a group** opens, with a colour wheel and a list of the effects, each ticked. While it is open, each new search or pick **adds to it**, so you can gather a group from several searches. A group is all of the game's effects or all of your own: adding the other sort starts the list again.

{% include shot.html src="/assets/shots/edgefx/recolour-group.webp" caption="Recolour a group: four of the game's fires in green" alt="The Recolour a group page for the game's effects: a colour wheel set to green (#28e650), Brightness, nine colour squares, the note that Recolour asks where the new ones go and the game's own files are never changed, the buttons Recolour 4..., All and None, the message 4 of 4 effects recoloured. They are on the Desk, in Recoloured green, and four ticked effects: lib_fire_medium, lib_fire_medium_badlands and lib_fire_medium_stronger each saying 6 of 7 emitters and its light, and lib_gas_flames_medium_01 saying 4 of 5 emitters and its light. On the left, the Desk has the folder Recoloured green with 4 effects." shows="The Recolour a group page after Recolour: the wheel on green, four of the game's fires ticked, each row saying what was changed (6 of 7 emitters and its light, or 4 of 5), and the message saying where they went." %}

| On the page | What it does |
|---|---|
| The wheel, **Brightness**, **As a number**, nine squares | As on the [colour wheel](#colour) |
| The ticks | Untick an effect to leave it out |
| **All**, **None** | Ticks or unticks every one |
| **Recolour** | Gives every ticked effect the colour. The button says how many are ticked |

### Where the new ones go

For **the game's effects**, Recolour first asks where the new ones go. The game's own files are never changed.

| Pick | What happens |
|---|---|
| **On the Desk, in a folder** | It offers a folder name from the colour, such as "Recoloured green". Type another, or the name of a folder that is there. Each effect becomes a copy of your own in that folder, to look at, play and change one by one first. From there the whole folder can go into a project |
| **In** *your project's name*, **in place of the game's own** | Each one goes into the open REDcode project at the game's own path. With the mod installed, the game plays these everywhere it played its own. It needs a project open in REDcode: without one the choice reads "In a project, in place of the game's own" and says to open a project first. See [Replace the Game's Own](#replace-the-games-own) |

If the folder or the project already has some of them, it asks first: those are made again from the game's own, and changes made to them since are lost. What else is in the folder stays.

For **your own effects**, there is no question: each is changed where it is, and the button reads **Recolour** with no dots.

### What you see after

A progress note counts through them, and you can cancel it. Then each row says what became of its effect:

| The row says | Meaning |
|---|---|
| "6 of 7 emitters and its light" | Six emitters and the light took the colour. The seventh had no colour to change |
| "Left as it is: no colour to change" | Nothing in it has a colour EDGEfx can change. Nothing was written for it |
| "Left as it is: no particles of its own" | Its own file holds no emitters to colour. Nothing was written for it |
| "; 1 could not be changed" | One emitter was left as it was, for the reason the message gives |

A message sums it up, such as "4 of 4 effects recoloured. They are on the Desk, in Recoloured green." When they went to the Desk, the folder opens there.

{% include shot.html src="/assets/shots/edgefx/desk-folder.webp" caption="The folder a group went into" alt="EDGEfx's Desk view with the folder Recoloured green, 4 effects, above My Blue Fire. Beside it, My Blue Fire's page and the Recolour a group page." shows="The Desk with the folder Recoloured green, holding the four fires the group made." %}

Each one is made from the game's own file every time. So recolouring the same group again later, in another colour, starts clean.

## Replace the Game's Own

A copy on the Desk has a path of its own (`edgefx\<name>.effect`), and **Add to Project** gives it one under your mod's name. The game then plays it only where you play it. To change the effect **everywhere the game uses it**, on every gun, in every place and in every quest, your copy has to take the place of the game's own file. That is **Replace the Game's Own in the Project...**.

| Where | Do this |
|---|---|
| An effect on the Desk or in the Library | Right-click it: **Replace the Game's Own in the Project...** |
| A folder on the Desk | Right-click the folder: it puts in every effect in it, with one question |
| Several effects on the Desk | Pick them with Ctrl or Shift, then right-click one |
| A group of the game's effects, in one go | [Recolour as a Group](#recolour-as-a-group), and pick **in place of the game's own** |

It asks first (for one effect, it names the game's effect it replaces), and says if the project already has a file there, which it writes over. Then the effect is in the open REDcode project at the game's own path, and the Project view marks it "in place of the game's own".

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="Effects in place of the game's own, in the Project view" alt="EDGEfx's side bar: the Desk with the folder Recoloured green and My Blue Fire; the Project view of Smoke Mod with lib_fire_medium_badlands, lib_fire_medium_stronger, lib_fire_medium and lib_gas_flames_medium_01 each marked in place of the game's own, and my_blue_fire marked newer in the Library (v2); the Library view with My Blue Fire v2. Beside it, My Blue Fire's page and the Recolour a group page." shows="The Project view of a test mod: four fires in place of the game's own, and one effect of the mod's own that is newer in the Library." %}

### Rules

- **It needs a project open in REDcode.** Without one, EDGEfx says so, with the button **Open REDcode's Side Bar**.
- **Only for an effect copied from one of the game's.** A clone, a duplicate of one, a copy from a group, or an effect made in Create from one of the game's effects all know where they came from. An effect made from a plain start in Create has no game effect to replace: EDGEfx says it does not know which of the game's effects it was copied from. Picked with others, such an effect is left out, and the question says so.
- **One copy per game effect.** Two copies of the same game effect cannot both go in its place. Pick the one you want.
- **Inside names of its own.** The particle systems inside get names of their own, under `edgefx\own\`, since other effects of the game may carry the same ones under the old names.

### Seeing it in the game

**Play Live** plays only that one effect, where you ask for it ([Play in the game](play.html)). To see the game use your copy in its own places, pack and install the project with REDcode as for any other mod: [Pack and install](../redcode/pack-install.html). Take the mod out again to have the game's own back.

This passed in the game on 2026-12-20: the game's pistol muzzle flashes, recoloured green into a project in place of the game's own, packed and installed, flashed green when V fired a pistol. It is the fifth run under [Try it](#try-it).

Replacing an effect changes it **everywhere** the game uses it. Recolour `lib_fire_medium` in place of the game's own, and every place the game plays `lib_fire_medium` gets your colour. If another mod replaces the same effect, only one of the two can win: [Conflicts and who wins](../edgedeck/conflicts.html) explains how EDGEdeck shows which.

## Rename and Duplicate

Both are on a right-click of an effect on the Desk.

| Command | What it does |
|---|---|
| **Rename...** (or **F2** with the Desk picked) | Gives the effect another name. Its file and its path in the game's files follow: **Green Fire** becomes `edgefx\green_fire.effect`. Copies already in a project or the Library keep their own names. An open page follows the new name |
| **Duplicate...** | Makes another copy on the Desk, in the same folder, under a name it offers such as **Green Fire copy**. The copy still knows which game effect it came from, so **Replace the Game's Own** works for it too |

**Rename...** on a Desk folder gives the folder another name; the effects in it keep their own names.

A name needs at least one letter from A to Z or a digit, since the file's name is made from them. Two effects in the same place cannot share a name: EDGEfx says so and asks for another.

Rename and Duplicate are on the Desk only, not in the Project or Library views.

## What happens to the file

- **Saved at once.** A change is written into the file as soon as you press Enter, **Save** or **Save and Play**. A Desk or Library effect's version goes up. There is no undo button: to keep the effect as it was, **Duplicate...** it first, or change it back by the opposite number.
- **Both copies of each setting.** Each emitter keeps its settings twice: once as an editor shows them, and once packed, which is what the game plays. A change goes into both, so the game plays what the page shows. [Check and Fix](check.html) explains the two copies.
- **Left as it is, when unsure.** An emitter whose packed copy EDGEfx cannot first write the way the game does is left as it was, and the message says why. Half a change is never saved.
- **Never in the game's folder.** EDGEfx refuses to change a file inside the game's folder.

Over copies of every ninth effect of game 2.51 (487 effects, 2,541 emitters), with all the changes at once, 2,497 emitters were changed and every one still agreed with its packed copy afterwards. 44 were left as they were, each with its reason.

## Try it

These are the owner's own test runs, made shorter. Each passed in the game. You need the game running with a save loaded, REDnode, Codeware and EDGEfx's small app in the game ([Play in the game](play.html)).

### 1. Bigger, more, longer, faster

1. In **Effects**, find `lib sparks impact small`. Clone `lib_sparks_impact_small_02` to the Desk as **Test Sparks**, and press **Play Live** on its page. You see the sparks as the game has them.
2. **Change...**, **Bigger or smaller**, type `3`, **Every emitter**. Press **Play Live**. The sparks are about three times as big.
3. **Change...**, **More or fewer**, `4`, **Every emitter**, and play it. About four times as many.
4. **Change...**, **Live longer or shorter**, `3`, **Every emitter**, and play it. They stay longer before they go.
5. Press **Check the Packed Copy**. Every emitter agrees: the game plays what the page shows.
6. For speed, clone the same sparks again as **Fast Sparks**. **Change...**, **Faster or slower**, `3`, **Every emitter**, and play it. They fly out faster and further.

### 2. A green fire, then red

1. Clone `lib_fire_medium` to the Desk, keeping the name it offers, **lib_fire_medium copy**.
2. Right-click it on the Desk, **Rename...** (or F2), and type `Green Fire`. The Desk and its page say **Green Fire**.
3. Press **Colour...** on its page. The wheel shows the colour it has now beside the new one.
4. Press the green square, then **Save and Play**. The flames are green, not purple or pink.
5. **Colour...** again, pick a red on the wheel, **Save and Play**. They are red.

### 3. The light follows

1. On **Green Fire**'s page, **Colour...**, pick a blue, and leave **For** on every part and the light.
2. **Save and Play**. The light on the ground is blue too.

### 4. The Blackwall in blue

1. In **Effects**, find `blackwall dynamic example ground` and press **Play Live**. The Blackwall shows in front of V, in red.
2. Clone it to the Desk, **Colour...**, a blue, **Save and Play**. It is blue where it was red.

{% include shot.html src="/assets/shots/edgefx/changing-the-blackwall-recoloured-blue-in-the-game.webp" caption="The Blackwall, recoloured blue, in the game" alt="The game at night: columns of bright blue dots and streaks hang in the air in front of V, and a blue pattern of lines and slots glows on the ground, where the game's own Blackwall is red." shows="In the game: a Desk copy of blackwall_dynamic_example_ground played in front of V after Colour... with a blue, the Blackwall's red now blue." %}

The same worked on `blackwall_force_screen`, which covers the screen (press **Stop** in VS Code to end it). The Blackwall on a character's own skin, clothes or eyes is a material on the model, not an effect: that is [EDGEmat](../edgemat/)'s ground.

### 5. Green muzzle flashes, in a mod

You also need a REDcode project for a test mod, and V with any pistol.

1. Open the test project in REDcode.
2. In **Effects**, find `w pistol muzzle` and press the palette on top of the view. A page with 52 effects opens.
3. Press the green square, then **Recolour 52...**, and choose **In** *your project's name*, **in place of the game's own**. Each row says what was changed. The Project view has 44: the other 8 have no colour to change.
4. Pack and install the project with REDcode, and load a save.
5. Draw a pistol and fire it, somewhere dark if you can. The flash is green.
6. Take the mod out again when you are done.

{% include shot.html src="/assets/shots/edgefx/changing-a-green-muzzle-flash.png" caption="A green muzzle flash, from a recoloured group" alt="Night: V fires a pistol at an old digger, and the flash at the muzzle is green." shows="In the game, somewhere dark: V firing a pistol, its muzzle flash green, from the 44 pistol flashes recoloured in place of the game's own and installed as a mod." %}

[Things to try](examples.html) has more, and [Desk, Project and Library](desk-project-library.html) has a group that goes into a Desk folder first, then into a project.

## Not in 0.1.1

| Not yet | So for now |
|---|---|
| Changes over a particle's life, such as a colour that fades or a size that grows | A change multiplies what each particle starts with; how it changes over its life stays as it was |
| A Properties view, to set each setting by hand, or **Detail...** on each part | Use **Change...** and the colour wheel, or open the file in [REDcode](../redcode/editing.html) |
| Recolour as a Group, Replace the Game's Own and Rename for assistants | An assistant can change size, how many, life, speed and colour with `fx_change`: see [Assistants](assistants.html) |

Adding and removing parts came in 0.1.1: see [Parts](parts.html).

Something not doing what this page says? See [Troubleshooting](troubleshooting.html).
