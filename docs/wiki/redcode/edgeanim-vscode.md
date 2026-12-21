---
title: "EDGEanim in VS Code: an icon of its own for animations"
nav_title: EDGEanim in VS Code
section: REDcode
order: 7.3
description: "EDGEanim for VS Code gives animations an icon of their own: start a figure standing still, import a GLB, copy one of the game's animations, or describe a movement; keep it on the Desk while you work, then put it in your mod. Works over REDcode's animation editor."
reviewed: 2026-12-21
---

# EDGE<span class="y">anim</span> in VS Code

EDGEanim is a small extension that gives animations an icon of their own. You start an animation there, keep it on a desk while you work on it, and put it in your mod when it's ready. The editor it opens is [REDcode's animation view](animations.html), so everything on that page works here too.

Two things share the name. This page is the **VS Code extension**. [EDGEanim in the game](edgeanim.html) is a small REDnode app that makes and plays animations while you play.

| On this page | |
|---|---|
| [Install](#install) | One extension, and REDcode comes with it |
| [The five views](#the-five-views) | Create, Desk, Project, Library, Animations |
| [Try it: raise a hand](#try-it-raise-a-hand) | Your first animation, in five minutes |
| [Try it: change one of the game's](#try-it-change-one-of-the-games) | A copy of your own to work on |
| [Try it: two people](#try-it-two-people) | Put someone beside your figure |
| [Good to know](#good-to-know) | What it costs, what it needs |

## Install

In VS Code, open the Extensions view (**Ctrl+Shift+X**), search for **EDGEanim for Cyberpunk 2077** and press **Install**. It brings [REDcode](install.html) with it, 0.10.20 or later. The first time, REDcode asks for your game folder and offers to install REDbridge.

Then click the EDGEanim icon in the activity bar: a small figure, waving.

## The five views

{% include shot.html caption="EDGEanim's views" src="/assets/shots/redcode/edgeanim-views.webp" alt="EDGEanim's sidebar: Create with the body, length, name and New, and Describe it under it; the Desk with new_animation, not applied; Project with two animations that go together; and Animations filtered to guitar." shows="EDGEanim's sidebar with Create, Desk, Project, Library and Animations." %}

| View | What it holds |
|---|---|
| **Create** | Pick who it's for and how long, and press **New** for a figure standing still. Or describe a movement under it and press **Make** |
| **Desk** | What you're working on, outside any mod, kept when you close VS Code. Its title has **Import a GLB** |
| **Project** | Every animation in the mod you have open, the last changed first. Two that go together name each other |
| **Library** | The animations in your [EDGE Library](../library.html), ready to use again in any mod |
| **Animations** | The game's own animation files, 14,016 of them, by folder |

Every view but Create has a funnel, **Filter...**, on its title (since 0.1.1). It narrows the list to the animations with every word you type in their name, folder or who they're for, in any order, and stays on until **Clear the Filter**. The line above the list says `Filter: "..."` while it's on, and an empty list says the filter emptied it. Folders you had open are open again when you clear it. From anywhere, the Command Palette has **EDGEanim: Filter the Desk...**, **Filter the Project...**, **Filter the Library...** and **Filter Animations...**.

Animations from someone else's [Library](../library.html) item are safe to bring in: since 0.1.1, an animation's name comes from its file name, and nothing it carries can place or remove files outside the Desk or your project.

A dot beside an animation means it has changes you haven't applied yet.

Point at a row for its buttons:

| Where | Buttons |
|---|---|
| Desk | **Add to Project**, **Add to Library**, **Remove** (to the Recycle Bin) |
| Project | **Add to Library** |
| Library | **Add to Project**, **Edit on the Desk** |
| Animations | **Edit a Copy on the Desk** |

The Desk keeps its copy after **Add to Project**, so you can go on there and add it again.

## Try it: raise a hand

{% include shot.html caption="A hand moved on the timeline" src="/assets/shots/redcode/edgeanim-pose.webp" alt="The animation editor on new_animation: a man with his left hand raised, the hand's arrows in the 3D view, and a block named LeftHand on the timeline's first track with a blend after it." shows="A figure with a hand raised by its arrows, and the move as a block on the timeline." %}

1. In **Create**, leave **For** on Man (average) and press **New**. In a few seconds `new_animation` is on the Desk, and the editor opens on a man standing still.
2. Press **Stop** under the view, then drag the bar to about 2 seconds.
3. Move the mouse over his hand. The part under it lights up with its name. Click it, and arrows appear.
4. Drag the green arrow up. The arm follows the hand, and a block appears on the timeline.
5. Press **Play**. He raises his hand, holds it, and lowers it.
6. Press **Apply**. The dot on the Desk goes away.
7. With a [project](projects.html) open, point at the animation on the Desk and press **Add to Project**.

The block can be moved, stretched and blended: see [the Animation Timeline](animations.html#the-animation-timeline).

## Try it: change one of the game's

{% include shot.html caption="The game's own animations" src="/assets/shots/redcode/edgeanim-game-animations.webp" alt="The Animations view filtered to guitar, 17 of 14,016 files, and the editor playing a man who sits on a barstool with a guitar, with Edit a Copy in the toolbar." shows="The Animations view filtered, with one of the game's animations playing." %}

1. Click the funnel in the title of **Animations**, type `guitar generic_male_average` and press Enter.
2. Click `generic_male_average__sit_barstool__2h_guitar__01`. He plays, without the guitar: props aren't part of an animation.
3. Press **Edit a Copy** above the view. The copy opens from the Desk with a timeline, and the game's own stays as it was.

## Try it: two people

{% include shot.html caption="Two people on one timeline" src="/assets/shots/redcode/edgeanim-two-people.webp" alt="Two figures in a fight, one kicking, with the Pair tab open: who leads, where the other stands by metres and degrees, and both on one timeline with the Action Camera's keys." shows="Two figures in a fight with the Pair tab open." %}

1. Open your animation, and click the **Pair** tab beside the 3D view.
2. Press **Add a Person** and pick someone. They stand in front of your figure.
3. Press **Move** and drag them over the floor, or type **Ahead** and **Side** in metres. **Turn** faces them another way.
4. Click their part of the timeline to pose them. Both play on one clock.

To play it in the game, put both in your project and press **Make for Game** in the Pair tab. It writes the files and a script your mod calls. That needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) in the game.

## Good to know

- **Free, except words.** Posing, the game's animations, GLB files, pairs and packing cost nothing. **Make** from a description uses [Uthana](https://uthana.com) with a key of your own, and it says its price before you press it. See [Making a clip](animations.html#making-a-clip).
- **Files on disk:** the Desk is a folder of its own, `%LOCALAPPDATA%\EDGEanim\desk`. Uninstalling the extension leaves it there.
- **An older REDcode:** Create says so when REDcode is older than 0.10.20. Update it in the Extensions view.
- **Into the game:** use **Pack and Play** in REDcode's Project view, as for any mod. See [Pack and install](pack-install.html).
