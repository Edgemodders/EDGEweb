window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEnpc"] = {
 "checkedBy": "EDGEnpc session, 2026-12-28",
 "phases": {
  "CDc": {
   "summary": "The Wardrobe on the Character tab: every clothing item in the game, by slot, with the game's own picture and name. A click puts an item on the character.",
   "built": "On main, not released. Steps 1 to 11 of its editor test have passed.",
   "left": [
    "Steps 12 and 13 of the editor test, for two faults found on 2026-12-28 and fixed the same day"
   ],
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
     "status": "not run",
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
       "expect": "Each turns to a yellow border and yellow words on a dark fill, easy to read; the pressed one of Female and Male keeps its yellow fill and dark words"
      },
      {
       "n": 13,
       "do": "With the doll open beside, so the tab is one column: scroll **Outer Torso**'s list down a few rows, then pick a jacket, three times (added 2026-12-28)",
       "expect": "The page doesn't move on any pick, and the list stays where it was"
      }
     ],
     "result": "Measured offline in headless Chrome on 2026-12-28: every pointed-at button readable, the page unmoved. Not yet run in VS Code.",
     "source": "EDGEnpc docs/testing.md, \"CDc: The Wardrobe\", part B"
    }
   ]
  },
  "NP0": {
   "summary": "EDGEnpc as a tool of its own: its own repository, and four side bar views, Desk, Project, Library and Game Assets, with Filter in each and Search on the game's clothes.",
   "built": "On main, not released.",
   "left": [
    "Steps 9 to 12 of the views' test: 9 to 11 again after their fix, 12 new",
    "NP2, connecting EDGEnpc to Claude Code, which is the owner's"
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
     "status": "partly run",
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
       "expect": "Only Clothes, with the slots that hold a match open, the jackets listed; above the rows Search: \"leather jacket\" and how many clothes it found of how many (not \"1 of\"), in the header \"Searched\""
      },
      {
       "n": 10,
       "do": "Game Assets: **Filter...** with the search on, type `bolero`; then change it to `aviator`; then **Clear the Filter**, then **Clear the Search**",
       "expect": "The search's hits narrowed to boleros; with `aviator` (the game's aviators are glasses, so no jacket has it) \"Nothing passes the filter\", not \"The search found nothing\"; clearing one keeps the other; then the whole tree"
      },
      {
       "n": 11,
       "do": "Game Assets: open **Clothes**, fold **Outer Torso**. **Filter...** `jacket`; fold **Outer Torso** again if it opened, then change the filter to `leather`; then **Clear the Filter**; then **Filter...** `bomber` (a new filter); then **Clear the Filter**",
       "expect": "Folded under `leather` (a fold made while filtering stays when the words change); folded after Clear; open under the new filter `bomber`, which finds jackets in it; folded again after its Clear (the owner's rule for every tool, 2026-12-25)"
      },
      {
       "n": 12,
       "do": "Game Assets: look at the magnifier, **Search...** `boots`, look again, click the magnifier, then **Clear the Search** (added 2026-12-28)",
       "expect": "Plain; filled, in the same place and size, while the search is on; the click asks again with `boots` in the box; plain after Clear. The command palette lists one Search for it, not \"Search... (on)\""
      }
     ],
     "result": "Steps 1 to 8 passed by EDGEweb's run on 2026-12-28 (5868509). Steps 9 to 11 did not and are fixed. Step 12 is new.",
     "source": "EDGEnpc docs/testing.md, \"Views: The four views, Search and Filter\""
    }
   ]
  }
 }
};
