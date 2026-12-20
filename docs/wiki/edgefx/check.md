---
title: Check and Fix
nav_title: Check and Fix
section: EDGEfx
order: 8
description: "Why a Cyberpunk 2077 effect can play other values in the game than an editor such as WolvenKit shows, how Check the Packed Copy finds them, how to read its report, what Fix does and what it cannot do yet, and how to check any .effect or .particle file."
reviewed: 2026-12-20
---

# Check and <span class="y">Fix</span>

An effect can look right in your editor and play differently in the game. You change a value in WolvenKit, pack the mod, and the game goes on playing the old one.

**Check the Packed Copy** tells you whether that is happening, for which settings, and why. On a file of your own, **Fix** makes the game play what the editor shows.

A check needs [REDcode](../redcode/), as the rest of EDGEfx does. It does not need the game. It changes nothing: only **Fix** writes, and only to a file of your own.

{% include shot.html src="/assets/shots/edgefx/check-agrees.webp" caption="Check the Packed Copy on one of the game's fires" alt="The page of the game's lib_fire_medium on the left, and on the right a tab named Check: with the file's name. The report's first line reads: The game plays what the editor shows, for all 7 emitters. Below it, the Copy the Report button and the table Every emitter, with each emitter, its particle system, its format version and what the game plays for it." shows="The report beside lib_fire_medium's page: the game plays what the editor shows, for all 7 emitters, and the table of the seven. The game's own textures are blanked in these pictures." %}

