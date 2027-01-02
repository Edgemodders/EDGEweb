---
title: "Two people: the Pair tab"
nav_title: Two people
section: EDGEanim
order: 9
description: "Two people in one move: add a person, place them, hold a hand on the other's body while both move, land a punch on the exact spot, marks your script hears, other builds such as the big man, and Make for Game, which writes files a mod plays with one line of script."
reviewed: 2027-01-02
---

# Two people: the Pair <span class="y">tab</span>

A handshake, a throw, a counter: two people who move together. Each has an animation of their own, both play on one clock in the view, and **Make for Game** writes them as files a mod plays with one line of script.

The **Pair** tab is on every animation you made. A pair needs one of the two to be V for the game, since the game plays such a move from V's side.

## Adding a person

Press **Add a Person**. A list asks who stands with this animation:

| In the list | You get |
|---|---|
| **Standing still, to edit**: Man (average), Woman (average), Big man, V (man), V (woman) | A new animation of that person standing still, as long as this one. REDcode asks its name, `<animation>_partner` at first |
| **An animation of this project** | Another animation you made in the project that isn't in a pair yet |

The second person appears in the view, and their tracks show under this animation's on the timeline. The Pair tab lists both people.

- **Who leads.** V, when only one of them is V; otherwise the animation that was open. The other person is placed from the leader. **Swap Lead** turns it round, for a move done to V. Nobody moves in the view.
- **Two lengths.** The open animation's length is the clock. A shorter partner holds their last pose; the tab says when the partner is longer.
- **Saved as you go.** The pair is kept in the project as `source\raw\<mod>\pairs\<pair>.pair.json`, beside the two animations. Every change in the tab is kept at once.

## Placing them

Under the heading with the second person's name and **place**, such as **handshake_man's place**, four numbers say where they stand from the leader:

| Box | What it is |
|---|---|
| **Ahead** | Metres in front of the leader; below zero, behind |
| **Side** | Metres to the leader's right; below zero, to their left |
| **Up** | Metres above the leader's floor |
| **Facing** | Degrees turned from the way the leader faces: 180 faces them, 0 looks the same way |

Or press **Move** and drag the person over the floor in the view, or **Turn** and drag the ring at their feet. **Undo** and **Redo** in the tab (or Ctrl+Z and Ctrl+Y after a click in the tab) take back the place, a hold, a mark or the end.

## Editing both

Each person is edited in their own animation's tab. Press **Edit** beside the other person's name, double-click them in the view, or click their name on the timeline. Their animation opens seen from the same place, at the same moment. Steps you haven't applied yet in one tab show on that person in the other a moment later.

### Copy a place from the other person

Click the other person once, and the box in the view's corner names the bone and the person, such as `Spine3 · handshake_man`, with its [position in numbers](timeline.html#a-bones-position-in-numbers). You can read it and press **Copy Position**. Then click a hand of your own person and press **Paste Position**: the hand goes to that spot at the time marker.

- A click on a chest, a shoulder or a face copies the very spot of skin. An open hand lies flat on it, a fist touches it with its knuckles.
- A position copied in one person's tab lands on the same spot in the other's tab, though each counts from its own person's start.
- It is the spot at that moment. When the other person moves away, the hand doesn't follow. For a hand that stays on a moving body, use [Hold Together](#hold-together).
- While a hold of the Pair tab has a hand, you can't move that hand by dragging or pasting. The line under the view says so: change the hold instead.

### Try it: a punch that lands

V's fist should touch the other person's chest at the moment of the hit. Start from a pair with V, standing about a metre apart and facing each other.

