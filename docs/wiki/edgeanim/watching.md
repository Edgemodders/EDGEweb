---
title: "The animation view: watch animations, synced sets and workspots"
nav_title: The animation view
section: EDGEanim
order: 4
description: "EDGEanim's animation editor, REDcode's animation view: play any animation on a body with its muscles and head, with root motion, from up to four sides at once, play a synced set together, make a copy of a game animation to edit, and open the game's workspots."
reviewed: 2027-01-02
---

# The animation <span class="y">view</span>

An animation file (`.anims`) opens in REDcode on a 3D view of a body playing it. This is EDGEanim's editor: every view in [EDGEanim in VS Code](in-vscode.html) opens it, and so does any `.anims` file in REDcode's own Project and Game Assets views. From there you can [make new animations](making.html), [change them](editing.html) on [a timeline](timeline.html), put [a second person](pairs.html) beside the first, and pack it all into a mod.

| On this page | |
|---|---|
| [The animation view](#the-animation-view) | Playing an animation on a body, its muscles, root motion, the panel beside it, Edit a Copy |
| [Two or four views at once](#two-or-four-views-at-once) | The same moment from up to four sides: Orbit, Eyes, Action, Front, Side, Top |
| [Synced sets](#synced-sets) | Several characters' animations played together |
| [Workspots](#workspots) | The game's sitting, leaning and smoking spots, played through, and made into animations for V |

## The animation view

An `.anims` file opens on an **Animations** view. It lists the file's animations with their length, and plays the one you pick on its **rig**, the skeleton the animation moves.

The panel at the side has three tabs, and two more, **Edit** and **Pair**, on an animation you made. Each has the panel's whole height:

| Tab | Holds |
|---|---|
| **Make** | The Make panel, to [make an animation](making.html#making-a-clip) |
| **Edit** | The Edit panel, to [edit an animation you made](editing.html#editing-a-made-clip). One you have edited opens on it |
| **Pair** | A second person beside this one, for a handshake, a throw or a counter. See [Two people](pairs.html) |
| **Animations** | The file's animations, with their lengths, a **Use** button on each, and a [synced set](#synced-sets) when there is one |
| **Bones** | Every bone of the rig as a tree, with a filter. A click chooses a bone and lights it in the view. See [Choosing bones](timeline.html#choosing-bones) |

**The panel is a drawer.** To give the 3D view its space, click the small arrow in the middle of the divider, press **P**, or drag the divider to the edge. A narrow strip with the tabs' names stays. Click a name to open the panel on that tab, or press **P** again. REDcode remembers whether it was open.

What's on the view:

- A man's, a woman's or a big man's animations play on the game's plain grey **base body** for that build, and V's on **V's own body**. The toolbar says which rig and which body: `Rig man_base.rig`, `On Base male body`.
- Each body has the game's plain **head** for its build, with skin and eyes, so [Eyes](vs-eyes.html#eyes-and-the-action-camera) shows how much of V's view another person's face fills. In Eyes, V's own head is left out, as in the game.
- **Muscles** moves the body's muscle and twist helpers as the game does, so shoulders and chest keep their shape with the arms crossed. Turn it off to compare. The first animation on each body takes a few seconds longer while REDcode reads how the muscles move.
- Other rigs, such as a vehicle's, show **bones** only: lines and dots for the bones and joints.
- **Body** and **Bones** switch each on and off. **Frame** fits the view to the whole animation.
- **Root motion** moves the whole rig through the scene as the animation moves it, such as a soldier dropping from an AV and walking off, and the view follows. It's off at first, and REDcode remembers your choice.
- Under the view are the media buttons: jump to the beginning, step back a frame, play backward, stop, play forward, step forward a frame, jump to the end. **Play** and **Play Backward** turn into **Pause** while they play, and **Stop** goes back to the start. Beside them are a bar to drag through the animation, **Loop** and the speed.
- With the 3D view clicked, `Space` plays or stops, the arrow keys step a frame, and `Home` and `End` jump to the beginning and the end.
- When an animation moves no bones, a line under the view says so: it holds one pose, or it only carries the whole rig and shows with **Root motion** on.
- On a character's [lip sync](../redcode/lipsync.html) set, **Open in Lip Sync** in the bar opens the Lip Sync editor at the picked animation's line.
- **Tree** shows the file's data; **Animations** goes back to where you were.
- The book at the top right of the tab opens this page, in a tab of the editor.
- A large file takes about a minute to open the first time, and is quick after that. While the view gets ready, it says what it is waiting on, with a spinner.

### Edit a Copy

The game's own animations are view-only: you can watch them, not move their bones. Click the body of one and a note says so, with an **Edit a Copy** button. The same button is in the view's bar.

**Edit a Copy** makes a copy of the animation shown, with a timeline, and opens it. With [EDGEanim](in-vscode.html) installed, the copy goes on its Desk; without it, into your open project. The game's file stays as it was.

Copies are for an average man or woman, a big man, or V. On any other rig, such as a vehicle's, the note says why no copy can be made.

**Try it.** In Game Assets, filter for `synced__q001_00c__male_average` and open the `.anims`. Pick `synced__q001_00c_trauma_arrives_soldiers__land_v1__soldier_01`: the body crouches and drops, in place. Turn on **Root motion**: it travels about 14 metres, and the view follows it.

{% include shot.html caption="The animation view" src="/assets/shots/redcode/animations-view.png" alt="A game .anims file open on the animation view: the grey base male body crouching to drop, on the grid, the toolbar with Frame, Body, Bones, Muscles, Root motion and the rig and body names, and the side panel's three tabs with the list of 13 animations and a Synced set under it." shows="An .anims file open on the animation view: the base male body on the grid, the toolbar with Frame, Body, Bones, Muscles and Root motion and the rig and body names, and the side panel's tabs (Make, Animations and Bones on a game file) with the list of animations." %}

## Two or four views at once

Look at a move from several sides at the same moment, such as through V's eyes and from the front. The list in the view's bar that says **1 View** has **2 Views** and **4 Views** too.

- The **main view** has a yellow border and says **Main view**. You pose, aim and key there.
- Each other view has a list of its own at its top, to pick what it shows.
- All of them play together, and show changes you haven't applied yet. Drag a hand in the main view, and it moves in every view.

| A view can show | What you see | The mouse there |
|---|---|---|
| **Orbit** | The body from outside | Drag to turn, right-drag to slide, wheel to zoom |
| **Eyes** | What V sees. Only on an animation for V | Nothing to drag: aim in the main view |
| **Action** | The [Action Camera](vs-eyes.html#the-action-camera). Only on an animation with a timeline | Nothing to drag: key it in the main view |
| **Front**, **Side**, **Top** | A flat picture from the front, from the person's right, or from above. Near and far things are the same size, so you can compare heights and distances by eye | Drag to slide, wheel to zoom |

**Swap**, beside a view's list, makes that view the main one, and the main one goes to its place. So you can aim V's eyes in the large view and see the body from outside in the small one, then swap back.

With **2 Views** they stand side by side, or one over the other when the space is tall. REDcode remembers how many views you use and what each shows, for every animation. **Apply** leaves their cameras where you put them.

{% include shot.html caption="Four views of one moment" shows="An animation for V in the animation view with 4 Views picked: the main view top left with its yellow border and the words Main view, a hand grabbed with its arrows, and Eyes, Front and Side in the other three, each with its list and Swap. The timeline is under them." %}

## Synced sets

Some animations are one part of a moment several characters play together. The Trauma Team's landing, for example, is an animation for the AV and one for each soldier, each in its own `.anims` file. Pick such an animation, and a **Synced set** section under the list, in the **Animations** tab, names the others in the same folder, each with a colour and a tick.

- **Play the Set** turns on Root motion and plays them together on one clock, each on its own rig, placed where the game puts them. A row says **placed** once it is; hover it to see how. **Stop the Set** shows the one animation alone again.
- Play, pause, the time bar, Loop, speed, **Body**, **Bones** and **Frame** act on every member.
- Untick a member to hide it. The player's male and female files are alternatives: ticking one unticks the other.
- Turning **Root motion** off stops the set.

**Try it.** In the landing above, press **Play the Set**. The AV and the second soldier join. At the start both soldiers are inside the AV; at the end they stand on the ground out from it, about 4 metres apart.

{% include shot.html caption="A synced set" src="/assets/shots/redcode/viewers-synced-set.png" alt="The Trauma Team landing playing as a set at 6.36 seconds: the AV's bones in orange and two soldiers' bodies standing apart on the ground, with the Synced set section listing soldier_01, av and soldier_02, the last two ticked and marked placed, and Stop the Set." shows="The Trauma Team landing playing as a set: the AV's bones and two soldiers' bodies, and the Synced set section under the animation list with three ticked members marked placed." %}

## Workspots

A **workspot** is a place in the game where someone does something: sits on a stool, leans on a rail, smokes, types. The file (`.workspot`) says how a person gets in, what they do there and how they leave, and names the animations for each.

1. Run **REDcode: Find Workspots...** from the Command Palette and type a word, such as `cellphone`. It searches the workspots' paths. **Read Animation Names**, in the list, also lets you search by the animations they play; it takes about 3 minutes, once per game version.
2. Pick one. It opens on its animations, with its parts as a tree: the way in, the sequences, the random picks and the ways out.
3. Pick who plays it: V's woman's or man's body, or one of the bodies it has animations for.
4. Press **Play Through** to watch it as the game plays it for someone who walks up: in, the idle, each animation, and out. Or click one row to see only that animation.

**Make for V** turns what you see into a new animation for V in your project, ready to change on the timeline. In a workspot it can be the whole walk Play Through plays, or only the animation shown. On any game animation of a man, a woman or V it works on that one. It uses no AI service and costs nothing.
