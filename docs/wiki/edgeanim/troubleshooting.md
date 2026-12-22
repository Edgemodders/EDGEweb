---
title: EDGEanim troubleshooting
nav_title: Troubleshooting
section: EDGEanim
order: 12
description: "What you see in EDGEanim, and what to do: empty views, filters, the Edit tab, Make and Uthana keys, clips that don't move, V's view in the game, and the app in the game."
reviewed: 2026-12-22
---

# <span class="y">Troubleshooting</span>

Find what you see, and do what the row says. For REDcode itself, REDbridge, projects and packing, see [REDcode's troubleshooting](../redcode/troubleshooting.html).

| On this page | |
|---|---|
| [EDGEanim's views](#edgeanims-views) | Empty views, filters, an older REDcode |
| [Watching animations](#watching-animations) | Slow to open, bones only, a synced set member not placed |
| [Making and editing clips](#making-and-editing-clips) | The Make panel, the Edit tab, the timeline, Uthana |
| [In the game](#in-the-game) | The app, and clips played from your mod |

## EDGEanim's views

| You see | Do this |
|---|---|
| Create says REDcode is too old | EDGEanim needs REDcode 0.10.20 or later. Update it in the Extensions view |
| The **Animations** view says the game's animations show once REDcode knows where the game is | Press **Set Game Folder** there. If the folder is set, press **Restart REDbridge** |
| The **Project** view says no project is open | Press **New Project**, or **Open Folder** on a project you have. The Desk works without one |
| The **Library** view says what the EDGE Library is | You have no Library yet. Press **Set Up the Library...** |
| A view is empty, and its line says `Filter: "..."` | A filter is on, and nothing matches every word. Press **Clear the Filter** in the view's title bar |
| A folder I had open came back shut after a filter | Fixed in EDGEanim 0.1.1: folders you had open are open again when you clear the filter. Update EDGEanim |
| **Watch** on a Library item says it has nothing to play | Its folder in the Library has no animation file. **Show the Folder** opens it |
| **Open an Animation...** says there are no animations yet | Nothing is on the Desk or in your project. Start one in **Create** |
| I want to delete what is left on the Desk after uninstalling | The Desk is a folder of its own, `%LOCALAPPDATA%\EDGEanim\desk`. Delete it in File Explorer |

## Watching animations

| You see | Do this |
|---|---|
| An animation file takes a long time to open | A large `.anims` file takes about a minute the first time, and is quick after that |
| An animation shows bones only, no body | Normal for rigs other than the game's base man, woman and big man, such as a vehicle's or the player's: only those have a base body |
| A synced set member says **not placed** | The game's sync tracks don't say where that clip goes beside this one. Hover the row for the reason. **placed, unsure** means another member fits the same track, so the two may be swapped |

## Making and editing clips

| You see | Do this |
|---|---|
| There's no **Make** button in the animation view's bar | Since REDcode 0.10.17 the Make panel is in the side column's **Clip** tab, and editing in its **Edit** tab |
| The **Edit** tab has nothing to edit | It works on a clip made in REDcode or EDGEanim, opened from its own set. For one of the game's animations, press **Edit a Copy**: it makes a copy of your own, on [EDGEanim](in-vscode.html)'s Desk when you have it, else in your project |
| Clicking the body of a game animation says it is view-only | Normal: the game's own animations aren't changed. Press **Edit a Copy**, as above. A few can't be copied, such as ones for a body REDcode makes no clips for; the message says so |
| A clip says it was made with a newer REDcode | Update REDcode. It names the steps this version doesn't know, and leaves the clip as it is |
| A clip doesn't move | A line under the view says why: it holds one pose, or it only moves the whole rig. Turn on **Root motion** |
| In the game, V's view is about 15 cm off from **Eyes** | The clip was applied before REDcode 0.10.19. Open it and press **Apply** again |
| An edit doesn't show | A step changes nothing until **Apply**. Steps not applied yet show in the accent colour |
| A key I added in Blender is a one-frame flick | The clip has a key on every frame, so your key changes that frame only. Delete the bone's keys around the moment first, or key a few frames |
| **Make** says why it can't make a clip | Clips are made for an average man or woman, a big man and V, with a project open. Open an animation for one of them, or a project |
| The timeline's tracks are gone, and only the bar shows | **Hide**, at the right end of the timeline's bar, hid them for more room in the 3D view, and REDcode remembers it. Press **Show** in the same place |
| REDcode asks for an Uthana key | Making a clip with words uses [Uthana](../redcode/other-tools.html#uthana) on your own account. Make an account on uthana.com, then paste its key. It is kept in the [Keys view](../redcode/settings.html#the-keys-view) for every tool |
| The Uthana row in the Keys view reads `uthana` in small letters | REDbridge 0.18.0 doesn't know the service's name. It works the same; REDbridge 0.19.0 names it. Run **REDcode: Update REDbridge** |
| REDcode says a clip is already being made | One clip is made at a time, from any animation view. Wait for it to end: the notification shows its stage |
| REDcode asks **Make It Again** or **Keep Both** | You typed the name of a clip you made before. **Make It Again** replaces it and keeps its id; **Keep Both** makes a new one beside it. Escape makes nothing, and nothing is paid |
| In the game, a brief T pose before a made clip plays | Seen the first time a clip plays on a character. It looks like the game's side, not the clip's (unverified) |
| The legs move in a clip that should only use the arms | Make it again with **Upper body only** on: it holds the legs still |
| **Make for Game** refuses | A clip of the pair has changes not applied. **Apply** or **Revert** them first. The pair must be in your open project: a pair on the Desk goes in with **Add to Project** first. See [Make for Game](pairs.html#make-for-game) |
| **Make for Game** warns that V's clip doesn't end on its first pose | In the game V's view would jump when the clip stops. Tick **End as It Began** in the Pair tab. See [Hold Together](pairs.html#hold-together) |
| A pair says **Changed since it was made** | A clip or the place changed after Make for Game. Press **Make for Game** again |
| An arm can't reach in **Hold Together** | The row says by how many centimetres and when. Stand them closer, or shorten the hold |

## In the game

| You see | Do this |
|---|---|
| A pair doesn't play from my mod | It needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) in the game. `Play` answers why not, in words, such as "the other person is down". See [Make for Game](pairs.html#make-for-game) |
| A change of marks doesn't show in the game | A change of marks changes the script, so start the game again |
| The trial key `/` does nothing | It plays the pair made last, on someone within 4 m that you look at. Delete `<Mod>PairsTry.reds` before you share your mod |
| EDGEanim in the game shows a T pose first | Normal the first time a clip plays on a character. Later plays don't |
| V's clip is seen only in first person | REDnode has no third-person view to watch V yet. A pair's [Action Camera](vs-eyes.html#the-action-camera) shows V from outside when your mod plays it |
| **Custom animations** in the app is empty after closing REDcode | Fixed in EDGEanim 0.2.0: it keeps using the last REDcode project it made clips in. Update the app |
| More on the app | See [Good to know](game.html#good-to-know) on its page |
