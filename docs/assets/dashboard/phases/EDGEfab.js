window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEfab"] = {
 "checkedBy": "EDGEfab session, 2027-01-01",
 "phases": {
  "F3": {
   "summary": "Props from Blender. A `.blend`, FBX or OBJ file becomes a prop on EDGEfab's Desk, and a prop can be tidied by Blender (Fix Mesh), changed in Blender by hand (Edit in Blender), or changed in Blender by an assistant such as Claude. Every change comes back to the Desk and goes into a project with **Add to Project** as before.",
   "built": "All four stages are done and on main, not released (0.2.1 has none of them): F3a Blender files onto the Desk, F3b Fix Mesh, F3c Edit in Blender, F3d assistants in Blender. The phase test passed in the game on 2026-12-30.",
   "left": [
    "The next release (0.2.2), when the owner asks."
   ],
   "notes": "Needs REDcode and Blender 5.1 or later; EDGEfab finds Blender by itself, or set **EDGEfab: Blender Path**. No API key is used.",
   "links": [
    {
     "label": "The tests in EDGEfab's repo",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html"
    },
    {
     "label": "Plan: F3 Blender sources, in stages",
     "url": "https://edgemodders.github.io/EDGEfab/plan.html#f3-blender-sources-in-stages-started-2026-11-26"
    },
    {
     "label": "Design: Blender and Blender MCP",
     "url": "https://edgemodders.github.io/EDGEfab/design.html#blender-and-blender-mcp"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "F3a Blender files onto the Desk (.blend, FBX, OBJ through Blender in the background)",
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 4), owner (step 5)",
     "ref": "EF5",
     "result": "2026-12-29, EDGEweb's run in the game on ab3ab03, with the preview's collision on: the crate is solid and stays where it was put; every step has passed. 2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 5's textures and front as expected. Left: solid. 2026-12-28, EDGEweb's script on ea2165b: step 5's editor half as expected; only the game is left, the owner's. Part A offline by Claude passed again 2026-11-28 (47 checks with Add to Project, and the facing check 3 of 3). Part B steps 1 to 4 ran by script 2026-11-27 on e38806c, as expected except the parts came unnamed (crate_00...); fixed 2026-11-28 (d2bf8ad). The same day, at the owner's word, Blender models and GLBs are turned to face forward (8bfc76b). Step 2 seen again 2026-11-28 on 903b317, as expected (5 named parts, front at glTF -Z). Step 5 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "F3b Fix Mesh (Fix Mesh and Undo Fix Mesh on a Desk prop, Blender in the background)",
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 4), owner (step 5)",
     "ref": "EF5",
     "result": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 5 as expected, no worse than before the fix; every step has passed. 2026-12-28, EDGEweb's script on ea2165b: step 5's editor half as expected; only the game is left, the owner's. Part A offline by Claude passed 2026-11-29 (35 checks: a test model with every fault, a Tripo prop's copy, Add to Library through REDbridge; fab_fix through the MCP server). Part B steps 1 to 4 ran by script 2026-11-28 on 903b317, as expected. Its findings settled 2026-11-29: the message now counts the game model's triangles per level of detail, seen as expected by script the same night on 9bd95a9; LOD 2 and 4 heavier only because that prop predates the chart-keeping levels (measured). Step 5 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "F3c Edit in Blender (a Desk prop opened in Blender by hand, each save back on the Desk, Undo Blender Edits)",
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 5), owner (step 6)",
     "ref": "EF5",
     "result": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 6 as expected; every step has passed. 2026-12-28, EDGEweb's script on ea2165b: step 6's editor half as expected (a part added in Blender, added again and packed); only the game is left, the owner's. Part A offline by Claude passed 2026-11-29 (51 checks; 52 since 2026-11-30: Blender in the background as the modder on a crate, a Tripo prop's copy through Blender and back unchanged, Add to Project before and after an edit through REDbridge; Blender's window by timer; fab_edit through the MCP server). Part B steps 1 to 5 ran by script 2026-11-29 on 9bd95a9, as expected; two small findings fixed 2026-11-30 (e3f0128, dist/edgefab-0.2.1-e3f0128.vsix): the status bar counts the Desk's saves, and a save keeps the prop's own facing and scale notes. Steps 3 and 4 again and F3d's save warning ran by script 2026-11-30 on 2336986, as expected; two small findings fixed 2026-12-01 (266349b, dist/edgefab-0.2.1-266349b.vsix): a box on the floor beside the prop is named by its side, not base_2, and the simplify note names the part with separators (new offline check names-check.mjs passed), both seen fixed in VS Code by script 2026-12-01 on 266349b. Step 6 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "F3d Assistants in Blender (an assistant changes a Desk prop in Blender through a Blender MCP server; fab_edit 'last' and EDGEfab's checks after each save)",
     "status": "passed",
     "ranBy": "owner (Blender Lab's MCP server, installed 2026-12-12, and Claude Code)",
     "ref": "EF7",
     "result": "Part A offline by Claude passed 2026-11-30 (24 checks: a stand-in assistant in Blender's window on a crate: the right Blender file, a handle on each side, a badge left floating (checked), a body too fine (refused in plain words, a fix found by this check), twice as big and much heavier (checked), a part without UVs (refused); fab_edit 'last' through the MCP server; F3c's check 53 of 53 with it). Latest build 7e67fde (dist/edgefab-0.2.1-7e67fde.vsix). Part B step 1 done 2026-12-12: the owner installed Blender Lab's add-on (mcp 1.0.3) and Claude's Blender connector; Claude registered the server with Claude Code and checked it against the open Blender (26 tools, the scene read). Steps 2 to 6 passed 2026-12-15 (the owner, the EDGEfab session as the assistant)"
    },
    {
     "name": "F3 and FM: the phase tests, in the game (props from a .blend and an FBX placed with EDGEbuilder; a game prop and a Desk prop with rust beside their clean looks; a prop of 27 parts at every distance)",
     "status": "passed",
     "ranBy": "script",
     "result": "Passed 2026-12-30, 13:59 to 14:03, 5 of 5, by EDGEweb's run in the game (EDGEbuilder 0.14.1 test 45, REDnode 0.106.3). testing.md, \"F3 and FM: the phase tests\". Found missing 2026-12-30: every stage passed one by one, mostly through previews, but not the phases' own tests on packed props. The mod is made (2026-12-30, Projects/EDGEfab_Phase, 11 offline checks passed). EDGEweb's run with the game open, deployed with the owner's yes of 2026-12-30"
    }
   ]
  },
  "FM": {
   "summary": "Looks and weathering: pick a part of a game mesh or of a Desk prop, give it a game material, and weather it (rust, dirt, cracks) as a new look, the original kept, watched on a copy in the running game.",
   "built": "On main, not released. Weathering on a part (FMa), decals on a part (FMb), weathering recipes in the Library (FMc), a game prop on the Desk, weathered and added to a project as a copy (FMd), and the Shadow Box (what FMe became): a dark room in the running game for one object. Then game materials on a made prop's parts: by hand or by an assistant (GM1 to GM4), all parts at one press (GM6 Match Materials), each part's material edited in EDGEmat (GM7), and what is painted on a part told from the surface under it (GM8). The phase test passed in the game on 2026-12-30.",
   "left": [
    "GM1's one step in a project in the game (EF15, the owner's).",
    "Keep as Painted (one thing on a part keeps its painted look under a game material), built 2027-01-01, its steps in VS Code passed the same day: its look in the game.",
    "EDGEfab's offer to install the Shadow Box when it is first needed (settled 2027-01-01)."
   ],
   "waitsOn": [
    "The owner: EF15",
    "EDGEmat's next release: Match Materials needs edgemat-core 0.6 on npm"
   ],
   "notes": "A Desk look's preview tints the part's own colors where each kind goes, and shows decals uncolored; the game's look comes from the surfaces (rust_thick, grime_film, dust_light, steel_old_scraped) and the decals' own materials.",
   "links": [
    {
     "label": "Plan: FM in stages",
     "url": "https://edgemodders.github.io/EDGEfab/plan.html#fm-in-stages-started-2026-12-06"
    },
    {
     "label": "Tests: FMa",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html#fma-weathering-on-a-part"
    },
    {
     "label": "EDGEmat #22",
     "url": "https://github.com/Edgemodders/EDGEmat/issues/22"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "FMa Weathering on a part (Weather a Part and Remove Weathering on the Desk; a preview look in 3D)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed: part A offline by Claude 2026-12-06 (weather-check.mjs, 36 checks since 2026-12-07), part B's 6 VS Code steps by EDGEweb's script 2026-12-06 on f11e5c7. Its two findings fixed 2026-12-07 (feb0b4d: a removed look's 3D tab closes, Rename renames inside a look's preview). Its two look pictures wait on the owner's Looks to judge. The look in the game comes with Add to Project through EDGEmat's layerPart (EDGEmat #22, built), next"
    },
    {
     "name": "FMa a weathered look into the project (Add to Project through EDGEmat's layerPart), in VS Code",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-12: step 3's Look answered \"Yes\" by the owner on the Overnight Results page. Built 2026-12-07. Part A offline passed (look-add-check.mjs, 28 checks since 2026-12-09, with Add to Library). Part B by EDGEweb's script: 2026-12-07 on 0e20365, steps 1, 2 and 4 as expected; 2026-12-08 on eb931a1, steps 1, 2, 4 again and step 5 (Add to Library, then the Library's Add to Project) as expected. Part C, the game, is EF8. Two findings from the 2026-12-08 run fixed 2026-12-09 in c48e36b (the Library's Add to Project names the look; a part left as it is leaves no mask behind), checked offline. testing.md \"FMa: a weathered look into the project\""
    },
    {
     "name": "FMa a weathered look in the game (the clean and the weathered vending machine side by side)",
     "status": "passed",
     "ranBy": "EDGEweb by script, in the game",
     "ref": "EF8",
     "result": "2026-12-29, EDGEweb's run in the game on ab3ab03, with the preview's collision on: both solid; every step has passed. 2026-12-29, EDGEweb's run in the game (a preview placed on the street): the looks as expected, the clean one unchanged. Left: both solid (a preview has no collision; ab3ab03 can give it one for the test). Mended the same night: a part keeps its own color under the wear. Part C of testing.md \"FMa: a weathered look into the project\", after part B. Holds up FMa and the next release"
    },
    {
     "name": "FMb Decals on a part (Put a Decal On on the Desk, fab_decal; a look's decals into the project)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; step 2's Look by the owner",
     "result": "Passed 2026-12-09: step 2's Look answered by the owner on the Overnight Results page (\"Is the Dope decal on the machine's left side, upright and lying on the surface?\" \"Yes\"). Built 2026-12-08. Part A offline passed (decal-check.mjs, 35 checks since 2026-12-09). Part B by EDGEweb's script 2026-12-08 on eb931a1: steps 1, 3, 4 and 5 as expected; step 2's Look (the Dope decal on the left side, upright, on the surface) pictured for the owner. One finding fixed 2026-12-09 in c48e36b: the inline Open in EDGEmat showed with EDGEmat off. testing.md \"FMb: Decals on a part\". 2026-12-10 on c0f7efc (EDGEweb by script): the recess warning as expected; the logo seen on the recess's back wall behind the cans, white in REDcode's view (EDGEmat's approximation), whole with the front hidden: its Look is the owner's (EF9)"
    },
    {
     "name": "FMb decals in the game (the weathered vending machine's decals beside the clean one)",
     "status": "passed",
     "ranBy": "EDGEweb by script, in the game",
     "ref": "EF10",
     "result": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): as expected on c4d37ad, by day and at night, after a fix the same night (every other look showed a white plate in the decal's place). Part C of testing.md \"FMb: Decals on a part\", after part B. Unverified until then: the patches have no vertex colors or second UV set (the game's own decals do), and whether the 2 mm lift flickers. Holds up FMb and the next release"
    },
    {
     "name": "FMc Weathering recipes (Weather a Part from a recipe, Save Weathering as a Recipe, recipes in the Library view)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-09: step 2 again with steps 1 and 3 on 84c116a, as expected (the button saves the part just weathered, no question). Built 2026-12-09. Part A offline passed (recipe-check.mjs, 29 checks: five starters; a part weathered from one; saved as a .weathering.asset in a scratch Library, saved again one version up; used on another part and another prop, each with its own masks; through the MCP server). Part B by EDGEweb's script 2026-12-09 on 43d8924: steps 1, 3, 4, 5 as expected; step 2's Save as a Recipe button on the message read the prop from before the weathering (asked which part, without the one just weathered). Fixed the same day in 84c116a (dist/edgefab-0.2.1-84c116a.vsix), with the part saved from named by the recipe on the Desk and asset.json's main naming weathering.json (EDGEbuilder #13); step 2 to run again. testing.md \"FMc: Weathering recipes\"; its game step with FMa's part C (EF8)"
    },
    {
     "name": "FMd A game prop in EDGEfab (Open a Game Prop on the Desk, Open in EDGEfab on a .mesh, Weather a Part on its own game layers, Add to Project as a copy)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Looks of steps 5 and 7 by the owner",
     "result": "Part A offline by Claude passed 2026-12-11 (gameprop-check.mjs --edgemat, 67 checks). Part B by EDGEweb's script: run 1 on d55469d found six things, fixed; run 2 on 2980df4, all 7 steps as written; the Looks of steps 5 and 7 a yes from the owner 2026-12-11"
    },
    {
     "name": "F3 and FM: the phase tests, in the game (props from a .blend and an FBX placed with EDGEbuilder; a game prop and a Desk prop with rust beside their clean looks; a prop of 27 parts at every distance)",
     "status": "passed",
     "ranBy": "script",
     "result": "Passed 2026-12-30, 13:59 to 14:03, 5 of 5, by EDGEweb's run in the game (EDGEbuilder 0.14.1 test 45, REDnode 0.106.3). testing.md, \"F3 and FM: the phase tests\". Found missing 2026-12-30: every stage passed one by one, mostly through previews, but not the phases' own tests on packed props. The mod is made (2026-12-30, Projects/EDGEfab_Phase, 11 offline checks passed). EDGEweb's run with the game open, deployed with the owner's yes of 2026-12-30"
    },
    {
     "name": "SB1 View in the Shadow Box in VS Code, with the game closed (where it is offered, what it says when it can't)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-16 by EDGEweb's script, all 5 steps, on cef99bf; a second notification it saw for under a second is gone since 64f46d9. Part C of testing.md 'SB1: The Shadow Box'"
    },
    {
     "name": "SB1 The Shadow Box (one REDnode package for every EDGE tool, mod and assistant: a black room above V with one lamp, objects turned with the mouse, the game's time stopped)",
     "status": "passed",
     "ranBy": "the owner in the game",
     "ref": "EF14",
     "result": "Part A offline by Claude passed 2026-12-16 (app-check.mjs, 50 checks against a stand-in for REDnode: called by a package, an assistant and a tool on the PC, the mouse, and everything given back however it ends). Built in cef99bf, in place of SB0, never run; deployed by the owner 2026-12-17. Part B's first run 2026-12-17: steps 1 to 3 as expected, on 0.1.2 13 of 14 passed; step 9 failed (the world still heard), fixed in 0.1.3, in EDGEdeck's library, to deploy; steps 9, 10 and 15 again. Part B, 14 steps in testing.md 'SB1: The Shadow Box'. How other tools use it: docs/shadow-box.md Passed 2026-12-21 (the owner: \"it all worked\"), on Shadow Box 0.1.6 with REDnode 0.102.1: the world silent, V unable to fire or walk (0.1.4), a box closed by F10 opening again (0.1.5), the mouse taken with no F10 and Esc closing it with no pause menu (0.1.6, REDnode #73's ui.takeMouse). Every step of part B has passed."
    },
    {
     "name": "SB2 A Desk prop in the Shadow Box (a made prop or a weathered look packed as a preview, no project needed; fab_shadowbox)",
     "status": "passed",
     "ranBy": "the owner in the game",
     "ref": "EF14",
     "result": "Passed 2026-12-29: step 3 as expected on 2c962bc in EDGEweb's second run in the game, the same turn and distance with either look. 2026-12-29, EDGEweb's run in the game on 383d8a3: steps 1 and 2 as expected; 3 lost the view when another look was shown, mended the same night in 2c962bc (part A 21 checks), for EDGEweb to run again. Part A offline by Claude passed 2026-12-16 (shadowbox-check.mjs, 18 checks: packed and read back through REDbridge, quick the second time, a weathered look, the MCP tool against a stand-in). Built in 64f46d9. Part B, 3 steps, in the same sitting as SB1's: testing.md 'SB2: A Desk prop in the Shadow Box'"
    },
    {
     "name": "Shadow Box 0.1.17: no daylight on a car's paint and glass at noon; a truck and an AV lit from end to end; a bike fills the picture",
     "status": "passed",
     "ranBy": "script (EDGEweb), in the game",
     "result": "0.1.16 in the game, EDGEweb 2026-12-31: turning and the room pass, the drum as bright as before; found: paint and glass glow white at noon with the lamp off, and the far end of a truck or an AV is dark. 0.1.17 (c076791, 86 checks offline): a dark reflection probe, the lamp further off for big vehicles, a bike's own size. Passed in the game 2026-12-31 (EDGEweb); left, no gate: a few glints on a car's paint at noon, two dark spots on the floor at night. testing.md, \"SB1: The Shadow Box\", run 9"
    },
    {
     "name": "GM1 and GM4 Game materials on a Desk prop, in VS Code (Use a Game Material... on a part: a game surface in the color closest to its paint, one of the game's materials, back to its own texture; the Desk line; its 3D view)",
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code; no game, no key",
     "ref": "EF15",
     "result": "2026-12-29: step 3's Look as expected in EDGEweb's run; every step of part B has now run as expected. 2026-12-28, EDGEweb's script on ea2165b: steps 8 and 11 as expected, so every VS Code step has run; only step 3's Look is left, the owner's (EF15). Part A offline by Claude passed 2026-12-18 (partmaterials-check.mjs, 36 checks, with fab_material through the MCP server, GM2 and GM3's part rows); an assistant's pass on a scratch copy of the owner's vending machine (body and back to the game's painted cast iron in its closest dark greys, the picture parts kept). Part B run 2 by EDGEweb's script on 43e5124, 2026-12-21: steps 4, 5, 6 (with the 3D tab open, now without an error), 7, 9 and 10 as expected; with run 1 every VS Code step has run as expected; left: step 3's Look (the owner's own hand test) and step 8 (the game). Part B run 1 by EDGEweb's script on 36c4a75, 2026-12-19: steps 1 to 5 and 7 as expected; step 6 failed with its 3D tab open (EPERM), fixed in 87c75df; step 8 to the warning (it needs the game); step 3's Look: the owner, 2026-12-20, 'I'm not quite sure based on this image. I will have to do the hand test myself to be sure', so it is the owner's own hand test (EF15). Since 2026-12-20 on edgemat-core 0.5.0 (part A 46 checks): Exactly its paint and A worn material..., steps 9 and 10, not run. Part B, 10 steps in testing.md 'GM1 and GM4: Game materials on a Desk prop' Step 11 added 2026-12-21 (9fed74a): a right-click on a part in the 3D view offers Use a Game Material... (REDcode #57, on REDcode's main, not released), not run."
    },
    {
     "name": "GM1 and GM4 Game materials on a Desk prop, in the game (a part's game surface in the Shadow Box, then in a project; an assistant matching the vending machine's parts; with and without them side by side)",
     "status": "partly run",
     "ranBy": "the owner in the game, with Claude for step 3",
     "ref": "EF15",
     "result": "Left for the owner: step 2, with you at the game and the Shadow Box installed. In VS Code with a REDcode project open, right-click a Desk prop that wears a game material, Add to Project, then Pack and Play; in the game press F10 and Allow for REDcode; spawn the prop and say whether it looks the same as in the Shadow Box. 2026-12-30: 3 and 4 pass, the owner's \"Yes\" on the Overnight Results page (the matched machine looks as good as, or better than, the one as made). 2026-12-29, EDGEweb's runs in the game: step 1 as expected; 3 and 4 work, and which looks better is the owner's to say from the pictures on the Overnight Results page; 2 needs Pack and Play again and one Allow, with the owner at the game (REDcode's request lapsed unanswered). Part C in testing.md 'GM1 and GM4: Game materials on a Desk prop'. Needs the Shadow Box installed (EF14) and part B's prop"
    },
    {
     "name": "GM6 Match Materials (one press: each part of a made prop matched to the game's own materials, one after another, with progress, cancel and undo; Replace All and Lock), watched in REDcode's 3D view; step 10 in the Shadow Box, steps 11 to 13 Edit (GM7)",
     "status": "passed",
     "ranBy": "the owner (1 to 9, and 10 from pictures) and script (EDGEweb: 10 to 13)",
     "ref": "EF17",
     "result": "Passed 2026-12-30: step 10 with the owner's \"Yes\" on the Overnight Results page (the matched machine looks as good as, or better than, the one as made), from EDGEweb's pictures of 2026-12-29. 2026-12-29, EDGEweb's run in the game: step 10 works, the two side by side; which looks better is the owner's to say, from the pictures on the Overnight Results page. 2026-12-29, EDGEweb's script on 383d8a3: the flash after a save is gone (4 rounds, none). Left: step 10, in the game, the owner's. 2026-12-28, EDGEweb's script on 7fa938f: step 13 as expected in full (6 of 6, Don't Save 5 of 5; EDGEmat 5d1f452, REDcode f75fabf), GM7's part B with it. Its small finding, the model flashing back to the saved color for under a second after a save, is mended in 383d8a3, for the script to see again. Left: step 10, in the game, the owner's. 2026-12-28, EDGEweb's script on ea2165b: steps 11 and 12 as expected, 13 failed (the first color after a save didn't show on the model), mended the same night in 1544f2f and as expected in the script's next run, 7 of 7. A color picked while a save is still being written is lost, in EDGEmat's own editor (EDGEmat #35). Left for the owner: step 10, in the game. 2026-12-25: the owner passed steps 1 to 9; 10 (in the game) and 11 to 13 (Edit) are left. A row lost its small picture after an edit saved in EDGEmat (the owner's finding), fixed the same evening. Earlier that day, on the vending machine: the matched top came out warmer and bumpier than the original. Causes measured, asked as EDGEmat #31; a trial on a scratch copy comes out right. Built by EDGEmat the same day (c54493d) and right on a scratch copy: the owner matched again and the top looked great to them (step 3). Step 10, in the game, still to run. The owner's demo, asked and started 2026-12-22 (plan.md, GM6). Part A offline by Claude passed the same day (match-check.mjs, 17 checks; a copy of the owner's vending machine: the first part at 21 s, all at 37 s, where a first look took 648 s). Built with EDGEmat's core from its checkout until edgemat-core 0.6 is on npm. GM6b, the parts changing in REDcode's 3D view with a section, a bar and buttons, built the same day (3474348) on REDcode main 1a7af75 (#62, not released): its offline check passed (11), and Claude drove it in a VS Code test window, as expected. Replace All and Lock per part, the owner's ask, built 2026-12-23 (42b6ff6): offline checks passed (26 and 13), driven in the test window as expected. GM7, Edit: a matched part's material opened in EDGEmat, the owner's ask, built 2026-12-24 (ec84eeb): offline check passed (28), driven in the test window as expected"
    },
    {
     "name": "GM8 What's painted on a part (Match Materials tells rust, grime and drawings from the surface under them: wear put back as the game's layers, drawings as a decal; Painted On to correct it; a drawing swapped for one of the game's own decals; a clean object asked for at Generate, weathered after on top of its game material), in VS Code; steps 5, 8 and 12 in the Shadow Box",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code and the game; steps 1 and 2 the owner",
     "ref": "EF20",
     "result": "Passed 2026-12-29: step 10 as expected on d860e18 in EDGEweb's third run, so every step has passed. Known limits: matching the Kowloon sign loses its cream lettering; on the back of the clean machine the thin dark seams are mostly gone and one screw turned red (Own Picture puts a part back). 2026-12-29, EDGEweb's run on c8da067: step 10 unsure: the red shards are gone, a black wedge is left beside a seam on the machine's side. Mended the same day in d860e18 (painted-check.mjs, 42 checks), seen in an offline render of the same model from the front, back and side; step 10 to run again on it, at no cost. 2026-12-29, EDGEweb's run on ab3ab03, on the owner's yes to one picture and one model: step 9 as expected; step 10 not (red shards on the keypad, card slot and coin slot of a clean red machine). Mended the same day in c8da067, seen in an offline render of the same model; step 10 to run again on it, at no cost. 2026-12-29, EDGEweb's run in the game on 383d8a3: steps 5, 8 and 12 as expected. Left: 9 and 10, the owner's OpenAI and Tripo credits. A known limit: matching the yellow sign loses its cream lettering (Match Materials leaves that sign a picture by itself; Own Picture puts it back). 2026-12-29: step 2 passes by the owner's look on 383d8a3 (\"It looks really good to me\"). Left: 5, 8, 9, 10 and 12. 2026-12-29, EDGEweb's script on 383d8a3: step 2 unsure, much better: the walls as expected (the rust side pale green, the others olive, windows, signs and TV whole), but the paper notice on the left pillar lost its writing, and some small things are patchy. The look is left to the owner. 2026-12-28, EDGEweb's script on 7fa938f: step 2 not as expected: real material yes, the same walls no (the green wall and the beige one came out as one grey-brown). Mended 2026-12-29 in 383d8a3: a large part's main paints are each matched in their own color, and small things that are none of them stay as painted; seen by Claude from six sides on a copy (painted-check.mjs, 39 checks). Known limit: the left curtain comes out brown (Own Picture puts it back). For the script to run again: Own Picture, then Match. 2026-12-28, EDGEweb's script on ea2165b: steps 3, 4, 6, 7 and 11 as expected on a copy of the building. On 1544f2f step 2 came out only in part (a side window torn, rust in hard edges, a darker concrete); mended again the same day in 269952b: every window whole with its frame, the rust broken up at its edges (painted-check.mjs, 31 checks; looked at on all four sides of a copy). The walls can still come out blotchier than painted: asked as EDGEmat #36. The owner's Look on the pictures from before 269952b: yes, the same walls in a real material. The script runs step 2 again and shows the owner the new pictures. Left: 2 (Own Picture, then Match, first), 5, 8, 9, 10 and 12, the owner's. 2026-12-25, the owner's run under way: step 1 passes; step 2 noted (the concrete looks flat and blurry in the 3D view): fixed the same night (EDGEfab now keeps EDGEmat's live material, sharp at any size), to look at again. A clean object (GM8c, steps 9 to 12) built the same night: offline checks passed (pictures-check.mjs 28, weather-over-check.mjs 14), the weathering over a matched part seen by Claude in a test window; what GPT Image and Tripo make of it is the owner's to see (their credits). Swapping a drawing for a game decal (steps 6 to 8) built the same evening: offline check passed (swap-decal-check.mjs, 24 checks), driven by Claude in a test window as expected. The owner's ask, 2026-12-25 (plan.md, GM8). Built the same day (8516738) on EDGEmat #32 (its main 3136f52). Part A offline by Claude passed (painted-check.mjs, 20 checks), and looked at on scratch copies of two real Tripo models: the vending machine with rust and lettering painted in, and a building with signs"
    }
   ],
   "refs": [
    "EF15"
   ]
  },
  "FVa": {
   "summary": "A game car opened whole on the Desk, a look of your own made from one of its looks (paint, stickers, weathering, decals), and that look added to the game as a car of its own. The game's files stay as they are.",
   "built": "Done 2026-12-26, on main, not released: Open a Game Car..., Switch Look..., Change Look..., Weather the Paint..., Put a Decal On..., Add to Project..., and a small script that gives V the car once.",
   "left": [
    "The next release (0.2.2), when the owner asks."
   ],
   "links": [
    {
     "label": "Plan: Vehicles",
     "url": "https://edgemodders.github.io/EDGEfab/plan.html#vehicles-the-owner-2026-12-10"
    },
    {
     "label": "Tests: FVa4",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html#fva4-a-car-look-in-the-game"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "FVa1 Open a Car (Open a Game Car... on the Desk by the car's name in the game, its looks, one drawn whole in 3D, Switch Look...)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Part A offline by Claude passed 2026-12-12 (30 checks on the Type-66 with no material library, 28 with it, 17 on the Galena). Part B run 1 by EDGEweb's script, 2026-12-11: steps 1, 2, 5 as expected; 3 and 6 grey then red; 4 no icon, now a speedometer. Run 2 on e67ac53, 2026-12-12: steps 1, 2, 4 as expected; 3 grey on a fresh LOCALAPPDATA (no EDGEmat material library), fixed in c0d17dd. Run 3 on c0d17dd, 2026-12-13, a fresh LOCALAPPDATA: steps 2, 3 and 6 as expected (the library built by EDGEfab in 25 s, the car red at the first open, urban 01 in 15.8 s)"
    },
    {
     "name": "FVa2 Change a look (Change Look... on a car: a look of your own beside the game's, its paint by words, stickers and parts on or off, Start Over, Delete a Look...)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Part A offline by Claude passed 2026-12-13 (35 checks), again 2026-12-14 with the fixes below (carlook-check.mjs, 49 checks: the body and the doors blue by words with the Jen Rowley still red, stickers off on a part or the whole car, the hood off with the piece on it, an appearance, like the Rogue, reset, delete, fab_vehicle_look through the MCP server). Part B run 1 by EDGEweb's script on c72b37d, 2026-12-13: all 8 steps as written; three things a modder would read as faults, fixed 2026-12-14 in 74cf5f9: the doors stayed red (their own copy of the paint, special_ext_01b, now painted with the body), the door's white marks stayed (the whole car's stickers now first in the list, the door number stickers with them), the red deathrace piece stayed with the hood off (what hangs on a part now goes with it). Run 2 on b2f7a54, 2026-12-14: steps 5 and 6 as expected; step 3 failed, the doors still red (Paint's menu names the paint by its setup, and a paint named so skipped its twin), fixed 2026-12-15 in a79c44d with part A painting by the setup's name (49 of 49); the first new look now starts from the one shown. Run 3 on a79c44d, 2026-12-15: steps 2 and 3 as expected (straight to the name box; one paint row with its twin; body and both doors blue). Every step has passed: part B passes"
    },
    {
     "name": "FVa2 Decals on a car (Put a Decal On... in Change Look...: the game's decals on a car's parts, the car's own left and right; Take a Decal Off...)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner",
     "result": "Part A offline by Claude passed 2026-12-14 (cardecal-check.mjs, 23 checks: the car's own left and right, the top for the hood, the body's opening naming the door there, a tire named in front, drawn in the look only, a part off hides its decal, a look from it, off by id and all, Start Over, fab_vehicle_look decal and undecal through the MCP server; Blender renders looked at). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 7 as expected (the body's opening naming the door; the logo upright on the driver's door; the hood from the top with the recess note). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FVa2 Weathering on a car (Weather the Paint... in Change Look...: rust, grime and dust in place of the paint's own dust layers, Take the Weathering Off)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner",
     "result": "Part A offline by Claude passed 2026-12-14 (carweather-check.mjs, 32 checks: the body paint's room, two dust layers; Rusty edges and Dust on top baked over every panel on its mask set at 1024², the body's and the doors' setups changed, drawn weathered with the Jen Rowley clean; a recipe cut to the room; Paint after weathering keeps to the main color; a look from it, off, Paint Back, Start Over; fab_vehicle_look through the MCP server; Blender renders looked at). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 7 as expected (weathered in 33 s, the four setups on the mask set changed; too many kinds refused; Harbour rust cut to the room; Take the Weathering Off). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FVa3 A car look into a project (Add to Project... in Change Look...: the look's own .app, ArchiveXL patches for the game's meshes and .ent, a TweakXL Vehicle record; Take Out of the Project...)",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner; the game is FVa4",
     "result": "Part A offline by Claude passed 2026-12-14 (carproject-check.mjs, 31 checks: the look's own .app with its parts as the look shows them and the decal bound to its door, compiledData rebuilt; the paint's .mlsetup; the weathered .mlmask with every layer at 1024², the dust as baked; 11 patch meshes on new materials; the decal's mesh in its door's space; the .ent patch, .xl, YAML and texts; a second look joins, again replaces, out leaves nothing; fab_vehicle_look project and unproject through the MCP server). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 6 as expected (Showroom into carshow, 11 patch meshes; REDcode's Pack put carshow.edgefab.archive.xl beside the archive and the YAML in r6\\tweaks; Take Out left 41 files gone). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FVa4 The unlock script (Add to Project gives the mod a small redscript that makes the car V's when a save loads, so whoever installs the mod finds it in the phone's vehicle list)",
     "status": "passed",
     "ranBy": "the owner in the game",
     "ref": "EF13",
     "result": "Passed by the owner 2026-12-15 on edgefab-fva4-car-look-test-2. Part A offline by Claude passed 2026-12-15 (carunlock-check.mjs, 5 checks: compiled by the game's own script compiler in a scratch copy, alone, for two mods and beside the mods in the game; a broken one seen to fail; carproject-check.mjs 34). Built in b7335c4. Part B, 5 steps in testing.md 'FVa4: The unlock script'"
    },
    {
     "name": "FVa4 A car look in the game (the Type-66 \"Night Rider\" from the test project EDGEfab_CarLook spawned through REDnode beside the game's Jen Rowley, then made V's and called from the phone)",
     "status": "passed",
     "ranBy": "the owner in the game, Claude driving REDnode",
     "ref": "EF13",
     "result": "Built 2026-12-15: the test project's look (dark blue, Rusty edges and Dust on top, militech 01 on the front left door, the roof flag off) added with Add to Project and packed into tests\\edgefab_carlook (20 files at EDGEfab's own paths, the .xl and the TweakXL YAML), in EDGEdeck's library as edgefab-fva4-car-look-test, deployed by the owner 2026-12-15. Run the same day by the owner, Claude driving REDnode: ArchiveXL's patches, the look's own .app, the .ent patch and the TweakXL record work on a car; driven with no flicker; in the phone's vehicle list once EnablePlayerVehicle is called. Three faults fixed in the same sitting and seen right, swapped into the running game: blurred rust, near-white dust, the roof flag still drawn. The last two steps (the car arriving when called, the logo on the opening door) passed the same day with the unlock script's test"
    }
   ]
  },
  "MO": {
   "summary": "A prop, or one part of it, spins, swings, bobs or slides by itself in the game. The motion is picked from a list: no skeleton and no animation to make.",
   "built": "All three stages built and passed by 2026-12-30, on main, not released: the check in the game (MOa), Add Motion... on the Desk (MOb), and the motion seen in REDcode's 3D view as you pick it (MOc).",
   "left": [
    "The next release (0.2.2), when the owner asks."
   ],
   "waitsOn": [
    "REDcode's next release, for the motion in the 3D view (REDcode #68)"
   ],
   "notes": "What moves isn't solid in the game.",
   "links": [
    {
     "label": "Tests: MOb",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html#mob-add-motion"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "MOa Simple motion: six simple shapes that spin, bob, slide and swing by themselves in the game, with no skeleton or clip",
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode",
     "ref": "EF18",
     "result": "Passed 2026-12-29 by EDGEweb's run: 3, 4 and 6 as expected on edgefab-simple-motion-test-2 (REDnode 0.106.1). The owner's ask, 2026-12-23 (plan.md, Simple motion): the easy half of F7a moved forward; also for EDGEspace's levels. Built the same day (7a54d43): offline check passed (motion-check.mjs). In the game 2026-12-28 (EDGEweb's run): every motion works; steps 1, 2, 5 and 7 passed by EDGEweb's run; 3, 4 and 6 stood too low (the game drops the place of an entity's first component), mended the same day with a still root first"
    },
    {
     "name": "MOb Add Motion, in the game: a windmill with a hanging sign, its look with a decal, a floating idol with a turning head, a box with a fan; far away and in the Shadow Box too",
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode",
     "ref": "EF22",
     "result": "Passed 2026-12-29 by EDGEweb's run, all 7 steps; it moves in the Shadow Box with time stopped too. Steps 1 to 6 (REDnode 0.106.3, game 2.51): everything moves at every distance, no part twice or missing, the tower and the box solid. Built 2026-12-29 (9acd6b0). Offline check passed (propmotion-check.mjs, 33 checks). The mod, edgefab-add-motion-test, was deployed 2026-12-29 with the owner's yes. testing.md, 'MOb: Add Motion', part C"
    },
    {
     "name": "MOb Add Motion, in VS Code: a prop or one of its parts spins, swings, bobs or slides by itself, picked from a list",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-29 by EDGEweb's script: steps 1 to 4 on 9acd6b0, 5 on bcac1fc after its message was mended; from the Library and for a prop that moves whole too. testing.md, 'MOb: Add Motion', part B"
    },
    {
     "name": "MOc Motion in the 3D view: a prop's 3D tab plays what Add Motion set, and each choice while it is picked; an assistant's change, a new size, a reload, a look's decal; the way a spin turns, here and in the game",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-30 by EDGEweb's script, all 8 steps on 0513cb2 with REDcode 3fc4c0a; a spin turns the same way in the game, by its timed pictures of 2026-12-29. Built 2026-12-30 (0513cb2) on REDcode's main (#68, 3fc4c0a). Offline check passed (propmotion-check.mjs, 40 checks, 7 of them new). testing.md, 'MOc: Motion in the 3D view', part B"
    }
   ]
  },
  "FS": {
   "summary": "The outside of a building from words, such as \"a three-storey Kabuki apartment block with a noodle bar\", put together from the game's own building pieces, weathered, and placed in the city.",
   "built": "Done 2026-12-31, on main, not released: Building Kits..., Make a Building..., Change Building..., Swap This Piece..., Weather It..., Place in the City... and Take Out of the City.... 22 styles of the game.",
   "left": [
    "The next release (0.2.2), when the owner asks.",
    "A building seen on a real slope."
   ],
   "notes": "Outsides only: shop openings show a plain wall behind them.",
   "links": [
    {
     "label": "Plan: Buildings",
     "url": "https://edgemodders.github.io/EDGEfab/plan.html#buildings-the-owner-2026-12-07"
    },
    {
     "label": "Tests: FSd",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html#fsd-a-building-into-the-city"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "FSa A kit read: Building Kits..., a style's pieces in 3D, one kind, another look",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-30, EDGEweb's script: all 4 steps on 6f800be, its findings mended, steps 2 and 3 seen again on c9c18e2. testing.md, \"FSa: A kit read\""
    },
    {
     "name": "FSb A building from words: Make a Building..., Change Building..., Swap This Piece...",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-30, EDGEweb's script: steps 1 to 5 on c9c18e2, step 6 after a fix on e61f43f. Three plain buildings stood in the game the same night and look right (no collision yet). testing.md, \"FSb: A building from words\""
    },
    {
     "name": "FSc A building's looks and weathering: Weather It..., Another Look... for a part of it, both in words",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "result": "Passed 2026-12-30, EDGEweb's script: steps 1 to 5 on c9c18e2, step 6 after a fix on e61f43f. testing.md, \"FSc: A building's looks and weathering\""
    },
    {
     "name": "FSd A building into the city: Place in the City..., Take Out of the City...",
     "status": "passed",
     "ranBy": "script (EDGEweb): part B in VS Code, part C in the game",
     "result": "Part A passed offline (38 checks). Part C in the game, EDGEweb 2026-12-31: steps 1, 3, 4 and 5 as expected (whole, looks like the city's own by day and night, no gap under it). Step 2 as expected the same night: a traffic car hit the back wall and burned there, nothing moved, all four sides solid before and after (its solid had vanished once before b3aba58). Step 6 as expected: moved 3 m in EDGEbuilder and baked, it stands and is solid at the new spot. All steps passed; a real slope is still to be looked at on another building. Part B in VS Code passed 2026-12-31 (EDGEweb, 6 steps on dbc9c31; step 3 again on 62c0eb0: one more floor in 5 s, where it took 22). testing.md, \"FSd: A building into the city\""
    }
   ]
  },
  "FW": {
   "summary": "A prop worn by V: a watch, glasses, a pouch. It is placed on the game's female and male bodies in EDGEfab, and becomes an item V equips, with Equipment-EX or without.",
   "built": "On main, not released: Fit on Body... (FW1) and the item (FW2) passed 2026-12-31. In the game V wears all five test things on both bodies, in first and third person (FW3).",
   "left": [
    "FW3's last steps in the game: the item pictures after a restart, a save and load, V walking.",
    "A script that gives V each worn item once, with a setting to turn it off (settled 2027-01-01)."
   ],
   "waitsOn": [
    "EDGEweb: FW3's last steps, with the game open"
   ],
   "links": [
    {
     "label": "Plan: Wearables",
     "url": "https://edgemodders.github.io/EDGEfab/plan.html#wearables-the-owner-2026-12-07"
    },
    {
     "label": "Tests: FW3",
     "url": "https://edgemodders.github.io/EDGEfab/testing.html#fw3-worn-in-the-game"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "FW1 Fit on Body: where V wears a prop, on the game's female and male bodies",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code",
     "result": "Built 2026-12-31 (d642cda). Part A passed offline (wear-check.mjs, 33 checks). EDGEweb's run on d642cda, 2026-12-31: steps 1, 2 and 4 to 8 as expected, both things look worn on both bodies. Step 3, mended, passes on 5c2498b: all 8 steps passed. testing.md, \"FW1: Fit on Body\""
    },
    {
     "name": "FW2 The item: a prop V wears becomes an item V equips, with Equipment-EX or without",
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code",
     "result": "Built 2026-12-31 (5b5227c). Part A passed offline (worn-check.mjs, 73 checks: every file read back). Part B passed, all 7 steps (EDGEweb by script). testing.md, \"FW2: The item\""
    },
    {
     "name": "FW3 Worn in the game: a watch, pouch, glasses, hat and ring on V, both bodies",
     "status": "partly run",
     "ranBy": "script (EDGEweb), in the game",
     "result": "FW's phase test. V wears all five things, on both bodies, in first and third person (EDGEweb, runs 1 to 6). Left: 1 (the pictures, after a restart), V walking, and 8, one new save, allowed by the owner 2027-01-01. The mended build is in EDGEdeck's library, edgefab-worn-things-test-2, not deployed yet. testing.md, \"FW3: Worn in the game\""
    }
   ]
  },
  "F4a": {
   "summary": "Reshape a game garment by words: EDGEmat's Wardrobe Designer Reshape moved into EDGEfab, fitted past one bone and to both bodies.",
   "built": "Not started. EDGEmat's Reshape is the working version until then.",
   "waitsOn": [
    
    "FM",
    "The owner's go"
   ],
   "requests": [
    3
   ],
   "updated": "2026-12-04"
  }
 }
};
