---
title: Your first effect with EDGEfx
nav_title: Your first effect
section: EDGEfx
order: 2
description: "A walk-through of EDGEfx: find the game's medium fire, read its page, play it in front of V, clone it, turn it blue, play your copy live, add it to a REDcode project, then pack a mod and see your colours in the game."
reviewed: 2027-01-02
---

# Your first <span class="y">effect</span>

A walk-through, start to finish. You find one of the game's fires, read what it is made of, and play it in the running game. Then you make a copy of your own, turn it blue, and play the copy with no restart. Last, you put effects in a REDcode project, pack it into a mod, and see your colour in the game.

Each part follows hand tests that passed before EDGEfx 0.1.0 was released, with the names of EDGEfx 0.1.1's buttons. Each step says what you should see.

| | |
|---|---|
| **Time** | About twenty minutes, most of it the game starting and loading |
| **Before you start** | EDGEfx is [installed](install.html), with REDcode beside it. REDcode knows where the game is |
| **For parts 4 to 7** | The game with [REDnode](../rednode/) 0.78.1 or later and Codeware 1.14 or later, a save loaded, and V somewhere open with a few metres free in front |
| **For parts 8 and 9** | A REDcode project you can put a test mod in ([REDcode projects](../redcode/projects.html)). For part 9, V with any pistol |
| **Costs** | Nothing. Only pictures drawn from words cost money, and this walk-through draws none |

