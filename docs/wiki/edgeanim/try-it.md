---
title: "Try it: walkthroughs"
nav_title: "Try it: walkthroughs"
section: EDGEanim
order: 2
description: "Short EDGEanim walkthroughs: raise a hand on a figure standing still, change a copy of one of the game's animations, put two people together, make an animation from words, stop a foot sliding, make a fist, and lay a game animation on a hand."
reviewed: 2027-01-02
---

# Try it: <span class="y">walkthroughs</span>

Short walkthroughs, each a few minutes. The first three start in [EDGEanim in VS Code](in-vscode.html); the rest start from an animation you made, open in its tab. You need EDGEanim [installed](install.html), and a [project](../redcode/projects.html) open for anything you put in your mod.

| Walkthrough | Costs |
|---|---|
| [Try it: raise a hand](#try-it-raise-a-hand) | Nothing |
| [Try it: change one of the game's](#try-it-change-one-of-the-games) | Nothing |
| [Try it: two people](#try-it-two-people) | Nothing; Codeware in the game to play it there |
| [Make your first animation from words](#make-your-first-clip) | About $0.50 of Uthana credit |
| [Stop a foot sliding](#stop-a-foot-sliding) | Nothing |
| [Raise a hand on the timeline](#raise-a-hand-on-the-timeline) | Nothing |
| [Make a fist](#make-a-fist) | Nothing |
| [Lay a game animation on a hand](#lay-a-game-clip-on-a-hand) | Nothing |

More walkthroughs sit with what they show:

| Walkthrough | On the page |
|---|---|
| Root motion and a synced set: the Trauma Team's landing | [The animation view](watching.html#the-animation-view) and [Synced sets](watching.html#synced-sets) |
| Press the same button in several animations | [The Animation Timeline](timeline.html#try-it-press-the-same-button-in-several-animations) |
| V glances down, keyed by itself | [V's eyes and V's hands](vs-eyes.html#try-it-v-glances-down) |
| V looks at a phone | [A phone in V's hand](vs-eyes.html#a-phone-in-vs-hand) |
| A punch that lands on the other person's chest | [Two people](pairs.html#try-it-a-punch-that-lands) |
| A handshake in the game | [Try it: a handshake in the game](pairs.html#try-it-a-handshake-in-the-game) |
| A medic waves at you, and an animation for V, in the game | [EDGEanim in the game](game.html#try-it-your-first-animation) |

## Try it: raise a hand

{% include shot.html caption="A hand moved on the timeline" src="/assets/shots/redcode/edgeanim-pose.webp" alt="The animation editor on new_animation: a man with his left hand raised, the hand's arrows in the 3D view, and a clip named LeftHand on the timeline's first track with a blend after it." shows="A figure with a hand raised by its arrows, and the move as a clip on the timeline." %}

1. In **Create**, leave **For** on Man (average) and press **New**. In a few seconds `new_animation` is on the Desk, and the editor opens on a man standing still.
2. Press **Stop** under the view, then drag the bar to about 2 seconds.
3. Move the mouse over his hand. The part under it lights up with its name. Click it, and arrows appear.
4. Drag the green arrow up. The arm follows the hand, and a clip appears on the timeline.
5. Press **Play**. He raises his hand, holds it, and lowers it.
6. Press **Apply**, or **Ctrl+S**. The dot on the Desk goes away.
7. With a [project](../redcode/projects.html) open, point at the animation on the Desk and press **Add to Project**.

The clip can be moved, stretched and blended: see [the Animation Timeline](timeline.html).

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
4. Click their name on the timeline to open their animation in its own tab, and pose them there. Both play on one clock.

To play it in the game, put both in your project and press **Make for Game** in the Pair tab. It writes the files and a script your mod calls. That needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780) in the game.

## On an animation you made {#on-a-made-clip}

Each starts from an animation you made, open in its tab. If you don't have one yet, do the first, or [raise a hand](#try-it-raise-a-hand) above, which costs nothing.

### Make your first animation from words {#make-your-first-clip}

About $0.50 of Uthana credit.

1. Open a project. In Game Assets, filter for `stand__2h_on_sides` and open `generic_male_average__stand__2h_on_sides__01.anims`.
2. Click the **Make** tab. Type `a man stands relaxed, then crosses his arms and taps his right foot`.
3. Leave **For** on Man (average) and **New Animation** picked, and press **Generate, $0.50**.
4. In a minute or two, the new animation opens in its own tab and plays. The Project view shows its set under `anims`.

### Stop a foot sliding

1. On your animation, click the **Edit** tab. Under **Feet**, a lit **Pin** marks a foot that slides more than 1 cm.
2. Press **Pin All Sliding**, then **Apply**.
3. The Feet now read near 0 cm, and the feet stay put when it plays.

### Raise a hand on the timeline

1. Stop the animation at about 2 s.
2. Click the right wrist in the view. **Move** is lit in the corner.
3. Drag the green arrow up. The hand rises and the arm bends after it. A **RightHand** move appears on the timeline around the time marker, with a blend after it.
4. Press **Play**: the hand rises into the key, holds, and blends back into the motion.
5. Click **Turn** in the corner and drag a ring to turn the hand at the same moment.
6. Press **Apply**.

### Make a fist

1. Put the time marker where the hand should close.
2. Click the right wrist to grab it.
3. Under **Pose** in the view's corner, pick **Fist** and drag **Amount** to the right. The hand closes as the game's own fist does, as one move on all its finger bones.
4. To bend one finger only, grab a finger joint and drag **Curl**.
5. Press **Apply**.

### Lay a game animation on a hand {#lay-a-game-clip-on-a-hand}

1. In **Add…**, pick **A Game Animation…**. The first time, press **Read Animations** and wait about two minutes.
2. Type `fists`. Pick one of the photo mode poses, such as `idle__fists`, which hold a hand pose in a single frame.
3. Press **Add**. It lands at the time marker, on a new track.
4. In the bar, set **On** to the right hand, so only the hand takes the pose.
5. Drag the clip's edges to hold the pose as long as you want, and click a red jump tick to blend into it.
6. Press **Apply**.