1. In V's tab, put the time marker where the punch should land, such as 1.00 s.
2. Click V's right hand near the wrist, so the box says `RightHand`. Under **Pose** pick **Fist** and drag **Amount** to the right.
3. Click the other person's chest, on the spot to hit, and press **Copy Position**.
4. Click V's right hand again and press **Paste Position**. The fist goes to the chest, with its knuckles on the spot.
5. If the line under the view says it stops some centimetres away, V's arm is too short. Click V's hips, press **Move** and drag them toward the other person. The hand keeps to its spot, so stop when it touches. The feet come along with the hips: to keep a foot planted, press [Hold Here](timeline.html#hold-here) on it first. Or make **Ahead** smaller in the Pair tab, then copy and paste the spot again.
6. The move starts a second before the hit. Drag its left edge closer to the marker for a faster punch.
7. Double-click the other person. In their tab, a moment after the hit, click their chest and turn it back with **Turn**, so they take the punch. That move starts a second earlier too: drag its left edge to the moment of the hit, so they don't move before it.
8. Back in V's tab, open the **Pair** tab, type `hit` and press **Add Mark** at the moment of the hit. Your mod's script does the damage there: see [Marks](#marks).
9. Press **Apply** in both tabs, then [Make for Game](#make-for-game).

With **4 Views** you see the fist come in from the front and the side at once. See [Two or four views at once](watching.html#two-or-four-views-at-once).

{% include shot.html caption="A punch that lands" shows="A pair in the animation view at the moment of a punch, with 4 Views: V's fist on the other person's chest in the main view with the yellow border, and Eyes, Front and Side in the other three. In the main view's corner, V's RightHand is grabbed, with X, Y and Z, Copy Position, Paste Position and Hold Here. The Pair tab is open with a hit mark." %}

## Hold Together

Two animations made apart miss each other's hands by a few centimetres. **Hold Together** keeps a hand of either person on a place of the other's body while both move.

1. In **Whose hand holds**, pick the person and the hand, such as `handshake_v: right hand`.
2. In the list beside it, pick the place on the other person: shoulder (top or front), upper arm, forearm, wrist, side or back of the neck, waist, chest, belly, upper or lower back, palm, or a place on the head. Each is found on that body's own skin. Or pick **Click on the body…** and click anywhere on them.
3. Put the time marker where the hand should arrive and press **Hold**. It holds for a second from there.

Each hold gets a row:

| In the row | Does |
|---|---|
| **From**, **To** | Seconds: when the palm is on its place |
| **Blend** | Seconds to get there before, and to come away after |
| **Palm flat** | The palm lies flat on the body. Off, the hand keeps the turn its animation gives it |
| **Twist** | Turns the hand on the spot, so the fingers point another way |
| **×** | Lets go: takes the hold out |
| The name | Click it to go to the hold's start |

Several holds can run at once, from either person, and two arms that hold each other are worked out together. When an arm can't reach, the row says by how many centimetres and when: stand them closer, or shorten the hold. A bar for each hold shows on the timeline under the other person's tracks.

The holds live in the pair, not in an animation, and the view works them out live. **Make for Game** writes them into both animations, so neither goes stale when you change the other.

**End as It Began** brings both animations back to their first pose over their last 0.4 s, V's camera too. A paired move in the game has no blend at its end, so without it V's view jumps when the animation stops somewhere else. Make for Game warns when V's animation doesn't end on its first pose.

Three ways to keep a hand in place, and when to use which:

| Use | For |
|---|---|
| **Hold Together** | A hand on the other person's body, while both move |
| [Hold Here](timeline.html#hold-here) | A hand or a foot on one spot in the room, such as a button or the floor |
| [Paste Position](#copy-a-place-from-the-other-person) | A hand that touches a spot at one moment, such as a punch |

## Marks

A **mark** is a name and a moment, such as `hit`, `grab` or `release`. Type a name and press **Add Mark** (or Enter) to put one at the time marker; an empty box adds `hit`. Each mark has a row to rename it, change its time (**At**), go there (**Go**) or take it out (**×**). They show as flags on the timeline.

In the game, your mod's script is told each mark as the move reaches it, and `end` when it's over: see [Make for Game](#make-for-game). A change of marks changes the script, so the game has to be started again to see it.

## Other builds: Add a Body

The same move with someone of another build. Under **With**, press **Add a Body** and pick a man, a woman or a big man. REDcode makes an animation for that body from the other person's: the feet stand where they stood, the arms, legs and head point the way they pointed, and the fingers curl the same, with the new body's own bone lengths and height. The place, the holds, End as It Began and the marks come along.

- The list beside **Add a Body** picks which body the view shows.
- From then on, each body has its own place, holds and marks, for small fixes. V's animation is shared: a change to it is in the move with everyone. A hold marked by a click keeps its distance from the bone, so look at it on the new body.
- When the first person's animation is applied again, the tab says which body is behind. **Match** fits the new motion to it, and that body's own changes are kept and done again on top. If that animation was changed in Blender, Match asks first, since the Blender work is lost.
- Apply the first person's animation before **Add a Body**, so the new body moves the same.

## Taking a pair apart

**Take Apart** asks first, then forgets where the two stand from each other: it deletes the pair's `.pair.json`, and its files for the game if it was made for the game. Both animations stay in the project. The same move on its other bodies stays.

## Make for Game

**Make for Game**, at the bottom of the Pair tab, writes the pair into your project as files a mod plays. Nothing of the game is replaced.

- The pair must be in your open project. A pair on EDGEanim's Desk goes in with **Add to Project** first.
- It takes the animations as applied, and refuses while either has changes not applied: **Apply** or **Revert** them first.
- It makes every body of the pair at once. The tab then says **Made**, or **Changed since it was made** when an animation or the place changes later.
- A message says what was made, with any warnings, and offers **Pack and Install** and **Open Script**.

| Written | What it is |
|---|---|
| `source\archive\<mod>\pairs\<pair>\` | The two animations and two workspots, V's and the other person's. Each body of the pair gets a folder of its own |
| `source\archive\<mod>\pairs\<mod>.es` | The mod's own list of pairs, one entry each |
| `source\archive\<mod>\pairs\camera.ent` | Only when V's animation has an [Action Camera](vs-eyes.html#the-action-camera) |
| `source\resources\r6\scripts\<Mod>\<Mod>Pairs.reds` | The script your mod calls. Written again each time, so keep your own code in another file |
| `<Mod>PairsTry.reds`, beside it | A trial key, below |

Playing it in the game needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780). REDnode isn't needed.

**The one line.** In your mod's own redscript, with a mod named MyMod and a pair named `handshake_v`:

```swift
import MyMod.Pairs.*

let why: String = MyModPairSystem.Get(game).Play(n"handshake_v", target);
```

`target` is the other person (an `NPCPuppet`) near V. An empty answer means it started; otherwise it says why not, in words, such as "the other person is down". The script checks the person's build and plays the animation made for it: `ManAverage`, `WomanAverage` or `ManBig`. V as a man and V as a woman both play the same animation.

**The marks.** In a file of your own:

```swift
import MyMod.Pairs.*

@addMethod(PlayerPuppet)
protected cb func OnMyModPair(evt: ref<MyModPairMark>) -> Bool {
  if Equals(evt.mark, n"hit") {
    // evt.pair is the move, evt.target the other person: do the damage, play the sound
  }
}
```

**The camera.** With an Action Camera on V's animation, the view leaves V's eyes and comes back as it does in the **Action** view, and V's body is shown whole while the view is outside. `Play(pair, target, true)` keeps the pair in first person instead. `StopCamera()` ends the camera early and gives V their eyes back (not tried in the game yet). On ground that moves, such as a lift, the camera stays where V was. When only the other person's animation has an Action Camera, Make for Game says so: it's V's animation that counts.

**The trial key.** `<Mod>PairsTry.reds` plays the pair made last: look at someone within 4 m and press `/` (slash). Each mark shows at the top of the screen as it comes. Delete the file before you share the mod; REDcode doesn't make it again once it's gone.

Tested in the game by REDcode's developer: two people holding each other's shoulders, marks, a big man and a moving Action Camera.

{% include shot.html caption="The Pair tab" src="/assets/shots/redcode/animations-the-pair-tab.png" alt="An animation for V with an average woman facing V in the 3D view, a hand of each on the other's shoulder, and the Pair tab open: the two animations' names with Edit on the second, With and Add a Body, the second person's place (Ahead 0.5 m, Side 0, Up 0, Facing 180), Move, Turn, Undo and Redo, Swap Lead and Take Apart, and Hold Together with one hold's row." %}

## Try it: a handshake in the game

You need a project open, an animation you made for V, and Codeware in the game. Making an animation from words costs Uthana credit; **Make for V** on a game animation, or **New** in [EDGEanim](in-vscode.html), costs nothing.

1. Open your animation for V. Click the **Pair** tab and press **Add a Person**.
2. Under **Standing still, to edit**, pick **Man (average)** and press Enter to keep the name. In a few seconds he stands in front of V.
3. Set **Ahead** to `0.9` and **Facing** to `180`, so he faces V a little less than a metre away.
4. Press **Edit** beside his name. In his tab, at about 1 s, click his right hand, press **Move** and drag its arrows forward to meet V's. Press **Apply**, and go back to V's tab.
5. Pose V's right hand forward the same way, and press **Apply**.
6. In the Pair tab, pick `<V's animation>: right hand` and the place **right palm**. Put the time marker where the hands meet and press **Hold**. Do the same for his right hand on V's right palm.
7. Tick **End as It Began**. Type `shake` and press **Add Mark** where the hands meet.
8. Press **Make for Game**, then **Pack and Install** in the message.
9. Start the game, load a save in first person with no weapon in hand, look at a man of average build within 4 m and press `/`. They shake hands, and the pair's name with `shake` shows at the top of the screen. Afterwards V can walk again.
