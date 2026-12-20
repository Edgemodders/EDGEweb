---
title: "EDGEanim: animations from your words, in the game"
nav_title: EDGEanim
section: REDcode
order: 7.5
description: "EDGEanim, REDcode's animations in the game: a small REDnode app where you pick a character or V, say what they should do, and watch them do it in the running game a minute later. Every clip is kept, ready to play again or to pack into a mod."
reviewed: 2026-12-20
---

# EDGE<span class="y">anim</span>

**EDGEanim** is a small app for [REDnode](../rednode/), the in-game half of REDcode's animations. You pick a character, spawn them in front of V, type what they should do and press **Generate**. [Uthana](https://uthana.com) makes the motion from your words on the game's own skeleton, and a minute or so later the character plays it in the running game, with no restart. It works for V too.

Every clip you make is kept. You can play it again later, open it in [REDcode's animation view](animations.html), or pack it into a mod.

Two things share the name. This page is the **in-game app**. [EDGEanim in VS Code](edgeanim-vscode.html) is a small extension that gives animations an icon of their own in VS Code, over REDcode's animation view.

| | EDGEanim | [REDcode's animation view](animations.html) |
|---|---|---|
| **Where** | In the game, over REDnode | In VS Code, also from [EDGEanim's own icon](edgeanim-vscode.html) |
| **For** | Trying a motion on a character in the world, at once | Making clips, editing them on the [timeline](animations.html#the-animation-timeline) and packing them into a mod |
| **Makes clips** | From words, with Uthana | From words, from a `.glb`, or from the game's own clips |
| **Needs** | REDnode, Codeware, REDbridge, an Uthana key | REDcode and REDbridge; an Uthana key only for words |

Both put their clips in the same place, the project open in REDcode, so a clip made in one shows in the other.

Get it from REDcode's [releases page on GitHub](https://github.com/Edgemodders/REDcode/releases): the newest is [EDGEanim 0.2.0](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-v0.2.0). Download `EDGEanim-0.2.0.zip` under **Assets**. It isn't on Nexus Mods.

**Status:** 0.1.0, released on 2026-12-02, for game 2.5. Clips for NPCs passed a full test in the game, and clips for V passed theirs. V plays them in first person only for now.

| On this page | |
|---|---|
| [Install](#install) | What you need, where it goes, switching it on |
| [The window](#the-window) | Every part of it |
| [Try it: your first animation](#try-it-your-first-animation) | Make a medic wave at you |
| [Try it: an animation for V](#try-it-an-animation-for-v) | V waves, seen in first person |
| [Your clips in REDcode](#your-clips-in-redcode) | Where the clips go, and packing them into a mod |
| [Writing the words](#writing-the-words) | What works and what doesn't |
| [Good to know](#good-to-know) | Cost, rights, T pose, slopes, limits |

## Install

| You need | |
|---|---|
| REDnode 0.98.1 or later | [Install REDnode](../rednode/install.html) first |
| [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) 1.14 or later | Most players have it already |
| [REDbridge](../redbridge/) | It reads and writes the game's animation files. REDcode installs it, or REDnode's Mod Manager offers [Get REDbridge](../rednode/mod-manager.html#get-redbridge) |
| An Uthana account and its key | From [uthana.com](https://uthana.com). Set it once in REDnode's or REDcode's [Keys view](settings.html#the-keys-view); the first Generate asks for it if it isn't set |
| REDcode, optional | Not needed to make and play clips. With a REDcode project open, the clips go into that project |

1. With the game closed, add the zip in EDGEdeck or Vortex and deploy, or extract it into the game folder. The app lands in `red4ext/plugins/REDnode/apps/edgeanim/`.
2. Start the game and load a save. Press **F10** and open REDnode's [Mod Manager](../rednode/mod-manager.html).
3. Select **EDGEanim**, switch it on, and allow what it asks for: **REDbridge** (to make the clips), **archives** (to swap them into the game) and the **Uthana key**.

To remove it, remove it in your mod manager, or delete the `edgeanim` folder. Your clips stay in their project.

## The window

{% include shot.html caption="EDGEanim" src="/assets/shots/redcode/animation-tools-window.png" alt="The EDGEanim window over the game: the project line, Character with the Trauma Team medic picked and Spawn and Remove, Make a clip with the words, the model, the length and Generate with its price, and Custom animations with two clips." shows="The EDGEanim window over the game, with the Trauma Team medic spawned in front of V: the project line, Character, Make a clip with words typed in, and Custom animations listing two clips." %}

| Part | What it does |
|---|---|
| **The project line** | "Clips go into …": the project open in REDcode, or the app's own project in `Documents\REDnode\EDGEanim` when REDcode is closed. The refresh icon in the title bar looks again, for example after you open REDcode |
| **Character** | Who to animate: the **Trauma Team medic (man)**, a **Corpo plaza man (man)** or **Corpo plaza woman (woman)**, **V (man's body)**, **V (woman's body)**, or **Another record…**, where you type a character record (`Character.…`) and pick its body, man or woman |
| **Spawn** | Puts the character 3 m in front of V, on the ground, facing V. For V it says V is already here |
| **Remove** | Takes the spawned character away |
| **What it shows** | Your words: what the character should do |
| **Model** | Uthana's model and its price a second: **3.0**, **3.0 Lite** or **3.0 Mini** |
| **Length** | How long the clip is, in seconds |
| **Name** | Optional. Left empty, the name comes from your words. A name that's taken gets `_2` |
| **In place** | Keeps the character where they stand: their travel across the floor is taken out, and the rest of the motion, sway and steps included, stays |
| **Upper body only** | Holds the legs still. For a wave, a shrug or a phone call |
| **Play when made** | Plays the clip as soon as it's made. On at first |
| **Generate, $0.50** | Makes the clip. The button shows the price for the model and length you picked. While it works, it shows a spinner, the stage and the time so far, with a progress bar and a line saying what it's doing. The other buttons wait until it ends |
| **Custom animations** | The clips made for this character's body, newest first, with their words. Pick one and **Play**; **Stop** returns the character to standing, or gives V back to you. They stay listed after you close REDcode |

## Try it: your first animation

About $0.50 on your Uthana account.

1. Load a save and stand V somewhere open and flat, such as a plaza.
2. In EDGEanim, pick **Trauma Team medic (man)** and press **Spawn**. The medic appears 3 m in front of V, facing you.
3. In **What it shows**, type `a man stands relaxed, raises his right hand and waves hello, then lowers it`. Leave **Length** at 5 s, and tick **Upper body only**.
4. Press **Generate, $0.50**. The first time, REDnode asks for your Uthana key: allow it.
5. Wait a minute or two while the button steps through its stages. Then the medic waves. The first time a clip plays, the game shows a short T pose first.
6. Under **Custom animations**, your clip is listed with your words. Press **Stop**, then **Play** to see it again.
7. Press **Remove** when you're done.

{% include shot.html caption="A medic waving" src="/assets/shots/redcode/animation-tools-medic-waves.png" alt="The Trauma Team medic standing in front of V on a plaza, his right hand raised in a wave, with the EDGEanim window at the side." shows="In the game, the Trauma Team medic in front of V playing a made wave, with the EDGEanim window beside him." %}

## Try it: an animation for V

About $0.50.

1. Pick **V (woman's body)** or **V (man's body)**, whichever your V has. **Spawn** isn't needed: it says V is already here.
2. In **What it shows**, type `stands relaxed and stretches both arms above the head, then relaxes`, and press **Generate**.
3. When it's made, V plays it. You see it in first person, from V's eyes: V's arms rise into view.
4. Press **Stop**. V is yours again and can walk.

While a clip plays, V is held: no walking, no turning the view with the mouse, and no drawing or firing a weapon. You get it all back when it ends.

A clip you worked on in REDcode can do more:

| In REDcode you | In the game |
|---|---|
| Made an [exit clip](animations.html#how-a-clip-ends) | **Stop** plays it first: V lowers the phone and puts it away, then is yours again |
| Set a part to [loop](animations.html#how-a-clip-ends) | The clip plays once, then that part repeats until you press **Stop** |
| Added a [Camera track](animations.html#where-v-looks) | V's view follows it, such as a look down at a phone |
| Put [an item in V's hand](animations.html#a-phone-in-vs-hand) | V takes it out and puts it away at those moments |

The game won't play an NPC's clip on V, so clips for V are made on V's own skeleton. Pick the body your V has: a clip made for the other body may play oddly.

## Your clips in REDcode

Each clip goes into the project's `source\archive\<mod>\anims\<name>\` folder, as `<name>.anims` with a `<name>.edgefab.json` beside it holding your words.

| With | The clips go into |
|---|---|
| REDcode open on a project | That project. If several REDcode windows have projects, the last one you used. Press the refresh icon after switching |
| REDcode closed | The app's own project, `Documents\REDnode\EDGEanim`. Open it in REDcode later like any project |

In REDcode, open the clip's `.anims` file to see it on a body in 3D, change it on the [timeline](animations.html#the-animation-timeline), or [pack the project](pack-install.html) into a mod. Clips you change in REDcode play changed in the game too, the next time you press **Play**.

## Writing the words

Uthana makes a motion for one body, standing on the ground. Each prompt gets a rule added that feet bear weight and don't float or slide.

| Works well | Doesn't work |
|---|---|
| Gestures: waving, pointing, shrugging, crossing arms | Two people together: hugs, handshakes, fights with a partner |
| Moving on the ground: stepping, turning, dancing, jumping | Floating, flying, climbing |
| Moods: nervous, tired, impatient | Holding or using a specific object (the hands move, but there's no prop) |
| A short order of events: "…then crosses his arms" | Very long chains of actions in a short length |

Say who it is ("a man", "a woman") and give the body a start, such as "stands relaxed". For arm-only motions, tick **Upper body only**, which keeps the legs still.

## Good to know

- **Cost.** Uthana charges about $0.10 a second of motion, on your account, only for a clip it finishes. The button shows the price before you press it.
- **Rights.** Paying Uthana customers own what they make. Uthana may train on what you send and get back.
- **The T pose.** The first time a clip plays on a character, the game shows a short T pose while it loads. Later plays don't.
- **Slopes.** The character is spawned on the ground under the spot in front of V, so slopes are fine.
- **V in first person.** REDnode has no third-person view to watch V yet, so V's clips are seen from V's eyes for now.
- **Clips that move.** A clip plays where the character stands. Walking somewhere isn't supported yet: **In place** keeps them on the spot.
