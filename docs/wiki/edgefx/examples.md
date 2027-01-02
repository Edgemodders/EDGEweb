---
title: Things to try with EDGEfx
nav_title: Things to try
section: EDGEfx
order: 3
description: "Twelve short recipes for EDGEfx 0.1.1: a blue fire, faster sparks, magic from your words, new effects for free, green muzzle flashes, the Blackwall in another colour, your own picture, Fix, Play This, Claude Code, a burst in layers and a sphere that shatters."
reviewed: 2027-01-02
---

# Things to <span class="y">try</span>

Twelve short recipes, each a few minutes long. Each one shows one thing EDGEfx 0.1.1 can do, with an effect of the game's that shows it well. The main steps of every recipe passed a hand test before the release that brought it, in the game where it says so. Where a part was not seen in the game, the recipe says so.

Do them in any order. If you have never used EDGEfx, do [Your first effect](first-effect.html) first: it shows the side bar, an effect's page and the Desk step by step.

| On this page | What you learn | Needs the game | Costs |
|---|---|---|---|
| [Before you start](#before-you-start) | What each recipe needs | | |
| [1. A blue fire](#1-a-blue-fire) | Clone, Colour, Play Live | Yes | Free |
| [2. Faster sparks](#2-faster-sparks) | Change: faster, bigger, more, longer | Yes | Free |
| [3. Magic from your words](#3-magic-from-your-words) | Create with Generate, and From Words | Yes | About $0.11 each press of Generate |
| [4. New effects without words](#4-new-effects-without-words) | Create's plain starts | Yes | Free |
| [5. Green muzzle flashes](#5-green-muzzle-flashes) | A group, in place of the game's own | Yes, through a mod | Free |
| [6. The Blackwall in another colour](#6-the-blackwall-in-another-colour) | One effect, then a group into a Desk folder | Yes | Free |
| [7. Your own picture in a fire](#7-your-own-picture-in-a-fire) | Picture: the game's sheets and your own image | Yes | Free |
| [8. Fix an effect the game plays wrong](#8-fix-an-effect-the-game-plays-wrong) | Check the Packed Copy and Fix | No | Free |
| [9. One part alone, with Play This](#9-one-part-alone-with-play-this) | Play This, Where V looks, Stop | Yes | Free |
| [10. Let Claude Code do it](#10-let-claude-code-do-it) | The MCP server's tools | For playing | Free, but for pictures from words |
| [11. A burst in layers](#11-a-burst-in-layers) | Parts: Add Part..., Add Light..., Starts at, Remove | Yes | Free |
| [12. A sphere that shatters](#12-a-sphere-that-shatters) | Shatter, in Create | Yes | Free |
| [Where next](#where-next) | | | |

---

## Before you start

| For | You need |
|---|---|
| Every recipe | EDGEfx [installed](install.html), with REDcode. EDGEfx's side bar has read the game's effects once (about 20 seconds, the first time) |
| Playing in the game | Cyberpunk 2077 running with a save loaded, V somewhere open. [REDnode](../rednode/) 0.78.1 or later, and Codeware 1.14 or later |
| Playing copies of your own, and **Play This** | The same, and EDGEfx allowed to swap archives in REDnode's Mod Manager (**F10**, the **REDNODE** tab, then **Mod Manager**) |
| Recipe 3, and From Words | A key of your own from OpenAI, kept in [REDcode's Keys view](../redcode/settings.html#the-keys-view). Each picture costs money on that key |
| Recipe 5, and keeping your work | A REDcode [project](../redcode/projects.html) for a test mod |
| Recipe 10 | Claude Code |

**The first time you press Play Live**, EDGEfx's small app for REDnode is not in the game yet. EDGEfx says so:

{% include shot.html src="/assets/shots/edgefx/install-app.webp" caption="The first Play Live: Install App" alt="A VS Code notification: EDGEfx's small app for REDnode is not running in the game, with the buttons Install App and How to Play Live" shows="The notification \"EDGEfx's small app for REDnode is not running in the game\", with the buttons Install App and How to Play Live." %}

1. Press **Install App**, then **Install App** again in the question. The game can stay open.
2. Press **Play Live** again. The first time after each start of the game, REDnode's **Editor request** window asks in the game: press **Allow**.

**You should see** the effect in front of V. The full story is in [Play in the game](play.html).

The screenshots on this page were taken in a clean VS Code. The game's own pictures are left out of them on purpose, so a picture area or a gallery card may look empty. In your VS Code they show.

---

## 1. A blue fire

The game's medium fire, in blue, with its light blue too.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Clone to the Desk, Colour..., Save and Play |
| **Needs** | The game running, for the last steps |

**Find it and clone it**

1. In EDGEfx's side bar, open **Effects**. Press the magnifying glass (**Search...**), type `lib fire medium` and press Enter.
2. Click `lib_fire_medium`. Its page opens: a light and particles on the timeline, and 7 emitters.
3. Press **Clone to the Desk**. Type `My Blue Fire` and press Enter.

{% include shot.html src="/assets/shots/edgefx/clone-name.webp" caption="Clone to the Desk asks for a name" alt="The box asking for the copy's name, with My Blue Fire typed" shows="The box that asks for the copy's name, with \"My Blue Fire\" typed." %}

**You should see** **My Blue Fire** on the Desk, and its page open. A copy's page has **Change...** and **Colour...** where the game's page had **Clone to the Desk**. The game's own fire is not touched.

**Colour it**

4. Press **Colour...** on the page. A colour wheel opens, with the colour it has now beside the new one.
5. Drag on the wheel to a blue, or press the blue square beside it.
6. Press **Save and Play**.

{% include shot.html src="/assets/shots/edgefx/colour-wheel.webp" caption="The colour wheel on My Blue Fire's page" alt="The colour wheel with Brightness, the colour as a number, nine swatches, which parts it is for, and Save and Play, Save and Cancel" shows="The colour wheel on My Blue Fire's page: the wheel, Brightness, the colour as a number, nine swatches, which parts it is for, and the buttons Save and Play, Save and Cancel." %}

**You should see** the fire burn blue in front of V, and the light it throws on the ground blue too.

{% include shot.html src="/assets/shots/edgefx/examples-my-blue-fire-in-the-game.webp" caption="My Blue Fire in the game" alt="A blue fire burning in front of V between two crates, the light on the ground and the crates blue as well." shows="In the game: V in front of a blue fire, the light on the ground blue as well." %}

**Why the fire stays a fire.** Fire, smoke, sparks and lightning take their colour from heat. EDGEfx turns their hue as near to the one you pick as it goes. So a fire can be blue, green or red, but not white or grey. Other effects take the colour as it is. More in [Changing an effect](changing.html).

**Try next:** **Colour...** again, a red, **Save and Play**. Then a green.

**Keep it (optional)**

7. Open a project in REDcode. On the Desk, point at **My Blue Fire** and press **Add to Project**.

**You should see** `my_blue_fire` in the **Project** view. Pack the project to have it in a mod. **Add to Library** keeps it for every project: [Desk, Project and Library](desk-project-library.html).

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="The Desk, the Project view and the Library view" alt="EDGEfx's Desk, a project's effects in the Project view, and My Blue Fire v2 in the Library view" shows="The Desk; the Project view of a project, with effects \"in place of the game's own\" and my_blue_fire \"newer in the Library (v2)\"; the Library view with My Blue Fire v2." %}

---

## 2. Faster sparks

The sparks of a small hit, flying out three times as fast. Then bigger, more of them, and living longer.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Change... and its four plain changes |
| **Needs** | The game running |

1. In **Effects**, find `lib sparks impact small`. Clone `lib_sparks_impact_small_02` to the Desk as `Fast Sparks`.
2. Press **Play Live** on its page. The sparks play as the game's own do, again and again.
3. Press **Change...**, pick **Faster or slower**, type `3` and press Enter. Pick **Every emitter**.
4. Press **Play Live**.

{% include shot.html src="/assets/shots/edgefx/change-menu.webp" caption="What Change... offers" alt="The Change list: Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower, Colour on a wheel" shows="The Change... list: Bigger or smaller, More or fewer, Live longer or shorter, Faster or slower, Colour, on a wheel." %}

**You should see** the sparks fly out faster and further.

Each change asks how many times, such as "How many times as big?": 2 is twice, 0.5 half. Then **Which emitters?**: **Every emitter**, or one of them. It saves the file and opens the page again.

**Try the other three**, each with **Play Live** after it:

| Change | Type | You should see |
|---|---|---|
| **Bigger or smaller** | `3` | Sparks about three times as big |
| **More or fewer** | `4` | About four times as many |
| **Live longer or shorter** | `3` | They stay longer before they go |

While it plays, **Stop Fast Sparks** is in the status bar at the bottom of VS Code.

{% include shot.html src="/assets/shots/edgefx/play-controls.webp" caption="A copy playing in the game" alt="My Blue Fire playing: Stop My Blue Fire in the status bar" shows="A copy, My Blue Fire, playing: \"Stop My Blue Fire\" in the status bar, and a Stop square beside an effect in the Effects view's list." %}

Each change goes into both copies of each setting the file keeps, so the game shows it. Why that matters: [Check and Fix](check.html).

---

## 3. Magic from your words

A burst of purple magic, its picture drawn from your description. Then new flames drawn for a fire.

| | |
|---|---|
| **Time** | Ten minutes, two of them waiting for pictures |
| **You learn** | Create with Generate, and From Words... on Picture... |
| **Needs** | An OpenAI key of your own, and the game running |
| **Costs** | **About $0.11 each time you press Generate.** Two presses in this recipe |

OpenAI draws the picture, a paid service, on your own key. EDGEfx keeps no key: REDcode's Keys view holds it for every EDGE tool. Point at **Generate** to see the price before you press it. Only your words are sent to OpenAI.

**A new effect from words**

1. Open EDGEfx's side bar. **Create** is on top. If it is short, drag its lower edge down.

{% include shot.html src="/assets/shots/edgefx/create-add-key.webp" caption="Create before an OpenAI key is set" alt="The Create view before an OpenAI key is set: Describe it, Start from, Colour, Metres across, Seconds, Name, the notice with Add Key..., and Create" shows="The Create view before an OpenAI key is set: Describe it, Start from, Colour, Metres across, Seconds, Name, the notice with Add Key..., and Create" %}

2. Type `a burst of purple magic with curling sparks` in **Describe it**. As you type, **Start from** turns to **One burst** and **Colour** to **Purple**. Your words set them only until you pick one yourself: if you picked them by hand before, as in recipe 4, pick **One burst** and **Purple** by hand now.

{% include shot.html src="/assets/shots/edgefx/create-filled.webp" caption="Create, filled in from a description" alt="The Create view with &quot;green smoke rising from a vent&quot; described: Start from has turned to Rising, again and again, and Colour to Green, by themselves. Below them the Generate and Create buttons" shows="The Create view with &quot;green smoke rising from a vent&quot; described: Start from has turned to Rising, again and again, and Colour to Green, by themselves. Below them the Generate and Create buttons" %}

The picture above shows another description, `green smoke rising from a vent`, which turns **Start from** to **Rising, again and again** and **Colour** to **Green**. You can always pick them yourself. **Generate** and **Create** are at the bottom of the view.

3. Press **Generate**. The first time, REDcode asks whether EDGEfx may use your key: press **Allow**.
4. Wait about a minute. The effect's page opens, with its own picture on its emitter.
5. Press **Play Live**.

**You should see** something like what you described, in purple, in front of V.

{% include shot.html src="/assets/shots/edgefx/created-effect.webp" caption="An effect made from words" alt="The page of Green Smoke Rising Vent, with its own picture on its emitter" shows="The page of Green Smoke Rising Vent, made from those words, with its own 8 by 8 picture on its emitter. The white dots are a stand-in picture from EDGEfx's own test, not one drawn by OpenAI." %}

{% include shot.html src="/assets/shots/edgefx/examples-the-purple-burst-in-the-game.webp" caption="The purple burst in the game" alt="The purple burst in front of V: a glowing purple cloud with curling sparks." shows="In the game: a burst of purple magic with curling sparks in front of V." %}

**No key yet?** Create says so in place of **Generate**, with **Add Key...**. REDcode then asks you for the key and keeps it in its Keys view.

**New flames for a fire**

6. In Create, empty **Describe it**. Set **Start from** to **Fire, small** (under **A copy of the game's**) and press **Create**. That one is free: it keeps the game's pictures.
7. On the new fire's page, press **Picture...** on its first emitter.
8. Press **From Words...**. Describe a flame, such as `a licking flame`. Leave **Make** at **a sheet of 64 pictures, one motion**, and press **Generate**.

{% include shot.html src="/assets/shots/edgefx/from-words.webp" caption="From Words... on the Picture page" alt="The Picture page with From Words open: a licking flame described, Make a sheet of 64 pictures, the Generate button, and Made from your words below" shows="The Picture page with From Words... open: \"a licking flame\" described, Make set to a sheet of 64 pictures, the Generate button, and \"Made from your words\" below. The white dots there are stand-in pictures from EDGEfx's own test, not ones drawn by OpenAI." %}

**You should see**, after about a minute, your picture playing in the box on top, and under **Made from your words**. Your effect has not changed yet.

9. Press **Save and Play**.

**You should see** the fire still look like a fire, with your flames in it.

**Good to know**

- The picture is drawn in white and grey. The colour is the effect's, so **Colour...** changes it with no new picture.
- **Every picture is kept**, in `%LOCALAPPDATA%\EDGEfx\made`. **Made from your words**, on any emitter's **Picture...**, offers them all again for free.
- **one picture**, in **Make**, costs about $0.05.
- A second press while a picture is being drawn does nothing.

More in [Create](create.html) and [Pictures](pictures.html).

---

## 4. New effects without words

Plain effects for free: green smoke that keeps rising, and many small puffs at once.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Create's plain starts |
| **Needs** | The game running |

1. In **Create**, leave **Describe it** empty.
2. Set **Start from** to **Rising, again and again**, and **Colour** to **Green**.
3. Press **Create**. Its page opens.
4. Press **Play Live**.

**You should see** green smoke keep rising, one puff after another, with no gaps, until you press **Stop**.

5. Do the same with **Many at once, scattered**.

**You should see** many small puffs around one spot.

The four plain starts, each with one picture (a puff of the game's smoke when you press **Create**):

| Start from | What it plays |
|---|---|
| **One burst** | One picture, as wide as **Metres across**, that plays once |
| **One spot, again and again** | The same, one after another, until it is stopped |
| **Many at once, scattered** | Fourteen small ones around a spot, once |
| **Rising, again and again** | They climb as they play, like smoke from a vent, until it is stopped |

**Metres across** and **Seconds** set how large it is and how long each picture plays. **Name** is picked for you when you leave it empty.

**A copy of the game's**, in the same list, starts from one of ten effects as the game has them: three fires, smoke, steam, dust, two kinds of sparks, electricity and a small explosion. Then give any part a new picture with **Picture...** ([recipe 7](#7-your-own-picture-in-a-fire)).

---

## 5. Green muzzle flashes

Every pistol's muzzle flash in green, in the game itself. Not copies: the game's own effects, replaced by a mod.

| | |
|---|---|
| **Time** | Fifteen minutes, with packing and loading |
| **You learn** | Recolour All Found as a Group..., in place of the game's own |
| **Needs** | A REDcode project for a test mod. V with any pistol |

1. Open your test project in REDcode.
2. In **Effects**, find `w pistol muzzle`. Press the palette icon on top of the view, **Recolour All Found as a Group...**.

**You should see** the **Recolour a group** page with 52 effects in game 2.51, all ticked.

{% include shot.html src="/assets/shots/edgefx/recolour-group.webp" caption="The Recolour a group page" alt="The Recolour a group page: a colour wheel, and four of the game's fires ticked, each saying how many of its emitters and its light were recoloured" shows="The Recolour a group page: the colour wheel, and four effects ticked (here, four fires), each row saying what was recoloured, such as \"6 of 7 emitters and its light\", after Recolour." %}

3. Pick green and press **Recolour**.
4. It asks where the new ones go. Pick the second choice. It reads **In My Mod, in place of the game's own**, with your project's name where this says My Mod.

**You should see** each row say what was changed. 8 of the 52 have no colour to change, and their rows say so. The **Project** view has 44, marked "in place of the game's own".

5. Pack and install the project, as in [Pack, install and run](../redcode/pack-install.html). Load a save.
6. Draw a pistol and fire it, somewhere dark if you can.

**You should see** a green flash at the muzzle.

{% include shot.html src="/assets/shots/edgefx/examples-a-green-muzzle-flash.png" caption="A green muzzle flash" alt="Night: V fires a pistol among containers, with a green flash at the muzzle." shows="In the game: V firing a pistol, the muzzle flash green." %}

7. Take the mod out again when you are done, with [EDGEdeck](../edgedeck/) or as you installed it.

**Why it works.** A mod's file at one of the game's own paths is played in place of the game's, everywhere the game used it. **Replace the Game's Own in the Project...** does the same for one effect of yours: right-click it on the Desk. Each one in a group is made from the game's own file, so another colour later starts clean.

---

## 6. The Blackwall in another colour

The Blackwall's red, turned blue. First one effect, then a whole group into a folder on your Desk.

| | |
|---|---|
| **Time** | Ten minutes |
| **You learn** | Colour on an effect with colours of its own; groups into Desk folders |
| **Needs** | The game running. For the last step, a REDcode project open |

**One effect**

1. In **Effects**, find `blackwall dynamic example ground`. Press **Play Live**.

**You should see** the Blackwall in front of V, in red.

2. Clone it to the Desk. Press **Colour...**, pick a blue, **Save and Play**.

**You should see** it blue where it was red.

{% include shot.html src="/assets/shots/edgefx/examples-the-blackwall-in-blue.webp" caption="The Blackwall in blue" alt="The Blackwall effect in front of V at night: blue columns and streaks of light between two crates, where the game's own is red." shows="In the game: the Blackwall effect on the ground in front of V, blue where the game's is red." %}

3. Try the same with `blackwall_force_screen`. It covers the whole screen, so use **Stop** in VS Code's status bar.

**A whole group, into a folder**

4. In **Effects**, find `q306 black wall`. Press the palette icon on top, **Recolour All Found as a Group...**. A page with 17 effects opens.
5. Find `blackwall force` and press the icon again. Then `borg4`. Each search adds to the page that is open: 25 in all.
6. Pick a blue, press **Recolour**, and pick **On the Desk, in a folder**. Give the folder a name, or keep the one it offers.

**You should see** the folder open on the Desk, with the recoloured effects in it, and a message saying the same. Those with no colour to change say so on the page.

{% include shot.html src="/assets/shots/edgefx/desk-folder.webp" caption="A recoloured group in a folder on the Desk" alt="The Desk with a folder named Recoloured green, holding 4 effects" shows="The Desk with the folder \"Recoloured green\" a group went into, holding its 4 effects." %}

7. Open any one from the folder. It is an effect like any other on the Desk: change it, play it.
8. When you are happy, right-click the folder, **Replace the Game's Own in the Project...**. One question for all of them, then they are in the project.

**Not seen in the game yet:** the game playing the replaced Blackwall effects in Songbird's attack or on the Blackwall submachine gun. The same way of replacing passed with the muzzle flashes ([recipe 5](#5-green-muzzle-flashes)).

**What it cannot change.** Blackwall on a character's own skin, clothes or eyes is a material on the model, not an effect. Panels and icons are not effects either.

---

## 7. Your own picture in a fire

Puffs among the game's flames, from a sheet of the game's. Then a picture of your own, burning.

| | |
|---|---|
| **Time** | Ten minutes |
| **You learn** | Picture..., the game's sheets, Use an Image of Your Own..., Plays |
| **Needs** | The game running. A picture with a bold, filled shape on black or on nothing, such as a heart (a PNG with a clear background is ideal). Thin lines get lost |

**A sheet of the game's**

1. Clone `lib_fire_medium` to the Desk as `Picture Fire`.
2. On the fourth emitter, **fire_main**, press **Picture...**.

**You should see** a page beside the effect's: the sheet it has now playing on top, and below it a gallery of the game's sheets this emitter's material can read, filling in.

{% include shot.html src="/assets/shots/edgefx/picture-page.webp" caption="Picture... for one emitter" alt="The Picture page for fire_3 of My Blue Fire: the preview, Columns, Rows, Plays, Save and Play, Save, Use an Image of Your Own..., From Words..., and the gallery of the game's sheets" shows="Picture... for one emitter of My Blue Fire: the preview, Columns, Rows, Plays, the buttons Save and Play, Save, Use an Image of Your Own... and From Words..., and the gallery of the game's sheets that fit (their pictures blanked here)." %}

3. Click `fx_smoke_puff_8x8` in the gallery. Type `smoke` in **Find** to find it sooner. Then press **Save and Play**.

**You should see** puffs among the flames that were not there before, in the fire's amber (a fire colours whatever it draws by its heat).

4. Press **Play This** on that emitter.

**You should see** the puffs alone.

**An image of your own**

5. On the sixth emitter, **fire_lick**, press **Picture...**, then **Use an Image of Your Own...**, and pick your picture.
6. Set **Plays** to **one picture, at random**. Press **Save**.
7. Press **Play This** on **fire_lick**, stand about 2 m away, and wait a few seconds: a lick starts 2 to 5 s in.

**You should see** your picture's shape, in the fire's colours.

{% include shot.html src="/assets/shots/edgefx/pictures-your-own-picture-drawn-by-the-fire-s-lick-emitte.webp" caption="Your own picture in the fire" alt="At night, a large glowing heart hangs in the air in front of V, white at its middle and amber at its edge, with its light on the wet paving and on the crates beside it. The heart is the picture given to the emitter." shows="In the game: the fire_lick part of the fire alone, drawn with a picture of the modder's own, its shape readable in the fire's colours." %}

Use **fire_lick** for this, not **fire_area_sucked**: that one draws its picture as faint streaks.

8. **Add to Project**, then open the mod's `fx` folder.

**You should see** `picture_fire.effect` and `picture_fire_picture.xbm`. Your image became a texture beside the effect, named after it, and it goes along when the effect is renamed, added to the Library or played.

**Good to know**

- **Fire, smoke and sparks take their colour from heat.** A sheet gives them brightness and shape. Your image's bright parts burn and its clear parts are clear. If nothing in it is clear, its dark parts are.
- **A sheet of many pictures** works too: set **Columns** and **Rows**, or put the grid in its name, such as `smoke_4x4.png`.
- **Plays:** **over its life** (so many pictures, however long the particle lives), **so many a second**, or **one picture, at random**.

More in [Pictures](pictures.html).

---

## 8. Fix an effect the game plays wrong

An effect file keeps each setting twice: once for editors, once packed for the game. When they differ, the game plays something other than what your editor shows. Here is one of the game's own that differs, a copy of it, and **Fix**.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Check the Packed Copy, the report, Fix |
| **Needs** | Nothing but VS Code. The game is not needed |

**One that agrees, to compare**

1. Open `lib_fire_medium`'s page and press **Check the Packed Copy**.

**You should see** a report beside the page: "The game plays what the editor shows, for all 7 emitters", and a table of the seven.

{% include shot.html src="/assets/shots/edgefx/check-agrees.webp" caption="A report that agrees" alt="The Check the Packed Copy report beside lib_fire_medium's page: The game plays what the editor shows, for all 7 emitters, and the table of emitters" shows="Check the Packed Copy's report beside lib_fire_medium's page: \"The game plays what the editor shows, for all 7 emitters\", and the table of emitters." %}

**One that does not**

2. In **Effects**, find `q113 fake shoots`. Right-click `q113_fake_shoots`, **Check the Packed Copy**.

**You should see** "The game does not play what the editor shows, for 1 of 2 emitters". Under **trails_fake**: Life time, 0.4 to 0.7 s in the editor, 0.5 to 1 s in the game. Then **Why** and **What to do**.

3. Clone it to the Desk as `Shoots`, and check the copy the same way.

**You should see** the same report, now with a **Fix** button, since the copy is yours.

{% include shot.html src="/assets/shots/edgefx/check-differs.webp" caption="A report that differs, with Fix" alt="The report for a copy of q113_fake_shoots: the game does not play what the editor shows for 1 of 2 emitters, Life time 0.4 to 0.7 s in the editor and 0.5 to 1 s in the game, Why, What to do, and the Fix button" shows="The report for a copy of q113_fake_shoots: \"The game does not play what the editor shows, for 1 of 2 emitters\", Life time 0.4 to 0.7 s in the editor and 0.5 to 1 s in the game, Why, What to do, and the Fix button." %}

4. Press **Fix**.

**You should see** "The game plays what the editor shows, for all 2 emitters".

{% include shot.html src="/assets/shots/edgefx/check-fixed.webp" caption="The same report after Fix" alt="The report after Fix: The game plays what the editor shows, for all 2 emitters" shows="The same report after Fix: \"The game plays what the editor shows, for all 2 emitters\"." %}

**Check your own files.** In the **Effects** view's `...` menu, **Check an Effect File...** checks any `.effect` or `.particle` file on disk, such as one you changed in WolvenKit. **Copy the Report** copies it as text, to pass on. What each verdict means, and the one kind Fix cannot do yet: [Check and Fix](check.html).

---

## 9. One part alone, with Play This

See what each part of an effect adds, and play it on a wall where V looks.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Play This, Where, Metres ahead of V, Stop |
| **Needs** | The game running, V near a wall |

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="An effect's page" alt="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This. The game's own picture is left blank in this screenshot." shows="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This." %}

1. Open `lib_fire_medium`'s page and press **Play Live**.

**You should see** the fire about 4 m in front of V.

2. Set **Where** to **Where V looks**. Look up at a wall in the game, and press **Play Live** again.

**You should see** the fire burn on the wall. The page says how far away it met something, and how many degrees up V looks.

3. Set **Where** back to **In front of V**. Press **Play This** on the second emitter, **heat**.

**You should see** the flames gone, with only shimmering air or nothing, and the fire's light on the ground. The page says only heat plays.

4. Press **Play This** on the other emitters in turn, to see what each one adds.
5. Press **Stop** in the status bar.

**You should see** the fire gone.

**Good to know**

- **Play This changes nothing** in the effect or on your Desk. It plays a copy whose other emitters make no particles. Lights and sounds still play.
- **Metres ahead of V** sets how far in front it plays. **Where V looks** reaches up to 40 m. When the look meets nothing, the effect plays in the air 40 m away.
- An effect that loops plays until **Stop**. One that ends starts again about a second after its end, up to 40 times, until **Stop**.
- Copies of yours, and **Play This**, go into the game through EDGEfx's own archive, `edgefx_try.archive`, in the game's `archive\pc\mod`. It holds only the effect tried last. Delete it when you like.
- Some effects need a character, a car, a weapon or a wall to show. At a bare spot they show little or nothing.

**Without leaving VS Code.** With REDcode 0.10.20 or later, **Game Tab** shows beside **Play Live**. It shows only when your REDcode has **Run Game in Tab**. It runs the game in a tab next to the effect's page, so you see each change without alt+tab. With an older REDcode, set the game's **Video** settings to **Windowed** and put its window beside VS Code.

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="Game Tab, beside Play Live" alt="An effect's page with the Game Tab button beside Play Live and Stop" shows="An effect's page with the Game Tab button beside Play Live and Stop." %}

More in [Play in the game](play.html).

---

## 10. Let Claude Code do it

EDGEfx has an MCP server with fourteen tools, so Claude Code can find, read, make, change and play effects with you.

| | |
|---|---|
| **Time** | Ten minutes |
| **You learn** | Connecting Claude Code, and what to ask |
| **Needs** | Claude Code. The game running, to play. A key, only for pictures from words |
| **Costs** | Nothing, but a picture drawn from words: about $0.11, and Claude Code asks you first |

**Connect it**

1. In EDGEfx's **Effects** view, open the `...` menu, pick **Connect an Assistant (MCP)...**, then **Connect Claude Code**. (The list has a row for each assistant EDGEfx finds on your PC, such as Codex or Claude Desktop: [Assistants](assistants.html#connect-an-assistant).)
2. Start a new Claude Code session, in your project's folder (the one with the `.cpmodproj` file), and type `/mcp`.

**You should see** `edgefx` with fourteen tools. More on Claude Code: [Connect Claude Code](../connect-claude-code.html).

**Things to ask**, one at a time:

| Ask | You should see |
|---|---|
| "Find a looping steam effect with sound and describe it" | An effect of the game's and what it plays, without asking you first |
| "Clone it to my Desk as Test Steam" | It asks you first. Then **Test Steam** on EDGEfx's Desk in VS Code |
| "Play it", then "Stop it" (with the game running) | It asks you first to play. It plays in front of V, and stops |
| "Create a new effect for my Cyberpunk mod: a burst of orange magic with curling sparks, 2 metres wide. Draw its picture." | It names the price and asks you first. After about a minute the effect is on your Desk |
| "Give Fast Sparks' first emitter the flame picture I made before, and play it." | It finds the picture you made in [recipe 3](#3-magic-from-your-words), asks you first, and draws no new one. The sparks change |

Claude Code asks you first before it clones, adds, changes, creates, shatters, adds or removes a part, gives a picture or plays anything. Finding, describing, checking, listing, packing into EDGEfx's own folder and stopping need no yes. That it asks in every permission mode is from the code only, not tried by hand: unverified. The full list: [Assistants](assistants.html).

---

## 11. A burst in layers

A plain burst, with sparks flying out of it, smoke that rises a second later, and a purple light. New in 0.1.1.

| | |
|---|---|
| **Time** | Ten minutes |
| **You learn** | Add Part..., Add Light..., Starts at, Remove |
| **Needs** | The game running, with EDGEfx's app allowed to swap archives |

1. In **Create**, pick **One burst** and **Purple**, and press **Create**. Its page opens.
2. Under **Parts**, press **Add Part...**, **From One of the Game's Effects...**, pick `lib_sparks_welding_big_01`, then its **sparks_long_lifetime**, and start at `0`. Press **Play Live**.

**You should see** bright orange sparks fly up and out of the burst each time it plays.

3. **Add Part...**, **Rising, again and again**, **White**, start at `1`. **Play Live**.
4. **Add Light...**, **Purple**, `0`. **Play Live**.

**You should see** smoke rise a second after the burst, and purple light on what is around it.

5. Type `2` in the smoke's **Starts at**, and **Play Live**. The smoke comes later.
6. Press **Remove** on the smoke, then **Remove** in the question. **Play Live**.

**You should see** the burst with its sparks and light, and no smoke.

**Good to know:** a part taken from the game's effects comes as the game has it. Some are tiny: the sparks of a small hit are a few millimetres across. [Parts](parts.html) has the rest, with what happens in an effect that loops. These steps follow EDGEfx's test "Parts, on the page", passed by EDGEweb's runs in the game.

---

## 12. A sphere that shatters

A ball of fire that bursts into burning pieces. New in 0.1.1.

| | |
|---|---|
| **Time** | Five minutes |
| **You learn** | Shatter, in Create |
| **Needs** | The game running, with EDGEfx's app allowed to swap archives. Somewhere open, with ground in front of V |

1. In **Create**, open **Start from** and pick **Sphere, 20 pieces**, in the **Shatter** group. Leave **Motion** on **Burst**, and press **Create**.

**You should see** a notification count the pieces, then "Sphere burst is on the Desk, in 20 pieces". Its page has 20 parts, `piece_01` to `piece_20`.

2. Press **Play Live**.

**You should see** a ball of fire about 1 m wide burst into burning pieces that turn, fly out and burn away in about 4 s.

3. Back in **Create**, pick **Cube, 12 pieces** and **Fall**, press **Create**, then **Play Live**.

**You should see** the burning pieces tumble down, land on the ground and burn out where they lie.

**Good to know:** a played effect keeps its direction in the world, so **Plane, 32 pieces** can look like a thin line from one side: turn V and play it again. A shape of your own is a GLB of up to 90 triangles. [Shatter](shatter.html) has every field. These steps follow EDGEfx's test "Shatter", passed by EDGEweb's runs in the game.

---

## Where next

| To | Read |
|---|---|
| Find effects by words, and read their pages | [Finding and reading effects](finding.html) |
| Every way to start a new effect | [Create](create.html) |
| A shape that breaks into pieces | [Shatter](shatter.html) |
| An effect in layers | [Parts](parts.html) |
| Every change, and colour for a group | [Changing an effect](changing.html) |
| Picture sheets in depth | [Pictures](pictures.html) |
| What the report says, and how far to trust it | [Check and Fix](check.html) |
| Setting up Play Live, and what it does | [Play in the game](play.html) |
| Folders, projects and the [EDGE Library](../library.html) | [Desk, Project and Library](desk-project-library.html) |
| Something did not work | [Troubleshooting](troubleshooting.html) |
