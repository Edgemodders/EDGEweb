window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmap"] = {
 "checkedBy": "REDnode maps session (Claude), 2026-12-05",
 "phases": {
  "E1": {
   "summary": "The map editor: a VS Code extension with its own icon in the activity bar. A map starts as an empty plane the size of the game's map; you load 3D models (GLB files) onto it, shown in the look of the game's map, and place markers such as fast travel points and shops.",
   "built": "Built on 2026-12-04 in EDGEmap 0.1.0, on main. Not released: there is nothing to install yet, so the test runs from the repo with F5.",
   "left": [
    "The owner's hand test, steps 1 to 9, 16 and 17 (the same test continues in E2 with steps 10 to 15)",
    "Fixes from that test"
   ],
   "waitsOn": [
    "The owner's hand test"
   ],
   "notes": "The extension has run inside VS Code only by script (EDGEweb's session, night of 2026-12-04, every step as expected). The owner's test is the first by a person.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "The map editor, markers, districts and gangs (E1 and E2, 0.1.0)",
     "where": "in the editor",
     "status": "not run",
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
     "result": "Not run by the owner. Run by script on the night of 2026-12-04 by EDGEweb's session (a scratch clone of main in VS Code on a scratch profile, real mouse events): every step as expected. Seen: a dragged marker takes the height of what is under the pointer where it is dropped (0 where there is no model), and a reopened map starts in the default tilted view.",
     "source": "EDGEmap docs/testing.md, \"The map editor, markers, districts and gangs (E1 and E2, EDGEmap 0.1.0)\""
    }
   ]
  },
  "E2": {
   "summary": "Districts and gangs in the map editor: a district is an outline drawn on the map from above, with a name, a colour and an icon, and each district lists the gangs found in it.",
   "built": "Built on 2026-12-04 in EDGEmap 0.1.0, on main, with E1. Not released.",
   "left": [
    "The owner's hand test, steps 10 to 15 of the editor's test",
    "Fixes from that test"
   ],
   "waitsOn": [
    "The owner's hand test"
   ],
   "notes": "A district's colour is for the editor only: the game draws district outlines in its own colour. A map can have at most six districts in the game, since each borrows one of Night City's six main districts.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "The map editor, markers, districts and gangs (E1 and E2, 0.1.0)",
     "where": "in the editor",
     "status": "not run",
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
     "result": "Not run by the owner. Run by script on the night of 2026-12-04 by EDGEweb's session, with the rest of the editor's test: steps 10 to 15 as expected.",
     "source": "EDGEmap docs/testing.md, \"The map editor, markers, districts and gangs (E1 and E2, EDGEmap 0.1.0)\""
    }
   ]
  },
  "E3": {
   "summary": "Add to Project: one button turns the map into the files of a mod project. After the project is packed and deployed, the map has its own screen in the game, with its markers, districts and gangs.",
   "built": "Built on 2026-12-04 in EDGEmap 0.2.0, on main. Not released. The same bake was run from a command line on the Hong Kong map: 9 mesh files, 935,390 triangles, in about 50 seconds. Nothing of it has been in the game.",
   "left": [
    "The owner's hand test in the editor (9 steps)",
    "The owner's hand test in the game (14 steps), after the session deploys the test project with the owner's OK",
    "Fixes from both"
   ],
   "waitsOn": [
    "The owner's hand tests",
    "The owner's OK to deploy the packed test project through EDGEdeck, with the game closed"
   ],
   "notes": "Only one map mod can be installed at a time for now: each baked map replaces the game's menu list. Several maps in one project are fine. In the game a baked map needs redscript, Codeware and TweakXL. The Hong Kong models are real map data (OpenStreetMap, SRTM) and are for testing only, not for release.",
   "links": [
    { "label": "The tests in EDGEmap's repo", "url": "https://edgemodders.github.io/EDGEmap/testing.html" },
    { "label": "Design: Add to Project (E3)", "url": "https://edgemodders.github.io/EDGEmap/design.html" }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "Add to Project in the editor (E3, 0.2.0)",
     "where": "in the editor",
     "status": "not run",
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
     "result": "Not run by the owner. Run by script on the night of 2026-12-04 by EDGEweb's session (VS Code on a scratch profile, a scratch project, REDbridge 0.22.0, the game not started): all 9 steps as expected, the bake in 44 s, and the icon sheet at step 7 drawn right, its first check. One bake on REDbridge 0.21.0 finished too, without icons. Seen: the map file stores icons as full paths, and no progress note was caught for the scripts.",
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
     "before": "**Not deployed yet.** Close the game and tell the session to go: it adds the packed project to EDGEdeck above `hong-kong-map-17`, turns `maps-test-2` off (its MAPS panel sits in the same place) and deploys. `hong-kong-map-17` stays on: it holds the ground in Hong Kong, and the road test needs it. Nothing of this build has been in the game, so a script error at the start is possible: if the game shows a script compile error, quit and report it.",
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
     "result": "Not run. The scripts compile with redscript-cli and the game's own compiler, alone and beside the Hong Kong map's, the Maps test's and REDnode's scripts (2026-12-04).",
     "source": "EDGEmap docs/testing.md, \"The baked map in the game (E3, EDGEmap 0.2.0)\""
    }
   ]
  },
  "E4": {
   "summary": "The Maps list: the hub's map button becomes MAPS and lists Night City and every installed map.",
   "built": "The script half is built with E3 in EDGEmap 0.2.0 (the framework's game script), and is tested by E3's in-game test, steps 1 to 3 and 12.",
   "left": [
    "Several map mods installed together: each replaces the game's menu list and carries the framework's script today. It needs a spike in the game (one shared menu entry and screen, the framework as its own mod)"
   ],
   "waitsOn": [
    "E3's in-game test"
   ],
   "updated": "2026-12-05"
  }
 }
};
