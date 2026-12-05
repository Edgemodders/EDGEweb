window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["REDnode"] = {
 "checkedBy": "REDnode session (Claude), 2026-12-05",
 "phases": {
  "#57": {
   "summary": "Tests run by an assistant, for REDcode: Claude loads a save, and, during a test session the player allows in the game, runs REDnode's tools that change the game without asking before each call. Step 1 (saves and loading) is done; step 2 (test sessions) is built; step 3 (input to the game) is proposed.",
   "built": "Step 1, 57b: `game.saves()` and `game.load()`, released with REDnode 0.84.0. Step 2, test sessions: built in REDnode 0.86.0 on 2026-12-02, not released, deployed to the dev PC's game on 2026-12-04.",
   "left": [
    "The owner's in-game test of step 2, Test sessions (#57 step 2), REDnode 0.86.0.",
    "Step 3, input to the game: a spike first, not started."
   ],
   "requests": [
    57
   ],
   "notes": "A test session belongs to the assistant that asked for it: another assistant's calls are still refused. Claude Code's own permission prompt is separate: in its default mode it may ask once before the first `test_call`, with \"don't ask again\".",
   "links": [
    {
     "label": "Tests run by an assistant (docs/game-tests.md)",
     "url": "https://edgemodders.github.io/REDnode/game-tests.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Test sessions (#57 step 2), REDnode 0.86.0",
     "where": "in the game",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The player allows a test session in the game; during it Claude runs REDnode's asking tools (teleport, game calls, loading a save) with no ask before each call, and the session ends with End, after which the tools ask again.",
     "needs": [
      "REDnode 0.86.0 in the dev PC's game (deployed by Claude on 2026-12-04)",
      "The game running with a save loaded",
      "In the launcher's Settings drawer, **MCP server** on",
      "This Claude Code session connected to REDnode (Claude checks it at step 1)",
      "A save of yours to load at step 6"
     ],
     "before": "Claude drives the calls; you play and answer the windows. Step 6 loads a save: anything not saved in the current game is lost.",
     "steps": [
      {
       "n": "1",
       "do": "Start the game and load a save. Tell Claude you are in",
       "expect": "In the launcher's Settings, **MCP server** is on, and Claude says it reaches REDnode"
      },
      {
       "n": "2",
       "do": "Claude calls `test_call` with `game_teleport`, before any session",
       "expect": "It is refused, and V does not move"
      },
      {
       "n": "3",
       "do": "Claude calls `test_session_start` for 10 minutes, with a reason. Press **F10**, then **Allow** in the **Test session** window",
       "expect": "Within a few seconds the window shows Claude Code's name, \"10 minutes\", the reason and what a session allows. It closes after Allow"
      },
      {
       "n": "4",
       "do": "Open the launcher with **F10**",
       "expect": "A red **TEST** line above the mod list says \"Claude Code · 10 min left · 0 calls\", with **End**"
      },
      {
       "n": "5",
       "do": "Claude moves V a few metres with `test_call` and `game_teleport`, and calls a game function with `test_call` and `api_call`",
       "expect": "No ask shows in VS Code for these calls, unless Claude Code asks its own question once for the `test_call` tool. V moves, and the launcher's line counts the calls"
      },
      {
       "n": "6",
       "do": "Name a save to Claude; Claude loads it with `test_call` and `game_load`",
       "expect": "The save loads, and the launcher's TEST line is still there"
      },
      {
       "n": "7",
       "do": "Press **End** on the launcher's line. Claude then tries `test_call`, and then calls `game_teleport` itself: answer **No** in VS Code",
       "expect": "The line goes. The `test_call` is refused. The plain `game_teleport` asks you in VS Code as before"
      },
      {
       "n": "8",
       "do": "Claude asks for a session again. Press **F10**, then **Deny** in the game's window",
       "expect": "Claude's ask is refused, and the window closes"
      },
      {
       "n": "9",
       "do": "Optional, with the Admin Tools pack: open the Tools Manager's recent calls",
       "expect": "`test_call: game_teleport` and the others are listed, each marked \"test session\""
      }
     ],
     "after": "Nothing to put back: the session ended at step 7.",
     "report": "Which steps passed and anything odd. Claude reads the `Test session:` lines in the host's log afterwards.",
     "result": "Not run in the game. The mock game passed on the dev and packaged host (2026-12-02, by Claude: 29 checks).",
     "source": "REDnode docs/game-tests.md, \"Step 2 test\""
    }
   ]
  },
  "ME1-ME4": {
   "summary": "Mod Editor for REDnode, an optional app pack: edit a REDnode mod's files in the game, with API Docs (F1), completion and hover help. The newest part is **Edit in Mod Editor** in every app's title bar, which copies the app and opens it in the editor at once.",
   "built": "ME1 to ME3 passed in game and are released (Mod Editor 0.3.0 with REDnode 0.84.0 on 2026-12-01). Edit in a title bar: built in REDnode 0.85.0 with Mod Editor 0.3.1 on 2026-12-01, not released; both are in the dev PC's game. ME4 (debug and polish) is planned.",
   "left": [
    "The owner's in-game test of Edit in a title bar.",
    "ME4, debug and polish: planned, not started."
   ],
   "links": [
    {
     "label": "Mod Editor (docs/mod-editor.md)",
     "url": "https://edgemodders.github.io/REDnode/mod-editor.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Edit in a title bar, REDnode 0.85.0, Mod Editor 0.3.1",
     "where": "in the game",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "An app's title bar offers **Edit in Mod Editor**, which copies the app and opens it in the editor with no question; REDnode's own windows and the editor itself offer none, and the Mod Manager's Edit still asks.",
     "needs": [
      "REDnode 0.85.0 or later in the game (0.86.0 is deployed on the dev PC)",
      "Mod Editor 0.3.1 in the game's apps folder (it is), with its **admin** permission on",
      "The **UI kit** sample, and **Hello mod**",
      "A loaded save"
     ],
     "before": "If `C:\\Users\\VYRAL\\Documents\\REDnode\\Mods\\kit` exists from an earlier test, delete it first.",
     "steps": [
      {
       "n": "1",
       "do": "**F10**. In the Mod Manager, switch **UI kit** on. In its window's title bar, open **⋯**",
       "expect": "**Edit in Mod Editor** with a pencil, below Reset position (if shown)"
      },
      {
       "n": "2",
       "do": "Press it",
       "expect": "The Mod Editor opens (or comes to the front) with no question. Its status line says \"Copied UI kit to ...\\Documents\\REDnode\\Mods\\kit: your copy runs now instead of the installed one\", and `index.html` is open. In the Mod Manager, UI kit has the DEV tag"
      },
      {
       "n": "3",
       "do": "In the Mod Editor's `index.html`, change `title=\"UI kit // O2\"` to `title=\"UI kit // edited\"` and press **Save**",
       "expect": "The UI kit window reloads with the new title"
      },
      {
       "n": "4",
       "do": "In the UI kit window's **⋯**, press **Edit in Mod Editor** again",
       "expect": "No question, and the editor still shows the copy"
      },
      {
       "n": "5",
       "do": "Open **⋯** in the Mod Manager, the launcher, the Mod log and the Mod Editor itself",
       "expect": "No Edit in any of them"
      },
      {
       "n": "6",
       "do": "In the Mod Manager, select **Hello mod** and press its **Edit** button. Then press **Only read it**",
       "expect": "The Mod Editor still asks before copying, as before"
      },
      {
       "n": "7",
       "do": "Close the game, delete `C:\\Users\\VYRAL\\Documents\\REDnode\\Mods\\kit` in File Explorer, and start the game again",
       "expect": "UI kit is the installed one again: no DEV tag, its old title"
      }
     ],
     "after": "Step 7 removes the copy.",
     "report": "Which steps passed and anything odd.",
     "result": "Not run in the game. The mock game passed on the dev and packaged host (2026-12-01, by Claude: 16 checks; ME1's 24 as before).",
     "source": "REDnode docs/mod-editor.md, \"Edit in a title bar: test\""
    }
   ]
  },
  "MP": {
   "summary": "Research toward new 3D city maps, with a fictional Hong Kong as the test city: its own map screen opened from the hub, with districts and pins, and a full-size Hong Kong V can travel to and walk in, 12 km west of Night City. The current step fills that city's streets with the game's own road pieces, laid automatically along real street lines.",
   "built": "All test builds, none released: mods in EDGEdeck's library, built from the projects `E:/Modding/Cyberpunk 2077/Projects/HongKongMap` and `E:/Modding/Cyberpunk 2077/Projects/HongKongRoads` (outside the repo), plus the Map place spike app 0.4.0 in REDnode's repo (`packages/overlay/apps/map-place-spike`). Passed in game: MP1 (Hong Kong on the game's map), MP5 (a screen of its own from the hub), MD1 and MD2 (five shaped districts), MS1 a to c (V stands in a full-size Hong Kong), MS1 e and f (the map at the city's place, a click on Star Ferry Pier takes V in, a Night City fast travel pin takes V back), and road spikes R2 (one bended road in a mod's sector) and R3 (its collision, with asphalt and concrete footsteps). Road fill spike F1's first build failed; its second build, every piece in one road node, is deployed since 2026-12-04 as `hong-kong-roads-5`, with `hong-kong-map-17`, awaiting the owner's look.",
   "left": [
    "F1's look at `hong-kong-roads-5` (the test below)",
    "A street-level ground: the scene's terrain takes in roofs (8 m at the pier, 46 m at Nathan Road), so roads that follow it climb and sit in and out of the ground. Agreed as the step after F1's look; a change to the Blender scene, the owner's call",
    "Narrower sidewalks: F1 lays roadways only, since Night City's sidewalks are 6 m and more a side. Narrow profiles exist and are the next to try",
    "Junctions are gaps today, not built",
    "MN1's two checks of its third build (the test below)",
    "District icons in the owner's own art (MD3)",
    "Gang names and lore for each district, from the owner: the canon gives three triads for the whole city and none per district",
    "EDGEmap taking over the tool side (making a map package from a scene, district and pin editing, laying roads), with REDnode keeping what runs in the game; the split is proposed, not agreed",
    "Later, not planned: real sectors for the city (MS1 d), road pathing on a map of its own, the game's real fast travel flow, a `maps` API"
   ],
   "waitsOn": [
    "The owner: F1's look in game",
    "The owner: district icon art, and the gangs' names and lore",
    "The owner: whether to build a street-level ground (a change to the scene)"
   ],
   "notes": "Every Hong Kong build is a test mod, not for release: the scene is OpenStreetMap and SRTM data (ODbL), and the archive replaces the game's `menu.inkmenu`, so it conflicts with any other mod that replaces the menu list. Builds that change scripts need the game closed to deploy; archive-only changes can be swapped in while it runs through REDswap. The pier has no road in F1's build, and the landing is 1 m from the edge of a 100 m ground cell whose western neighbour is 8.2 m lower, so V can drop under the city model there. `hong-kong-map-16`'s checks are covered: the owner's run of `hong-kong-map-17` on 2026-12-02 passed them (docs/maps.md, \"Surfaces, and the map's opening\").",
   "links": [
    {
     "label": "REDnode docs/maps.md",
     "url": "https://github.com/Edgemodders/REDnode/blob/main/docs/maps.md"
    },
    {
     "label": "EDGEmap",
     "url": "https://github.com/Edgemodders/EDGEmap"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Maps: real streets round the pier, filled automatically (road fill spike F1)",
     "status": "failed",
     "ranBy": "owner",
     "where": "in the game, on the dev PC",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "Real Tsim Sha Tsui streets within 600 m of the Star Ferry Pier, laid from OpenStreetMap lines with the game's own road pieces (54 runs, 5.9 km, 487 pieces, 2,956 collision boxes), show where the map's flat roads are and meet along each street. The second build writes every piece into one road node, as the game's own sectors do.",
     "needs": [
      "REDnode as deployed on the dev PC, with its Console",
      "In EDGEdeck's library, on and deployed: `hong-kong-map-17` or later, `hong-kong-roads-5`, and `maps-test-2` (the hub's **HONG KONG** button). All three were deployed on 2026-12-04; older `hong-kong-map-*` and `hong-kong-roads-*` off",
      "The **Map place spike** app 0.4.0 in the game's apps folder (it is there)",
      "Codeware, ArchiveXL and TweakXL, as for every Hong Kong build"
     ],
     "before": "If anything above has to be deployed again, deploy with the game closed. Start the game and load a save in Night City. Switch **Map place spike** on in the launcher (F10), allow it if asked, and leave **Keep Hong Kong in the world** on. Do not copy the app into the game while V stands in Hong Kong: a hot reload removes the ground under V.",
     "steps": [
      {
       "n": "1",
       "do": "Start the game and load the save",
       "expect": "No crash. 488 road pieces and 2,956 boxes are new"
      },
      {
       "n": "2",
       "do": "Travel to the pier (hub, MAPS, **HONG KONG**, click **Star Ferry Pier**). Then open REDnode's Console and go to Salisbury Road: `await game.player.teleport({ x: -11073, y: -137, z: 41 })`. The pier has no road in this build, and V may drop under the city model at the landing",
       "expect": "Roads round V, where the map's flat roads are, and the pieces meet each other along a street"
      },
      {
       "n": "3",
       "do": "Walk along one",
       "expect": "The road type fits the street: lanes, and width between the buildings"
      },
      {
       "n": "4",
       "do": "Go to a junction",
       "expect": "The side road stops at the main road's edge, with a gap no wider than the main road"
      },
      {
       "n": "5",
       "do": "Look round the area",
       "expect": "Say where it is wrong: roads buried, floating, climbing, or cutting through buildings. Some of this is expected, since the ground is not at street level"
      },
      {
       "n": "6",
       "do": "Watch the frame rate while walking",
       "expect": "It holds"
      }
     ],
     "after": "Nothing to put back for the next Hong Kong test. To play Night City without Hong Kong, switch the Hong Kong mods off in EDGEdeck and deploy with the game closed.",
     "report": "Each step's result by number, and for step 5 where V was (the Console's `game.player.position()` gives the place).",
     "result": "First run on 2026-12-02 (dev PC, `hong-kong-roads-4`) failed: the game started and the save loaded; there is no road at the pier and V dropped under the city model there (the stepped ground, not the roads); on Salisbury Road there was a road under V, but further on the pieces broke apart, did not line up, and a few floated aside. That build wrote one road node per run (54), where the game's sectors hold one node for every piece; likely the cause, unverified. The second build, every piece in one node, is deployed since 2026-12-04 as `hong-kong-roads-5`, not yet run.",
     "source": "REDnode docs/maps.md, \"F1 test\" (with \"Road fill spike F1\" and \"F1: first run\")"
    },
    {
     "name": "Maps: pins on the Hong Kong map (MN1)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game, on the dev PC",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Hong Kong's map has three pins of its own (Star Ferry Pier, Golden Arcade, Lippo Centre), made and removed with its screen by script; Night City's hidden pins no longer answer the cursor there, and the game's path lines, which follow Night City's roads, are hidden.",
     "needs": [
      "`hong-kong-map-17` deployed (it carries the third build's two changes: the wrap of `CanSelectMappin` is in the project's script, and `GPSPathContainer` is hidden by default by `tools/makescreen.mjs`), with `maps-test-2`",
      "A save loaded in Night City"
     ],
     "steps": [
      {
       "n": "1",
       "do": "Open the hub, MAPS, **HONG KONG**",
       "expect": "No crash; Night City's pins are gone",
       "done": true
      },
      {
       "n": "2",
       "do": "Look for three pins: the tip of Tsim Sha Tsui, Sham Shui Po at the north edge, Central. Zoom in and out",
       "expect": "All three show and follow the zoom levels",
       "done": true
      },
      {
       "n": "3",
       "do": "Hover each pin, then hover where Night City's pins would lie",
       "expect": "Each pin gives its name and one line of text. Third build: hovering a hidden Night City pin gives no tooltip"
      },
      {
       "n": "4",
       "do": "Use the filter bar (Q and E, and the custom list)",
       "expect": "The three pins follow the filters",
       "done": true
      },
      {
       "n": "5",
       "do": "Click or right-click a pin to track it",
       "expect": "Third build: no path line is drawn (the game's lines ran from V's real place along Night City's roads)"
      },
      {
       "n": "6",
       "do": "Look for the tracked quest's own line from Night City",
       "expect": "Seen in the second run: drawn over Hong Kong",
       "done": true
      },
      {
       "n": "7",
       "do": "Esc, close the hub, look at the world and the minimap",
       "expect": "No Hong Kong pin anywhere, nothing left tracked that should not be",
       "done": true
      },
      {
       "n": "8",
       "do": "Open **NIGHT CITY**'s map",
       "expect": "All its pins back, none of Hong Kong's, V's marker in place",
       "done": true
      }
     ],
     "report": "Steps 3 and 5: whether a Night City pin's tooltip still shows on Hong Kong's map, and whether any path line is drawn.",
     "result": "First run 2026-11-28 crashed as the screen opened (a script-data call on the game's own pins; fixed). Second run the same day (`hong-kong-map-7`) passed steps 1 to 4 and 6 to 8, with one fault: Night City's hidden pins still gave tooltips; at step 5 a path was drawn from V's real place. The third build (`hong-kong-map-8`, and every build since) answers both; not yet checked in game. The steps marked done stand from the second run; the later builds since (MS1 e and f) added V's marker on Hong Kong's map when V is in the city.",
     "source": "REDnode docs/maps.md, \"MN1 test\" and \"MN1 test: second run\""
    },
    {
     "name": "Maps: district icons on the Hong Kong map (MD3)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game, on the dev PC",
     "what": "Each district shows a badge on its outline and beside its name in the location bar.",
     "result": "2026-11-28: the first glyphs showed in both places but too big. 2026-11-29 (`hong-kong-map-15`): badges drawn by another Claude session in the game's manner, at 112 px in both places, passed (a sensible size, in their own colours). Left: the owner's own icon art; when it comes, the same look in both places against Night City's on the game's own map, and that nothing tints them.",
     "source": "REDnode docs/maps.md, \"MD3: district icons, built\" and \"MS1 e and f: fourth run\""
    }
   ]
  },
  "CON": {
   "summary": "REDnode's Console (run code in the game, give items by TweakDB id) can be resized, and its close button asks first while TweakDB changes made from it are still in place.",
   "built": "Built in REDnode 0.79.0 on 2026-11-30 and released with REDnode 0.81.0. It passed its in-game test on 2026-11-30 on the laptop with REDnode 0.80.0, all 5 steps.",
   "left": [],
   "notes": "Only the Console's own close button asks; the launcher's switch closes it at once. Later ideas, not planned: a key to open it, completion from the game's types, snippets, an MCP eval tool.",
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "The Console: resizable, and its question before closing, REDnode 0.79.0",
     "where": "in the game",
     "status": "passed",
     "ranBy": "owner",
     "what": "The Console's window resizes down to 520 x 300, and its close button asks before closing while a TweakDB change it made is in place.",
     "result": "Passed on 2026-11-30 on the laptop with REDnode 0.80.0, all 5 steps.",
     "source": "REDnode docs/testing.md, \"The Console: resizable, and its question before closing (0.79.0)\""
    }
   ]
  },
  "#50": {
   "summary": "A spawned person moved a step aside so the move holds, for EDGEdirector's Adjust. SC1 found that `world.move` answers true on a spawned person and moves nothing, even just out of the workspot.",
   "built": "Section 6 of the Scene spike 0.2.0 (`packages/overlay/apps/scene-spike`, api and world only, on REDnode 0.73.1 or later), built on 2026-12-04 at the owner's yes. Four routes: the AI's own `AITeleportCommand`, the game's teleport after the stop, `world.move` after a wait, and a respawn. Not in the game yet.",
   "left": [
    "Claude copies Scene spike 0.2.0 into the game's apps folder (with the game closed).",
    "The owner's in-game test, 8 steps.",
    "Then the route that holds becomes `world.move` for a person, and EDGEdirector's Adjust uses it."
   ],
   "requests": [
    50
   ],
   "notes": "If only the respawn holds, its cost (time out of the world, any flash) decides whether Adjust can drag a person or only drop them.",
   "links": [
    {
     "label": "A move that holds (docs/world.md)",
     "url": "https://edgemodders.github.io/REDnode/world.html#a-move-that-holds-50-spike"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "A move that holds (#50), Scene spike 0.2.0",
     "where": "in the game",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Four ways to move a spawned man a step aside with a quarter turn while he plays a workspot; each log line ends HELD or did not hold.",
     "needs": [
      "REDnode 0.73.1 or later (the dev PC's game has 0.86.0)",
      "Scene spike 0.2.0 in the game's apps folder (Claude copies it in)",
      "A save outdoors on open ground"
     ],
     "before": "In F10, switch on **Scene spike (SC1)** and allow its **bridge** and **archives** permissions.",
     "steps": [
      {
       "n": "1",
       "do": "Press **Write the workspots**, **Spawn the walker**, then **Play the workspot here**",
       "expect": "A man stands 3 m in front of V"
      },
      {
       "n": "2",
       "do": "In section 6, leave **Wait after the stop** at 1 s and both switches on. Press **The AI's teleport** and wait for the line ending \"Say whether\"",
       "expect": "He ends a step aside, turned a quarter, and stands again. Note any T pose, slide or pause"
      },
      {
       "n": "3",
       "do": "**Play the workspot here** if needed, then **The game's teleport**",
       "expect": "As step 2"
      },
      {
       "n": "4",
       "do": "**Play the workspot here**, then **world.move**",
       "expect": "As step 2"
      },
      {
       "n": "5",
       "do": "**Play the workspot here**, then **Respawn there**",
       "expect": "He goes and comes back a step aside. Note how long he was gone"
      },
      {
       "n": "6",
       "do": "For the first route that held, run it again with **Wait after the stop** at None",
       "expect": "Whether it still holds"
      },
      {
       "n": "7",
       "do": "For the same route, switch **Cancel the hold first** off and run it again",
       "expect": "Whether the hold command undoes the move"
      },
      {
       "n": "8",
       "do": "Press **Remove everything**",
       "expect": "The walker is gone"
      }
     ],
     "after": "Nothing to put back.",
     "report": "Which routes said HELD, and what you saw. Claude reads `rednode-mods.log`.",
     "result": "Not run in the game. A stand-in check passed (2026-12-04, by Claude: 8 checks).",
     "source": "REDnode docs/world.md, \"A move that holds: test\""
    }
   ]
  },
  "#67": {
   "summary": "EDGEphone's page drawn on the screen of the phone in V's hand. The owner agreed the research plan on 2026-12-04 and chose route C for EDGEphone's first release: the overlay draws the page warped onto the phone, so V's thumb cannot cover it and the game does not light it.",
   "built": "R67-1 in REDnode 0.87.0 on 2026-12-05, not deployed: `world.surface` (experimental) draws a mod's window on a rectangle that follows an entity each frame, and the **Surface spike** app follows the item in V's hand (the phone clip puts `Items.crowd_cellphone` in `AttachmentSlots.WeaponRight`), a suitcase, or V.",
   "left": [
    "Claude deploys REDnode 0.87.0 and copies the Surface spike in (with the game closed, after asking).",
    "The owner's in-game test, 9 steps.",
    "Then the API EDGEphone uses, from what the spike finds; R67-0 and R67-2 (routes A and B) are for a later release."
   ],
   "requests": [
    67
   ],
   "notes": "Picture only: input stays with the window where it is on the screen. Unverified until the test: whether a held item's place updates every frame, and whether first person draws hands with a field of view of its own (the spike has a slider for it).",
   "links": [
    {
     "label": "R67-1 (docs/overlay.md)",
     "url": "https://edgemodders.github.io/REDnode/overlay.html#r67-1-built-rednode-0870"
    }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "A window on a surface (#67, R67-1), REDnode 0.87.0",
     "where": "in the game",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A test page drawn on a suitcase, then on the gun in V's hand, with sliders to fit it and a field of view of its own to try.",
     "needs": [
      "REDnode 0.87.0 in the game (Claude deploys it)",
      "The Surface spike in the game's apps folder (Claude copies it)",
      "A save outdoors, and a weapon V can draw"
     ],
     "before": "In F10, switch on **Surface spike (R67-1)**. It asks for no permission.",
     "steps": [
      {
       "n": "1",
       "do": "Set **Follow** to **A suitcase in front of V**, press **Start**, close F10",
       "expect": "The EDGEphone test page stands on a suitcase 1.5 m away, its clock ticking; walk round it"
      },
      {
       "n": "2",
       "do": "Walk close and far, look up and down",
       "expect": "It keeps its place and shape. Note shaking or lag when turning quickly"
      },
      {
       "n": "3",
       "do": "Set **Follow** to **V's right hand**, draw a pistol",
       "expect": "The page follows the pistol. Note whether it keeps up when V walks, aims and reloads"
      },
      {
       "n": "4",
       "do": "Move the sliders until the page sits on the slide",
       "expect": "Note the values (the log's \"the face\" line). Does it fit at the screen's edges as well as the middle?"
      },
      {
       "n": "5",
       "do": "If the corners drift, try **Its own field of view** at 50, 60, 70 and 80",
       "expect": "Which value keeps it on the gun (0 is the camera's)"
      },
      {
       "n": "6",
       "do": "Holster the weapon, then draw it again",
       "expect": "The page goes, then comes back"
      },
      {
       "n": "7",
       "do": "If REDcode's phone clip can play on V: Start with V's right hand during it",
       "expect": "Whether the phone is followed from when it appears, and the values that fit its screen"
      },
      {
       "n": "8",
       "do": "Switch on **Also draw the window flat**, then **Stop**",
       "expect": "The page shows at the side too; after Stop only there"
      },
      {
       "n": "9",
       "do": "Turn off the spike in the launcher",
       "expect": "The page is gone from the world"
      }
     ],
     "after": "Nothing to put back.",
     "report": "Which steps passed, the slider values, and what you saw. Claude reads the plugin's Surfaces lines.",
     "result": "Not run in the game. Unit tests (19), the shader compiled offline, and a mock game check (9) passed on 2026-12-05.",
     "source": "REDnode docs/overlay.md, \"R67-1: test\""
    }
   ]
  }
 }
};
