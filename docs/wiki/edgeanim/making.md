---
title: "Making and keeping animations"
nav_title: Making animations
section: EDGEanim
order: 5
description: "Make a new animation in REDcode's animation view: from words with Uthana, from a GLB, or from one of the game's, for an average man or woman, a big man or V; then keep it in the EDGE Library, pack it into a mod or play it in the game."
reviewed: 2027-01-02
---

# Making and keeping <span class="y">animations</span>

You can start an animation in [EDGEanim's Create view](in-vscode.html#the-five-views) (a figure standing still, or a description), or in the **Make** tab of the [animation view](watching.html), described here. Both make the same kind of animation, ready to [edit](editing.html).

| On this page | |
|---|---|
| [Making an animation](#making-a-clip) | From words with Uthana, or from a GLB, for an NPC, a big man or V |
| [Keeping an animation](#keeping-a-clip) | The EDGE Library, packing, the game |

## Making an animation {#making-a-clip}

You can make a new animation from words, with [Uthana](../glossary.html#uthana), an AI service that turns a sentence into motion. It lands straight on the game's own skeleton, ready to play. Uthana is paid, with your own key: you set it once in the [Keys view](../redcode/settings.html#the-keys-view).

The **Make** tab works on a man's, a woman's or a big man's animations, or V's, with a project open; otherwise it says why. It was called **Clip** before REDcode 0.10.21. Under the heading **Make an Animation**, the animation picked in the list shows in yellow.

| In the panel | Does |
|---|---|
| The words | What the animation shows, such as "a man stands relaxed, then crosses his arms and taps his right foot" |
| Model | Uthana's model and its price: 3.0 and 3.0 Lite at $0.10 a second, 3.0 Mini at $0.075 |
| Length | 4 to 10 seconds with the model 3.0, 5 to 10 with 3.0 Lite and 3.0 Mini; 5 at first |
| **In place** | No travel across the floor. On at first, because the game plays such animations where the character stands. The hips and feet still move as Uthana made them, so a dance or a shift of weight doesn't slide the feet |
| **Upper body only** | Holds the legs still, for arm motions such as a wave or a phone call |
| **As written** | Sends your words as they are. Off, Uthana first rewrites them into a description of the motion |
| **New Animation**, **Replace Animation** | A new animation in your project, or one that takes the place of the animation picked in the list |
| **For** | Who a new animation is for: **Man (average)**, **Woman (average)**, **Big man**, **V (man)** or **V (woman)**. It starts on the open file's own rig, and is greyed for Replace Animation, which stays on the file's rig |
| Name | The new animation's name: small letters, digits and `_`. Left empty, it's made from your words |

**Generate** shows the price on its button, such as **Generate, $0.50**, and makes the animation with Uthana. You're charged only when it finishes. **From a GLB…**, beside it, does the same with an animation already on the game's rig, from Blender say, and costs nothing.

While an animation is made, the panel's inputs are off and the button shows a spinner, the stage and the time so far. A bar steps through the stages, and a notification follows them. It takes a minute or two. The new animation then opens in its own tab, playing on its body, with the Make tab showing the words and how it was made, ready to make it again.

| You chose | You get |
|---|---|
| **New Animation** | The animation in a set of its own, `<mod name>\anims\<name>\<name>.anims` under Archive. Under Raw, in the same folder: the animation as a `.glb`, the motion as Uthana sent it (`.source.glb`), and a record, `<name>.edgefab.json`, that [EDGEdirector](../edgedirector/) and [EDGEfab](../edgefab/) read |
| **Replace Animation** | A copy of the game's whole set in your project, with your animation in place of the one you picked. The game plays yours wherever it played that one |

- **Animations for V.** The game won't play an NPC's animation on V, so **For: V (man)** or **V (woman)** puts it on V's own skeleton. It's made from the same Uthana motion, with V's hand and foot targets and first-person camera worked out from the body, and shows on V's body. To play it on V in the game, use [EDGEanim](game.html#try-it-an-animation-for-v).
- A name that's taken gets `_2`. If you type the name of an animation you made before, REDcode asks first, before anything is paid: **Make It Again** (it keeps its id) or **Keep Both**.
- Every new animation faces the way the game's own do, and Uthana is asked for feet that stay on the ground. A foot that still slides a little can be pinned in [Edit](editing.html#editing-a-made-clip).
- **Make for V**, in the view's bar on a game animation, makes a new one for V from the game's own, with no AI service and no cost. See [Workspots](watching.html#workspots).
- The same is in the Command Palette: **Generate an Animation from Words**, **Add an Animation from GLB** (also in the Project view's right-click menu on a `.glb`) and **Replace a Game Animation**.

{% include shot.html caption="The Make panel" src="/assets/shots/redcode/animations-make.png" alt="The animation view with the Make panel open: the picked animation's name in yellow, a sentence typed in, the model and length lists, In place, Upper body only and As written, the choice between a new one and a replacement, the For list and the Name box, and the Generate, $0.50 and From a GLB buttons." shows="An animation view with the Make tab open: the words typed in, the model and length, In place, Upper body only and As written, New Animation and Replace Animation, For and Name, and the Generate, $0.50 and From a GLB buttons." %}

## Keeping an animation {#keeping-a-clip}

| To | Do |
|---|---|
| Use it in another project, or in EDGEdirector | Right-click the animation's `.anims` or its record in the Project view, **Add to Library**. It becomes one animation item in the [EDGE Library](../library.html). The same animation again offers **Update It**, and **Add to Project** from the Library brings it back, ready to edit |
| Put it in a mod | [Pack the project](../redcode/pack-install.html). A replaced animation plays wherever the game played the one it replaced. A new animation needs something to play it, such as a scene in [EDGEdirector](../edgedirector/) or [EDGEanim](game.html) |
| Play two people together from your mod's script | [Make for Game](pairs.html#make-for-game) in the Pair tab, then pack |
| See it in the game now | With [EDGEanim](game.html) running, pick it under **Custom animations** and press **Play**. It packs and swaps the project in first |

The game gets an animation as you last **applied** it. When one in your project has changes waiting, **Pack and Play** and **Pack and Install** ask: **Apply First** puts the changes in and packs, **Pack Without Them** packs what you applied before. **Pack** by itself doesn't ask.

Assistants can do all of this too, through REDcode's MCP server: make an animation (for the big man too), read its steps and edit them. See [Assistants and MCP](../redcode/assistants.html).
