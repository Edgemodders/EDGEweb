---
title: "Two people: the Pair tab"
nav_title: Two people
section: EDGEanim
order: 9
description: "Two people in one animation: add a person, place them, hold a hand on the other's body while both move, marks your script hears, other builds such as the big man, and Make for Game, which writes files a mod plays with one line of script."
reviewed: 2026-12-22
---

# Two people: the Pair <span class="y">tab</span>

A handshake, a throw, a counter: two people who move together. Each has a clip of their own, both play on one clock in the view, and **Make for Game** writes them as files a mod plays with one line of script.

The **Pair** tab is on every made clip. A pair needs one of the two to be V for the game, since the game plays such a move from V's side.

## Adding a person

Press **Add a Person**. A list asks who stands with this clip:

| In the list | You get |
|---|---|
| **Standing still, to edit**: Man (average), Woman (average), Big man, V (man), V (woman) | A new clip of that person standing still, as long as this one. REDcode asks its name, `<clip>_partner` at first |
| **A clip of this project** | Another made clip of the project that isn't in a pair yet |

The second person appears in the view, and their tracks show under this clip's on the timeline. The Pair tab lists both people.

- **Who leads.** V, when only one of them is V; otherwise the clip that was open. The other person is placed from the leader. **Swap Lead** turns it round, for a move done to V. Nobody moves in the view.
- **Two lengths.** The open clip's length is the clock. A shorter partner holds their last pose; the tab says when the partner is longer.
- **Saved as you go.** The pair is kept in the project as `source\raw\<mod>\pairs\<pair>.pair.json`, beside the two clips. Every change in the tab is kept at once.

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

Each person is edited in their own clip's tab. Press **Edit** beside the other person's name, double-click them in the view, or click their name on the timeline. Their clip opens seen from the same place, at the same moment. Steps you haven't applied yet in one tab show on that person in the other a moment later.

## Hold Together

Two clips made apart miss each other's hands by a few centimetres. **Hold Together** keeps a hand of either person on a place of the other's body while both move.

1. In **Whose hand holds**, pick the person and the hand, such as `handshake_v: right hand`.
2. In the list beside it, pick the place on the other person: shoulder (top or front), upper arm, forearm, wrist, side or back of the neck, waist, chest, belly, upper or lower back, palm, or a place on the head. Each is found on that body's own skin. Or pick **Click on the body…** and click anywhere on them.
3. Put the time marker where the hand should arrive and press **Hold**. It holds for a second from there.

Each hold gets a row:

| In the row | Does |
|---|---|
| **From**, **To** | Seconds: when the palm is on its place |
| **Blend** | Seconds to get there before, and to come away after |
| **Palm flat** | The palm lies flat on the body. Off, the hand keeps the turn its clip gives it |
| **Twist** | Turns the hand on the spot, so the fingers point another way |
| **×** | Lets go: takes the hold out |
| The name | Click it to go to the hold's start |

Several holds can run at once, from either person, and two arms that hold each other are worked out together. When an arm can't reach, the row says by how many centimetres and when: stand them closer, or shorten the hold. A bar for each hold shows on the timeline under the other person's tracks.

The holds live in the pair, not in a clip, and the view works them out live. **Make for Game** writes them into both clips, so neither clip goes stale when you change the other.

**End as It Began** brings both clips back to their first pose over their last 0.4 s, V's camera too. A paired move in the game has no blend at its end, so without it V's view jumps when the clip stops somewhere else. Make for Game warns when V's clip doesn't end on its first pose.

## Marks

A **mark** is a name and a moment, such as `hit`, `grab` or `release`. Type a name and press **Add Mark** (or Enter) to put one at the time marker; an empty box adds `hit`. Each mark has a row to rename it, change its time (**At**), go there (**Go**) or take it out (**×**). They show as flags on the timeline.

