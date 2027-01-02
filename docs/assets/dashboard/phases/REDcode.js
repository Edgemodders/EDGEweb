window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["REDcode"] = {
 "checkedBy": "REDcode session, 2027-01-01, from REDcode's docs/testing.md at main",
 "phases": {
  "PT": {
   "summary": "An editor in REDcode for the game's perk trees. It shows the six trees as the game draws them, changes them, puts new perks into them, and draws whole new perk screens with the game's own circuits that a mod opens in the game.",
   "built": "All stages, PT0 to PT5, are on REDcode's main (6e90b2d), not released. **Open Perk Trees** shows the game's trees (PT1), changes them in a project (PT2), draws a screen of one's own (PT3), and Apply brings such screens (PT4) and new perks (PT5) into the game. Every test in VS Code passed. PT0's test mods passed in the game on 2026-12-31: a save keeps a new perk by its name, and a save made without the mod loses it for good.",
   "left": [
    "The game tests of PT2 (PG), PT4 (PO) and PT5 (PR), below.",
    "The release. PT2 may go out: PG-1 to PG-9 passed in the game on 2027-01-01. **New Screen...** stays hidden in a release until PO-1 to PO-13 pass, and **New Perk** until PR-1 to PR-12 pass."
   ],
   "waitsOn": [
    "The owner's yes to new saves for the game tests, and a deploy of each test mod."
   ],
   "refs": [
    "RC65"
   ],
   "notes": "Each test mod goes in alone: the four EDGE Perk Test mods of PT0, EDGE Perk Edit Test, EDGE Perk Screen Test, EDGE Perk Fresh Test and EDGE Perk Fresh Test 2 are never in the game two at a time.",
   "links": [
    {
     "label": "Design: Perk Trees",
     "url": "https://edgemodders.github.io/REDcode/design/perk-trees.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/REDcode/testing.html#changing-the-perk-trees-pt2"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Perk Trees (PT2) PG-1 to PG-9: a changed tree in the game, and a save from before it",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 30 minutes, with two starts after the first",
     "cost": "nothing",
     "what": "The trees as changed in the editor show and work in the game, and a save from before the mod gets its points back for a perk that was taken out.",
     "needs": [
      "The game (2.51) with TweakXL and redscript",
      "A save that may be lost",
      "`EDGE Perk Edit Test.zip`"
     ],
     "before": "`node tools/probes/perk-trees/build.mjs <new folder>` in REDcode's repo, with `REDCODE_GAME_PATH` and `REDBRIDGE_EXE` set, makes the zip. Use an old save with Body between 4 and 8. None of the other EDGE Perk mods may be on. Never save over a save that matters: every save in the steps is a new one.",
     "steps": [
      {
       "n": "PG-1",
       "do": "Without the mod: load the save, open the menu, **Character**, **BODY**. Buy **Painkiller** and **Comeback Kid** if they are not bought. Write down the perk points left and V's highest health. Save as a new save, call it save P, and quit",
       "expect": "Both are gold"
      },
      {
       "n": "PG-2",
       "do": "In EDGEdeck add and turn on **EDGE Perk Edit Test**, deploy, start the game, load save P and open **BODY**",
       "expect": "In the bottom row: **Fly Swatter** in a large cell at the left, **Fury Road** in a small cell where **Speed Junkie** was, **Speed Junkie** in the large cell at the right, and **Comeback Kid** gone. **Army of One** has the fist of **Quake** and is called **EDGE Renamed**"
      },
      {
       "n": "PG-3",
       "do": "Read the perk points left",
       "expect": "One more than in PG-1: Comeback Kid's came back"
      },
      {
       "n": "PG-4",
       "do": "Point at **Dorph-head**",
       "expect": "It looks closed, not ready to buy: it needs EDGE Renamed in full now"
      },
      {
       "n": "PG-5",
       "do": "Point at **EDGE Renamed** and read its three levels. Buy it three times and write down V's highest health after each",
       "expect": "The texts: the game's words for more health (+35), **Health +100**, and **The third level, in words of our own. Health +10%.** Highest health goes up by about 35, then 100, then a tenth"
      },
      {
       "n": "PG-6",
       "do": "Point at **Dorph-head** again, and buy it",
       "expect": "It is ready now and can be bought"
      },
      {
       "n": "PG-7",
       "do": "Buy **Fly Swatter**",
       "expect": "It can be bought at Body 4, and needs nothing before it"
      },
      {
       "n": "PG-8",
       "do": "Save as a new save, call it save Q, and load it",
       "expect": "Everything as before the save, points and health too"
      },
      {
       "n": "PG-9",
       "do": "Quit, turn the mod off, deploy, start and load save Q",
       "expect": "It loads and nothing breaks. Write down what is bought, the points left and V's highest health"
      }
     ],
     "after": "Take the test mod out in EDGEdeck and deploy. The saves made in the steps may be deleted by the owner.",
     "result": "Not run in the game. The mod is written by the editor's own code and compiles with the game's own script compiler.",
     "source": "REDcode docs/testing.md, \"Changing the perk trees (PT2)\""
    },
    {
     "name": "Perk Trees (PT4) PO-1 to PO-14: a perk screen of one's own, in the game",
     "status": "partly run",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "Perk screens drawn in the editor open from the Character screen and from a mod's script, can be bought from, and are kept by a save.",
     "needs": [
      "The game (2.51) with TweakXL and redscript",
      "A save that may be lost",
      "Codeware",
      "`EDGE Perk Screen Test.zip`",
      "REDnode for PO-14 only"
     ],
     "before": "`node tools/probes/perk-trees/build.mjs <new folder>` in REDcode's repo, with `REDCODE_GAME_PATH` and `REDBRIDGE_EXE` set, makes the zip. Add it in EDGEdeck and deploy. Use an old save with at least 3 perk points left. Never save over a save that matters.",
     "steps": [
      {
       "n": "PO-1",
       "do": "Load the save, open the menu and click **Character**",
       "expect": "Two buttons at the right, above **SKILLS**: **EDGE SCREEN** and **EDGE REFLEXES**. No button for EDGE Hidden"
      },
      {
       "n": "PO-2",
       "do": "Click **EDGE REFLEXES**, and compare it with the game's own **REFLEXES** screen. **Look:** are the perks and circuits the same but for what is bought?",
       "expect": "The same perks in the same places with the same circuits, on a plain background. The points at the top right are the game's perk points"
      },
      {
       "n": "PO-3",
       "do": "Close it with Esc, click **EDGE SCREEN**. **Look:** do all circuits reach their perks, with even lines and sharp plugs and corners, the long one on top and the turned one at the right too?",
       "expect": "Five perks, a long loose circuit in green on top, a turned one in pale blue at the right, **MADE IN REDCODE**. Steel Skin and its frame look ready, the rest locked"
      },
      {
       "n": "PO-4",
       "do": "Write down the points at the top right and V's level",
       "expect": "3 points and one more for each of V's levels after the first"
      },
      {
       "n": "PO-5",
       "do": "Point at **Steel Skin**, at the left",
       "expect": "A box beside it with its name, **Level 0/3**, three texts (Health +50, Health +50, and the game's own words for the third) and the cost"
      },
      {
       "n": "PO-6",
       "do": "Buy Steel Skin three times. Write down V's highest health before, and after each",
       "expect": "The count under it goes 1/3, 2/3, 3/3. Highest health goes up by 50, 50 and about 35. The points go down by one each time. After the third it is green, and the circuits to **Pay Day** and **Side Step** look ready"
      },
      {
       "n": "PO-7",
       "do": "Write down V's money, and buy **Pay Day**, the upper small one",
       "expect": "A line on the screen names it, and V has 100 more"
      },
      {
       "n": "PO-8",
       "do": "Buy **Side Step**, then **Giant** and **Core**",
       "expect": "Giant costs 2 and opens only after both small ones, Core only after Giant. Their circuits turn green"
      },
      {
       "n": "PO-9",
       "do": "Try to give **Giant** back (R or the middle mouse button; the key is named at the bottom right), then **Core**, then **Giant**",
       "expect": "Giant cannot be given back while Core is bought. Then both go, and their points come back"
      },
      {
       "n": "PO-10",
       "do": "Press Esc until you are playing. Press **F8**, then Esc, then **F7**",
       "expect": "**EDGE HIDDEN** with one large perk, then **EDGE SCREEN**. The game slows or stops behind them, the mouse pointer shows, and after Esc V can walk and shoot as before"
      },
      {
       "n": "PO-11",
       "do": "Close it. Press **Ctrl+F7** and open EDGE SCREEN with F7",
       "expect": "5 points more"
      },
      {
       "n": "PO-12",
       "do": "Save as a new save, quit to the main menu, load that save, and open EDGE SCREEN",
       "expect": "The same perks are bought, the points are the same, and V's highest health is what it was"
      },
      {
       "n": "PO-13",
       "do": "Press **RESET** at the bottom left twice",
       "expect": "It asks at the first press. Then no perk is bought, all points are back, and V's highest health is what it was before PO-6"
      },
      {
       "n": "PO-14",
       "do": "With REDnode: call the static function `Open;CName` of the class `EdgePerkScreens.edge_perk_screen_test.Perks` with `edge_screen` (its MCP tool `api_call`), then read the quest fact `edge_perk_screen_test_edge_screen_pay_day`",
       "expect": "The screen opens; the fact is how often Pay Day is bought"
      }
     ],
     "after": "Take the test mod out in EDGEdeck and deploy. The saves made in the steps may be deleted by the owner.",
     "result": "Partly run, 2027-01-01 (EDGEweb, twice): all as expected but two things, both mended since (057ea4c) and not seen in the game yet: the box behind the text beside a perk (PO-5), and a screen asked for on a loading screen (PO-14).",
     "source": "REDcode docs/testing.md, \"A perk screen of one's own in the game (PT4)\""
    },
    {
     "name": "Perk Trees (PT5) PR-1 to PR-12: new perks in the game, over saves, a reset, a save made without the mod, and the mod's next version",
     "status": "partly run",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 45 minutes, with four starts after the first",
     "cost": "nothing",
     "what": "New perks in the game's own trees work, and keep what was bought over saves, a reset, a save made without the mod, and the mod's next version.",
     "needs": [
      "The game (2.51) with TweakXL and redscript",
      "A save that may be lost",
      "Codeware",
      "`EDGE Perk Fresh Test.zip` and `EDGE Perk Fresh Test 2.zip`, its next version",
      "REDnode for PR-5 and PR-7"
     ],
     "before": "`node tools/probes/perk-trees/build.mjs <new folder>` in REDcode's repo, with `REDCODE_GAME_PATH` and `REDBRIDGE_EXE` set, makes the zip. Use a save with Body and Cool at 4 or more, 6 perk points or more, and 1 Relic point or more if it has Phantom Liberty. **Never both mods in the game at once.** Never save over a save that matters.",
     "steps": [
      {
       "n": "PR-1",
       "do": "Before the mod is in: load the save. Write down the perk points, the Relic points and V's highest health, and take a picture of the **Body**, **Cool** and **Relic** trees",
       "expect": "Nothing to compare yet: this is what the later steps are held against"
      },
      {
       "n": "PR-2",
       "do": "Quit. Put **EDGE Perk Fresh Test** in, start the game and load the save. Open **Body**",
       "expect": "Three new small perks in the bottom row: **EDGE Code** and **EDGE Second** at the left, with an empty place between them, and **EDGE First** at the left of **Fury Road**, the large one at the right, joined to it. Everything V had is as in PR-1, points too. **Look:** do the new ones look like the game's own?"
      },
      {
       "n": "PR-3",
       "do": "Buy **Fury Road** if V lacks it, then **EDGE First**, **EDGE Second** twice and **EDGE Code**. In **Cool** buy **EDGE Cool**. Write down the highest health after each",
       "expect": "EDGE Second opens only after EDGE First. Health goes up by 100, 50, 50, 0 and 10. Each costs 1 point a level"
      },
      {
       "n": "PR-4",
       "do": "In **Relic**, if V has points there: buy **EDGE Relic** (it needs the large one in the middle)",
       "expect": "One of the game's Relic perks is not there, and its points are back if V had it. Health goes up by 5, for 1 Relic point"
      },
      {
       "n": "PR-5",
       "do": "With REDnode: read the quest fact `edge_perk_fresh_test_perk_2`, and call the static function `Level;CName` of the class `EdgePerks.edge_perk_fresh_test.TreePerks` with `perk_2` (its MCP tool `api_call`)",
       "expect": "2, both times"
      },
      {
       "n": "PR-6",
       "do": "Save as a new save, **save B**. Go to the main menu and load it",
       "expect": "The same perks are bought, with the same points and the same highest health"
      },
      {
       "n": "PR-7",
       "do": "Try to give back **EDGE First**, then one level of **EDGE Second**. Read the fact of PR-5 again, and buy the level again",
       "expect": "EDGE First cannot be given back while EDGE Second needs it. The level's point comes back, and the fact is 1, then 2"
      },
      {
       "n": "PR-8",
       "do": "Reset all perks (the button at the bottom of the Character screen), do not save, and look at Body and Cool",
       "expect": "All points are back, those of the new perks too. None of the new perks is bought, and health is down by what they gave"
      },
      {
       "n": "PR-9",
       "do": "Quit. Take the mod out, start the game and load **save B**. Look at the trees and the points, then save as **save C**",
       "expect": "The new perks are not there, and the game's own are as they were. Write down anything that is bought and was not, and the points"
      },
      {
       "n": "PR-10",
       "do": "Quit. Put **EDGE Perk Fresh Test** back in, and load **save C**",
       "expect": "The new perks are bought again, as often as in PR-6, with the points and the highest health of PR-6. No perk of the game's was lost"
      },
      {
       "n": "PR-11",
       "do": "Quit. Put **EDGE Perk Fresh Test 2** in its place, and load **save B**",
       "expect": "**EDGE First** is gone and its point is back. **EDGE Second** has one level, bought, and the other level's point is back: 2 points more than in PR-6, and 150 less health. EDGE Code and EDGE Cool are still bought"
      },
      {
       "n": "PR-12",
       "do": "With the same mod, load **save C**",
       "expect": "The same as PR-11"
      }
     ],
     "after": "Take the test mod out in EDGEdeck and deploy. The saves made in the steps may be deleted by the owner.",
     "result": "Partly run, 2027-01-01 (EDGEweb): PR-2 passed, PR-3 for Body. In PR-5 the quest facts were 0 and asking for a perk's level from REDnode ended the game; both mended since (fed5fc8), not seen in the game yet. To run again from PR-3 on.",
     "source": "REDcode docs/testing.md, \"New perks in the game's trees (PT5)\""
    }
   ]
  },
  "ST": {
   "summary": "REDcode's half of Sector Tools. The sector view in REDcode and EDGEbuilder's Sector drawer in the game follow each other. Pick a thing in REDcode and **Show in Game** flies EDGEbuilder's camera to it. In the game, **Open Sector Here** opens the sector V stands in.",
   "built": "L1 was released in REDcode 0.10.18 on 2026-12-02. It has **Show in Game**, every pick sent to EDGEbuilder's Sector drawer and **REDcode: Open Sector Here**. It also has `openSector` and `place` in the `redcode` REDnode package (0.4.1), and an offer of EDGEbuilder shown once. Every step of its hand test passed (the owner, 2026-12-01 and 2026-12-02).",
   "left": [
    "L2, live previews: when the modder saves, the changed nodes go to EDGEbuilder's `preview`, so the game shows them before packing.",
    "L2, a warning when a project replaces a game sector that EDGEbuilder's ArchiveXL deletions depend on. The modder can dismiss it; it never blocks."
   ],
   "waitsOn": [
    "EDGEbuilder's S3 (`preview` and `clearPreviews`, agreed in EDGEbuilder #9). It comes after EDGEbuilder's G0, G1, B4-4 and S2."
   ],
   "notes": "No test is pending in this phase: L1's test passed. The phase stays open for L2. The owner asked for two things during the test that are not built: a button for V's view, and an eye button with a 3D popup on the Selections rows.",
   "links": [
    { "label": "Design: Sector Tools", "url": "https://edgemodders.github.io/REDcode/design/sector-tools.html" },
    { "label": "The test record", "url": "https://edgemodders.github.io/REDcode/testing.html#sector-layers-l4-and-sector-tools-l1" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Sector layers L4 and Sector Tools L1",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor and in the game",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "REDcode and the game follow each other. REDcode opens the sector V stands in, and a thing picked in REDcode is shown in the game by EDGEbuilder.",
     "needs": [
      "The game with REDnode, its MCP server on, and a save loaded",
      "EDGEbuilder 0.13.2 or later in the game",
      "REDcode 0.10.18, or F5 with **Run REDcode** on a project"
     ],
     "steps": [
      { "n": "H1", "do": "Start REDcode with the game folder set", "expect": "The log says REDcode's REDnode package was updated to 0.4.0 or later (or installed)" },
      { "n": "H2", "do": "Put V in a street. Run **REDcode: Open Sector Here**", "expect": "A level 0 `exterior_..._0` sector opens on 3D, with a thing near V picked" },
      { "n": "H3", "do": "Put V inside a building with its own interior, such as V's apartment. Run the same command", "expect": "The interior sector opens, with a thing in the room picked" },
      { "n": "H4", "do": "From a Claude session with REDnode's MCP server, call `redcode__openSector` with a sector and an entry (H2's, say)", "expect": "It answers `opened: true`, and REDcode opens that sector at that entry. If the project has its own copy of the sector, that copy opens" },
      { "n": "H5", "do": "Open two VS Code windows with projects and focus one, then repeat H4. The second window must be a separate instance with `--extensionDevelopmentPath`: one from File > New Window runs the installed REDcode", "expect": "The window focused last opens the sector, and the other does nothing" },
      { "n": "H6", "do": "In the sector view, pick a thing and press **Show in Game**", "expect": "EDGEbuilder's camera flies to it with Edit on. For a thing far away, it says it is not streamed in yet" },
      { "n": "H7", "do": "Pick other things in REDcode", "expect": "EDGEbuilder's Sector drawer follows each pick" },
      { "n": "H8", "do": "Close the game, then press **Show in Game**", "expect": "\"The game is not running with REDnode\", with **Run Game**" },
      { "n": "H9", "do": "Move EDGEbuilder's folder out of `red4ext\\plugins\\REDnode\\apps`, open a sector, then open another. Put the folder back after", "expect": "The offer of EDGEbuilder's Nexus page shows once, and not for the second sector" }
     ],
     "result": "Passed. H1 to H7 passed on 2026-12-01; H5 passed with a second VS Code instance after a fix to `openSector`'s reply (the package 0.4.1). H8 and H9 passed on 2026-12-02. The retest R1 also passed on 2026-12-02: looking around with the right button keeps the cursor inside the view.",
     "source": "REDcode docs/testing.md, \"Sector layers L4 and Sector Tools L1\""
    }
   ]
  },
  "GT": {
   "summary": "An assistant can run a test in the game by itself. It starts Cyberpunk 2077, checks that it is ready and closes it again, and your own window mode and size are put back. These are the tools `game_start`, `game_status` and `game_stop` in redcode-mcp.",
   "built": "The three tools were released in redcode-mcp 0.8.0 on 2026-12-02. Their test T1 to T5 and the retests passed (the owner, 2026-11-29). `game_start` and `game_stop` make Claude Code ask you before every call, in every permission mode, auto included (#44, passed by the owner on 2026-12-17 and closed). REDnode's part is done too: loading a save, test sessions you allow, and input to the game (REDnode #57, closed 2026-12-21).",
   "left": [],
   "waitsOn": [],
   "links": [
    { "label": "Design: game tests by an assistant", "url": "https://edgemodders.github.io/REDcode/design/game-testing.html" },
    { "label": "The test record", "url": "https://edgemodders.github.io/REDcode/testing.html#the-game-tools-for-assistants-redcode-mcp-game_" }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "The game tools ask first (#44)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in Claude Code, with the game",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Claude Code asks you before an assistant starts or stops the game, even in auto mode. Checking whether the game is ready needs no question.",
     "needs": [
      "The REDcode checkout at `E:\\Modding\\Cyberpunk 2077\\REDcode`, main at dcc0312 or later",
      "The game closed, with REDnode installed",
      "Claude Code with the edge plugin"
     ],
     "before": "In a terminal in the REDcode folder, run `npm run mcp:build`. Then start a Claude Code session in the REDcode folder: the edge plugin's redcode server runs this build there, because the versions match. Press Shift+Tab until the footer says **auto**. This test starts and closes the game.",
     "steps": [
      { "n": "Q1", "do": "Ask the session to start the game", "expect": "Claude Code shows a permission question for `game_start` before anything starts, even though the mode is auto" },
      { "n": "Q2", "do": "Answer **No**", "expect": "The game does not start, and the session says it was not allowed" },
      { "n": "Q3", "do": "Ask again, and answer **Yes**", "expect": "The game starts windowed, and the tool answers `started: true`" },
      { "n": "Q4", "do": "Ask whether the game is ready. Then ask the session to stop the game", "expect": "`game_status` runs with no question. `game_stop` asks first; on **Yes** the game closes, and your own window mode and size are put back" }
     ],
     "after": "Nothing to put back: `game_stop` restores the game's window settings. Leave the session's mode as you like it.",
     "report": "Each step's number with pass or fail. If Q1 started the game without a question, say which permission mode the footer showed.",
     "result": "Passed on 2026-12-17 (the owner, Claude Code 2.1.347, redcode-mcp 0.8.0 from the checkout, game 2.51): every step as expected.",
     "source": "REDcode docs/testing.md, \"The game tools for assistants\", \"The game tools ask first (#44)\""
    },
    {
     "name": "Game tools for assistants (T1 to T5)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in Claude Code, with the game",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "An assistant starts the game, sees that it is ready and closes it, alone or in REDcode's game tab.",
     "needs": [
      "A Claude session with the workspace's redcode-mcp (`npm run mcp:build` first)",
      "The game closed"
     ],
     "steps": [
      { "n": "T1", "do": "With the game closed and no REDcode F5 window open, ask the session to start the game", "expect": "It asks first. Then `game_start` answers `started: true, tab: false`, and the game comes up windowed at 1920x1080" },
      { "n": "T2", "do": "Ask whether the game is ready", "expect": "`game_status` answers `running: true`, and `rednode: true` once the main menu shows" },
      { "n": "T3", "do": "Ask it to stop the game", "expect": "It asks first, unless it started the game itself. The game closes, and the answer says your own window mode and size were put back" },
      { "n": "T4", "do": "Open the F5 window (**Run REDcode**), then ask the session to start the game", "expect": "`tab: true`: the F5 window opens the game tab, and the game docks in it" },
      { "n": "T5", "do": "Start the game normally afterwards", "expect": "It starts in your own window mode and size" }
     ],
     "result": "Passed on 2026-11-29. `game_stop` closed the game at its first ask. Two faults were found and fixed the same day; their retests R3 and R4 passed.",
     "source": "REDcode docs/testing.md, \"The game tools for assistants\""
    },
    {
     "name": "Game tab and game tools retests (R3 to R5)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor and Claude Code, with the game",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The fixes from T1 to T5: a second start into a tab whose game had closed, the helper's screen scale, and a Size pick taking at once.",
     "steps": [
      { "n": "R3", "do": "Start the game in a tab and quit it from its own menu, leaving the tab open. Then ask the session to start the game again", "expect": "The old tab closes, and a fresh one starts the game. `game_start` answers `started: true` with a `pid`" },
      { "n": "R4", "do": "Read the REDcode log after a **Run Game in Tab**", "expect": "A line `Game in tab helper: {\"awareness\":2,\"perMonitor\":true,\"event\":\"dpi\"}`. While the game is docked, the `moved` lines no longer jump between two sizes 2x apart" },
      { "n": "R5", "do": "Pick three sizes from **Size**, one after another", "expect": "Each takes at the first pick" }
     ],
     "result": "On 2026-11-29 R3 and R4 passed and R5 failed. R5's fix was tested the same day as R6 and passed (\"Game tab Size picks (R6)\", under GV).",
     "source": "REDcode docs/testing.md, \"The game tools for assistants\""
    }
   ]
  },
  "GV": {
   "summary": "The game runs inside a VS Code tab, beside the code. **REDcode: Run Game in Tab** starts it windowed at the tab's size and keeps its window over the tab. The tab has a **Size** list and a release key, Ctrl+Alt+Backspace, that gives the mouse back to VS Code.",
   "built": "Released in REDcode 0.10.20 on 2026-12-20, over REDbridge's `window.*` in place of the helper script, with `REDcodeApi.gameTab` for other tools such as EDGEfx (#58). Its test on the real game passed the same day (the owner, GT-1 to GT-10 and the retests: RC50, RC51). Before that, on the script, G2 passed (the owner, 2026-11-23, steps 1 to 8; its retests R1 and R2 passed on 2026-11-29). The Size list, which goes through the `redcode` REDnode package 0.3.0, passed S1 to S5 and the retest R6 on 2026-11-29. Since then a size picked in the tab always fits (2b87bbd: the game is let out of the tab for each pick and taken back at the new size); GT-R7 and GT-R8 passed by EDGEweb's run on 2027-01-01. That goes out with the next release.",
   "left": [],
   "waitsOn": [],
   "notes": "Closing the tab leaves the game running: the owner chose to keep it so on 2026-11-29. Never test the helper on another program's windows: a Notepad stand-in was left hung on 2026-11-22.",
   "links": [
    { "label": "Design: the game in an editor tab", "url": "https://edgemodders.github.io/REDcode/design/game-view.html" },
    { "label": "The test record", "url": "https://edgemodders.github.io/REDcode/testing.html#run-game-in-tab-over-redbridge" }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Run Game in Tab (G2)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The game starts windowed at the tab's size and stays docked in the tab: it follows the tab, hides with it, and gives the mouse back on the release key.",
     "needs": [
      "REDcode 0.10.20 or later (this run was on the checkout, F5 with **Run REDcode**)",
      "The game closed"
     ],
     "steps": [
      { "n": "1", "do": "With the game closed, run **REDcode: Run Game in Tab**", "expect": "A tab **Cyberpunk 2077** opens, black, with a status line at the bottom: \"Starting the game windowed at 1920x1080…\" (or 1280x720 in a small tab)" },
      { "n": "2", "do": "Wait for the game", "expect": "The game starts windowed at that size, not full screen. Its window lands inside the tab, centred, with no title bar, and the status says \"Click the game to play.\"" },
      { "n": "3", "do": "Click the game, look around, then press Ctrl+Alt+Backspace", "expect": "The game has the mouse and keyboard, and the key gives them back to VS Code with a free pointer" },
      { "n": "4", "do": "Drag the divider beside the tab, making the tab smaller than the game", "expect": "The game follows the tab. A tab smaller than the game shows part of it, cut cleanly" },
      { "n": "5", "do": "Click another tab in the group, then the game's tab again", "expect": "The game vanishes and comes back, and stays in place when clicked" },
      { "n": "6", "do": "Press **Play**, then **Undock**, in the tab's status line", "expect": "Play gives the game the focus. Undock closes the tab, and the game stays open as an ordinary window with its title bar" },
      { "n": "7", "do": "Quit the game, then check its Video settings on the next normal start", "expect": "Your own window mode and resolution are back" },
      { "n": "8", "do": "With the game already running full screen, run **Run Game in Tab**", "expect": "It docks the game as it is" }
     ],
     "result": "Passed on 2026-11-23. Its retests passed on 2026-11-29: R1, the release key while the game loads and in the main menu, and R2, the status line kept free of the game. Since the Size list, step 8 switches the game by itself to Windowed at the largest size that fits (S4).",
     "source": "REDcode docs/testing.md, \"Run Game in Tab (G2, REDcode's side)\""
    },
    {
     "name": "Game tab Size selector (S1 to S5)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The Size list changes the docked game's resolution with no question in the game, and your own settings come back afterwards.",
     "needs": [
      "The REDcode checkout, F5 with **Run REDcode** and the game folder set (the `redcode` REDnode package updates itself)",
      "REDnode in the game"
     ],
     "steps": [
      { "n": "S1", "do": "With the game closed, run **Run Game in Tab** and wait for the main menu", "expect": "Within about a minute of the game docking, **Size** lists the game's sizes with the current one picked" },
      { "n": "S2", "do": "Pick 1280x720, then 1920x1080", "expect": "The status says \"Changing the game to …\". The game draws at the new size after about three seconds, centred in the tab, with no question in the game" },
      { "n": "S3", "do": "Press **Undock** with the game running", "expect": "The game goes back to your own window mode and size" },
      { "n": "S4", "do": "With the game running full screen, run **Run Game in Tab**", "expect": "It docks, then switches by itself to Windowed at the largest size that fits the tab" },
      { "n": "S5", "do": "Close the tab, quit the game, then start it normally", "expect": "Your own window mode and size" }
     ],
     "result": "Passed on 2026-11-29. A pick sometimes took a few tries; R6 fixed that. Closing the tab leaves the game running, which the owner chose to keep.",
     "source": "REDcode docs/testing.md, \"Run Game in Tab\", \"The size selector\""
    },
    {
     "name": "Game tab Size picks (R6)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with the game",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "Each Size pick takes at once: REDcode now hides and shows the game before each change, as switching tabs does.",
     "steps": [
      { "n": "R6", "do": "Restart the F5 window. Pick five sizes from **Size**, one after another, without leaving the tab", "expect": "The game blinks once at each pick, then takes the new size at the first pick every time" }
     ],
     "result": "Passed on 2026-11-29.",
     "source": "REDcode docs/testing.md, \"The game tools for assistants\", R6"
    }
   ]
  }
 }
};
