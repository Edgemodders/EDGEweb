window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmat"] = {
 "checkedBy": "EDGEmat session, 2026-12-30",
 "phases": {
  "M4": {
   "summary": "Make materials for new meshes, such as a model made in EDGEfab: generate one from words or a photo, take them from the model's own textures, use the game's materials, or match a picture.",
   "built": "Released by 0.5.0: materials from a model's textures, game materials on a prop's parts, layers on a part, decals, Compose a Material. On main for 0.6.0: the Looks editor, Match a Picture (find the closest surface, or build a layered material from a picture, thin lettering included), View in Shadow Box, and part actions in REDcode's 3D view. Every test of these has passed but the last one, reading a sign's lettering, shown here.",
   "left": [
    "A new surface when no game surface fits (step T3): its core and a check project are built. The check in the game is next, then the UI and the MCP tool",
    "A REDnode service for Match a Picture (step T4). Not started",
    "The phase's own test: a Blender model with a generated and a game material, in two looks, in the game, once in the UI and once by asking Claude"
   ],
   "waitsOn": [
    "The owner, for the sign test (EM22)",
    "REDcode's release with its #57, so part actions reach modders"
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
    36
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
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Match a Picture reads a sign (MS1 to MS4)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor",
     "ref": "EM22",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "A picture with lettering becomes a layered material on which the letters can be read.",
     "needs": [
      "EDGEmat main b2a13a5 or newer, already built on the dev PC"
     ],
     "before": "In VS Code on the EDGEmat repo, press F5 with **Run EDGEmat**, and use the window that opens. No game needed.",
     "steps": [
      {
       "n": "MS1",
       "do": "EDGEmat's side bar › **Game Items** › the magnifier › `medium_dumpster_a`, Enter. On the line `medium_dumpster_a.mesh`, its **+**. On the **Desk**, open that line, then the look `appearance_4`",
       "expect": "The dumpster's materials under `appearance_4`; the body is `ml_medium_dumpsters_masksset_all`"
      },
      {
       "n": "MS2",
       "do": "Right-click the body › **Match a Picture...** › **Choose a picture...** › `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEmat_MatchTest\\kowloon_sign.png` › **Laid out for this part** › type `painted metal`, Enter",
       "expect": "A list titled \"Match a Picture on ...: 6 colors\": **Build it**, then **yellow, 53%**, **cool black, 15%** (the dark letters and bands), **greyish olive, 14%**, **warm grey, 13%**, **light greyish orange, 3%** (the cream letters) and **dark red, 1%**"
      },
      {
       "n": "MS3",
       "do": "**Build it**",
       "expect": "A message that the body now wears the six surfaces, with **Show the Comparison** and **Open Setup**"
      },
      {
       "n": "MS4",
       "do": "**Show the Comparison**",
       "expect": "**Look:** the picture on the left, the result on the right. Can you read `CITY` and the Chinese characters on the right as well as on the left?"
      }
     ],
     "report": "Pass or fail for each step, on the Current Tests page or in chat.",
     "source": "EDGEmat docs/testing.md, \"Match a Picture reads a sign\""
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
   "updated": "2026-12-30",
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
   "updated": "2026-12-30"
  },
  "M7": {
   "summary": "A person who does not code can install EDGEmat and recolor an item from the docs alone.",
   "built": "Done early: the VS Code Marketplace, Open VSX, Nexus and npm, the wiki, and an MCP server that comes with the extension. On main for 0.6.0: Connect an Assistant finds seven assistants. A first Linux build is made but has not run on Linux.",
   "left": [
    "CA4, the last test before 0.6.0",
    "The Linux test",
    "The phase's own test: someone who does not code recolors an item from the docs alone, in the UI and by asking an assistant"
   ],
   "waitsOn": [
    "The owner, for CA4 (EM21)",
    "EDGEkit's Linux test on the owner's laptop (EDGEkit #11), for EDGEmat #27"
   ],
   "requests": [
    27
   ],
   "links": [
    {
     "label": "Design: Phases",
     "url": "https://edgemodders.github.io/EDGEmat/design.html#phases"
    }
   ],
   "updated": "2026-12-30",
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
      "EDGEmat main b2a13a5 or newer, already built on the dev PC",
      "Claude Desktop"
     ],
     "before": "Close any open F5 window. In VS Code on the EDGEmat repo, press F5 with **Run EDGEmat**, and use the window that opens. These steps read and write your real assistant settings.",
     "steps": [
      {
       "n": "CA4.1",
       "do": "EDGEmat's side bar › point at the **Desk** header › **...** › **Connect an Assistant (MCP)...**",
       "expect": "**Connect** lines at the top. **Connect Claude Code** has **connected by the EDGE plugin (plugin:edge:edgemat)** beside it, and **Connect Claude Desktop** has nothing. Lines for other apps may be there too: leave those"
      },
      {
       "n": "CA4.2",
       "do": "Pick **Connect Claude Code**",
       "expect": "A message says the EDGE plugin already connects EDGEmat to Claude Code, and that nothing was added"
      },
      {
       "n": "CA4.3",
       "do": "Open the list again and pick **Connect Claude Desktop**",
       "expect": "\"EDGEmat is connected to Claude Desktop: its entry is in ...\", with the name of the copy of the file as it was, and how to start the app again"
      },
      {
       "n": "CA4.4",
       "do": "Do what the message says to start Claude Desktop again, then ask it: \"Which EDGEmat tools do you have?\"",
       "expect": "It names EDGEmat's tools, such as `mat_find` and `mat_describe`"
      },
      {
       "n": "CA4.6",
       "do": "Open the list once more",
       "expect": "**Connect Claude Desktop** has **connected** beside it"
      }
     ],
     "report": "Pass or fail for each step, on the Current Tests page or in chat.",
     "result": "CA1 to CA3 (2026-12-26), and CA5 and CA6 (2026-12-27), went as expected by script with a scratch home folder. CA4 is left, shown here. Codex, Gemini CLI, Cursor, Windsurf and OpenCode are skipped, not tried: the owner has none of them.",
     "source": "EDGEmat docs/testing.md, \"Connect an assistant\", CA4"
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
    "The two tests below, then the install test on the release zip",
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
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Wardrobe Designer: window fixes (in game)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EM8",
     "cost": "one GPT Image change (a few tens of US cents) and one Make it (about 60 Tripo credits)",
     "what": "The faults found in the Reshape test are gone.",
     "needs": [
      "REDnode 0.68.0 or later",
      "OpenAI and Tripo keys in REDnode",
      "V with a hat or helmet",
      "Equipment-EX for steps 2 and 3"
     ],
     "before": "Load a save with a hat on V. The app runs from the EDGEmat folder, with every fix in it. **Steps 6 and 8 spend money**: the picture change, then Make it.",
     "steps": [
      {
       "n": "1",
       "do": "**F10** › **REDNODE** tab › **Mod Manager** › **Wardrobe Designer** › **Restart**. Open the inventory (**I**)",
       "expect": "The window opens at the left, all of it on the screen: its title bar with a refresh icon and a key icon at the right, **Clothing**, **How should it look?**, **Restyle**, **Restore**, **Patterns: GPT Image** in one row, the **Reshape** part, and the log down to the window's bottom edge"
      },
      {
       "n": "2",
       "do": "Look at the window over Equipment-EX's outfit panel (drag the window over it if they do not overlap)",
       "expect": "Nothing of the panel shows through the window's lower part. If something still shows faintly through the whole window, say where"
      },
      {
       "n": "3",
       "do": "Take a piece off in Equipment-EX's wardrobe (or the inventory), then wait about 5 s without pressing anything",
       "expect": "The log says \"V's clothes changed: reading what V wears again\", and **Clothing** loses that piece. Put it back on: it comes back within about 5 s"
      },
      {
       "n": "4",
       "do": "Press the refresh icon in the title bar",
       "expect": "The log says \"V (... body) wears N item(s)\" at once"
      },
      {
       "n": "5",
       "do": "Pick the hat in **Clothing**, press **Reshape**, then click the left picture",
       "expect": "The pictures are light, the hat in its own colors. The window shows the picture larger, \"As it is. Front and left side above...\", with **Back**; the title bar has no icons. Press **Back**: the main view again, as it was"
      },
      {
       "n": "6",
       "do": "Type `make the brim twice as wide` in **Change its shape**, press **Change**, and watch the window while it works. Then click the right picture",
       "expect": "While it works: a bar under the status line slides back and forth, and its label counts up each second, \"Working: 12 s so far; this step usually takes about half a minute\". It goes when the change is done, and the typed words stay in their box. Then the window shows the changed picture larger, \"Changed: \"make the brim twice as wide\"\". Click it: the main view again"
      },
      {
       "n": "7",
       "do": "Press the key icon in the title bar, then **Continue**",
       "expect": "**your keys**, then the main view again, in the same place"
      },
      {
       "n": "8",
       "do": "With the brim change from step 6 on the right picture, press **Make it** twice. When it says \"Made and put on V\", look at V in the inventory's preview, then press **Back** (the one in the Reshape row)",
       "expect": "While Make it works, the bar fills with Tripo's percentage (the number at its right), twice: making the model, then bringing it to the game's size; the label keeps counting, past 4 minutes in all. After **Make it**: V wears the wide brim, and the status says \"Back takes this change off V again\". After **Back**: \"Taking \"make the brim twice as wide\" off V...\", then \"taken off V in N s\"; V and the preview wear the hat as it was before Make it, the right picture is the hat as it is, and the hat's **Clothing** entry has no * (unless it was restyled before)"
      },
      {
       "n": "9",
       "do": "Press the app's own key (F11) twice: once to hide the app, once to show it",
       "expect": "Only the main window comes back, no other window"
      },
      {
       "n": "10",
       "do": "Close the window with the **✕** at the right of its title bar. In the inventory, take the hat off V (or put another jacket on). Press **F11** to show the window again, then wait about 5 s without pressing anything",
       "expect": "The window shows again, and within about 5 s the log says \"V's clothes changed: reading what V wears again\" and **Clothing** follows: the hat gone (or the new jacket listed)"
      },
      {
       "n": "11",
       "do": "Press **Refresh the list**, the button under **Clothing**",
       "expect": "The log says \"V (... body) wears N item(s)\" at once"
      },
      {
       "n": "12",
       "do": "Tell Claude; Claude reads the log",
       "expect": "Nothing to look for"
      }
     ],
     "report": "Pass or fail for each step, then Claude reads the log.",
     "source": "EDGEmat docs/testing.md, \"Wardrobe Designer: window fixes\""
    },
    {
     "name": "Wardrobe Designer: Reshape and keys (in game)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EM2",
     "cost": "nothing for the steps that are left",
     "what": "A garment reshaped by words, put on V, and taken off again.",
     "needs": [
      "The same game session as the window fixes test"
     ],
     "before": "Run it after the window fixes test. Steps 9, 10 and 12 are left; step 7 of the window fixes test covers step 11.",
     "steps": [
      {
       "n": "1",
       "do": "With the game closed, make sure `EDGEmat_ReshapeCheck.archive` and `EDGEmat_GlowCheck.archive` are not in `<game>\\archive\\pc\\mod` (their hats would win over the app's). Start the game, load a save, **F10** › **REDNODE** tab › **Mod Manager** › Wardrobe Designer: allow its new permission (your Tripo key), then **Restart**",
       "expect": "While the app is not allowed a key yet, its window opens on **Wardrobe Designer: your keys** (in the window's usual place at the left): OpenAI and Tripo, each **Ready** or **Needed**, with **Set...** on a needed one and **Continue without them** at the bottom",
       "done": true
      },
      {
       "n": "2",
       "do": "Only if the window opened on **your keys**: on each **Needed** line press **Set...**: REDnode's Key request window asks; **Allow** (the keys are saved already). If both keys were allowed before (as after this step once), there are no Needed lines: the window opens on the main view, so check the main view and go on to step 3",
       "expect": "The line turns **Ready**. When both are, the window changes to the main view by itself, in the same place: **Patterns: GPT Image**, the refresh and key icons in the title bar, and a **Reshape** part with **Change its shape** and **Reshape**, **Change**, **Back**, **Make it**",
       "done": true
      },
      {
       "n": "3",
       "do": "Wait for \"V (... body) wears N item(s)\" in the app's log (the scrolling list at the bottom of the window, under the Reshape buttons), followed by one line per item. The line's end depends on Equipment-EX's outfit: **outfit off** (or Equipment-EX not installed), nothing more, and the items are the base slots'; **outfit on**, \"in Equipment-EX's outfit (the base slots it hides left out)\", and the items are the outfit's only (take one off in Equipment-EX's wardrobe, and within a few seconds its entry goes). Either way: the **Clothing** dropdown, under the status line, has one entry for each piece V visibly wears, named by its slot (**Head: ...**, **Outer torso: ...**). Put on the **Cowboy hat with hardened-leather band** (REDnode's Console: `addItem(\"Items.Hat_02_basic_01\")` if it is gone; through Equipment-EX with the outfit on, else in the inventory), open the inventory (**I**), **F10** until the window takes input, open **Clothing** and pick the hat. If it has a *, press **Restore** first",
       "expect": "The dropdown's entries match the log's item lines. The hat's entry appears within a few seconds of putting it on; the log lists the hat's materials",
       "done": true
      },
      {
       "n": "4",
       "do": "Press **Reshape**",
       "expect": "In a few seconds: \"Cowboy hat with hardened-leather band, as it is ... Make it puts it on V (about 60 Tripo credits)\". Both pictures show the hat from four sides (front and left above, back and right below), on a dark background like the window's",
       "done": true
      },
      {
       "n": "5",
       "do": "Type `make the brim twice as wide` in **Change its shape**, press **Change**",
       "expect": "About half a minute; the line says \"changed: \"make the brim twice as wide\"\" and the right picture shows the wider brim, one brim only. Click it: the window shows it larger, with **Back**; press **Back**",
       "done": true
      },
      {
       "n": "6",
       "do": "Press **Make it**",
       "expect": "It turns red: \"Sure? About 60 Tripo credits\", and the status line says to press again. Wait 10 s without pressing: it goes back to **Make it**",
       "done": true
      },
      {
       "n": "7",
       "do": "Press **Make it** twice",
       "expect": "The status counts Tripo's progress (\"making the model: 40%...\", then \"bringing it to the game's size\"), then \"Fitting it on V\", \"Packing and swapping it in\", \"Made and put on V in ...\". About 4 to 5 minutes. V and the inventory's preview wear the wide-brimmed hat; **Head** has a *",
       "done": true
      },
      {
       "n": "8",
       "do": "Close the inventory, photo mode: front, side, back. Screenshots",
       "expect": "The hat as in the Reshape check: one wide brim, on the head, the badge in front",
       "done": true
      },
      {
       "n": "9",
       "do": "Inventory, **Head**, **Restore**",
       "expect": "The game's hat again"
      },
      {
       "n": "10",
       "do": "In **Clothing**, pick the pants (**Legs ...: ...**), then press **Reshape**",
       "expect": "The pants drawn; the line says it can be changed in pictures but not made yet (\"it moves with 31 bones...\"); **Make it** stays off"
      },
      {
       "n": "11",
       "do": "Press the key icon in the title bar",
       "expect": "The window changes to **your keys**, both **Ready**, and **Continue** goes back to the main view, in the same place"
      },
      {
       "n": "12",
       "do": "Close the window with its close button, then load a save (the app reads V again after a load)",
       "expect": "It stays closed. Open it again from REDnode's launcher (**Wardrobe Designer**): it shows the main view. Then tell Claude, who reads the log"
      }
     ],
     "report": "Pass or fail for steps 9, 10 and 12.",
     "result": "Steps 1 to 8 were run on 2026-11-16. The faults they found were fixed on 2026-11-27.",
     "source": "EDGEmat docs/testing.md, \"Wardrobe Designer Reshape and keys\""
    },
    {
     "name": "Wardrobe Designer: install from the release zip",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "what": "The release zip works as a player gets it.",
     "needs": [
      "The release zip of Wardrobe Designer 0.1.0, made after the two tests above pass"
     ],
     "before": "Not ready to run until the two tests above pass.",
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