| On this page | |
|---|---|
| [Finding the buttons](#finding-the-buttons) | |
| [1. Open EDGEfx](#1-open-edgefx) | It reads the game's effects once |
| [2. Find the fire](#2-find-the-fire) | By words |
| [3. Read its page](#3-read-its-page) | What it plays, in plain words |
| [4. Play it in the game](#4-play-it-in-the-game) | Install the small app, once |
| [5. Clone it](#5-clone-it) | A copy of your own, on the Desk |
| [6. Make it blue](#6-make-it-blue) | The colour wheel |
| [7. Play your copy live](#7-play-your-copy-live) | And one more change |
| [8. Add it to a project](#8-add-it-to-a-project) | Needs REDcode with a project open |
| [9. Into the game as a mod](#9-into-the-game-as-a-mod) | Green muzzle flashes |
| [10. Tidy up](#10-tidy-up) | |
| [Where next](#where-next) | |

## Finding the buttons

Everything starts in EDGEfx's side bar: click its icon, a burst of sparks, in the activity bar down the far left edge of VS Code. It has five views, from top to bottom:

| View | What it holds |
|---|---|
| **Create** | Makes a new effect. Not used on this page: see [Create](create.html) |
| **Desk** | The effects you are working on |
| **Project** | The effects in the project open in REDcode |
| **Library** | Effects you keep for good, in the [EDGE Library](../library.html) |
| **Effects** | The game's own effects, to find, read, play and clone |

A view's **title bar** is the row of small icons at its top, shown when you point at the view. Point at an icon to see its name. Pointing at a row shows its buttons at its right end. Right-click a row for the rest.

## 1. Open EDGEfx

1. Click EDGEfx's icon in the activity bar.
2. The first time, a notification says "EDGEfx reads the game's effects, once". Wait about 20 seconds.

**You should see** the **Effects** view with the game's effects in groups by kind, each with a count: Explosions 195, Muzzle flashes 192, and so on, down to Other. That is 4,382 effects in game 2.51.

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="EDGEfx's side bar" alt="EDGEfx's side bar: Create closed at the top, then Desk, Project and Library, and Effects with the game's effects grouped by kind, Explosions 195 and Muzzle flashes 192 first." shows="EDGEfx's side bar: Create (closed), Desk, Project, Library, and Effects with the game's 4,382 effects by kind (Explosions 195, Muzzle flashes 192, ...)." %}

After this, the list shows at once. EDGEfx reads the effects again by itself after a game update. To read them again by hand, use **Read the Game's Effects Again** in the Effects view's **`...`** menu.

## 2. Find the fire

1. In the Effects view's title bar, press the magnifying glass, **Search...**.
2. Type `lib fire medium` and press Enter.

{% include shot.html src="/assets/shots/edgefx/find.webp" caption="The search box" alt="The Search the Effects box at the top of VS Code with lib fire medium typed, and its hint: loose words an effect should have, such as steam, blue sparks, looping fire with sound. The Effects view in the side bar lists its kinds." shows="The Search the Effects box with &quot;lib fire medium&quot; typed." %}

**You should see** only the effects that have every word you typed, four of them, with their groups open. `lib_fire_medium` is one of them. A line above the rows says `Search "lib fire medium": 4 found`.

Search takes plain words too, not only names: try `looping steam with sound` another time. To see every effect again, press **Clear the Search**, the clear-all icon beside the funnel. The funnel itself, **Filter...**, narrows what the view shows by words in a name or path: see [Filter...](finding.html#filter).

## 3. Read its page

Click `lib_fire_medium`.

**You should see** its page open in the editor area:

| Part of the page | What it tells you |
|---|---|
| The top | Its kind and where it belongs, its name and its path in the game's files |
| **Play Live**, **Stop**, **Where**, **Metres ahead of V** | Play it in the game. Part 4 uses them |
| The summary | What it plays, in a sentence |
| **Clone to the Desk**, **Check the Packed Copy**, **Copy the Path**, **Open in REDcode** | What you can do with it |
| **Timeline** | What the effect starts, and when. This fire has a light and particles |
| **Parts** | Seven emitters. Each makes one part of the fire, and says in plain words what it does. Each has **Play This**, which plays that part alone. (The screenshot is from 0.1.0, when this heading said **Emitters**) |

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="The page of lib_fire_medium" alt="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This. The game's own picture is left blank in this screenshot." shows="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This." %}

The pictures on an emitter are its **picture sheet**, the images its particles are drawn from. For most materials they are data, such as where the fire is and how thick, so their colours are not the colours you see in the game. (In these screenshots the game's textures are blanked, so the picture areas look empty.)

**Try it:** press **Check the Packed Copy**. A report opens beside the page.

**You should see** "The game plays what the editor shows, for all 7 emitters", and a table of the emitters. Each emitter keeps its settings twice: once as an editor shows them, and once in a packed copy, which is the one the game plays. This report says whether the two agree. For the game's own fire they do. [Check and Fix](check.html) explains it.

{% include shot.html src="/assets/shots/edgefx/check-agrees.webp" caption="Check the Packed Copy, for the game's own fire" alt="The Check the Packed Copy report beside lib_fire_medium's page, saying the game plays what the editor shows, for all 7 emitters, above a table of the emitters." shows="Check the Packed Copy's report beside lib_fire_medium's page: &quot;The game plays what the editor shows, for all 7 emitters&quot;, and the table of emitters." %}

## 4. Play it in the game

This part needs the game running with REDnode and Codeware, and a save loaded. EDGEfx plays effects through a small app of its own for REDnode. You install it once, from VS Code.

1. Start the game and load a save. Stand V somewhere open.
2. On the fire's page, press **Play Live**.
3. The first time, EDGEfx says "EDGEfx's small app for REDnode is not running in the game", with **Install App** and **How to Play Live**. Press **Install App**.
4. A question asks "Put EDGEfx's app in the game?": two small files go in the game's `red4ext\plugins\REDnode\apps\edgefx`. Press **Install App** again. The game can stay open: REDnode starts the app by itself. A message says "EDGEfx's app is in the game."
5. Press **Play Live** again.
6. In the game, REDnode's **Editor request** window asks whether EDGEfx may use the game. Press **Allow**. It asks again after each restart of the game.

{% include shot.html src="/assets/shots/edgefx/install-app.webp" caption="The app is not in the game yet" alt="A notification in VS Code: EDGEfx's small app for REDnode is not running in the game, with the buttons Install App and How to Play Live." shows="The notification &quot;EDGEfx's small app for REDnode is not running in the game&quot;, with Install App and How to Play Live." %}

**You should see** the fire burn about 4 m in front of V. In VS Code, **Stop lib_fire_medium** shows in the status bar at the bottom, and a line below the page's buttons says where it plays.

{% include shot.html src="/assets/shots/edgefx/first-effect-the-game-s-medium-fire-played-live.webp" caption="The game's medium fire, played live" alt="The game's own medium fire, orange and yellow, burning in front of V at night, with warm light on the ground around it." shows="In the game, the game's lib_fire_medium burning about 4 m in front of V, played from EDGEfx's Play Live, with nothing else around it." %}

Now try the controls:

| Do | You should see |
|---|---|
| Press **Stop**, on the page or in the status bar | The fire is gone |
| Set **Metres ahead of V** to 8 and press **Play Live** | The fire farther away |
| Point at another effect in the Effects view and press its play button | The other effect takes the fire's place |
| Set **Where** to **Where V looks**, look at a wall, and press **Play Live** | The fire on the wall. The page says how far away it met something, and how many degrees up or down V looks |
| Play an effect that does not say "loops" beside its name, such as `dest_paper_document` (under Breaking things) | It starts again about a second after each end, until you press **Stop** |

Set **Where** back to **In front of V** before the next part. More in [Play in the game](play.html).

**One permission, for your own copies.** Part 7 plays a copy of your own, which EDGEfx has to swap into the game. Allow it now: in the game, press **F10**, click the **REDNODE** tab, and switch on **Mod Manager**. Click the **EDGEfx** row, and in its details turn on **Allowed** for "swapping archives in the game's mod folder while the game runs" ([Permissions](../rednode/mod-manager.html#permissions)). Without it the game plays only its own effects. The message after **Install App** said so too.

**Tip: Game Tab.** With REDcode 0.10.20 or later, a **Game Tab** button sits beside **Play Live** and **Stop**. It runs the game in a tab next to the effect's page, so you see each change without leaving VS Code. Press it with the game closed; the game starts in the tab. With an older REDcode the button is not there: set the game's **Video** settings to **Windowed** and put it beside VS Code.

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="Game Tab, beside Play Live" alt="The top of an effect's page with the buttons Play Live, Stop and Game Tab, then Where and Metres ahead of V." shows="An effect's page with the Game Tab button beside Play Live and Stop." %}

## 5. Clone it

The game's own effects are never changed. To change one, you make a copy of your own.

1. On the fire's page, press **Clone to the Desk**. (Or point at `lib_fire_medium` in the Effects view and press its plus.)
2. A box asks for "A name for your copy" and suggests one. Type `My Blue Fire` and press Enter.

{% include shot.html src="/assets/shots/edgefx/clone-name.webp" caption="Naming the copy" alt="The box at the top of VS Code titled Clone lib_fire_medium to the Desk, asking for a name for your copy, with My Blue Fire typed." shows="The box asking for the copy's name, &quot;My Blue Fire&quot; typed." %}

**You should see** **My Blue Fire** on top of the Desk, and its page open: "Fire · On the Desk", with all 7 emitters. Where the game's page had **Clone to the Desk**, your copy's page has **Change...** and **Colour...**, and a line says that Play puts it in the game first.

Your copy has its own path in the game's files, `edgefx\my_blue_fire.effect`, so it never takes the place of the game's fire by accident. The Desk is a folder of its own, `%LOCALAPPDATA%\EDGEfx\desk`, and lasts across restarts.

## 6. Make it blue

1. On My Blue Fire's page, press **Colour...**.
2. The colour wheel opens, with the colour the fire has now beside the new one. Press the blue square among the nine colour squares beside the wheel, or drag on the wheel. **Brightness** and the number beside it change with it.
3. Leave **For** at **Every part that has a colour, and the light**.
4. Press **Save and Play**.

{% include shot.html src="/assets/shots/edgefx/colour-wheel.webp" caption="The colour wheel" alt="The colour wheel on My Blue Fire's page: the wheel, Brightness, the colour as a number, nine colour squares, the For list saying which parts it is for, and the buttons Save and Play, Save and Cancel." shows="The colour wheel on My Blue Fire's page: wheel, Brightness, the number, nine swatches, which parts it is for, Save and Play, Save, Cancel." %}

The same wheel is in **Change...**, as its last choice, **Colour, on a wheel**.

{% include shot.html src="/assets/shots/edgefx/change-menu.webp" caption="Change..." alt="The Change list at the top of VS Code: Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower, and Colour, on a wheel." shows="The Change... list: Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower, Colour on a wheel." %}

**Fire takes its colour from heat.** So do sparks, smoke and lightning. EDGEfx turns their hue as near to the colour you pick as it goes. Their brightness and paleness stay their own, so a fire cannot be made white or grey. The wheel says so when it opens on a fire.

## 7. Play your copy live

**Save and Play** saved the copy and played it. A copy of your own is in none of the game's archives, so EDGEfx packs it into an archive of its own, `edgefx_try.archive`, and swaps that into the running game. The first time, a notification says so.

If it says that EDGEfx may not swap archives yet, allow it in the Mod Manager as at the end of part 4. Then press **Play Live** on the page.

**You should see** blue flames about 4 m in front of V, and the light on the ground blue too. In VS Code, **Stop My Blue Fire** is in the status bar while it plays. A Stop button also shows on each row when you point at it, and at the top of the views.

{% include shot.html src="/assets/shots/edgefx/play-controls.webp" caption="My Blue Fire, playing" alt="My Blue Fire's page while it plays, Stop My Blue Fire in the status bar at the bottom, and Stop beside lib_fire_medium in the Effects view." shows="A copy, My Blue Fire, playing: &quot;Stop My Blue Fire&quot; in the status bar, and Stop beside lib_fire_medium in the Effects view." %}

{% include shot.html src="/assets/shots/edgefx/first-effect-my-blue-fire-in-the-game.webp" caption="My Blue Fire in the game" alt="The same fire turned blue, burning in front of V at night: cyan and white flames, and blue light on the ground and the crates." shows="In the game, My Blue Fire burning in front of V: blue flames where the game's fire was orange, and the light on the ground blue too." %}

There is no restart: each change shows the next time you play.

**One more change.** Press **Change...**, **Bigger or smaller**, type `2`, pick **Every emitter**, and press **Play Live**.

**You should see** a fire about twice as big. A message says on how many emitters it changed what. Each change saves the copy, raises its version and opens its page again. **More or fewer**, **Live longer or shorter** and **Faster or slower** work the same way: see [Changing an effect](changing.html).

**Play This**, on each emitter of your copy, plays that one part alone. It changes nothing in the effect. Try it on the second emitter, **heat**: the flames go, and only shimmering air, or nothing you can see, and the light on the ground are left. **Play Live** plays the whole copy again.

## 8. Add it to a project

This part needs a REDcode project open. Open or make one in REDcode first ([REDcode projects](../redcode/projects.html)).

1. Look at the **Project** view. With no project open, it says "No REDcode project is open". With one open, the project's name shows beside **Project**.
2. On the Desk, point at **My Blue Fire** and press **Add to Project**.

**You should see** `my_blue_fire` in the Project view, and a message: "My Blue Fire is in *your project*, as *your_mod*\fx\my_blue_fire.effect." Press **Show in REDcode** in the message to see the file in REDcode's own Project view.

In a project, your effect's path changes to `<mod name>\fx\<name>.effect`, in small letters with `_` for spaces, and the particle systems it carries are named after it. So two mods never ship the same path, where one would replace the other. Press **Add to Project** again after a change, and it asks before it replaces the project's copy.

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="Desk, Project and Library" alt="The Desk, the Project view of a project with effects marked in place of the game's own and my_blue_fire marked newer in the Library (v2), and the Library view with My Blue Fire v2." shows="The Desk, the Project view of a project (effects &quot;in place of the game's own&quot;, my_blue_fire &quot;newer in the Library (v2)&quot;) and the Library view with My Blue Fire v2." %}

The picture shows a project a little further on than yours: some effects in place of the game's own, as in part 9, and My Blue Fire also kept in the Library. [Desk, Project and Library](desk-project-library.html) has the rest.

### Your own effect, or in place of the game's

A mod can hold an effect in two ways:

| | Where it goes | What the game does with it |
|---|---|---|
| **Add to Project** | A path of your own, `<mod name>\fx\my_blue_fire.effect` | Plays it only where your mod asks for that path. Nothing in the game asks for it by itself |
| **Replace the Game's Own in the Project...** (right-click on the Desk) | The path of the game's effect it was copied from | Plays yours everywhere it played the game's own. The Project view marks it "in place of the game's own" |

So to see your colour in the game with no script of your own, use the second way. The next part does it with the pistols' muzzle flashes, which you can see in any save. My Blue Fire could go in place of the game's medium fire the same way, but where the game burns that fire in normal play was not checked (unverified), so you might not come across it.

## 9. Into the game as a mod

Here you give every pistol's muzzle flash one colour at once, put them in your project in place of the game's own, pack the mod with REDcode and fire a pistol.

### Recolour the flashes

1. In the Effects view, press **Search...** and type `w pistol muzzle`.
2. Press the palette in the Effects view's title bar, **Recolour All Found as a Group...**. A page opens, **Recolour a group**, with a colour wheel and the 52 effects found, all ticked. (If a **Recolour a group** page is open already, close it first: found effects are added to the open page.)
3. Press the green square, then **Recolour**. The button shows how many are ticked: **Recolour 52...**.
4. It asks "Where should the new ones go?". Pick **In *your project*, in place of the game's own**.

**You should see** each row say what was changed, and a message such as "44 of 52 effects recoloured. They are in *your project*, in place of the game's own." 44 of them take green. The other 8 have no colour to change, and their rows say so. The Project view has the 44, marked "in place of the game's own".

{% include shot.html src="/assets/shots/edgefx/recolour-group.webp" caption="Recolour a group" alt="The Recolour a group page: the colour wheel set to green, four fire effects ticked, three rows saying 6 of 7 emitters and its light and one saying 4 of 5, and the line 4 of 4 effects recoloured, on the Desk in Recoloured green." shows="The Recolour a group page: the colour wheel, four fire effects ticked, each row saying what was changed (&quot;6 of 7 emitters and its light&quot;) after Recolour." %}

The picture shows the same page for four fires, sent to a folder on the Desk: your page has the 52 muzzle flashes. That other choice, **On the Desk, in a folder**, puts the new ones in a folder on the Desk first, to look at and change one by one: see [Changing an effect](changing.html).

### Pack and fire

1. Quit the game. In REDcode's Project view, press **Pack and Install**, the rocket ([Pack, install and run](../redcode/pack-install.html)). With [EDGEdeck](../edgedeck/), REDcode installs the mod through it.
2. Start the game and load a save.
3. Draw a pistol and fire it, somewhere dark if you can.

**You should see** a green muzzle flash.

{% include shot.html src="/assets/shots/edgefx/first-effect-a-green-muzzle-flash.png" caption="A green muzzle flash" alt="Dogtown at night: V fires a pistol, and the flash at its muzzle is green." shows="In the game, at night or somewhere dark, V firing a pistol, with a green muzzle flash where the game's is orange." %}

If the flash is not green, see [Troubleshooting](troubleshooting.html).

To take the mod out again: quit the game, and press **Uninstall** in the **`...`** menu of REDcode's Project view ([Uninstall](../redcode/pack-install.html#uninstall)).

## 10. Tidy up

| To | Do this |
|---|---|
| Stop what plays | **Stop**, in the status bar or on the page |
| Take the copy off the Desk | Point at it and press the bin, **Remove from the Desk...**. After a question it goes to the Recycle Bin. The project keeps its copy |
| Take the effects out of the project | Select them in the Project view, with Ctrl or Shift for several, and press the bin. One question for all |
| Clear the try archive | `edgefx_try.archive` stays in the game's `archive\pc\mod`. It holds only the copy you tried last, under `edgefx\try\`, and replaces nothing. Delete it, with the game closed, when you like |
| Take EDGEfx's app out of the game | Delete its folder, `red4ext\plugins\REDnode\apps\edgefx` |

## Where next

| To | Read |
|---|---|
| Try more, step by step, as the tests before the release did | [Things to try](examples.html) |
| Make a new effect from words or a plain start | [Create](create.html) |
| Bigger, more, longer, faster, and colours for a group | [Changing an effect](changing.html) |
| Give the fire another picture sheet, or one drawn from words | [Pictures](pictures.html) |
| Find out why an effect plays differently in the game, and fix it | [Check and Fix](check.html) |
| Every way to play, and what each needs | [Play in the game](play.html) |
| Keep an effect for good, and use it in other projects | [Desk, Project and Library](desk-project-library.html) |
| Have Claude Code do the clicking | [Assistants](assistants.html) |
