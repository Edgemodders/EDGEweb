---
title: Desk, Project and Library
nav_title: Desk, Project and Library
section: EDGEfx
order: 10
description: "EDGEfx's Desk, Project and Library views: copies you work on, the effects in your REDcode project, and the EDGE Library. Folders, Add to Project, Replace the Game's Own, the game path an effect gets in each place, Add to Library, Refresh from Library, removing, and Filter on every view."
reviewed: 2027-01-02
---

# Desk, Project and <span class="y">Library</span>

The game's own effects are never changed. Every effect you make or change in EDGEfx is a copy of your own, and it is kept in one of three places. Each place has a view in EDGEfx's side bar, above the game's **Effects**:

| View | What is in it | Who sees it |
|---|---|---|
| [**Desk**](#the-desk) | The effects you are working on: clones, new effects from **Create**, recoloured groups | EDGEfx alone |
| [**Project**](#the-project) | The effect files of the project open in [REDcode](../redcode/), which become your mod | Every tool that works on the project, each with its own kinds of file |
| [**Library**](#the-library) | Finished effects you keep for good, to take into any project later | Every EDGE tool: it is the [EDGE Library](../library.html) |

The usual path is **Desk → Project**: make or clone an effect, change it, then put it in your mod. The Library is for an effect you want again in other mods.

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="The Desk, the Project and the Library" alt="EDGEfx's side bar with the Desk (the folder Recoloured green, holding 4 effects, and My Blue Fire from lib_fire_medium), the Project view of Smoke Mod (four effects in place of the game's own, and my_blue_fire marked newer in the Library (v2)), and the Library view with My Blue Fire from lib_fire_medium, v2" shows="The three views, each with something in it." %}

| On this page | |
|---|---|
| [The Desk](#the-desk) | Clones, folders, rename, duplicate |
| [The Project](#the-project) | What it lists, and what you can do there |
| [Add to Project](#add-to-project) | Your copy as an effect of your mod's own |
| [Replace the Game's Own](#replace-the-games-own) | Your copy where the game's effect is |
| [Game paths](#game-paths) | Where an effect sits in the game's files, in each place |
| [The Library](#the-library) | Add to Library, its folders, and **Use the game path** |
| [Refresh from Library](#refresh-from-library) | Bring a project up to the Library's version |
| [Removing](#removing) | What goes, and what is kept |
| [Try it](#try-it) | Three walkthroughs that passed before the release |
| [Where the files are](#where-the-files-are) | On disk |
| [What was tried](#what-was-tried) | Before the release |

## What all three share

On any effect in the three views:

| Do | What happens |
|---|---|
| Click it | Its page opens, as for the game's own. The line above its name says where it is: "On the Desk", "In the project" or "In the EDGE Library" |
| **Play Live** (the play button on its row) | Plays it in the running game. See [Play in the game](play.html) |
| **Stop** | Shows on the row, at the top of the view and in the status bar while something plays |
| Right-click, **Change...** | [Changes it](changing.html): bigger or smaller, more or fewer, live longer or shorter, faster or slower, or its colour |
| Right-click, **Check the Packed Copy** | [Checks it](check.html), and offers **Fix** when the game would play something other than what the editor shows |

Its page has **Change...**, **Colour...** (when it has a colour to change), **Check the Packed Copy**, **Copy the Path** and **Open in REDcode**, a **Picture...** button on each emitter that draws a picture sheet (see [Pictures](pictures.html)), and, under **Parts**, **Add Part...**, **Add Light...**, and a **Starts at** box and **Remove** on each part (see [Parts](parts.html)).

A change is saved into that copy, and only that one. The same effect on the Desk, in a project and in the Library are three separate copies: changing one does not change the others.

### Filter, on every view

Since 0.1.1 each of the three views has a funnel on its title bar, **Filter...**, as **Effects** has. It narrows what the view shows to the rows with every word you type, as you typed it, in any order:

| View | A row stays when the words are in |
|---|---|
| **Desk** and **Library** | The effect's name, its game path, the game effect it came from, or its folder. A folder stays while it holds an effect the filter keeps, or its own name has the words |
| **Project** | The file's name or its path |

While a filter is on, the funnel is filled, the header says `filter`, and a line above the rows says what it keeps, such as `Filter "badlands": 1 of 5`. **Clear the Filter**, the clear-all icon beside the funnel, takes it off; the Command Palette has it too, while a filter is on. A folder you fold by hand while a filter is on stays folded, even when the words change or the filter is cleared, until a new filter finds something in it. If the filter leaves nothing, the view says so and names **Clear the Filter**.

[Filter...](finding.html#filter) on the finding page says how it works beside **Search...** in the Effects view.

## The Desk

The Desk is EDGEfx's own place for work in hand. It lasts across restarts of VS Code.

### Getting an effect onto the Desk

| Way | Where |
|---|---|
| **Clone to the Desk** | The plus beside a game effect in **Effects**, its right-click menu, the button on its page, or the plus at the top of the Desk, which asks which of the game's effects |
| **Create** | Every new effect from the [Create](create.html) view goes on the Desk, a [shattered](shatter.html) shape too |
| **Recolour as a Group...** | Can put the recoloured copies in a folder on the Desk: see [Recolour as a Group](changing.html#recolour-as-a-group) |
| **Copy to the Desk** | On an effect in the Library: see [The Library](#the-library) |
| **Duplicate...** | On an effect already on the Desk |
| An assistant | `fx_clone`, `fx_create` and `fx_shatter`: see [Assistants](assistants.html) |

**Clone to the Desk** asks for a name, offering the effect's own name with "copy" after it. Type your own, such as `My Blue Fire`, and press Enter. Your copy goes on the Desk and its page opens. The game's own file is not touched, and your copy does not replace it in the game.

{% include shot.html src="/assets/shots/edgefx/clone-name.webp" caption="Clone to the Desk asks for a name" alt="The box titled Clone lib_fire_medium to the Desk, with My Blue Fire typed, above the page of lib_fire_medium" shows="The name box, with My Blue Fire typed." %}

A name needs at least one letter from A to Z or a digit. The file's name is made from it in small letters, with `_` for spaces and other signs: **My Blue Fire** becomes `my_blue_fire`. Two effects in the same place on the Desk cannot share a file name. EDGEfx says "The Desk already has my_blue_fire. Choose another name."

### On an effect on the Desk

Each row says what it was copied from, such as "from lib_fire_medium". The buttons on the row are **Play Live**, **Add to Project**, **Add to Library** and the bin. The right-click menu has the rest:

| Do | What it does |
|---|---|
| **Add to Project** | Copies it into the project open in REDcode, as an effect of your mod's own. See [Add to Project](#add-to-project) |
| **Replace the Game's Own in the Project...** | Puts it in the project at the game path of the effect it was copied from, so the game plays yours in its place. See [Replace the Game's Own](#replace-the-games-own) |
| **Add to Library** | Keeps a copy in the EDGE Library. See [The Library](#the-library) |
| **Recolour as a Group...** | Opens the group page with it, to give it and others one colour |
| **Move to Folder...** | Puts it in a folder on the Desk: a new one, one that is there, or **No folder** to take it out again |
| **Rename...** (or F2) | Gives it another name. Its file, its game path and its pictures follow. Copies already in a project or the Library keep their own names |
| **Duplicate...** | Makes another copy on the Desk, in the same folder, under another name |
| **Open in REDcode** | Opens the file in REDcode's editor |
| **Remove from the Desk...** | Moves it to the Recycle Bin, after asking. See [Removing](#removing) |

Pick several rows with Ctrl or Shift for **Move to Folder...**, **Replace the Game's Own in the Project...**, **Recolour as a Group...** and **Remove from the Desk...**: each then acts on all of them at once, with one question.

### Folders

Folders keep effects together, such as a group you recoloured, or the effects of one mod. They are only a way to sort the Desk: an effect needs none. A folder is one level deep, and its row shows how many effects it holds.

{% include shot.html src="/assets/shots/edgefx/desk-folder.webp" caption="A folder on the Desk" alt="The Desk with the folder Recoloured green open, its row saying 4, holding lib_gas_flames_medium_01, lib_fire_medium_stronger, lib_fire_medium_badlands and lib_fire_medium, each from the game's effect of the same name, and My Blue Fire below with its row buttons" shows="The folder a recoloured group went into, opened, with its four effects." %}

| On a folder | What it does |
|---|---|
| **Replace the Game's Own in the Project...** | For everything in it, with one question |
| **Recolour as a Group...** | Opens the group page with everything in it |
| **Rename...** (or F2) | Renames the folder. What is in it keeps its own names and game paths |
| **Remove from the Desk...** | The folder and all it holds go to the Recycle Bin, after asking |

A folder goes by itself once the last effect in it is moved out or removed. A folder name needs at least one letter from A to Z or a digit, and cannot have `< > : " / \ | ? *` or end in a dot.

Folders come first, by name, then the effects outside any folder. Among effects, the one saved last is on top.

## The Project

The Project view follows the project open in REDcode. Its name shows beside **Project**. With no project open, the view says "No REDcode project is open", with a button to **Open REDcode's Side Bar**. Making, opening and packing projects are REDcode's: see [Projects](../redcode/projects.html).

The view lists every `.effect` and `.particle` file in the project's `source\archive`, wherever it came from: EDGEfx, another tool, or by hand. It leaves out everything else. Beside each file it says:

| It says | Meaning |
|---|---|
| A folder, such as `smoke_mod\fx` | Where it is in the game's files |
| in place of the game's own | It is at one of the game's own paths. With the mod installed, the game plays it instead of its own |
| newer in the Library (v2) | It came from the Library, and the Library now has a newer version. See [Refresh from Library](#refresh-from-library) |
| particle system | A `.particle` file, not an effect |

| On a file | What it does |
|---|---|
| A click | An effect opens its page. A particle system opens in REDcode |
| **Refresh from Library** | Shows only when the Library has a newer version. Takes it, after asking |
| **Add to Library** | Keeps the project's version in the EDGE Library. On effects only |
| **Recolour as a Group...** | Opens the group page with it. On effects only |
| **Reveal in File Explorer** | Shows the file in its folder |
| **Copy the Path** | Copies its path in the game's files |
| **Open in REDcode** | Opens it in REDcode's editor |
| **Remove from Project...** | Moves it to the Recycle Bin, after asking |

The **Refresh** button at the top reads the folder again. The view also follows the project's folder by itself.

The Project view is about effects. What else the project holds is in REDcode's own Project view.

## Add to Project

**Add to Project** copies an effect from the Desk or the Library into the open project, as an effect of your mod's own. The button is on the row, and in the right-click menu.

1. Open a project in REDcode. Without one, EDGEfx says "No REDcode project is open. Open one, then press Add to Project again."
2. Press **Add to Project** on the effect.
3. If the project has that file already, EDGEfx asks whether to replace it. **Replace** writes over the project's copy.
4. A message says where it went, such as "My Blue Fire is in Smoke Mod, as smoke_mod\fx\my_blue_fire.effect." **Show in REDcode** selects the file in REDcode's Project view.

It does not replace anything of the game's: your effect has its own path, under your mod's name. To use it in the game, something has to play it, such as your mod's script or a REDnode app. To make the game use your version everywhere it used its own, use [Replace the Game's Own](#replace-the-games-own) instead.

An effect with a picture of your own, from **Picture...** or **From Words...**, takes its picture with it. A [shattered](shatter.html) shape takes its piece meshes with it, renamed for its new path: `sphere_burst.effect` has `sphere_burst_piece01.mesh` and on beside it. **Add to Library** does the same.

Then pack and install the project as any other, with REDcode's **Pack and Install**: see [Pack, install and run](../redcode/pack-install.html).

## Replace the Game's Own

**Replace the Game's Own in the Project...** puts your copy in the project **at the game path of the effect it was copied from**. A mod's file at one of the game's own paths is played in place of the game's. So with the mod installed, the game plays yours everywhere it played that one: every pistol's muzzle flash, every fire of that kind.

It is in the right-click menu of an effect on the Desk or in the Library, and of a folder on the Desk.

1. Open a project in REDcode.
2. Right-click the effect, or a folder, or several picked with Ctrl or Shift, and choose **Replace the Game's Own in the Project...**.
3. EDGEfx asks once, naming the game's effect, such as "Put My Blue Fire in place of the game's own lib_fire_medium.effect?". It says if the project has one there already, which is written over.
4. Press **Replace the Game's Own**. The Project view shows the file, marked "in place of the game's own".

**In place of the game's own passed in the game.** On 2026-12-20 the pistols' muzzle flashes, recoloured green and put in the project in place of the game's own, played green in the game. That test put them there from the group page (below), which writes them the same way as this command. Try it yourself with [Green muzzle flashes](examples.html#5-green-muzzle-flashes) on Things to try.

{% include shot.html src="/assets/shots/edgefx/desk-project-library-a-muzzle-flash-replaced.png" caption="A muzzle flash in place of the game's own" alt="Night: V fires a pistol in the dark, with a green flash at the muzzle and the spent case in the air." shows="V firing a pistol in the game, somewhere dark, with a green muzzle flash from a mod made with Replace the Game's Own." %}

| Good to know | |
|---|---|
| **The game's files are not changed** | Your mod adds a file at the same path. Take the mod out and the game's own plays again |
| **The particle systems inside get names of their own**, under `edgefx\own\` | Other effects of the game carry the same particle systems. With their own names, yours do not change those |
| **It needs to know where the copy came from** | A clone of the game's effect knows. An effect from a plain start in **Create** has no game effect behind it, and EDGEfx says it does not know which of the game's effects it was copied from |
| **One copy for each game effect** | If two of the picked effects were copied from the same one, EDGEfx stops, names that effect and says to pick the one to put in its place. Nothing is written |
| **Effects that did not come from the game are left** | When you pick several, the question says how many are left out |
| **Another mod with the same file** | Two mods with a file at the same path clash, and only one plays. [EDGEdeck](../edgedeck/conflicts.html) shows such conflicts |

A whole group can go straight into the project this way from the group page, without the Desk: **Recolour as a Group...** asks where the new ones go, and one answer is **In** *your project*, **in place of the game's own**. See [Recolour as a Group](changing.html#recolour-as-a-group).

## Game paths

Every effect has a **game path**: where it sits inside the game's files, such as `base\fx\_library\fire\lib_fire_medium.effect`. EDGEfx gives your copies paths of their own in each place, so two mods never ship the same path, where one would replace the other in the game.

For **My Blue Fire**, cloned from `lib_fire_medium`, in a project whose mod is called **Smoke Mod**:

| Where | Its game path |
|---|---|
| On the Desk | `edgefx\my_blue_fire.effect` |
| On the Desk, in a folder **Fires** | `edgefx\fires\my_blue_fire.effect` |
| In the project, after **Add to Project** | `smoke_mod\fx\my_blue_fire.effect` |
| In the project, after **Replace the Game's Own** | `base\fx\_library\fire\lib_fire_medium.effect`, the game's own path |
| In the Library | `edgefx\my_blue_fire.effect`, as on the Desk. Added from the project, it has the mod's folder taken off again |
| In another project, **Neon Mod**, from the Library | `neon_mod\fx\my_blue_fire.effect` |

The mod's folder is made from REDcode's mod name for the project, or the project's name, in small letters with `_`. The particle systems an effect carries are named after it, such as `smoke_mod\fx\my_blue_fire.particle`, or with `_1`, `_2` and so on when it has more than one.

An effect in the Library whose path is not EDGEfx's own `edgefx\` keeps that path in any project. That is how an effect that replaced the game's own stays at the game's path when it goes from the Library into another project.

**Copy the Path**, on an effect's page or in the Project view, copies its game path.

## The Library

The **EDGE Library** is one folder of your own that every EDGE tool shares, for work you keep for good. Your scenes from EDGEbuilder, quickhacks from EDGEhack, sounds from EDGEwave and effects from EDGEfx can all sit there, in folders you choose. [The EDGE Library](../library.html) explains it for all the tools.

The Library view lists the effects in it, by your folders. Each row says what it came from and its version, such as "from lib_fire_medium · v2". Other tools' items are passed over.

### Add to Library

**Add to Library** is on an effect on the Desk (a button on the row) and on an effect in the Project view (right-click). It asks, in turn:

1. **Where the Library should go**, the first time any EDGE tool needs it. EDGEfx offers `Documents\EDGE Library`, or **Choose a Folder...**. It cannot be inside the game's folder. Every EDGE tool then finds it there.
2. **Which folder.** The Library's top folder, any folder in it, or **New Folder...**. The folder you used last is first, marked "Last used". A new folder can be several deep: type `Effects/Fire`.
3. **In that folder, or Use the game path.** **In that folder** puts it right there. **Use the game path** puts it in folders like the game's own under the one you picked, made if they are missing, so the Library looks like the game's files in File Explorer. For a copy of `lib_fire_medium` in the folder **Effects** that is `Effects/base/fx/_library/fire`: the folders of the game's effect it was copied from. An effect from a plain start, with no game effect behind it, goes in an `edgefx` folder. (Going by the effect it was copied from is newer than the last hand test of this choice, and not tried by hand.) EDGEfx remembers which you chose and offers it first next time.

A message says where it went and its version, such as "My Blue Fire is in the EDGE Library, in Effects, version 1."

**The same effect again.** Add to Library on an effect the Library already has (the same Desk copy, or a project file that came from the Library) asks "The EDGE Library already has My Blue Fire, version 1, in Effects. Replace it with this one?". **Replace** puts it where the old one was, with its version raised. Projects that took the older version then show **Refresh from Library**.

### On an effect in the Library

| Do | What it does |
|---|---|
| A click | Opens its page |
| **Add to Project** | Copies it into the open project, and notes in the project's `source\library.json` where it came from and which version |
| **Replace the Game's Own in the Project...** | As on the Desk: into the project at the game path of the effect it came from |
| **Copy to the Desk** | Puts a copy on the Desk to work on. If the Desk has its copy already, asks first: changes made to that one are lost |
| **Reveal in File Explorer** | Shows its folder |
| **Remove from Library** | Moves it to the Recycle Bin, after asking. Projects that took it keep their copy |

The **Refresh** button at the top reads the Library again. The view also follows the folder by itself, and follows another EDGE tool moving the Library.

### Changing an effect that is in the Library

The usual way is **Copy to the Desk**, change it there and play it, then **Add to Library** on the Desk copy. It is the same effect, so EDGEfx offers to replace the Library's, with its version raised.

**Change...** also works on the Library's copy itself. Each saved change raises its version, so projects that took it see a newer one. (From how EDGEfx works: not tried by hand.)

## Refresh from Library

A project remembers what it took from the Library, in its `source\library.json`, the note every EDGE tool keeps the same way. When the Library has a newer version of one of its effects, the Project view says "newer in the Library (v2)" beside it, and shows **Refresh from Library**.

1. Press **Refresh from Library** on the file.
2. EDGEfx asks, such as "Refresh My Blue Fire from the EDGE Library, version 1 to 2?". The Library's version takes the place of the project's: changes made to it in the project since are lost.
3. Press **Refresh**. A message says "My Blue Fire in Smoke Mod is now the Library's version 2."

When there is nothing newer, it says "The project has the version the Library has."

**Add to Library** on a project's effect also writes the note, so **Refresh from Library** follows it from then on.

If the project's `source\library.json` cannot be read, EDGEfx says so and never writes over it, so another tool's notes are never lost. The Project view then shows no "newer in the Library" marks. Repair the file or move it away, then try again. Other tools' lines in it are always left as they are.

## Removing

Removing never deletes for good. It always asks first, and the file goes to Windows' **Recycle Bin**, from where you can restore it.

| Remove from | What goes | What is kept |
|---|---|---|
| **The Desk** | The effect, or a folder and everything in it | Copies in projects and the Library |
| **The Project** | The file, with the pictures and piece meshes of its own beside it, and its line in `source\library.json` | The Desk's and the Library's copies |
| **The Library** | The effect | Copies in projects, and on the Desk |

**Remove from the Desk...** and **Remove from Project...** take several rows picked with Ctrl or Shift, with one question for all. **Remove from Library** takes one at a time. The bin is on each row.

A **Replace** answer is different: **Add to Project**, **Replace the Game's Own**, **Add to Library**, **Copy to the Desk** and **Refresh from Library** write over the copy that was there, after asking, and that one does not go to the Recycle Bin.

A project file put back from the Recycle Bin has lost its line in `source\library.json`, so **Refresh from Library** no longer follows it. **Add to Project** from the Library again sets that right. (From how EDGEfx works: not tried by hand.)

## Try it

These are the steps that passed in the tests before the release. You need EDGEfx [installed](install.html) and a REDcode project for a test mod. The game is needed only for the third.

### 1. Desk, project, Library and back

1. In **Effects**, find `lib fire medium`. Point at `lib_fire_medium`, press the plus, type `Test Fire` and press Enter. **Test Fire** is on the Desk, and its page says "Fire · On the Desk", with 7 emitters.
2. Look at the Project view with no project open: "No REDcode project is open". Open your project in REDcode: its name shows beside **Project**.
3. On the Desk, press **Add to Project** on **Test Fire**. `test_fire` shows in the Project view, and a message gives its path, under your mod's name. Press **Show in REDcode**: the file is selected in REDcode's own Project view.
4. Press **Add to Project** on **Test Fire** again. It asks whether to replace it. Press **Cancel**.
5. Right-click **Test Fire**, **Duplicate...**, and press Enter. **Test Fire copy** is on top of the Desk.
6. Press **Add to Library** on **Test Fire**. Answer where the Library goes, if asked, then pick a folder and **In that folder**. **Test Fire** shows in the Library view, under that folder, with `v1`.
7. In the Library view, press **Add to Project** on **Test Fire**, and **Replace**. Your project's `source\library.json` now names it, with version 1.
8. On the Desk, press **Add to Library** on **Test Fire** again, and **Replace**. The Project view says "newer in the Library (v2)".
9. Press **Refresh from Library** on `test_fire`, and **Refresh**. The mark goes, and a message says the project now has version 2.
10. Tidy up: the bin on `test_fire` in the Project view, on **Test Fire** in the Library, and on both effects on the Desk. A question each time, then they are in the Recycle Bin.

### 2. A group in a folder, then into the project

1. In **Effects**, find `lib fire medium`. Press the palette icon at the top of **Effects**, **Recolour All Found as a Group...**. A page opens with the effects found.
2. Pick a colour and press **Recolour** (the button gives the count, such as **Recolour 4...**). It asks where the new ones go: pick **On the Desk, in a folder**, and keep the name it offers, such as "Recoloured green".
3. The folder opens on the Desk and a message says what was made and where. Open one of the effects in it: it is an effect like any other on the Desk, to change and play.
4. Right-click the folder, **Replace the Game's Own in the Project...**. One question for all, then they are in the project, marked "in place of the game's own".
5. In the Project view, pick several with Ctrl or Shift, and press the bin on one. One question for all, then they are gone.

{% include shot.html src="/assets/shots/edgefx/recolour-group.webp" caption="The Recolour a group page" alt="The Recolour a group page: the colour wheel set to green, Brightness, the number #28e650, nine swatches, the Recolour 4... button, the message that 4 of 4 effects were recoloured and are on the Desk in Recoloured green, and four of the game's fire effects ticked, each saying 6 of 7 emitters and its light, or 4 of 5" shows="The group page after Recolour, with four effects and what was changed in each." %}

### 3. In place of the game's own, in the game

The recipe [Green muzzle flashes](examples.html#5-green-muzzle-flashes) on Things to try puts 44 of the pistols' muzzle flashes in your project in green, **in place of the game's own**. Pack and install the project with REDcode, load a save, and fire a pistol, somewhere dark if you can: the flash is green. (8 of the 52 effects found have no colour to change, and are left as they are.) Take the mod out again when you are done.

## Where the files are

You never need to open these, but it is safe to look.

| Place | Folder |
|---|---|
| The Desk | `%LOCALAPPDATA%\EDGEfx\desk`, with a folder inside for each Desk folder |
| The Library | The folder you chose. Every EDGE tool finds it through `%APPDATA%\EDGE\library.json` |
| The project | Its `source\archive`, by game path, and the note `source\library.json` |

On the Desk and in the Library, each effect is a folder named after it, such as `my_blue_fire.effect.asset`. Inside are `asset.json` (its name, what it was copied from, its version, and an id that stays the same through a rename or a move) and `source\archive`, with the effect at its game path and any pictures of its own beside it. The Desk and the Library hold the same shape, so **Add to Library** and **Copy to the Desk** are plain copies.

## What was tried

| What | How it was tried before the release |
|---|---|
| The three views, Clone, Add to Project, Duplicate, Add to Library, Add to Project from the Library, version 2 and **Refresh from Library** | By script on a scratch Desk, Library and project; the looks and the removing to the Recycle Bin by the owner. Pass |
| **Use the game path** | Tried on an earlier build, where a copy went into an `edgefx` folder. Since then a copy goes by the folders of the effect it was copied from: not tried by hand since |
| **Rename...** | By the owner, and by script (its picture goes with it). Pass |
| An effect's own picture going into a project with **Add to Project** | By the owner: the picture's `.xbm` beside the effect in the mod's `fx` folder. Pass |
| Folders on the Desk, a group into a folder, **Replace the Game's Own** on a folder, removing several at once | By the owner, in VS Code. Pass |
| An effect in place of the game's own, in the game | By the owner: green muzzle flashes, put there from the group page. Pass |
| **Copy to the Desk**, **Move to Folder...**, **Change...** on a Library effect | Not tried by hand before the release |

If something goes wrong, see [Troubleshooting](troubleshooting.html). The tests in full are in EDGEfx's [tests](https://edgemodders.github.io/EDGEfx/testing.html). The developer's page for these views is [The Desk, the Project and the Library](https://edgemodders.github.io/EDGEfx/desk-library.html) on EDGEfx's docs site.
