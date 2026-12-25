---
title: "The Animation Timeline: tracks, blocks and posing"
nav_title: The Animation Timeline
section: EDGEanim
order: 7
description: "The Animation Timeline under a made clip: blocks on tracks like a video editor, posing by clicking any part of the body, the game's own hand poses, choosing bones, game clips found by words, and copying from one clip to another."
reviewed: 2026-12-24
---

# The Animation <span class="y">Timeline</span>

On a made clip, the **Timeline** sits under the 3D view (the **Timeline** button in the view's bar hides it). It shows the clip as **blocks on tracks**, like a video editor, and the view plays the result live while you change it, with no rebuild until you press **Apply**.

| Part | What it is |
|---|---|
| **Tracks** | One lane each. The higher track wins where two change the same bone. A checkbox at each lane's left puts it in the clip or leaves it out |
| **Animation blocks** | A plain bar with a clip's name. Track 0 holds the clip as made. Other clips can go on other tracks, on all bones or a group such as the right arm (**On**), replacing what's below (**Replace**) or adding to it (**Add**), with a **Weight** |
| **Move blocks** | A pose you set by grabbing a joint, with its keys as diamonds. Click a segment between keys to pick how it eases into the key |
| **Blend blocks** | Hatched. They carry the pose smoothly from one block into the next |
| **The ruler** | Seconds and frames, the playhead (click or drag to scrub), red **jump** ticks where the pose would snap (click one to add a blend there), and the **end marker** ▼ (drag it to make the clip shorter or longer) |
| **Steps lane** | The Edit tab's other steps (pins, keys, layers, trim, loop) as marks. Click one and **Edit It** to open it in the form |
| **Action Camera lane** | The [Action Camera](vs-eyes.html#the-action-camera)'s keys, once there are any, or while the view is on **Action** |
| **The bar** | **Add…**, **Apply**, Undo and Redo for the timeline, **Fit**, and the selected block's settings. **Hide**, at its right end, hides the tracks for more height in the 3D view; Apply, Undo and Redo stay. **Show** brings them back, and REDcode remembers your choice |

## Grabbing a joint

Move the pointer over the body. The bone a click would take lights up yellow, with its name beside it. Click any part of the body to grab that bone: the upper arm, the shin, the head, a finger. Near a wrist or an ankle, the hand or the foot wins. With **Bones** on, or just beside the body, the nearest joint is taken. Nothing is grabbed in Eyes or on a workspot. A grabbed bone's buttons show in the view's top-left corner:

| Button | Does |
|---|---|
| **Move** (W) | Drag the arrows. A hand or foot moves and its arm or leg bends after it. Only for a hand, a foot, the root or the hips |
| **Turn** (E) | Drag the rings to turn the bone. A finger, the spine, a forearm or the head only turns |
| **Curl** | On a finger: closes it as the game's own fist does, knuckle included, and opens it as the game's open hand. Drag right to close, left to open |
| **Pose** | On a hand: one of the game's own hands, **Fist**, **Relaxed**, **Open** or **Phone grip**. **Amount** turns the hand toward it, and **Wrist** takes the pose's wrist turn too |
| **Let Go** (Esc) | Lets the joint go |

A drag sets a **key at the playhead**. If a move block for that bone is under the playhead, the key goes in it. Otherwise REDcode makes a new move around the playhead (1 s either side) on a free track, with a short blend after it, so the body flows back into the motion instead of snapping.

The **Bones** tab finds a bone by name: type in its filter, click a bone, and it's selected in the view. **Add Clip** there puts a short move and its blend for that bone on the selected track, at the time marker.

## Choosing bones

In the **Bones** tab you can choose several bones at once, to copy their motion or to lay a clip on just those.

| To | Do |
|---|---|
| Choose one bone | Click it |
| Add a bone, or take one out | Ctrl+click it, in the tree or on the body in the view |
| Choose a run of bones | Shift+click |
| Choose a whole part | **Group…**, such as the right hand or the spine |
| Take in the bones around, or fewer | **Grow**, **Shrink**, or **Children** for everything below a bone |
| See only those | **Only** hides the other bones and makes the body see-through. Press it again to see everything |
| Start again | **Clear** |

Chosen bones are lit yellow in the tree and in the view.

## Working with blocks and tracks

| To | Do |
|---|---|
| Move a block in time | Drag it sideways. It stops at its neighbours |
| Make it shorter or longer | Drag an edge |
| Move a key | Drag its diamond |
| Split a block | Put the playhead in it and press **S** |
| Delete a block | Select it and press **Delete** |
| Copy and paste | **Ctrl+C**, **Ctrl+V** (pastes at the playhead). It works [across clips](#copying-from-one-clip-to-another) too |
| Go from block to block | **\|◂** and **▸\|**, or **[** and **]** |
| Play one block round and round | **Play Block**, or **B** |
| See what a block is | Hover it: its clip, its file, its track and times |
| Cut a track at the playhead | Right-click it, **Trim Left** or **Trim Right**; **Trim Left, All Tracks** and **Trim Right, All Tracks** do the whole clip |
| Keep a copy of a track aside | Right-click it, **Duplicate Track**. The copy is turned off |
| Undo | **Ctrl+Z** and **Ctrl+Y**, or ↶ and ↷ in the bar |
| Add a track | Right-click a lane, **New Track Above** or **New Track Below** |
| Remove a track | Right-click it, **Remove Track**; or click an empty part of its lane and press **Delete** |
| Move a block to another track | Right-click it, **Move Clip Up** or **Move Clip Down**; or drag it onto a track with room |
| Change which track wins | Drag a track by its empty space, up or down |
| Play one track alone | Right-click it, **Only This Track**; **All Tracks** brings the rest back |
| See the whole clip | **Fit**. Ctrl+wheel zooms, Shift+wheel scrolls time, the wheel scrolls the tracks |

Snap is to frames, block edges, the playhead and the end. Hold **Alt** to drag without it.

## Adding blocks

**Add…** in the bar puts a block at the playhead:

| Add… | Puts in |
|---|---|
| **Move (pose a bone)** | An empty move for the grabbed bone, else the right hand |
| **Blend** | A blend |
| **Animation: a made clip…** | Another clip you made |
| **Animation: a game clip…** | One of the game's 146,000 clips, [found by words](#using-a-game-clip) |
| **Animation: this clip as made** | The clip as made again, on a new track |

## Using a game clip

The game's own clips are a good source of hand poses, gestures and small movements.

- **By words:** **Add…**, **Animation: a game clip…**, and type words such as `fist`, `wave` or `phone call`. Clips whose rig fits the body come first, with their length. A click fills the form, **Add** puts it at the time marker, and **Open** shows it on its own body in a tab. The first search offers **Read Clips**, which reads the game's 14,000 animation files once. That takes about two minutes, and again after a game patch.
- **From another file:** open any `.anims`, and in its **Animations** tab press **Use** on a clip. It goes on the timeline of the made clip you last worked on, at its time marker, on a new track.

Set **On** to a group, such as the right hand, or to the bones you have [chosen](#choosing-bones), to lay the clip on those only.

## Copying from one clip to another

A good hand in one clip can go straight onto another. Both clips are open in their own tabs.

1. In the clip with the good part, open the **Bones** tab and [choose the bones](#choosing-bones), such as the **right hand** group.
2. Put the playhead at the pose you want and press **Ctrl+C**. To copy a motion instead, mark a range first: **I** and **O** set its start and end, or Shift+drag on the ruler.
3. In your made clip, put the playhead where it should go and press **Ctrl+V**.

A pose is held for a second, with a blend in and out. A motion arrives as a block of that clip on those bones. Bones are matched by name, and any your clip's rig doesn't have are named and left out.

## Applying

When it looks right, press **Apply**. REDcode rebuilds the clip from the timeline and the steps, and the clip as made is still kept.

{% include shot.html caption="The Animation Timeline" src="/assets/shots/redcode/animations-timeline.png" alt="A made clip in the animation view with the left hand grabbed: Move, Turn, the Pose list with its Amount slider, Wrist and Let Go in the view's corner, the arrows on the hand, and under the view the Timeline with the clip as made on track 0, a LeftHand move with a diamond key on track 1 and a hatched blend after it, the playhead and the end marker on the ruler." shows="A made clip with a hand grabbed (Move, Turn, the Pose list and Amount, Let Go in the view's corner; Curl shows on a finger) and the Timeline under it: the clip as made on track 0, the hand's move with keys and its hatched blend on track 1, the playhead and the end marker." %}
