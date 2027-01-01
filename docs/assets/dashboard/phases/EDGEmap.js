window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmap"] = {
 "checkedBy": "EDGEmap session, 2027-01-01 (E1 to E4 brought up to date: released in 0.2.0, their tests passed; T1 added 2026-12-31)",
 "phases": {
  "E1": {
   "summary": "The map editor: a VS Code extension with its own icon in the activity bar. A map starts as an empty plane the size of the game's map; you load 3D models (GLB files) onto it, shown in the look of the game's map, and place markers such as fast travel points and shops.",
   "built": "Done. Built on 2026-12-04 in EDGEmap 0.1.0; released in EDGEmap 0.2.0 on 2026-12-13 (VS Code Marketplace, Open VSX, GitHub, Nexus). Later changes on main for 0.2.1: Filter and Search in the side bar, the EDGE button states, Fit in a tilted view, Connect an Assistant.",
   "left": [],
   "notes": "The owner's hand test passed on 2026-12-12 (all 17 steps, on a new map in Documents), after EDGEweb's script run of 2026-12-04.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The map editor, markers, districts and gangs (E1 and E2, 0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "owner",
     "time": "about 30 minutes with E2's steps",
     "cost": "nothing",
     "what": "The editor opens inside VS Code, shows the Hong Kong models in the game map's look, and markers can be placed, changed, filtered, removed, saved and read back. The game is not needed.",
     "needs": [
      "VS Code with the EDGEmap repo open (`E:\\Modding\\Cyberpunk 2077\\EDGEmap`)",
      "The eight Hong Kong GLB files in `E:\\Modding\\Cyberpunk 2077\\Projects\\HongKongMap\\source\\raw\\mod\\hongkong\\map`",
      "Any folder to keep the test map in"
     ],
     "before": "In the EDGEmap repo's window press **F5** and pick **Run EDGEmap**. A second VS Code window opens: open a folder there to keep the map in (any folder, or a WolvenKit project). Steps 10 to 15, districts and gangs, are on E2's page; run them between steps 9 and 16.",
     "steps": [
      { "n": "1", "do": "Click the EDGEmap icon in the activity bar", "expect": "The side bar with Maps, Markers, Districts, Gangs and Properties, and the map editor opening on an empty dark plane with a grid and a pink border" },
      { "n": "2", "do": "Drag with the left button, turn the wheel, drag with the right button, press **Top-down**, press **Fit**", "expect": "The map pans, zooms toward the pointer, tilts and turns. Top-down looks straight down with north up. Fit shows the whole plane. The pointer's X and Y show at the bottom left" },
      { "n": "3", "do": "Press **Load model** and pick the eight Hong Kong GLB files", "expect": "The city appears and the view frames it: pink buildings, teal roads, darker paths, dark terrain and water. The files are listed under the map in the Maps view. Say whether the look matches the game's map closely enough" },
      { "n": "4", "do": "Press **Marker**, pick Fast travel point, click a street", "expect": "A pin appears there and is selected. Properties shows its sheet. It is listed under Fast travel in Markers" },
      { "n": "5", "do": "In Properties, change its name and description, then change its kind to Ripperdoc", "expect": "The label, the list and the icon follow. The marker moves to the Vendors group" },
      { "n": "6", "do": "Drag the marker to another place", "expect": "It moves, and its position in Properties follows" },
      { "n": "7", "do": "Add three more markers of different groups. Untick **Vendors** in the Markers view, then tick it again", "expect": "The vendor markers hide and come back. The others stay" },
      { "n": "8", "do": "Click a marker in the list", "expect": "The map centres on it and selects it" },
      { "n": "9", "do": "Select a marker and press Delete with the map focused, or press its bin in the list. Then press Ctrl+Z", "expect": "It is gone, and Ctrl+Z brings it back" },
      { "n": "16", "do": "Save with Ctrl+S (a new map asks where), close the editor, open the file again from the Maps view", "expect": "Everything is back as saved" },
      { "n": "17", "do": "Right-click the map file in the Explorer, **Open With...**, Text Editor. Change a marker's name there", "expect": "The map editor follows the text" }
     ],
     "after": "Close the second VS Code window. The test map can be deleted.",
     "report": "Pass or fail by step number, what you saw where it differed, and for step 3 whether the look is close enough to the game's map.",
     "result": "Passed: the owner, 2026-12-12, all 17 steps. Before it, run by script on the night of 2026-12-04 by EDGEweb's session (a scratch clone of main in VS Code on a scratch profile, real mouse events): every step as expected. Seen: a dragged marker takes the height of what is under the pointer where it is dropped (0 where there is no model), and a reopened map starts in the default tilted view.",
     "source": "EDGEmap docs/testing.md, \"The map editor, markers, districts and gangs (E1 and E2, EDGEmap 0.1.0)\""
    }
   ]
  },
  "E2": {
   "summary": "Districts and gangs in the map editor: a district is an outline drawn on the map from above, with a name, a colour and an icon, and each district lists the gangs found in it.",
   "built": "Done. Built on 2026-12-04 in EDGEmap 0.1.0 with E1; released in EDGEmap 0.2.0 on 2026-12-13. The add-a-gang box was mended on 2026-12-13 after the owner's run.",
   "left": [],
   "notes": "A district's colour is for the editor only: the game draws district outlines in its own colour. A map can have at most six districts in the game, since each borrows one of Night City's six main districts.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The map editor, markers, districts and gangs (E1 and E2, 0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "owner",
     "time": "about 10 minutes, inside E1's test",
     "cost": "nothing",
     "what": "Districts can be drawn, renamed, coloured, reshaped and given an icon, and gangs can be made, shared between districts and removed. The game is not needed.",
     "needs": [
      "The second VS Code window from E1's steps, with the Hong Kong models loaded (steps 1 and 3)",
      "Any PNG picture to use as an icon"
     ],
     "before": "These are steps 10 to 15 of the one editor test. Run steps 1 to 9 on E1's page first (at the least steps 1 and 3), and steps 16 and 17 there afterwards.",
     "steps": [
      { "n": "10", "do": "Press **District**, click five corners round an area, then click the first corner again", "expect": "The view goes top-down while drawing. A coloured outline with a name label appears, selected, with its sheet in Properties" },
      { "n": "11", "do": "In Properties: rename it, change its colour, choose an icon (any PNG)", "expect": "The outline, the label and the list follow. The icon shows in the label" },
      { "n": "12", "do": "Drag a corner. Drag one of the small round handles between corners. Right-click a corner", "expect": "The corner moves. A new corner appears. The corner is removed" },
      { "n": "13", "do": "Press **Add a gang...** in the district's sheet, make a new gang, and give it an icon in its own sheet", "expect": "The gang shows under the district in the Districts view, and in the Gangs view" },
      { "n": "14", "do": "Draw a second district and tick the same gang in its sheet", "expect": "The gang is listed under both. The Gangs view names both districts beside it" },
      { "n": "15", "do": "Remove the gang from the Gangs view", "expect": "It leaves both districts" }
     ],
     "after": "Go on with steps 16 and 17 on E1's page.",
     "report": "Pass or fail by step number, and what you saw where it differed.",
     "result": "Passed: the owner, 2026-12-12, with the rest of the editor's test. Before it, steps 10 to 15 as expected by EDGEweb's script on the night of 2026-12-04.",
     "source": "EDGEmap docs/testing.md, \"The map editor, markers, districts and gangs (E1 and E2, EDGEmap 0.1.0)\""
    }
   ]
  },
  "E3": {
   "summary": "Add to Project: one button turns the map into the files of a mod project. After the project is packed and deployed, the map has its own screen in the game, with its markers, districts and gangs.",
   "built": "Done. Built on 2026-12-04; released in EDGEmap 0.2.0 on 2026-12-13. In the game through the Hong Kong mod (0.0.1, released 2026-12-13), whose 14-step game test passed on the frameworks' official 2.51 releases on 2026-12-30 (MP13). On main for 0.2.1: Add to Project clears a map's folders only when they hold nothing but its own files.",
   "left": [
    "A second Add to Project writes every file again, not only what changed (not planned yet)"
   ],
   "notes": "Only one map mod can be installed at a time for now: each baked map replaces the game's menu list (E4). Several maps in one project are fine. In the game a baked map needs redscript, Codeware and TweakXL. The Hong Kong models are real map data (OpenStreetMap under the ODbL, SRTM): released with the credit and share-alike terms at the owner's word of 2026-12-10.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design: Add to Project (E3)", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Add to Project in the editor (E3, 0.2.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The button works inside VS Code: it bakes the Hong Kong map into its project, reports what it wrote, draws the icon sheet, and clears out a mesh whose model was removed. The game need not run, but it must be installed: the bake reads the game's own map files.",
     "needs": [
      "VS Code with the EDGEmap repo open (`E:\\Modding\\Cyberpunk 2077\\EDGEmap`)",
      "The test project `E:\\Modding\\Cyberpunk 2077\\Projects\\HongKongEDGEmap`, with `hongkong.edgemap.json`",
      "REDbridge and the installed game, both found by themselves on the dev PC (settings `edgemap.redbridge` and `edgemap.gameDir` name them otherwise)",
      "Any PNG pictures to use as icons"
     ],
     "before": "Best after the editor's own test (E1, E2). In the EDGEmap repo's window press **F5** and pick **Run EDGEmap**. In the second window open the folder `E:\\Modding\\Cyberpunk 2077\\Projects\\HongKongEDGEmap`. The button writes into that project's `source` folder; the project was made for this test.",
     "steps": [
      { "n": "1", "do": "Click the EDGEmap icon, and open `hongkong.edgemap.json` from the Maps view", "expect": "The city, its five districts and three markers" },
      { "n": "2", "do": "Click empty ground so the map itself is selected, and look at Properties", "expect": "**Place in the world** -12000, 0, 30. **V can stand in this place** ticked. An **Add to Project** button" },
      { "n": "3", "do": "Give two districts and one gang an icon (any PNG), and save", "expect": "The icons show in the labels" },
      { "n": "4", "do": "Press **Add to Project** in the toolbar", "expect": "A progress note names each step (the models, each mesh, the icons, the map entity, the map screen, the menu entry, the scripts), for about a minute. Then a message: 9 mesh files, 935,390 triangles, 5 districts" },
      { "n": "5", "do": "Press **Show the Details**", "expect": "The EDGEmap output: each mesh with its kind, every file written, and no line \"left out or to check\" but any of your own making" },
      { "n": "6", "do": "Look in the project's `source\\archive\\mod\\edgemap\\hongkong`", "expect": "Nine `.mesh` files, `hongkong_3dmap_view.ent`, `hongkong_world_map.inkwidget`, `hongkong_icons.xbm` and `hongkong_icons.inkatlas`" },
      { "n": "7", "do": "Open `source\\raw\\mod\\edgemap\\hongkong\\hongkong_icons.png`", "expect": "Your icons, each in its own square of a clear sheet, in the order districts then gangs" },
      { "n": "8", "do": "Remove one model from the map (the water), and press **Add to Project** again", "expect": "Eight mesh files: the water's is gone from the folder" },
      { "n": "9", "do": "Undo the removal with Ctrl+Z, save, and press **Add to Project** once more", "expect": "Nine again" }
     ],
     "after": "Close the second window. Tell the session you gave icons: the packed build for the game test was made before them, so it must be packed again for the icons to show in the game.",
     "report": "Pass or fail by step number, the message's words where they differed, and what the icon sheet looked like at step 7.",
     "result": "Passed: the owner, 2026-12-12, all 9 steps (the project Documents\\EDGEmap_Tests). Before it, run by script on the night of 2026-12-04 by EDGEweb's session (VS Code on a scratch profile, a scratch project, REDbridge 0.22.0, the game not started): all 9 steps as expected, the bake in 44 s, and the icon sheet at step 7 drawn right, its first check. One bake on REDbridge 0.21.0 finished too, without icons. Seen: the map file stores icons as full paths, and no progress note was caught for the scripts.",
     "source": "EDGEmap docs/testing.md, \"Add to Project in the editor (E3, EDGEmap 0.2.0)\""
    },
    {
     "name": "The baked map in the game (E3, 0.2.0)",
     "where": "in the game",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 25 minutes",
     "cost": "nothing",
     "what": "A baked map works in the game: MAPS in the hub lists it, its screen shows the city with its own markers, districts and gang rows, and V can travel in and back.",
     "needs": [
      "Game 2.5 with redscript, Codeware and TweakXL, as deployed by EDGEdeck",
      "REDnode, with the **Map place spike** app switched on in the launcher and its permission **Allowed** (it spawns the ground V stands on)",
      "The packed test project `E:\\Modding\\Cyberpunk 2077\\Projects\\HongKongEDGEmap\\packed`, added to EDGEdeck and deployed by the session",
      "In EDGEdeck: Maps test (`maps-test-2`) off, the Hong Kong map (`hong-kong-map-17`) on and under the new mod"
     ],
     "before": "Dropped (see the result); written as it was for the plain test project. Close the game and tell the session to go: it adds the packed project to EDGEdeck above `hong-kong-map-17`, turns `maps-test-2` off (its MAPS panel sits in the same place) and deploys. `hong-kong-map-17` stays on: it holds the ground in Hong Kong, and the road test needs it. Nothing of this build has been in the game, so a script error at the start is possible: if the game shows a script compile error, quit and report it.",
     "steps": [
      { "n": "1", "do": "Start the game, load a save in Night City, open the hub (Tab)", "expect": "The map cell says **MAPS**" },
      { "n": "2", "do": "Hover MAPS", "expect": "A panel: **NIGHT CITY** above the cell, **HONG KONG** below it" },
      { "n": "3", "do": "Click **NIGHT CITY**", "expect": "The game's own map, as always. Esc back to the hub" },
      { "n": "4", "do": "Click **HONG KONG**", "expect": "The map screen on Hong Kong, zoomed out, opening on the Star Ferry Pier: pink buildings, teal roads, dark hills and water, as the earlier Hong Kong map looked" },
      { "n": "5", "do": "Look for the three markers", "expect": "A fast travel pin at the pier, a clothes pin in the north, a job pin on the island. None of Night City's pins. No marker for V" },
      { "n": "6", "do": "Hover each marker", "expect": "Its own name and description (the job's has a quoted word and a backslash, written as typed)" },
      { "n": "7", "do": "Move the cursor over each district", "expect": "Its outline lights and the bar names it: Central, Tsim Sha Tsui, Mong Kok, Sham Shui Po, Kowloon Walled City" },
      { "n": "8", "do": "Read the gang rows as you hover", "expect": "Central: Sun Yee On and 14K. Kowloon Walled City: Golden Lotus Triad. Mong Kok: all three. Sham Shui Po: none. Tsim Sha Tsui: Sun Yee On. With icons where you gave them in the editor" },
      { "n": "9", "do": "Pan and zoom to the map's edges", "expect": "The cursor stops about 3.4 km east and west of the middle and 3.6 km north and south" },
      { "n": "10", "do": "Click the fast travel pin at the pier", "expect": "The menus close and V stands at the pier in Hong Kong" },
      { "n": "11", "do": "Open the hub, **HONG KONG**", "expect": "The map opens on V, with V's marker" },
      { "n": "12", "do": "Open the hub, **NIGHT CITY**", "expect": "Night City's map opens on its middle, with Night City's own pins and no Hong Kong marker" },
      { "n": "13", "do": "Click one of Night City's fast travel pins", "expect": "A loading screen, and V is back in Night City" },
      { "n": "14", "do": "Quit, and read `r6\\logs\\redscript_rCURRENT.log` (or ask the session to)", "expect": "No error" }
     ],
     "after": "Nothing to put back if it passed. To go back to the earlier setup, tell the session: it turns the new mod off and `maps-test-2` on again, and deploys.",
     "report": "Pass or fail by step number, and what you saw where it differed. For step 4, how the city's shading compares with the earlier Hong Kong map.",
     "result": "Dropped by the owner on 2026-12-12 in favour of the Hong Kong mod's 14-step game test (the same baked map, built as players get it), which passed on 2026-12-13 and again on the frameworks' official 2.51 releases on 2026-12-30 (MP13). Kept in EDGEmap's docs for a later run on a plain test project. The scripts compile with redscript-cli and the game's own compiler (2026-12-04).",
     "source": "EDGEmap docs/testing.md, \"The baked map in the game (E3, EDGEmap 0.2.0)\""
    }
   ]
  },
  "E4": {
   "summary": "The Maps list: the hub's map button becomes MAPS and lists Night City and every installed map.",
   "built": "The script half is built with E3 and released in EDGEmap 0.2.0: the hub's MAP cell becomes MAPS with a button per installed map, seen in the game through the Hong Kong mod (its game test passed, 2026-12-13 and 2026-12-30).",
   "left": [
    "Several map mods installed together: each replaces the game's menu list and carries the framework's script today. It needs a spike in the game (one shared menu entry and screen, the framework as its own mod)"
   ],
   "updated": "2027-01-01"
  },
  "T1": {
   "summary": "The terrain editor: a ground of its own, shaped apart from any map. A grid of heights over an area you choose, which a map will later lay under its roads and buildings (T2) and the game will let V walk on (T3).",
   "built": "Done: built on 2026-12-30, mended on 2026-12-31 (da3957e), its test passed by EDGEweb's runs the same day. On main for EDGEmap 0.2.1; not released. New Terrain... in the Maps view's ... menu writes a .edgeterrain.json file and a 16-bit grey heights picture beside it and opens the terrain editor: Raise, Lower, Smooth and Flatten brushes with a size and a strength, a water level, and Import... of a grey heightmap or an SRTM tile over the whole terrain. Undo, redo and save are VS Code's.",
   "left": [
    "Later, not in this phase: a part of an SRTM tile by latitude and longitude, a vertical scale, changing a terrain's area or spacing after it is made, dabs spaced by distance so a fast drag paints evenly"
   ],
   "notes": "No game and no owner settings: the whole test is a script's. A terrain is not yet drawn under a map or baked into the game: that is T2, and walkable ground is T3, which waits on REDbridge #34.",
   "links": [
    { "label": "The test in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design: Terrain", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2026-12-31",
   "tests": [
    {
     "name": "The terrain editor (T1, 0.2.1, on main)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A new terrain is made, shaped with each brush, given water, saved, imported over and reverted, with undo at each step.",
     "needs": [
      "EDGEmap from main at da3957e or later (F5, Run EDGEmap, or a VSIX of it)",
      "An empty scratch folder open in the window",
      "For step 10, any grey PNG heightmap; for step 11 (optional), an SRTM .hgt tile"
     ],
     "before": "Open the scratch folder in the window with EDGEmap.",
     "steps": [
      { "n": 1, "do": "Maps view, ..., New Terrain...: name Hills, size 2000 x 1500, corner -12600, -600, spacing 4; keep it in the scratch folder.", "expect": "hills.edgeterrain.json and hills.heights.png are written (one .edgeterrain.json, with either save dialog), and a tab opens on a flat green plane with no water, Water unticked. The JSON says size 501 x 376, spacing 4, water null.", "done": true },
      { "n": 2, "do": "Move the pointer over the plane.", "expect": "A yellow ring of the brush's size follows it; bottom left reads x, y and height in world metres (x from -12600 to -10600, y from -600 to 900).", "done": true },
      { "n": 3, "do": "Raise (pressed by default): drag the left button across the middle for a second.", "expect": "A ridge rises under the ring as you drag, clearly seen; the tab shows unsaved changes.", "done": true },
      { "n": 4, "do": "Ctrl+Z, then Ctrl+Y.", "expect": "The whole ridge goes at once, then comes back.", "done": true },
      { "n": 5, "do": "Smooth over the ridge, Lower beside it, then Flatten starting on the ridge's top.", "expect": "Smooth rounds it, Lower digs a dip, Flatten brings what it passes to the height where the stroke began.", "done": true },
      { "n": 6, "do": "Move Size to 200 m and Strength to 100, then one short Raise drag.", "expect": "The ring is wider, and one drag lifts far more.", "done": true },
      { "n": 7, "do": "Tick Water, type 20 in its box and press Enter; then Ctrl+Z, twice.", "expect": "At the tick nothing changes on flat ground at 0 m (the water meets it there: no sheet, no stripes, also when turned). At 20 m the sheet covers it, the ground below sandy. The first undo puts the sheet and the box back at 0, the second takes the water away and unticks the box.", "done": true },
      { "n": 8, "do": "Right drag, middle drag, the wheel, then Fit.", "expect": "Right drag turns the view, middle drag moves it, the wheel zooms; Fit shows the whole terrain.", "done": true },
      { "n": 9, "do": "Ctrl+S, close the tab, open hills.edgeterrain.json again.", "expect": "It opens as saved; hills.heights.png shows grey hills on black; if a height went above 450 m, the JSON's range is wider.", "done": true },
      { "n": 10, "do": "Import..., pick a grey PNG heightmap; answer 0, 300.", "expect": "The picture's shape covers the whole terrain, white at 300 m; one Ctrl+Z puts the ground back.", "done": true },
      { "n": 11, "do": "Optional, with an SRTM tile (.hgt): Import..., pick it.", "expect": "The tile's heights in metres cover the whole terrain.", "done": true },
      { "n": 12, "do": "Change something, then File: Revert File.", "expect": "The terrain is as last saved.", "done": true }
     ],
     "after": "Delete the scratch folder.",
     "result": "EDGEweb's run on b982f6c (2026-12-31 00:12 to 00:17): steps 1 to 6 and 8 to 12 as expected, step 7 not (the box kept 20 after an undo). Mended at da3957e with the stripes of water and ground at one height, the doubled name with VS Code's simple dialog, and Raise and Lower made stronger. Rerun on da3957e (2026-12-31 00:31): steps 1, 3, 6 and 7 as expected, step 7's words changed to say no sheet shows at the tick over ground at 0 m. All 12 passed."
    }
   ]
  }
 }
};
