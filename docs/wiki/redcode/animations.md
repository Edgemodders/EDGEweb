---
title: "Animations: play, make and edit clips"
nav_title: Animations
section: REDcode
order: 7.4
description: "REDcode's animation view: play any animation on a body with its muscles and head, a synced set together, make clips from words or a GLB for an NPC, a big man or V, edit them in steps or on the Animation Timeline (pose by clicking the body, hand poses, loops, exit clips, V's camera, the Action Camera, a phone in V's hand), put two people in one move and write it for the game, in Blender, open the game's workspots, and keep clips in the EDGE Library."
reviewed: 2026-12-20
---

# Animations: play, make and <span class="y">edit</span>

An animation file (`.anims`) opens in REDcode on a 3D view of a body playing it. From there you can make new clips from your own words, change them on a timeline by clicking a part of the body and dragging it, put a second person beside the first, and pack it all into a mod.

| On this page | |
|---|---|
| [The animation view](#the-animation-view) | Playing a clip on a body, its muscles, root motion |
| [Synced sets](#synced-sets) | Several characters' clips played together |
| [Making a clip](#making-a-clip) | From words with Uthana, or from a GLB, for an NPC, a big man or V |
| [Editing a made clip](#editing-a-made-clip) | Steps: pin a sliding foot, turn the head, lay another clip on a hand |
| [The Animation Timeline](#the-animation-timeline) | Tracks and blocks, posing by clicking the body, the game's hand poses, game clips by words, copying between clips |
| [How a clip ends](#how-a-clip-ends) | Loop, Repeat, Freeze, and an exit clip that puts things away |
| [V's eyes and V's hands](#vs-eyes-and-vs-hands) | Seeing a clip through V's eyes, saying where V looks, the Action Camera, and putting a phone in V's hand |
| [Two people: the Pair tab](#two-people-the-pair-tab) | A second person beside the first, hands held together, marks, other builds, and Make for Game |
| [Workspots](#workspots) | The game's sitting, leaning and smoking spots, played through, and made into clips for V |
| [Try it: walkthroughs](#try-it-walkthroughs) | Five short ones, from first clip to fist |
| [Edit in Blender](#edit-in-blender) | Pose the clip in Blender, back in REDcode on save |
| [Keeping a clip](#keeping-a-clip) | The EDGE Library, packing, the game |

**Where to start an animation.** [EDGEanim in VS Code](edgeanim-vscode.html) gives animations an icon of their own: a figure standing still to pose, a GLB, a copy of one of the game's, or a description, kept on a Desk while you work. It opens this same view, and **Add to Project** on the Desk puts a clip in your project when it's ready. To make clips while you play, in the game itself, see [EDGEanim in the game](edgeanim.html). Its clips land in the same project as REDcode's.

## The animation view

An `.anims` file opens on an **Animations** view. It lists the file's animations with their length, and plays the one you pick on its **rig**, the skeleton the animation moves.

The column at the side has three tabs, and two more, **Edit** and **Pair**, on a clip you made. Each has the column's whole height:

| Tab | Holds |
|---|---|
| **Clip** | The Make panel, to [make a clip](#making-a-clip) |
| **Edit** | The Edit panel, to [edit a made clip](#editing-a-made-clip). A clip you have edited opens on it |
| **Pair** | A second person beside this one, for a handshake, a throw or a counter. See [Two people](#two-people-the-pair-tab) |
| **Animations** | The file's animations, with their lengths, a **Use** button on each, and a [synced set](#synced-sets) when there is one |
| **Bones** | Every bone of the rig as a tree, with a filter. A click chooses a bone and lights it in the view. See [Choosing bones](#choosing-bones) |

What's on the view:

- A man's, a woman's or a big man's animations play on the game's plain grey **base body** for that build, and V's on **V's own body**. The toolbar says which rig and which body: `Rig man_base.rig`, `On Base male body`.
- Each body has the game's plain **head** for its build, with skin and eyes, so [Eyes](#eyes-and-the-action-camera) shows how much of V's view another person's face fills. In Eyes, V's own head is left out, as in the game.
- **Muscles** moves the body's muscle and twist helpers as the game does, so shoulders and chest keep their shape with the arms crossed. Turn it off to compare. The first animation on each body takes a few seconds longer while REDcode reads how the muscles move.
- Other rigs, such as a vehicle's, show **bones** only: lines and dots for the bones and joints.
- **Body** and **Bones** switch each on and off. **Frame** fits the view to the whole animation.
- **Root motion** moves the whole rig through the scene as the animation moves it, such as a soldier dropping from an AV and walking off, and the view follows. It's off at first, and REDcode remembers your choice.
- Under the view are the media buttons: jump to the beginning, step back a frame, play backward, stop, play forward, step forward a frame, jump to the end. **Play** and **Play Backward** turn into **Pause** while they play, and **Stop** goes back to the start. Beside them are a bar to drag through the animation, **Loop** and the speed.
- With the 3D view clicked, `Space` plays or stops, the arrow keys step a frame, and `Home` and `End` jump to the beginning and the end.
- When a clip moves no bones, a line under the view says so: it holds one pose, or it only carries the whole rig and shows with **Root motion** on.
- On a character's [lip sync](lipsync.html) set, **Open in Lip Sync** in the bar opens the Lip Sync editor at the picked clip's line.
- **Tree** shows the file's data; **Animations** goes back to where you were.
- A large file takes about a minute to open the first time, and is quick after that. While the view gets ready, it says what it is waiting on, with a spinner.

### Edit a Copy

The game's own animations are view-only: you can watch them, not move their bones. Click the body of one and a note says so, with an **Edit a Copy** button. The same button is in the view's bar.

**Edit a Copy** makes a copy of the animation shown, with a timeline, and opens it. With [EDGEanim](edgeanim-vscode.html) installed, the copy goes on its Desk; without it, into your open project. The game's file stays as it was.

Copies are for an average man or woman, a big man, or V. On any other rig, such as a vehicle's, the note says why no copy can be made.

**Try it.** In Game Assets, filter for `synced__q001_00c__male_average` and open the `.anims`. Pick `synced__q001_00c_trauma_arrives_soldiers__land_v1__soldier_01`: the body crouches and drops, in place. Turn on **Root motion**: it travels about 14 metres, and the view follows it.

{% include shot.html caption="The animation view" src="/assets/shots/redcode/animations-view.png" alt="A game .anims file open on the animation view: the grey base male body crouching to drop, on the grid, the toolbar with Frame, Body, Bones, Muscles, Root motion and the rig and body names, and the side column's Clip, Animations and Bones tabs with the list of 13 animations and a Synced set under it." shows="An .anims file open on the animation view: the base male body on the grid, the toolbar with Frame, Body, Bones, Muscles and Root motion and the rig and body names, and the side column's tabs (Clip, Animations and Bones on a game file) with the list of animations." %}

## Synced sets

Some animations are one part of a moment several characters play together. The Trauma Team's landing, for example, is a clip for the AV and one for each soldier, each in its own `.anims` file. Pick such a clip, and a **Synced set** section under the list, in the **Animations** tab, names the others in the same folder, each with a colour and a tick.

- **Play the Set** turns on Root motion and plays them together on one clock, each on its own rig, placed where the game puts them. A row says **placed** once it is; hover it to see how. **Stop the Set** shows the one animation alone again.
- Play, pause, the time bar, Loop, speed, **Body**, **Bones** and **Frame** act on every member.
- Untick a member to hide it. The player's male and female files are alternatives: ticking one unticks the other.
- Turning **Root motion** off stops the set.

**Try it.** In the landing above, press **Play the Set**. The AV and the second soldier join. At the start both soldiers are inside the AV; at the end they stand on the ground out from it, about 4 metres apart.

{% include shot.html caption="A synced set" src="/assets/shots/redcode/viewers-synced-set.png" alt="The Trauma Team landing playing as a set at 6.36 seconds: the AV's bones in orange and two soldiers' bodies standing apart on the ground, with the Synced set section listing soldier_01, av and soldier_02, the last two ticked and marked placed, and Stop the Set." shows="The Trauma Team landing playing as a set: the AV's bones and two soldiers' bodies, and the Synced set section under the animation list with three ticked members marked placed." %}

## Making a clip

You can make a new animation from words, with [Uthana](../glossary.html#uthana), an AI service that turns a sentence into motion. It lands straight on the game's own skeleton, ready to play. Uthana is paid, with your own key: you set it once in the [Keys view](settings.html#the-keys-view).

The **Clip** tab holds the **Make** panel. It works on a man's, a woman's or a big man's animations, or V's, with a project open; otherwise the panel says why. Under the heading **Make a Clip**, the clip picked in the list shows in yellow.

| In the panel | Does |
|---|---|
| The words | What the animation shows, such as "a man stands relaxed, then crosses his arms and taps his right foot" |
| Model | Uthana's model and its price: 3.0 and 3.0 Lite at $0.10 a second, 3.0 Mini at $0.075 |
| Length | 4 to 10 seconds; 5 at first |
| **In place** | No travel across the floor. On at first, because the game plays such clips where the character stands. The hips and feet still move as Uthana made them, so a dance or a shift of weight doesn't slide the feet |
| **Upper body only** | Holds the legs still, for arm motions such as a wave or a phone call |
| **As written** | Sends your words as they are. Off, Uthana first rewrites them into a description of the motion |
| **New Clip**, **Replace Clip** | A new clip in your project, or a clip that takes the place of the one picked in the list |
| **For** | Who a new clip is for: **Man (average)**, **Woman (average)**, **Big man**, **V (man)** or **V (woman)**. It starts on the open file's own rig, and is greyed for Replace Clip, which stays on the file's rig |
| Name | The new clip's name: small letters, digits and `_`. Left empty, it's made from your words |

**Generate** shows the price on its button, such as **Generate, $0.50**, and makes the clip with Uthana. You're charged only when it finishes. **From a GLB…**, beside it, does the same with a clip already on the game's rig, from Blender say, and costs nothing.

While a clip is made, the panel's inputs are off and the button shows a spinner, the stage and the time so far. A bar steps through the stages, and a notification follows them. It takes a minute or two. The new clip then opens in its own tab, playing on its body, with the Clip tab showing the words and how the clip was made, ready to make it again.

| You chose | You get |
|---|---|
| **New Clip** | The clip in a set of its own, `<mod name>\anims\<name>\<name>.anims` under Archive. Under Raw, in the same folder: the clip as a `.glb`, the motion as Uthana sent it (`.source.glb`), and a record, `<name>.edgefab.json`, that [EDGEdirector](../edgedirector/) and [EDGEfab](../edgefab/) read |
| **Replace Clip** | A copy of the game's whole set in your project, with your clip in place of the one you picked. The game plays yours wherever it played that one |

- **Clips for V.** The game won't play an NPC's clip on V, so **For: V (man)** or **V (woman)** puts the clip on V's own skeleton. It's made from the same Uthana motion, with V's hand and foot targets and first-person camera worked out from the body, and shows on V's body. To play it on V in the game, use [EDGEanim](edgeanim.html#try-it-an-animation-for-v).
- A name that's taken gets `_2`. If you type the name of a clip you made before, REDcode asks first, before anything is paid: **Make It Again** (it keeps its id) or **Keep Both**.
- Every made clip faces the way the game's own clips do, and Uthana is asked for feet that stay on the ground. A foot that still slides a little can be pinned in [Edit](#editing-a-made-clip).
- **Make for V**, in the view's bar on a game clip, makes a new clip for V from the game's own, with no AI service and no cost. See [Workspots](#workspots).
- The same is in the Command Palette: **Generate an Animation from Words**, **Add a Clip from GLB** (also in the Project view's right-click menu on a `.glb`) and **Replace a Game Clip**.

{% include shot.html caption="The Make panel" src="/assets/shots/redcode/animations-make.png" alt="An animation view with the Clip tab open: Make a Clip with the picked clip's name in yellow, a sentence typed in, the model and length lists, In place, Upper body only and As written, New Clip and Replace Clip, the For list and the Name box, and the Generate, $0.50 and From a GLB buttons." shows="An animation view with the Clip tab open: the words typed in, the model and length, In place, Upper body only and As written, New Clip and Replace Clip, For and Name, and the Generate, $0.50 and From a GLB buttons." %}

## Editing a made clip

A made clip is rarely exactly right: a foot slides a few centimetres, the head should turn, a hand should do something else. You change it in **steps**. The clip as made is kept, and the steps are applied to it each time, so any step can be changed or taken out later. Nothing is lost.

Open a made clip from your project (its set under `anims` in the Project view), or from EDGEanim's Desk. There are two places to change it, and they share one list of steps: the **Edit** tab, a form with exact numbers, and the [Animation Timeline](#the-animation-timeline) under the view, where you drag. A change in one shows in the other. Game clips can't be edited there: press [Edit a Copy](#edit-a-copy), make a copy with **Replace Clip**, or lay them on a made clip with [Use](#using-a-game-clip).

| In the Edit tab | Does |
|---|---|
| The steps | The list of steps, in the order they apply. Click one to go to its time and fill the form with it, to change it (**Update Step**). ↑ and ↓ reorder; × takes one out |
| **Feet** | Each place a foot rests, and how far it slides there. **Pin** holds a foot that slides, lit when it slides more than 1 cm. **Pin All Sliding** adds a pin for each |
| **Add a Step** | A form for a new step, below. **Now** puts the playhead's time in a time box |
| **Apply** | Rebuilds the clip from the steps. The view comes back at the same moment, camera and speed. Steps not applied yet are shown in the accent colour |
| **Revert** | Back to the steps applied last, without rebuilding |
| **Undo**, **Redo** | The steps before the last Apply, and back again. Kept while VS Code runs |
| **Clear** | No steps: the clip as made, after **Apply** |
| **Exit Clip** | Makes the clip played backwards, to end it by putting things away. See [How a clip ends](#how-a-clip-ends) |
| **Edit in Blender** | Opens the clip in Blender. See [Edit in Blender](#edit-in-blender) |

Clicking a step here selects its block on the timeline, and clicking a block marks its step here.

The steps:

| Step | Does |
|---|---|
| **Pin** | Holds a foot or a hand where it is from one time to another; the leg or arm bends to keep it there |
| **Key a bone** | Turns a bone at a moment (yaw, pitch and roll, in degrees), or moves a hand or foot (in cm), with an easing and a blend time. Pick the bone from the list, or click that part of the body in the view: a yellow dot marks it |
| **Layer another clip** | Lays another clip's motion on chosen bones only, such as the right arm or a hand, from a time, with a weight and a blend in and out. The other clip can be one you made or one of the game's on the same rig |
| **Trim** | Cuts the start or the end |
| **Loop** | Blends the end back into the start |

**Saved as you go.** Steps you change and haven't applied yet are kept in the clip's record as you make them. Close the tab before **Apply**, and they come back, still waiting for Apply, when you open the clip again. The status line says how many are waiting.

{% include shot.html caption="The Edit tab" src="/assets/shots/redcode/animations-edit.png" alt="A made clip in the animation view with the Edit tab open: five steps in the list with their move and remove buttons, Apply, Revert, Undo, Redo, Clear and Edit in Blender, the Feet with one row and its slide in cm, Pin All Sliding, the Add a Step form set to Key a bone with Head picked and marked in yellow above the body, and the seven media buttons under the view." shows="A made clip in the animation view with the Edit tab open: its steps in the list, the Feet with their slide in cm, Pin All Sliding (greyed when nothing slides), the Add a Step form for Key a bone with Head picked, Apply, Revert, Undo, Redo, Clear and Edit in Blender, and the seven media buttons under the view." %}

## The Animation Timeline

On a made clip, the **Timeline** sits under the 3D view (the **Timeline** button in the view's bar hides it). It shows the clip as **blocks on tracks**, like a video editor, and the view plays the result live while you change it, with no rebuild until you press **Apply**.

| Part | What it is |
|---|---|
| **Tracks** | One lane each. The higher track wins where two change the same bone. A checkbox at each lane's left puts it in the clip or leaves it out |
| **Animation blocks** | A plain bar with a clip's name. Track 0 holds the clip as made. Other clips can go on other tracks, on all bones or a group such as the right arm (**On**), replacing what's below (**Replace**) or adding to it (**Add**), with a **Weight** |
| **Move blocks** | A pose you set by grabbing a joint, with its keys as diamonds. Click a segment between keys to pick how it eases into the key |
| **Blend blocks** | Hatched. They carry the pose smoothly from one block into the next |
| **The ruler** | Seconds and frames, the playhead (click or drag to scrub), red **jump** ticks where the pose would snap (click one to add a blend there), and the **end marker** ▼ (drag it to make the clip shorter or longer) |
| **Steps lane** | The Edit tab's other steps (pins, keys, layers, trim, loop) as marks. Click one and **Edit It** to open it in the form |
| **Action Camera lane** | The [Action Camera](#the-action-camera)'s keys, once there are any, or while the view is on **Action** |
| **The bar** | **Add…**, **Apply**, Undo and Redo for the timeline, **Fit**, and the selected block's settings. **Hide**, at its right end, hides the tracks for more height in the 3D view; Apply, Undo and Redo stay. **Show** brings them back, and REDcode remembers your choice |

### Grabbing a joint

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

### Choosing bones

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

### Working with blocks and tracks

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
| Cut a track at the playhead | Right-click it, **Trim Left** or **Trim Right**; **All Tracks** does the whole clip |
| Keep a copy of a track aside | Right-click it, **Duplicate Track**. The copy is turned off |
| Undo | **Ctrl+Z** and **Ctrl+Y**, or ↶ and ↷ in the bar |
| Add a track | Right-click a lane, **New Track Above** or **New Track Below** |
| Remove a track | Right-click it, **Remove Track**; or click an empty part of its lane and press **Delete** |
| Move a block to another track | Right-click it, **Move Clip Up** or **Move Clip Down**; or drag it onto a track with room |
| Change which track wins | Drag a track by its empty space, up or down |
| Play one track alone | Right-click it, **Only This Track**; **All Tracks** brings the rest back |
| See the whole clip | **Fit**. Ctrl+wheel zooms, Shift+wheel scrolls time, the wheel scrolls the tracks |

Snap is to frames, block edges, the playhead and the end. Hold **Alt** to drag without it.

### Adding blocks

**Add…** in the bar puts a block at the playhead:

| Add… | Puts in |
|---|---|
| **Move (pose a bone)** | An empty move for the grabbed bone, else the right hand |
| **Blend** | A blend |
| **Animation: a made clip…** | Another clip you made |
| **Animation: a game clip…** | One of the game's 146,000 clips, [found by words](#using-a-game-clip) |
| **Animation: this clip as made** | The clip as made again, on a new track |

### Using a game clip

The game's own clips are a good source of hand poses, gestures and small movements.

- **By words:** **Add…**, **Animation: a game clip…**, and type words such as `fist`, `wave` or `phone call`. Clips whose rig fits the body come first, with their length. A click fills the form, **Add** puts it at the time marker, and **Open** shows it on its own body in a tab. The first search offers **Read Clips**, which reads the game's 14,000 animation files once. That takes about two minutes, and again after a game patch.
- **From another file:** open any `.anims`, and in its **Animations** tab press **Use** on a clip. It goes on the timeline of the made clip you last worked on, at its time marker, on a new track.

Set **On** to a group, such as the right hand, or to the bones you have [chosen](#choosing-bones), to lay the clip on those only.

### Copying from one clip to another

A good hand in one clip can go straight onto another. Both clips are open in their own tabs.

1. In the clip with the good part, open the **Bones** tab and [choose the bones](#choosing-bones), such as the **right hand** group.
2. Put the playhead at the pose you want and press **Ctrl+C**. To copy a motion instead, mark a range first: **I** and **O** set its start and end, or Shift+drag on the ruler.
3. In your made clip, put the playhead where it should go and press **Ctrl+V**.

A pose is held for a second, with a blend in and out. A motion arrives as a block of that clip on those bones. Bones are matched by name, and any your clip's rig doesn't have are named and left out.

### Applying

When it looks right, press **Apply**. REDcode rebuilds the clip from the timeline and the steps, and the clip as made is still kept.

{% include shot.html caption="The Animation Timeline" src="/assets/shots/redcode/animations-timeline.png" alt="A made clip in the animation view with the left hand grabbed: Move, Turn, the Pose list with its Amount slider, Wrist and Let Go in the view's corner, the arrows on the hand, and under the view the Timeline with the clip as made on track 0, a LeftHand move with a diamond key on track 1 and a hatched blend after it, the playhead and the end marker on the ruler." shows="A made clip with a hand grabbed (Move, Turn, the Pose list and Amount, Let Go in the view's corner; Curl shows on a finger) and the Timeline under it: the clip as made on track 0, the hand's move with keys and its hatched blend on track 1, the playhead and the end marker." %}

## How a clip ends

Select a block on the timeline, and its settings in the bar say what happens at its end:

| Setting | Does |
|---|---|
| **Loop** | The animation plays up to this block's end, then this block repeats for as long as the animation plays, such as a phone looked at after it's pulled out. **Apply** writes the repeating part as a clip of its own, `<name>_loop`, in the same file. **Blend back** eases its end into its own start |
| **Repeat** | The block plays that many times in a row, and what comes after moves along. Dragging its right edge changes the count |
| **Freeze** | The animation plays up to this block's end, then holds that pose completely still. Use it where V holds something while you look at it |

One block in a clip can loop or freeze. What comes after it is dimmed, because it doesn't play.

**Exit Clip**, in the **Edit** tab, makes `<name>_out`: your clip as applied, played backwards, up to its loop or freeze. If V pulls out a phone, the exit puts it away the way it came. It ends by easing V's view to straight ahead, so your own view takes over without a jump. Change and **Apply** the clip again, and REDcode offers to make its exit again.

In the game, [EDGEanim](edgeanim.html) plays the looping part over and over, and **Stop** plays the exit first.

## V's eyes and V's hands

On a clip [for V](#making-a-clip), you can see what V sees, decide where V looks, film a move from outside V's eyes, and put something in V's hand.

### Eyes and the Action Camera

The picker that reads **Orbit** in the view's bar has three views:

| View | Shows |
|---|---|
| **Orbit** | The body from outside, as usual. V's eye camera is drawn where it is and where it looks |
| **Eyes** | The clip from V's first-person camera, with V's head hidden and the body below, as the game shows it. Another person in a [pair](#two-people-the-pair-tab) shows with their head, so you see how close their face comes. It uses your own Field of View from the game's settings; the box beside it changes it. The part outside the game's 16:9 picture is dimmed |
| **Action** | The [Action Camera](#the-action-camera): a camera of your own, keyed on the timeline, gliding out of V's eyes and back as the game will show it |

### The Action Camera

For a kick, a throw or any move that drops V's head, the game's first-person view shows little. The Action Camera pulls the view out of V's eyes, films the move from where you put it, and goes back into V's eyes at the end.

1. Leave the view on **Orbit**. Put the time marker where the camera should be somewhere, turn the view to look from there, and press **Key Camera** in the view's bar. An **Action Camera** lane appears under the tracks, with a diamond for the key.
2. Do the same at each moment the camera should be somewhere else. A key on the same frame takes the place of the one there.
3. Pick **Action** in the view list and press **Play**. On a clip for V, the view starts in V's eyes, glides out to the first key, moves from key to key (place, aim and field of view), and glides back into V's eyes after the last.

| On the lane | Does |
|---|---|
| Click a diamond | Picks that key. The bar shows **Glide in** and **Glide out**, in seconds: how long the view takes to leave V's eyes before the first key (0.2 at first), and to come back after the last (0.25). 0 cuts straight |
| Drag a diamond | Moves the key in time |
| Right-click | **Delete Camera Key**, or **Remove the Action Camera** (Undo puts it back) |

**Apply** keeps the camera in the clip's record (`<name>.edgefab.json`), in the game's axes, ready for the game. In a pair, **Make for Game** puts the camera of V's clip into the pair's script, so the game shows it too: see [Make for Game](#make-for-game). On a clip that isn't on V's skeleton there are no eyes to glide from, so the view holds the first key before it and the last after it.

The Action Camera was called **Shot** before REDcode 0.10.20. Clips keyed then keep their camera.

{% include shot.html caption="The Action Camera" src="/assets/shots/redcode/animations-the-action-camera.png" alt="A made clip for V in the animation view with the view list on Action: V and a woman in profile, a hand of each on the other's shoulder, seen from V's right side. Under the tracks, the Action Camera lane with three diamond keys, the third one picked, and Glide in 0.2 and Glide out 0.25 in the timeline's bar." %}

### Where V looks

Right-click a track and choose **New Camera Track**. Its blocks move V's camera only, never V's body.

| Block | Does |
|---|---|
| **Look** | Holds keys of where V looks. In **Eyes**, drag to aim, use the wheel to move closer or farther, right-drag to slide, then press **Key View** |
| **Follow Head** | Takes part of the head's own turn, smoothed so small sway drops out |
| A blend | Eases from one camera block into the next. **Add Blend Here**, where two blocks meet |

**Apply** writes it into the clip, and the game shows what Eyes showed.

> **Made a camera move before REDcode 0.10.19?** Open the clip and press **Apply** again. The game turned the camera about another point than REDcode did, so V's eye ended up about 15 cm off.

### A phone in V's hand

Right-click a track and choose **Equip an Item at the Marker…**. Type the item's name and pick the slot it goes in, the right hand first. A **Props** lane shows where the item is taken and put away. Drag the marks to move them. The 3D view shows the item in the hand between them, in Eyes too, and **Apply** writes them into the clip, so the game does the same.

**Try it: V looks at a phone.** Start from a made clip for V in which a hand comes up.

1. Put the playhead where the hand is up. Grab the hand in the view, pick **Phone grip** under **Pose**, and drag **Amount** to the right.
2. Right-click a track, **Equip an Item at the Marker…**, and type `phone`.
3. Switch the view to **Eyes**. Right-click a track, **New Camera Track**, aim down at the phone and press **Key View**.
4. Select the last block and turn on **Freeze**, so V keeps holding it.
5. Press **Apply**, then **Exit Clip** in the **Edit** tab.
6. In the game, play it on V with [EDGEanim](edgeanim.html), and press **Stop**: V puts the phone away.

Tested in the game by REDcode's developer, with a phone clip like this one.

## Two people: the Pair tab

A handshake, a throw, a counter: two people who move together. Each has a clip of their own, both play on one clock in the view, and **Make for Game** writes them as files a mod plays with one line of script.

The **Pair** tab is on every made clip. A pair needs one of the two to be V for the game, since the game plays such a move from V's side.

### Adding a person

Press **Add a Person**. A list asks who stands with this clip:

| In the list | You get |
|---|---|
| **Standing still, to edit**: Man (average), Woman (average), Big man, V (man), V (woman) | A new clip of that person standing still, as long as this one. REDcode asks its name, `<clip>_partner` at first |
| **A clip of this project** | Another made clip of the project that isn't in a pair yet |

The second person appears in the view, and their tracks show under this clip's on the timeline. The Pair tab lists both people.

- **Who leads.** V, when only one of them is V; otherwise the clip that was open. The other person is placed from the leader. **Swap Lead** turns it round, for a move done to V. Nobody moves in the view.
- **Two lengths.** The open clip's length is the clock. A shorter partner holds their last pose; the tab says when the partner is longer.
- **Saved as you go.** The pair is kept in the project as `source\raw\<mod>\pairs\<pair>.pair.json`, beside the two clips. Every change in the tab is kept at once.

### Placing them

Under the heading with the second person's name and **place**, such as **handshake_man's place**, four numbers say where they stand from the leader:

| Box | What it is |
|---|---|
| **Ahead** | Metres in front of the leader; below zero, behind |
| **Side** | Metres to the leader's right; below zero, to their left |
| **Up** | Metres above the leader's floor |
| **Facing** | Degrees turned from the way the leader faces: 180 faces them, 0 looks the same way |

Or press **Move** and drag the person over the floor in the view, or **Turn** and drag the ring at their feet. **Undo** and **Redo** in the tab (or Ctrl+Z and Ctrl+Y after a click in the tab) take back the place, a hold, a mark or the end.

### Editing both

Each person is edited in their own clip's tab. Press **Edit** beside the other person's name, double-click them in the view, or click their name on the timeline. Their clip opens seen from the same place, at the same moment. Steps you haven't applied yet in one tab show on that person in the other a moment later.

### Hold Together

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

### Marks

A **mark** is a name and a moment, such as `hit`, `grab` or `release`. Type a name and press **Add Mark** (or Enter) to put one at the time marker; an empty box adds `hit`. Each mark has a row to rename it, change its time (**At**), go there (**Go**) or take it out (**×**). They show as flags on the timeline.

In the game, your mod's script is told each mark as the move reaches it, and `end` when it's over: see [Make for Game](#make-for-game). A change of marks changes the script, so the game has to be started again to see it.

### Other builds: Add a Body

The same move with someone of another build. Under **With**, press **Add a Body** and pick a man, a woman or a big man. REDcode makes a clip for that body from the other person's: the feet stand where they stood, the arms, legs and head point the way they pointed, and the fingers curl the same, with the new body's own bone lengths and height. The place, the holds, End as It Began and the marks come along.

- The list beside **Add a Body** picks which body the view shows.
- From then on, each body has its own place, holds and marks, for small fixes. V's clip is shared: a change to it is in the move with everyone. A hold marked by a click keeps its distance from the bone, so look at it on the new body.
- When the first person's clip is applied again, the tab says which body is behind. **Match** fits the new motion to it, and that body's own changes are kept and done again on top. If that clip was changed in Blender, Match asks first, since the Blender work is lost.
- Apply the first person's clip before **Add a Body**, so the new body moves the same.

### Taking a pair apart

**Take Apart** asks first, then forgets where the two stand from each other: it deletes the pair's `.pair.json`, and its files for the game if it was made for the game. Both clips stay in the project. The same move on its other bodies stays.

### Make for Game

**Make for Game**, at the bottom of the Pair tab, writes the pair into your project as files a mod plays. Nothing of the game is replaced.

- The pair must be in your open project. A pair on EDGEanim's Desk goes in with **Add to Project** first.
- It takes the clips as applied, and refuses while either has changes not applied: **Apply** or **Revert** them first.
- It makes every body of the pair at once. The tab then says **Made**, or **Changed since it was made** when a clip or the place changes later.
- A message says what was made, with any warnings, and offers **Pack and Install** and **Open Script**.

| Written | What it is |
|---|---|
| `source\archive\<mod>\pairs\<pair>\` | The two clips and two workspots, V's and the other person's. Each body of the pair gets a folder of its own |
| `source\archive\<mod>\pairs\<mod>.es` | The mod's own list of pairs, one entry each |
| `source\archive\<mod>\pairs\camera.ent` | Only when V's clip has an [Action Camera](#the-action-camera) |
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

### Try it: a handshake in the game

You need a project open, a made clip for V, and Codeware in the game. Making a clip from words costs Uthana credit; **Make for V** on a game clip, or **New** in [EDGEanim](edgeanim-vscode.html), costs nothing.

1. Open your clip for V. Click the **Pair** tab and press **Add a Person**.
2. Under **Standing still, to edit**, pick **Man (average)** and press Enter to keep the name. In a few seconds he stands in front of V.
3. Set **Ahead** to `0.9` and **Facing** to `180`, so he faces V a little less than a metre away.
4. Press **Edit** beside his name. In his tab, at about 1 s, click his right hand, press **Move** and drag its arrows forward to meet V's. Press **Apply**, and go back to V's tab.
5. Pose V's right hand forward the same way, and press **Apply**.
6. In the Pair tab, pick `<V's clip>: right hand` and the place **right palm**. Put the time marker where the hands meet and press **Hold**. Do the same for his right hand on V's right palm.
7. Tick **End as It Began**. Type `shake` and press **Add Mark** where the hands meet.
8. Press **Make for Game**, then **Pack and Install** in the message.
9. Start the game, load a save in first person with no weapon in hand, look at a man of average build within 4 m and press `/`. They shake hands, and the pair's name with `shake` shows at the top of the screen. Afterwards V can walk again.

## Workspots

A **workspot** is a place in the game where someone does something: sits on a stool, leans on a rail, smokes, types. The file (`.workspot`) says how a person gets in, what they do there and how they leave, and names the clips for each.

1. Run **REDcode: Find Workspots...** from the Command Palette and type a word, such as `cellphone`. It searches the workspots' paths. **Read Clip Names**, at the top, also lets you search by the clips they play; it takes about 3 minutes, once per game version.
2. Pick one. It opens on its animations, with its parts as a tree: the way in, the sequences, the random picks and the ways out.
3. Pick who plays it: V's woman's or man's body, or one of the bodies it has clips for.
4. Press **Play Through** to watch it as the game plays it for someone who walks up: in, the idle, each clip, and out. Or click one row to see only that clip.

**Make for V** turns what you see into a new clip for V in your project, ready to change on the timeline. In a workspot it can be the whole walk Play Through plays, or only the clip shown. On any game clip of a man, a woman or V it works on that clip. It uses no AI service and costs nothing.

## Try it: walkthroughs

Each starts from a made clip open in its tab. If you don't have one yet, do the first.

### Make your first clip

About $0.50 of Uthana credit.

1. Open a project. In Game Assets, filter for `stand__2h_on_sides` and open `generic_male_average__stand__2h_on_sides__01.anims`.
2. Click the **Clip** tab. Type `a man stands relaxed, then crosses his arms and taps his right foot`.
3. Leave **For** on Man (average) and **New Clip** picked, and press **Generate, $0.50**.
4. In a minute or two, the new clip opens in its own tab and plays. The Project view shows its set under `anims`.

### Stop a foot sliding

1. On your made clip, click the **Edit** tab. Under **Feet**, a lit **Pin** marks a foot that slides more than 1 cm.
2. Press **Pin All Sliding**, then **Apply**.
3. The Feet now read near 0 cm, and the feet stay put when it plays.

### Raise a hand on the timeline

1. Stop the clip at about 2 s.
2. Click the right wrist in the view. **Move** is lit in the corner.
3. Drag the green arrow up. The hand rises and the arm bends after it. A **Right Hand** move appears on the timeline around the playhead, with a blend after it.
4. Press **Play**: the hand rises into the key, holds, and blends back into the motion.
5. Click **Turn** in the corner and drag a ring to turn the hand at the same moment.
6. Press **Apply**.

### Make a fist

1. Put the playhead where the hand should close.
2. Click the right wrist to grab it.
3. Under **Pose** in the view's corner, pick **Fist** and drag **Amount** to the right. The hand closes as the game's own fist does, as one move on all its finger bones.
4. To bend one finger only, grab a finger joint and drag **Curl**.
5. Press **Apply**.

### Lay a game clip on a hand

1. **Add…**, **Animation: a game clip…**. The first time, press **Read Clips** and wait about two minutes.
2. Type `fists`. Pick one of the photo mode poses, such as `idle__fists`, which hold a hand pose in a single frame.
3. Press **Add**. It lands at the time marker, on a new track.
4. In the bar, set **On** to the right hand, so only the hand takes the pose.
5. Drag the block's edges to hold the pose as long as you want, and click a red jump tick to blend into it.
6. Press **Apply**.

## Edit in Blender

**Edit in Blender**, in the Edit tab, opens the clip as it plays now, steps and all, on the base body in [Blender](other-tools.html#blender), at 30 frames a second with the clip's frames as Blender's range. Pose it there and key what you change.

- Each time you save in Blender (`Ctrl+S`), what you saved becomes the clip's **new start**: REDcode fits it onto the rig, folds the steps into it and empties the list, and the view here rebuilds in place.
- **Undo** in the Edit tab brings back the clip before Blender, with its steps. **Redo** takes the Blender version again.
- While Blender is open, a **Blender** item shows in the status bar. Closing Blender ends the watch.
- The clip has a key on every frame, so a key you add on one frame changes that frame only: a one-frame flick. Delete the bone's keys around the moment first, or key a few frames.

## Keeping a clip

| To | Do |
|---|---|
| Use it in another project, or in EDGEdirector | Right-click the clip's `.anims` or its record in the Project view, **Add to Library**. It becomes one animation item in the [EDGE Library](../library.html). The same clip again offers **Update It**, and **Add to Project** from the Library brings it back as a made clip |
| Put it in a mod | [Pack the project](pack-install.html). A **Replace Clip** plays wherever the game played the clip it replaced. A new clip needs something to play it, such as a scene in [EDGEdirector](../edgedirector/) or [EDGEanim](edgeanim.html) |
| Play two people together from your mod's script | [Make for Game](#make-for-game) in the Pair tab, then pack |
| See it in the game now | With [EDGEanim](edgeanim.html) running, pick the clip under **Custom animations** and press **Play**. It packs and swaps the project in first |

Assistants can do all of this too, through REDcode's MCP server: make a clip (for the big man too), read its steps and edit them. See [Assistants and MCP](assistants.html).
