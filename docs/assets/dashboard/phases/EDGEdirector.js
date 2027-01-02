window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdirector"] = {
 "checkedBy": "EDGEdirector session, 2026-12-29 (LN and MA added; PG, LV and D6 brought up to date on 2026-12-26 and 28), from docs/testing.md, \"The owner's tests\"",
 "phases": {
  "D1": {
   "summary": "The scene editor: a timeline with tracks and clips, like a video editor's. Scenes are kept on the Desk, EDGEdirector's own list of your work.",
   "built": "Built on 2026-11-16 as EDGEdirector 0.0.3; in 0.0.38 today, on main. Nothing of EDGEdirector is released.",
   "left": [
    "The owner's Test A (about 10 minutes, in VS Code). Every round by script has passed; the owner's own look at the feature is the other half of the release gate"
   ],
   "notes": "A scene file named on the command line when VS Code starts opens as text: a limit of VS Code's, not a fault.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: The scene editor",
     "url": "https://edgemodders.ai/wiki/edgedirector/editor.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test A: The editor",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor",
     "ref": "DR5",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The timeline works by hand: clips move, trim, split and undo, the scene plays, and it opens again from the Desk as it was left.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once"
     ],
     "before": "Open the **EDGEdirector** icon in the activity bar. The **Desk** view is at the top of its side bar. Nothing of the game is needed for this test.",
     "steps": [
      {
       "n": "S1",
       "do": "In the Desk, **New Scene**, name it `Spot`. **Add Track**: Actor, then Audio. Add two clips to the Actor lane. Drag one, drag an edge, put the playhead in one and press **S**. Press Ctrl+Z three times",
       "expect": "Clips move, snap and never overlap. The edge trims by frames. S cuts the clip in two. Each Ctrl+Z takes one change back",
       "done": true
      },
      {
       "n": "S2",
       "do": "Press Space, then Space again. Ctrl+S, close the tab, click `Spot` in the Desk",
       "expect": "The playhead runs in real time and stops. The scene opens as it was left",
       "done": true
      },
      {
       "n": "S16",
       "do": "New in EDGEdirector 0.0.39, which is not installed on your PC yet (it has 0.0.38): rest the pointer on a clip for half a second. Then on a clip too narrow to show its name, and on a transition",
       "expect": "A small box by the pointer: what the clip is, when it plays, and where it is from. A narrow clip's box also has its name. It goes when the pointer leaves or presses"
      }
     ],
     "after": "Keep the scene `Spot`: Test B goes on with it.",
     "report": "Pass or not for S16, and whether the tooltip says the right things at the right size.",
     "result": "S1 and S2 passed with the owner on 2026-12-07, on 0.0.38 (\"Everything passed\"). S16, a clip's tooltip, was asked for by the owner in that sitting and is built in 0.0.39: not run. The full test S1 and S2 are drawn from, D1 Timeline (23 steps), passed by script.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test A"
    }
   ]
  },
  "D2": {
   "summary": "Who acts and what they do: the people of the game as actors, the game's animations in a view you can search, and an animation put on an actor's track as a clip. An animation must be made for the actor's skeleton, and one that is not is marked.",
   "built": "Built on 2026-11-16 as EDGEdirector 0.0.4 to 0.0.6; in 0.0.38 today, on main. It reads the game's files through REDbridge 0.14.0 or later. A clip made in REDcode is listed too, from a project and, with REDcode 0.10.18 or later, from the Library.",
   "left": [
    "Nothing: every round by script passed, and the owner's Test B passed on 2026-12-07. A release still waits on the other phases"
   ],
   "notes": "The first read of the game takes about five and a half minutes, once for each game version. Dragging an animation onto a lane is not built: **Add to Track** (the **+**) is the way.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Actors and animations",
     "url": "https://edgemodders.ai/wiki/edgedirector/actors.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test B: Cast and animations",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game's files",
     "ref": "DR6",
     "time": "about 15 minutes, after the first read of the game",
     "cost": "nothing",
     "what": "The game's animations are listed and searched, an actor is chosen for a track, an animation lands on the track, and a clip made for another skeleton is marked and kept.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)",
      "For S7: a terminal in the folder `E:\\Modding\\Cyberpunk 2077\\EDGEdirector`, with Node"
     ],
     "before": "The first **Read the Game** takes about two minutes for the files and about three and a half more for the animations, once for each game version; if the Animations view already lists the game, it is done. Use the scene `Spot` of Test A, or a new scene with two Actor tracks.",
     "steps": [
      {
       "n": "S3",
       "do": "Open the **Animations** view, **Read the Game**. When the status bar's count is done, open **Game** down to an animation file and open it. Search `sit chair`",
       "expect": "About 14,000 files in folders. A file opens to its animations with their lengths. The search lists animations with both words",
       "done": true
      },
      {
       "n": "S4",
       "do": "Click the Actor lane's head, **Choose Actor...**, type `judy`, pick Judy Álvarez and an appearance. On a second Actor track choose **V (the player), feminine body**",
       "expect": "The track takes the actor's name and the inspector shows Record, Appearance and Rig (`woman_base`). V needs no appearance. V is not offered on the other track",
       "done": true
      },
      {
       "n": "S5",
       "do": "Select Judy's track, turn on **Only What Fits the Selected Actor**, click the **+** on an animation. On the clip set Speed to 2, then Loops to 3. Add a second clip right after it, then set the first one's Loops to 9",
       "expect": "The clip lands at the playhead, as long as the animation, and is selected. It gets half as long, then three times that, with marks where it starts again. Loops 9 is refused with a message and the box goes back to 3",
       "done": true
      },
      {
       "n": "S6",
       "do": "**Change Actor...** on Judy's track to a man. Then save, close and reopen the scene",
       "expect": "Every clip is hatched red and the inspector says Unfit and why. Nothing is removed. Reopened, it is the same",
       "done": true
      },
      {
       "n": "S7",
       "do": "In the terminal run `node tools/made-anim-sample.mjs`. Click **Refresh** in the Animations view, click the **+** on `Sample wave`. Then run `node tools/made-anim-sample.mjs --remove`",
       "expect": "In the **Animations** view, above **Game**, a row named **Library** with `Sample wave`, 2.40 s, under it. This is not the separate **Library** view, which is empty until scenes can be kept in the Library (a later phase); and with a search or a filter on, the Animations view is a flat list with no such row. The clip `sample_wave` lands on the track as a made animation. After the remove and a Refresh the row is gone and the clip stays. The script writes one sample item into your EDGE Library and takes it out again",
       "done": true
      }
     ],
     "after": "Set Judy's track back to Judy (**Change Actor...**) and save: Test C goes on with this scene.",
     "report": "Nothing more: it passed.",
     "result": "Passed with the owner on 2026-12-07, on 0.0.38. S3 to S6 all work. S7: the Library row was hidden at first, because S5 leaves **Only What Fits the Selected Actor** on and a filter makes the view a flat list; with the row found, \"it works\". From it the owner asked for one Library view and a Project view, built as 0.0.41 (the phase LV): there `Sample wave` is in the Library view, not in Animations. The full tests it is drawn from passed by script.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test B"
    }
   ]
  },
  "D3": {
   "summary": "A 3D view above the timeline: each actor as a grey body in the pose under the playhead, playing in time with the scene.",
   "built": "Built on 2026-11-16 as EDGEdirector 0.0.9; in 0.0.38 today, on main.",
   "left": [
    "Nothing: every round by script passed, and the owner's Test C (S8) passed on 2026-12-07. A release still waits on the other phases"
   ],
   "notes": "Bodies are grey, with no clothes' colours or faces: the preview is for timing and poses. V shows as the game's base body with no head, since no V with a head can be exported from the game's files.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: The 3D preview",
     "url": "https://edgemodders.ai/wiki/edgedirector/preview.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test C: Preview, transitions and sequences (S8, the 3D preview)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game's files",
     "ref": "DR7",
     "cost": "nothing",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)"
     ],
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test C",
     "time": "about 4 minutes",
     "what": "The 3D view above the timeline shows each actor as a grey body in the pose under the playhead, and plays in time.",
     "before": "Open the scene of Test B (S4 to S6), with Judy's track set back to Judy. The owner's tests are done in order: a later test uses what an earlier one made.",
     "steps": [
      {
       "n": "S8",
       "do": "Drag the playhead through Judy's clips, then press Space. Select V's track and set **Turn (°)** to 180. Drag in the view, then click **Frame**",
       "expect": "Two grey bodies stand side by side above the timeline. V's has no head, and the line says it stands in for your V. Judy takes the pose under the playhead and plays in time. V turns round. The view orbits, and Frame fits both",
       "done": true
      }
     ],
     "report": "Nothing more: it passed.",
     "result": "Passed with the owner on 2026-12-07, on 0.0.38. The full test, D3 Preview (17 steps), passed by script."
    }
   ]
  },
  "D4": {
   "summary": "Transitions between two clips (Blend or Inertial), and sequences: a run of clips and transitions saved by itself and used in many scenes as one block.",
   "built": "Both parts built on 2026-11-16 as EDGEdirector 0.0.12 and 0.0.13; in 0.0.38 today, on main.",
   "left": [
    "Nothing: every round by script passed, and the owner's Test C (S9 and S10) passed on 2026-12-07. A release still waits on the other phases"
   ],
   "waitsOn": [
    "REDnode #46: how the game's own blend at a clip change compares with the preview's transitions is not measured yet. It does not hold the test up"
   ],
   "notes": "A transition is the preview's: the game blends in its own way at each clip change, and the inspector says where the two will differ.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Transitions and sequences",
     "url": "https://edgemodders.ai/wiki/edgedirector/transitions.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test C: Preview, transitions and sequences (S9 and S10, transitions and sequences)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game's files",
     "ref": "DR7",
     "cost": "nothing",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)"
     ],
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test C",
     "time": "about 6 minutes",
     "what": "A transition takes the body from one clip into the next with no jump, and a run of clips saved as a sequence plays on another actor.",
     "before": "Go on in the scene of S8. The owner's tests are done in order: a later test uses what an earlier one made.",
     "steps": [
      {
       "n": "S9",
       "do": "Give Judy two clips end to end. Put the playhead near the join, **Add Transition**. Drag the playhead through it, then play. Set **Method** to Inertial and play again. Then drag the transition a little to the left, so that it starts before the second clip does and still lies over the join. Then drag it right away from the join, onto the middle of a clip",
       "expect": "The body moves from one clip into the other with no jump, with both methods. Lying over the join but not starting on it, the transition has a short yellow bar at its left end, and the inspector says **Preview only** (the game makes its own join where the second clip starts). Right away from the join it is dimmed and the inspector says it joins nothing",
       "done": true
      },
      {
       "n": "S10",
       "do": "Select Judy's two clips and click **Save as Sequence**; name it and keep the clips. Give a second actor track another woman, select it, and click the **+** on the sequence in the Desk. Play. Double-click the block",
       "expect": "The Desk lists the sequence under **Sequences**. One block lands on the second track and that actor plays the same movement. The sequence opens in its own tab with one lane and a grey base body",
       "done": true
      }
     ],
     "after": "Save the scene. Tests E to I can use it in the game: put the first actor at Right -1 and the second at Right 1, both Turn 180.",
     "report": "Nothing more: it passed.",
     "result": "Passed with the owner on 2026-12-07, on 0.0.38: S9 and S10 work; S9's yellow bar and Preview only were found once the step was reworded (the transition is dragged a little, still over the join). The full tests, D4a Transitions (15 steps) and D4b Sequences (19 steps), passed by script."
    }
   ]
  },
  "D5": {
   "summary": "Playing a scene in the running game: spawned people stand in front of V, or on a set built in EDGEbuilder, and act the scene in time. The editor also says where the game will not match the preview.",
   "built": "All four parts built by 2026-11-17 (sets, the cue sheet, the player, Play in Game); in 0.0.38 with the game app 0.7.3 on your PC. A scene played in the game for the first time on 2026-11-20. The player of this phase became the game app (DR1). On main since 2026-12-07 (0.0.40 with the game app 0.8.0, not installed on your PC): Play in Game reaches the game through REDnode, with your Allow in the game, in place of a folder of files; not run in VS Code or in the game.",
   "left": [
    "The owner's Test D (S11 and S12) passed on 2026-12-08",
    "The owner's Test E in the game (about 30 minutes): E1, E2, E3 and E5 pass; E4 and E6 to E14 are open"
   ],
   "waitsOn": [
    "The owner: Test E needs the game running",
    "REDnode #47: V as an actor in the game. Today only people the scene spawns act",
    "EDGEbuilder #6: a vehicle kind for sets"
   ],
   "notes": "A set that EDGEbuilder itself saved has not been read yet; the rounds by script used a hand-written file. In the game a clip has no start point and no speed, and a walk does not move its actor.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Playing in the game",
     "url": "https://edgemodders.ai/wiki/edgedirector/director.html"
    },
    {
     "label": "Wiki: Sets",
     "url": "https://edgemodders.ai/wiki/edgedirector/sets.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test D: Sets and what the game will not match (S11 and S12)",
     "status": "passed",
     "ranBy": "owner",
     "ref": "DR8",
     "cost": "nothing",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test D",
     "where": "in the editor, with the game's files",
     "time": "about 6 minutes",
     "what": "The inspector says where the game will not match the preview, and an EDGEbuilder scene from your Library opens as a set with a track for each of its people.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)",
      "For S12: an EDGEbuilder scene that has people in it, saved in your EDGE Library (`Documents\\EDGE Library`). A set that EDGEbuilder itself saved has not been read yet: every round by script used a hand-written file"
     ],
     "before": "Open the scene of Test C. The owner's tests are done in order: a later test uses what an earlier one made.",
     "steps": [
      {
       "n": "S11",
       "do": "Select one of Judy's clips and type 1 in **In (s)**",
       "expect": "**In the game** appears in the inspector and says the game starts the clip from its beginning",
       "done": true
      },
      {
       "n": "S12",
       "do": "Open the **Sets** view and click the **+** on your EDGEbuilder scene",
       "expect": "A scene opens with a track for each person, their bodies standing in the preview as the set has them, and grey boxes for its props",
       "done": true
      }
     ],
     "report": "Nothing more: it passed.",
     "result": "Passed with the owner on 2026-12-08, in the F5 window (0.0.44, then 0.0.45): S11's box showed the browser's \"Please enter a valid value\" tooltip, which 0.0.45 takes away. The full tests, D5b The cue sheet (10 steps) and D5a Sets (14 steps), passed by script."
    },
    {
     "name": "Test E: EDGEdirector in the game: play",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game, with VS Code beside it",
     "ref": "DR9",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "The game app opens a scene from the Desk and plays it in the game: people spawn in front of V and act in time. It answers the plan's questions G1 to G7 about how the game matches the preview.",
     "needs": [
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block",
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once (for E6, E10 and E12)",
      "For E13: a scene made on a set near V (Test D, S12)"
     ],
     "before": "In the game press F10 and open REDnode's Mod Manager. Switch **EDGEdirector** on and allow **bridge** and **archives**: a first Play without the bridge permission fails with a line that says so. Say what you see at each step. The game app's own record of a play is `%LOCALAPPDATA%\\EDGEdirector\\play\\state.json` (each jump's lateness in ms is under `late`). E1, E2, E3 and E5 passed on 2026-11-20 on an older build (the game app 0.5.0); they are worth a look again, since the app has changed name and version. Pause and the held last pose (E8, E8b) have never run in the game.",
     "steps": [
      {
       "n": "E1",
       "do": "In the game press F10, open the Mod Manager, switch **EDGEdirector** on, allow **bridge** and **archives**, and pin it to the launcher",
       "expect": "Its window opens at the right. **Scenes** lists the Desk's scenes, the last changed first. The line at the bottom reads Ready and the game app's version, 0.7.3. No second entry named EDGE Director is in the list",
       "done": true
      },
      {
       "n": "E2",
       "do": "Click the scene `Test E` (or the scene of Test C)",
       "expect": "Its name, \"in front of V\", a strip with a lane for each track and the clips' names, and under **In the game** what the game will not match. Say how the window sits over the game, and whether its size suits watching a scene",
       "done": true
      },
      {
       "n": "E3",
       "do": "Press **Play**",
       "expect": "The line reads Writing 2 workspots, Spawning, Starting the cast, Playing. Two people stand about 3 m in front of V and play. G1: are they at their marks, and in time with each other and with the playhead on the strip? G7: how long from the click to the first movement? (5 s on 2026-11-20)",
       "done": true
      },
      {
       "n": "E4",
       "do": "The same play, at its start",
       "expect": "G2: does either person show a T pose (standing stiff, arms out) before the scene starts?"
      },
      {
       "n": "E5",
       "do": "Look at where they stand and face",
       "expect": "G3: is the first actor on V's left and the second on V's right, and do both face V? If not, say how they stand",
       "done": true
      },
      {
       "n": "E6",
       "do": "Watch each join, and the same join in VS Code's preview",
       "expect": "G4: how does the game's blend look against the preview's Blend and Inertial?"
      },
      {
       "n": "E7",
       "do": "While it plays, drag the playhead on the strip's ruler to the middle. Then press **Start Again**",
       "expect": "Both people go to the clips of that moment at once and play on from there; the time follows. Start Again: they go to their first clips. Nobody is removed or spawned"
      },
      {
       "n": "E8",
       "do": "Switch **Loop** on and let the scene end. Then switch Loop off and let it end again",
       "expect": "With Loop the scene starts again by itself, with the same people. Without it the line says the scene has ended and the cast holds its last pose: each person stands still in the last pose of their last clip, and the playhead stays at the strip's right edge. Never tried in the game"
      },
      {
       "n": "E8b",
       "do": "While it plays press **Pause**; then **Resume**",
       "expect": "Pause: everybody holds still mid-movement, the playhead stops, the button reads Resume and the line reads Paused. Resume: they move on from where they were, in time with the playhead. Say whether anyone jumps or starts their clip again. Never tried in the game"
      },
      {
       "n": "E8c",
       "do": "Drag the bar under the strip down and up; with more lanes than fit, scroll the lanes",
       "expect": "The strip gets taller and shorter, and the lanes scroll inside it. The size is kept when the window is opened again"
      },
      {
       "n": "E9",
       "do": "Under **Cast**, look at the rows; click one; press **Go There** on the other",
       "expect": "Each actor with the clip they play now and their distance from V. The clicked actor has a pin with their name over them in the world, and their lane's name is lit. Go There puts V in front of that actor, facing them: say where V lands. Go There moves V in your save's world"
      },
      {
       "n": "E10",
       "do": "In VS Code, trim one clip short and give another Loops 2; save. In the game press **Stop**, look at the strip, press **Play**",
       "expect": "After Stop the strip shows the changed clips within a few seconds. G5: does the short clip end where the next begins, and does the repeated one repeat, as in the preview? G7: how long is the wait this time?"
      },
      {
       "n": "E11",
       "do": "Press **Stop**, then **Play**",
       "expect": "G6: is everybody gone after Stop, and does the second play start clean, with two people only?"
      },
      {
       "n": "E12",
       "do": "In VS Code click **Play in Game**, then **Play Anyway**",
       "expect": "The scene plays as from the window. VS Code's playhead runs; the game app's line reads Playing (from VS Code), and its list marks the scene In the game. **Stop in Game** in VS Code removes the people"
      },
      {
       "n": "E13",
       "do": "Open a scene made on a set near V, with clips on its people, and press **Play**",
       "expect": "The header reads \"on\" and the set's name. The set's props and its other people appear where the set has them, and the directed people play at their places. **Stop** removes all of it"
      },
      {
       "n": "E14",
       "do": "While a scene plays from VS Code, switch **EDGEdirector** off in the Mod Manager",
       "expect": "Its people are gone. In VS Code, within about 7 s, the line says the player stopped and the button reads Play in Game"
      }
     ],
     "after": "Switch **EDGEdirector** on again after E14. Press **Stop** before leaving: it removes the people the scene spawned. Nothing is written into your save.",
     "report": "What you saw at each step, by its number, and the answers G1 to G7. A screenshot of the window over the game is welcome: the wiki still waits for four pictures from the game.",
     "result": "Partly run by the owner on 2026-11-20, on the game app 0.5.0 with REDnode 0.68.1, the first time anything of EDGEdirector ran in the game. E1, E2, E3 and E5 pass: the app started, listed the Desk, wrote 2 workspots in 2 s, spawned 2 people and played the scene through with every jump 3 to 9 ms late; Judy stood on V's left and Panam on V's right. E4 (the T pose) and E6 (the blend) were not answered. E7 to E14 not run. From that round the game app got Pause and Resume, the held last pose, a taller strip with a sizing bar, and the playhead kept in sight at the end: none of those has run in the game.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test E"
    }
   ]
  },
  "DR1": {
   "summary": "The game app: EDGEdirector's own window inside the game, where a scene from the Desk is opened and played without going back to VS Code. In the game's Mod Manager it is listed as EDGEdirector.",
   "built": "Built on 2026-11-18; the game app is 0.7.3 today, on main, as its own file beside the extension. It is in the owner's game since 2026-12-04 and has not run there in this version. Version 0.5.0 played a scene in the game on 2026-11-20.",
   "left": [
    "The owner's Test E in the game (about 30 minutes): E1, E2, E3 and E5 pass; E4 and E6 to E14 are open",
    "Four wiki pictures from the game"
   ],
   "waitsOn": [
    "The owner: Test E needs the game running"
   ],
   "refs": [
    "DR1",
    "DR4"
   ],
   "notes": "Pause and Resume, and an actor holding their last pose at the scene's end, were added after the first run and have never run in the game.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Playing in the game",
     "url": "https://edgemodders.ai/wiki/edgedirector/director.html"
    },
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdirector/game-app.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test E: EDGEdirector in the game: play",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game, with VS Code beside it",
     "ref": "DR9",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "The game app opens a scene from the Desk and plays it in the game: people spawn in front of V and act in time. It answers the plan's questions G1 to G7 about how the game matches the preview.",
     "needs": [
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block",
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once (for E6, E10 and E12)",
      "For E13: a scene made on a set near V (Test D, S12)"
     ],
     "before": "In the game press F10 and open REDnode's Mod Manager. Switch **EDGEdirector** on and allow **bridge** and **archives**: a first Play without the bridge permission fails with a line that says so. Say what you see at each step. The game app's own record of a play is `%LOCALAPPDATA%\\EDGEdirector\\play\\state.json` (each jump's lateness in ms is under `late`). E1, E2, E3 and E5 passed on 2026-11-20 on an older build (the game app 0.5.0); they are worth a look again, since the app has changed name and version. Pause and the held last pose (E8, E8b) have never run in the game.",
     "steps": [
      {
       "n": "E1",
       "do": "In the game press F10, open the Mod Manager, switch **EDGEdirector** on, allow **bridge** and **archives**, and pin it to the launcher",
       "expect": "Its window opens at the right. **Scenes** lists the Desk's scenes, the last changed first. The line at the bottom reads Ready and the game app's version, 0.7.3. No second entry named EDGE Director is in the list",
       "done": true
      },
      {
       "n": "E2",
       "do": "Click the scene `Test E` (or the scene of Test C)",
       "expect": "Its name, \"in front of V\", a strip with a lane for each track and the clips' names, and under **In the game** what the game will not match. Say how the window sits over the game, and whether its size suits watching a scene",
       "done": true
      },
      {
       "n": "E3",
       "do": "Press **Play**",
       "expect": "The line reads Writing 2 workspots, Spawning, Starting the cast, Playing. Two people stand about 3 m in front of V and play. G1: are they at their marks, and in time with each other and with the playhead on the strip? G7: how long from the click to the first movement? (5 s on 2026-11-20)",
       "done": true
      },
      {
       "n": "E4",
       "do": "The same play, at its start",
       "expect": "G2: does either person show a T pose (standing stiff, arms out) before the scene starts?"
      },
      {
       "n": "E5",
       "do": "Look at where they stand and face",
       "expect": "G3: is the first actor on V's left and the second on V's right, and do both face V? If not, say how they stand",
       "done": true
      },
      {
       "n": "E6",
       "do": "Watch each join, and the same join in VS Code's preview",
       "expect": "G4: how does the game's blend look against the preview's Blend and Inertial?"
      },
      {
       "n": "E7",
       "do": "While it plays, drag the playhead on the strip's ruler to the middle. Then press **Start Again**",
       "expect": "Both people go to the clips of that moment at once and play on from there; the time follows. Start Again: they go to their first clips. Nobody is removed or spawned"
      },
      {
       "n": "E8",
       "do": "Switch **Loop** on and let the scene end. Then switch Loop off and let it end again",
       "expect": "With Loop the scene starts again by itself, with the same people. Without it the line says the scene has ended and the cast holds its last pose: each person stands still in the last pose of their last clip, and the playhead stays at the strip's right edge. Never tried in the game"
      },
      {
       "n": "E8b",
       "do": "While it plays press **Pause**; then **Resume**",
       "expect": "Pause: everybody holds still mid-movement, the playhead stops, the button reads Resume and the line reads Paused. Resume: they move on from where they were, in time with the playhead. Say whether anyone jumps or starts their clip again. Never tried in the game"
      },
      {
       "n": "E8c",
       "do": "Drag the bar under the strip down and up; with more lanes than fit, scroll the lanes",
       "expect": "The strip gets taller and shorter, and the lanes scroll inside it. The size is kept when the window is opened again"
      },
      {
       "n": "E9",
       "do": "Under **Cast**, look at the rows; click one; press **Go There** on the other",
       "expect": "Each actor with the clip they play now and their distance from V. The clicked actor has a pin with their name over them in the world, and their lane's name is lit. Go There puts V in front of that actor, facing them: say where V lands. Go There moves V in your save's world"
      },
      {
       "n": "E10",
       "do": "In VS Code, trim one clip short and give another Loops 2; save. In the game press **Stop**, look at the strip, press **Play**",
       "expect": "After Stop the strip shows the changed clips within a few seconds. G5: does the short clip end where the next begins, and does the repeated one repeat, as in the preview? G7: how long is the wait this time?"
      },
      {
       "n": "E11",
       "do": "Press **Stop**, then **Play**",
       "expect": "G6: is everybody gone after Stop, and does the second play start clean, with two people only?"
      },
      {
       "n": "E12",
       "do": "In VS Code click **Play in Game**, then **Play Anyway**",
       "expect": "The scene plays as from the window. VS Code's playhead runs; the game app's line reads Playing (from VS Code), and its list marks the scene In the game. **Stop in Game** in VS Code removes the people"
      },
      {
       "n": "E13",
       "do": "Open a scene made on a set near V, with clips on its people, and press **Play**",
       "expect": "The header reads \"on\" and the set's name. The set's props and its other people appear where the set has them, and the directed people play at their places. **Stop** removes all of it"
      },
      {
       "n": "E14",
       "do": "While a scene plays from VS Code, switch **EDGEdirector** off in the Mod Manager",
       "expect": "Its people are gone. In VS Code, within about 7 s, the line says the player stopped and the button reads Play in Game"
      }
     ],
     "after": "Switch **EDGEdirector** on again after E14. Press **Stop** before leaving: it removes the people the scene spawned. Nothing is written into your save.",
     "report": "What you saw at each step, by its number, and the answers G1 to G7. A screenshot of the window over the game is welcome: the wiki still waits for four pictures from the game.",
     "result": "Partly run by the owner on 2026-11-20, on the game app 0.5.0 with REDnode 0.68.1, the first time anything of EDGEdirector ran in the game. E1, E2, E3 and E5 pass: the app started, listed the Desk, wrote 2 workspots in 2 s, spawned 2 people and played the scene through with every jump 3 to 9 ms late; Judy stood on V's left and Panam on V's right. E4 (the T pose) and E6 (the blend) were not answered. E7 to E14 not run. From that round the game app got Pause and Resume, the held last pose, a taller strip with a sizing bar, and the playhead kept in sight at the end: none of those has run in the game.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test E"
    }
   ]
  },
  "DR2": {
   "summary": "Adjusting a scene from inside the game: move an actor to where V stands, nudge and turn them, and say where the scene itself plays. Each change is saved into the scene's file, and VS Code shows it.",
   "built": "Built on 2026-11-18 as the game app 0.3.0; in 0.7.3 today, on main. Not run in the game.",
   "left": [
    "The owner's Test F in the game (about 15 minutes, after Test E)",
    "Moving an actor while they play: as built it does nothing in the game, see Waits on"
   ],
   "waitsOn": [
    "REDnode #50: a move that holds on a spawned person. The game moved nobody during a workspot, nor after it was stopped (REDnode's scene spike, 2026-11-27 and 2026-11-30)",
    "The owner: Test F needs the game running"
   ],
   "refs": [
    "DR1"
   ],
   "notes": "Known limit: a change to a playing actor's place is saved and shows at the next Play, not at once.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Adjusting and pins",
     "url": "https://edgemodders.ai/wiki/edgedirector/adjust.html"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Test F: EDGEdirector in the game: adjust",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game, with VS Code beside it",
     "ref": "DR10",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "An actor's place and facing, and the scene's own place, are changed from inside the game and saved into the scene's file, where VS Code shows them.",
     "needs": [
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block",
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once, with the same scene open and saved"
     ],
     "before": "Go on from Test E, with its scene open in the game app's window. **Known before the first run:** the game does not let a spawned person be moved while they play, nor after they are stopped (REDnode's scene spike, 2026-11-27 and 2026-11-30). So in F2, F3 and F10 expect the actor to stay where they are while the scene plays; the numbers and the scene's file still change, and the next Play has them. F7 (moved while stopped) is not touched by this. Adjust on a playing actor waits for a move from REDnode that holds.",
     "steps": [
      {
       "n": "F1",
       "do": "Press **Play**. Click the first actor's name at the left of the strip",
       "expect": "Their lane's name is lit, a pin with their name is over them in the world, and **Adjust** shows their name with Right, Forward and Turn"
      },
      {
       "n": "F2",
       "do": "Walk V a few steps to one side and turn. Press **Move to V**",
       "expect": "As built: the actor stands where V stands, facing as V faces, and plays on. Expected today: the actor stays, and the numbers in Adjust change. Say which you see, and at the next Play whether they stand on the ground at the new place"
      },
      {
       "n": "F3",
       "do": "Press **Left**, **Right**, **Forward**, **Back**, then **Turn +15** and **Turn -15**",
       "expect": "Each press changes the numbers in Adjust by 10 cm, or 15 degrees. As built the actor moves at once; expected today they do not until the next Play. Say which way Left and Forward go, as V first saw the scene"
      },
      {
       "n": "F4",
       "do": "Look at VS Code",
       "expect": "The scene there has the new mark: select the actor's track, and the inspector's Right, Forward and Turn are the game app's numbers; the body in the preview stands there. Ctrl+Z in VS Code takes the last change back: say whether it does"
      },
      {
       "n": "F5",
       "do": "In the game press **The Scene Is Here**",
       "expect": "Nobody moves. The header reads \"at\" with three numbers, and **In Front of V** appears beside it"
      },
      {
       "n": "F6",
       "do": "Press **Stop**, walk V 20 m away, press **Play**",
       "expect": "The scene plays at the spot it had, not in front of V. **Go There** on an actor brings V to it"
      },
      {
       "n": "F7",
       "do": "Stopped, walk V to a new spot, choose an actor and press **Move to V**; then **Play**",
       "expect": "The mark changes with nobody in the game, and the actor then plays at that spot"
      },
      {
       "n": "F8",
       "do": "In VS Code move a clip and do not save. Look at the game app",
       "expect": "Within a few seconds a yellow box says the scene has unsaved changes in VS Code; the Adjust buttons and The Scene Is Here are off; **Play** still plays, with the scene as it was last saved"
      },
      {
       "n": "F9",
       "do": "Save in VS Code",
       "expect": "The yellow box goes within a few seconds and the buttons are on again"
      },
      {
       "n": "F10",
       "do": "While it plays press **In Front of V**",
       "expect": "The header reads \"in front of V\". As built the cast moves to stand in front of V; expected today they do so at the next Play"
      }
     ],
     "after": "The test changes the scene's file: its marks and its place. Press **In Front of V** at the end if you want the scene to play in front of V again.",
     "report": "What you saw at each step, by its number; above all whether anybody moved while playing.",
     "result": "Not run in the game. The test with a stand-in for the game, DR2 Adjust (12 steps), passed by script: VS Code shows a change from the game app at once and Undo takes it back.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test F"
    }
   ]
  },
  "DR3": {
   "summary": "Pins: named places dropped where V stands and kept with the scene. A scene can play at a pin and an actor can stand at one, and VS Code shows the pins in the inspector and the 3D preview.",
   "built": "Both parts built on 2026-11-18 (in the game as the game app 0.4.0, in the editor as 0.0.27); in 0.0.38 with the game app 0.7.3 today, on main. Not run in the game.",
   "left": [
    "The owner's Test G in the game (about 10 minutes, after Test F)",
    "The owner's Test D (S15) passed on 2026-12-08"
   ],
   "waitsOn": [
    "The owner: Test G needs the game running",
    "REDnode #50: walking a person to a pin, for a later phase"
   ],
   "refs": [
    "DR1"
   ],
   "notes": "A pin cannot be renamed yet: remove it and drop a new one. EDGEdirector follows a pin by its title; it does not read the id and facing REDnode's pins have since 0.70.0.",
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Adjusting and pins",
     "url": "https://edgemodders.ai/wiki/edgedirector/adjust.html"
    }
   ],
   "updated": "2026-12-29",
   "tests": [
    {
     "name": "Test G: EDGEdirector in the game: pins",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "ref": "DR11",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Pins are dropped where V stands and kept with the scene; the scene and an actor are put at a pin and play there.",
     "needs": [
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block"
     ],
     "before": "Go on from Test F, with the scene open in the game app's window and nothing playing. The pins are saved in a file beside the scene's file (`<scene>.pins.json`). The limit of Test F holds here too: in G6 expect the playing actor to stay until the next Play.",
     "steps": [
      {
       "n": "G1",
       "do": "Walk V to a spot. Under **Pins** type a name and press **Drop a Pin Here** (or Enter)",
       "expect": "The pin is listed with 0 m, and stands in the world with its name over it, as REDnode's pins do. Say whether typing in the box also moves V or opens anything in the game"
      },
      {
       "n": "G2",
       "do": "Walk away and drop a second pin under another name",
       "expect": "Two pins, each with its distance from V, which follows V as V walks"
      },
      {
       "n": "G3",
       "do": "Press **Scene Here** on the first pin",
       "expect": "The header reads \"at the pin\" and its name; the pin's row names \"the scene\""
      },
      {
       "n": "G4",
       "do": "Click an actor's name on the strip, then press that actor's **Here** on the second pin",
       "expect": "Adjust shows the mark with \"at the pin\" and its name; the pin's row names the actor"
      },
      {
       "n": "G5",
       "do": "Press **Play**",
       "expect": "The scene plays at the first pin, with that actor standing on the second pin"
      },
      {
       "n": "G6",
       "do": "While it plays, walk V somewhere else and press **Drop Again** on the second pin",
       "expect": "The pin in the world moves to V. As built the actor moves there at once and plays on; expected today they stand there at the next Play"
      },
      {
       "n": "G7",
       "do": "Press **Go There** on the first pin",
       "expect": "V stands at that pin"
      },
      {
       "n": "G8",
       "do": "Open REDnode's own **Pins** window. Then press **Stop**, go back to **Scenes** in EDGEdirector",
       "expect": "Say whether the scene's pins are listed in REDnode's Pins window, and under what name. Back at Scenes, the scene's pins are gone from the world"
      }
     ],
     "after": "The scene keeps its pins and its place at the first pin. Test D's last spot, S15, uses them in VS Code.",
     "report": "What you saw at each step, by its number.",
     "result": "Passed by EDGEweb's runs in the owner's game (the game app 0.12.1, REDnode 0.105.3): G1 to G8 on 2026-12-28, and G1 again on 2026-12-29 with Hide all off: the pin stands in the world with its name and distance, and typing its name does not move V.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test G"
    },
    {
     "name": "Test D: Sets and what the game will not match (S15, pins in the editor)",
     "status": "passed",
     "ranBy": "owner",
     "ref": "DR8",
     "cost": "nothing",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test D",
     "where": "in the editor",
     "time": "about 4 minutes",
     "what": "A scene's pins show in VS Code: listed in the inspector, standing in the 3D preview, and usable as the scene's place and an actor's mark.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "A scene with pins: the scene of Test G after that test, or a pin set of your own from the game (`%APPDATA%\\@rednode\\overlay\\pins`)"
     ],
     "before": "Best done after Test G, which gives the scene its pins.",
     "steps": [
      {
       "n": "S15",
       "do": "Open the scene in VS Code, click an empty part of the timeline, and under **Pins** click **Choose Pins...** and pick a file. Set **The scene's place** to a pin. Select an actor's track and set **At pin** to another",
       "expect": "The Pins section lists the pins. The pins stand in the 3D preview as yellow posts with their names, and the actor's body stands at its pin. The inspector's Right and Forward are the pin's place from the scene's origin",
       "done": true
      }
     ],
     "report": "Nothing more: it passed.",
     "result": "Passed with the owner on 2026-12-08, in the F5 window on 0.0.45, in a scene with no set and a pin set from the game (a scene on a set has no place box, which the step now says). The full test, DR3 Pins in the editor (10 steps), passed by script."
    }
   ]
  },
  "D6": {
   "summary": "The other tracks of a scene: weather, sound and camera. A weather clip changes the game's weather for its length; a sound clip plays a file of your own or one of the game's sounds; a camera clip is a shot the game's view cuts or glides to.",
   "built": "D6a Weather built on 2026-11-18 and D6b Audio on 2026-11-26; in 0.0.38 with the game app 0.7.3 today, on main; both passed in the game by EDGEweb's runs of 2026-12-28 and 29 (Tests H and I; the sound measured, not heard). D6c Camera: its plan in detail (https://edgemodders.github.io/EDGEdirector/d6c-camera.html) was agreed by the owner on 2026-12-30, and shots, cuts and glides were built the same day as 0.0.87 with the game app 0.13.0: a camera track, Shot from View, Through the Camera, and in the game two cameras that take turns. Passed by EDGEweb's runs that day: 23 of 23 steps in the editor and against the stand-in, and Test M in the owner's game, 14 of 14 (the lens was read two ways at first and is mended in 0.0.89: it is the angle over the picture's height, and the editor and the game frame a shot alike for two lenses).",
   "left": [
    "Moving shots (https://edgemodders.github.io/EDGEdirector/moving-shots.html, agreed 2026-12-30): keys from the view are built as 0.0.91 with the game app 0.14.1 and passed by script in the editor (19 of 19, EDGEweb's runs of 2026-12-30); not run in the game. A shot along a set's path is built as 0.0.94 and passed by script in the editor (16 of 16, 2026-12-31). Shot from the Clip is built and passed by script in the editor with a clip REDcode made (0.0.96, 2026-12-31). So every part is built and passed in the editor, and Test N passed in the game on 2026-12-31 (13 of 13). Left: a moving shot's camera is not frame-true in the game (about 50 steps a second against 62 frames, with gaps of 3 to 6 frames): a call that plays the keys on the game's own thread is asked of REDnode (#82)"
   ],
   "waitsOn": [
    "REDnode: a call that moves an entity along timed keys on the game's thread (REDnode #82); not urgent"
   ],
   "links": [
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html"
    },
    {
     "label": "Wiki: Weather",
     "url": "https://edgemodders.ai/wiki/edgedirector/weather.html"
    },
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdirector/d6-audio-camera-weather.html"
    },
    {
     "label": "The camera's plan",
     "url": "https://edgemodders.github.io/EDGEdirector/d6c-camera.html"
    }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Test J: The camera spike",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "ref": "DR14",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A small trial package, not EDGEdirector itself, that answers what camera tracks need to know before they are built: does the view cut cleanly, what does the lens do at a cut, what can V do during a shot, and what is V's view if the package is ended with its camera on.",
     "needs": [
      "The game running with a save loaded on open ground, with room around V",
      "REDnode 0.70.0 or later",
      "The package EDGEdirector camera spike 0.1.0. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector-camera-spike` in the game's folder"
     ],
     "before": "It needs none of the other tests first. In REDnode's Mod Manager (F10) switch **EDGEdirector camera spike (D6c)** on and open it from REDnode's list. Each button writes what it did to the window's log; the answers wanted are what you see. **Never run in the game.** It takes V's view away and sets V's scene tier, which stops V from moving; **Back to V** and **Tier back** give them back. If V is left with no view, load the save.",
     "steps": [
      {
       "n": "J1",
       "do": "**Make the cameras**, then **Cut to camera A**",
       "expect": "Say whether the view cuts at once to a camera 4 m in front of V looking back at V; whether V is in the picture, and has a head; whether the HUD stays"
      },
      {
       "n": "J2",
       "do": "**Back to V**",
       "expect": "Say whether V's own view is back at once and the right way up"
      },
      {
       "n": "J3",
       "do": "**Cut to camera A**, then **Move A to V's right**, then **Move A in front, tilted down**",
       "expect": "Say whether each move is a clean jump in one frame or a slide; whether the tilt looks down"
      },
      {
       "n": "J4",
       "do": "**Cut to camera B**",
       "expect": "Say whether the view cuts from A to B (3 m ahead and 3 m to V's right) with no frame of V's own view between"
      },
      {
       "n": "J5",
       "do": "**Cut to camera A**, then **A: lens 25**, **A: lens 80**, **A: lens 50**",
       "expect": "Say whether the lens jumps or eases, and over how long"
      },
      {
       "n": "J6",
       "do": "**Back to V, then cut to A with lens 25**; then **From B, cut to A with lens 80**. Turn the toggle off and press both again",
       "expect": "Say whether the lens is right from the cut's first frame or drifts, with the lens set before the camera goes on, and after"
      },
      {
       "n": "J7",
       "do": "**Cut to camera A**, press **Watch 10 s**, and try to walk, turn, shoot and open the menu",
       "expect": "Say what V can do, and what the view does meanwhile"
      },
      {
       "n": "J8",
       "do": "Still on camera A: **Scene tier 3**, **Watch 10 s** and try to walk; the same with **Scene tier 4** and **5**; then **Tier back**",
       "expect": "Say at which tier V can no longer walk or look, what happens to the HUD and to the view, and whether **Tier back** gives everything back"
      },
      {
       "n": "J9",
       "do": "**Back to V**, then **To A over 2 s**, **To B over 2 s**, **Back to V over 2 s**",
       "expect": "Say whether a blend time moves the view between the two over 2 s, or cuts, or does something else"
      },
      {
       "n": "J10",
       "do": "**Cut to camera A**, then turn the package off in REDnode's Mod Manager",
       "expect": "Say what the view is with the package gone. If V has no view: turn the package on, press **Back to V**; if that fails, load the save, and say so"
      },
      {
       "n": "J11",
       "do": "**Remove everything**",
       "expect": "The cameras are gone, the view is V's, the tier is as before"
      }
     ],
     "after": "Switch the package off in the Mod Manager. It can be removed from the game when camera tracks are built: ask the EDGEdirector session.",
     "report": "What you saw at each step, by its number. The answers also go to REDnode, which has no camera call yet and would make one from them.",
     "result": "Answered on 2026-12-28: J1 to J11 run by script by EDGEweb's session in the owner's game (game 2.51, REDnode 0.105.1). Cuts, moves and a cut between two cameras land within about 0.1 s; the lens jumps and must be set before the camera goes on; a blend time glides between cameras; back to V with a blend must not deactivate the old camera first; V in a shot has no head; scene tiers 3 to 5 do not hold V; with the package ended V's view comes back by itself. Nobody judged a glide by eye. Each answer is in docs/testing.md.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test J"
    },
    {
     "name": "Test H: Weather",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor, then in the game",
     "ref": "DR12",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A weather clip on the timeline changes the game's weather for its length and gives it back afterwards.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)",
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block"
     ],
     "before": "In the game press F10 and open REDnode's Mod Manager. Switch **EDGEdirector** on and allow **bridge** and **archives**: a first Play without the bridge permission fails with a line that says so. Use the scene `Test E`, or the scene of Test C. The weather is given back by itself, also when the app is switched off.",
     "steps": [
      {
       "n": "H1",
       "do": "In VS Code open the scene, **Add Track**, Weather. Try to add a second Weather track",
       "expect": "One Weather lane. The second is refused with a message"
      },
      {
       "n": "H2",
       "do": "Add a clip to the Weather lane from 2 s, about 6 s long. Select it and choose **Rain** under **Weather**; set **Blend (s)** to 3",
       "expect": "The list has the game's weathers by plain name. The clip reads Rain on the lane. Under **In the game** it says the change starts at the clip's start and that the weather goes back at its end"
      },
      {
       "n": "H3",
       "do": "Drag the playhead through the clip",
       "expect": "Inside the clip the view is tinted grey and the line over it starts with \"Weather: Rain\"; outside, neither"
      },
      {
       "n": "H4",
       "do": "Save. In the game, in EDGEdirector, open the scene",
       "expect": "The strip has the Weather lane with the Rain clip, lit"
      },
      {
       "n": "H5",
       "do": "Press **Play** and watch the sky",
       "expect": "At 2 s the weather starts to change to rain. Say how long the change takes, and whether it looks like the game's own rain"
      },
      {
       "n": "H6",
       "do": "Let it play past the clip's end",
       "expect": "At 8 s the weather starts back to what it was before the scene, over about 10 s"
      },
      {
       "n": "H7",
       "do": "Press **Start Again**; when it rains press **Stop**",
       "expect": "The weather goes back after Stop too"
      },
      {
       "n": "H8",
       "do": "In VS Code add a second weather clip right after the first, with **Sunny**; save; play in the game",
       "expect": "Rain turns to sun at the join, with no going back between them, and the weather goes back after the second clip"
      }
     ],
     "report": "What you saw at each step, by its number, and how long the change to rain took.",
     "result": "Not run by the owner. The test in VS Code with a stand-in for the game, D6a Weather (11 steps), passed by script. REDnode's own weather calls passed in the game on 2026-11-18.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test H"
    },
    {
     "name": "Test I: Sound",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor, then in the game",
     "ref": "DR13",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A sound file of your own sits on the timeline as a clip with its waveform, and is heard in time in the preview and in the game.",
     "needs": [
      "EDGEdirector 0.0.38, installed in your VS Code since 2026-12-04: the **EDGEdirector** icon in the activity bar of any window. If the icon is missing, run **Developer: Reload Window** once",
      "The game installed and not running. The game's files are read, the game itself is not started",
      "REDbridge 0.14.0 or later (REDcode's **Install REDbridge** fetches the latest)",
      "The game running with a save loaded, V standing somewhere open, outside combat. The game needs about 12 to 16 GB of RAM",
      "REDnode 0.67.2 or later, with REDbridge and Codeware",
      "The game app 0.7.3. It is in the game since 2026-12-04, as `red4ext\\plugins\\REDnode\\apps\\edgedirector` in the game's folder; it has not run there yet. The old copy named EDGE Director was moved out to `E:\\Modding\\Cyberpunk 2077\\_backups\\EDGEdirector-2026-12-04`",
      "The scene `Test E` on the Desk (`%LOCALAPPDATA%\\EDGEdirector\\desk`): Judy and Panam, each with two clips and a transition. It serves where the scene of Test C is asked for; it has no sequence block",
      "A sound file of your own a few seconds long (WAV, OGG, MP3 or FLAC; a spoken line shows the timing best)",
      "For I5's list and **Hear**: EDGEwave installed. Without it a sound's name is typed"
     ],
     "before": "In the game press F10 and open REDnode's Mod Manager. Switch **EDGEdirector** on and allow **bridge** and **archives**: a first Play without the bridge permission fails with a line that says so. Use the scene `Test E`, or the scene of Test C. Nobody has listened yet: the rounds by script could not hear, so whether sound is heard at all is yours to say.",
     "steps": [
      {
       "n": "I1",
       "do": "In VS Code open the scene, **Add Track**, Audio. Select the new track and click **Add Sound File**; pick your file",
       "expect": "A clip as long as the file lands at the playhead, with the file's waveform drawn in it. The file is now in an `audio` folder beside the scene's file"
      },
      {
       "n": "I2",
       "do": "Put the playhead before the clip and press Space",
       "expect": "The sound is heard when the playhead reaches the clip, in time with the actors. Say whether it starts on time"
      },
      {
       "n": "I3",
       "do": "Drag the clip's start edge to the right by about a second, and play again",
       "expect": "The waveform loses its first second, and the sound starts a second into the file"
      },
      {
       "n": "I4",
       "do": "Select the clip, set **Fade out (s)** to 1 and **Follows** to Dialogue volume, and play",
       "expect": "The sound dies away over its last second"
      },
      {
       "n": "I5",
       "do": "Click **Add Game Sound** and pick a sound (with EDGEwave installed it is a list to search; else type a name such as `ui_menu_onpress`). Click **Hear**",
       "expect": "A second clip, hatched, that says it is silent here. With EDGEwave, Hear plays one recording"
      },
      {
       "n": "I6",
       "do": "Save. In the game, in EDGEdirector, open the scene",
       "expect": "The strip has the Audio lane with both clips, lit"
      },
      {
       "n": "I7",
       "do": "Press **Play**",
       "expect": "Your file is heard at its clip, from the point you trimmed it to, and fades out. Say whether it is in time with the actors, and whether the game's Dialogue volume slider changes it. Say whether the game sound is heard at its clip"
      },
      {
       "n": "I8",
       "do": "While the file plays press **Pause**, then **Resume**",
       "expect": "The sound stops with the actors and goes on from where the scene stands. Say how clean the join is"
      },
      {
       "n": "I9",
       "do": "Play again and press **Stop** while the file plays; then drag the playhead into the file's clip",
       "expect": "Stop fades the sound out. From the playhead the sound starts part way in"
      }
     ],
     "report": "What you heard at each step, by its number.",
     "result": "Not run by the owner. The test in VS Code with a stand-in for the game, D6b Audio (14 steps), passed by script with nobody listening.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test I"
    }
   ]
  },
  "PG": {
   "summary": "Play in Game in VS Code reaches the game app through REDnode's own call for tools, in place of a folder of files. The first time, REDnode asks in the game whether the tool EDGEdirector may call the mod EDGEdirector. When a scene cannot play, VS Code says why at once.",
   "built": "Plan agreed by the owner on 2026-12-07 (four questions, all as recommended) and built the same day as EDGEdirector 0.0.40 with the game app 0.8.0, on main. Not installed on the owner's PC, which has 0.0.38 with 0.7.3: those two still play together through the folder.",
   "left": [
    "In the game, by the owner: Test E's E12 and E14, where REDnode's Editor request window shows once (DR1). The round by script with the stand-in passed on 2026-12-08"
   ],
   "waitsOn": [
    "The owner: Test E in the game"
   ],
   "notes": "The game app 0.8.0 needs REDnode 0.70.0 or later. A mixed pair does not play: EDGEdirector 0.0.40 needs the game app 0.8.0, and the game app 0.8.0 does not hear an older EDGEdirector. Unverified until the game: that REDnode answers as its notes say, and how long its window waits. Other mods may call play, stop and state on the game app too; its window names the caller.",
   "links": [
    {
     "label": "The plan, and what is built",
     "url": "https://edgemodders.github.io/EDGEdirector/play-through-rednode.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html#play-in-game-through-rednode"
    },
    {
     "label": "Wiki: Playing in the game",
     "url": "https://edgemodders.ai/wiki/edgedirector/director.html"
    }
   ],
   "refs": [
    "DR1"
   ],
   "updated": "2026-12-26",
   "tests": [
    {
     "name": "Play in Game through REDnode",
     "status": "not run",
     "ranBy": "script",
     "where": "in the editor, with a stand-in for the game and for REDnode's channel",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "Play in Game and Stop in Game from VS Code reach the game app through REDnode's call for tools: each reason it cannot play is said at once, the first play waits for the Allow, and a play is followed to its end.",
     "needs": [
      "EDGEdirector 0.0.40 built from main (`npm run build`), run with F5 or installed in a trial VS Code. The game is not running",
      "The same scratch `LOCALAPPDATA` for the VS Code window and for the stand-in, so the stand-in's `REDnode\\editor.json` is the one EDGEdirector reads and no real REDnode's file is near",
      "`edgedirector.gamePath` at a scratch game folder with `bin\\x64\\Cyberpunk2077.exe` and an empty `red4ext\\plugins\\REDnode`",
      "A scene with Judy (two animation clips end to end) and V (one clip), and a second scene with an actor and a clip"
     ],
     "before": "The stand-in is `node dist/director-standin.mjs --channel`, with the switches each step names. It prints `editor-request` when a tool first calls, and each `service` call.",
     "steps": [
      {
       "n": "1",
       "do": "With no stand-in running, click **Play in Game**, then **Play Anyway**",
       "expect": "At once: the message that Play in Game needs EDGEdirector's app in the game, naming `EDGEdirector-app-0.8.0.zip`, with **Open the Download**. **Cancel**: the button reads Play in Game and the line is empty"
      },
      {
       "n": "2",
       "do": "Run **Copy the Development Game App into the Game** (the scratch folder) and click **Play in Game** again",
       "expect": "A warning: the game is not running, or REDnode in it is not, with what to do"
      },
      {
       "n": "3",
       "do": "Start the stand-in with `--channel --unlinked`. **Play in Game**",
       "expect": "A warning: REDnode runs, and the game is not linked to it yet; load a save"
      },
      {
       "n": "4",
       "do": "Stop it, start it with `--channel --no-app`. **Play in Game**",
       "expect": "A warning: EDGEdirector's app is in the game's folder and is not running, with what to do"
      },
      {
       "n": "5",
       "do": "Stop it, start it with `--channel --deny`. **Play in Game**",
       "expect": "The stand-in prints `editor-request \"EDGEdirector\" \"edgedirector\" \"Deny\"`. A warning in VS Code: you denied EDGEdirector in the game, and it holds until REDnode is started again. The button reads Play in Game"
      },
      {
       "n": "6",
       "do": "Stop it, start it with `--channel --allow-ms 5000`. **Play in Game**",
       "expect": "After about 1.5 s the line reads \"Waiting for the game: if REDnode asks there, answer its question\". After 5 s it goes on by itself to **Playing in the game**; the button reads **Stop in Game**; the playhead runs. The stand-in prints `service \"hello\"`, `service \"play\"`, then `write`, `spawn`, `use` and the jumps"
      },
      {
       "n": "7",
       "do": "**Stop in Game**, then **Play in Game** again",
       "expect": "The line says Stopped: the cast is removed; the stand-in prints one `remove`. The second play asks nothing and waits for nothing"
      },
      {
       "n": "8",
       "do": "Wait for the scene's end, then **Stop in Game**",
       "expect": "The playhead stays at the end and the line says the scene has ended; then Stopped"
      },
      {
       "n": "9",
       "do": "While the scene plays, click **Play in Game** in the second scene's tab",
       "expect": "The second tab plays. The first tab's button reads Play in Game and its line says another scene plays in the game now"
      },
      {
       "n": "10",
       "do": "While a scene plays from VS Code, open the stand-in's page (http://127.0.0.1:4173/), open another scene there and press **Play**",
       "expect": "In VS Code, within a second or so, the tab's line says another scene plays in the game now, not in red, and its button reads Play in Game"
      },
      {
       "n": "11",
       "do": "Stop the stand-in, start it with `--channel --fail spawn`, **Play in Game**",
       "expect": "The line turns red: Not played, Judy could not be spawned, with the stand-in's reason"
      },
      {
       "n": "12",
       "do": "Start the stand-in again with `--channel`, play the scene, and stop the stand-in with Ctrl+C while it plays",
       "expect": "Within about 2 s, with no click, the line turns red: the player stopped and its people are gone from the game. A click on **Stop in Game** then says the player is not running"
      },
      {
       "n": "13",
       "do": "With the stand-in running and a scene playing from VS Code, look at the stand-in's page",
       "expect": "The status line ends \"(from VS Code)\" and the list marks the scene In the game"
      },
      {
       "n": "14",
       "do": "Look in the scratch `LOCALAPPDATA\\EDGEdirector\\play` after the plays",
       "expect": "`alive.json`, `state.json`, `roots.json` and `editor.json`; no `request.json`"
      }
     ],
     "report": "Each step as expected or not, the line's words, and how long the waits were.",
     "result": "Not run in VS Code. The channel, the calls and the check pass their 8 unit tests, and the stand-in's channel was called by hand on 2026-12-07.",
     "source": "EDGEdirector docs/testing.md, \"Play in Game through REDnode\""
    }
   ]
  },
  "LV": {
   "summary": "One Library view and one Project view list what EDGEdirector can use from the EDGE Library and from the open REDcode project: made animations, and EDGEbuilder scenes a scene can play on. The Sets view lists only the sets in use. The Animations view lists the game's animations.",
   "built": "Agreed with the owner on 2026-12-07, from the owner's points in Test B, and built the same day as EDGEdirector 0.0.41, on main. Not installed on the owner's PC, which has 0.0.38.",
   "left": [
    "Nothing: the round by script passed 13 of 13 on 2026-12-08, and the owner used the views in Test B"
   ],
   "waitsOn": [],
   "notes": "The names settled with it: a scene is the directed half; a set is an EDGEbuilder scene once a scene plays on it; before that it is an EDGEbuilder scene. Nothing is renamed on disk or in EDGEbuilder. The Project view is tried here first; whether the other EDGE tools get one is the owner's to decide. EDGEdirector's own scenes and sequences in these views come with D7.",
   "links": [
    {
     "label": "The plan, and what is built",
     "url": "https://edgemodders.github.io/EDGEdirector/views.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html#the-library-and-project-views"
    },
    {
     "label": "Wiki: Sets",
     "url": "https://edgemodders.ai/wiki/edgedirector/sets.html"
    },
    {
     "label": "Wiki: Actors and animations",
     "url": "https://edgemodders.ai/wiki/edgedirector/actors.html"
    }
   ],
   "refs": [],
   "updated": "2026-12-26",
   "tests": [
    {
     "name": "The Library and Project views",
     "status": "not run",
     "ranBy": "script",
     "where": "in the editor, with the game's files, a scratch EDGE Library and, for one step, a REDcode project",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The Library view and the new Project view list what EDGEdirector can use from each, with the same buttons on their rows as before; the Sets view lists only the sets in use; the Animations view lists the game's animations, and a search still finds made ones.",
     "needs": [
      "EDGEdirector 0.0.41 built from main, run with F5 or installed in a trial VS Code, with the game's files read",
      "A scratch EDGE Library with D5a's EDGEbuilder scene `My Alley` (and a copy in a `.bake` folder), the sample of `node tools/made-anim-sample.mjs`, and a folder `Crate.mesh.asset` with an `asset.json` of `{ \"name\": \"Old crate\", \"kind\": \"mesh\" }`",
      "For step 11: a REDcode project with a made clip and an EDGEbuilder scene in `source/scenes`"
     ],
     "before": "No REDcode project open at first.",
     "steps": [
      {
       "n": "1",
       "do": "Open the EDGEdirector side bar",
       "expect": "Five views in this order: Desk, Project, Library, Sets, Animations"
      },
      {
       "n": "2",
       "do": "Look at the **Library** view",
       "expect": "Two rows, open: **Animations** (1) with `Sample wave`, 2.40 s, `woman_base`, its file missing; and **EDGEbuilder scenes** (1) with `My Alley`, \"2 people, 2 props\". The `.bake` copy and `Old crate` are not listed"
      },
      {
       "n": "3",
       "do": "Click the filter button in the Library view's title, then click it again",
       "expect": "A third row **Mesh** (1), shut, with `Old crate` in it; its menu has only Reveal in File Explorer. The second click takes the row away"
      },
      {
       "n": "4",
       "do": "Look at the **Animations** view with no search and no filter",
       "expect": "Only **Game**. No Library row and no Project row"
      },
      {
       "n": "5",
       "do": "Open a scene with a woman on an actor track, select the track, and click the **+** on `Sample wave` in the Library view",
       "expect": "A clip `sample_wave`, 2.4 s long, on the track"
      },
      {
       "n": "6",
       "do": "In the Animations view turn on **Only What Fits the Selected Actor**",
       "expect": "`Sample wave` is in the flat list, above the game's animations, with \"Library\" in its row. With a man as the actor it is not. The Library view is unchanged by the filter"
      },
      {
       "n": "7",
       "do": "Look at the **Sets** view with no scene on a set yet",
       "expect": "Its text says no scene plays on a set yet and where to find an EDGEbuilder scene, with **New Scene on a Set**"
      },
      {
       "n": "8",
       "do": "In the Library view click the **+** on `My Alley`, accept the name",
       "expect": "A scene `My Alley` opens with a track for each of the set's two people. The Sets view now lists `My Alley`, \"2 people, 2 props · Library\", open, with the scene under it. The Library view still lists `My Alley`"
      },
      {
       "n": "9",
       "do": "Delete that scene from the Desk",
       "expect": "The Sets view goes back to its text"
      },
      {
       "n": "10",
       "do": "Look at the **Project** view with no REDcode project open",
       "expect": "Its text says no REDcode project is open in this window"
      },
      {
       "n": "11",
       "do": "Open the REDcode project and click the Project view's refresh",
       "expect": "**Animations** with the clip and **EDGEbuilder scenes** with the scene; the **+** on each works as in the Library view"
      },
      {
       "n": "12",
       "do": "Right-click a made animation in the Library view",
       "expect": "Add to Track, Copy Name, Copy Path, Reveal in File Explorer"
      },
      {
       "n": "13",
       "do": "Run `node tools/made-anim-sample.mjs --remove`, then the Library view's refresh",
       "expect": "`Sample wave` and the Animations row are gone from the Library view. The clip of step 5 stays on its track"
      }
     ],
     "report": "Each step as expected or not, and whether the Project view followed the project without its refresh button.",
     "result": "Not run in VS Code. Its 2 unit tests pass; a tree view cannot be looked at in the page harness, so nothing of it has been seen yet.",
     "source": "EDGEdirector docs/testing.md, \"The Library and Project views\""
    }
   ]
  },
  "LN": {
   "summary": "An actor says one of the game's own lines, with lips, voice and subtitle, while their body goes on with its clips. A line sits on a line lane under its actor's track. Each line is a small game scene that EDGEdirector writes when the scene is saved (with EDGEquest installed) and the game app swaps into the running game.",
   "built": "The plan was agreed by the owner on 2026-12-12 and built by 2026-12-13 as EDGEdirector 0.0.54 to 0.0.59; the game has the game app 0.12.2. The rounds by script in VS Code passed. In the game, EDGEweb's runs of 2026-12-28 to 30 showed K1 to K3 and K5 to K12 as expected: the subtitle, the right speaker and the body seen, the voices' timing and the lips' fit measured. K11 (closing the app in the middle of a line) crashed the game at first and passed with REDnode 0.105.3. A line that came barely 4 s after the same actor's last one was left out after a short freeze of the game; the game app 0.12.2 has it wait and say it late, and the editor asks for 4.5 s (K12 passed).",
   "left": [
    "The owner's ears: whether a voice comes from where its speaker stands (K4)",
    "A line that ran longer in the game than in the editor, seen once, is not explained",
    "The voice heard in the preview has no route yet"
   ],
   "waitsOn": [
    "The owner: K4, on the Current Tests page"
   ],
   "notes": "Lines need EDGEquest's speaking scene writer, which is on EDGEquest's main and not released, and REDnode 0.105.3 or later to be safe when the app is closed in the middle of a line. Lines are in the game's English voice only.",
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdirector/lines.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html#test-k-spoken-lines"
    }
   ],
   "refs": [
    "DR20"
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Test K: Spoken lines, what is left",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "DR20",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "Listening: whether a voice comes from where its speaker stands. A script saw the subtitles and the faces and measured the voices' timing and the lips, and cannot judge this.",
     "needs": [
      "The game with REDnode 0.105.3 or later and the game app 0.12.2, a save loaded",
      "The scene EDGEweb Test Lines on the Desk"
     ],
     "before": "EDGEweb left a scene for this on your Desk, **EDGEweb Test Lines**: Judy speaks at 3 s, Panam at 7.2 s, Judy again at about 11.4 s, in front of V. Load a save outdoors, open the game app, open that scene and press **Play**.",
     "steps": [
      {
       "n": "K4",
       "do": "Walk round the speaker while a line is said",
       "expect": "Whether the voice comes from them or sounds flat at V"
      }
     ],
     "report": "What you heard at each step.",
     "result": "K1 to K3 and K5 to K12 as expected by EDGEweb's runs in the owner's game on 2026-12-28 to 30. K4 is not run.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test K"
    }
   ]
  },
  "MA": {
   "summary": "A clip made in REDcode or EDGEanim plays on a scene's actors in the game, between the game's own clips, as it does in the preview. A scene keeps a packed copy of its made clips beside its file, and the game app swaps it into the running game before the cast is spawned.",
   "built": "The plan was agreed by the owner on 2026-12-20 and built that day as EDGEdirector 0.0.62 to 0.0.66 with the game app 0.12.1. The round by script in VS Code passed on 2026-12-21. In the game, EDGEweb's runs of 2026-12-28 showed L1 to L5, L7 and L8 as expected: a made clip plays, from the project and from the Library with VS Code closed, and a clip changed in REDcode plays changed. L6 passed by EDGEweb's run on 2026-12-29: nothing differs with REDcode's packed copy also in the game.",
   "left": [
    "A made clip whose animation's name is not in its file plays nothing and says nothing: a check when the clips are written",
    "The still hold at a made clip's end (the plan's M4)"
   ],
   "waitsOn": [],
   "notes": "Not in it: V as an actor, root motion, clips for two people together.",
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdirector/made-animations-in-the-game.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html#test-l-made-animations-in-the-game"
    }
   ],
   "refs": [
    "DR23"
   ],
   "updated": "2026-12-29",
   "tests": [
    {
     "name": "Test L: Made animations in the game",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "ref": "DR23",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "One step that packs a mod into the game with REDcode, so it is the owner's.",
     "needs": [
      "The game with the game app 0.12.1",
      "REDcode with a project that has a clip you made, and a scene that uses it"
     ],
     "before": "The game app 0.12.1 deployed; REDnode 0.92.3 or later. REDcode with a project open that has a clip you made for a man or a woman of the game (Make, or EDGEanim), about 5 s or longer. In VS Code: a scene in front of V with one actor whose rig the clip is for (a medic for a man's clip), and on their track one of the game's animations, then your clip, joined by a transition, then a game animation again. Save it, and see in the output channel that the made clip's game file was copied and packed.",
     "steps": [
      {
       "n": "L6",
       "do": "With REDcode's project also packed and in the game (REDcode's Pack and Play on the same project), play the first scene again",
       "expect": "Say whether anything differs: the same clip is then in two archives"
      }
     ],
     "report": "Whether anything differs with the clip in two archives.",
     "result": "Passed by EDGEweb's runs in the owner's game: L1 to L5, L7 and L8 on 2026-12-28, L6 on 2026-12-29 (the extension 0.0.82, the game app 0.12.1, REDnode 0.105.3). In L6 the packed file was put in by EDGEweb's test session, not by REDcode's own swap.",
     "source": "EDGEdirector docs/testing.md, \"The owner's tests\", Test L"
    }
   ]
  },
  "VA": {
   "summary": "V can be one of a scene's actors in the game: your own V plays clips made for V's skeleton, in time with the others. V is free until V's first clip, held from there to the end of V's last (no walking, no weapon; looking round works), and given back after, at Stop, and when anything fails.",
   "built": "The plan was agreed by the owner on 2027-01-01 and parts VA1 to VA4 were built that day as EDGEdirector 0.0.100 with the game app 0.15.0 (which asks for REDnode 0.81.0). V's track takes animations on V's own skeleton and marks an NPC's animation as not fitting; the cue sheet carries V; the game app checks V's body, takes V at V's first clip, jumps V from clip to clip and gives V back. The round by script in the editor passed that day, 16 of 16. In the game, EDGEweb's script ran Test O the same day: 12 of 13 as expected, V never stayed held. The one fault, V given back about 2.5 seconds after Stop, was mended that day in REDnode 0.107.5 (#84) and the game app 0.15.2, and the second run passed: V walks 0.7 to 0.9 seconds after Stop, with no jump of the view. Test O has passed in full.",
   "left": [
    "V's clip started about 0.8 to 1 second after its time: the game app 0.15.4 takes V that much early (the owner's yes of 2027-01-01), and the clip then starts on its time (O16, seen in the game). In that second V could still walk and was pulled back: the game app 0.15.5 blocks V's walking from the take on (O17, in the game, waits on DR37). In a gap between two of V's clips V plays the first one again",
    "V speaking a line, V walking to a mark, V seen with a head from a shot"
   ],
   "waitsOn": [],
   "notes": "Seen in Test O: no T pose or jolt when V is taken; the join between V's clips is smooth through V's eyes; V lands on the ground at a mark; a shot shows V without a head.",
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdirector/v-as-an-actor.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEdirector/testing.html#v-as-an-actor"
    }
   ],
   "refs": [
    "DR37"
   ],
   "updated": "2027-01-01",
   "tests": []
  }
 }
};
