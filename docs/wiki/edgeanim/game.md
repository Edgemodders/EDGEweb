---
title: "EDGEanim in the game: animations from your words"
nav_title: EDGEanim in the game
section: EDGEanim
order: 10
description: "EDGEanim's app in the game: a small REDnode app where you pick a character or V, say what they should do, and watch them do it in the running game a minute later. Every animation is kept, ready to play again or to pack into a mod."
reviewed: 2027-01-02
---

# EDGE<span class="y">anim</span> in the game

**EDGEanim** in the game is a small app for [REDnode](../rednode/), the in-game half of EDGEanim. You pick a character, spawn them in front of V, type what they should do and press **Generate**. [Uthana](https://uthana.com) makes the motion from your words on the game's own skeleton, and a minute or so later the character plays it in the running game, with no restart. It works for V too.

Every animation you make is kept. You can play it again later, open it in [REDcode's animation view](watching.html), or pack it into a mod.

This page is the **in-game app**. [EDGEanim in VS Code](in-vscode.html) is the small extension that gives animations an icon of their own in VS Code, over REDcode's animation view.

| | EDGEanim in the game | [REDcode's animation view](watching.html) |
|---|---|---|
| **Where** | In the game, over REDnode | In VS Code, also from [EDGEanim's own icon](in-vscode.html) |
| **For** | Trying a motion on a character in the world, at once | Making animations, editing them on the [timeline](timeline.html) and packing them into a mod |
| **Makes animations** | From words, with Uthana | From words, from a `.glb`, or from the game's own animations |
| **Needs** | REDnode, Codeware, REDbridge, an Uthana key | REDcode and REDbridge; an Uthana key only for words |

Both put their animations in the same place, the project open in REDcode, so one made here shows there, and the other way round.

Get it from REDcode's [releases page on GitHub](https://github.com/Edgemodders/REDcode/releases): the newest is [EDGEanim 0.2.0](https://github.com/Edgemodders/REDcode/releases/tag/edgeanim-v0.2.0). Download `EDGEanim-0.2.0.zip` under **Assets**, and see [Install and set up](install.html#edgeanim-in-the-game).

**Status:** 0.2.0, released on 2026-12-17, for game 2.5 (0.1.0 came out on 2026-12-02). Animations for NPCs passed a full test in the game, and animations for V passed theirs. V plays them in first person only for now. New in 0.2.0: **Stop** plays an animation's exit first, a looping part repeats as in REDcode, an animation's camera moves V's view again, V can't draw or aim a weapon or turn the view while one plays, and your custom animations stay listed after REDcode is closed.

> **The word "clip".** The app's window still says **clip** for a whole animation, as REDcode did before 0.10.21. On these pages a clip is one piece on the [timeline](timeline.html). Names in bold below are written as the window shows them.

| On this page | |
|---|---|
| [The window](#the-window) | Every part of it |
| [Try it: your first animation](#try-it-your-first-animation) | Make a medic wave at you |
| [Try it: an animation for V](#try-it-an-animation-for-v) | V waves, seen in first person |
| [Your animations in REDcode](#your-clips-in-redcode) | Where they go, and packing them into a mod |
| [Writing the words](#writing-the-words) | What works and what doesn't |
| [Good to know](#good-to-know) | Cost, rights, T pose, slopes, limits |

## The window

{% include shot.html caption="EDGEanim" shows="The EDGEanim window over the game, with the Trauma Team medic spawned in front of V: the project line, Character, Make a clip with words typed in, and Custom animations listing two animations." %}

| Part | What it does |
|---|---|
| **The project line** | "Clips go into …": the project open in REDcode, with REDcode closed the last REDcode project the app used, or the app's own project in `Documents\REDnode\EDGEanim` if there is none. The refresh icon in the title bar looks again, for example after you open REDcode |
| **Character** | Who to animate: the **Trauma Team medic (man)**, a **Corpo plaza man (man)** or **Corpo plaza woman (woman)**, **V (man's body)**, **V (woman's body)**, or **Another record…**, where you type a character record (`Character.…`) and pick its body, man or woman |
| **Spawn** | Puts the character 3 m in front of V, on the ground, facing V. For V it says V is already here |
| **Remove** | Takes the spawned character away |
| **What it shows** | Your words: what the character should do |
| **Model** | Uthana's model and its price a second: **3.0**, **3.0 Lite** or **3.0 Mini** |
| **Length** | How long the animation is, in seconds |
| **Name** | Optional. Left empty, the name comes from your words. A name that's taken gets `_2` |
| **In place** | Keeps the character where they stand: their travel across the floor is taken out, and the rest of the motion, sway and steps included, stays |
| **Upper body only** | Holds the legs still. For a wave, a shrug or a phone call |
| **Play when made** | Plays the animation as soon as it's made. On at first |
| **Generate, $0.50** | Makes the animation. The button shows the price for the model and length you picked. While it works, it shows a spinner, the stage and the time so far, with a progress bar and a line saying what it's doing. The other buttons wait until it ends |
| **Custom animations** | The animations made for this character's body, newest first, with their words. Pick one and **Play**; **Stop** returns the character to standing, or gives V back to you. They stay listed after you close REDcode |

## Try it: your first animation

About $0.50 on your Uthana account.

1. Load a save and stand V somewhere open and flat, such as a plaza.
2. In EDGEanim, pick **Trauma Team medic (man)** and press **Spawn**. The medic appears 3 m in front of V, facing you.
3. In **What it shows**, type `a man stands relaxed, raises his right hand and waves hello, then lowers it`. Leave **Length** at 5 s, and tick **Upper body only**.
4. Press **Generate, $0.50**. The first time, REDnode asks for your Uthana key: allow it.
5. Wait a minute or two while the button steps through its stages. Then the medic waves. The first time an animation plays, the game shows a short T pose first.
6. Under **Custom animations**, yours is listed with your words. Press **Stop**, then **Play** to see it again.
7. Press **Remove** when you're done.

{% include shot.html caption="A medic waving" shows="In the game, the Trauma Team medic in front of V playing a wave made from words, with the EDGEanim window beside him." %}

## Try it: an animation for V

About $0.50.

1. Pick **V (woman's body)** or **V (man's body)**, whichever your V has. **Spawn** isn't needed: it says V is already here.
2. In **What it shows**, type `stands relaxed and stretches both arms above the head, then relaxes`, and press **Generate**.
3. When it's made, V plays it. You see it in first person, from V's eyes: V's arms rise into view.
4. Press **Stop**. V is yours again and can walk.

While an animation plays, V is held: no walking, no turning the view with the mouse, and no drawing or firing a weapon. You get it all back when it ends.

An animation you worked on in REDcode can do more:

| In REDcode you | In the game |
|---|---|
| Made an [exit animation](editing.html#how-a-clip-ends) | **Stop** plays it first: V lowers the phone and puts it away, then is yours again |
| Set a part to [loop](editing.html#how-a-clip-ends) | The animation plays once, then that part repeats until you press **Stop** |
| Added a [Camera track](vs-eyes.html#where-v-looks) | V's view follows it, such as a look down at a phone |
| Put [an item in V's hand](vs-eyes.html#a-phone-in-vs-hand) | V takes it out and puts it away at those moments |

The game won't play an NPC's animation on V, so animations for V are made on V's own skeleton. Pick the body your V has: one made for the other body may play oddly.

## Your animations in REDcode {#your-clips-in-redcode}

Each animation goes into the project's `source\archive\<mod>\anims\<name>\` folder, as `<name>.anims`. The matching folder under `source\raw` holds a record, `<name>.edgefab.json`, with your words.

| With | The animations go into |
|---|---|
| REDcode open on a project | That project. If several REDcode windows have projects, the last one you used. Press the refresh icon after switching |
| REDcode closed | The last REDcode project the app used. If there is none, the app's own project, `Documents\REDnode\EDGEanim`: open it in REDcode later like any project |

In REDcode, open the `.anims` file to see it on a body in 3D, change it on the [timeline](timeline.html), or [pack the project](../redcode/pack-install.html) into a mod. Animations you change in REDcode play changed in the game too, once you **Apply** the changes and press **Play** in the app again.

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

- **Cost.** Uthana charges about $0.10 a second of motion, on your account, only for an animation it finishes. The button shows the price before you press it.
- **Rights.** Paying Uthana customers own what they make. Uthana may train on what you send and get back.
- **The T pose.** The first time an animation plays on a character, the game shows a short T pose while it loads. Later plays don't.
- **Slopes.** The character is spawned on the ground under the spot in front of V, so slopes are fine.
- **V in first person.** REDnode has no third-person view to watch V yet, so V's animations are seen from V's eyes for now.
- **Animations that move.** An animation plays where the character stands. Walking somewhere isn't supported yet: **In place** keeps them on the spot.
- **The Action Camera.** The app doesn't play an animation's [Action Camera](vs-eyes.html#the-action-camera). Only a pair's script, written by [Make for Game](pairs.html#make-for-game), does.
- **Two people.** The app plays an animation on the character you picked, or on V. A pair made in the Pair tab plays from your mod's script: see [Two people](pairs.html).
