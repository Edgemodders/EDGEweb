---
title: EDGEfx
nav_title: Overview
section: EDGEfx
order: 0
description: "EDGEfx, the EDGE platform's effects editor for Cyberpunk 2077 in VS Code: what it is, what it can do, the words you'll meet, how it fits with the other EDGE tools, and what was tested in the game."
reviewed: 2026-12-20
---

# EDGE<span class="y">fx</span>

EDGEfx is an effects editor for Cyberpunk 2077. It runs inside VS Code. It shows you the game's own effects (fires, smoke, steam, sparks, explosions, lightning and the rest) and says in plain words what each one plays. You make a copy of one, or a new one, and change it in plain terms: bigger, more, longer, faster, another colour, another picture. Then you press **Play Live** and see it in the running game, a moment later, with no restart.

You don't write code for any of this.

**New here?** Read this page, then [Install and set up](install.html), then [Your first effect](first-effect.html) (about twenty minutes, most of it the game loading). [Things to try](examples.html) has ten short recipes, each one run by hand before the release. The other pages are for looking things up.

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="An effect's page in EDGEfx" alt="VS Code with EDGEfx's side bar on the left (Create, Desk, Project, Library, and Effects with four fires found) and the page of the game's lib_fire_medium: Play Live, Stop, Where and Metres ahead of V at the top, a summary that it plays on until stopped with 7 emitters and 1 light, the buttons Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode, a timeline with a light and particles, and the first emitters described in plain sentences, each with Play This." shows="The page of the game's lib_fire_medium: what it plays in plain words, its timeline and its emitters. One of its emitters, fire_area_sucked, is playing alone in the game (Play This), so the page and the status bar say so, with Stop. The game's own textures are blanked in these pictures." %}

