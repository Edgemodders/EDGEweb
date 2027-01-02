---
title: Play in the game
nav_title: Play in the game
section: EDGEfx
order: 9
description: "EDGEfx's Play Live: playing an effect in the running Cyberpunk 2077, in front of V or where V looks, Stop, Play This for one part alone, Try in Game for copies of your own, Install App, Game Tab, effects that need a character or a wall, and what to do when nothing plays."
reviewed: 2027-01-02
---

# Play in the <span class="y">game</span>

**Play Live** plays an effect in the running game, with no restart. It can be one of the game's own effects, or a copy of your own. You see it in front of V a moment later, change it in VS Code, and play it again.

Three more buttons go with it. **Stop** ends what plays. **Play This**, on each emitter of a page, plays that one part of the effect alone. **Game Tab** runs the game in a VS Code tab beside the effect's page, so you never leave VS Code. None of them changes the effect.

{% include shot.html src="/assets/shots/edgefx/play-controls.webp" caption="A copy of your own playing" alt="EDGEfx with My Blue Fire's page open: Play Live, Stop, Where set to In front of V, Metres ahead of V set to 4, and the line My Blue Fire plays 4 m in front of V, until you press Stop. A Stop button beside the selected lib_fire_medium row, Stop My Blue Fire in the status bar at the bottom, and Check the Packed Copy's report on the right." shows="My Blue Fire, a copy on the Desk, playing in the game: the page's line saying where it plays, Stop beside a row, and Stop My Blue Fire in the status bar." %}

