window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["VATS"] = {
 "checkedBy": "REDnode session (Claude), 2026-12-04 (V15's steps written)",
 "phases": {
  "V9": {
   "summary": "VATS on a controller: while the scanner is held, holding the right trigger frames the enemy and outlines the body part under the crosshair. Letting go of the trigger or the scanner ends it and puts the camera back.",
   "built": "REDnode reads the controller since 0.65.0 (Xbox pads through XInput) and 0.65.1 (Sony pads such as the DualSense from their own reports), released in REDnode 0.65.3 on 2026-11-15. The VATS spike app's **Right trigger VATS** switch came in spike 0.4.0 and is in every later version; the game on the dev PC has REDnode 0.86.0 and VATS spike 0.7.1. The spike app is research only and is not in the player zip.",
   "left": [
    "The owner's run of \"Spike test: round 3\", all its steps. Only a quick try is recorded.",
    "Which **VATS colour** number is green (round 2 found 2 blue, 5 white, 3 red).",
    "Which zoom way works best while scanning (step 7b).",
    "The left trigger to leave VATS is in the design but not in the spike (unverified).",
    "Whether the game still does something with the right trigger while VATS has it (step 2 and the spike's V9 question); keeping the game from using it is not built."
   ],
   "refs": [
    "VA2"
   ],
   "notes": "The round 3 steps were written for spike 0.4.2. In 0.7.1 the four zoom buttons of step 7b are one dropdown, **VATS zooms by**, with Zoom override (the default), Field of view override, SetZoom and SetFOV (eased in world time). 0.7.1 also plays VATS's zoom and select sounds, and sends the lit part to the line under the enemy's name (phase V15). V's own time is never changed (the owner's rule: a free Sandevistan otherwise).",
   "links": [
    {
     "label": "Spike test: round 3 (REDnode docs)",
     "url": "https://edgemodders.github.io/REDnode/vats.html#spike-test-round-3"
    },
    {
     "label": "On a controller: the design",
     "url": "https://edgemodders.github.io/REDnode/vats.html#on-a-controller"
    },
    {
     "label": "VATS design",
     "url": "https://github.com/Edgemodders/VATS/blob/main/docs/design.md"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Spike test: round 3 (hold RT while scanning)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game, with a controller",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The whole loop on a controller: hold the scanner, hold the right trigger, the view frames the enemy and the part under the crosshair is outlined, and everything goes back when you let go.",
     "needs": [
      "Game 2.5 with Codeware, REDnode 0.65.1 or later (the dev PC's game has 0.86.0)",
      "The VATS spike app 0.4.2 or later in `red4ext\\plugins\\REDnode\\apps\\vats-spike` (the dev PC's game has 0.7.1, the same as the repo)",
      "A controller: a DualSense (USB) or an Xbox pad",
      "A save near enemies who are not fighting yet (a gang's hangout, from a distance)"
     ],
     "before": "Nothing to deploy: the app is already in the game. The overlay pauses the game while it is interactive, so set each step up in F10, then press F10 again to play. Make a save first.",
     "steps": [
      {
       "n": "1",
       "do": "Load a save. Press F10; in the launcher switch **VATS spike** on (or off and on), and switch on **Right trigger VATS**",
       "expect": "The app's log says \"Right trigger VATS: on\". The plugin's log has \"Gamepad: reading DualSense (product 0CE6, 64-byte reports)\" (with an Xbox pad: \"Gamepad: XInput controller in slot\" and a number)"
      },
      {
       "n": "2",
       "do": "Leave F10. Without the scanner, press the right trigger once",
       "expect": "The log says \"the scanner is not up: nothing to do\". Note whether the game did something with the trigger (fired)"
      },
      {
       "n": "3",
       "do": "Hold the scanner, aim at an enemy who is not fighting yet, and hold the right trigger",
       "expect": "The view frames the enemy; the part under the crosshair is outlined. Note the colour, and how fast it came"
      },
      {
       "n": "4",
       "do": "Still holding both, move the crosshair over the head, the torso, the arms and the legs",
       "expect": "The outline follows the part. Note how quickly it changes. Legs light both sides (trousers and shoes cover both); arm meshes that name their side light one side"
      },
      {
       "n": "5",
       "do": "Let go of the right trigger",
       "expect": "The outline goes and the camera is back as before"
      },
      {
       "n": "6",
       "do": "Hold the trigger again while scanning, then let go of the scanner first",
       "expect": "The same: outline off, camera back"
      },
      {
       "n": "7",
       "do": "If the outline was not green: in F10, move **VATS colour** to 4, 6 or 7 and repeat step 3",
       "expect": "Note which number is green"
      },
      {
       "n": "7b",
       "do": "In F10, under **Right trigger VATS**, the dropdown **VATS zooms by** starts on Zoom override. Repeat step 3 with each of Field of view override, SetZoom and SetFOV (eased in world time)",
       "expect": "Note which zooms smoothly at normal speed while scanning, and which does not zoom at all (the log says what the camera read after)"
      },
      {
       "n": "8",
       "do": "Switch the app off",
       "expect": "Nothing stays outlined or turned"
      }
     ],
     "after": "Switch **VATS spike** off in the launcher if it is still on.",
     "report": "Each step's notes, the green number, and the best zoom way. Claude then reads the `[vats-spike]` lines in `red4ext\\logs\\rednode-mods.log` and the plugin's `Gamepad:` lines.",
     "result": "Not run as written. A quick try on 2026-11-14 (REDnode 0.65.1, app 0.4.0, a DualSense) worked: the trigger framed the enemy and the lit part followed the crosshair. Its two findings (the zoom crawled under the scanner's slow motion, and only the first enemy lit while the trigger stayed down) were changed in 0.4.1 and 0.4.2. The right trigger has since entered VATS many times during the V13 and V14 runs, but no full run of these steps is recorded.",
     "source": "REDnode docs/vats.md, \"Spike test: round 3\""
    }
   ]
  },
  "V13": {
   "summary": "A VATS tab in the scanner's side panel: for a scanned person the panel's tabs read Data, Hacking, VATS, and the VATS tab lists the six body parts with their hit chances.",
   "built": "VATS's `scripts\\VATS\\Panel.reds` (in the VATS repo, not released) takes the slot of the game's car paint tab (TwinTone) for a person, and is fed by the VATS spike app (0.5.0 or later) through REDnode. After the first run's crossed headers, the fix (VATS third, a margin, a chance column) and the wrap that keeps the quickhack list and RAM on the VATS tab were made on 2026-11-14. Both are in the dev PC's game (`r6\\scripts\\VATS`, the same as the repo) and compiled with no errors at the game's start on 2026-12-04.",
   "left": [
    "The owner's retest of \"V13 (the VATS tab)\": steps 2 to 4 for the fix, and the rest of the steps.",
    "Putting VATS second (after Data) would mean swapping the tabs' bodies instead, which touches the game's quickhack panel (not tried)."
   ],
   "refs": [
    "VA1"
   ],
   "notes": "The repo's notes and the dashboard say the retest waits for a game restart after the fix. That is out of date: the fixed scripts have been in the game since 2026-11-14 and the game has started with them many times since. The retest only needs running. One compile error in any script stops every script in the game; VATS's scripts are checked with redscript-cli and the game's own compiler before every deploy.",
   "links": [
    {
     "label": "V13 test (REDnode docs)",
     "url": "https://edgemodders.github.io/REDnode/vats.html#v13-test"
    },
    {
     "label": "Spike V13 in VATS's design",
     "url": "https://github.com/Edgemodders/VATS/blob/main/docs/design.md#spike-v13-the-vats-tab"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "V13 (the VATS tab)",
     "status": "partly run",
     "ranBy": "owner",
     "ref": "VA1",
     "where": "in the game, with a controller for steps 6 to 6c",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The scanner's panel shows a third tab, VATS, for a person, with each body part's hit chance, and leaves cars and devices as the game has them.",
     "needs": [
      "Game 2.5 with Codeware, REDnode 0.65.1 or later (the dev PC's game has 0.86.0)",
      "VATS's scripts in `r6\\scripts\\VATS` (`Panel.reds`, `PartLine.reds`). They are in the dev PC's game already, the same as the repo",
      "The VATS spike app 0.5.3 or later (the dev PC's game has 0.7.1)",
      "A controller (DualSense or Xbox pad) for steps 6, 6b and 6c",
      "A save near hackable enemies, a civilian, a car that is not V's, and a device such as a camera"
     ],
     "before": "Nothing to deploy. If VATS's scripts change, they go in with the game closed, through VATS's `tools\\deploy.ps1` (Claude asks first; it checks the scripts and stops on any error). Set each step up in F10, then press F10 again to play.",
     "steps": [
      {
       "n": "1",
       "do": "Start the game and load a save",
       "expect": "No VATS line among the errors in `r6\\logs\\redscript_rCURRENT.log` (Claude reads it after)"
      },
      {
       "n": "2",
       "do": "Scan a person who can be hacked",
       "expect": "The panel's tabs read **Data, Hacking, VATS** (VATS last). Note whether each header lights over its own body, and how the bottom line under the open tab looks"
      },
      {
       "n": "3",
       "do": "Press Switch Tab a few times",
       "expect": "Data, Hacking, VATS, Data. Note anything odd"
      },
      {
       "n": "4",
       "do": "Open the VATS tab",
       "expect": "Six rows: HEAD, TORSO, LEFT ARM, RIGHT ARM, LEFT LEG, RIGHT LEG, each with `--` in a column of its own, clear of the panel's edges"
      },
      {
       "n": "5",
       "do": "In F10, in VATS spike, press **Panel test values**; scan again and open VATS",
       "expect": "80%, 75%, 100%, 20%, 33%, 7%"
      },
      {
       "n": "6",
       "do": "Switch on **Right trigger VATS**; hold the scanner, hold the right trigger on an enemy, open the VATS tab",
       "expect": "The numbers change about once a second as you move. Move to another enemy: they go back to `--`, then fill again"
      },
      {
       "n": "6b",
       "do": "The outline can be faint. Holding the right trigger on an enemy after each, try: **See through walls** on; **Outline strength** at 200 % and 400 %; **Pulse** on",
       "expect": "Note which makes the part stand out, and whether see-through shows a fill where the part is hidden"
      },
      {
       "n": "6c",
       "do": "Hold the right trigger on an enemy, move the crosshair over the parts, let go; repeat",
       "expect": "The zoom sound as VATS zooms in, the select sound each time a new part lights. Note whether they play at once and at their normal speed under the slow motion"
      },
      {
       "n": "7",
       "do": "Scan a person who cannot be hacked (a civilian)",
       "expect": "Data, VATS"
      },
      {
       "n": "8",
       "do": "Scan a car that is not V's",
       "expect": "The game's own TwinTone tab, with its own name and paint options"
      },
      {
       "n": "9",
       "do": "Scan a device (a camera, a vending machine)",
       "expect": "Data, and Hacking where the game has it; no VATS"
      }
     ],
     "after": "Switch **Right trigger VATS** and the spike app off.",
     "report": "Each step's notes, with a screenshot of the panel at steps 2 and 4. Also say whether the quickhack list and the cyberdeck's RAM stay on screen with the VATS tab open: that is the second fix of 2026-11-14, and no written step checks it. Claude then reads `redscript_rCURRENT.log` and the `[vats-spike]` lines in `red4ext\\logs\\rednode-mods.log`.",
     "result": "First run 2026-11-14 (the owner, dev PC, two screenshots): the VATS tab showed with the six parts and chances fed by the spike app, but with its header moved after Data the headers and bodies were crossed, the bottom lines were off, and the list touched the panel's edges. Fixed the same day (VATS third). The quickhack list and RAM vanished on the VATS tab; fixed by a wrap the same day. Step 6b's first try: **VATS fill** changed the outline's colour and filled nothing. Steps 2 to 4 are for the retest; which other steps ran is not recorded.",
     "source": "REDnode docs/vats.md, \"V13 test\""
    }
   ]
  },
  "V15": {
   "summary": "The lit body part's name and hit chance, shown as a line of the game's own UI in VATS's green, under the scanned enemy's name above the crosshair. It replaced a floating label drawn by REDnode beside the body, which the owner could not see in the game.",
   "built": "VATS's `scripts\\VATS\\PartLine.reds` (in the VATS repo, not released; fed through `VATSPanelSystem.SetCurrentPart`) and VATS spike 0.7.0, which sends the lit part on each change and clears it when VATS ends. Both are in the dev PC's game: the script since 2026-11-14 (the same as the repo; it compiled with no errors at the game's start on 2026-12-04), the app as 0.7.1. The floating label is still in the app, behind the switch **Floating label beside the body (V15)**, off by default.",
   "left": [
    "The owner's test of \"PartLine: the lit part's line under the enemy's name\": 9 steps, written in REDnode's docs/vats.md on 2026-12-04 (\"V15 test\").",
    "The rest of \"V14 and V15\": the floating label never showed in two tries (cause unknown), and V14b and V16's steps 7 to 9."
   ],
   "refs": [
    "VA1"
   ],
   "notes": "The line shows only while the game's quickhack list does (a scanned target that can be hacked); step 9 asks whether that is what the owner wants. Its text is the part's name and the chance (`--` while the chance is not known), in green, one row under the name.",
   "links": [
    {
     "label": "V15 test (REDnode docs)",
     "url": "https://edgemodders.github.io/REDnode/vats.html#v15-test-the-lit-parts-line-under-the-enemys-name"
    },
    {
     "label": "V14 and V15 test (REDnode docs)",
     "url": "https://edgemodders.github.io/REDnode/vats.html#v14-and-v15-test"
    },
    {
     "label": "What shows, in VATS's design",
     "url": "https://github.com/Edgemodders/VATS/blob/main/docs/design.md#what-shows"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "PartLine: the lit part's line under the enemy's name",
     "status": "not run",
     "ranBy": "owner",
     "ref": "VA1",
     "where": "in the game, with a controller",
     "what": "While right trigger VATS lights a part, its name and chance show in green under the scanned enemy's name, and go when VATS ends.",
     "needs": [
      "Game 2.5 with Codeware, REDnode 0.65.1 or later (the dev PC's game has 0.86.0)",
      "`PartLine.reds` and `Panel.reds` in `r6\\scripts\\VATS` (in the dev PC's game already)",
      "The VATS spike app 0.7.1 in the game's apps folder (it is)",
      "A controller, for the right trigger",
      "A save near enemies who can be hacked, and a civilian nearby for step 9"
     ],
     "before": "Nothing to deploy. The overlay pauses the game while it is interactive, so set things up in F10, then press F10 again to play.",
     "report": "Which steps passed, and anything odd. Claude reads `redscript_rCURRENT.log` and the `[vats-spike]` lines in `rednode-mods.log`.",
     "result": "Not run. No result recorded.",
     "source": "REDnode docs/vats.md, \"V15 test: the lit part's line under the enemy's name\"",
     "time": "about 10 minutes",
     "cost": "nothing",
     "steps": [
      {
       "n": "1",
       "do": "Load a save near enemies. In F10, switch on **VATS spike**; leave **Floating label beside the body (V15)** off. Switch on **Right trigger VATS**, then F10 to close",
       "expect": "Nothing shows yet. Claude checks `redscript_rCURRENT.log` for VATS errors afterwards"
      },
      {
       "n": "2",
       "do": "Hold the scanner on an enemy who can be hacked, without the trigger",
       "expect": "The game's own name row above the crosshair, and no VATS line under it"
      },
      {
       "n": "3",
       "do": "Still scanning, hold the right trigger and move the crosshair over the enemy's body",
       "expect": "One row below the name, in green, the lit part's name, with its hit chance within about a second (`--` until then). Note whether it lines up under the name and is easy to read"
      },
      {
       "n": "4",
       "do": "Move the crosshair from part to part",
       "expect": "The line follows the lit part, and its number changes"
      },
      {
       "n": "5",
       "do": "Move the crosshair off the body, still holding the trigger",
       "expect": "The line goes, and comes back on the next part"
      },
      {
       "n": "6",
       "do": "Move to another enemy, still holding the trigger",
       "expect": "The line clears, then shows the new enemy's parts. Note whether the first enemy's part stays"
      },
      {
       "n": "7",
       "do": "Let go of the trigger, then of the scanner",
       "expect": "The line goes with VATS; the name row goes with the scanner"
      },
      {
       "n": "8",
       "do": "Scan an enemy with a long or named name and hold the trigger",
       "expect": "The line sits below the name even when the name takes more room"
      },
      {
       "n": "9",
       "do": "Scan a civilian who cannot be hacked and hold the trigger",
       "expect": "No line (it shows only with the quickhack list). Say whether that is what you want"
      }
     ]
    },
    {
     "name": "V14 and V15",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game, with a controller for step 5",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "V14: cutting off the chosen part, by a button, by bullets through the game's own hit, and with the game's reactions (V16). V15: the floating label beside the body.",
     "needs": [
      "Game 2.5 with Codeware, REDnode 0.65.1 or later (the dev PC's game has 0.86.0)",
      "The VATS spike app 0.6.3 or later (the dev PC's game has 0.7.1)",
      "A controller for step 5, and a weapon for step 7",
      "Several enemies who are not fighting"
     ],
     "before": "Save first: these steps leave enemies hurt or angry. Keep the overlay in passive mode, not F10's hidden mode, which hides every REDnode page. With spike 0.7.0 or later, step 5's floating label shows only with **Floating label beside the body (V15)** switched on; with it off, the lit part goes to the line under the enemy's name instead.",
     "steps": [
      {
       "n": "1",
       "do": "In F10, switch **VATS spike** off and on. Look at an enemy who is not fighting, press **Target**",
       "expect": "Target logged"
      },
      {
       "n": "2",
       "do": "Press **Cut left arm** (wound **Coarse**), leave F10",
       "expect": "Note whether the arm comes off, how it looks, whether the enemy lives (the log says after 1 s) and what it does next"
      },
      {
       "n": "3",
       "do": "On other enemies: **Cut left leg**, **Cut right leg**, then **Clean** and **Hole** with an arm",
       "expect": "Note each: does a legless enemy crawl, do the wound types differ"
      },
      {
       "n": "4",
       "do": "**Cut head** and **Cut torso** on two more",
       "expect": "Note whether they die and how"
      },
      {
       "n": "5",
       "do": "Switch on **Right trigger VATS**; hold the scanner and the right trigger on an enemy, and move the crosshair over the parts",
       "expect": "A green label off to the side (above for the head) with the part's name and chance, and a line under it running towards the body that bends and follows the part. Note whether the text stays still, whether the line keeps up, and whether its end lands on the part"
      },
      {
       "n": "6",
       "do": "Let go",
       "expect": "The label goes"
      },
      {
       "n": "7",
       "do": "Switch on **Bullets dismember (V's CanForceDismbember)** (the log reads the stat as 1). Get into a fight with one enemy, press **Left arm** under \"Only one part can be hit\" with the seconds at 15, and shoot",
       "expect": "The arm comes off through the game's own hit: note the pain reaction, voice lines and what the enemy does after. Note whether a first shot from stealth does it (the game's code says only in combat)"
      },
      {
       "n": "8",
       "do": "Switch it off",
       "expect": "The stat reads 0"
      },
      {
       "n": "9",
       "do": "With **Cut with reactions (V16)** on, **Cut left arm** on an enemy who is not fighting, then **Cut right leg** on another",
       "expect": "Note whether each screams, turns on V and fights, and how it moves after. The log lists what was applied"
      }
     ],
     "after": "Load the save made before step 1 if the fights went badly. Switch **Bullets dismember** and the app off.",
     "report": "Each step's notes. Claude then reads the `[vats-spike]` lines in `red4ext\\logs\\rednode-mods.log`, including the game's `ProjectPoint` answers.",
     "result": "V14's first run, 2026-11-14: **Cut** takes each part off cleanly, but the enemy does not react (the direct request skips the game's hit); V14b (step 7) and V16 (step 9) were added for that. V15's label never showed in two tries on 2026-11-14: the first with the overlay in hidden mode, the second (app 0.6.3, passive mode) with no cause found; the owner then chose the line under the enemy's name (the PartLine test above). Which of steps 1 to 4 ran exactly is not recorded, and no run of steps 7 to 9 is.",
     "source": "REDnode docs/vats.md, \"V14 and V15 test\""
    }
   ]
  }
 }
};
