---
title: "The Animation Timeline: tracks, clips and posing"
nav_title: The Animation Timeline
section: EDGEanim
order: 7
description: "The Animation Timeline under an animation you made: clips on tracks like a video editor, posing by clicking any part of the body, a bone's position in numbers to copy and paste, holding a hand in place, the game's own hand poses, game animations found by words, and copying from one animation to another."
reviewed: 2027-01-02
---

# The Animation <span class="y">Timeline</span>

On an animation you made, the **Timeline** sits under the 3D view (the **Timeline** button in the view's bar hides it). It shows the animation as **clips on tracks**, like a video editor, and the view plays the result live while you change it, with no rebuild until you press **Apply**.

Three words, used the same way on every page here:

| Word | Means |
|---|---|
| **Animation** | The whole thing you open, play and save |
| **Clip** | A piece on a track |
| **Track** | A row of clips |

| Part | What it is |
|---|---|
| **Tracks** | One lane each. The higher track wins where two change the same bone. A checkbox at each lane's left puts it in the animation or leaves it out |
| **Animation clips** | A plain bar with an animation's name. Track 0 holds your own animation, **Unedited**: the motion before any change. Other animations can go on other tracks, on all bones or a group such as the right arm (**On**), replacing what's below (**Replace**) or adding to it (**Add**), with a **Weight** |
| **Moves** | Clips with a pose you set by grabbing a bone, with its keys as diamonds. Click a segment between keys to pick how it eases into the key |
| **Blends** | Hatched clips. They carry the pose smoothly from one clip into the next |
| **The ruler** | Seconds and frames, the time marker (click or drag to move it), red **jump** ticks where the pose would snap (click one to add a blend there), and the **end marker** ▼ (drag it to make the animation shorter or longer) |
| **Steps lane** | The Edit tab's other steps (pins, keys, layers, trim, loop) as marks. Click one and **Edit It** to open it in the form |
| **Action Camera lane** | The [Action Camera](vs-eyes.html#the-action-camera)'s keys, once there are any, or while the view is on **Action** |
| **The bar** | **Add…**, **Apply**, Undo and Redo for the timeline, **Fit**, and the selected clip's settings. **Hide**, at its right end, or **H**, hides the tracks for more height in the 3D view; Apply, Undo and Redo stay. **Show**, or **H** again, brings them back, and REDcode remembers your choice |

## Grabbing a joint

Move the pointer over the body. The bone a click would take lights up yellow, with its name beside it. Click any part of the body to grab that bone: the upper arm, the shin, the head, a finger. Near a wrist or an ankle, the hand or the foot wins. With **Bones** on, or just beside the body, the nearest joint is taken. Nothing is grabbed in Eyes or on a workspot. A grabbed bone's buttons show in the view's top-left corner:

| Button | Does |
|---|---|
| **Move** (W) | Drag the arrows. A hand or foot moves and its arm or leg bends after it. Only for a hand, a foot, the root or the hips |
| **Turn** (E) | Drag the rings to turn the bone. A finger, the spine, a forearm or the head only turns |
| **Curl** | On a finger: closes it as the game's own fist does, knuckle included, and opens it as the game's open hand. Drag right to close, left to open |
| **Pose** | On a hand: one of the game's own hands, **Fist**, **Relaxed**, **Open** or **Phone grip**. **Amount** turns the hand toward it, and **Wrist** takes the pose's wrist turn too |
| **Let Go** (Esc) | Lets the joint go |
| **X**, **Y**, **Z**, **Copy Position**, **Paste Position**, **Hold Here** | Where the bone is, in numbers. See [A bone's position in numbers](#a-bones-position-in-numbers) |

A drag sets a **key at the time marker**. If a move for that bone is under the marker, the key goes in it. Otherwise REDcode makes a new move around the marker (1 s either side), with a short blend after it, so the body flows back into the motion instead of snapping. The new move goes on a free track above any clip that already moves that arm or leg, so you see it.

The **Bones** tab finds a bone by name: type in its filter, click a bone, and it's selected in the view. **Add Clip** there puts a short move and its blend for that bone on the selected track, at the time marker.

## A bone's position in numbers

Click a bone, and its box in the view's corner shows where it is now. The numbers are in metres, counted from the spot on the floor where this animation's person starts. The spot stays there when the person walks away from it.

| Number | Counts | Arrow |
|---|---|---|
| **X** | To the right of the spot. Below zero, to the left | Red |
| **Y** | Up from the floor | Green |
| **Z** | Behind the spot. Below zero, in front | Blue |

| To | Do |
|---|---|
| Put a hand, a foot or the hips at an exact place | Type a number in **X**, **Y** or **Z** and press Enter |
| Copy where a bone is | **Copy Position**. Every bone has it, also a bone of the [other person of a pair](pairs.html#copy-a-place-from-the-other-person) |
| Put a hand, a foot or the hips on the copied place | Click it and press **Paste Position**. It goes there at the time marker, in this animation or in another one. Drag it from there to adjust it |

Each of these sets a key at the time marker, as a drag does, and one Undo takes it back. A copied position doesn't replace a clip or pose you copied with **Ctrl+C**: both can be pasted.

**What is copied** depends on what you click:

- A hand, a foot or the hips: the joint itself, such as the wrist.
- Any other part, such as a chest, a shoulder or a face: the very spot of skin you clicked. An open hand pasted there lies flat on it, a fist touches it with its knuckles, and a foot stops with its sole on it. On the person's own body, the hand then goes along with the body.

If an arm or a leg is too short, the line under the view says how far short it stops, such as `it stops 12 cm away`. Move the hips closer. After a paste or a typed number, the hand stays on its place while you do.

{% include shot.html caption="A bone's position" shows="An animation you made in the animation view, with the right hand grabbed: in the view's top-left corner the box with RightHand, Move, Turn, Pose with Amount and Wrist, Let Go, the X, Y and Z boxes in red, green and blue, and Copy Position, Paste Position and Hold Here. Under the view, the timeline with a RightHand (by IK) move." %}

### Hold Here

**Hold Here**, beside Paste Position, keeps a hand or a foot where it is now while the rest of the body moves: a finger on a button, a hand on a rail, a planted foot.

1. Put the time marker where the hold should begin.
2. Click the hand or the foot and press **Hold Here**. A clip named **Hold RightHand** (or the foot's name) appears, one second long, with a blend after it.
3. Drag the clip's right edge to hold it longer.

Move the hips or the body under it, and the hand stays on its spot. If the hand was already moving when the hold begins, a red jump tick shows there: click it to blend into the hold.

### Try it: press the same button in several animations

Say V presses an elevator button while standing, and again while leaning. The finger should hit the same button both times.

1. Open the first animation. Put the time marker where the finger touches the button, and click the right hand near the wrist, so the box says `RightHand`.
2. Press **Copy Position**. The line under the view says what was copied, with three numbers.
3. Open the second animation. Put the time marker where the press should happen, click the same hand and press **Paste Position**. The hand goes to the same place, and the arm bends after it. A new move appears on the timeline: the hand reaches the place at the marker and stays there until the move's end.
4. Drag the move's right edge to keep the finger on the button longer. Its left edge sets when the reach begins.
5. To copy the pointing finger too, go back to the first animation. In the **Bones** tab, pick **Right fingers** under **Group…** and press **Ctrl+C**. In the second, click the timeline and press **Ctrl+V** at the same moment. See [Copying from one animation to another](#copying-from-one-clip-to-another).
6. Press **Apply** in the second animation, and do the same in any others.

The numbers count from where each animation's person starts. So your mod has to stand the person at the same distance from the button each time.

Two people work the same way: see [Try it: a punch that lands](pairs.html#try-it-a-punch-that-lands).

## Choosing bones

In the **Bones** tab you can choose several bones at once, to copy their motion or to lay an animation on just those.

| To | Do |
|---|---|
| Choose one bone | Click it |
| Add a bone, or take one out | Ctrl+click it, in the tree or on the body in the view |
| Choose a run of bones | Shift+click |
| Choose a whole part | **Group…**, such as the right hand or the upper body |
| Take in the bones around, or fewer | **Grow**, **Shrink**, or **Children** for everything below a bone |
| See only those | **Only** hides the other bones and makes the body see-through. Press it again to see everything |
| Start again | **Clear** |

Chosen bones are lit yellow in the tree and in the view.

## Working with clips and tracks {#working-with-blocks-and-tracks}

| To | Do |
|---|---|
| Move a clip in time | Drag it sideways. It stops at its neighbours |
| Make it shorter or longer | Drag an edge |
| Move a key | Drag its diamond |
| Split a clip | Put the time marker in it and press **S** |
| Delete a clip | Select it and press **Delete** |
| Copy and paste | **Ctrl+C**, **Ctrl+V** (pastes at the time marker). It works [across animations](#copying-from-one-clip-to-another) too |
| Go from one clip edge to the next | **\|◂** and **▸\|**, or **[** and **]** |
| Play one clip round and round | **Play Clip**, or **B**. **Stop Clip** ends it |
| See what a clip is | Hover it: its animation, its file, its track and times |
| Cut a track at the time marker | Right-click it, **Trim Left** or **Trim Right**; **Trim Left, All Tracks** and **Trim Right, All Tracks** do the whole animation |
| Keep a copy of a track aside | Right-click it, **Duplicate Track**. The copy is turned off |
| Undo | **Ctrl+Z** and **Ctrl+Y**, or ↶ and ↷ in the bar. They work right after you used a button, a checkbox or the time slider too, and they take back **Revert** in the Edit tab |
| Add a track | Right-click a lane, **New Track Above** or **New Track Below** |
| Remove a track | Right-click it, **Remove Track**; or click an empty part of its lane and press **Delete** |
| Move a clip to another track | Right-click it, **Move Clip Up** or **Move Clip Down**; or drag it onto a track with room |
| Change which track wins | Drag a track by its empty space, up or down |
| Play one track alone | Right-click it, **Only This Track**; **All Tracks** brings the rest back |
| See the whole animation | **Fit**. Ctrl+wheel zooms, Shift+wheel scrolls time, the wheel scrolls the tracks |
| Give the 3D view the height | **Hide**, or **H**. The same brings the tracks back |

Snap is to frames, clip edges, the time marker and the end. Hold **Alt** to drag without it.

## Adding clips {#adding-blocks}

**Add…** in the bar puts a clip at the time marker. Its list has two groups:

| Group | Add… | Puts in |
|---|---|---|
| **Pose** | **Move a Bone** | An empty move for the grabbed bone, else the right hand |
| | **Blend** | A blend. With a track selected, the entry names it, such as **Blend on Track 1** |
| **Add a clip from** | **Another Animation in My Project…** | Another animation you made |
| | **A Game Animation…** | One of the game's 146,000 animations, [found by words](#using-a-game-clip) |
| | **This Animation, Unedited** | Your animation before any change, again, on a new track |

A track's right-click menu adds too: **Add Blend Here**, and on the [Camera track](vs-eyes.html#where-v-looks) **Add Look Here** and **Add Follow Head Here** beside it.

A blend goes on the track you asked for when it has room at that moment. When it hasn't, the blend goes on another track, and the line under the view says which one.

## Using a game animation {#using-a-game-clip}

The game's own animations are a good source of hand poses, gestures and small movements.

- **By words:** **Add…**, **A Game Animation…**, and type words such as `fist`, `wave` or `phone call`. Animations whose rig fits the body come first, with their length. A click fills the form, **Add** puts it at the time marker, and **Open** shows it on its own body in a tab. The first search offers **Read Animations**, which reads the game's 14,000 animation files once. That takes about two minutes, and again after a game patch.
- **From another file:** open any `.anims`, and in its **Animations** tab press **Use** on an animation. It goes on the timeline of the animation you last worked on, at its time marker, on a new track.

Set **On** to a group, such as the right hand, or to the bones you have [chosen](#choosing-bones), to lay the animation on those only.

## Copying from one animation to another {#copying-from-one-clip-to-another}

A good hand in one animation can go straight onto another. Both are open in their own tabs.

1. In the animation with the good part, open the **Bones** tab and [choose the bones](#choosing-bones), such as the **right hand** group.
2. Put the time marker at the pose you want and press **Ctrl+C**. To copy a motion instead, mark a range first: **I** and **O** set its start and end, or Shift+drag on the ruler.
3. In the other animation, put the time marker where it should go and press **Ctrl+V**.

A pose is held for a second, with a blend in and out. A motion arrives as a clip on those bones. Bones are matched by name, and any the other rig doesn't have are named and left out.

To carry over only where a hand is, not its pose, use [Copy Position](#a-bones-position-in-numbers).

## Applying

When it looks right, press **Apply**, or **Ctrl+S**. REDcode rebuilds the animation from the timeline and the steps, and the unedited animation is still kept. Undo takes the changes back.

The game gets an animation as you last applied it. So **Pack and Play** and **Pack and Install** ask when an animation in your project has changes you haven't applied yet: **Apply First**, or **Pack Without Them**.

{% include shot.html caption="The Animation Timeline" src="/assets/shots/redcode/animations-timeline.png" alt="An animation you made in the animation view with the left hand grabbed: Move, Turn, the hand pose controls and Let Go in the view's corner, the arrows on the hand, and under the view the Timeline with the unedited animation on track 0, a LeftHand move with a diamond key on track 1 and a hatched blend after it, the time marker and the end marker on the ruler." shows="An animation you made with a hand grabbed (Move, Turn, the Pose list and Amount, Let Go and the X, Y and Z boxes in the view's corner; Curl shows on a finger) and the Timeline under it: the unedited animation on track 0, the hand's move with keys and its hatched blend on track 1, the time marker and the end marker." %}
