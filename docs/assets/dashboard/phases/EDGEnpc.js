window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEnpc"] = {
 "checkedBy": "EDGEnpc session, 2027-01-01",
 "phases": {
  "CDc": {
   "summary": "The Wardrobe on the Character tab: every clothing item in the game, by slot, with the game's own picture and name. A click puts an item on the character.",
   "built": "On main, not released. All 13 steps of its editor test have passed.",
   "left": [],
   "links": [
    {
     "label": "The test",
     "url": "https://edgemodders.github.io/EDGEnpc/testing.html#cdc-the-wardrobe"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "CDc The Wardrobe, steps 12 and 13 (pointed-at slots, items, arrows and Female/Male readable in the REDnode HUD theme; the page stays put on a wardrobe pick with the doll open beside)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "cost": "nothing",
     "what": "A pointed-at button on the tab can be read, and the page stays put when clothes are picked.",
     "needs": [
      "EDGEnpc main b89f7a7 or newer",
      "REDcode with its game path set",
      "The REDnode HUD theme, for step 12"
     ],
     "before": "The EDGEnpc checkout in VS Code, `npm install` and `npm run build`, then F5 with **Run EDGEnpc (scratch Desk)**. A character on the Desk. The game need not run.",
     "steps": [
      {
       "n": 12,
       "do": "In the REDnode HUD theme, point at a slot, an item, an arrow in Body and Face, and Female or Male, whichever is not pressed (added 2026-12-28)",
       "expect": "Each turns to a yellow border and yellow words on a dark fill, easy to read; the pressed one of Female and Male keeps its yellow fill and dark words",
       "done": true
      },
      {
       "n": 13,
       "do": "With the doll open beside, so the tab is one column: scroll **Outer Torso**'s list down a few rows, then pick a jacket, three times (added 2026-12-28)",
       "expect": "The page doesn't move on any pick, and the list stays where it was",
       "done": true
      }
     ],
     "result": "Passed by EDGEweb's run on 2026-12-28 (6086fa2).",
     "source": "EDGEnpc docs/testing.md, \"CDc: The Wardrobe\", part B"
    }
   ]
  },
  "NP0": {
   "summary": "EDGEnpc as a tool of its own: its own repository, and four side bar views, Desk, Project, Library and Game Assets, with Filter in each and Search on the game's clothes.",
   "built": "On main, not released. All 12 steps of the views' test have passed.",
   "left": [
    "Left for the owner: connecting EDGEnpc to Claude Code (NP2)"
   ],
   "refs": [
    "NP2"
   ],
   "links": [
    {
     "label": "The test",
     "url": "https://edgemodders.github.io/EDGEnpc/testing.html#views-the-four-views-search-and-filter"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "Views: The four views, Search and Filter (Desk, Project, Library, Game Assets; Filter's funnel filled while on, a folded row stays folded, Search on the game's clothes, its magnifier filled while on)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "cost": "nothing",
     "what": "The four views list what they should, and Search and Filter work the same way as in every EDGE tool.",
     "needs": [
      "EDGEnpc main b89f7a7 or newer",
      "REDcode with its game path set",
      "A scratch REDcode project"
     ],
     "before": "The EDGEnpc checkout in VS Code, `npm install` and `npm run build`, then F5 with **Run EDGEnpc (scratch Desk)**, the scratch project open. Two characters on the Desk, Night owl and Ripperdoc, with Ripperdoc added to the project. The game need not run.",
     "steps": [
      {
       "n": 1,
       "do": "Open EDGEnpc's side bar (the person in brackets)",
       "expect": "Four views: Desk, Project, Library, Game Assets",
       "done": true
      },
      {
       "n": 2,
       "do": "Desk: **Filter...**, type `owl`",
       "expect": "Only Night owl; above the rows \"Filter: owl (1 of 2)\", in the header \"Filtered\"; the funnel is filled; one Clear button beside it",
       "done": true
      },
      {
       "n": 3,
       "do": "Desk: fold Night owl if it is open, then **Filter...** again and type `night`",
       "expect": "Night owl stays folded",
       "done": true
      },
      {
       "n": 4,
       "do": "Desk: **Clear the Filter**",
       "expect": "Both characters; the funnel is plain again",
       "done": true
      },
      {
       "n": 5,
       "do": "Desk: **Filter...**, type `zzz`",
       "expect": "\"Nothing passes the filter\"; Clear the Filter brings both back",
       "done": true
      },
      {
       "n": 6,
       "do": "Project: look, then click Ripperdoc",
       "expect": "Ripperdoc, its record `Character.<mod>_ripperdoc` beside it; the click shows its `.ent` in REDcode's Project view",
       "done": true
      },
      {
       "n": 7,
       "do": "Library: **Set Up the Library...** to a scratch folder, then Add to Library on Night owl",
       "expect": "Night owl in the Library view, in the folder picked, with its version",
       "done": true
      },
      {
       "n": 8,
       "do": "Game Assets: **Character creator presets**, **Female** (the first time: Read the game's character creator); click a preset and give a name",
       "expect": "The game's presets listed; a new character on the Desk from that preset, its Character tab open",
       "done": true
      },
      {
       "n": 9,
       "do": "Game Assets: **Search...**, type `leather jacket`",
       "expect": "Only Clothes, with the slots that hold a match open, the jackets listed; above the rows Search: \"leather jacket\" and how many clothes it found of how many (not \"1 of\"), in the header \"Searched\"",
       "done": true
      },
      {
       "n": 10,
       "do": "Game Assets: **Filter...** with the search on, type `bolero`; then change it to `aviator`; then **Clear the Filter**, then **Clear the Search**",
       "expect": "The search's hits narrowed to boleros; with `aviator` (the game's aviators are glasses, so no jacket has it) \"Nothing passes the filter\", not \"The search found nothing\"; clearing one keeps the other; then the whole tree",
       "done": true
      },
      {
       "n": 11,
       "do": "Game Assets: open **Clothes**, fold **Outer Torso**. **Filter...** `jacket`; fold **Outer Torso** again if it opened, then change the filter to `leather`; then **Clear the Filter**; then **Filter...** `bomber` (a new filter); then **Clear the Filter**",
       "expect": "Folded under `leather` (a fold made while filtering stays when the words change); folded after Clear; open under the new filter `bomber`, which finds jackets in it; folded again after its Clear (the owner's rule for every tool, 2026-12-25)",
       "done": true
      },
      {
       "n": 12,
       "do": "Game Assets: look at the magnifier, **Search...** `boots`, look again, click the magnifier, then **Clear the Search** (added 2026-12-28)",
       "expect": "Plain; filled, in the same place and size, while the search is on; the click asks again with `boots` in the box; plain after Clear. The command palette lists one Search for it, not \"Search... (on)\"",
       "done": true
      }
     ],
     "result": "Passed by EDGEweb's runs on 2026-12-28: steps 1 to 8 on 5868509, 9 to 12 on 6086fa2.",
     "source": "EDGEnpc docs/testing.md, \"Views: The four views, Search and Filter\""
    }
   ]
  },
  "NM": {
   "summary": "Clothes from mods: see what a clothing mod holds, piece by piece, then put its clothes on a character. From CyberTrim by ratstick, with the author's permission.",
   "built": "The first of three parts, on main, not released: Game Assets lists a clothing mod's pieces, slots, colors, sizes and the bodies they fit. The mod is only read.",
   "left": [
    "Left for the owner: their own look at a published clothing mod (NP3)",
    "Clothes from several mods in the Wardrobe, and an NPC that takes along only what it wears (agreed 2026-12-29, after the owner's tests)",
    "Trimming a mod, asked of EDGEdeck as its #22"
   ],
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEnpc/plan.html"
    },
    {
     "label": "The test",
     "url": "https://edgemodders.github.io/EDGEnpc/testing.html#nma-read-a-clothing-mod"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "NMa Read a clothing mod (Clothes from mods in Game Assets: a mod's pieces, colors and refits, a separate refit added, Filter and Search over them, off the list)",
     "status": "partly run",
     "ranBy": "script",
     "where": "in the editor",
     "cost": "nothing",
     "what": "A clothing mod added to Game Assets lists its pieces, colors and refits, and the mod itself is not changed.",
     "needs": [
      "EDGEnpc main b23435f or newer",
      "REDcode with its game path set",
      "For step 10, a clothing mod with refits"
     ],
     "before": "The EDGEnpc checkout in VS Code, `npm install` and `npm run build`. In `extensions/edgenpc`, `node scripts/mod-check.mjs --make <a new folder>` makes the small test mod there: **Check Clothes** (a folder and a .zip) and **Check Refit**. Then F5 with **Run EDGEnpc (scratch Desk)**. The game need not run.",
     "steps": [
      {
       "n": 1,
       "do": "Game Assets: open **Clothes from mods**, click **Add a clothing mod...**, **A folder**, pick **Check Clothes**",
       "expect": "A progress note, then \"Check Clothes has 4 pieces to wear\"; the mod in the list with \"4 pieces\"",
       "done": true
      },
      {
       "n": 2,
       "do": "Open **Check Clothes**, then **Check Boots**",
       "expect": "cmod hat (Head), cmod lost (Face), check bag (Outer Torso), Check Boots (Feet, 3 colors); under Check Boots its three colors with their records, \"Fits base_body\" and \"Fits ebb\"",
       "done": true
      },
      {
       "n": 3,
       "do": "Open **cmod lost**",
       "expect": "A note: its entity isn't listed by this mod",
       "done": true
      },
      {
       "n": 4,
       "do": "Right-click **Check Clothes**, **Add Its Refits...**, **A folder**, pick **Check Refit**",
       "expect": "\"Check Clothes now fits solo too\"; still one mod in the list; Check Boots has \"Fits solo\" too",
       "done": true
      },
      {
       "n": 5,
       "do": "**Filter...** `boots blue`; then **Clear the Filter**",
       "expect": "Only Clothes from mods, with Check Boots and its blue pair; the count above the rows; then everything again",
       "done": true
      },
      {
       "n": 6,
       "do": "**Search...** `check boots`; then **Clear the Search**",
       "expect": "Check Boots under Clothes from mods, beside any of the game's clothes that match",
       "done": true
      },
      {
       "n": 7,
       "do": "Right-click a color, **Copy Record Name**, paste it somewhere",
       "expect": "Such as `Items.cmod_boots_red`",
       "done": true
      },
      {
       "n": 8,
       "do": "The + on **Clothes from mods**, **A download**, pick **Check Clothes.zip**",
       "expect": "A second mod in the list, with the same 4 pieces; one row says \"folder in\", the other \".zip in\"",
       "done": true
      },
      {
       "n": 9,
       "do": "Right-click a mod, **Remove from This List**",
       "expect": "It goes; its files are still in the folder",
       "done": true
      },
      {
       "n": 10,
       "do": "With a clothing mod of your own that has refits: add it",
       "expect": "**Look:** are the pieces, the colors and the bodies what the mod's page says?"
      }
     ],
     "result": "Left for the owner: step 10, their own look at one of the two mods they downloaded; both read the same as CyberTrim shows them, 2026-12-30. Steps 1 to 9 passed by EDGEweb's run, 2026-12-29, on ca72919; 1, 2, 4 and 8 again on d4df72e, 2026-12-30. Step 2 again, and both mods added in VS Code, as expected, 2026-12-31, on 20a4348. The reader changed after that (b23435f): a script's run again is asked for.",
     "source": "EDGEnpc docs/testing.md, \"NMa: Read a clothing mod\"",
     "ref": "NP3"
    }
   ]
  },
  "ND": {
   "summary": "See the whole design, face, hair and clothes, as the running game draws it, with the view going to the part being changed.",
   "built": "On main, not released: the design built as an NPC and shown in the Shadow Box, and the views. Seen in the game by script 2026-12-30: the designs are right. Not yet used from the Character tab in the game.",
   "left": [
    "Left for the owner: the test from the Character tab, in the game (NP4)",
    "Live editing on a stand-in"
   ],
   "waitsOn": [
    "REDnode #80, for live editing"
   ],
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEnpc/plan.html"
    },
    {
     "label": "The test",
     "url": "https://edgemodders.github.io/EDGEnpc/testing.html#nd-see-in-game"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "ND See in Game, from the Character tab (See in Game, the view brought to what is changed, the mouse's view kept, a man, Esc noticed)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "NP4",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The game draws the whole design, and the view goes to what is changed.",
     "needs": [
      "EDGEnpc main 2378881 or later",
      "REDnode and the Shadow Box in the game",
      "The EDGEnpc session, which runs it with you"
     ],
     "before": "It puts `edgenpc_preview.archive` in the game's mod folder through REDnode while the game runs. A throwaway save loaded; a character with a hairstyle, eyes and nose changed and a jacket, trousers and boots on. The first time, REDnode asks in the game: press F10, then **Allow**.",
     "steps": [
      {
       "n": 1,
       "do": "In the Character tab, **See in Game**",
       "expect": "The status says it is building, then the Shadow Box opens. **Look:** the whole design from the front, face, hair and clothes as chosen, standing in an idle, breathing and blinking"
      },
      {
       "n": 2,
       "do": "In the tab, step **Nose** once",
       "expect": "The view goes to the face. **Look:** the face fills most of the picture and is not washed out by the lamp. The tab says the box shows the design before the change"
      },
      {
       "n": 3,
       "do": "Zoom with the mouse, then step **Nose** again",
       "expect": "The view stays where the mouse put it"
      },
      {
       "n": 4,
       "do": "**See in Game** again",
       "expect": "The new nose, from the same view"
      },
      {
       "n": 5,
       "do": "Change **Hairstyle**, then **Nails**, then open **Legs** and **Feet** in the Wardrobe",
       "expect": "The view goes to the head, the hands, the legs and the feet. **Look:** each part is in the middle of the picture"
      },
      {
       "n": 6,
       "do": "Put other trousers on, then **See in Game**",
       "expect": "Quicker than step 1; the new trousers; the face the same"
      },
      {
       "n": 7,
       "do": "**Whole body** under In the game",
       "expect": "The whole body again, the lamp as bright as in step 1"
      },
      {
       "n": 8,
       "do": "**Male**, then **See in Game**, then **Face**",
       "expect": "The man's design in the woman's place. **Look:** his face is in the middle of the picture"
      },
      {
       "n": 9,
       "do": "Esc in the game, then **Face**",
       "expect": "The tab says the character isn't in the Shadow Box any more"
      }
     ],
     "result": "Left for the owner: these 9 steps, not run yet. Part A, offline by Claude, passed 2026-12-31 (29 checks).",
     "source": "EDGEnpc docs/testing.md, \"ND: See in Game\""
    },
    {
     "name": "ND See in Game, what a script can run (the game's pictures of steps 1, 2 and 4 to 8, with archives built beforehand and REDnode's own tools; step 10, the game closed)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The game draws the design right, and the camera places and lamp levels fit each part.",
     "needs": [
      "The four archives the EDGEnpc session built 2026-12-30",
      "A test session the owner allowed in the game"
     ],
     "before": "A throwaway save loaded. Each archive is swapped in with REDnode's `archives_reload`, then shown with the Shadow Box's `show`, `look` and `light`.",
     "steps": [
      {
       "n": 1,
       "do": "The first design, whole body",
       "expect": "The whole design from the front, face, hair and clothes as chosen, standing in an idle, breathing and blinking"
      },
      {
       "n": 2,
       "do": "The view and lamp for the face",
       "expect": "The face fills most of the picture and is not washed out by the lamp"
      },
      {
       "n": 4,
       "do": "The design with another nose, the view left as it is",
       "expect": "The new nose, from the same view"
      },
      {
       "n": 5,
       "do": "The views for the head, hands, legs and feet",
       "expect": "Each part is in the middle of the picture"
      },
      {
       "n": 6,
       "do": "The design with other trousers",
       "expect": "The new trousers; the face the same"
      },
      {
       "n": 7,
       "do": "Whole body again",
       "expect": "The lamp as bright as in step 1"
      },
      {
       "n": 8,
       "do": "The man's design, whole, then his face",
       "expect": "The man in the woman's place; his face is in the middle of the picture"
      },
      {
       "n": 10,
       "do": "Close the game, then **See in Game**",
       "expect": "\"Start the game with REDnode and load a save to use the Shadow Box.\", at once, with nothing built"
      }
     ],
     "result": "Passed by EDGEweb's runs: steps 1, 2 and 4 to 8 in the game, 2026-12-30; step 10 with the game closed, 2026-12-31.",
     "source": "EDGEnpc docs/testing.md, \"ND: See in Game\""
    }
   ]
  }
 }
};