| On this page | |
|---|---|
| [What you need](#what-you-need) | The game, REDnode, Codeware, EDGEfx's app |
| [Set it up, once](#set-it-up-once) | **Install App**, **Allow**, and the archives permission |
| [The buttons](#the-buttons) | On a page and in the side bar |
| [Where it plays](#where-it-plays) | In front of V, or where V looks |
| [How long it plays](#how-long-it-plays) | Loops, effects that end, beams |
| [Stop it](#stop-it) | Four places to find **Stop** |
| [Your own copies: Try in Game](#your-own-copies-try-in-game) | How a copy gets into the game, and the archive it uses |
| [One part alone: Play This](#one-part-alone-play-this) | See what each emitter adds |
| [Game Tab](#game-tab) | The game in a tab beside the page |
| [Effects that need a character, a car or a wall](#effects-that-need-a-character-a-car-or-a-wall) | What a bare spot can and cannot show |
| [Try these](#try-these) | Steps that passed in the game |
| [What was tested](#what-was-tested) | |
| [If it does not play](#if-it-does-not-play) | Every message, and what to do |
| [Good to know](#good-to-know) | |

## What you need

To find, read and change effects you need only REDcode. The rest of this list is for playing them.

| | |
|---|---|
| Cyberpunk 2077 | Running, with a save loaded. Effects play in front of V, so there must be a V |
| [REDnode](../rednode/) | 0.78.1 or later. It comes with [REDswap](../rednode/redswap.html), which swaps an archive into the running game |
| Codeware | 1.14 or later |
| EDGEfx's app for REDnode | A small app with no window. **Install App** puts it in the game: [below](#set-it-up-once) |
| [REDcode](../redcode/) | The one EDGEfx needs anyway. It packs your own copies for the game. **Game Tab** needs REDcode 0.10.20 or later |

Install REDnode and Codeware as any other mod, with [EDGEdeck](../edgedeck/) or by hand. REDnode's own [Install](../rednode/install.html) page has the steps.

## Set it up, once

You do this the first time only. After that, **Play Live** just plays.

1. Start the game and load a save.
2. In VS Code, open one of the game's effects, such as `lib_fire_medium`, and press **Play Live**.
3. While EDGEfx's app is not in the game, a notice says "EDGEfx's small app for REDnode is not running in the game", with **Install App** and **How to Play Live**. Press **Install App**.
4. It asks "Put EDGEfx's app in the game?" and names the folder: two small files go in `red4ext\plugins\REDnode\apps\edgefx` in the game folder. Press **Install App** again.
5. "EDGEfx's app is in the game." The game can stay open: REDnode sees the new app and starts it by itself.
6. Press **Play Live** again. The first time in each game session, REDnode asks in the game, in its **Editor request** window, whether EDGEfx may call its app. Press **Allow**. Your Allow holds until the game closes.
7. For your own copies and for **Play This**, one more switch: in REDnode's [Mod Manager](../rednode/mod-manager.html#permissions) (**F10**, the **REDNODE** tab, then **Mod Manager**), find **EDGEfx** and allow it to swap archives ("swapping archives in the game's mod folder while the game runs"). Without it, the game plays only its own effects.

{% include shot.html src="/assets/shots/edgefx/install-app.webp" caption="Install App" alt="A copy's page in VS Code, and at the bottom right a warning notice: EDGEfx's small app for REDnode is not running in the game. Install it, or switch EDGEfx on in REDnode's Mod Manager if it is there. Its buttons are Install App and How to Play Live." shows="The notice EDGEfx's small app for REDnode is not running in the game, with the buttons Install App and How to Play Live." %}

{% include shot.html src="/assets/shots/edgefx/play-rednode-asks-the-first-time.webp" caption="REDnode asks the first time" alt="A dark window over the game, titled A tool asks to call a mod: EDGEfx on this PC asks to call EDGEfx, a mod you have installed. Allow lasts until REDnode restarts. Press F10 to use the mouse here. Its buttons are Deny and Allow." shows="In the game, REDnode's Editor request window asking whether EDGEfx may call its app, with Allow and Deny." %}

{% include shot.html src="/assets/shots/edgefx/play-the-archives-permission.png" caption="The archives permission" alt="REDnode's Mod Manager with EDGEfx chosen, and at the bottom right its one permission, swapping archives in the game's mod folder while the game runs, switched to Allowed." shows="REDnode's Mod Manager (F10) with EDGEfx selected and its permission, swapping archives in the game's mod folder while the game runs, switched to Allowed." %}

**Install App** is also in the **...** menu at the top of the Effects view, as **Install App in the Game...**. You can run it before you ever press **Play Live**.

### Updating and removing the app

| | |
|---|---|
| A new EDGEfx needs a newer app | **Play Live** says "EDGEfx's app in the game is ...; this EDGEfx needs ...", with **Update App**. It asks first, as **Install App** does |
| EDGEdeck or another mod manager put the app in the game | EDGEfx leaves it alone and says so: "A mod manager such as EDGEdeck put EDGEfx's app in the game. Update it there." |
| The folder holds something that is not EDGEfx's app | EDGEfx changes nothing and says so |
| REDnode is not in the game folder | "REDnode is not in the game's folder. Install it first, then press Play Live again." Nothing is written |
| To remove the app | Delete its folder, `red4ext\plugins\REDnode\apps\edgefx` |

The app does only what EDGEfx asks: it plays an effect, stops it, and swaps in EDGEfx's own archive. It has no window. Its messages are in REDnode's log, `red4ext\logs\rednode-mods.log`. EDGEfx 0.1.1 comes with the app 0.2.3, which also offers its play, stop and swap to AI assistants through REDnode; REDnode asks in the game before each, except in a test session you granted ([Assistants](assistants.html#playing-while-you-are-away)). EDGEfx 0.1.1 still plays through the app 0.2.2, so an app you installed before keeps working.

**For REDnode developers:** each EDGEfx also keeps a copy of the app in `%LOCALAPPDATA%\EDGEfx\rednode`, up to date. You can add that folder to REDnode's [Development folders](../rednode/settings.html#development-folders) (**F10**, the **REDNODE** tab, the gear, with **Developer mode** on). That copy then runs in place of the installed one, marked **DEV** in the Mod Manager. Take it out again when you want the installed app back. Players never need this.

## The buttons

At the top of every effect's page:

| Button | What it does |
|---|---|
| **Play Live** | Plays the effect in the game. While it plays, the status bar says **Stop** and its name, and **Play Live** has a yellow ring round it, set off by a dark gap, so it reads as lit in every colour theme (since 0.1.1; before, in the REDnode HUD theme, a lit **Play Live** looked like an unlit one) |
| **Stop** | Stops what plays |
| **Game Tab** | Runs the game in a tab beside the page. Shown only when your REDcode can: see [Game Tab](#game-tab) |
| **Where** | **In front of V** (the default) or **Where V looks** |
| **Metres ahead of V** | 2, 4, 8, 12 or 20, for **In front of V** |

Below them, a line says what is happening and then what happened: "Asking the game", "Packing it for the game...", "Putting it in the game...", and at the end where it plays, such as "lib_fire_medium plays 4 m in front of V, until you press Stop." When it takes more than a second, a notification shows the progress too.

On a copy of your own, the page also says "A copy of your own: Play puts it in the game first, in EDGEfx's own archive." See [Try in Game](#your-own-copies-try-in-game).

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="An effect's page" alt="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This. The game's own picture is left blank in this screenshot." shows="The page of the game's lib_fire_medium: the play buttons at the top, its summary, the timeline, and the emitters, each with Play This." %}

In the side bar, a play button sits beside each effect in the **Effects** view, and beside each effect on the **Desk**, in the **Project** and in the **Library**, when you point at it. A right-click on a row has **Play Live** and **Stop What Plays in the Game** too. A play from a row uses the distance that suits the effect's kind (4 m, or 12 m for an explosion), and the **Where** you last picked on a page.

Only one effect plays at a time. Playing another takes the place of the one before. While one is on its way to the game, the status bar says "Playing ...". A second press in that time plays nothing: the page says "The one before is still on its way to the game." Press again once the first one plays.

## Where it plays

| Where | |
|---|---|
| **In front of V** | As far ahead as **Metres ahead of V** says. A page starts at 4 m, or 12 m for an explosion. Effects of the kinds Fire, Smoke and steam, Water and liquids, and Explosions play near the ground; other kinds at about chest height |
| **Where V looks** | On the wall or floor where the game's crosshair line meets the world, just off it, up to 40 m away. When it meets nothing solid, the effect plays in the air 40 m away |

With **Where V looks**, the page says what the look met, such as "where V looks, 6.5 m away, looking 20 degrees up", or "in the air 40 m away, since V looks at nothing solid".

The effect plays where V stands, or looks, at the moment you press. It does not follow V afterwards. Walk round it to see it from the side.

**Where** is kept while VS Code runs, on every page and for the play buttons in the side bar. After VS Code starts again it is **In front of V**.

{% include shot.html src="/assets/shots/edgefx/play-a-fire-in-front-of-v.webp" caption="A fire in front of V" alt="At night, the game's medium fire burns on the paving about 4 m in front of V, its warm light on the ground and on two crates behind it." shows="In the game, the game's lib_fire_medium burning on the ground about 4 m in front of V, with its warm light on the ground." %}

{% include shot.html src="/assets/shots/edgefx/play-where-v-looks.webp" caption="Where V looks" alt="V looks up at a tall concrete wall, and the game's medium fire burns on it where the look meets it." shows="In the game, the same fire burning on a wall V looks up at, played with Where set to Where V looks." %}

## How long it plays

| The effect | |
|---|---|
| One that loops ("loops" beside its name in the list) | Plays until you press **Stop**, play another, or load a save |
| One that ends by itself | Starts again about a second after its end (every 2 s at the least, every 30 s at the most), again and again, until you press **Stop**. It starts again 40 times at most |
| A beam | Points 2 m up from where it plays |

The summary under the page's buttons says which kind an effect is: "Plays on until it is stopped (its timeline is 2 s long)" for a loop, "Plays once, for ..." for one that ends. The line after a play adds "again and again" for one that ends.

## Stop it

While something plays, **Stop** is in four places:

- the status bar at the bottom of VS Code, with the effect's name, such as **Stop My Blue Fire**;
- beside each effect's row, in each view, when you point at it;
- at the top of each view, as **Stop What Plays in the Game** (on Effects it is always there);
- on the effect's page.

The page then says "Stopped.", or "Nothing was playing." Loading a save in the game also ends what plays.

## Your own copies: Try in Game

A copy of your own, on the Desk, in a project or in the Library, is in none of the game's archives. So **Play Live** on a copy does more than ask the game to play it:

1. REDcode packs the copy into EDGEfx's own small archive, `edgefx_try.archive`.
2. EDGEfx's app has [REDswap](../rednode/redswap.html) copy that archive into the game's `archive\pc\mod` and swap it into the running game. A swap took about 0.14 s in EDGEfx's first test.
3. The app plays it.

Effects you made in [Create](create.html) are copies of your own too, and play the same way. The first time, a notice says what the archive is. A [shattered](shatter.html) shape's piece meshes are packed into the archive with it.

| | |
|---|---|
| Its game path | Whatever you try plays as `edgefx\try\playing.effect`, with its particle systems renamed beside it. So it never takes the place of a mod's file or the game's own |
| The archive | Holds only the effect you tried last. Each try takes the place of the one before |
| It stays | In `archive\pc\mod` until you delete it, holding that one effect, like any [swapped archive](../rednode/redswap.html#a-swap-is-not-temporary): the game loads it at each start. Nothing plays that effect but EDGEfx. Delete it when you like |
| It needs | EDGEfx allowed to swap archives in REDnode's Mod Manager, REDnode with REDswap, and a REDcode that can pack |

This is how you work on a copy: change it, press **Save and Play** in the change you are making, and it plays changed a moment later, with no restart. See [Changing an effect](changing.html) and [Pictures](pictures.html).

Your copy plays where you ask, under EDGEfx's own path. For the game to play your version in its own places, for example on a weapon, the copy has to go into a mod in place of the game's own: see [Desk, Project and Library](desk-project-library.html).

## One part alone: Play This

An effect is made of emitters, each making one part: the flames, the heat shimmer, the sparks. **Play This**, on an emitter of a page, plays that part alone, so you see what it adds.

It plays a copy of the effect in which every other emitter makes no particles, packed into EDGEfx's archive as above. So it needs the archives permission, even on one of the game's own effects. Only particles are silenced: the rest of the effect, its lights and sounds, still plays with the part, and since 0.1.1 the page says so.

| | |
|---|---|
| Where it shows | On effects with more than one emitter |
| What the page says | "Only heat plays 4 m in front of V, until you press Stop. The effect itself is not changed: Play Live plays all of it." |
| What it changes | Nothing: not the effect, not your Desk. **Play Live** plays all of it again |

Some parts look much like the whole effect. In a test that measured pictures of the game, `lib_fire_medium`'s `fire_area_sucked` alone looked like a thinner fire. A part that looks nothing like the whole, such as **heat**, shows the difference at a glance.

{% include shot.html src="/assets/shots/edgefx/play-one-part-alone.webp" caption="One part alone" alt="No flames, only the fire's orange light on the ground and the crates, and the crates' edges bent a little by the shimmering air." shows="In the game, lib_fire_medium's second emitter, heat, played alone with Play This: no flames, only shimmering air, and the fire's light on the ground." %}

## Game Tab

**Game Tab** runs the game in a VS Code tab next to the effect's page. You press **Play Live** and watch the effect in the tab, with its page still in view, and never alt+tab.

The tab is REDcode's own **Run Game in Tab**, so it needs REDcode 0.10.20 or later, on Windows. EDGEfx shows the button only when your REDcode says it can. The same thing is an icon at the top of the Desk, **Run Game in a Tab**.

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="The Game Tab button" alt="The page of a copy called Shoots, with Play Live, Stop and Game Tab side by side, then Where In front of V and Metres ahead of V 4. The Desk's title bar has the Run Game in a Tab icon." shows="An effect's page with the Game Tab button beside Play Live and Stop." %}

1. With the game closed, open an effect's page and press **Game Tab**. The game starts in a tab beside the page. Starting takes a minute or more, as the game always does.
2. Load a save in the tab.
3. To go back to VS Code from the game, press the release key the tab names.
4. Press **Play Live**. The effect plays in the tab.

If the game already runs, **Game Tab** puts its window in the tab. A game that already runs comes in front of VS Code by itself. Only one VS Code window's tab can hold the game: in a second window, the tab says so and starts nothing. The tab's own settings are REDcode's: see the [REDcode section](../redcode/).

{% include shot.html src="/assets/shots/edgefx/play-an-effect-in-the-game-tab.png" caption="An effect in the Game Tab" alt="The page of the game's effect lib_fire_medium on the left, with Play Live, Stop, Game Tab, its timeline and its first part. On the right the Cyberpunk 2077 tab: the fire burns on a street a few metres in front of V."  shows="VS Code with an effect's page on the left and the game running in a tab on the right, the effect playing in front of V." %}

**With an older REDcode** there is no button. Set the game's own **Video** settings to **Windowed**, and put its window beside VS Code. **Play Live** works the same.

## Effects that need a character, a car or a wall

**Play Live** plays an effect at a spot in the world, with nothing there but the ground. Most of the game's effects are made for that: fires, smoke, steam, sparks, explosions, breaking things. Some are made for something a bare spot does not give, and what they show there is less certain.

| Kind | What is known |
|---|---|
| Fire, steam, cold vapour, sparks, torn paper, a broken cable, a grenade explosion, incense smoke, a targeting laser | Played at a bare spot in EDGEfx's first tests, and EDGEfx's copies looked the same as the game's own. Light, sound and decals beside the particles played too. Flies played as well, but were too small and fast to compare |
| A fire on a wall | Plays there with **Where V looks** ([passed](#on-the-wall-where-v-looks)) |
| An effect over the whole screen | `blackwall_force_screen` covers the screen, and played. It may cover REDnode's windows too: **Stop** is in VS Code |
| An effect made for a person | `q306_black_wall_character`, made for one hit by the Blackwall, played at a bare spot and took a new colour, in the owner's test. Others of its kind were not tried |
| Effects made for a car, a weapon or a character's body | Not tested one by one. Some may show little or nothing without what they were made for |
| Decals | A decal needs a surface to land on. Played as part of an effect, they showed. Playing one on a wall with **Where V looks** is not tested |

If an effect shows nothing, try one of its neighbours in the list first, then **Where V looks** at a wall or the floor. To see a weapon's or a car's effect where it belongs, put your copy in a mod in place of the game's own ([Desk, Project and Library](desk-project-library.html)): the owner's test with a pistol's muzzle flash, turned green, passed that way.

## Try these

These are steps the owner ran in the game, and passed. Each needs the [setup above](#set-it-up-once). More, across all of EDGEfx, are in [Things to try](examples.html).

### A fire in front of V

1. In Effects, press the magnifier (**Search...**), type `lib fire medium`, and open `lib_fire_medium`.
2. Press **Play Live**. **You should see:** a fire about 4 m in front of V.
3. Press **Stop**. The fire is gone.
4. Set **Metres ahead of V** to 8 and press **Play Live** again. The fire is farther away.
5. Press the play button beside another effect in the list. It takes the fire's place.

### One that ends by itself

1. Find an effect without "loops" beside its name, such as `dest_paper_document` (under Breaking things).
2. Press **Play Live**. **You should see:** it play, end, and start again, until you press **Stop**.

### On the wall where V looks

1. Stand V near a wall. Open `lib_fire_medium`.
2. Set **Where** to **Where V looks**, look up at the wall, and press **Play Live**.
3. **You should see:** the fire burning on the wall. The page says how far away it is, and how many degrees up V looks.

### One part alone

1. Set **Where** back to **In front of V**.
2. On `lib_fire_medium`'s page, press **Play This** on the second emitter, **heat**.
3. **You should see:** the page says only heat plays. The flames are gone; only shimmering air, or nothing, is left, with the light on the ground.

### Your own copy

1. On `lib_fire_medium`'s page, press **Clone to the Desk** and give it a name, such as `My Blue Fire`.
2. Press the play button on its row on the Desk. **You should see:** your whole copy burn, as the game's own did, and not only the part from before.
3. Press **Stop** in the status bar.
4. Open the copy, press **Colour...**, pick a blue and press **Save and Play**. The fire turns blue in the game, and so does its light on the ground. See [Changing an effect](changing.html).

### The Blackwall in front of V

1. Find `blackwall dynamic example ground`, and play it.
2. **You should see:** the Blackwall in front of V, in red.
3. Clone it to the Desk, press **Colour...** on the copy, pick a blue, and **Save and Play**. It turns blue where it was red.

### Without leaving VS Code (REDcode 0.10.20 or later)

1. With the game closed, press **Game Tab** on an effect's page, and load a save in the tab.
2. Go back to VS Code with the tab's release key, and press **Play Live**. **You should see:** the effect play in the tab, with its page still in view.
3. On a copy of your own, change its colour, then **Save and Play**. The new colour shows in the tab, without leaving VS Code.

## What was tested

| | |
|---|---|
| **Passed in the game, the owner's runs** | **Play Live** and **Stop** on the game's effects, the distance, one effect taking another's place, an effect that ends playing again and again (2026-12-19). **Where V looks** on a wall, **Play This**, and a whole copy of your own after it (2026-12-19). The Blackwall's effects at a bare spot, in red and then in blue (2026-12-19). A pistol's muzzle flash put in place of the game's own (2026-12-20). **Install App** from nothing, with no Developer mode (2026-12-20). **Game Tab**, on the owner's laptop (2026-12-20) |
| **Passed by script** | The packing, the swap and the play, with the real REDbridge and stand-ins for the game; **Stop** in the status bar and on the rows; one press going to the game at a time; the Game Tab button showing only when REDcode can |
| **Not tested** | Effects made for a car, a weapon or a body, one by one. A decal played on a wall with **Where V looks** |

## If it does not play

EDGEfx says why, in a notice and on the page's line. Most notices have **How to Play Live**, which opens EDGEfx's own help page on playing.

| It says | What to do |
|---|---|
| "Start Cyberpunk 2077 with REDnode and load a save, then press Play again." | The game is not running, or REDnode is not in it. Start the game, load a save, and press **Play Live** |
| "REDnode ... is running; EDGEfx needs ... or later. Update REDnode." | Update REDnode. EDGEfx's app needs 0.78.1 or later |
| "The game is still starting. Load a save, then press Play again." | Load a save first |
| "EDGEfx's small app for REDnode is not running in the game..." | Press **Install App**. If the app is there already, switch **EDGEfx** on in REDnode's Mod Manager. If its row says **NEEDS**, install what it names (Codeware 1.14 or later, or a newer REDnode) |
| "EDGEfx's app in the game is ...; this EDGEfx needs ..." | Press **Update App** |
| "The game said no..." | You pressed **Deny** in REDnode's **Editor request** window. REDnode asks again after you restart the game |
| "The game could not play it: ..." | The rest of the line says what went wrong. If it says to load a save, load one: effects play in front of V |
| "The game could not play it: The game did not answer in time." | The game is busy, or did not answer at all. Look in the game (an **Editor request** window may be waiting), then press **Play Live** again |
| "The one before is still on its way to the game." (on the page) | Wait a moment, then press again: one effect goes to the game at a time |
| "Try in Game needs a REDcode that can pack." | Update REDcode in the Extensions view |
| "REDcode's REDbridge is not running..." or "REDcode does not know where Cyberpunk 2077 is..." | Open REDcode's side bar. Pick the game folder there, or run **REDcode: Restart REDbridge** |
| "This REDcode cannot run the game in a tab." | **Game Tab** needs REDcode 0.10.20 or later. Update REDcode |

| You see | What to do |
|---|---|
| The game's own effects play, your copies and **Play This** don't, or a message says EDGEfx may not swap archives | Allow **EDGEfx** to swap archives in REDnode's Mod Manager |
| Nothing shows, and no message | The effect may need something a bare spot does not give: see [above](#effects-that-need-a-character-a-car-or-a-wall). Try it 8 m away, or **Where V looks** at the floor. Then look in `red4ext\logs\rednode-mods.log` in the game folder: EDGEfx's app writes each effect it plays there |
| A whole copy looks like the one part you played before | Look again with an effect whose parts look different, such as `lib_fire_medium`'s **heat** and then the whole copy. In the owner's test, the whole copy played after the part |
| An effect covers the whole screen, and REDnode's windows with it | Press **Stop** in VS Code |

More fixes are in [Troubleshooting](troubleshooting.html).

## Good to know

- **Play Live** never changes the effect, and **Play This** never changes your Desk.
- What plays is a new copy at a spot. Effects already in the world, such as a fire the game placed, keep playing their own version.
- EDGEfx reaches the game through REDnode's **editor channel**: on this PC only, with a token REDnode makes new each run. Only your own programs can use it. See [REDnode's settings](../rednode/settings.html).
- An assistant can play and stop effects too, with the tools `fx_play` and `fx_stop`. Claude Code asks you before each `fx_play`. See [Assistants](assistants.html).
- Nothing on this page costs money.
- EDGEfx's own docs site has the same page for quick reference: [Play in the game](https://edgemodders.github.io/EDGEfx/play.html).
