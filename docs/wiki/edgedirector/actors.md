---
title: Actors and animations
nav_title: Actors and animations
section: EDGEdirector
order: 4
description: "Choosing who acts on a track from the game's characters or V, the Animations view with its search and filters, putting an animation on a track, why an animation must fit the actor's rig, and animations made in REDcode."
reviewed: 2027-01-01
---

# Actors and <span class="y">animations</span>

**EDGEdirector is not released yet.** This page describes what is built on its `main`, for review before the first release; see the [Overview](./) for what has been tested.

An **actor** is a character of the game chosen for a track. An **animation** is one movement from the game's files. A clip on an actor's track gives one to the other: this person does this, from here to here. Both come from your own game, read once: see [Read the game](install.html#read-the-game).

| On this page | |
|---|---|
| [Actors](#actors) | Choosing a character, or V |
| [Animations](#animations) | The Animations view, search and filters |
| [Putting an animation on a track](#putting-an-animation-on-a-track) | |
| [The rig rule](#the-rig-rule) | Why some animations do not fit |
| [Made animations](#animations-made-in-edgefab) | Clips made in REDcode |

## Actors

Select an actor track and click **Choose Actor...** in the inspector.

| In the list | |
|---|---|
| The game's characters | About 6,600. Named people come first, then the rest by their record's name. Type any part of a name |
| **V (the player)** | On top, once for each body. A scene has V once at most |
| An appearance | Most characters have several looks. A second list offers them; "Any" lets the game pick |

{% include shot.html src="/assets/shots/edgedirector/actors-picker.png" caption="Choosing an actor" shows="The Choose Actor list in VS Code before anything is typed: V on top in two bodies, then characters of the game, each with its record name." %}

The inspector then shows the actor, their **record** (the game's name for the character), appearance and **rig** (their skeleton). **Change Actor...** swaps in someone else and keeps the track's clips.

V in a scene:

| Where | What happens |
|---|---|
| V's animations | V has a skeleton of V's own, one for each body, and the animations of the game's other people do not play on it in the game. So V's track takes only animations made for V's skeleton: the game's own (with **Fits the actor** on, the Animations view lists them) and clips made for V in REDcode. Another person's animation on V's track is marked red, and says why |
| The preview | V shows as the game's base body, without a head: your V's own head and looks cannot be read from the game's files. A clip for V's skeleton plays on that body (seen in a test by script on 2027-01-01) |
| The game (0.0.100 with the game app 0.15.0 and REDnode 0.81.0 or later; **built on 2027-01-01 and tested that day by script, in the editor and in the game**) | Your own V plays V's clips. V is free until about a second before V's first clip, is held from there to the end of V's last clip (no walking, no weapon; you can still look round), and is given back after; **Stop** gives V back at once. You see it through V's own eyes unless a [camera shot](camera.html) is on, and a shot shows V without a head. In a scene with a place of its own V is moved to V's mark when the play starts. V's clips are for one body: with the other V in your save, V's track is left out and the game app says so. V does not speak lines yet. Known from the test in the game: after **Stop** V walks again within about a second (with REDnode 0.107.5 or later and the game app 0.15.2; about two and a half seconds with an older REDnode); V's clip started up to a second after its time, so from the game app 0.15.4 V is taken that much early, and the clip then starts on its time (seen in the game). In that second V could still walk and was pulled back when the clip started; the game app 0.15.5 stops V walking from the moment V is taken (untested in the game); and in a gap between two of V's clips V plays the first one again |

## Animations

The **Animations** view lists what EDGEdirector read from your game: under **Game**, the game's animation files, about 14,000, by folder. Open a file to see the animations in it, each with its length.

Animations you made yourself are kept elsewhere and listed in their own views, each under a row named **Animations**:

| View | Holds |
|---|---|
| **Project** | Animations made in REDcode in the open REDcode project |
| **Library** | Made animations kept in your EDGE Library |

A search, and **Only What Fits the Selected Actor**, in the Animations view still list made animations too, each marked Library or Project, so one search finds every animation that can go on the track. (These two views are new in 0.0.41, 2026-12-07, and have not run in VS Code yet; before it the made animations were rows inside the Animations view.)

{% include shot.html src="/assets/shots/edgedirector/animations-view.png" caption="The Animations view" shows="The Animations view with a search typed: a list of the game's animations that match, each with its length and its file. A + shows at the right of a row when the mouse is over it." %}

| In the view's title bar | Does |
|---|---|
| **Search...** (the magnifier) | Decides what is in the view: lists animations whose name or file has every word you type, in any order, as one flat list. The words are taken loosely: `sitting` also finds what is named `sit`. The hits stay in the view until **Clear the Search**, which goes back to the folders |
| **Filter...** (the funnel) | Narrows whatever the view is showing, the folders or a search's hits, while you type: part of a path or a name, every word required, with `*` and `?` as wildcards. `walk*` keeps files and animations whose name starts with walk, `*_loop` animations that end so, `ep1\*.anims` the files of one folder tree. In the folders, the tree stays, with only what matches in it. It stays on until **Clear the Filter**, and the funnel is filled in while it is on. A heading or folder you fold while a filter is on stays folded, also when you change the filter's words or clear it, until a new filter finds something inside it |

Search and Filter work the same way in every EDGE tool. With both on, the view's own line says both (the search and how much it found, the filter and how much of that it keeps), and the title has one Clear button: it clears the filter first and keeps the search's hits, then stays to clear the search. From the command palette either can be cleared alone, and clearing the search keeps the filter. A list that comes up empty says whether the search found nothing or the filter kept nothing. While a search or a filter is on, a short grey word after the view's name says so, such as "search and filter on", where the side bar has room for it, and the button itself changes: the funnel is filled in while a filter is on, and the magnifier is filled in while a search is on. All of this passed its tests by script, the last on 2026-12-28 (0.0.82).

| Also in the title bar | Does |
|---|---|
| **Only What Fits the Selected Actor** | Hides animations made for another rig than the selected track's actor |
| **Only the Selected Actor's Own Files** | Shows only the animation files that actor's character carries in the game: the movements the game itself gives them |
| **Refresh**, **Read the Game Again** | Looks again; reads everything again after a game update |

Right-click an animation for **Copy Animation Name** and **Copy Path**.

## Putting an animation on a track

Select an actor's track, put the playhead where the clip should start, and click the **+** on an animation (**Add to Track**). The clip lands at the playhead, or at the first free moment after it, as long as the animation. It is selected, so its numbers are in the inspector at once: see [An animation clip's numbers](editor.html#an-animation-clips-numbers).

Dragging an animation from the view onto a lane is not built; **+** is the way.

## The rig rule

Every animation is made for one **rig**, a skeleton. Most women of the game share one, most men another, and children, big bodies and others have their own. An animation plays only on an actor with its rig.

| When | What you see |
|---|---|
| You add an animation made for another rig | The clip lands on the track hatched red, and the inspector says **Unfit** and why. It does not play |
| You change the actor to one with another rig | The track's clips stay, hatched red and unfit. They do not play on this actor, in the preview or the game. Nothing is removed |
| You change the actor back, or to anyone with the first rig | The clips play again |

Turning on **Only What Fits the Selected Actor** keeps unfit animations out of sight.

## Made animations {#animations-made-in-edgefab}

[REDcode](../redcode/) is the EDGE tool that makes and edits single animations, from a file or from words. A clip it stores in the open project shows in the **Project** view, and goes onto a lane with **+** like the game's; one kept in your EDGE Library (REDcode's **Add to Library** on the clip) shows in the **Library** view, with no project open.

One limit for now. **A Library clip needs REDcode 0.10.18 or later**: an older REDcode stores it in another shape than EDGEdirector reads, and the clip does not show here; keep the project open to use it, or add it to the Library again with the newer REDcode. A clip in a project was read and put on a track in a test by script on 2026-11-27, and a Library clip was listed with no project open, went onto a track and played in the preview in a test by script on 2026-12-03 with REDcode 0.10.18.

**In the game (0.0.63 with the game app 0.12.1 or later; untested in the game: the editor's half passed a test by script against a stand-in for the game on 2026-12-21).** A made animation is its own game file, which REDcode writes into the project beside the clip. When you save a scene, EDGEdirector copies the game files of the made clips the scene uses into a `clips` folder beside the scene's file and packs them; the output channel says so. The game app puts that archive into the running game before it plays the scene, so the clip plays on its actor like one of the game's own, also with VS Code closed and for a clip from the Library with no project open. **Play in Game** brings the copies up to date first, so a clip you changed in REDcode a moment ago plays as changed; **EDGEdirector: Write the Scene's Made Clips** in the Command Palette does it by hand. Once a scene has its copy, the clip keeps playing from it when its project is closed. A made clip with no game file anywhere (the scene was never saved with its project open or the clip in the Library, or REDcode never built its game file) is left out of the game, and the clip's **In the game** lines say so. Made clips for V do not play this way: see V, above.
