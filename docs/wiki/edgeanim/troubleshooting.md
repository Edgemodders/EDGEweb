---
title: EDGEanim troubleshooting
nav_title: Troubleshooting
section: EDGEanim
order: 12
description: "What you see in EDGEanim, and what to do: empty views, filters, the Edit tab, positions, Make and Uthana keys, animations that don't move, V's view in the game, and the app in the game."
reviewed: 2027-01-02
---

# <span class="y">Troubleshooting</span>

Find what you see, and do what the row says. For REDcode itself, REDbridge, projects and packing, see [REDcode's troubleshooting](../redcode/troubleshooting.html).

| On this page | |
|---|---|
| [EDGEanim's views](#edgeanims-views) | Empty views, filters, an older REDcode |
| [Watching animations](#watching-animations) | Slow to open, bones only, a synced set member not placed |
| [Making and editing animations](#making-and-editing-clips) | The Make panel, the Edit tab, the timeline, positions, Uthana |
| [In the game](#in-the-game) | The app, and animations played from your mod |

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
| An animation file takes a long time to open | A large `.anims` file takes about a minute the first time, and is quick after that. REDbridge also ends by itself after 30 minutes without use, and the next thing that needs it takes about 7 seconds longer |
| An animation shows bones only, no body | Normal for rigs other than the game's base man, woman and big man, and V: only those have a body. A vehicle's rig shows bones only |
| The panel with Make, Edit, Pair, Animations and Bones is gone | It's folded away like a drawer. Press **P**, or click a name on the narrow strip at the right edge |
| The view is split in two or four | **2 Views** or **4 Views** is on. Pick **1 View** in the same list above the view |
| One of the views is black and says **No Action Camera keys yet** | It's set to **Action**, and the animation has no camera keys. Add one with [Key Camera](vs-eyes.html#the-action-camera), or pick another kind in that view's list |
| A synced set member says **not placed** | The game's sync tracks don't say where that animation goes beside this one. Hover the row for the reason. **placed, unsure** means another member fits the same track, so the two may be swapped |

## Making and editing animations {#making-and-editing-clips}

| You see | Do this |
|---|---|
| The **Clip** tab, **Exit Clip** or **Play Block** is gone | They have new names since REDcode 0.10.21: **Make**, **Exit Animation** and **Play Clip**. What was "as made" is now **unedited**. Your files are the same |
| The **Edit** tab has nothing to edit | It works on an animation made in REDcode or EDGEanim, opened from its own set. For one of the game's animations, press **Edit a Copy**: it makes a copy of your own, on [EDGEanim](in-vscode.html)'s Desk when you have it, else in your project |
| Clicking the body of a game animation says it is view-only | Normal: the game's own animations aren't changed. Press **Edit a Copy**, as above. A few can't be copied, such as ones for a body REDcode makes no animations for; the message says so |
| An animation says it was made with a newer REDcode | Update REDcode. It names the steps this version doesn't know, and leaves the animation as it is |
| An animation doesn't move | A line under the view says why: it holds one pose, or it only moves the whole rig. Turn on **Root motion** |
| In the game, V's view is about 15 cm off from **Eyes** | The animation was applied before REDcode 0.10.19. Open it and press **Apply** again |
| An edit doesn't show in the game | The game gets an animation as you last applied it. Press **Apply** or **Ctrl+S**, and pack again. **Pack and Play** and **Pack and Install** ask when changes are waiting: pick **Apply First**. Steps not applied yet show in the accent colour |
| **Apply** asks about changes I saved in the tree | You changed the animation's data in **Tree** and saved it. Apply makes the file new from the animation's steps, so those changes would be lost. **Rebuild** goes on; **Cancel** keeps them |
| **Apply** says the animation has unsaved changes in its tree | Save or revert them first |
| A pasted or typed position says it stops some centimetres away | The arm or the leg is too short. Move the hips closer, or the other person in a pair |
| **Paste Position** says no position is copied yet | Click a bone and press **Copy Position** first. **Ctrl+C** copies clips and poses, which is something else |
| A hand can't be moved, and the line says it is held | A hold of the **Pair** tab keeps that hand on the other person. Change or remove the [hold](pairs.html#hold-together) |
| A hand on the person's own chest pulls the forearm in through the back | A hand move made before REDcode 0.10.21. Drag that hand again: the elbow then stays out to the side |
| An arm snaps when another arm's clip blends out | Fixed in REDcode 0.10.21. Open the animation and press **Apply** again |
| A blend went on another track | The track you picked had no room at the time marker. The line under the view names the track it went on |
| A key I added in Blender is a one-frame flick | The animation has a key on every frame, so your key changes that frame only. Delete the bone's keys around the moment first, or key a few frames |
| **Make** says why it can't make an animation | Animations are made for an average man or woman, a big man and V, with a project open. Open an animation for one of them, or a project |
| The timeline's tracks are gone, and only the bar shows | **Hide**, at the right end of the timeline's bar, or **H**, hid them for more room in the 3D view, and REDcode remembers it. Press **Show** in the same place, or **H** |
| REDcode asks for an Uthana key | Making an animation with words uses [Uthana](../redcode/other-tools.html#uthana) on your own account. Make an account on uthana.com, then paste its key. It is kept in the [Keys view](../redcode/settings.html#the-keys-view) for every tool |
| REDcode says an animation is already being made | One is made at a time, from any animation view. Wait for it to end: the notification shows its stage |
| REDcode asks **Make It Again** or **Keep Both** | You typed the name of an animation you made before. **Make It Again** replaces it and keeps its id; **Keep Both** makes a new one beside it. Escape makes nothing, and nothing is paid |
| In the game, a brief T pose before a new animation plays | Seen the first time an animation plays on a character. It looks like the game's side, not the animation's (unverified) |
| The legs move in an animation that should only use the arms | Make it again with **Upper body only** on: it holds the legs still |
| **Make for Game** refuses | An animation of the pair has changes not applied. **Apply** or **Revert** them first. The pair must be in your open project: a pair on the Desk goes in with **Add to Project** first. See [Make for Game](pairs.html#make-for-game) |
| **Make for Game** warns that V's animation doesn't end on its first pose | In the game V's view would jump when the animation stops. Tick **End as It Began** in the Pair tab. See [Hold Together](pairs.html#hold-together) |
| A pair says **Changed since it was made** | An animation or the place changed after Make for Game. Press **Make for Game** again |
| An arm can't reach in **Hold Together** | The row says by how many centimetres and when. Stand them closer, or shorten the hold |

## In the game

| You see | Do this |
|---|---|
| A pair doesn't play from my mod | It needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) in the game. `Play` answers why not, in words, such as "the other person is down". See [Make for Game](pairs.html#make-for-game) |
| A change of marks doesn't show in the game | A change of marks changes the script, so start the game again |
| The trial key `/` does nothing | It plays the pair made last, on someone within 4 m that you look at. Delete `<Mod>PairsTry.reds` before you share your mod |
| The Action Camera doesn't show in EDGEanim's app | The app doesn't play it. Only a pair's script does, written by [Make for Game](pairs.html#make-for-game) |
| EDGEanim in the game shows a T pose first | Normal the first time an animation plays on a character. Later plays don't |
| V's animation is seen only in first person | REDnode has no third-person view to watch V yet. A pair's [Action Camera](vs-eyes.html#the-action-camera) shows V from outside when your mod plays it |
| **Custom animations** in the app is empty after closing REDcode | Fixed in EDGEanim 0.2.0: it keeps using the last REDcode project it made animations in. Update the app |
| More on the app | See [Good to know](game.html#good-to-know) on its page |
