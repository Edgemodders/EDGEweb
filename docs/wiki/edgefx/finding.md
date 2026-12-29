---
title: Finding and reading effects
nav_title: Finding and reading
section: EDGEfx
order: 4
description: "Find any of Cyberpunk 2077's 4,382 effects in EDGEfx: the Effects view by kind and place, Find an Effect and the words it understands, an effect's page in plain words (summary, timeline, emitters, picture sheets), Copy the Path, Open in REDcode, and Play Live on the game's own effects."
reviewed: 2026-12-29
---

# Finding and <span class="y">reading effects</span>

Every effect in Cyberpunk 2077 is in EDGEfx's side bar: 4,382 of them in game 2.51. You can browse them by kind, find them by a few words, and open a page that says in plain words what each one plays. You can also play any of them in the running game, without changing a thing.

Nothing on this page changes the game's files. To change an effect, you first make a copy of your own: see [Changing an effect](changing.html).

| On this page | |
|---|---|
| [The Effects view](#the-effects-view) | Kinds, places, rows and their buttons |
| [The first reading](#the-first-reading) | What happens the first time, and after a game update |
| [Find an Effect](#find-an-effect) | Which words work, and how the list narrows |
| [An effect's page](#an-effects-page) | The top, the summary, the buttons |
| [The timeline](#the-timeline) | What plays when |
| [Emitters, in plain words](#emitters-in-plain-words) | The sentences, the facts and the curves |
| [Picture sheets](#picture-sheets) | The pictures particles are drawn from |
| [Copy the Path and Open in REDcode](#copy-the-path-and-open-in-redcode) | |
| [Play Live on the game's own](#play-live-on-the-games-own) | Seeing an effect in the game |
| [Try it](#try-it) | Small exercises, from tests run in the game |

## The Effects view

Click EDGEfx's icon in the activity bar, the strip of icons on the far left. The side bar has five views: **Create**, **Desk**, **Project**, **Library**, and **Effects** at the bottom. Effects holds the game's own effects. The other four are for your work: see [Create](create.html) and [Desk, Project and Library](desk-project-library.html).

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="EDGEfx's side bar" alt="EDGEfx's side bar: Create closed at the top, then Desk, Project and Library with their welcome text, and Effects with 4,382 effects in kinds, from Explosions 195 and Muzzle flashes 192 down to Other 600." shows="The side bar with Create, Desk, Project, Library, and Effects listing the game's effects by kind with a count beside each." %}

### Kinds

The view sorts every effect into a kind. The kind is read from the effect's name first, then from its folders, then from the names of its parts.

| Kind | In game 2.51 |
|---|---|
| Explosions | 195 |
| Muzzle flashes | 192 |
| Bullet trails | 17 |
| Blood | 194 |
| Breaking things | 460 |
| Impacts | 396 |
| Electricity | 202 |
| Sparks | 223 |
| Fire | 255 |
| Smoke and steam | 594 |
| Water and liquids | 226 |
| Holograms and glitches | 475 |
| Lights and lasers | 197 |
| Marks and decals | 35 |
| Nature | 17 |
| On the screen | 104 |
| Other | 600 |

These numbers are from game 2.51. Another version of the game may give other numbers. **Nature** holds insects, leaves, paper, wind and the like.

**On the screen** lists effects for the whole screen, by their names or by what they play. You can read and play them, but EDGEfx's changes are made for particle effects in the world. Screen effects are planned for later.

### Places

A kind with more than 30 effects opens into folders, one for each place the effects belong. The place comes from the folder the effect is in, in the game's files:

| Place | Effects in a folder named |
|---|---|
| The game's effect library | `_library`, such as `base\fx\_library`: the game's own shared fires, smoke, sparks and the like. A good place to start |
| Weapons | `weapons` |
| Quests | `quest`, `street_stories`, `openworld` or `open_world`, and the `mini_world` folders |
| Environment | `environment` and other names that begin `enviro` |
| Characters | `characters` or `animals` |
| Vehicles | `vehicles` |
| Devices | `devices` |
| V and the camera | `player` or `camera` |
| Gameplay | `gameplay` |
| Blackwall | `blackwall` |
| Elsewhere | Any other folder |

An effect whose path has more than one of these folders takes the first place in the table. An effect from Phantom Liberty (its path starts with `ep1`) has the same place with "(Phantom Liberty)" after it, such as **Weapons (Phantom Liberty)**. A kind with 30 effects or fewer lists them straight away, with no folders.

### A row

Each effect's row shows its name, then what else it has besides particles:

| Beside the name | Means |
|---|---|
| `loops` | It plays until it is stopped |
| `light` | It lights its surroundings |
| `sound` | It plays a sound |
| `decal` | It leaves a mark on a surface |
| `screen` | It changes the whole screen, such as a blur or colour fringes |

Point at a row for more: its path in the game's files, whether it plays once (and for how long) or until it is stopped, and how many emitters it has.

| On a row | What it does |
|---|---|
| A click | Opens the effect's page |
| The play button | **Play Live**: plays it in the running game |
| The plus | **Clone to the Desk...**: a copy of your own to change |
| The stop button | Shown while something plays: **Stop What Plays in the Game** |

The right-click menu has **Play Live**, **Stop What Plays in the Game**, **Clone to the Desk...**, **Copy the Path**, **Open in REDcode**, **Recolour as a Group...** and **Check the Packed Copy**. You can select several rows with `Ctrl` or `Shift` and recolour them together: see [Changing an effect](changing.html).

### The view's title bar

| Button | What it does |
|---|---|
| **Find an Effect** (the magnifying glass) | Narrows the list to the effects with the words you type |
| **Show All Effects** | Shown while a search is on. Brings back the whole list |
| **Stop What Plays in the Game** (the square) | Stops whatever EDGEfx plays in the game |
| **Recolour All Found as a Group...** | Shown while a search is on. One colour for every effect the search left: see [Changing an effect](changing.html) |
| **Open the Docs** (the book) | EDGEfx's docs site |
| **Collapse All** | Closes every kind |

The **...** menu has **Read the Game's Effects Again**, **Check an Effect File...** (see [Check and Fix](check.html)), **Connect an Assistant (MCP)...** (see [Assistants](assistants.html)) and **Install App in the Game...** (see [Play in the game](play.html)).

The number beside **Effects** counts what the list shows: `4382`, or `4 with "lib fire medium"` while a search is on.

### Open an Effect, from the Command Palette

`Ctrl+Shift+P`, then **EDGEfx: Open an Effect**, lists every effect by name with its kind and place. Type part of a name, a kind or a place, and pick one to open its page.

## The first reading

The first time you open the Effects view, EDGEfx reads every effect from your own copy of the game. A notification, **EDGEfx reads the game's effects, once**, counts them as it goes. This takes about 20 seconds (23.7 s in a test). You can cancel it from the notification.

After that the list is kept on your PC, and shows at once, even after VS Code restarts. When the game's archives have changed, such as after a game update, EDGEfx reads it again by itself the next time it starts.

To read it again by hand, use **Read the Game's Effects Again** in the Effects view's **...** menu.

The reading needs REDcode, which knows where your game is. If an effect cannot be read, it stays in the list by its name alone.

## Find an Effect

Press the magnifying glass at the top of the Effects view. A box asks for "Words it should have, such as: steam, blue sparks, looping fire with sound". Type a few words and press `Enter`.

{% include shot.html src="/assets/shots/edgefx/find.webp" caption="Find an Effect" alt="The Find an Effect box at the top of VS Code with lib fire medium typed, and the Effects view's list of kinds in the side bar." shows="The Find an Effect input box with 'lib fire medium' typed." %}

The list keeps only the effects that have **every** word you typed, still sorted by kind. When 60 or fewer are left, every kind and place opens, so you see them all at once.

### Which words work

Each effect is found by:

| Words | Examples |
|---|---|
| The words of its path and name | `lib`, `fire`, `medium`, `badlands`, `q113` |
| Its kind, and a few words that mean it | `fire`, `flame`, `burning` for Fire; `smoke`, `steam`, `fog`, `dust`, `haze` for Smoke and steam |
| Its place | `weapons`, `quests`, `vehicles`, `blackwall` |
| What it has besides particles | `light`, `sound`, `decal`, `screen` |
| Whether it loops | `loops` or `looping`; `once` for one that ends by itself |
| The names of its emitters | Such as `heat` or `sucked` |

How the words are matched:

- A word of four letters or more only has to begin one of the effect's words. `expl` finds explosions; `spark` finds `sparks`.
- A plural also finds its singular: `flames` finds `flame`.
- A word of three letters or fewer has to be a whole word. So `lib` finds effects named `lib_...`, such as `lib_fire_medium`, but not every effect of "Phantom Liberty".
- Words are split at spaces, dots, slashes and underscores: `lib_fire_medium` typed whole asks for "lib", "fire" and "medium".
- Small words are left out: a, an, the, of, from, in, on, at, to, with, and, some, like, effect, effects. So `looping steam with sound` asks for "looping", "steam" and "sound".
- Capitals do not matter.

If nothing has all your words, the list says: "No effect has all those words. Try fewer, such as "steam"."

**Show All Effects**, beside the magnifying glass, brings the whole list back. Pressing the magnifying glass again shows your last words, so you can change them.

| Try typing | You get |
|---|---|
| `looping steam with sound` | Steam that loops and has a sound |
| `lib fire medium` | 4 fires from the game's library: `lib_fire_medium`, `lib_fire_medium_badlands`, `lib_fire_medium_stronger` and `lib_gas_flames_medium_01` |

## An effect's page

Click an effect to open its page. There is one page: clicking another effect shows that one in the same tab, so browsing does not pile up tabs. The page comes back if you reload the window.

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="The page of the game's lib_fire_medium" alt="The page of lib_fire_medium: Fire, The game's effect library, its path; Play Live, Stop, Where In front of V, Metres ahead of V 8; the summary; Clone to the Desk, Check the Packed Copy, Copy the Path, Open in REDcode; a timeline with a light and particles; and the first emitters, fire_3 and heat, each with Play This and its facts. The game's pictures are left blank in this screenshot." shows="An effect's page with its play controls, summary, buttons, timeline and the first emitters." %}

The game's own pictures are left blank in these screenshots. In VS Code you see them.

### The top

| Part | What it is |
|---|---|
| Kind and place | Such as **Fire · The game's effect library** |
| The name | Such as `lib_fire_medium` |
| The path | Where it is in the game's files, such as `base\fx\_library\fire\lib_fire_medium.effect` |
| **Play Live** | Plays the effect in the running game, until you press **Stop**. Lit while it plays |
| **Stop** | Stops what plays |
| **Game Tab** | Runs the game in a tab beside the page. Shown only with REDcode 0.10.20 or later: see [Play in the game](play.html) |
| **Where** | **In front of V**, or **Where V looks** |
| **Metres ahead of V** | 2, 4, 8, 12 or 20 |
| The line under them | What the game did, such as "lib_fire_medium plays 4 m in front of V, until you press Stop." |

### The summary

One line says how the effect plays and what it has. For example:

> Plays on until it is stopped (its timeline is 2 s long), with 7 emitters and 1 light.

For one that ends by itself it begins "Plays once, for", then its length in seconds. It counts emitters, lights, sounds, decals, screen effects and material changes.

### The buttons under the summary

| Button | What it does |
|---|---|
| **Clone to the Desk** | Puts a copy of the whole effect, every emitter, on your Desk, under a name you choose. That copy is the one you change: see [Your first effect](first-effect.html) |
| **Check the Packed Copy** | Says whether the game plays what an editor shows for this effect: see [Check and Fix](check.html) |
| **Copy the Path** | Puts the effect's path on the clipboard: see [below](#copy-the-path-and-open-in-redcode) |
| **Open in REDcode** | Opens the effect's file in REDcode's editor |

{% include shot.html src="/assets/shots/edgefx/check-agrees.webp" caption="Check the Packed Copy on the game's lib_fire_medium" alt="The report Check: lib_fire_medium.effect beside the effect's page: The game plays what the editor shows, for all 7 emitters, with Copy the Report and a table of every emitter, its particle system, format version and what the game plays." shows="The check's report open beside lib_fire_medium's page, saying the game plays what the editor shows for all 7 emitters." %}

On a copy of your own, **Clone to the Desk** is replaced by **Change...**, and **Colour...** where the copy has a colour to change. Each emitter with a picture has **Picture...**. Those are on [Changing an effect](changing.html) and [Pictures](pictures.html).

## The timeline

An effect is a small timeline. The **Timeline** section shows one row for each thing it plays, with a bar for when it starts and how long it lasts, over a scale in seconds. Point at a bar to read its start and length.

| Row | What it is | The small line under it |
|---|---|---|
| **Particles** | A particle system: the emitters below | The particle file it plays, such as `lib_fire_medium.particle` |
| **Light** | A light the effect gives | Its colour as red, green and blue, how far it reaches, and whether it flickers |
| **Sound** | A sound | The sound event's name |
| **Decal** | A mark left on a surface | Its material, and how long it takes to fade |
| **The object's own lights** | Changes the lights of the thing it plays on | "changed by the effect" |
| **The object's own material** | Changes the material of the thing it plays on | "changed by the effect" |
| A screen effect | Colour fringes, Brightness, Motion blur, Colour grading, Bloom, Vignette, Film grain, Data mosh glitch, Field of view or HUD glitch | "on the whole screen" |

`lib_fire_medium`, for example, has two rows the whole 2 s long: a light ("red 249, green 126, blue 36; reaches 10 m") and its particles.

## Emitters, in plain words

The **Emitters** section has a card for each emitter. An emitter makes one part of the effect: the flames, the heat shimmer, the sparks, the smoke. Each card has a number and a name, a few sentences, a list of facts, and, where the emitter has a picture, its picture sheet.

An effect with more than one particle system shows each system's name above its emitters.

### The sentences

The sentences come in the same order on every card:

| Sentence | Says | From lib_fire_medium's fire_3 |
|---|---|---|
| How many | Bursts, how many a second, and how many at most at a time | "2 a second, at most 5 at a time." |
| Life and size | How long each particle lives, and how big it is | "Each lives 0.8 to 1.2 s and is 25 to 50 cm across." |
| Movement | Which way it starts and how fast, where from, and what pulls or slows it | "It starts upwards at up to 3 m/s, from a circle 40 cm across, is pushed up (1.5 m/s²) and is slowed by the air." |
| Over its life | Whether it fades in, fades out, grows or shrinks | (none for fire_3: its size curve stays about level) |
| Drawn as | What each particle looks like, and its sheet | "Drawn as flat pictures that face the camera, from a sheet of 8 by 8 pictures." |
| How the sheet plays | Pictures a second, or how many over its life | "It plays 70 pictures a second." |

Other things a card can say: "Set off by the particles of another emitter", "Its particles set off another emitter", "is blown about", "circles", "hits walls and floors", "Each keeps one picture, picked at random".

What "Drawn as" can be:

| It says | The particles are |
|---|---|
| flat pictures that face the camera | Each particle is a picture turned towards you |
| streaks along their path | Pictures stretched along the way they move |
| 3D objects | Small 3D models |
| flat pictures that lie as the effect is turned | Pictures that keep the effect's direction, not yours |
| flat pictures set round a ball | Pictures set round a sphere |
| a picture over the whole screen | A picture over the screen |
| one ribbon, from each to the next | A ribbon through the particles |
| one ribbon that faces the camera, from each to the next | The same, turned towards you |
| a beam to the place the effect points at | A beam |

### The facts

Under the sentences, a list of facts, where the emitter has them:

| Fact | What it is |
|---|---|
| **Colour, in the setting** | The emitter's own colour, as a swatch, or two swatches for a start and an end colour |
| **Material** | The material its particles are drawn with, such as `blackbodyradiation.mt` |
| **Colour, in the material** | For fire and other heat materials: their temperature, and the hue shift if there is one. Their colour comes from this heat, not from a colour setting |
| **Picture** | The picture sheet's file, such as `fx_gasalin_fire_detail_big_8x8.xbm` |
| **Starts after** | A delay before the emitter begins |
| **Runs** | "as long as the effect plays", or a time and how many times |
| **Levels of detail** | How many versions it has for different distances, where it has more than one |
| **Masked** | The places its mask settings name, any of: inside a car, inside interiors, above water, under water |
| **Moved by the wind** | How much the wind moves it |

### The curves

Some cards end with one or two small drawings: **Strength over its life** and **Size over its life**. Each shows how the particle changes from its birth on the left to its end on the right. A strength curve that starts or ends at the bottom is a fade in or out.

### Play This

On an effect with more than one emitter, each card has **Play This**. It plays that one part alone in the game, so you can see what it adds. The other emitters make no particles while it plays; the rest of the effect, such as its light, still plays. It changes nothing in the effect or on your Desk. Emitters from a particle system kept in a file of its own have no **Play This**. See [Play Live on the game's own](#play-live-on-the-games-own).

### What a page can also say

| It says | Means |
|---|---|
| "Reading the effect…" | EDGEfx is reading it. A large effect takes a moment |
| "This effect has no particles." | It plays only lights, sounds, decals or screen effects |
| "Its particles are in files EDGEfx could not read." | Its particle files could not be read |
| "Not read: ..." | The particle files it names that could not be read |
| "The timeline is empty." | The effect plays nothing on its timeline |

## Picture sheets

Most particles are drawn from a picture sheet: one image cut into a grid of smaller pictures, played one after another like a flip book. The card shows the sheet on the right, with the grid drawn over it, and says its size under it, such as **8 by 8 pictures** or **One picture**.

As the page itself says, the pictures are shown as the game stores them. For most materials they are data, such as where the fire is and how thick, so their colours are not the ones you see in the game. A fire sheet can look grey or odd colours on the page and still burn orange in the game.

The pictures are read from your own game the first time a page needs them, and kept on your PC.

To give an emitter of your own copy another sheet, the game's or one of yours, see [Pictures](pictures.html).

## Copy the Path and Open in REDcode

**Copy the Path** puts the effect's game path on the clipboard, such as `base\fx\_library\fire\lib_fire_medium.effect`. The page's line says "The path is on the clipboard." Use it wherever you need to name the effect: in a mod file, a script, or a question to someone. It is also on each row's right-click menu.

**Open in REDcode** opens the effect's file in REDcode's editor, where you can read every value. For one of the game's effects, that is the game's own file. To make a mod, clone the effect to the Desk and change your copy with EDGEfx. A value changed by hand in an editor may not be what the game plays: [Check and Fix](check.html) explains why, and sets it right. For REDcode's editor, see [Editing game files](../redcode/editing.html).

If REDcode is too old for it, EDGEfx says "Opening a file needs a newer REDcode. Update it in the Extensions view."

No hand test covers **Open in REDcode** on its own yet: it is unverified.

## Play Live on the game's own

You can play any of the game's effects in the running game, with no restart and no change to anything. It needs the game running with [REDnode](../rednode/) and Codeware, a save loaded, and EDGEfx's small app for REDnode, which **Install App** puts there. The setup, once, is on [Play in the game](play.html).

| To | Do |
|---|---|
| Play an effect | **Play Live** on its page, or the play button on its row |
| Stop it | **Stop** on the page, **Stop** with its name in the status bar, or the stop button on its row or the view's title |
| Play it farther away | Set **Metres ahead of V**, then **Play Live** again |
| Play it on a wall or the floor | Set **Where** to **Where V looks**, look at the spot, and **Play Live** |
| See one part alone | **Play This** on that emitter's card |
| Play another | Play it: it takes the place of the one before |

Some things to know:

- It starts 4 m in front of V, or 12 m for an explosion. Fire, smoke, water and explosions play near the ground, others at about chest height.
- An effect that loops plays until you stop it. One that ends by itself starts again shortly after its end, again and again, until you press **Stop**.
- The first time, REDnode asks in the game, in its **Editor request** window: press **Allow**. It asks again after each restart of the game.
- **Where** stays as you last played with it, from one effect to the next, until VS Code restarts. The play button on a row uses it too. **Metres ahead of V** starts at its default on each page.
- **Play This** plays a copy through EDGEfx's own small archive, so EDGEfx must be allowed to swap archives in REDnode's [Mod Manager](../rednode/mod-manager.html). **Play Live** of the game's own effect needs no such thing.
- Some effects need something a bare spot does not give, such as a character, a car, a weapon or a wall for a decal. They show little or nothing here.

More on all of this, and what to do when it does not play: [Play in the game](play.html) and [Troubleshooting](troubleshooting.html).

{% include shot.html src="/assets/shots/edgefx/finding-the-game-s-lib-fire-medium-played-in-front-of-v.webp" caption="The game's lib_fire_medium, played in front of V" alt="The medium fire from the game's effect library burning in front of V at night: yellow and white flames with orange edges, between two crates it lights up." shows="In the game: the medium fire from the game's effect library burning about 4 m in front of V, with VS Code's Stop button or the effect's page visible beside it if possible." %}

## Try it

These are steps from EDGEfx's own hand tests, which passed before the first release: the reading steps in a scripted run whose looks the owner judged, the playing steps in the owner's own game. They read and play the game's effects, and change nothing.

### Find and read

1. Press the magnifying glass in the Effects view, type `looping steam with sound`, and press `Enter`. Fewer effects are left, steam among them.
2. Press **Show All Effects**. Find `lib fire medium`. Four fires are left, and **Fire** opens by itself to show them.
3. Click `lib_fire_medium`. Its page shows a light and particles on the timeline, and 7 emitters. The first, **fire_3**, is drawn from a sheet of 8 by 8 pictures.
4. Read the first three emitters, **fire_3**, **heat** and **fire_area_sucked**. Each says how many particles it makes, how big they are and how they move.
5. Click two or three other effects in the list. The same page shows each in turn.

### Play the game's own fire

With the game running, REDnode in it, a save loaded, and EDGEfx's app installed ([Play in the game](play.html)):

1. On `lib_fire_medium`'s page, press **Play Live**. Press **Allow** in the game if REDnode asks. A fire burns about 4 m in front of V.
2. Press **Stop**. The fire is gone.
3. Set **Metres ahead of V** to 8 and press **Play Live** again. The fire is farther away.
4. Press the play button beside another effect in the list. It takes the fire's place.

### One that ends by itself

1. Find an effect without `loops` beside its name, such as `dest_paper_document` (under Breaking things).
2. Press **Play Live**. It plays again and again until you press **Stop**.

### On the wall where V looks

1. Stand V near a wall and open `lib_fire_medium`.
2. Set **Where** to **Where V looks**, look up at the wall, and press **Play Live**. The fire burns on the wall. The page says how far away, and how many degrees up V looks.

{% include shot.html src="/assets/shots/edgefx/finding-a-fire-on-the-wall-where-v-looks.webp" caption="A fire on the wall where V looks" alt="In the dusk, the game's medium fire burns against a concrete wall above V, its orange light on the concrete round it." shows="In the game: lib_fire_medium burning on a wall V is looking up at, after Play Live with Where set to Where V looks." %}

### One part alone

1. Set **Where** back to **In front of V**.
2. On `lib_fire_medium`'s page, press **Play This** on the second emitter, **heat**. The page says only heat plays. The flames are gone; only shimmering air or nothing is left, with the light on the ground.
3. Press **Play Live** to see the whole fire again.

This needs EDGEfx allowed to swap archives in REDnode's Mod Manager, and a REDcode that can pack.

### Next

- Make the fire your own and turn it blue: [Your first effect](first-effect.html).
- More to try: [Things to try](examples.html).
- Let an AI assistant find and describe effects for you, with the tools `fx_find` and `fx_describe`: [Assistants](assistants.html).