| On this page | |
|---|---|
| [Why an effect can play differently](#why-an-effect-can-play-differently) | Each setting is in the file twice |
| [Words you'll meet](#words-youll-meet) | Emitter, module, packed copy, format version |
| [Run a check](#run-a-check) | From a page, a row, or any file on disk |
| [Read the report](#read-the-report) | Its parts, the answer for each emitter, and the lines you'll see |
| [Whose file is it?](#whose-file-is-it) | Your own, or the game's: what to do for each |
| [Fix](#fix) | What it writes, and where |
| [What Fix cannot do yet](#what-fix-cannot-do-yet) | A whole module on one side only, and older formats |
| [Check any file](#check-any-file) | A file from a WolvenKit project, or anywhere on disk |
| [Try it](#try-it) | Four examples, from EDGEfx's tests |
| [With an assistant](#with-an-assistant) | `fx_check`, and `fx_change` with `fix` |
| [How far to trust it](#how-far-to-trust-it) | Over all of the game's own files |
| [When something goes wrong](#when-something-goes-wrong) | Messages, and what they mean |

## Why an effect can play differently

An effect's particles come from **emitters**. An effect file holds each emitter's settings twice:

| | What it is | Who reads it |
|---|---|---|
| **The modules** | The emitter's settings, one module each: life time, size, velocity, colour over life and the rest | Editors. WolvenKit shows these, and so does EDGEfx's page |
| **The packed copy** | The same settings, packed into the emitter's render data | The game. It plays only this one |

They differ when a program changes the modules and leaves the packed copy as it was. Then your change is in the file, but the game does not show it.

This was seen in the game, in EDGEfx's first test (2026-12-15, a hand test in the game). Two copies of one small spark had their size made 4 times bigger. In the one changed in its modules alone, the sparks looked the same as the game's own. In the one changed in both, they were clearly bigger. So the game plays the packed copy.

Three things follow:

- **EDGEfx writes its changes where the game reads them.** A change made with **Change...** or **Picture...** is written into the modules and the packed copy together. A colour lives in the emitter's material, which has only one copy. See [Changing an effect](changing.html).
- **A change made in another editor may not show.** If it changed only the modules, the game still plays the old values. Check the file to find out.
- **Some of the game's own files were shipped with two that differ.** Nothing is broken there: the game plays its packed copy, as it always has. But an editor shows you other values than the ones you see in the game.

Check the Packed Copy began with a modder's question. They were building a spell effect in WolvenKit, and its flash stayed bright for a much shorter time in the game than in their own preview. The check is how to tell whether the file disagrees with itself.

## Words you'll meet

| Word | Means |
|---|---|
| **Emitter** | One part of an effect that sends out particles: the flames, the sparks, the smoke. An effect can have many. See [Finding and reading effects](finding.html) |
| **Particle system** | The group an effect's emitters are kept in. Most are inside the effect's own file; some are `.particle` files of their own |
| **Module** | One setting of an emitter, such as its life time or its size over its life. A module can be on or off |
| **Packed copy** | The second copy of an emitter's settings, the one the game plays |
| **Format version** | Which layout the packed copy is written in. The game's files use several. EDGEfx reads most of them exactly; versions 1, 2, 3 and 5 it cannot |
| **A file of your own** | One on your [Desk](desk-project-library.html), in your project, in the Library, or picked from disk. Not one of the game's |

## Run a check

| From | Do |
|---|---|
| An effect's page | Press **Check the Packed Copy**, beside **Clone to the Desk** (on your own copy, beside **Change...**) |
| A row in **Effects**, **Desk**, **Project** or **Library** | Right-click it, **Check the Packed Copy** |
| Any `.effect` or `.particle` file on disk | **Check an Effect File...**, in the Effects view's **`...`** menu, or `Ctrl+Shift+P` and type `EDGEfx: Check an Effect File` |

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="Check the Packed Copy on an effect's page" alt="The page of the game's lib_fire_medium, with the buttons Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode under its summary." shows="An effect's page, with Check the Packed Copy among the buttons under its summary." %}

The report opens beside the page, in a tab named **Check:** and the file's name. The next check takes over the same tab, so you never collect a pile of them.

A check takes a moment: EDGEfx reads the file through REDcode and packs each emitter's modules again, to compare.

## Read the report

At the top of the report is the question it answers, **Does the game play what the editor shows?**, then the file's name and its path: the game path for one of the game's effects, the file on disk for one of your own. Below, from the top down:

| Part | What it says |
|---|---|
| **The first line** | The answer in short, such as "The game plays what the editor shows, for all 7 emitters", or "The game does not play what the editor shows, for 1 of 2 emitters". When something differs, this line is marked |
| **Fix** | Only on a file of your own, and only when something differs that Fix can write. See [Fix](#fix) |
| **Copy the Report** | Copies the whole report as Markdown, to paste into a bug report, a Discord message or a note to your mod team. The report says "The report is on the clipboard, as Markdown." |
| **A heading for each emitter with something to say** | A table with **Setting**, **In the editor** and **In the game**. The value in the game is in bold: it is the one you see when the effect plays. Notes that are not two values are listed under the table |
| **Why** and **What to do** | Only when something differs. **What to do** depends on [whose file it is](#whose-file-is-it) |
| **Every emitter** | A table of all of them: the emitter, its particle system, its format version, and what the game plays for it. A row that differs is marked |
| **Not checked** | Particle systems the effect plays from `.particle` files of their own. Their names are listed: check those files too |
| **The last line** | Which version of EDGEfx checked it, and the date |

### The answer for each emitter

The last column of **Every emitter** says one of these:

| In the game it | Means | Do |
|---|---|---|
| **plays what the editor shows** | The two copies are the same, byte for byte | Nothing |
| **plays what the editor shows, but for rounding** | They differ only in the last bits of a number. You will not see it | Nothing |
| **plays other values** | They differ. The emitter's heading above lists each setting, with both values | See [Whose file is it?](#whose-file-is-it) |
| **may play what the editor shows: an older format EDGEfx cannot read exactly** | Format version 1, 2, 3 or 5, whose layout EDGEfx has not worked out, or a byte whose meaning EDGEfx does not know | Nothing for EDGEfx to do. If you changed this emitter in an editor and it does not show, see [What Fix cannot do yet](#what-fix-cannot-do-yet) |
| **not checked** | It has a module EDGEfx cannot pack yet, such as DepthCollision or VectorFieldAttractor, or its packed copy is missing. The note under its heading says which | Nothing EDGEfx can tell you about this one |

When some emitters cannot be told for sure and none differs, the first line says for how many the game plays what the editor shows, then how many "could not be told for sure: see below".

### The lines you'll see

Under an emitter's heading, each difference has a line. These are the kinds, in the report's own words:

| A line such as | Means |
|---|---|
| **Life time**: the editor shows 0.4 to 0.7 s; the game plays 0.5 to 1 s | One setting, with both values. A range is "from to"; one value is one number |
| ... the editor shows another curve than the game plays. They differ most 40% of the way along it ... | A setting that changes over the particle's life, such as size over life. It names the point along the life where the two differ most, with both values there |
| **Level of detail 1, birth rate**: the editor shows ...; the game plays ... | The settings of a level of detail: birth rate, bursts, delay, how long it runs, the distance it switches at, sorting, on |
| **The most particles at once**, **Moved by the wind**, **Priority** and the like | Settings kept beside the modules, with both values |
| ... the game has another kind of it (one value, a range, or another way of applying it) | The same module on both sides, but one holds a single value and the other a range, say |
| ... on in the editor, but the game does not have it | A module that is on in the editor and missing from what the game plays |
| ... off in the editor, but the game still plays it | A module that is off in the editor, which the game still plays |
| ... one of its other settings differs, which EDGEfx cannot name yet | Something in that module differs, and EDGEfx cannot say which setting |
| ... the game has a value of another kind here | The same setting on both sides, but stored as another kind of value |
| **Levels of detail**: the editor shows ...; the game plays ... (two numbers) | The two have a different number of levels of detail |
| Its modules are laid out another way for the game: ... bytes, where those in the editor make ... | The packed copy is a different size from what the modules make, so EDGEfx cannot compare them setting by setting |
| ... (this may not be a disagreement) | A note EDGEfx is not sure of. It does not count as a difference |

The words "on in the editor, but the game does not have it" and "off in the editor, but the game still plays it" matter most: they are the one kind of difference [Fix cannot write yet](#what-fix-cannot-do-yet).

## Whose file is it?

What to do depends on whose file it is. The report's **What to do** says the same.

| The file is | And | Do |
|---|---|---|
| **Your own** | You changed those values in an editor | Press **Fix**. It writes what the editor shows into the game's copy, so your change shows in the game |
| **Your own** | You did not change them | It was copied from the game like this, and plays as the game's own does. Leave it, or press **Fix** to have the game play the values the editor shows |
| **The game's own** | | Nothing is broken. It was shipped like this, and the game plays the values under **In the game**. To change it, clone it to the Desk, check the copy, and press **Fix** there |

A copy cloned from one of the game's effects carries the same difference: cloning copies the file as it is. That is why a fresh clone of `q113_fake_shoots` [in the examples](#try-it) still differs until you press **Fix**.

## Fix

**Fix** is on the report, at the top, beside **Copy the Report**. It shows only when:

- the file is your own, and
- at least one emitter differs in a way Fix can write.

Press it, and EDGEfx makes each differing emitter's packed copy again from its modules, so the game plays what the editor shows. Then:

1. It checks each fixed emitter again. If the two still do not agree, it puts that emitter back as it was and says so.
2. It saves the file in its place. On the Desk or in the Library, the effect's version goes up by one, as after any change.
3. A notification says what it did. It starts with the file's name, such as "shoots.effect: 1 of 2 emitters changed: the game now plays what the editor shows." Any emitter it left as it was is named, with the reason.
4. The report is drawn again, so you can see that it now agrees.

Emitters that already agree are not touched.

**Fix saves your file in place.** Keep a copy first if you want the old one: **Duplicate...** on a Desk row, or a copy of the file in File Explorer.

**Fix never writes to the game's folder.** On one of the game's effects there is no **Fix** button; clone it first.

To see the fixed effect in the game, press **Play Live** on its page. See [Play in the game](play.html).

## What Fix cannot do yet

| The report says | Why | What you can do |
|---|---|---|
| Under **What to do**: "**Fix cannot do** ... **yet**: a whole module is on in one and off in the other", naming the emitters | EDGEfx cannot add a module to the packed copy, or take one away | In your editor, set that module as the game has it (on or off), or start again from a fresh clone. When every differing emitter is of this kind, there is no **Fix** button |
| **may play what the editor shows: an older format** | EDGEfx cannot write format versions 1, 2, 3 and 5 exactly | Fix leaves these emitters as they are, and its notification names them |
| **not checked** | A module EDGEfx cannot pack yet, or no packed copy | The same: Fix leaves them as they are |

Over the game's own files, Fix made 283 of the 372 differing emitters agree, left the other 89 as they were, each with the reason, and got none wrong (2026-12-20, by script, in memory, nothing saved).

## Check any file

**Check an Effect File...** checks a file that is not in EDGEfx's views: one in a WolvenKit or REDcode project, one a friend sent you, one you changed in WolvenKit.

1. In the Effects view's **`...`** menu, press **Check an Effect File...**.
2. A window titled **Check an effect or particle file** opens. It shows `.effect` and `.particle` files.
3. Pick one and press **Check**.

The report is named after the file. A file you pick counts as your own, so **Fix** shows on it when it can help, and saves it in place. Fix refuses a file inside the game's folder.

An effect can play particle systems from `.particle` files of their own. The report lists those under **Not checked**. Pick each of them with **Check an Effect File...** too.

**If a change you made in WolvenKit does not show in the game,** this is the check to run. **Fix** then writes your change into the copy the game plays. Pack the project again, as you did before. That the change then shows in the game has not been tried by hand (unverified).

## Try it

These four come from EDGEfx's tests. Examples 2 and 3 passed in the owner's own run on 2026-12-20. Examples 1 and 4 passed by script, in EDGEweb's nightly run of 2026-12-19 with the real REDcode. You need REDcode, and not the game. Try them in this order.

### 1. An effect that agrees

| | Do | You should see |
|---|---|---|
| 1 | In **Effects**, press **Find an Effect** (the magnifier), type `lib fire medium`, and open `lib_fire_medium` | Its page |
| 2 | Press **Check the Packed Copy** | The report beside the page: "The game plays what the editor shows, for all 7 emitters", and a table of the seven |

That is the picture at the top of this page. No **Fix** button: nothing differs, and it is the game's own file.

### 2. One of the game's own that does not

| | Do | You should see |
|---|---|---|
| 1 | In **Effects**, **Find an Effect**, type `q113 fake shoots` | `q113_fake_shoots` |
| 2 | Right-click it, **Check the Packed Copy** | "The game does not play what the editor shows, for 1 of 2 emitters" |
| 3 | Read the table under **trails_fake** | **Life time**: 0.4 to 0.7 s in the editor, **0.5 to 1 s** in the game |
| 4 | Read **Why** and **What to do** | "Nothing is broken." It is the game's own file, so there is no **Fix** button |

This is one of the files the game shipped with two copies that differ. In the game, its trails live 0.5 to 1 second, whatever an editor shows.

### 3. Fix a copy of it

| | Do | You should see |
|---|---|---|
| 1 | Right-click `q113_fake_shoots`, **Clone to the Desk...**, and name it `Shoots` | **Shoots** on the Desk, and its page |
| 2 | On its page, press **Check the Packed Copy** | The same report, now with a **Fix** button, and **What to do** for a file of your own |
| 3 | Press **Fix** | A notification, and the report again: "The game plays what the editor shows, for all 2 emitters" |

{% include shot.html src="/assets/shots/edgefx/check-differs.webp" caption="A copy of q113_fake_shoots, before Fix" alt="The report for a copy of q113_fake_shoots: The game does not play what the editor shows, for 1 of 2 emitters. The Fix and Copy the Report buttons. Under trails_fake a table: Life time, 0.4 to 0.7 s in the editor, 0.5 to 1 s in the game. Then Why, What to do, and Every emitter." shows="The report for a copy of q113_fake_shoots: 1 of 2 emitters differs, Life time in the editor and in the game, Why, What to do, and the Fix button." %}

{% include shot.html src="/assets/shots/edgefx/check-fixed.webp" caption="The same report after Fix" alt="The report for the same copy after Fix: The game plays what the editor shows, for all 2 emitters, with the table Every emitter and no Fix button." shows="The same report after Fix: the game plays what the editor shows, for all 2 emitters." %}

Now the copy's trails should live 0.4 to 0.7 seconds in the game too, as the editor shows. That was not seen in the game by hand (unverified for life time): it follows from the game playing only the packed copy, which was seen in the game for size.

### 4. A file from somewhere else

| | Do | You should see |
|---|---|---|
| 1 | In the Effects view's **`...`** menu, press **Check an Effect File...** | A window to pick a `.effect` or `.particle` file |
| 2 | Pick one on disk, such as one in a REDcode project, or one you changed in WolvenKit | Its report, named after the file |

Fixing a file changed in WolvenKit, then seeing the change in the game, has not been tried by hand yet (unverified).

## With an assistant

EDGEfx's [MCP server](assistants.html) gives an assistant such as Claude Code the same check and fix:

| Tool | Does |
|---|---|
| `fx_check` | Checks a game effect, or an `.effect` or `.particle` file on disk, and answers each emitter's verdict and the same report in Markdown. It only reads, so it does not ask you first |
| `fx_change` with the change `fix` | Fixes a file of your own, as **Fix** does, and saves it in place. It asks you first |

For example, with the name of your own file in place of `my_firebolt.effect`: "Check my_firebolt.effect in my project. If the game plays other values than WolvenKit shows, tell me which, and fix it."

EDGEfx's test of the server, run by script, finds, checks and fixes a copy of `q113_fake_shoots` through it. A check or a fix through an assistant has not been tried by hand (unverified).

## How far to trust it

EDGEfx packs each emitter's modules again, the way the game's files are packed, and compares the result with the packed copy. To see how well it does that, it was run over all of the game's own files (game 2.51: 10,011 effect and particle files, 44,804 emitters):

| The two copies are | Emitters |
|---|---|
| The same, byte for byte | 27,332 |
| The same but for rounding | 15,317 |
| May be the same (older formats, or a byte of unknown meaning) | 1,759 |
| Different | 372 |
| Not checked | 24 |

The 372 are the game's own. The first run (2026-12-18) found them most often in turbulence, size by distance, and the distance a level of detail switches at. That the game plays the packed copy was seen in the game for size only; for the other settings it is taken to hold in the same way (unverified).

How the packed copy is laid out, and the scripts behind these numbers, are in EDGEfx's docs: [Check what the game plays](https://edgemodders.github.io/EDGEfx/check.html) and [the packed format](https://edgemodders.github.io/EDGEfx/packed-format.html).

## When something goes wrong

| You see | Means | Do |
|---|---|---|
| No **Fix** button on a report that differs | The file is the game's own, or every difference is a whole module on one side only | Clone a game effect to the Desk and check the copy. For a module, see [What Fix cannot do yet](#what-fix-cannot-do-yet) |
| "... could not be read." | REDcode could not open the file | Check that REDcode is installed and running, and that the file is an `.effect` or `.particle`. See [Troubleshooting](troubleshooting.html) |
| "... is not an effect or a particle system." | Whatever its name ends in, the file holds another kind of game file | Pick a real `.effect` or `.particle` file |
| "EDGEfx does not change files in the game's folder. Clone the effect to the Desk, and change the copy." | **Fix** was pressed on a file inside the game's folder | Copy it out, or clone the game's effect to the Desk, and fix that |
| A notification says an emitter "was left as it is: it is in a format EDGEfx cannot write exactly, or has a module it cannot pack yet." | That emitter is in an older format, or has a module EDGEfx cannot pack | The others were fixed. See [What Fix cannot do yet](#what-fix-cannot-do-yet) |
| "... was left as it is: EDGEfx could not make the two agree." | After packing again, the two still differed, so EDGEfx put the emitter back | Set it in your editor as the game has it, or start from a fresh clone. Please report it, with **Copy the Report** |
| The report agrees, but the game still plays the old effect | The game plays what is in the mod it loaded, not the file on your Desk | Press **Play Live** on its page to try your copy now. For a mod, pack and install the project with REDcode again, and load a save. See [Play in the game](play.html) |

## See also

- [Changing an effect](changing.html): EDGEfx writes each change into the copy the game plays too.
- [Desk, Project and Library](desk-project-library.html): where your own copies live.
- [Play in the game](play.html): see what the game plays, with **Play Live**.
- [Things to try](examples.html): more examples, from the owner's tests.
- [REDcode](../redcode/): reads the game's files for EDGEfx, and packs your project into a mod.
