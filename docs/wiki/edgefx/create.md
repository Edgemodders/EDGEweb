---
title: Create
nav_title: Create
section: EDGEfx
order: 5
description: "EDGEfx's Create view: a new effect from a plain start, from one of ten of the game's effects, from a shape that shatters, or from a description that OpenAI draws a picture for. Every start, the colour, size and length, the name, what Generate costs, your key, and where pictures are kept."
reviewed: 2027-01-02
---

# <span class="y">Create</span>

**Create** makes a new effect. It is the form at the top of EDGEfx's side bar. You pick how the effect plays, give it a colour, and press one button. The new effect lands on your **Desk** and its page opens, ready to play in the game, change and colour.

There are four ways to start:

| Start from | What you get | Costs |
|---|---|---|
| **A plain start** | A new effect with one part and one picture, playing one of four ways: one burst, one spot again and again, many at once, or rising | Free |
| **A copy of the game's** | One of ten of the game's own effects (fires, smoke, steam, dust, sparks, electricity, an explosion), as your own copy | Free |
| **Shatter** (new in 0.1.1) | A 3D effect: a sphere, cube or plane, or a GLB shape of your own, breaks into burning pieces that burst, fall or drift apart. It has [its own page](shatter.html) | Free |
| **Your words**, with **Generate** | A plain start, or a shattered shape, with a picture sheet drawn from your description by OpenAI, on your own key | About $0.11 a press |

You don't need an OpenAI key, or any money, for the first three. Everything on this page except **Generate** is free.

Once an effect is made, you can build on it in layers: add parts and lights, and set when each starts. See [Parts](parts.html).

{% include shot.html src="/assets/shots/edgefx/create-filled.webp" caption="Create, filled in from a description" alt="The Create view with &quot;green smoke rising from a vent&quot; described: Start from has turned to Rising, again and again, and Colour to Green, by themselves. Below them the Generate and Create buttons" shows="The Create view with &quot;green smoke rising from a vent&quot; described: Start from has turned to Rising, again and again, and Colour to Green, by themselves. Below them the Generate and Create buttons" %}

