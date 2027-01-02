window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmat"] = {
 "checkedBy": "EDGEmat session, 2027-01-01",
 "phases": {
  "M4": {
   "summary": "Make materials for new meshes, such as a model made in EDGEfab: generate one from words or a photo, take them from the model's own textures, use the game's materials, or match a picture.",
   "built": "Released by 0.5.0: materials from a model's textures, game materials on a prop's parts, layers on a part, decals, Compose a Material. On main for 0.6.0: the Looks editor, Match a Picture (find the closest surface, or build a layered material from a picture, thin lettering included), Make a Surface from a Picture (for a material the game does not have), View in Shadow Box, and part actions in REDcode's 3D view. New Material also works on a prop's part whose bumps are in the project (#37). Every test has passed.",
   "left": [
    "The owner's look at a surface made from a picture (EM24). It does not hold 0.6.0",
    "Match a Picture as a REDnode service for other apps (step T4): built, and passed outside the game. Its run in the game waits on the owner (EM23)",
    "The phase's own test: a Blender model with a generated and a game material, in two looks, in the game, once in the UI and once by asking Claude"
   ],
   "waitsOn": [
    "REDcode's release with its #57, so part actions reach modders",
    "The owner, for one sitting in the game (EM23)"
   ],
   "requests": [
    4,
    12,
    22,
    23,
    25,
    31,
    32,
    33,
    36,
    37
   ],
   "links": [
    {
     "label": "Design: Match a picture",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#match-a-picture-a-texture-made-into-a-layered-material-agreed-2026-12-22"
    },
    {
     "label": "Design: Phases",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#phases"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Make a Surface from a Picture (SF1 to SF9)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "A picture becomes a surface like the game's own, goes on a part, and travels into a project with its textures.",
     "needs": [
      "The packaged 0.6.0 (`dist\\0.6.0\\edgemat-0.6.0.vsix`, 591d97b)",
      "REDcode"
     ],
     "before": "Open VS Code with both and the game folder set. For SF7 to SF9 open a copy of the project EDGEmat_PropParts. The game is not needed.",
     "steps": [
      {
       "n": "SF1",
       "do": "EDGEmat's side bar › **Game Items** › the magnifier › `medium_dumpster_a`, Enter. On the line `medium_dumpster_a.mesh`, its **+**. On the **Desk**, open that line, then the look `default`",
       "expect": "The dumpster's materials; the body is `ml_medium_dumpsters_masksset_all`",
       "done": true
      },
      {
       "n": "SF2",
       "do": "Right-click the body › **Make a Surface from a Picture...** › `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEmat_MatchTest\\planks.png` › **Satin** › **Strong** › type `old planks`, Enter",
       "expect": "A message that the body now wears old planks, a surface made from the picture, with **Open Setup**",
       "done": true
      },
      {
       "n": "SF3",
       "do": "Right-click `medium_dumpster_a.mesh` › **View in 3D**",
       "expect": "**Look:** is the dumpster made of wooden boards, with dark gaps between them and the grain along them?",
       "done": true
      },
      {
       "n": "SF4",
       "do": "Click the body. In the setup, open the layer, then its surface's **Open**",
       "expect": "The layer wears old planks. The surface's own page shows the picture in its own colors, one color, and its ways to shine and its bumps. Its **Bumps** picture shows the boards' edges, not \"One flat tone\"",
       "done": true
      },
      {
       "n": "SF5",
       "do": "Back in the setup, the layer's **Change...**",
       "expect": "At the top **Make a surface from a picture...**, then **old planks** under **Made from pictures, here**, then the game's surfaces. Making one there puts it on the layer",
       "done": true
      },
      {
       "n": "SF6",
       "do": "Right-click the body › **Use a Game Surface...** › **old planks**",
       "expect": "Its colors start with **New Color...** and **The picture's own colors**",
       "done": true
      },
      {
       "n": "SF7",
       "do": "On a part of a generated model in a project: **Match a Picture...** › **Its own texture** › in the words box type `metal painted`, Enter. In the list open a color",
       "expect": "Only colors the part shows. Among its surfaces, **Make a surface from this part of the picture**",
       "done": true
      },
      {
       "n": "SF8",
       "do": "On that part again: **Match a Picture...**",
       "expect": "**The model's own texture** is offered",
       "done": true
      },
      {
       "n": "SF9",
       "do": "Right-click `medium_dumpster_a.mesh` › **Add to Project...**, with a project open",
       "expect": "The mesh, its material, and `base\\surfaces\\materials\\made\\edgemat\\old_planks_<code>` with its three textures are in the project",
       "done": true
      }
     ],
     "result": "The check outside the editor and SF1 to SF9 passed by EDGEmat's script on 2027-01-01. The game drew such a surface the same day.",
     "source": "EDGEmat docs/testing.md, \"Make a Surface from a Picture\""
    },
    {
     "name": "A surface made from a picture, the owner's look (SP1 to SP4)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor",
     "ref": "EM24",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "Does a surface made from a picture look right, also from a picture of your own?",
     "needs": [
      "EDGEmat main 97abe4e or newer, already built on the dev PC"
     ],
     "before": "Close any open F5 window. In VS Code on the EDGEmat repo, press F5 with **Run EDGEmat**, and use the window that opens. The game is not needed.",
     "steps": [
      {
       "n": "SP1",
       "do": "EDGEmat's side bar › **Game Items** › the magnifier › type `medium_dumpster_a`, Enter. On the line `medium_dumpster_a.mesh` press its **+**. On the **Desk** (top of the side bar), open that line, then the look `default`",
       "expect": "Three materials; the body is the first, `ml_medium_dumpsters_masksset_all`"
      },
      {
       "n": "SP2",
       "do": "Right-click the body › **Make a Surface from a Picture...** › `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEmat_MatchTest\\planks.png` › **Satin** › **Strong** › type `old planks`, Enter",
       "expect": "A message: the body now wears old planks, a surface made from the picture"
      },
      {
       "n": "SP3",
       "do": "Right-click `medium_dumpster_a.mesh` › **View in 3D**",
       "expect": "**Look:** does the dumpster look made of wooden boards, with dark gaps between them?"
      },
      {
       "n": "SP4",
       "do": "Right-click the body › **Make a Surface from a Picture...** again, with a picture of your own: a photo of a wall, cloth or metal, taken straight on. Choose its shine and bumps",
       "expect": "**Look:** does the dumpster now look made of that material, with no clear seam where the picture repeats?"
      }
     ],
     "report": "Pass or fail for each step, on the Current Tests page or in chat.",
     "result": "SP1 to SP3 went as expected by script on 2027-01-01. It does not hold 0.6.0.",
     "source": "EDGEmat docs/testing.md, \"Make a Surface from a Picture\""
    },
    {
     "name": "New material on a prop's part (NP1 to NP6)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "A material made from a picture goes on a prop's part and keeps the model's own bumps.",
     "needs": [
      "EDGEmat main 953cafe or newer (`dist\\edgemat-main-953cafe.vsix`)",
      "REDcode",
      "A copy of the project EDGEmat_PropParts"
     ],
     "before": "Open the copy in VS Code. In REDcode's **Project** view, right-click `vending_parts.mesh` and choose **Open in EDGEmat**. The game is not needed.",
     "steps": [
      {
       "n": "NP1",
       "do": "On the **Desk**, right-click the part `a_battered_cyberpunk_vending_machine_wit_front` › **Back to the Model's Texture**, then right-click it again › **New Material Here...** › **From an image file** › **Choose an image...**, any picture. Leave **Bumps** as it is and add it to the project",
       "expect": "A message that it is made, no message about the loaded archives. The part's line names the new material",
       "done": true
      },
      {
       "n": "NP2",
       "do": "The same part again › **New Material Here...** with another picture and another name",
       "expect": "As NP1. `source\\archive\\edgemat\\materials\\<the second name>` holds an `.xbm` whose name ends in `a_battered_cyberpunk_vending_machine_wit_n01`",
       "done": true
      },
      {
       "n": "NP3",
       "do": "**View in 3D** on the mesh",
       "expect": "The front in the second picture, repeated, with the model's own relief still on it",
       "done": true
      },
      {
       "n": "NP4",
       "do": "**New Material Here...** on the part once more: an image, **Add to Project**. On the same page **Choose an image...** again, with another picture",
       "expect": "The line under the button says **its own bumps kept**, and how many files it wrote in the folder it names. The **Name** box takes the second picture's name",
       "done": true
      },
      {
       "n": "NP5",
       "do": "Type the first material's name in **Name**, then **Add to Project**. Press **Keep Both**",
       "expect": "A question first: the project has a material of that name, made from another picture, with **Keep Both** and **Replace**. After Keep Both, the new one is `<name>_2`, and the first one's folder is as it was",
       "done": true
      },
      {
       "n": "NP6",
       "do": "In a fresh copy, first **Back to the Model's Texture** on the part `..._wit_front`, as in NP1 (it wears a layered car paint there). Put one material on two parts: **New Material Here...** on the part `..._wit_front` with a picture and **Repeat** 4, then on the part `..._wit_middle` with the same picture and name, **Repeat** 2. Then on `..._wit_front` again: a third picture, the same name, **Add to Project** › **Replace**",
       "expect": "A message that the material is saved and put on 1 mesh material, \"and changed 1 other part that wears it\". In the material's folder both parts' own maps (`<name>_x4_..._n01.xbm`, `<name>_x2_..._n01.xbm`) and both color textures (`<name>_x4_d01.xbm`, `<name>_x2_d01.xbm`) are new: in **View in 3D** both parts show the third picture, the middle one still at its own repeat, with no trace of the first in its relief",
       "done": true
      }
     ],
     "result": "The check outside the editor passed on 2026-12-30, and NP1 to NP6 by EDGEweb's script on 2026-12-31.",
     "source": "EDGEmat docs/testing.md, \"New material on a prop's part\""
    },
    {
     "name": "A new surface and the Match service, one sitting",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EM23",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "Does Match a Picture run as a REDnode service (T4)? A script runs step 4. The other half, a surface made from a picture (T3), passed in the game on 2027-01-01 (steps 5 and 6).",
     "needs": [
      "REDnode gets one development folder (the owner's yes, 2026-12-31), which comes out afterwards",
      "REDnode",
      "A test session for the script"
     ],
     "before": "The game running with REDnode and a save loaded. Nothing goes through EDGEdeck and nothing is deployed.",
     "steps": [
      {
       "n": "1",
       "do": "Owner: Press **F10** and open the launcher's settings (the gear at the right of the Theme row). Switch on **Developer mode**. Under **Development folders** paste `E:\\Modding\\Cyberpunk 2077\\EDGEmat\\packages` and press **Enter**",
       "expect": "The Mod Manager lists **EDGEmat Match** and **EDGEmat Match check**, both marked **DEV**"
      },
      {
       "n": "2",
       "do": "Owner: In the Mod Manager open **EDGEmat Match** and allow its one permission, REDbridge",
       "expect": "It asks for nothing else, and **EDGEmat Match check** asks for no permission"
      },
      {
       "n": "3",
       "do": "Owner: Tell EDGEweb you are ready. When the test session window opens, tick only **Tools and assistants call mods**, then press **Allow**",
       "expect": "The launcher's **TEST** line shows the minutes left. Then the script works for a minute; nothing shows in the game"
      },
      {
       "n": "4",
       "do": "Script: `test_call` with the tool `edgemat-match-check__run`",
       "expect": "`ok: true`: two colors, two layers, files written into `Projects\\EDGEmat_ServiceCheck`, and the wrong path refused. The Mod log has a line `EDGEmat Match check: ok`"
      },
      {
       "n": "5",
       "do": "Script: Shadow Box `show` with the three panels, A at x −1.05, B at 0, C at +1.05, the archive in `files`, one lamp straight overhead; then pictures",
       "expect": "B like A: the same browns, the L the same way round, the same number of boards. C red with a sharper highlight. No panel white or black",
       "done": true
      },
      {
       "n": "6",
       "do": "Script: Close the Shadow Box and end the test session",
       "expect": "The game is back as it was",
       "done": true
      },
      {
       "n": "7",
       "do": "Owner: When the script says it is done: in the launcher's settings, under **Development folders**, press **Remove** beside the folder",
       "expect": "Both packages are gone from the Mod Manager"
      },
      {
       "n": "8",
       "do": "Script: When the game is next closed, delete `EDGEmat_SurfaceCheck.archive`, and only it, from the game's `archive\\pc\\mod`",
       "expect": "It is gone; the game's other archives are as they were",
       "done": true
      }
     ],
     "report": "That steps 1 to 3 are done, then that the folder is removed.",
     "result": "Steps 5 and 6 passed by EDGEweb's run, 2027-01-01. The service passed outside the game, 2026-12-31. It does not hold 0.6.0.",
     "source": "EDGEmat docs/testing.md, \"A new surface and the Match service, one sitting\""
    }
   ]
  },
  "M5": {
   "summary": "The 3D view shows a material the way the game does: its colors, shine, bumps, glass and glow.",
   "built": "Released in 0.4.0 and 0.5.0, with REDcode 0.10.19 or later: color, shine, bumps, glass, glow, the live shader, clear coat on car paint, decals, hair, skin tones and eyes. Color, shine, metal and bumps were compared with the game on 2026-12-22 and match.",
   "left": [
    "Brightness: compare the 3D view with six pictures from the game",
    "The game's light: the soft light round a glow, and light passing through skin",
    "Hair shading, which is REDcode's to draw"
   ],
   "waitsOn": [
    "The owner's six calibration pictures (EM12)",
    "REDcode #56, hair shading in its 3D view"
   ],
   "refs": [
    "EM14"
   ],
   "notes": "The calibration pictures do not hold any release.",
   "links": [
    {
     "label": "Design: Toward the game's look",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#toward-the-games-look-m5-plan-agreed-2026-12-02"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Calibration pictures",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EM12",
     "cost": "nothing",
     "what": "Six pictures of three garments, so EDGEmat can compare its 3D view's brightness with the game's.",
     "needs": [
      "The three items, from REDnode's Console: `addItem(\"Items.Hat_02_basic_01\")`, `addItem(\"Items.CasualShoes_01_basic_01\")`, `addItem(\"Items.Pants_03_basic_01\")`",
      "No mod that changes these items' materials",
      "EDGEweb's Screenshot Dossier app"
     ],
     "before": "Use the graphics settings you play with, and note whether HDR is on. Open REDnode with **F10**, then the launcher, then **Console**, to add the items. Wear all three, with nothing else bright on V.",
     "steps": [
      {
       "n": "1",
       "do": "**Inventory** › the hat's slot, so V's preview shows. Turn V to face you; zoom in (mouse wheel) until the hat fills about a third of the preview",
       "expect": "Saved as `calib-hat-inventory.png`"
      },
      {
       "n": "2",
       "do": "The same for the sneakers: their slot, V facing you, zoomed in on the feet",
       "expect": "Saved as `calib-sneakers-inventory.png`"
      },
      {
       "n": "3",
       "do": "The same for the jeans: their slot, V facing you, zoomed in on the legs",
       "expect": "Saved as `calib-jeans-inventory.png`"
      },
      {
       "n": "4",
       "do": "Go to V's apartment (megabuilding H10), the main room, lights as the game has them. Photo mode (**N**): **Depth of field** off, **Exposure** 0, no filter, no added lights. V facing the camera, the camera at chest height, close enough that the hat fills about a third of the picture",
       "expect": "Saved as `calib-hat-photo.png`"
      },
      {
       "n": "5",
       "do": "Same place and settings, the camera lower, on the sneakers",
       "expect": "Saved as `calib-sneakers-photo.png`"
      },
      {
       "n": "6",
       "do": "Same place and settings, on the jeans",
       "expect": "Saved as `calib-jeans-photo.png`"
      }
     ],
     "report": "That the pictures are saved, and whether HDR was on.",
     "source": "EDGEmat docs/testing.md, \"Calibration pictures\""
    }
   ]
  },
  "M6": {
   "summary": "Materials that are not layered setups, colors the game does not have, and layered materials with several layers on a new mesh.",
   "built": "The first step, New Color, was released in 0.5.0: a color no game surface has, added to a copy of the surface. It passed in the game on 2026-12-18.",
   "left": [
    "Editing the values of a game item's own `.mi` material",
    "The phase's own test: an item without a layered material retextured, a free color, and a new mesh with a two-layer material, all in the game"
   ],
   "links": [
    {
     "label": "Design: Phases",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#phases"
    }
   ],
   "updated": "2027-01-01"
  },
  "M7": {
   "summary": "A person who does not code can install EDGEmat and recolor an item from the docs alone.",
   "built": "Done early: the VS Code Marketplace, Open VSX, Nexus and npm, the wiki, and an MCP server that comes with the extension. On main for 0.6.0: Connect an Assistant finds seven assistants, and a REDbridge that is not used ends, which frees about 1 GB (#38); other EDGE tools list EDGEmat for the game files it opens (#39). A first Linux build is made but has not run on Linux.",
   "left": [
    "CA4, the owner's last test before 0.6.0",
    "The Linux test",
    "The phase's own test: someone who does not code recolors an item from the docs alone, in the UI and by asking an assistant"
   ],
   "waitsOn": [
    "The owner, for CA4 (EM21)",
    "EDGEkit's Linux test on the owner's laptop (EDGEkit #11), for EDGEmat #27"
   ],
   "requests": [
    27,
    38,
    39
   ],
   "links": [
    {
     "label": "Design: Phases",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#phases"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Connect an Assistant's list (CA1 to CA6)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor",
     "ref": "EM21",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "EDGEmat lists the assistants on the PC with their state, and connects one.",
     "needs": [
      "EDGEmat main, built 2027-01-01 on the dev PC (the same code as the packaged 0.6.0)",
      "Claude Desktop"
     ],
     "before": "Close any open F5 window. In VS Code on the EDGEmat repo, press F5 with **Run EDGEmat**, and use the window that opens. These steps read and write your real assistant settings.",
     "steps": [
      {
       "n": "CA4.1",
       "do": "EDGEmat's side bar › point at the **Desk** header › **...** › **Connect an Assistant (MCP)...**",
       "expect": "**Connect** lines at the top. **Connect Claude Code** has **connected by the EDGE plugin (plugin:edge:edgemat)** beside it. **Connect Claude Desktop** has nothing beside it. There may be lines for other apps too: leave those."
      },
      {
       "n": "CA4.2",
       "do": "Pick **Connect Claude Code**.",
       "expect": "A message says the EDGE plugin already connects EDGEmat to Claude Code, and that nothing was added."
      },
      {
       "n": "CA4.3",
       "do": "Open the list again and pick **Connect Claude Desktop**.",
       "expect": "A message that EDGEmat is connected to it, with the name of the copy it kept of the settings file, and how to start the app again."
      },
      {
       "n": "CA4.4",
       "do": "Start Claude Desktop again the way the message says, then ask it: `Which EDGEmat tools do you have?`",
       "expect": "It names EDGEmat's tools, such as `mat_find` and `mat_describe`."
      },
      {
       "n": "CA4.6",
       "do": "Open the list once more.",
       "expect": "**Connect Claude Desktop** has **connected** beside it. Claude Code is as in step 1."
      }
     ],
     "report": "Pass or fail for each step, on the Current Tests page or in chat.",
     "result": "CA1 to CA3 (2026-12-26), and CA5 and CA6 (2026-12-27), went as expected by script with a scratch home folder. CA4 is left, shown here. Codex, Gemini CLI, Cursor, Windsurf and OpenCode are skipped, not tried: the owner has none of them.",
     "source": "EDGEmat docs/testing.md, \"Connect an assistant\", CA4"
    },
    {
     "name": "An unused REDbridge ends (UR1 to UR3)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "EDGEmat's own REDbridge ends when REDcode's Stop REDbridge asks, and starts again by itself.",
     "needs": [
      "`dist\\edgemat-main-9b27200.vsix`",
      "A test copy of VS Code without REDcode, with its own %LOCALAPPDATA%"
     ],
     "before": "Make the folder `REDcode` in that %LOCALAPPDATA% before VS Code starts, set `edgemat.gamePath` and `edgemat.bridgePath`, and open any folder.",
     "steps": [
      {
       "n": "UR1",
       "do": "Open EDGEmat's side bar and wait until **Game Materials** is built",
       "expect": "The output **EDGEmat** says **Starting REDbridge from ...** once, and the editor has one `REDbridge.exe`",
       "done": true
      },
      {
       "n": "UR2",
       "do": "Ten seconds later make the folder `free\\ur-1` in that `REDcode` folder, then write `free-request.json` there: `{ \"id\": \"ur-1\", \"at\": \"<now>\", \"pid\": 1 }`",
       "expect": "Within a second `free\\ur-1\\<process id>.json` says `\"tool\":\"EDGEmat\"`, the open folder's name in `where`, and `\"result\":\"freed\"`. That `REDbridge.exe` is gone",
       "done": true
      },
      {
       "n": "UR3",
       "do": "In **Game Items** search `medium_dumpster_a` and open a setup of it",
       "expect": "It opens as always, a few seconds later. The output says **Starting REDbridge again.**",
       "done": true
      }
     ],
     "result": "The check outside the editor passed on 2027-01-01, with the real REDbridge. UR1 to UR3 passed by EDGEweb's script the same day.",
     "source": "EDGEmat docs/testing.md, \"An unused REDbridge ends\""
    },
    {
     "name": "Open In... from other tools (OE1 to OE3)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "REDcode's Game Assets offers EDGEmat for a layered setup, a surface and a mesh.",
     "needs": [
      "`dist\\edgemat-main-556e681.vsix`",
      "REDcode's main 6efd63b or newer"
     ],
     "before": "Open VS Code with both. The game is not needed.",
     "steps": [
      {
       "n": "OE1",
       "do": "In REDcode's **Game Assets** search `medium_dumpster`, right-click an `.mlsetup` of the hits › **Open In...**",
       "expect": "The list has **Open in EDGEmat** first and **Open in REDcode** last",
       "done": true
      },
      {
       "n": "OE2",
       "do": "Pick **Open in EDGEmat**",
       "expect": "The setup is on the **Desk** and opens in the setup editor",
       "done": true
      },
      {
       "n": "OE3",
       "do": "The same with `medium_dumpster_a.mesh`, then with the `.mltemplate` of any surface (search `iron_cast_painted`)",
       "expect": "The mesh goes to the **Desk** with its looks; the surface's page opens",
       "done": true
      }
     ],
     "result": "The check outside the editor passed on 2027-01-01. OE1 to OE3 passed by EDGEweb's script the same day.",
     "source": "EDGEmat docs/testing.md, \"Open In... from other tools\""
    },
    {
     "name": "EDGEmat on Linux",
     "status": "not run",
     "ranBy": "owner",
     "where": "on the Linux laptop",
     "cost": "nothing",
     "what": "EDGEmat finds the game, reads it, and saves an edit on Linux.",
     "needs": [
      "The Linux laptop with the game in Steam, and VS Code",
      "REDbridge's Linux build",
      "EDGEmat's `linux-x64` VSIX from a build-only run of its Release workflow"
     ],
     "before": "Not ready to run: both builds have to be made first. EDGEkit's Linux test (EDGEkit #11) leads this one.",
     "steps": [
      {
       "n": "L1",
       "do": "`code --install-extension edgemat-<version>-linux-x64.vsix`. In VS Code's settings, **EDGEmat: Bridge Path** = the folder holding `REDbridge`",
       "expect": "The EDGEmat icon in the activity bar"
      },
      {
       "n": "L2",
       "do": "Open EDGEmat's side bar",
       "expect": "**Output › EDGEmat** names the game folder it found (under `.var/app/com.valvesoftware.Steam/...` for Flatpak Steam) and starts REDbridge; **Game Materials** builds (386 surfaces, 131 microblends, as on Windows)"
      },
      {
       "n": "L3",
       "do": "**Find** › the magnifier › `medium_dumpster_a`, Enter; the mesh line's **+** (Add to Desk); on the Desk, `appearance_4` › `ml_medium_dumpsters_masksset_all`",
       "expect": "The setup editor shows the dumpster's 11 layers and its map"
      },
      {
       "n": "L4",
       "do": "Layer 0's color: another swatch; then Ctrl+S",
       "expect": "The map changes. The Desk entry's folder (`~/.cache/EDGEmat/desk/items/<id>/source/archive`) holds `base/environment/decoration/garbage/bins/medium_dumpster/textures/ml_medium_dumpsters.mlsetup` as real folders, not one file whose name has backslashes"
      },
      {
       "n": "L5",
       "do": "The Desk line's **+** (**Add to Project**) › a new empty project folder",
       "expect": "The project's `source/archive` has the setup and the mesh in real folders"
      },
      {
       "n": "L6",
       "do": "**Reveal in File Explorer** on the project's setup (EDGEmat's **Project** view, right-click)",
       "expect": "The system's file manager opens on that folder"
      }
     ],
     "source": "EDGEmat docs/testing.md, \"EDGEmat on Linux\""
    }
   ]
  },
  "W3": {
   "summary": "A player changes the shape of what V wears by words, in the game: a wider brim on a hat, for example.",
   "built": "Reshape works in the game for garments on one bone, such as hats. It keeps the game's own materials. The fixes from the test of 2026-11-16 are built into the app. Wardrobe Designer is not released yet.",
   "left": [
    "The sitting below, then the install test on the release zip",
    "Three screenshots for the Nexus page",
    "The fit for garments that move with many bones, such as boots and jackets"
   ],
   "waitsOn": [
    "The owner, in the game, when they like: they said these can wait"
   ],
   "refs": [
    "EM5"
   ],
   "notes": "The hat's band bends a little out of shape on a new crown.",
   "links": [
    {
     "label": "Design: Wardrobe Designer",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#wardrobe-designer-restyle-what-v-wears-in-the-game-proposed"
    },
    {
     "label": "Wardrobe Designer's guide",
     "url": "https://edgemodders.github.io/EDGEmat/wardrobe-designer.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Wardrobe Designer: the owner's sitting (in game)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EM8",
     "time": "about 2 minutes, then about 7 for the paid steps",
     "cost": "steps 1 to 7 nothing; step 8 a few tens of US cents; step 9 about 60 Tripo credits",
     "what": "The window's faults are gone, and a hat is reshaped, put on V and taken off again.",
     "needs": [
      "REDnode 0.68.0 or later",
      "OpenAI and Tripo keys in REDnode",
      "V with a hat"
     ],
     "before": "Load a save with a hat on V. The app runs from the EDGEmat folder, with every fix in it. **Steps 8 and 9 spend money.**",
     "steps": [
      {
       "n": "WS1",
       "do": "**F10** › **REDNODE** tab › **Mod Manager** › **Wardrobe Designer** › **Restart** (it loads the fixed window). Open the inventory (**I**). If the window is not there, press **F11**",
       "expect": "The whole window is on the screen, with no scroll bar of its own. No empty picture boxes. The log fills it down to the bottom edge, more than four lines of it",
       "done": true
      },
      {
       "n": "WS2",
       "do": "Press the round arrow in the window's title bar, then **Refresh the list** under **Clothing**",
       "expect": "Each time the log says \"V (... body) wears N item(s)\" at once"
      },
      {
       "n": "WS3",
       "do": "In **Clothing** pick the hat, press **Reshape**, then click the left picture, then **Back**",
       "expect": "Two pictures of the hat, light and in its own colors (they may show before you press Reshape). The click shows one larger in the same window, with **Back**, which brings the main view again, the log whole at its bottom"
      },
      {
       "n": "WS4",
       "do": "In **Clothing** pick the pants (**Legs ...**), press **Reshape**",
       "expect": "The pants drawn from four sides. The line says they can be changed in pictures but not made yet; **Make it** cannot be pressed"
      },
      {
       "n": "WS5",
       "do": "Press the key in the title bar, then **Continue**",
       "expect": "**your keys**, both **Ready**, then the main view, in the same place"
      },
      {
       "n": "WS6",
       "do": "Close the window with its **✕**. Take the hat off V in the inventory, press **F11**, wait about 5 s",
       "expect": "Only this one window comes back, and the hat goes from **Clothing** by itself"
      },
      {
       "n": "WS7",
       "do": "Close it with its **✕** again and load a save. Then open **Wardrobe Designer** from REDnode's launcher",
       "expect": "It stays closed after the load; from the launcher it opens on the main view"
      },
      {
       "n": "WS8",
       "do": "With the hat on V: pick it in **Clothing**, press **Reshape**, type `make the crown much taller` in **Change its shape**, press **Change** (a few tens of US cents). Click the right picture when it is done, then **Back**",
       "expect": "A bar under the top line slides, and its label counts the seconds. Then the right picture shows the taller crown, also when larger"
      },
      {
       "n": "WS9",
       "do": "Press **Make it** twice (about 60 Tripo credits, 4 to 5 minutes). Look at V, then press the **Back** beside **Make it**",
       "expect": "The bar fills with a percentage, twice. V wears the hat with the tall crown. After **Back** V wears the hat as it was before Make it"
      },
      {
       "n": "WS10",
       "do": "Only if you want the game's own hat back, since it drops the reshape and the red leather you gave it: press **Restore**",
       "expect": "V wears the game's hat, and its entry in **Clothing** has no *"
      }
     ],
     "report": "Pass or fail for each step, on the Current Tests page or in chat; then Claude reads the log.",
     "result": "By EDGEweb's script on 2026-12-30: the see-through part and following V's clothes passed; the log was cut off, fixed and seen right the same evening. Reshape itself passed on 2026-11-16.",
     "source": "EDGEmat docs/testing.md, \"Wardrobe Designer: the owner's sitting\""
    },
    {
     "name": "Wardrobe Designer: install from the release zip",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "what": "The release zip works as a player gets it.",
     "needs": [
      "The release zip of Wardrobe Designer 0.1.0, made after the sitting above passes"
     ],
     "before": "Not ready to run until the sitting above passes.",
     "steps": [
      {
       "n": "1",
       "do": "In the game: **F10** › the **REDNODE** tab › the gear › **Developer mode** › **Development folders**: remove `E:\\Modding\\Cyberpunk 2077\\EDGEmat\\apps`, so only the installed copy runs. Then close the game",
       "expect": "Nothing to look for"
      },
      {
       "n": "2",
       "do": "Install the zip with EDGEdeck (**Deploy**; the mod `wardrobe-designer`), Vortex, or extract it into the game folder",
       "expect": "`red4ext\\plugins\\REDnode\\apps\\wardrobe-designer\\` has `rednode-app.json`, `dist\\mod.mjs`, `LICENSE.txt` and `THIRD-PARTY-NOTICES.txt`"
      },
      {
       "n": "3",
       "do": "Start the game, load a save, **F10** › **Mod Manager** › **Wardrobe Designer**",
       "expect": "It is off, with its version, and needs REDnode 0.68.0 or later and its six permissions (REDbridge, REDagent, archives, the OpenAI, Tripo and Gemini keys) to allow. Allow them and switch it on"
      },
      {
       "n": "4",
       "do": "Open the inventory, pick a piece in **Clothing**, type `red leather` in **How should it look?**, press **Restyle**, then **Restore**",
       "expect": "The piece turns red leather on V and the preview, its entry with a *; **Restore** brings the game's look back (as in Wardrobe Designer W1, steps 2, 3 and 7)"
      },
      {
       "n": "5",
       "do": "Tell Claude",
       "expect": "Claude reads the log and records the version and the result"
      }
     ],
     "after": "Put `E:\\Modding\\Cyberpunk 2077\\EDGEmat\\apps` back in REDnode's development folders.",
     "source": "EDGEmat docs/testing.md, \"Wardrobe Designer install\""
    }
   ]
  }
 }
};
