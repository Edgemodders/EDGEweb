---
title: The EDGEhack editor
nav_title: The editor
section: EDGEhack
order: 4
description: "Every part of a quickhack's page in EDGEhack: the buttons at the top, texts, feature lines, icons of your own, numbers, cooldown, added and built effects, Get it, Visuals, and the files a save writes."
reviewed: 2026-12-31
---

# The EDGEhack <span class="y">editor</span>

The editor is the page where you change a quickhack. It opens when you press **Edit...** or **Clone and Modify...** on one of the game's quickhacks, or click one of your own in the **Desk**, **Project** or **Library** view. The **book** button on the editor's tab opens this page.

New to it? Do [Change a game quickhack](edit-quickhack.html) first. This page is for looking things up.

| On this page | |
|---|---|
| [Two kinds of quickhack](#two-kinds-of-quickhack) | A change to the game's, or a new one |
| [The top of the page](#the-top-of-the-page) | Buttons, the status line, warnings and notes |
| [Texts](#texts) and [Feature lines](#feature-lines) | The name, the description, and your own tooltip lines |
| [Icons](#icons) | Pick, upload or generate |
| [Numbers](#numbers) | RAM, upload, damage, duration, cooldown |
| [Added effects](#added-effects) | Borrow one, pick one, or build one |
| [Get it](#get-it) | How players find a new quickhack |
| [The rest of the page](#the-rest-of-the-page) | Scripts, and what the game has |
| [What a save writes](#what-a-save-writes) | Your numbers, and the mod's files |
| [Try it](#try-it) | |

## Two kinds of quickhack

| Kind | Made with | What it changes |
|---|---|---|
| **A change** to a game quickhack | **Edit...** on the game quickhack's page | The game's own quickhack, for everyone who installs your mod |
| **A new quickhack** | **Clone and Modify...**, on that page or by right-click in the Quickhacks view | Nothing of the game's. It is a separate quickhack beside the one it started from |

Each one you change or make is saved as a **document**, a small file named `<name>.quickhack.json`, in your project or on the [Desk](desk-library.html). The document holds only what you changed. Everything you leave alone stays the game's.

Only quickhacks used on people can be changed or cloned. Device and vehicle quickhacks are read-only for now.

## The top of the page

| Part | What it does |
|---|---|
| **The line under the title** | Says which kind of quickhack this is, then the status: what the last save wrote, or why it wrote nothing |
| **Pack and Play** | Packs the project and installs the mod. See [Pack and Play](try-live.html#pack-and-play) |
| **Add to Project** | Shown instead of Pack and Play when the quickhack is on the Desk or in the Library, where it has no mod files yet |
| **Try Live** | Sends the quickhack's changes into the running game. While it is on, the button reads **Try Again**, which sends them once more, and **Stop** appears. See [Try Live](try-live.html#try-live) |
| **Warnings**, in yellow | Something may not work as you expect, or nobody has seen it work yet |
| **Notes**, in grey with an info mark | The game working as designed, worth knowing. For example, how a burn and a poison act together |

Save with `Ctrl+S`. Undo and redo work as in any VS Code file.

## Texts

| Field | Where players see it |
|---|---|
| **Name** | Everywhere the quickhack is named |
| **Description** | On the item's card in the inventory |
| **Wheel text** | The short description beside the quickhack in the scanner's quickhack list. The game shows it only for quickhacks whose Hacking tab (the scanner's panel for quickhacks) has no list of effects, so for most quickhacks you will never see it |

An empty field keeps the game's text, shown in grey.

When you change a game quickhack's texts, the new text applies to all its tiers. Texts can't differ from tier to tier.

Texts reach the game only with **Pack and Play** and a game restart. In [Try Live](try-live.html#what-shows-live) a new quickhack shows a text key such as `LocKey#...` in place of its name.

### Feature lines

**Feature lines** are extra bullet points in the item's tooltip, shown after the game's own. Use them to tell players what your added effect or script does, since the game can't describe those by itself.

1. Press **Add a line**.
2. Type the line, up to 160 characters.
3. In the list beside it, pick the lowest tier that should show it, such as **Rare and up**. Higher tiers show it too, as the game's own lines do.

**Remove** takes a line away. The game's own lines are listed above yours, greyed, so you can see what is already said.

{% include shot.html src="/assets/shots/edgehack/editor-texts.webp" caption="Texts and feature lines" shows="The Texts section of a quickhack's page: Name, Description and Wheel text with the game's texts in grey, and two feature lines below with their From tier pickers and Add a line." %}

## Icons

A quickhack has three icons:

| Icon | Where players see it | Size |
|---|---|---|
| **Item** | Its card in the inventory and the cyberdeck | 99 x 128 |
| **Wheel** | In the scanner's quickhack list | 64 x 64 |
| **Status** | Over an enemy the quickhack is on | 64 x 64 |

Under each icon:

| Button | What it does |
|---|---|
| **Change...** | Opens a grid of the game's own icons to pick from. Item and Wheel only: the Status icon has no Change button |
| **Upload...** | Takes a PNG or JPG of yours and fits it to the icon's size |
| **Generate...** | Has OpenAI draw the icon from your words. See below |
| **Original** | Goes back to the game's icon. Shown once you have changed one |

Wheel and Status also have a **Black is see-through** box. Tick it before you upload a white-on-black picture, and the black areas become transparent. The game's own wheel and status icons are made that way.

When you save, EDGEhack packs your pictures into the image files the game's interface uses. You don't need to open them. Icons of your own reach the game with **Pack and Play**, not with Try Live.

{% include shot.html src="/assets/shots/edgehack/editor-icons.webp" caption="Icons of your own" shows="The Icons section: the Item card with a generated glyph on the game's card, the Wheel and Status icons beside it, each with Change, Upload, Generate and Original, and a generated picture waiting with Keep and Try Again." %}

### Generating icons: cost and your OpenAI key

**Generate...** sends your words to OpenAI's image service, which draws the icon. It is optional, and it costs money.

1. Press **Generate...** under an icon, or **Generate All...** for all three.
2. In **What the icon shows**, type a few words, such as `a skull made of static`.
3. Press **Generate**. A notification shows progress, with **Cancel**.
4. When the picture arrives, press **Keep** to use it, or **Try Again** for another.
5. Save.

| Good to know | |
|---|---|
| **Cost** | Each picture is one paid image on your OpenAI account, and **Generate All** is three. The price depends on the model and quality: see OpenAI's pricing page. Nothing goes into your mod until you press Keep and save |
| **Your key** | Your OpenAI API key is kept in REDcode's **Keys** view, the key store every EDGE tool shares, encrypted, and sent only to OpenAI. The first Generate has REDcode ask whether EDGEhack may read it, and with no key set, asks for it in REDcode's own password box, saved for every EDGE tool. A key an older EDGEhack kept moves there by itself, once. **EDGEhack: Set the OpenAI Key...** opens REDcode's box. To remove the key, use **Remove Key** in REDcode's Keys |
| **Don't Allow** | If you chose **Don't Allow** when REDcode asked, Generate says so in its box. Run **Forget Tool Permissions for Keys** in REDcode's Keys view, then press Generate again and choose **Allow** |
| **Errors** | An error, such as OpenAI refusing the key, shows in the Generate box just above **Generate** |
| **Generate All** | Draws the Item first, then the Wheel and the Status from it, so all three show the same symbol |
| **The Item icon** | Only the symbol is generated. EDGEhack places it on the game's own card background for that quickhack, read from your game |
| **Show the Prompt** | Shows exactly what is sent to OpenAI |
| **Model and quality** | Two settings: see [Settings](settings.html#settings) |

## Numbers

A table with a column for each tier and a row for each number. Every field shows the game's value in grey until you type your own.

**Selecting a tier.** Click a tier's name at the top of its column to select it. The selected tier matters in four places: **All tiers** works from it, **Try Live** puts it in V's backpack, **Get it** shows it, and the panel at the bottom of the page shows what the game has for it.

| Row | What it is |
|---|---|
| **RAM** | What the quickhack costs V to use |
| **Upload** | How many seconds it takes to reach the target |
| **Duration** | How many seconds its main effect lasts. Tiers that share one effect in the game share this number, and the page warns you if you give them different ones |
| **Damage a hit** | The damage each hit does. For damage over time, this is one tick. The game's tooltip shows damage per second, so its number can differ from this one |
| **Against bosses: RAM**, **Against bosses: upload** | Only when you change a game quickhack. The game keeps separate RAM and upload numbers for bosses. Leave these empty and bosses get the same change as everyone else |

A row is missing when the quickhack has no such number. A field reads **none** when that tier has none.

**All tiers**, the small button on each row, gives every tier the selected tier's change. If you raised Rare by 2, every tier goes up by 2 from its own value. So select the tier you typed in first.

To undo a change, clear the field or type the grey value. The number is then taken out of the document.

**Cooldown for every tier** is one field, because a quickhack has one cooldown for all its tiers. A new quickhack gets a cooldown of its own, separate from the quickhack it was cloned from.

**Why the game shows other numbers.** The game scales some numbers while you play, by V's perks and the target's resistances. So the RAM, upload time or duration you see when scanning can differ from the inventory's and from this page. The game quickhack's read-only page marks those numbers with a star: point at one to see what scales it.

{% include shot.html src="/assets/shots/edgehack/editor-numbers.webp" caption="The Numbers table" shows="The Numbers table with six tier columns, Rare selected, the RAM row changed on every tier and the other rows showing the game's values in grey, and the cooldown field below." %}

## Added effects

An **effect** is something the quickhack does to its target, or to V: a burn, a poison, a slowed aim. Most are **status effects**, the game's word for a condition that lasts a while. **Add Effect...** gives your quickhack more of them. It opens a panel with three tabs:

| Tab | What it adds | Good to know |
|---|---|---|
| **Copy Existing** | Another quickhack's effect, such as Contagion's poison | It follows that quickhack's tiers: your Rare tier gets its Rare effect |
| **Status Effects** | Any one of the game's status effects, on the target or on V | The list starts with the ones the game's own quickhacks and grenades put on enemies. Those are known to work. **Show all** adds V's own effects and boss-fight effects, which may do nothing on an ordinary enemy |
| **Make New** | An effect EDGEhack builds from the game's own parts | Three kinds, below |

What **Make New** builds:

| Kind | What you choose | It starts at |
|---|---|---|
| **Damage over time** | A damage type (Electric, Thermal, Chemical or Physical), the damage a hit, the seconds between hits, and how long it lasts. Electric can show the game's sparks as it starts | 10 damage every 0.5 seconds for 8 seconds |
| **Stat change while hacked** | One thing about the target, for a time: accuracy, armor, a resistance, evasion, how fast it spots V, its time between shots, or whether it can sprint, jump, take cover or call reinforcements | 10 seconds |
| **Chance to apply** | A status effect, and the chance that each upload applies it | 25% |

Each added effect becomes a card with its own small table:

- **On this tier**: clear a box to leave the effect off that tier.
- A row per number, by tier: duration, stacks, damage a hit, seconds between hits, the stat's value or the chance, as the effect has them. Each row has its own **All tiers**.
- **Goes on**: the target or V, for an effect picked on the Status Effects tab.
- **Remove** takes the effect off.

**Your changes stay yours.** Until you change one of its numbers, an added effect is the game's own. When you change a number on a tier, EDGEhack makes a private copy for that tier, so nothing else in the game that uses the effect changes.

**Machines are spared.** EDGEhack stops an added poison or bleed, and chemical or physical damage it builds, from hurting drones, androids and mechs. The game's own poisons don't check for machines, so without this a poison borrowed from Contagion would hurt a drone through Overheat. A grey note at the top of the page says when this applies.

{% include shot.html src="/assets/shots/edgehack/editor-effects.webp" caption="Added effects" shows="The Added effects section with two cards: Contagion's poison and a built thermal damage over time, each with its numbers per tier, and a note under them in grey." %}

## Get it

New quickhacks only. This section decides how players find each tier.

A new quickhack is sold and crafted like the game quickhack you cloned it from, tier for tier: the same vendors, the same requirement (such as a street cred level), and its own crafting recipe wherever the game sells one for that tier. Vendors show it on a save you already have.

For the selected tier, the section says how the game hands out the original, then offers:

| Control | What it does |
|---|---|
| **Sell it there** | Untick it and vendors don't stock this tier |
| **Components to craft it** | How many crafting components this tier costs. The kind of component stays the game's |
| **The Console line** | Gives V this tier through [REDnode's Console](../rednode/overlay.html#the-console), for testing. It works once the quickhack is in the game: after Pack and Play, or while you try it live |

Some tiers are not sold by any vendor in the game: they come from loot or a quest. EDGEhack says so, and does not copy those routes yet. Use the Console line to get such a tier.

The Console line is missing while a quickhack is on the Desk. Its internal ids take the project's name, so the line exists only once it is in a project.

## Visuals

From EDGEhack 0.1.7. **Visuals** plays an effect you made in [EDGEfx](../edgefx/) on the enemy when your quickhack lands: a blue fire on Overheat, sparks on a short circuit. EDGEhack only names the effect. The `.effect` file is EDGEfx's, in your project's archive folder, and EDGEhack never moves or deletes it.

1. In EDGEfx, make the effect and put it in the same project (**Add to Project** from EDGEfx's Desk).
2. In the quickhack's **Visuals** section, pick it in the **On land** dropdown. The dropdown lists every effect in the project, by name and game path.
3. Set the choices that appear beside it, then save.

| Choice | What it does |
|---|---|
| **Where** | **On the target, following them** (on their chest, so it moves with them), or **At the spot it landed** (where they stood, about 1 m up) |
| **How long** | **Its own length**, or **As long as the hack's main effect lasts** on that tier: your duration if you set one, else the game's. An effect that loops plays for about 30 seconds when set to its own length |
| **At death** | **Ends after** a number of seconds, 1 by default (more for a burn that should smoulder a while), or **Plays on** to its own end |
| **Tiers** | The tier it starts from. Below it, the quickhack plays nothing |

**Open** opens the effect in EDGEfx. **Play** plays it in front of V in the running game through EDGEfx, without the quickhack; **Stop** beside it ends it again. Without EDGEfx, **Open** opens the file in REDcode and **Play** is hidden. In EDGEfx's own Project view, **Play When a Quickhack Lands...** on an effect does the same as picking it here.

The effect plays in the game after **Pack and Play**, through your mod's REDnode package, the same package that runs [scripts](scripts.html). If the quickhack has an On land script, it runs first, then the effect plays. Players of a mod with a visual need **REDnode 0.105.1 or later**, as for a script. Try Live does not play it.

{% include shot.html src="/assets/shots/edgehack/editor-the-visuals-section.png" caption="The Visuals section" shows="A quickhack's Visuals section with Blue Fire picked: Where, How long, At death and Tiers beside it, with Open, Play and Stop" %}

## The rest of the page

| Section | What it is |
|---|---|
| **Scripts** | Optional logic of the quickhack's own. See [Scripts](scripts.html) |
| **Visuals** | An EDGEfx effect played when it lands. See [Visuals](#visuals) above |
| **What the game has for this tier** | Read-only: the selected tier as the game has it, with every effect in plain words and a link to each record. Click a link to open the record in REDcode |

## What a save writes

Your document stores the number you typed. From it, each save writes the mod's files into your project:

| File | Where in the project | Holds |
|---|---|---|
| Your document | `source\raw\edgehack\<name>.quickhack.json` | What you changed, as you typed it |
| A TweakXL file | `source\resources\r6\tweaks\<mod>\<name>.yaml` | The changes for the game |
| Texts | The project's text file, with an ArchiveXL `.xl` file beside it. In a project with a quest made by EDGEquest, a text file of EDGEhack's own, so the quest's stay as EDGEquest made them | Names, descriptions and wheel texts of your own |
| Icons | Under `source\archive` | Pictures of your own |
| A redscript file | `source\resources\r6\scripts\EDGEhack\NewQuickhacks.reds` | New quickhacks only: lets enemies be targeted by them. The same file in every EDGEhack mod |
| The mod's REDnode package | `source\resources\red4ext\plugins\REDnode\apps\<mod>\` | Only when a quickhack has a script or a visual: `main.mjs`, which runs them in the game, and its manifest |

The TweakXL file stores each number as a difference from the game's number, because that is how the game adds up a quickhack's cost. You only ever edit the document. That is also why your numbers survive a game patch: EDGEhack works the difference out again from the game's new value when you [save after a patch](troubleshooting.html#after-a-game-patch).

A save writes nothing while every field is still the game's, and for a quickhack on the Desk or in the Library. The status line says which.

## Try it

Build an effect of your own on a quickhack you made, such as Static Bloom from [Your first quickhack](first-quickhack.html).

1. Open it, scroll to **Added effects** and press **Add Effect...**.
2. Click **Make New**, then **Damage over time**.
3. On the new card, set **Damage type** to **Thermal**.
4. Click **Rare** at the top of the Numbers table to select it. On the card, type `20` in **Damage a hit** under Rare, press Tab, then press that row's **All tiers**.
5. Under **Texts**, press **Add a line** and type `Adds a second burn`.
6. Save.

| What you should see | |
|---|---|
| After step 2 | A card named **Electric damage over time**, with 10, 0.5 and 8 in grey on every tier |
| After step 3 | The card renamed **Thermal damage over time** |
| After step 4 | 20 on every tier of that row |
| After step 6 | The status line naming the TweakXL file it wrote |

Then see it in the game with [Pack and Play](try-live.html#pack-and-play): the extra burn ticks on the enemy, and your line shows in the item's tooltip.