| On this page | |
|---|---|
| [The Create view](#the-create-view) | Where it is, and how to open it |
| [The form, field by field](#the-form-field-by-field) | Every box and both buttons |
| [Describe it](#describe-it) | How your words fill in the form |
| [Start from: the four plain starts](#start-from-the-four-plain-starts) | One burst, again and again, many, rising |
| [Start from: ten of the game's](#start-from-ten-of-the-games) | Which effects, and what changes for them |
| [Colour](#colour) | The eight colours, and what happens on a game copy |
| [Size and length](#size-and-length) | Metres across and Seconds |
| [The name](#the-name) | The name picked for you, and the rules |
| [Create: the free button](#create-the-free-button) | What you get without a picture drawn |
| [Generate: a picture from your words](#generate-a-picture-from-your-words) | What it does, step by step |
| [What Generate costs](#what-generate-costs) | The price, and the rules that keep it to one charge |
| [Your OpenAI key](#your-openai-key) | REDcode keeps it, and what Create says without one |
| [Where pictures are kept](#where-pictures-are-kept) | Every picture you paid for, kept to use again |
| [What you get](#what-you-get) | The new effect, and what to do with it next |
| [Try it](#try-it) | Steps from the owner's test for this release, free ones first |
| [Messages you may see](#messages-you-may-see) | What each means and what to do |
| [Not in this version](#not-in-this-version) | |

## The Create view

Create is the first view in EDGEfx's side bar, above **Desk**, **Project**, **Library** and **Effects**. Click EDGEfx's icon in the activity bar to see it.

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="EDGEfx's side bar" alt="EDGEfx's side bar with Create folded at the top, then Desk, Project, Library and Effects" shows="EDGEfx's side bar: Create (folded) at the top, then Desk, Project, Library, and Effects with the game's 4,382 effects by kind." %}

- **Folded?** Click its title to open it. **Short?** Drag its lower edge down. When the side bar first opens, Create may show only **Describe it** and **Start from**.
- **EDGEfx: New Effect**, in the Command Palette (`Ctrl+Shift+P`), opens Create and puts the cursor in **Describe it**.
- The book button on Create's title bar, **Open Create in the Docs**, opens the page on Create in EDGEfx's docs site, in a tab of the editor. The tab has its own **Open in External Browser**.
- What you type is kept while VS Code is open. Fold the view, or switch to another side bar, and the form is as you left it when you come back.

{% include shot.html src="/assets/shots/edgefx/create-add-key.webp" caption="Create before an OpenAI key is set" alt="The Create view before an OpenAI key is set: Describe it, Start from, Colour, Metres across, Seconds, Name, the notice with Add Key..., and Create" shows="The Create view before an OpenAI key is set: Describe it, Start from, Colour, Metres across, Seconds, Name, the notice with Add Key..., and Create" %}

## The form, field by field

| Field | What it is | Range, and what it starts at |
|---|---|---|
| **Describe it** | What the effect looks like, in your own words, such as `a burst of blue magic with curling sparks`. **Start from** and **Colour** follow what you type ([below](#describe-it)). **Generate** draws from these words | Empty |
| **Start from** | How it plays, in groups: **Plain, with one picture**, **A copy of the game's**, and **Shatter** ([its own page](shatter.html)) | **One burst** |
| **Colour** | **As it is**, or one of eight colours | **As it is** |
| **Metres across** | How wide it is. Plain starts only | 0.01 to 50 m. Starts at 1.5 |
| **Seconds** | How long each picture plays, from its start to its end. Plain starts only | 0.1 to 60 s. Starts at 2 |
| **Name** | The effect's name on your Desk. Leave it empty and one is picked ([below](#the-name)) | Empty: "picked for you" |
| **Generate** | Draws a picture sheet from your words, then makes the effect with it. **Costs money** | Plain starts only, and pressed only with a description. A notice about your key may stand in its place |
| **Create** | Makes the effect at once, with no picture drawn. Free | Always there |

Pick one of the game's ten under **Start from** and the form changes: **Metres across**, **Seconds** and **Generate** go, and a note says the effect comes with the game's pictures. See [Start from: ten of the game's](#start-from-ten-of-the-games).

Pick one of the **Shatter** starts and the form shows **Motion** and **Strength**, with a **Metres across** and **Seconds** of their own. See [Shatter a shape](shatter.html).

After an effect is made, **Name** is emptied, since a name is for one effect. Your words and every other choice stay, so you can make another one straight away.

## Describe it

As you type, Create reads your words and sets **Start from** and **Colour** for you. It never draws or spends anything while you type.

**How it plays.** Create looks for these words, in this order, and takes the first group that matches:

| Words such as | **Start from** turns to |
|---|---|
| rising, rises, plume, column, steam, steaming, billowing up, chimney, floating up, upwards | **Rising, again and again** |
| many, swarm, shower, scattered, cloud of, dozens, lots of, flakes, petals, fireflies, specks, motes | **Many at once, scattered** |
| looping, constant, endless, keeps, steady, forever, burning, flickering, swirling, aura, portal | **One spot, again and again** |
| None of those | **One burst** |

So `a swarm of fireflies rising` gives **Rising**, because rising words are looked for first.

**Its colour.** The first colour your words name sets **Colour**. Besides the eight colour names (and "greenish", "pinkish", "yellowish" and "cyanish"), Create knows these:

| Words | Colour |
|---|---|
| crimson, scarlet, blood | Red |
| amber | Orange |
| gold, golden | Yellow |
| toxic, poison, acid, emerald | Green |
| teal, turquoise, aqua | Cyan |
| icy, ice, frost, azure | Blue |
| violet, indigo | Purple |
| magenta | Pink |

No colour word: **Colour** goes back to **As it is**.

**Your choice wins.** Once you pick **Start from** or **Colour** yourself, your words stop changing that box. Empty **Describe it** and both follow your words again.

Two examples. The first is the owner's test for this release; the second is the effect in the pictures on this page:

| You type | Start from | Colour | Name picked |
|---|---|---|---|
| `a burst of purple magic with curling sparks` | One burst | Purple | Burst Purple Magic Curling |
| `green smoke rising from a vent` | Rising, again and again | Green | Green Smoke Rising Vent |

## Start from: the four plain starts

A plain start is a new effect with **one part** (one emitter, named `main` on its page). Each particle plays one picture sheet over its life, from the first picture to the last. Until it gets a picture of your own, it shows a puff of the game's smoke.

| Start | How it plays | Stops |
|---|---|---|
| **One burst** | One large particle, the full width, that plays its pictures once | By itself |
| **One spot, again and again** | The same picture in one spot, a new one every third of **Seconds**, so about three at a time | Only when you stop it |
| **Many at once, scattered** | Fourteen small ones at once around one spot, each a fifth to under half the width, played once. Each lives a little less than **Seconds**, so they don't all end together | By itself |
| **Rising, again and again** | They climb as they play, like smoke from a vent: about six at a time, each rising about one and a half times the width over its life | Only when you stop it |

The two that go "again and again" loop as the game's own looping effects do. In the game, **Stop** on the effect's page ends them ([Play in the game](play.html)).

Three of them were played in the game in the owner's run for this release: **One burst** (from words), **Rising, again and again** and **Many at once, scattered**. **One spot, again and again** was checked by script only: it reads back as made, but was not played by hand. [Try it](#try-it) has the owner's steps for the three.

## Start from: ten of the game's

**A copy of the game's** copies one of the game's effects whole, with all of its parts and the game's own pictures. It is the same as finding that effect in **Effects** and pressing **Clone to the Desk**, without the search.

| Start | The game's effect |
|---|---|
| **Fire, small** | `lib_fire_small` |
| **Fire, medium** | `lib_fire_medium` |
| **Fire, large** | `lib_fire_large` |
| **Smoke, rising slowly** | `e_smoke_ambient_interior_slow_rise_0p5x2_strong`, smoke rising slowly indoors |
| **Steam, pouring** | `e_steam_pouring_2_strong` |
| **Dust, kicked up** | `lib_dust_kickup` |
| **Sparks, welding** | `lib_sparks_welding_big_01` |
| **Sparks, from a hit** | `lib_sparks_impact_small_02` |
| **Electricity** | `electric_fx`, from a quest |
| **Explosion, small** | `lib_explosion_small_01` |

What is different for these:

- **Metres across** and **Seconds** are hidden. The copy keeps the game's sizes and timings. Change them afterwards with **Change...** ([Changing an effect](changing.html)).
- **Generate** is hidden: the copy already has its pictures. To have a new picture drawn for one of its parts, make it first, then press **Picture...** on that part and **From Words...** ([Pictures](pictures.html)).
- **Colour**, if you pick one, is put on the copy as **Colour...** would ([below](#colour)).

Any other of the game's 4,382 effects: find it in **Effects** and press **Clone to the Desk** on its page ([Finding and reading effects](finding.html)).

## Colour

**As it is**, or one of eight: **Red**, **Orange**, **Yellow**, **Green**, **Cyan**, **Blue**, **Purple**, **Pink**. Every other colour is on the colour wheel, **Colour...**, on the effect's page once it is made ([Changing an effect](changing.html)).

| On | A colour does | **As it is** means |
|---|---|---|
| A plain start | Colours the picture. Pictures from words are drawn in white and grey, so the colour is all the effect's own, and you can change it later without a new picture | White |
| A copy of the game's | The same as **Colour...** on its page. The effect's light takes the colour too. Fire, sparks and lightning take their colour from heat, so their hue turns instead | The game's own colours |

If a copy of the game's can't take the colour, it is still made, with its own colours, and a message says so: "Fire small keeps its colour: ..." with the reason.

## Size and length

Both are for the plain starts only.

| | What it sets | Range | Starts at |
|---|---|---|---|
| **Metres across** | How wide the effect is. For **Many at once**, the spread of the small ones; for **Rising**, also how far they climb | 0.01 to 50 m | 1.5 |
| **Seconds** | How long each particle lives, which is how long its picture sheet takes to play from the first picture to the last (for **Many at once**, 0.7 to 1 times it). For the "again and again" starts, also the length of one round of the loop | 0.1 to 60 s | 2 |

A number outside the range is refused with a message, and nothing is made. Both can be changed later with **Change...**: **Bigger or smaller** and **Live longer or shorter** ([Changing an effect](changing.html)).

## The name

Leave **Name** empty and Create picks one:

| You gave | The name |
|---|---|
| A description | Its first four words that say something, small words such as "a", "of", "with" and "from" left out: `green smoke rising from a vent` gives **Green Smoke Rising Vent** |
| No description, a plain start | **New Effect** |
| No description, a copy of the game's | The start's name: **Fire, small** gives **Fire small** |

If your Desk has that name already, a number is added: **New Effect 2**, **New Effect 3** and so on.

Your words stay in **Describe it** after an effect is made, and they name a copy of the game's too. Empty **Describe it**, or type a **Name**, before you make a fire after a description.

A name you type yourself is used as it is. If the Desk has it already, Create says so and makes nothing: choose another. A name needs at least one letter from A to Z or a digit, since the effect's file name comes from them: **My Blue Fire** becomes `my_blue_fire`.

You can rename an effect on the Desk later ([Desk, Project and Library](desk-project-library.html)).

## Create: the free button

**Create** makes the effect at once. Nothing is drawn and nothing is paid for. It works with or without a key, and with or without a description.

| Start from | Its picture |
|---|---|
| A plain start | A puff of the game's smoke (the game's 8 by 8 smoke puff sheet), coloured with **Colour** |
| A copy of the game's | The game's own pictures |

A description with **Create** still does two things: it fills in **Start from** and **Colour**, and it gives the name. It is a good way to try the four starts before paying for a picture. You can give the effect a picture of your own later with **Picture...**: one of the game's sheets, an image of yours, or one from words ([Pictures](pictures.html)).

## Generate: a picture from your words

**Generate** draws a picture sheet from your description, then makes the effect with it.

- It shows only when **Start from** is one of the four plain starts.
- When EDGEfx knows your OpenAI key can't be used, a notice with a button stands in its place ([Your OpenAI key](#your-openai-key)).
- With **Describe it** empty, the button is there but can't be pressed.

What happens when you press it:

1. Create first checks the name and that the effect can be made from your game's files. If either fails, it stops there, and nothing is paid for.
2. The first time, REDcode asks whether EDGEfx may use your OpenAI key: **Allow**.
3. A notification says "EDGEfx: a picture from your words, about a minute". Your description is sent to OpenAI, with a request for 64 pictures of one motion in an 8 by 8 grid, on black, in white and grey. Drawing it takes about a minute.
4. The picture is saved as soon as it comes back ([Where pictures are kept](#where-pictures-are-kept)), then made ready as a sheet: its black becomes clear, and each picture fades out towards the edge of its square, so nothing is cut off.
5. The effect is made with your sheet, and its page opens with your picture on its emitter.

The sheet plays over each particle's life: **Seconds** is how long the 64 pictures take.

{% include shot.html src="/assets/shots/edgefx/created-effect.webp" caption="An effect made with Generate. The white dots are a stand-in picture from EDGEfx's own test, not one drawn by OpenAI" alt="The page of Green Smoke Rising Vent, made from those words, with its own 8 by 8 picture on its one emitter, main" shows="The page of Green Smoke Rising Vent, made from 'green smoke rising from a vent': Play Live, Stop, Change..., Colour..., the Timeline, and its one emitter, main, with Picture... and its own 8 by 8 sheet, green_smoke_rising_vent_picture.xbm." %}

Why a grid of 64 in one picture: before this was built, a trial compared ways of making a sheet from words. Measured frame to frame, a grid of 64 drawn as one picture was as steady as the game's own smoke sheet. Grids of 16 changed shape between frames, and one picture moved about by a script looked like a still picture swelling. In the game, the owner saw the grid of 64 move like one puff of smoke, and better than the picture moved by a script.

## What Generate costs

OpenAI draws the picture. It is a paid service, on your own OpenAI account and key. **Nothing else in EDGEfx costs money.**

| Picture | Price | Where |
|---|---|---|
| A sheet of 64 pictures | About $0.11 | **Generate** in Create, and **From Words...** in **Picture...** |
| One picture | About $0.05 | **From Words...** in **Picture...** only |

- **Point at Generate before you press it.** Its tooltip says the price: "Costs about $0.11 each press, on your own OpenAI key."
- **Each press draws once, and OpenAI charges for it.** The price was worked out from what EDGEfx's own trial used on 2026-12-19. It is near, not exact: your OpenAI account has the real figure.
- **One at a time.** While a picture is being drawn, another press draws nothing. EDGEfx says "A picture is being made already. Wait for it to come back." So a double click can't charge you twice.
- **Checked before it is paid for.** The name and the effect are checked first, so a name the Desk has already, or a game file EDGEfx can't use, costs nothing.
- **Kept after it is paid for.** If the effect can't be made after the picture came back, the message says where the picture is kept, and you can use it again for free.
- **Only your words are sent.** Your description goes to OpenAI, inside EDGEfx's request for a sheet, with your key to pay for it. Nothing else of yours does.

An assistant can draw a picture too, through EDGEfx's MCP server (the tool `fx_create`). The server tells the assistant to name the price and get your yes first, and Claude Code asks you before the call ([Assistants](assistants.html)).

## Your OpenAI key

EDGEfx keeps no key. REDcode does, in its **Keys** view, for every EDGE tool at once. EDGEfx asks REDcode for the key each time it draws, and the first time, REDcode asks you whether EDGEfx may have it: **Allow** or **Don't Allow**. REDcode remembers your answer. See [Your AI keys, for every EDGE tool](../redcode/other-tools.html#your-ai-keys-for-every-edge-tool) and [the Keys view](../redcode/settings.html#the-keys-view) in REDcode's pages.

You need an OpenAI key of your own, from platform.openai.com, with image models on it.

Until a key can be used, Create shows a notice where **Generate** would be:

| Create says | The button | It does |
|---|---|---|
| "Pictures from words are drawn by OpenAI, a paid service. You need a key of your own, from platform.openai.com." | **Add Key...** | REDcode asks you for the key |
| "You told REDcode that EDGEfx may not use your OpenAI key. Its Keys view can change that." | **Show Keys** | Opens REDcode's Keys view, where the key's unlock button forgets that answer ([REDcode's Keys view](../redcode/settings.html#the-keys-view)) |
| "Pictures from words need a newer REDcode." | **Show REDcode** | Opens REDcode in the Extensions view, to update it |

{% include shot.html src="/assets/shots/edgefx/create-add-key.webp" caption="Create before a key is set" alt="EDGEfx's Create view with no OpenAI key set: Describe it, Start from One burst, Colour As it is, Metres across 1.5, Seconds 2, Name picked for you, the notice that pictures from words are drawn by OpenAI, a paid service, with its Add Key... button, and Create below it." shows="The Create view dragged long, with no OpenAI key set and a plain start picked: the notice 'Pictures from words are drawn by OpenAI, a paid service...' and its Add Key... button where Generate would be, and Create below it." %}

Create notices a key as soon as it is set, here or in another EDGE tool, and **Generate** comes back. **Create** works with no key at all.

The notice shows only for the plain starts. A copy of the game's never draws, so it never needs the key.

The newer REDcode: the shared keys came in REDcode 0.10.16. EDGEfx's tests ran with REDcode 0.10.19.

## Where pictures are kept

**Every picture you pay for is kept**, in `%LOCALAPPDATA%\EDGEfx\made` (paste that into File Explorer's address bar to open it). Each drawing leaves three files, named from your words and the date:

| File | What it is |
|---|---|
| `<name>-<date>_as_it_came.png` | The picture as OpenAI sent it |
| `<name>-<date>_8x8.png` | The same, made ready as a sheet: brightness is its shape and colour, the black is clear, and each picture fades out towards the edge of its square. A single picture from **Picture...** ends in `_1x1.png` |
| `<name>-<date>.json` | Your words, the date, and the model it was drawn with |

**Picture...**, on any part of any effect of yours, lists them all under **Made from your words**. Using one again there is free ([Pictures](pictures.html)).

The new effect also gets its own copy of the sheet, as a game texture inside its folder on the Desk. So it carries its picture with it when you add it to a project or to the Library, and deleting files from the `made` folder doesn't break it.

## What you get

The new effect is on your Desk, the newest one first, and its page opens: the same kind of page the game's effects have, with its timeline and its emitters, and the buttons for your own copies ([the picture above](#generate-a-picture-from-your-words) shows one).

| To | Press | Where | Page |
|---|---|---|---|
| Play it in the running game, and stop it | **Play Live**, **Stop** | Its page | [Play in the game](play.html) |
| Make it bigger, more, longer or faster | **Change...** | Its page | [Changing an effect](changing.html) |
| Give it any colour | **Colour...** | Its page | [Changing an effect](changing.html) |
| Give a part another picture | **Picture...** | Each emitter on its page | [Pictures](pictures.html) |
| Add a part or a light, or set when a part starts | **Add Part...**, **Add Light...**, **Starts at** | Under **Parts** on its page | [Parts](parts.html) |
| Check the game plays what the page shows | **Check the Packed Copy** | Its page | [Check and Fix](check.html) |
| Put it in your mod, or keep it for good in [the EDGE Library](../library.html) | **Add to Project**, **Add to Library** | Its row on the Desk | [Desk, Project and Library](desk-project-library.html) |

The Desk is a folder on your PC, `%LOCALAPPDATA%\EDGEfx\desk`, and it lasts across restarts.

## Try it

These follow the owner's test for this release, run on 2026-12-19 on 0.0.29 and passed ("Create, and From Words" in [EDGEfx's tests](https://edgemodders.github.io/EDGEfx/testing.html#create-and-from-words)), with the free steps first. The owner made the rising smoke by picking **Rising, again and again** and **Green** by hand; step 2 lets your words pick them, which makes the same effect under another name. That the words fill in the form was checked by EDGEfx's own script, not in the owner's run. Playing needs the game running with REDnode and EDGEfx's small app for it ([Install and set up](install.html), [Play in the game](play.html)). More to try is in [Things to try](examples.html).

### Free: no key, nothing paid

| | Do | You should see |
|---|---|---|
| 1 | Open EDGEfx's side bar | **Create** on top. If it is short, drag its lower edge down |
| 2 | Type `green smoke rising from a vent` in **Describe it**, and press **Create**, not Generate | As you type, **Start from** turns to **Rising, again and again** and **Colour** to **Green**. The page of **Green Smoke Rising Vent** opens, with the game's puff of smoke as its picture, and it is on your Desk |
| 3 | Press **Play Live** | Green smoke keeps rising in front of V, one puff after another, with no gaps, until you press **Stop** |
| 4 | Empty **Describe it**. Pick **Many at once, scattered**, press **Create**, then **Play Live** | **New Effect** (or **New Effect 2**, if the Desk has one): many small puffs around one spot, once |
| 5 | Pick **Fire, small** and press **Create** | **Fire small** on your Desk, and its page: the game's small fire as your own copy, with all its parts |

{% include shot.html src="/assets/shots/edgefx/create-green-smoke-rising-in-the-game.webp" caption="Green smoke rising, in the game" alt="Thick green smoke climbs from one spot in front of V at night, puff over puff, and hides the crates behind it." shows="In the game, in front of V: green smoke from Create's Rising, again and again start, puff after puff climbing from one spot with no gaps." %}

### With your own OpenAI key: about $0.11 each

Steps 6 and 8 each draw one sheet.

| | Do | You should see |
|---|---|---|
| 6 | Type `a burst of purple magic with curling sparks`. You picked **Start from** yourself in steps 4 and 5, so your words no longer change it: pick **One burst**. If a notice with **Add Key...** stands where **Generate** would be, press it and give REDcode your key first. Point at **Generate** to read the price, then press it. The first time, REDcode asks whether EDGEfx may use your key: **Allow** | As you type, **Colour** turns to **Purple**. A notification shows the picture being drawn. After about a minute the page of **Burst Purple Magic Curling** opens, with its picture |
| 7 | **Play Live** | Your purple burst in the game |
| 8 | On **Fire small** from step 5, press **Picture...** on its first part, then **From Words...**. Describe a flame and press **Generate** | After about a minute your picture plays in the box on top, and is under **Made from your words** |
| 9 | **Save and Play** | The fire, still a fire, with your flames in it |

{% include shot.html src="/assets/shots/edgefx/from-words.webp" caption="From Words... on the Picture page of a small fire's first part. The white dots are a stand-in picture from EDGEfx's own test, not one drawn by OpenAI" alt="The Picture page of a copy of Fire, small, with From Words... open: 'a licking flame' described, Make set to a sheet of 64 pictures, one motion, the Generate button, and Made from your words below" shows="The Picture page of a copy of Fire, small (named Green Smoke Rising Vent 2, from the words left in Create), with From Words... open: 'a licking flame' described, Make set to a sheet of 64 pictures, one motion, the Generate button, and two sheets under Made from your words." %}

{% include shot.html src="/assets/shots/edgefx/create-a-burst-from-words-in-the-game.webp" caption="A burst from words, in the game" alt="A bright purple burst between two crates in front of V, caught in the middle, with thin curling sparks flying out of it." shows="In the game, in front of V: the purple burst made with Generate from 'a burst of purple magic with curling sparks', caught mid-burst." %}

## Messages you may see

| Message | Means | Do |
|---|---|---|
| "Describe it first." | **Generate** was pressed with no description | Type what it looks like |
| "A picture is being made already. Wait for it to come back." | A picture is being drawn | Wait about a minute. Nothing more was charged |
| "There is no OpenAI key EDGEfx may use. See REDcode's Keys view." | No key, or EDGEfx isn't allowed it | Set the key, or allow EDGEfx, in REDcode's Keys view |
| "This OpenAI key may not draw pictures: it lists no image models." | The key works but has no image models | Check the key at platform.openai.com |
| "The picture that came back is empty. Try other words." | OpenAI sent back a picture with almost nothing in it | Describe it another way. The picture as it came is still in the `made` folder, but not under **Made from your words** |
| "... The picture is kept, at ..." | The picture was drawn but the effect couldn't be made | Use the picture again from **Picture...**, under **Made from your words** |
| "The Desk already has ... Choose another name." | The name you typed is taken | Type another, or leave **Name** empty |
| "It can last from 0.1 to 60 seconds." or "It can be from 0.01 to 50 metres wide." | A number is out of range | Change **Seconds** or **Metres across** |
| "This game's files are not as EDGEfx expects ..., so it cannot make a new effect. Clone one of the game's instead." | The small game effect the plain starts are made from isn't as EDGEfx knows it, perhaps after a game update | Use a copy of the game's, or **Clone to the Desk**. Nothing was paid for |
| "... keeps its colour: ..." | A copy of the game's couldn't take the colour picked | It was made with its own colours. Try **Colour...** on its page |

More in [Troubleshooting](troubleshooting.html).

## Not in this version

- **More than one part at once.** Create makes a plain effect with one part, a copy of the game's with the parts it has, or a shattered shape with a part for each piece. Since 0.1.1, **Add Part...** on the new effect's page adds more: see [Parts](parts.html).
- **Screen effects.** Create makes effects in the world only.
- **Pictures from words for a copy of the game's in Create.** Make the copy, then use **Picture...** and **From Words...** on the part you want.
- **Other image services.** Pictures from words are drawn by OpenAI only.