| On this page | |
|---|---|
| [What it's for](#what-its-for) | Why an effect is hard to change by hand |
| [What it can do](#what-it-can-do) | The features, each with its page |
| [Words you'll meet](#words-youll-meet) | Effect, emitter, picture sheet, packed copy, Desk and the rest |
| [Why you might want it](#why-you-might-want-it) | |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs from the other tools |
| [What costs money](#what-costs-money) | One thing, and only if you use it |
| [Status](#status) | Version 0.1.0, and what was tested how |
| [In this section](#in-this-section) | Every page |

## What it's for

An effect in Cyberpunk 2077 is a small timeline. It starts particle systems, lights, decals and sounds, each at its own moment. A particle system is made of **emitters**, and each emitter has dozens of settings: how many particles a second, how long each lives, how big, how fast, which material draws them, and which picture sheet they play.

Changing one by hand means opening the raw file and editing numbers whose names say little. There is a trap too: each emitter keeps its settings twice, and the game plays only one of the two copies, the one editors don't show. A change made in an editor can be in the file and still not show in the game.

EDGEfx does this for you:

- it describes every effect in plain sentences, such as "2 a second, at most 5 at a time. Each lives 0.8 to 1.2 s and is 25 to 50 cm across";
- it changes a copy in plain terms, and writes each change into both copies, so the game shows it;
- it plays the effect in the running game, so you see the change without restarting;
- it takes the finished effect into your mod project, as an effect of your own or in place of the game's.

## What it can do

| You can | Where |
|---|---|
| **Find any of the game's 4,382 effects**, sorted by kind and by where they belong, or by words such as "looping steam with sound" | [Finding and reading effects](finding.html) |
| **Read an effect in plain words**: what it plays, its timeline, each emitter, and the picture sheets its particles are drawn from | [Finding and reading effects](finding.html) |
| **Create a new effect** from a description, from one of four plain starts (one burst, one spot again and again, many at once, rising), or from one of ten of the game's own: fires, smoke, steam, dust, sparks, electricity and an explosion | [Create](create.html) |
| **Clone** one of the game's effects to the Desk, as a copy of your own under a name of your own | [Desk, Project and Library](desk-project-library.html) |
| **Change** a copy: bigger or smaller, more or fewer, live longer or shorter, faster or slower, on every emitter or one | [Changing an effect](changing.html) |
| **Give it another colour** on a colour wheel. The effect's light follows. Fire, smoke, sparks and lightning turn their hue | [Changing an effect](changing.html) |
| **Recolour a group**: many effects in one colour at once, into a folder on the Desk or into your project | [Changing an effect](changing.html) |
| **Give an emitter another picture**: one of the game's picture sheets, an image of your own, or a sheet drawn from your words | [Pictures](pictures.html) |
| **Check the Packed Copy**: does the game play what an editor shows? If not, which values differ and why, and **Fix** | [Check and Fix](check.html) |
| **Play Live** in the running game, in front of V or where V looks, until **Stop**. **Play This** plays one emitter alone. **Game Tab** runs the game in a tab beside the page | [Play in the game](play.html) |
| **Add to Project**, as an effect of your own, or **Replace the Game's Own**, so the game plays yours everywhere it played that one | [Desk, Project and Library](desk-project-library.html) |
| **Keep it for good** in the EDGE Library, the folder every EDGE tool shares | [Desk, Project and Library](desk-project-library.html) |
| **Ask an assistant** such as Claude Code to do most of this, with EDGEfx's 11 tools | [Assistants](assistants.html) |

Adding parts to an effect, and taking parts away, come in a later version.

{% include shot.html src="/assets/shots/edgefx/index-an-effect-of-your-own-in-the-game.webp" caption="An effect of your own in the game" alt="At night, a blue copy of the game's medium fire burns about 4 m in front of V, and the ground around it is lit blue." shows="A copy of lib_fire_medium turned blue with Colour..., burning about 4 m in front of V after Play Live, with the light it casts on the ground blue too. Somewhere dark, so the colour shows." %}

## Words you'll meet

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="EDGEfx's side bar" alt="EDGEfx's side bar: Create (closed), then Desk, Project and Library, each empty with a button, and Effects with 4382 effects by kind: Explosions 195, Muzzle flashes 192, Bullet trails 17, Blood 194, Breaking things 460, Impacts 396, Electricity 202, Sparks 223, Fire 255, Smoke and steam 594, Water and liquids 226, Holograms and glitches 475, Lights and lasers 197, Marks and decals 35, Nature 17, On the screen 104, Other 600." shows="EDGEfx's side bar on a first start: Create, Desk, Project and Library, and the game's 4,382 effects in Effects, by kind." %}

| Word | Means |
|---|---|
| **Effect** | One of the game's `.effect` files: a small timeline that plays particles, lights, decals and sounds. A fire, a muzzle flash and a puff of steam are each an effect |
| **Timeline** | When each part of an effect plays, in seconds. An effect that **loops** plays on until it is stopped; one that **ends** plays once |
| **Particle system** | A set of emitters an effect plays. It sits inside the effect, or in a `.particle` file of its own |
| **Emitter**, or **part** | Makes one part of the effect, such as the flames, the heat shimmer or the smoke of a fire. It decides how many particles there are, how long each lives, how big and fast they are, what draws them and which picture they show. A page lists every emitter |
| **Material** | What draws an emitter's particles. Fire, smoke, sparks and lightning take their colour from heat, so only their hue can be turned, and they cannot be made white or grey |
| **Picture sheet** | One texture with many pictures in rows, played one after another from the top left, like a flip book. Most particles are drawn from one. An 8 by 8 sheet holds 64 pictures |
| **Packed copy** | The second copy of an emitter's settings, the one the game plays. Editors such as WolvenKit show the first. EDGEfx writes every change into both; **Check the Packed Copy** says whether the two agree |
| **Clone** | Make a copy of one of the game's effects, under a name of your own. The game's own file is never changed |
| **Desk** | Where the effects you are working on wait, in folders if you like. It is EDGEfx's own and lasts across restarts |
| **Project** | Your mod project, the folder your mod's files are kept in. [REDcode](../redcode/) makes and packs it. WolvenKit uses the same kind |
| **Library** | The [EDGE Library](../library.html): one folder of your own that every EDGE tool shares, for work you keep for good |
| **Game path** | Where a file sits inside the game's files, such as `base\fx\_library\fire\lib_fire_medium.effect`. Your copies get paths of their own, so they never replace the game's or another mod's by accident |
| **Play Live**, or **Try in Game** | Play an effect in the running game. A copy of your own is first put in EDGEfx's own small archive and swapped into the game, with no restart |
| **Play This** | Play one emitter of an effect alone, to see what it adds |
| **EDGEfx's app** | A small app with no window that EDGEfx puts in [REDnode](../rednode/). It plays the effects in the game. **Install App** puts it there |

More terms are in the wiki's [glossary](../glossary.html).

## Why you might want it

| If you... | EDGEfx gives you |
|---|---|
| Want a blue fire, a green muzzle flash or a purple spell | A copy of the game's effect, a colour wheel, and **Play Live** to see it at once |
| Find effect files hard to read | Every effect described in plain sentences, with its timeline and a line for each emitter |
| Changed an effect in WolvenKit and the game ignored it | **Check the Packed Copy** says which values the game plays and why, and **Fix** writes what the editor shows into the copy the game plays |
| Want an effect that is not in the game | **Create** makes one from a plain start, or from a description with a picture drawn from your words |
| Want the game itself to look different | **Replace the Game's Own** puts your copy where the game's effect is, so every gun or fire that used it uses yours. Tested with pistols' muzzle flashes |
| Don't want to restart the game for every change | A change shows in the running game moments after you press **Play Live** |
| Would rather ask than click | Claude Code can find, make, change and play effects with you: [Assistants](assistants.html) |

## How it fits into EDGE

| Part | Role for EDGEfx |
|---|---|
| [REDcode](../redcode/) | **Needed.** VS Code installs it with EDGEfx. It finds the game, reads the game's files through REDbridge, holds your project and packs it into a mod. Its Keys view keeps the OpenAI key for pictures from words. Its **Run Game in Tab** is EDGEfx's **Game Tab**, which shows only with REDcode 0.10.20 or later |
| [REDbridge](../redbridge/) | Reads and writes the game's `.effect`, `.particle` and texture files. REDcode fetches it; you don't install it yourself |
| [REDnode](../rednode/) | Needed only to play effects in the game: REDnode 0.78.1 or later, with Codeware 1.14 or later. EDGEfx's small app runs in it, and **Install App** puts it there |
| [EDGEdeck](../edgedeck/) | Optional. Deploys your packed mod into the game, as for any mod |
| [EDGEmat](../edgemat/) | You don't need it installed. EDGEfx draws pictures from words with EDGEmat's picture code, which is built in |
| [The EDGE Library](../library.html) | **Add to Library** keeps an effect there, for use in any project. **Refresh from Library** brings a project up to the Library's newer version |
| Claude Code and other assistants | EDGEfx's MCP server gives an assistant 11 tools for effects: [Assistants](assistants.html) |

EDGEfx ships no game data. It reads the effects from your own copy of the game, once, in about 20 seconds, and again after a game update.

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="The Desk, the Project and the Library" alt="EDGEfx's side bar with a Desk holding the folder Recoloured green, with 4 effects, and My Blue Fire; the Project view of Smoke Mod with four fire effects in place of the game's own and my_blue_fire marked newer in the Library (v2); the Library view with My Blue Fire v2. Beside it, My Blue Fire's page, and a Recolour a group page with four effects recoloured green." shows="Where your own effects live: the Desk, the open REDcode project (effects in place of the game's own, one with a newer version in the Library) and the Library." %}

## What costs money

Only pictures drawn from words. **Generate**, in **Create**, and **From Words...**, in **Picture...**, ask OpenAI to draw a picture sheet, with an OpenAI key of your own. It costs about **$0.11 a sheet** of 64 pictures, or about **$0.05** for one picture. Point at the button to see the price before you press it. The price was worked out from EDGEfx's own trial on 2026-12-19, so it is near, not exact.

Every picture you have had drawn is kept, and **Picture...** offers it again for any effect, for free. Everything else in EDGEfx is free and needs no account. More in [Pictures](pictures.html).

## Status

**A first release.** EDGEfx 0.1.0 is its first version, for VS Code 1.90 or later, from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgefx), [Open VSX](https://open-vsx.org/extension/edgemodders/edgefx), [GitHub](https://github.com/Edgemodders/EDGEfx/releases) and [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41750). It was tested on Windows with game 2.51.

EDGEfx's owner tested the features by hand, step by step, between 2026-12-15 and 2026-12-20, in the game where the result is something you see there. After the runs in the game, the game's log and EDGEfx's own output were read to see what really played. Scripts check the rest, over the game's own files.

| | |
|---|---|
| **Works, and seen in the game** | Play Live, Stop, Where V looks and Play This. Copies of your own played with no restart. Bigger, more, longer and faster; hue; the colour wheel, with green and red flames and a blue light; the Blackwall's own effects turned blue. Another picture: a sheet of the game's and an image of your own. Create: a purple burst from words, green smoke rising, many puffs at once, and a fire with new flames from words. **Replace the Game's Own**: pistols' muzzle flashes turned green in the game. **Install App**, from nothing to an effect in the game. **Game Tab**, tried with REDcode's tab before REDcode 0.10.20 came out. Claude Code finding, cloning, creating and playing effects, and giving one a picture made before |
| **Works, tested in VS Code** | Find an Effect and the pages. The Desk with folders, the Project view and the Library. Recolour as a Group. Check the Packed Copy, its report and **Fix**. That an effect fixed this way then plays the editor's values in the game was not tried by hand |
| **Checked by script** | All 4,382 effects of game 2.51 get a page, and all but 2 read back the same when cloned. Check the Packed Copy over all 10,011 of the game's effect and particle files. Create's four plain starts read back as made, and their packed copies agree (**One spot, again and again** was not played by hand). EDGEfx 0.0.30 beside the store's REDcode in a clean VS Code, 13 of 13 checks |
| **Limits** | Some effects need something a bare spot in front of V does not give, such as a character, a car, a weapon or a wall, and show little or nothing there. Fire, smoke, sparks and lightning cannot be made white or grey. **Fix** cannot mend a whole module that is on in one copy and off in the other. The Blackwall effects put in place of the game's own were not seen in Songbird's attack itself |
| **Not there yet** | Adding and taking away an effect's parts (a later version). A Properties view to set each value by hand. Changes to a particle's colour or size over its life. Changing screen effects, such as motion blur and colour grading. EDGEfx's effects in EDGEbuilder and EDGEdirector. (EDGEhack plays them when a quickhack lands from its 0.1.7: see [Visuals](../edgehack/editor.html#visuals).) |

The MCP server comes inside the extension. It is not on npm.

Each version's changes are in EDGEfx's [changelog](https://github.com/Edgemodders/EDGEfx/blob/main/CHANGELOG.md).

## In this section

Start here:

| Page | What it covers |
|---|---|
| [Install and set up](install.html) | What you need, installing it, the first read of the game's effects, setting up Play Live, Game Tab, an OpenAI key, updating and uninstalling |
| [Your first effect](first-effect.html) | A walk-through: the game's medium fire played in front of V, then a copy turned blue, played live, put in a project and packed into a mod |
| [Things to try](examples.html) | Ten short recipes: a blue fire, faster sparks, magic from your words, green muzzle flashes, the Blackwall in another colour, Fix, Claude Code and more |

Using EDGEfx:

| Page | What it covers |
|---|---|
| [Finding and reading effects](finding.html) | The Effects view, Find an Effect, and an effect's page part by part |
| [Create](create.html) | A new effect from a description, a plain start or one of the game's |
| [Changing an effect](changing.html) | Change..., the colour wheel, Recolour as a Group, Replace the Game's Own, Rename and Duplicate |
| [Pictures](pictures.html) | Picture...: the game's sheets, an image of your own, From Words..., and how a sheet plays |
| [Check and Fix](check.html) | Why the game can play other values than an editor shows, the report, and Fix |
| [Play in the game](play.html) | Play Live, Play This, Where V looks, Stop, Install App and Game Tab |
| [Desk, Project and Library](desk-project-library.html) | Clone, folders, Add to Project, Replace the Game's Own, Add to Library |
| [Assistants](assistants.html) | Claude Code and EDGEfx's 11 tools |

Reference:

| Page | What it covers |
|---|---|
| [Settings and commands](settings.html) | Every command and button, and where things are kept |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Reference

- [EDGEfx's docs](https://edgemodders.github.io/EDGEfx/): the [design](https://edgemodders.github.io/EDGEfx/design.html), [the packed format](https://edgemodders.github.io/EDGEfx/packed-format.html), and every test with its steps and results on [the tests page](https://edgemodders.github.io/EDGEfx/testing.html)
- [Source and issues](https://github.com/Edgemodders/EDGEfx)

EDGEfx is not affiliated with CD PROJEKT RED. It reads and writes the game's files through [WolvenKit](https://github.com/WolvenKit/WolvenKit)'s engine, by way of REDbridge, and plays effects in the game through REDnode and Codeware by psiberx. Thanks to the wider Cyberpunk 2077 modding community.
