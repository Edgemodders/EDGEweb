---
title: Troubleshooting EDGEfx
nav_title: Troubleshooting
section: EDGEfx
order: 13
description: "What to do when EDGEfx's list of effects is not read, Play Live says the app is not running, nothing shows in the game, Game Tab or pictures from words are missing, OpenAI refuses, the check's report says Fix cannot, a part or a shattered shape does not do what you expect, a filter hides rows, or an assistant can't see EDGEfx's tools."
reviewed: 2027-01-02
---

# Troubleshooting <span class="y">EDGEfx</span>

Find what you see in the left column. Most of EDGEfx's messages say what to do, and the tables below quote them as they read. If yours isn't here, the [last section](#anything-else) says where to look and where to ask.

| Where are you stuck? | |
|---|---|
| [The list of effects](#the-list-of-effects) | The icon, an empty Effects view, REDcode, the game folder, REDbridge |
| [Play Live](#play-live) | "The app is not running", Install App, the game said no |
| [Nothing shows in the game](#nothing-shows-in-the-game) | An effect that needs a character, your own copy, the archive, a colour |
| [Game Tab](#game-tab) | No button, or an older REDcode |
| [Pictures from words](#pictures-from-words) | No key, a REDcode too old for keys, OpenAI refused |
| [Changing an effect and pictures](#changing-an-effect-and-pictures) | "Left as it is", a picture that won't load |
| [Parts and Shatter](#parts-and-shatter) | A part that won't move, a GLB refused |
| [Check and Fix](#check-and-fix) | No Fix button, "Fix cannot do ... yet" |
| [Desk, Project and Library](#desk-project-and-library) | No project, Replace the Game's Own |
| [Assistants](#assistants) | Claude Code can't see EDGEfx's tools |

A message shows in a notification at the bottom right of VS Code. When it is about a page, the page says it too, in the line under its buttons.

## The list of effects

EDGEfx reads its list of the game's effects through [REDcode](../redcode/), which reads the game's files through REDbridge. So most problems here are REDcode's, and REDcode's own [troubleshooting](../redcode/troubleshooting.html) goes further.

When the list can't be read, the **Effects** view shows one row with an info icon and the reason. Fix what it says, then open the Effects view's **`...`** menu and choose **Read the Game's Effects Again**.

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="The Effects view when all is well" alt="EDGEfx's side bar: Create (closed), then Desk, Project and Library, each empty with a button, and Effects with 4382 effects by kind: Explosions 195, Muzzle flashes 192, Bullet trails 17, Blood 194, and the rest." shows="What you should see once the list is read: the game's 4,382 effects in the Effects view, by kind, each kind with its number." %}

| You see | Do this |
|---|---|
| No EDGEfx icon in the activity bar after installing | Press `Ctrl+Shift+P`, type `Developer: Reload Window` and press Enter. Still missing: right-click the activity bar and check that **EDGEfx** is ticked. EDGEfx needs VS Code 1.90 or later |
| "EDGEfx needs REDcode for Cyberpunk 2077. Install it from the Extensions view." | VS Code installs REDcode with EDGEfx, so it was removed or switched off. Install or switch on **REDcode for Cyberpunk 2077** (publisher Edgemodders) in the Extensions view, then reload the window. See [REDcode's install page](../redcode/install.html) |
| "EDGEfx needs a newer REDcode. Update it in the Extensions view." | Update REDcode in the Extensions view, then reload the window |
| "REDcode does not know where Cyberpunk 2077 is. Open REDcode's side bar and pick the game folder." | Open REDcode's side bar. Run **REDcode: Set Game Folder** and pick the folder that holds `bin`, `archive` and `r6`. See [Finding the game](../redcode/install.html#finding-the-game) |
| "REDcode's REDbridge is not running. Open REDcode's side bar, or run REDcode: Restart REDbridge." | EDGEfx waited about 20 seconds for REDbridge. Open REDcode's side bar and look at its status bar item. "bridge not found", ".NET 10 runtime" and the other messages are on [REDcode's troubleshooting](../redcode/troubleshooting.html#setting-up). Then run **REDcode: Restart REDbridge** |
| VS Code says **Restricted Mode**, and REDcode stays empty | VS Code doesn't trust the folder, and REDcode stays off until it does. Click **Restricted Mode** in the status bar and trust the folder |
| "Reading the effects was stopped." | You pressed **Cancel** on the notification "EDGEfx reads the game's effects, once". Choose **Read the Game's Effects Again** and let it finish. It takes about 20 seconds |
| The list is read again, after a game update | Expected. EDGEfx keeps the list until the game's archives change, then reads it once more |
| Not 4,382 effects | 4,382 is what game 2.51 has. Another game version can have another number. If the number looks far too small, choose **Read the Game's Effects Again** |
| An effect's tooltip says "Plays once, 0 s; 0 emitters", and opening it says it "could not be read" | REDbridge could not read that one file. It stays in the list by its name. Read the list again. If it stays, report it with the effect's path (**Copy the Path**) |
| "Clear the Search: no effect has all those words. Or search with fewer, such as "steam"." | **Search...** keeps only effects that have every word you type. Use fewer words, or press **Clear the Search** (the clear-all icon beside the funnel) |
| "No effect has "..." in its name or path. Clear the Filter to see them all." | **Filter...** keeps only rows with every word, as you typed it, in their name or path. Check the spelling, or press **Clear the Filter** |
| A view shows fewer rows than it should, and its funnel is filled | A filter is on. The line above the rows says what it keeps. Press **Clear the Filter** (the clear-all icon beside the funnel) |
| A kind or folder stays folded over a filter's hits | You folded it by hand while a filter was on: it stays folded until a new filter finds something in it. Click it to open it |

## Play Live

Playing an effect in the game needs four things: the game running with a save loaded, [REDnode](../rednode/) 0.78.1 or later with Codeware 1.14 or later, EDGEfx's small app in REDnode, and your **Allow** in the game. [Play in the game](play.html) sets them up step by step.

When the game doesn't play, EDGEfx says why. Most of its notices have **How to Play Live**, which opens EDGEfx's own page about it.

{% include shot.html src="/assets/shots/edgefx/install-app.webp" caption="The app is not in the game yet" alt="A VS Code notification: EDGEfx's small app for REDnode is not running in the game. Install it, or switch EDGEfx on in REDnode's Mod Manager if it is there. Buttons: Install App and How to Play Live." shows="The notice Play Live gives while EDGEfx's app is not in the game, with Install App and How to Play Live." %}

| You see | Do this |
|---|---|
| "Start Cyberpunk 2077 with REDnode and load a save, then press Play again." | The game is not running, or REDnode is not in it. Start the game with REDnode installed, load a save, and press **Play Live** again. Install REDnode with [its install page](../rednode/install.html) |
| "REDnode ... is running; EDGEfx needs 0.70.0 or later. Update REDnode." | [Update REDnode](../rednode/install.html#updating-rednode). EDGEfx's app itself needs REDnode 0.78.1 or later, so update to that at least |
| "The game is still starting. Load a save, then press Play again." | Load a save. Effects play in front of V, so V has to be in the world |
| "EDGEfx's small app for REDnode is not running in the game..." | Press **Install App**, then **Install App** again in the question. Two small files go in the game's `red4ext\plugins\REDnode\apps\edgefx`. The game can stay open: REDnode starts the app by itself. Then press **Play Live** again. If the app was there already, open REDnode's Mod Manager (**F10**, the **REDNODE** tab, then **Mod Manager**) and switch **EDGEfx** on |
| "EDGEfx's app in the game is ...; this EDGEfx needs ..." | A newer EDGEfx needs a newer app. Press **Update App**. It asks first, as Install App does |
| "The game said no. EDGEfx's request was denied in REDnode's Editor request window..." | Someone pressed **Deny** when REDnode asked. REDnode asks again after the game is restarted: restart it, and press **Allow** this time |
| Nothing seems to happen the first time | REDnode is asking in the game, in its **Editor request** window. Switch to the game and press **Allow**. EDGEfx waits for the answer. REDnode asks again after each restart of the game |
| "The game could not play it: Load a save first: effects play in front of V" | You are at the main menu or in a loading screen. Load a save |
| "The game could not play it: The game did not answer in time." | The game did not answer EDGEfx's call. It may have been loading or paused (unverified). Wait until V is in the world, then press **Play Live** again |
| "The game could not play it: The game did not take the archive: ..." | Your copy's archive was refused at the swap. See [Archive swaps](../rednode/troubleshooting.html#archive-swaps) in REDnode's troubleshooting |
| "The one before is still on its way to the game." | One effect goes to the game at a time. Wait a moment, then press again |
| "Try in Game needs a REDcode that can pack. Update REDcode in the Extensions view." | Your copies are packed by REDcode. Update it |

{% include shot.html src="/assets/shots/edgefx/play-rednode-asks-the-first-time.webp" caption="REDnode asks in the game" alt="A dark window over the game, titled A tool asks to call a mod: EDGEfx on this PC asks to call EDGEfx, a mod you have installed. Allow lasts until REDnode restarts. Press F10 to use the mouse here. Its buttons are Deny and Allow." shows="In the game, REDnode's Editor request window asking whether EDGEfx may call its app, with Allow and Deny. Taken the first time Play Live is pressed after the game starts." %}

### Install App

| You see | Do this |
|---|---|
| "REDnode is not in the game's folder. Install it first, then press Play Live again." | EDGEfx looked for REDnode in the game folder REDcode knows, and changed nothing. [Install REDnode](../rednode/install.html), then try again |
| "... holds something that is not EDGEfx's app. Nothing was changed." | Another package sits in the folder `red4ext\plugins\REDnode\apps\edgefx`. Move it somewhere else, then press **Install App** again |
| "A mod manager such as EDGEdeck put EDGEfx's app in the game. Update it there." | The app was deployed by a mod manager. EDGEfx leaves those files alone, so update the app in that mod manager |
| Install App said "EDGEfx's app is in the game", but Play Live still says it is not running | Open REDnode's Mod Manager (**F10**, the **REDNODE** tab, then **Mod Manager**) and check that **EDGEfx** is listed and switched on. If it isn't listed, check which game folder REDcode is set to: Install App puts the app in that one. If you have two copies of the game, it may have gone into the other |
| **EDGEfx** in the Mod Manager is marked **DEV** | REDnode runs a copy from its **Development folders** in place of the installed app. Unless you are working on the app, take `%LOCALAPPDATA%\EDGEfx\rednode` out of that list: **F10**, the **REDNODE** tab, the gear, then **Remove** beside it |

You can also put the app in the game, or bring it up to date, from the Effects view's **`...`** menu: **Install App in the Game...**. To remove the app, delete its folder, `red4ext\plugins\REDnode\apps\edgefx`.

## Nothing shows in the game

First the basics. The page says where the effect plays, such as "lib_fire_medium plays 4 m in front of V, until you press Stop". If the page said that, the game took the effect. Look where it says.

A good first test is `lib_fire_medium`. It is the fire EDGEfx's own tests in the game start with, and it was seen burning in front of V there. If it shows and another effect doesn't, the problem is with that effect, not your setup.

| You see | Do this |
|---|---|
| The page says it plays, but nothing shows | Some effects need something a bare spot in front of V does not give: a character, a car, a weapon, or a wall for a decal. They may show little or nothing there. Effects made for a person, such as the Blackwall's `q306_black_wall_character`, are among them |
| Still nothing | Look about 4 m ahead, or 12 m for an explosion. Fire, smoke, water and explosions play near the ground; others about 1.2 m up. Set **Metres ahead of V** to another distance and press **Play Live** again |
| A faint effect, such as smoke or a heat shimmer, is hard to see | Stand somewhere dark and open. A colour shows best in the dark too |
| **Where V looks** played it far away, in the air | V looked at nothing solid within 40 m, so it plays in the air 40 m away. The page says so. Look at a wall or the floor closer by |
| The game's own effects play, but your copy from the Desk doesn't | Your copies go into the game by swapping EDGEfx's own archive in. That needs the app's archives permission. Open REDnode's Mod Manager (**F10**, the **REDNODE** tab, then **Mod Manager**), select **EDGEfx**, and switch on **Allowed** beside "swapping archives in the game's mod folder while the game runs". See [Permissions](../rednode/mod-manager.html#permissions) |
| **Play This** shows less than you expected, or nothing | **Play This** plays one emitter alone. Some emitters add little on their own: `lib_fire_medium`'s **heat** alone is shimmering air or nothing, with the light on the ground. Only particles are silenced: the rest of the effect, such as its light, still plays. **Play Live** plays all of it again |
| A change you made doesn't show | **Save** keeps a change without playing it. Press **Play Live** again, or use **Save and Play**. Each play sends the copy as it is on disk now |
| A colour doesn't take: the fire stays orange, or won't go white | Fire, sparks and lightning take their colour from heat. Their hue turns, but they cannot be made white or grey. The notification says which emitters were left as they are, and why |
| The effect plays again and again | Expected for an effect that ends by itself: it starts again about a second after its end, up to 40 times, until you press **Stop**. An effect that loops plays until **Stop** |
| The effect stopped by itself | Loading a save stops it. Playing another effect takes its place: only one plays at a time |
| An effect covers the whole screen, and REDnode's windows too | That is an effect for the screen, such as `blackwall_force_screen`. Press **Stop** in VS Code: in the status bar, on the page, or beside the effect's row |
| You put effects in place of the game's own, and the game still shows the old ones | **Replace the Game's Own** puts them in your project only. Pack and install the project with REDcode, then load a save, as the test in the game did. Another mod that replaces the same effect may win: see [Conflicts and who wins](../edgedeck/conflicts.html) in EDGEdeck. This was seen to work for pistols' muzzle flashes. The Blackwall effects in Songbird's attack were not seen in the game |
| Some effects of a group did not change | An effect with nothing EDGEfx can colour says so in its row. Of the 52 pistol muzzle flashes, 8 have no colour to change |
| `edgefx_try.archive` is in the game's `archive\pc\mod` | Expected. It holds only the effect you tried last, under `edgefx\try\`, so it never replaces a mod's file or the game's. Delete it when you like |

{% include shot.html src="/assets/shots/edgefx/troubleshooting-edgefx-may-swap-archives.png" caption="EDGEfx may swap archives" alt="REDnode's Mod Manager with EDGEfx 0.2.2 running: its details on the right end with the archives permission, Allowed and on." shows="REDnode's Mod Manager in the game (F10) with EDGEfx selected: its details, version 0.2.2, and its archives permission (swapping archives) switched to Allowed." %}

## Game Tab

**Game Tab** runs the game in a VS Code tab beside the effect's page. It is REDcode's **Run Game in Tab**, so EDGEfx shows the button only when your REDcode says it can.

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="The Game Tab button" alt="The top of an effect's page in EDGEfx with three buttons: Play Live, Stop and Game Tab." shows="An effect's page with Game Tab beside Play Live and Stop, as it shows with REDcode 0.10.20 or later." %}

| You see | Do this |
|---|---|
| No **Game Tab** button on the page, and no **Run Game in a Tab** icon on the Desk | Your REDcode has no game tab: it needs REDcode 0.10.20 or later, on Windows. Update REDcode in the Extensions view. The button comes by itself once REDcode says it can |
| "This REDcode cannot run the game in a tab. Update it in the Extensions view." | The same: update REDcode |
| You can't update REDcode yet | Play Live works the same without the tab. Set the game's own **Video** settings to **Windowed**, and put its window beside VS Code |
| Pressing it while the game runs moves the game into the tab | Expected: if the game already runs, **Game Tab** puts it in the tab |
| You can't get back to VS Code from the game | Press the release key the tab names: **Ctrl+Alt+Backspace**, unless you changed REDcode's **Game View: Release Key** |
| The tab itself misbehaves | The tab is REDcode's. See [REDcode's troubleshooting](../redcode/troubleshooting.html) and its settings |

## Pictures from words

**Generate**, in **Create**, and **From Words...**, in **Picture...**, have OpenAI draw a picture, with an OpenAI key of your own. It costs about $0.11 a sheet of 64 pictures, or about $0.05 for one picture. Point at **Generate** to read the price in its tooltip before you press it. EDGEfx keeps no key: REDcode's **Keys** view holds it, for every EDGE tool. Nothing else in EDGEfx needs a key or costs money.

{% include shot.html src="/assets/shots/edgefx/create-add-key.webp" caption="Create before a key is set" alt="EDGEfx's Create view with no OpenAI key set: Describe it, Start from One burst, Colour As it is, Metres across 1.5, Seconds 2, Name picked for you, the notice that pictures from words are drawn by OpenAI, a paid service, with its Add Key... button, and Create below it." shows="EDGEfx's Create view with the notice it shows in place of Generate until an OpenAI key can be used: Pictures from words are drawn by OpenAI, a paid service. You need a key of your own, from platform.openai.com. Below it the button Add Key..." %}

### The key, and REDcode

| You see | Do this |
|---|---|
| "Pictures from words are drawn by OpenAI, a paid service. You need a key of your own, from platform.openai.com." with **Add Key...** | Make a key on platform.openai.com, then press **Add Key...**. REDcode asks for it in a password box and keeps it. **Create** works without a key: only **Generate** needs one |
| "You told REDcode that EDGEfx may not use your OpenAI key. Its Keys view can change that." with **Show Keys** | You pressed **Don't Allow** when REDcode asked. Press **Show Keys**. In REDcode's Keys view, press the key's unlock button to forget the answers, and REDcode asks again. See [Keys](../redcode/troubleshooting.html#keys) in REDcode's troubleshooting |
| "Pictures from words need a newer REDcode." with **Show REDcode** | Your REDcode has no shared keys yet. Press **Show REDcode** and update it in the Extensions view |
| "There is no OpenAI key EDGEfx may use. See REDcode's Keys view." | The key was removed, or EDGEfx may not read it. Open REDcode's Keys view and set the key, or allow EDGEfx |
| The key's row in REDcode's Keys view says "can't be read here" | It was saved by another Windows user or on another PC. Set it again |
| The key's row says it comes "from" `OPENAI_API_KEY` | A variable on your PC holds the key, and wins over the one you set. Change or remove it where it is set |

### OpenAI refused

These messages come from OpenAI's answer. The part after the colon is OpenAI's own words, and often says more.

| You see | Do this |
|---|---|
| "OpenAI refused the key: ..." | OpenAI did not accept the key: it may be mistyped, or revoked. Make a new key on platform.openai.com and set it in REDcode's Keys view |
| "OpenAI says too many requests, or the credits ran out: ..." | Wait a minute and press again. If it stays, your OpenAI account may have no credits left: look at its billing page |
| "OpenAI refused the request: ..." | OpenAI's words after the colon say why. If it is about your description, try other words |
| "OpenAI had a problem on its side: ..." | Try again later |
| "Could not reach OpenAI: ... Check the internet connection." | Check the connection, and that nothing on your PC blocks `api.openai.com`. Then press again |
| "No answer from OpenAI in ... s. Try again, or a faster model." | EDGEfx waits up to 240 s for a picture. Press again. EDGEfx picks the model itself, so there is no other model to choose |
| "This OpenAI key may not draw pictures: it lists no image models." | OpenAI lets this key use no image model. Look at the key's project and its limits on platform.openai.com, or make a new key there (not tried) |

When OpenAI refuses, no picture comes back and nothing is kept. Your OpenAI account shows what you were charged.

### After a picture came back

| You see | Do this |
|---|---|
| "The picture that came back is empty. Try other words." | A picture was drawn, so it may have cost money, but it was almost all black. It is kept as it came, as `..._as_it_came.png` in `%LOCALAPPDATA%\EDGEfx\made`, and is not offered under **Made from your words**. Describe the thing more plainly and try again |
| A message ending "The picture is kept, at ..." | The picture was drawn and kept, but the effect could not be made. Fix what the message says, then use the picture again for free: in **Picture...**, under **Made from your words** |
| "A picture is being made already. Wait for it to come back." | One is being drawn. A second press draws nothing and costs nothing. A sheet takes about a minute, one picture about 10 seconds; a notification shows it |
| "Describe it first." | Type a description in the box, then press **Generate** |

Every picture drawn is kept in `%LOCALAPPDATA%\EDGEfx\made`, since you paid for it. **Picture...** offers every one that came back usable under **Made from your words**, for any effect, for free.

## Changing an effect and pictures

| You see | Do this |
|---|---|
| "This is the game's own effect. Clone it to the Desk, and change the copy." | The game's own effects are never changed. Press **Clone to the Desk** on the page, then change the copy |
| "EDGEfx does not change files in the game's folder. Clone the effect to the Desk, and change the copy." | The file you opened is inside the game's folder. Work on a copy on the Desk or in a project |
| "Nothing it has fits that change." | No emitter has what that change works on, such as a colour |
| "... was left as it is: its colour comes from heat, so it can be turned to another colour but not to white or grey." | Expected for fire, sparks and lightning. Pick a colour with more strength on the wheel |
| "... was left as it is: it is in a format EDGEfx cannot write exactly, or has a module it cannot pack yet." | EDGEfx changes only what it can write into both copies of the settings. The other emitters were changed. **Check the Packed Copy** says more about that emitter |
| "Pick some effects first: find them, or hold Ctrl and click several." | **Recolour as a Group...** needs effects. Find them with **Search...**, or select several rows with `Ctrl` |
| "Tick at least one effect." | Tick the effects to recolour on the group's page |
| "This emitter draws no picture." | Choose another emitter. Not every emitter draws from a picture sheet |
| "This emitter plays no pictures one after another, and EDGEfx cannot add that yet. It shows the first one." | Expected. A new sheet on this emitter shows only its first picture |
| "No other sheet of the game is read the way this material reads its own." | The gallery has nothing that fits this emitter. Use an image of your own, or **From Words...** |
| Your image's colours are gone in the preview | Fire and other heat materials read a sheet's brightness and shape, not its colours. Change the colour with **Colour...** on the effect's page |
| "This REDcode cannot read that picture. Save it as a PNG." | Save the image as a PNG and pick it again, or update REDcode |
| "EDGEfx cannot read this kind of PNG. Save it as a plain PNG, 8 bits a channel." | Save it again as a plain PNG, not interlaced |
| "This picture is larger than 8192 by 8192." | Make it smaller |
| "An image of your own needs a newer REDcode. Update it in the Extensions view." | Update REDcode |
| "Pick the image again." | Press **Use an Image of Your Own...** and pick it again |
| "This game's files are not as EDGEfx expects (...), so it cannot make a new effect. Clone one of the game's instead." | A plain start in **Create** is built from one small effect of the game's, and that one was not found as expected. Start from one of the game's ten in **Create**, or clone an effect |

## Parts and Shatter

Both are new in 0.1.1. [Parts](parts.html) and [Shatter](shatter.html) list every message in full.

| You see | What it means, and what to do |
|---|---|
| No **Add Part...**, **Add Light...**, **Starts at** or **Remove** on a page | The page is one of the game's own effects. **Clone to the Desk** first, and open the copy |
| "It can start from ... to ... s in, so that it ends by the time this effect starts over ..." | The effect loops, and the part would run past the loop's end. Pick a start in that range. Nothing was moved |
| "It is the only part of this effect. Remove the effect from the Desk instead." | The last part cannot be removed |
| "... carries no particles of its own." | **From One of the Game's Effects...** can take parts only from an effect that keeps its particles inside its own file. Pick another effect |
| A part from the game's effects seems not to play | It comes as the game has it, and some are tiny or short: a small hit's sparks are a few millimetres across and live under 0.2 s. Try **Play This** on it, up close, or pick a bigger part |
| "The shape has ... triangles, and Shatter breaks up to 90. ..." | Make the GLB simpler (in Blender: **Decimate**), or use a sphere, cube or plane |
| "It is not a GLB file. Save the model as binary glTF (.glb)." | Export the model again as one `.glb` file |
| "Shatter needs a newer REDcode, which makes meshes. Update it in the Extensions view." | Update REDcode |
| A shattered plane is only a thin line | A played effect keeps its direction in the world: the plane faces north and south. Turn V to face north or south and play it again |

## Check and Fix

**Check the Packed Copy** says whether the game plays what an editor shows. **Fix**, on its report, makes the game play what the editor shows. [Check and Fix](check.html) explains the report part by part.

{% include shot.html src="/assets/shots/edgefx/check-differs.webp" caption="A report with something to fix" alt="EDGEfx's report for a copy of q113_fake_shoots: The game does not play what the editor shows, for 1 of 2 emitters. Under trails_fake, Life time is 0.4 to 0.7 s in the editor and 0.5 to 1 s in the game. Then Why, What to do, and the Fix button." shows="The report for a copy of q113_fake_shoots: one emitter differs, with both values, Why, What to do, and Fix." %}

| You see | Do this |
|---|---|
| "**Fix cannot do** ... **yet:** a whole module is on in one and off in the other, and EDGEfx cannot add or take away a module." | The one kind of difference Fix cannot write. In your editor, set that module as the game has it, or start again from a fresh clone. Tried by script on the 372 emitters in the game's own files that differ, Fix mended 283 and left 89 as they were, each with its reason |
| No **Fix** button, and "Nothing is broken" | It is one of the game's own files, shipped like this. The game plays the values under **In the game**. To change them, clone it to the Desk, check the copy, and press **Fix** there |
| No **Fix** button on a file of your own | Either nothing differs, or every difference is the kind Fix cannot do yet (above) |
| "This is the game's own effect. Clone it to the Desk, and fix the copy." | The same: Fix works on your own copies only |
| An emitter "may play what the editor shows: an older format EDGEfx cannot read exactly" | Formats 1, 2, 3 and 5 can't be told for sure. Nothing to do: the first line says how many could not be told |
| An emitter is "not checked" | It has a module or a value EDGEfx cannot pack yet (such as DepthCollision or VectorFieldAttractor), or its packed copy is missing. EDGEfx can't say what the game plays for it |
| A list under **Not checked** | The effect plays particle systems from `.particle` files of their own. Check those too, with **Check an Effect File...** in the Effects view's **`...`** menu |
| "... is not an effect or a particle system." | **Check an Effect File...** takes `.effect` and `.particle` files only |
| After **Fix**, the game still plays the old values | **Fix** saves the file; it doesn't send it to the game. Press **Play Live** on a Desk copy, or pack and install your project again. That a fixed file then shows its change in the game is unverified: nobody has played one to see |

Fix saves the file in place. Keep a copy first if you want the old one. To ask for help with a report, press **Copy the Report** and paste it in your message.

## Desk, Project and Library

| You see | Do this |
|---|---|
| "No REDcode project is open. Open one, then press Add to Project again." | Press **Open REDcode's Side Bar** and open or make a project there. See [Projects](../redcode/projects.html) |
| The **Project** view says "No REDcode project is open" | The same: the view shows the project open in REDcode |
| The Project view says "This project has no effects yet" | EDGEfx looks for `.effect` and `.particle` files in the project's `source/archive`. **Add to Project**, on an effect on the Desk, puts one there |
| "No REDcode project is open. Open one to put effects in place of the game's own." | **Recolour as a Group...** into the project needs an open project. Open one, or pick **On the Desk, in a folder** |
| "EDGEfx does not know which of the game's effects ... was copied from." | **Replace the Game's Own** needs to know which effect of the game a copy came from. A copy made with **Clone to the Desk**, or in **Create** from one of the game's ten, knows. An effect made from a plain start or from words came from none. Use it on a copy that knows |
| "More than one of these was copied from .... Pick the one to put in its place." | Two of your copies came from the same effect of the game, and only one can take its place. Select only the one you want |
| "The EDGE Library cannot be inside the game's folder: deploys must never touch it." | Pick a folder outside the game's folder. See [the EDGE Library](../library.html) |
| "The project's source/library.json cannot be read..." | That file notes what came from the Library. Repair it, or move it away, then try again |
| You removed an effect by mistake | Removed effects go to the Windows Recycle Bin. Put it back from there |
| A project's effect says "newer in the Library" | The Library has a newer version. Press **Refresh from Library** on its row to take it |

## Assistants

EDGEfx's MCP server gives an assistant such as Claude Code 14 tools for effects. [Assistants](assistants.html) connects it.

| You see | Do this |
|---|---|
| Claude Code's `/mcp` doesn't list `edgefx` | In EDGEfx's side bar, open the **`...`** menu of the Effects or Desk view, choose **Connect an Assistant (MCP)...**, then **Connect Claude Code**. Then start a **new** Claude Code session: one that was already running doesn't see it |
| "EDGEfx: Claude Code's claude command isn't on the PATH..." | Press **Copy the Command**, and run it in a terminal where Claude Code works. Then start a new session |
| "EDGEfx: Claude Code didn't take the server: ..." | Press **Show Log**: EDGEfx's output has Claude Code's whole answer. Or choose **Copy the Claude Code command** in **Connect an Assistant (MCP)...**, and run it yourself in a terminal |
| "EDGEfx: the MCP server file is missing. Reinstall EDGEfx, then try again." | Uninstall EDGEfx, install it again, then connect again |
| Another assistant (Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf, OpenCode) has no EDGEfx tools | Use its **Connect ...** row in **Connect an Assistant (MCP)...**, then start a new session of it. Claude Desktop: quit it from its icon by the clock before you connect, then start it again |
| EDGEfx says an app's settings file is not plain JSON | The file has comments or another shape EDGEfx does not write into, so it was left as it is. Use **Copy the Entry** and paste it into the file yourself |
| Every EDGEfx tool runs twice in Claude Code | EDGEfx is registered twice, by the EDGE plugin and by an entry of its own. Claude Code's row then says **connected twice**: pick it for **Copy the Remove Command** |
| A tool takes a few seconds longer than before | After 15 minutes without a call, the server ends its REDbridge to free about 1 GB of memory. The next call starts it again. Expected |
| A tool says "REDbridge.exe was not found..." | The server could not find REDbridge. Start REDcode in VS Code once, so it fetches REDbridge. Or give its place with `--bridge`: see [Assistants](assistants.html) |
| A tool says "The Cyberpunk 2077 folder was not found. Pass --game or set EDGEFX_GAME_PATH." | The server finds Steam's game, or the one REDcode or EDGEdeck is set to. For GOG or Epic, set REDcode's game folder, or give `--game` |
| "No WolvenKit project: name one (project), or start the server in one." | Start Claude Code in your project's folder (the one with the `.cpmodproj` file), or name the project in your request |
| A tool says there is no OpenAI key | Set one in REDcode's Keys view, as above. The server reads the same key. `OPENAI_API_KEY` in its environment, when set, wins over it |
| "The OpenAI key in REDcode's Keys was saved by another Windows user..." | Set it again in REDcode's Keys view |
| `fx_play` says the game is not running, or the app isn't | The same causes as for **Play Live**: see [Play Live](#play-live). **Install App** is in VS Code only |
| You asked for Recolour as a Group, Replace the Game's Own, renaming, moving or removing an effect, Refresh from Library, Install App or Game Tab | They have no tool yet. Use them in VS Code. An assistant can recolour one effect at a time, with `fx_change`. [Assistants](assistants.html) lists what it can't do yet |

## Anything else

**EDGEfx's log.** Open **View**, **Output**, then pick **EDGEfx** in the list. It notes which of your copies EDGEfx sent to the game, when it put its app in the game, and what it did to connect an assistant.

**REDcode's log.** Click REDcode's item in the status bar, or run **REDcode: Show REDbridge log**. It says which REDbridge started and where the game is. Most problems with reading the game's files show there.

**The game's side.** REDnode's logs are in the game folder, under `red4ext\logs`. See [The logs](../rednode/troubleshooting.html#the-logs) in REDnode's troubleshooting.

Still stuck? Ask on [Discord]({{ site.discord }}) or [open an issue](https://github.com/Edgemodders/EDGEfx/issues). Say which EDGEfx version you have, what you did and what you saw, and paste the last lines of EDGEfx's log. For a check, paste its report with **Copy the Report**.
