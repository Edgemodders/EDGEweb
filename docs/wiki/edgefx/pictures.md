---
title: Pictures for your particles
nav_title: Pictures
section: EDGEfx
order: 7
description: "Give a particle effect another picture in EDGEfx: what a picture sheet is, the Picture page, a sheet of the game's, an image of your own, a sheet drawn from your words, what that costs, and how the game plays a sheet."
reviewed: 2027-01-02
---

# Pictures for your <span class="y">particles</span>

Most particles the game draws are small pictures. A flame, a puff of smoke and a spark are each a picture, and many of them move because they are played from a **picture sheet**. **Picture...** gives one part of your effect another sheet: one of the game's, an image of your own, or one drawn from a description you type.

| On this page | |
|---|---|
| [What a picture sheet is](#what-a-picture-sheet-is) | The idea in one minute |
| [Where Picture... is](#where-picture-is) | Only on effects of your own |
| [The Picture page](#the-picture-page) | Every part of it |
| [A sheet of the game's](#a-sheet-of-the-games) | Pick one from a gallery |
| [An image of your own](#an-image-of-your-own) | A file from your PC, and where it goes |
| [From Words](#from-words) | A sheet drawn by OpenAI, with your own key, and its price |
| [Made from your words](#made-from-your-words) | Every picture you paid for, kept |
| [How a sheet plays](#how-a-sheet-plays) | What the game was seen to do |
| [Fire, smoke and sparks](#fire-smoke-and-sparks-read-brightness) | Why their sheets look odd |
| [Try it](#try-it) | Four things to do, each passed in the game |

## What a picture sheet is

Think of a flip book laid out flat. A picture sheet is one texture cut into a grid of small pictures, such as 8 columns by 8 rows: 64 pictures. The game shows them one after another on each particle, so a puff of smoke grows and thins out, or a flame licks up.

- **A sheet is a grid.** It has a number of columns and rows. 8 by 8 is common in the game's own fires and smoke.
- **The pictures play in order.** From the top left, along each row, then down. EDGEfx calls the first one picture 0, as the game does.
- **One sheet can be just one picture.** The gallery calls such a sheet "One picture".
- **The colour you see in the game is not in the sheet.** For most materials a sheet is data, such as where the fire is and how thick. The colour comes from the emitter's material, which is why **Colour...** can change an effect's colour and keep its pictures ([Changing an effect](changing.html)).

Each **emitter** is one part of an effect that makes particles: a fire may have flames, embers and smoke, each its own emitter with its own sheet. **Picture...** changes one emitter at a time.

## Where Picture... is

**Picture...** is a button on each emitter of an effect of your own that draws a picture:

- a copy on the **Desk** (from **Clone to the Desk**),
- a new effect from **Create** ([Create](create.html)),
- an effect in your **Project** or in the **Library** ([Desk, Project and Library](desk-project-library.html)).

The game's own effects have no **Picture...** button. To give one another picture, clone it to the Desk first ([Your first effect](first-effect.html) shows how). An emitter that draws no picture has no button either.

{% include shot.html src="/assets/shots/edgefx/created-effect.webp" caption="An effect of your own: Picture... sits on the emitter's title line. This effect has one emitter, so there is no Play This beside it" alt="The page of Green Smoke Rising Vent, an effect made in Create. Its one emitter, main, has a Picture... button, and its facts name its picture, green_smoke_rising_vent_picture.xbm, an 8 by 8 sheet" shows="An effect's page with the Picture... button on an emitter" %}

## The Picture page

Press **Picture...** on an emitter. A page opens beside the effect's page, named after that emitter: its tab reads "Picture: fire_3" and its heading "The picture of fire_3".

{% include shot.html src="/assets/shots/edgefx/picture-page.webp" caption="The Picture page for fire_3 of My Blue Fire, after a game sheet was picked and saved" alt="The Picture page beside My Blue Fire's page: the sheet fx_smoke_puff_8x8 picked, 64 pictures, Columns 8 and Rows 8, Plays set to so many a second with 70 Pictures a second, the buttons Save and Play, Save, Use an Image of Your Own... and From Words..., the line Saved: picture fx_smoke_puff_8x8.xbm, 8 by 8, 70 a second, a note that this material takes its colour from heat, and the gallery Sheets of the game that fit with a Find box. The game's own pictures are blanked in this screenshot, so the preview and the cards are empty" shows="The Picture page with a game sheet picked" %}

*The game's own pictures are blanked in these screenshots on purpose. In your editor the box on top plays the sheet and each card shows its picture.*

| Part | What it does |
|---|---|
| **The box on top** | Plays the sheet picked, as the game plays it: from the top left, one picture at a time. Its particle lives 2 seconds here. The sheet's name and how many pictures it has are written beside it |
| **Columns** and **Rows** | The sheet's grid, from 1 to 64 each. A game sheet, or a grid in a file's name, fills these in |
| **Plays** | How the pictures play: **over its life**, **so many a second**, or **one picture, at random**. See [How a sheet plays](#how-a-sheet-plays) |
| The number under **Plays** | **Pictures, of its 64** (or however many the sheet has) for **over its life**; **Pictures a second** for **so many a second** |
| **Save and Play** | Saves, then plays the effect in the running game ([Play in the game](play.html)) |
| **Save** | Saves. Nothing in the effect changes until you save |
| **Use an Image of Your Own...** | Picks a picture file from your PC |
| **From Words...** | Opens a box to describe a picture; **Generate** has it drawn |
| **Made from your words** | Every picture you had drawn before, for any effect. It shows once there is one |
| **Sheets of the game that fit** | The game's sheets this emitter's material reads the same way, the most used first, with a **Find** box |

After a save, the page says what it did, such as "Saved: picture fx_smoke_puff_8x8.xbm, 8 by 8, 70 a second." The effect's page shows the new sheet. Each change also goes into the packed copy the game plays, so the game shows what the editor shows ([Check and Fix](check.html) explains that copy).

If an emitter plays no pictures one after another, the page says "This emitter plays no pictures one after another, and EDGEfx cannot add that yet. It shows the first one." **Plays** is not offered there, and **From Words...** can draw only one picture for it, not a sheet.

## A sheet of the game's

The gallery under **Sheets of the game that fit** holds every sheet the game's own effects use that this emitter's material reads the same way. The most used come first. Each card names the sheet, its grid (such as "8 by 8", or "One picture") and how many of the game's emitters use it. The cards fill in as you scroll.

1. Type in **Find** to narrow the cards to those with every word you type: a name, a grid or a kind, such as `smoke`, `sparks` or `8x8`.
2. Click a card. Its grid comes with it, and the box on top plays it.
3. Press **Save and Play**, or **Save**.

If the emitter played its whole sheet **over its life**, picking another sheet keeps it playing the whole new one.

## An image of your own

**Use an Image of Your Own...** opens a file picker. It takes **PNG, JPG, TGA, BMP, TIFF or DDS**.

- **One picture**, or **a sheet of them in rows**.
- **A grid in the file's name is read.** `smoke_8x8.png` is taken as 8 by 8, `smoke_4x4.png` as 4 by 4. With no grid in the name it is taken as one picture: set **Columns** and **Rows** yourself if it is a sheet.
- It plays in the box on top. Nothing changes in the effect until you save.

**What works best:** a clear shape on black, or on nothing (a PNG with a clear background). For fire, smoke and spark emitters, the bright parts of your image burn and the clear parts stay clear ([see below](#fire-smoke-and-sparks-read-brightness)).

### Where your image goes

Your image becomes a texture beside the effect, named after it:

| Effect | Its picture |
|---|---|
| `my_blue_fire.effect` | `my_blue_fire_picture.xbm` |
| A second emitter's picture in the same effect | `my_blue_fire_picture2.xbm` |

Its sides are made the nearest size the game's textures come in: a power of two, from 32 to 4096 pixels.

The texture goes along with the effect wherever the effect goes: when it is renamed or duplicated, added to a project or to the Library, or played in the game. In a project it sits beside the effect in the mod's `fx` folder, so it is packed with your mod. You do not need to move it by hand.

## From Words

**From Words...** draws a picture from a description you type. OpenAI draws it, with an OpenAI key of your own. **It costs money each time.**

{% include shot.html src="/assets/shots/edgefx/from-words.webp" caption="From Words... open on a Picture page, with &quot;a licking flame&quot; described and Made from your words below" alt="The Picture page for the emitter fire of Green Smoke Rising Vent 2, with From Words... open: Describe the picture holds a licking flame, Make is set to a sheet of 64 pictures, one motion, a note that it is drawn in white and grey, the Generate button, and under Made from your words two cards, a licking flame and green smoke rising from a vent, each 8 by 8. The plain dots in this screenshot stand in for real drawings" shows="From Words open, with a description typed" %}

1. Press **From Words...**. A box opens under the buttons.
2. Type what the picture shows in **Describe the picture**, such as `a licking flame`.
3. Pick what to **Make**: **a sheet of 64 pictures, one motion**, or **one picture**. An emitter that plays no pictures one after another can only take one picture.
4. Press **Generate**. Point at it first: its tooltip says the price.
5. A notification shows while it is drawn: "about a minute" for a sheet, "about 10 seconds" for one picture.
6. The picture plays in the box on top and is added under **Made from your words**. Press **Save and Play**, or **Save**, to put it on the emitter.

### What it costs

| You make | Price, on your own OpenAI key |
|---|---|
| A sheet of 64 pictures | about $0.11 |
| One picture | about $0.05 |

- **Each press of Generate costs money.** The prices come from what EDGEfx's own trial spent on 2026-12-19, so they are near, not exact.
- **A second press while one is being drawn draws nothing.** EDGEfx says "A picture is being made already. Wait for it to come back." You cannot pay twice by clicking twice.
- **Only your description is sent to OpenAI**, inside EDGEfx's own request. Nothing else of yours goes with it but your key, which goes to OpenAI and nowhere else.
- **Nothing else in EDGEfx costs money.** Finding, cloning, changing, colouring, game sheets, your own images and playing in the game are all free.
- **Generate** in the **Create** view draws a sheet the same way, at the same price, for a new effect ([Create](create.html)).

### Your OpenAI key

EDGEfx keeps no key of its own. REDcode's Keys view holds your AI keys for every EDGE tool ([REDcode: your AI keys](../redcode/other-tools.html#your-ai-keys-for-every-edge-tool)). The first time EDGEfx wants your OpenAI key, REDcode asks whether EDGEfx may use it: press **Allow**.

If EDGEfx cannot use a key, the From Words box says why, with a button in place of **Generate**:

| The box says | The button | What it does |
|---|---|---|
| Pictures from words are drawn by OpenAI, a paid service. You need a key of your own, from platform.openai.com. | **Add Key...** | Asks for your key, through REDcode |
| You told REDcode that EDGEfx may not use your OpenAI key. Its Keys view can change that. | **Show Keys** | Opens REDcode's Keys view |
| Pictures from words need a newer REDcode. | **Show REDcode** | Opens REDcode in the Extensions view, to update it |

{% include shot.html src="/assets/shots/edgefx/pictures-from-words-before-an-openai-key-is-set.png" caption="From Words... before an OpenAI key is set" alt="EDGEfx's Picture page for the picture of fire, with From Words... open and a licking flame typed in. Below, a notice says that pictures from words are drawn by OpenAI, a paid service, and that you need a key of your own, with an Add Key... button where Generate would be." %}

### What is drawn

- **A sheet is 64 frames of one motion**, in an 8 by 8 grid. EDGEfx asks for it to start small in the first frame, grow and move, and fade out by the last. What comes back is up to OpenAI.
- **It is drawn in white and grey on black**, so the colour is the emitter's. Change it later with **Colour...** and the picture stays ([Changing an effect](changing.html)).
- **EDGEfx tidies it before you see it.** It makes the black clear and fades each frame out towards the edge of its cell, so nothing is cut off at the edges.

Before this was built, a trial compared ways of drawing a sheet: a whole grid of 64 in one picture was as steady from frame to frame as the game's own smoke, and in the game the owner saw it move like one puff ("Sitting 8 all worked").

## Made from your words

Every picture drawn is kept, since you paid for it. They are in `%LOCALAPPDATA%\EDGEfx\made`, as they came and made ready, each with the words it was drawn from.

**Made from your words**, on the Picture page of any effect, shows them all, the newest first. Each card shows the words, the grid ("8 by 8" or "One picture") and the date. **A click takes one again, for free.** The pictures **Generate** draws in **Create** are kept here too.

## How a sheet plays

What the game does with a sheet was seen in the game on 2026-12-19, with a sheet of 64 numbered pictures held still in front of V:

- **The pictures run from the top left, along each row, then down.** The first is picture 0.
- **One picture at a time.** No blend from one to the next was seen.
- **A changed sheet shows after a swap, with no restart of the game.**

**Plays** sets how a particle goes through its sheet:

| Plays | The number | What the game does |
|---|---|---|
| **over its life** | **Pictures, of its 64** | Goes through that many pictures from the first, however long the particle lives. 64 plays an 8 by 8 sheet once. 11 plays only its first eleven |
| **so many a second** | **Pictures a second** | That many pictures each second, from the first. A particle that lives longer sees more of them |
| **one picture, at random** | none | Each particle shows one picture of the sheet, picked at random, and keeps it |

- Turning **Plays** to **over its life** sets the number to the whole sheet. Turning it to **so many a second** starts at 12 a second.
- **Not tried in the game:** what a particle shows once it has gone past the last picture. The box on top simply starts the sheet again, so the preview may differ from the game there (unverified).

## Fire, smoke and sparks read brightness

Of the game's emitters that draw from a sheet of more than one picture, nine in ten have a fire, smoke or spark material. These take their colour from heat, not from the sheet. They read a sheet's brightness and shape:

| In the sheet | What the material makes of it |
|---|---|
| Red | Where the fire is |
| Green | What light catches |
| Alpha (how clear it is) | The shape |

So the game's fire sheets look strange in the gallery: they are data, not colours. For such an emitter the Picture page says "This material takes its colour from heat, so it reads a sheet's brightness and shape, not its colours."

- **An image of your own is turned into that for you:** its bright parts burn, its clear parts are clear. If nothing in it is clear, its dark parts become clear.
- **A picture from words is made that way already.**
- **The colour** of such an effect is changed with **Colour...** on its page, which turns the hue of the fire ([Changing an effect](changing.html)).

## Try it

These steps were run in the game, and the text says what was seen. For **Save and Play** and **Play This** you need the game running with REDnode and EDGEfx's small app ([Install and set up](install.html), [Play in the game](play.html)). More ideas are on [Things to try](examples.html).

### 1. Puffs in a fire (free)

1. In **Effects**, find `lib fire medium`. Right-click `lib_fire_medium`, **Clone to the Desk**, and call it `Picture Fire`.
2. On its page, on the fourth emitter, **fire_main**, press **Picture...**. The gallery opens beside the page, with the sheet it has now playing on top.
3. Click `fx_smoke_puff_8x8`, then **Save and Play**. There are puffs among the flames that were not there before, in the fire's amber: a fire colours whatever it draws by its heat, so they are not grey.
4. Press **Play This** on that emitter. You see the puffs alone.

Use **fire_main** for this, not the third emitter, **fire_area_sucked**: that one draws its picture as streaks along their path, so its puffs are only a faint haze.

{% include shot.html src="/assets/shots/edgefx/pictures-puffs-alone.webp" caption="The puffs alone, with Play This on fire_main" alt="At dusk, a small amber puff of smoke hangs over the paving in front of V, with its warm light on the ground and on the crates behind it." shows="In the game: fire_main of Picture Fire played alone with Play This, an amber puff in the air after fx_smoke_puff_8x8 was given to it." %}

### 2. Your own picture in the flames (free)

1. On the sixth emitter of `Picture Fire`, **fire_lick**, press **Picture...**, then **Use an Image of Your Own...**. Pick a bold, filled shape on black or on nothing, such as a heart. A lick is only 25 to 50 cm across, so thin lines get lost: a filled heart shows at once from 2 m, a thin lightning bolt cannot be made out.
2. Set **Plays** to **one picture, at random**, and press **Save**.
3. Press **Play This** on **fire_lick**. You can make out your picture, in the fire's colours.
4. With a REDcode project open, press **Add to Project** on `Picture Fire`, then open the mod's `fx` folder: `picture_fire.effect` and `picture_fire_picture.xbm` are both there.

Use **fire_lick** for this, not **fire_area_sucked**: that one draws its picture as streaks at 5% strength, so a picture of your own is hard to see on it.

{% include shot.html src="/assets/shots/edgefx/pictures-your-own-picture-drawn-by-the-fire-s-lick-emitte.webp" caption="Your own picture, drawn by the fire's lick emitter" alt="At night, a large glowing heart hangs in the air in front of V, white at its middle and amber at its edge, with its light on the wet paving and on the crates beside it. The heart is the picture given to the emitter." shows="In the game: fire_lick of Picture Fire played alone with Play This, a modder's own shape recognisable in the fire's colours" %}

### 3. Flames from your words (about $0.11)

1. In **Create**, leave the description empty, pick **Fire, small** under **Start from**, and press **Create**.
2. On its first emitter press **Picture...**, then **From Words...**. Describe a flame, and press **Generate**.
3. After about a minute your picture plays on top, and is under **Made from your words**.
4. Press **Save and Play**. The fire still looks like a fire, with your flames in it.

{% include shot.html src="/assets/shots/edgefx/pictures-a-small-fire-with-flames-drawn-from-words.webp" caption="A small fire with flames drawn from words" alt="A small fire burns on the ground in front of V at night, bright in the middle with loose orange flames round it, and lights the ground." shows="In the game: the Fire, small effect from Create burning, with a flame sheet drawn from words on its first emitter" %}

### 4. With an assistant

An AI assistant can do the same through EDGEfx's MCP server, with the tool `fx_picture`: a game sheet, an image, or a picture from words ([Assistants](assistants.html)). Asked "Give Fast Sparks' first emitter the flame picture I made before, and play it", Claude Code found the picture, asked first, drew no new one, and the effect changed in the game.

## Not in 0.1.1

- **Adding an animation to an emitter that plays none.** Such an emitter shows the first picture of a sheet, and **Plays** is not offered. It can take one picture from words, not a sheet.
- **What a particle shows past the last picture** is not known yet (see [How a sheet plays](#how-a-sheet-plays)).

Materials for effects made in [EDGEmat](../edgemat/) are not part of this version.

A new part with its own picture drawn from words can be added with **Add Part...**, **From Words...** ([Parts](parts.html)), and a [shattered](shatter.html) shape's pieces can carry a picture drawn with **Generate**. Both came in 0.1.1.

## Next

- [Check and Fix](check.html): make sure the game plays what the editor shows.
- [Play in the game](play.html): **Play Live**, **Play This** and the rest.
- [Changing an effect](changing.html): size, how many, life, speed and colour.
- [Troubleshooting](troubleshooting.html): when something does not work as this page says.