In the game, your mod's script is told each mark as the move reaches it, and `end` when it's over: see [Make for Game](#make-for-game). A change of marks changes the script, so the game has to be started again to see it.

## Other builds: Add a Body

The same move with someone of another build. Under **With**, press **Add a Body** and pick a man, a woman or a big man. REDcode makes a clip for that body from the other person's: the feet stand where they stood, the arms, legs and head point the way they pointed, and the fingers curl the same, with the new body's own bone lengths and height. The place, the holds, End as It Began and the marks come along.

- The list beside **Add a Body** picks which body the view shows.
- From then on, each body has its own place, holds and marks, for small fixes. V's clip is shared: a change to it is in the move with everyone. A hold marked by a click keeps its distance from the bone, so look at it on the new body.
- When the first person's clip is applied again, the tab says which body is behind. **Match** fits the new motion to it, and that body's own changes are kept and done again on top. If that clip was changed in Blender, Match asks first, since the Blender work is lost.
- Apply the first person's clip before **Add a Body**, so the new body moves the same.

## Taking a pair apart

**Take Apart** asks first, then forgets where the two stand from each other: it deletes the pair's `.pair.json`, and its files for the game if it was made for the game. Both clips stay in the project. The same move on its other bodies stays.

## Make for Game

**Make for Game**, at the bottom of the Pair tab, writes the pair into your project as files a mod plays. Nothing of the game is replaced.

- The pair must be in your open project. A pair on EDGEanim's Desk goes in with **Add to Project** first.
- It takes the clips as applied, and refuses while either has changes not applied: **Apply** or **Revert** them first.
- It makes every body of the pair at once. The tab then says **Made**, or **Changed since it was made** when a clip or the place changes later.
- A message says what was made, with any warnings, and offers **Pack and Install** and **Open Script**.

| Written | What it is |
|---|---|
| `source\archive\<mod>\pairs\<pair>\` | The two clips and two workspots, V's and the other person's. Each body of the pair gets a folder of its own |
| `source\archive\<mod>\pairs\<mod>.es` | The mod's own list of pairs, one entry each |
| `source\archive\<mod>\pairs\camera.ent` | Only when V's clip has an [Action Camera](vs-eyes.html#the-action-camera) |
| `source\resources\r6\scripts\<Mod>\<Mod>Pairs.reds` | The script your mod calls. Written again each time, so keep your own code in another file |
| `<Mod>PairsTry.reds`, beside it | A trial key, below |

Playing it in the game needs [Codeware](https://www.nexusmods.com/cyberpunk2077/mods/7780). REDnode isn't needed.

**The one line.** In your mod's own redscript, with a mod named MyMod and a pair named `handshake_v`:

```swift
import MyMod.Pairs.*

let why: String = MyModPairSystem.Get(game).Play(n"handshake_v", target);
```

`target` is the other person (an `NPCPuppet`) near V. An empty answer means it started; otherwise it says why not, in words, such as "the other person is down". The script checks the person's build and plays the clip made for it: `ManAverage`, `WomanAverage` or `ManBig`. V as a man and V as a woman both play the same clip.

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

**The camera.** With an Action Camera on V's clip, the view leaves V's eyes and comes back as it does in the **Action** view, and V's body is shown whole while the view is outside. `Play(pair, target, true)` keeps the pair in first person instead. `StopCamera()` ends the camera early and gives V their eyes back (not tried in the game yet). On ground that moves, such as a lift, the camera stays where V was. When only the other person's clip has an Action Camera, Make for Game says so: it's V's clip that counts.

**The trial key.** `<Mod>PairsTry.reds` plays the pair made last: look at someone within 4 m and press `/` (slash). Each mark shows at the top of the screen as it comes. Delete the file before you share the mod; REDcode doesn't make it again once it's gone.

Tested in the game by REDcode's developer: two people holding each other's shoulders, marks, a big man and a moving Action Camera.

{% include shot.html caption="The Pair tab" src="/assets/shots/redcode/animations-the-pair-tab.png" alt="A made clip for V with an average woman facing V in the 3D view, a hand of each on the other's shoulder, and the Pair tab open: the two clips' names with Edit on the second, With and Add a Body, the second person's place (Ahead 0.5 m, Side 0, Up 0, Facing 180), Move, Turn, Undo and Redo, Swap Lead and Take Apart, and Hold Together with one hold's row." %}

## Try it: a handshake in the game

You need a project open, a made clip for V, and Codeware in the game. Making a clip from words costs Uthana credit; **Make for V** on a game clip, or **New** in [EDGEanim](in-vscode.html), costs nothing.

1. Open your clip for V. Click the **Pair** tab and press **Add a Person**.
2. Under **Standing still, to edit**, pick **Man (average)** and press Enter to keep the name. In a few seconds he stands in front of V.
3. Set **Ahead** to `0.9` and **Facing** to `180`, so he faces V a little less than a metre away.
4. Press **Edit** beside his name. In his tab, at about 1 s, click his right hand, press **Move** and drag its arrows forward to meet V's. Press **Apply**, and go back to V's tab.
5. Pose V's right hand forward the same way, and press **Apply**.
6. In the Pair tab, pick `<V's clip>: right hand` and the place **right palm**. Put the time marker where the hands meet and press **Hold**. Do the same for his right hand on V's right palm.
7. Tick **End as It Began**. Type `shake` and press **Add Mark** where the hands meet.
8. Press **Make for Game**, then **Pack and Install** in the message.
9. Start the game, load a save in first person with no weapon in hand, look at a man of average build within 4 m and press `/`. They shake hands, and the pair's name with `shake` shows at the top of the screen. Afterwards V can walk again.
