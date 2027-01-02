window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdb"] = {
 "checkedBy": "EDGEmods session, 2027-01-01",
 "phases": {
  "S0": {
   "summary": "The repository, its docs site and its brand, in the form of every EDGE tool.",
   "built": "Done 2026-12-24 (`Edgemodders/EDGEdb`, the docs site at edgemodders.github.io/EDGEdb).",
   "left": [],
   "links": [
    {
     "label": "The docs site",
     "url": "https://edgemodders.github.io/EDGEdb/"
    }
   ],
   "updated": "2027-01-01"
  },
  "DB1": {
   "summary": "The API: search the shipped game files (2.51), a file's uses and users, TweakDB records, scenes, quests and world sectors, read through a login that may only read.",
   "built": "Done 2026-12-24 at dc5b05c; checked against the full database on the PC on 2026-12-26. Automated tests against a sample database on the PC and on GitHub.",
   "left": [],
   "refs": [
    "GD1",
    "GD2"
   ],
   "links": [
    {
     "label": "The API",
     "url": "https://edgemodders.github.io/EDGEdb/api.html"
    }
   ],
   "updated": "2027-01-01"
  },
  "DB2": {
   "summary": "The sign-in: EDGEdb holds no accounts. nginx asks EDGEmods whether a visitor is signed in; VS Code gets a 15-minute pass through the EDGEmods extension.",
   "built": "Built 2026-12-24 (EDGEdb 1526399, EDGEmods bc4c3ad), the nginx part tested in a real nginx. Live on edgemods.ai since 2027-01-01, open to everyone signed in the same day (the owner: \"It can be visible to any logged in user now\").",
   "left": [
    "The owner's look at the pages signed in (GD7), below",
    "The sign-in from VS Code: the DB4 phase's test 2 (GD10)"
   ],
   "refs": [
    "GD3",
    "GD7",
    "GD10"
   ],
   "notes": "Who may open EDGEdb is EDGEmods' setting `EDGEMODS_EDGEDB_ACCESS` (admins, signed-in or off): signed-in since 2027-01-01.",
   "links": [
    {
     "label": "The design, the sign-in",
     "url": "https://edgemodders.github.io/EDGEdb/design.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "EDGEdb on edgemods.ai behind the sign-in, and the Database link (DB2, DB3)",
     "status": "partly run",
     "ranBy": "script",
     "ref": "GD7",
     "where": "in the browser, on https://edgemods.ai",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "Signed out, EDGEdb sends you to sign in; signed in with any account, Database is in the website's top row and its pages open with EDGEmods' own header.",
     "needs": [
      "Any EDGEmods account: GitHub, Google or email"
     ],
     "steps": [
      {
       "n": "1",
       "do": "Signed out, open https://edgemods.ai/edgedb/",
       "expect": "The sign-in page, and no **Database** in the top row of the home page",
       "done": true
      },
      {
       "n": "2",
       "do": "Sign in, then **Database** in the top row",
       "expect": "EDGEdb's first page, with the same header as every edgemods.ai page (**Database** lit, your account menu at the right), and under it the green **Database** bar, as Reviews has"
      },
      {
       "n": "3",
       "do": "Look at the overview's counts, the database map and the heatmap, then search for `katana` and open a file",
       "expect": "The counts of the 2.51 database, the map drawn at once, the heatmap, then results and the file's page"
      },
      {
       "n": "4",
       "do": "**Look:** do the pages read as part of EDGEmods and make sense to a modder?",
       "expect": "Yes or no, and what to change"
      }
     ],
     "result": "Step 1 checked by script on 2027-01-01: signed out, /edgedb/ answers 302 to the sign-in and the home page has no Database link."
    }
   ]
  },
  "DB3": {
   "summary": "On the server: the database, the API as a service, its read-only login, nginx, and the web pages (explorer, graph, heatmap, console).",
   "built": "Done 2027-01-01 by the server session with the owner's yes, on a server resized to 16 GB of memory; the family views warmed at start-up so the map opens at once.",
   "left": [],
   "refs": [
    "GD5",
    "GD8"
   ],
   "links": [
    {
     "label": "Install the database",
     "url": "https://edgemodders.github.io/EDGEdb/install-database.html"
    }
   ],
   "updated": "2027-01-01"
  },
  "DB4": {
   "summary": "The extension for VS Code and EDGEkit (`edgemodders.edgedb`): Search and Filter in the side bar by every tool's rules, a file's tab in words, signing in through the EDGEmods extension, its brand and its release workflow (Marketplace and Open VSX).",
   "built": "Built 2027-01-01 at EDGEdb 64cc4e4 with the owner's go; 9 automated tests against the real API on the sample database. Not released.",
   "left": [
    "Test 1 passed by EDGEweb's run; its six findings for the next round (EDGEdb's docs/testing.md)",
    "Test 2, the owner's, signed in on edgemods.ai (GD10), below",
    "The first release, with the owner's go"
   ],
   "refs": [
    "GD9",
    "GD10"
   ],
   "links": [
    {
     "label": "The extension",
     "url": "https://edgemodders.github.io/EDGEdb/extension.html"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEdb/testing.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The EDGEdb extension against a PC's own API: Search and Filter by every tool's rules, a file's tab in words, kept across a reload (DB4)",
     "status": "passed",
     "ranBy": "script",
     "result": "Passed by EDGEweb's run, all 9 steps (2026-12-31 on the PC's clock), with the VSIX of 64cc4e4 against the full copy. Step 3 filters on combat since. Six findings, none a fail, are in EDGEdb's docs/testing.md for DB4's next round.",
     "where": "in a scratch VS Code profile on the dev PC",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The side bar's Search and Filter, and a file's tab in words, with no sign-in.",
     "needs": [
      "VS Code 1.101 or newer, a scratch profile with the REDnode HUD theme for pictures",
      "A PC's own EDGEdb API with EDGEDB_LOCAL_ADMIN=1, on the full copy in Docker (edgedb-real, database edgedb_recovery)"
     ],
     "before": "In `E:\\Modding\\Cyberpunk 2077\\EDGEdb` at 64cc4e4: `npm ci`, `npm run package -w extension`, then `code --user-data-dir <scratch> --extensions-dir <scratch>/ext --install-extension extension/dist/edgedb-0.1.0.vsix`. Start the API as in docs/api.md, \"Run it on a PC\", with `EDGEDB_LOCAL_ADMIN=1`, and set `\"edgedb.url\": \"http://127.0.0.1:<its port>\"` in the scratch profile.",
     "steps": [
      {
       "n": "1",
       "do": "Open EDGEdb in the activity bar",
       "expect": "The view **Game files**, its two boxes (Search, Filter) unlit, the words \"Search EDGEdb for a file, a record, a scene, a quest or a place\"; the title bar has Search... and Filter..., and no Clear"
      },
      {
       "n": "2",
       "do": "**Search...**, type `katana`, Enter",
       "expect": "Results in groups, each row a name and what it is in words; the line `Search: \"katana\"`; \"N found\"; the magnifier filled; **Clear the Search** right of the funnel; the Search box lit"
      },
      {
       "n": "3",
       "do": "**Filter...**, type `combat`",
       "expect": "The rows narrow as you type; the line `Search: \"katana\" · Filter: \"combat\"`; \"Filter: n of the N found\"; the funnel filled, the one Clear now **Clear the Filter**; both boxes lit"
      },
      {
       "n": "4",
       "do": "**Filter...** again, change it to `zzqq`",
       "expect": "No rows, and \"The Filter \"zzqq\" hides every result of the Search. Clear the Filter to see them.\""
      },
      {
       "n": "5",
       "do": "**Clear the Filter**, then click a row under Files",
       "expect": "A tab with the file's name, its key, what it is in words, **Uses** and **Used by** lists, and **Raw values** folded"
      },
      {
       "n": "6",
       "do": "In the file's tab, click a file under **Uses**",
       "expect": "That file opens in a tab of its own"
      },
      {
       "n": "7",
       "do": "Open **Raw values**",
       "expect": "Tables of the key's rows (names, copies, references)"
      },
      {
       "n": "8",
       "do": "**Developer: Reload Window**",
       "expect": "The Search and the Filter are as before, and the results come back"
      },
      {
       "n": "9",
       "do": "**Search...** for `zzqqxx`",
       "expect": "\"Nothing in EDGEdb matches the Search \"zzqqxx\". Try other words, or Clear the Search.\""
      }
     ],
     "report": "The step that went otherwise, with a picture in the HUD theme.",
     "source": "EDGEdb docs/testing.md, test 1"
    },
    {
     "name": "The EDGEdb extension signed in on edgemods.ai through the EDGEmods extension: VS Code asks once, then the live database (DB4)",
     "status": "not run",
     "ranBy": null,
     "ref": "GD10",
     "where": "in VS Code, with the owner's own account",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "The sign-in through EDGEmods and the live database.",
     "needs": [
      "The EDGEmods extension (0.1.1 or newer from main) signed in to https://edgemods.ai",
      "The EDGEdb extension's build in the same VS Code, with edgedb.url empty"
     ],
     "steps": [
      {
       "n": "1",
       "do": "Open EDGEdb in the activity bar and **Search...** for `katana`",
       "expect": "VS Code asks once whether EDGEdb may use your EDGEmods sign-in; after **Allow**, the results from edgemods.ai"
      },
      {
       "n": "2",
       "do": "Open a file from the results",
       "expect": "Its tab, as in test 1 step 5, with nothing asked again"
      },
      {
       "n": "3",
       "do": "**Look:** are the words for a file plain enough to tell what it is and what it is for?",
       "expect": "Yes or no, and what to change"
      }
     ],
     "report": "The step that went otherwise, and the **EDGEdb** output channel's lines.",
     "source": "EDGEdb docs/testing.md, test 2"
    }
   ]
  },
  "DB5": {
   "summary": "The web version's visualizations (graph, heatmap, explorer) in VS Code tabs, with every game path in them a link to its tool (the owner's example: a file's Known names opening REDcode's 3D view), and MCP tools so an assistant can ask EDGEdb.",
   "built": "First half built 2027-01-01 with the owner's go: the explorer, map, heatmap and docs in one VS Code tab, the same files as the website's, through a bridge that passes their calls to the extension (the pass never enters the page) and keeps their links in the tab; every plain game path is a link to its tool. 19 core tests; checked in headless Chrome against a PC's API on the full copy.",
   "left": [
    "Test 4 passed by EDGEweb's script on 2027-01-01, below",
    "Test 5, partly run by EDGEweb's script on 2027-01-01 (steps 1 to 3, steps 4 to 6 over stdio without an assistant, step 7's last part): an assistant's own use and step 7's sign-in are the owner's (GD11). The MCP server, built 2027-01-01 (9dd9a07) with the owner's go: five tools, Connect an Assistant, and a broker on 127.0.0.1 through which the server asks the extension, so the pass never leaves VS Code"
   ],
   "refs": [
    "GD11"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEdb/testing.html#4-the-websites-pages-in-a-tab"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The website's pages in a VS Code tab (explorer, map, heatmap, docs), their game paths as links to the tools, links kept in the tab (DB5, first half)",
     "status": "passed",
     "ranBy": "script",
     "result": "Passed by EDGEweb's script on 2027-01-01 on d0ada39, all ten steps. Three small points changed since (798095c): step 6's button reads Explorer ↗ on the map, so the step says so; a page opened in the tab now starts at its top (the docs had opened at the explorer's scroll); Key JSON opens read-only (it was an Untitled file that asked about saving).",
     "where": "in a scratch VS Code profile on the dev PC",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The website's pages in a tab, the same pictures as on edgemods.ai/edgedb, with their game paths opening in the tools.",
     "needs": [
      "Test 3's profile, with the extension's build from EDGEdb main (d0ada39 or later)"
     ],
     "steps": [
      { "n": "1", "do": "Open `prx8.mesh`'s tab, then **Open in the Explorer**", "expect": "A tab **EDGEdb Explorer** with the file's page as on the website: no EDGEmods header row, the green **DATABASE** bar, the numbers filled in" },
      { "n": "2", "do": "Click the game path under the name", "expect": "REDcode's 3D view of `prx8.mesh`" },
      { "n": "3", "do": "In **Known names**, right-click a path", "expect": "**Open in Its Tool** and **Open In...**" },
      { "n": "4", "do": "**Files** in the Database bar, search `judy` in the page's search box", "expect": "The results in the same tab" },
      { "n": "5", "do": "**Graph** in the Database bar", "expect": "The same tab, now **EDGEdb Map**, drawing the families" },
      { "n": "6", "do": "Click a family, then **Explorer ↗** on a file in its panel", "expect": "The Explorer at that file's page, in the same tab" },
      { "n": "7", "do": "On a file's page, **Key JSON**", "expect": "The answer as JSON in a read-only editor beside the tab; closing it asks nothing" },
      { "n": "8", "do": "The view's **...** menu, **Open the Heatmap**, then click a table", "expect": "The heatmap, then that table's page in the Explorer" },
      { "n": "9", "do": "**Open the Docs**, a word in its search, Enter", "expect": "The docs at their top, then the Explorer's search with that word" },
      { "n": "10", "do": "The footer's **EDGEMODDERS.AI**", "expect": "VS Code asks to open https://edgemodders.ai in the browser" }
     ],
     "report": "The step that went otherwise, with a picture in the HUD theme, and the EDGEdb output channel's lines.",
     "source": "EDGEdb docs/testing.md, test 4"
    }
   ]
  },
  "DB6": {
   "summary": "A game file opens in the EDGE tool made for it, else in REDcode: a .mesh in REDcode's 3D view, a material setup in EDGEmat, a sound or voice line in EDGEwave, an animation in EDGEanim, an effect in EDGEfx, a quest or scene in EDGEquest, anything else in REDcode's CR2W editor. The tools say what they open in their own package.json (REDcode's edgemodders.opens contract).",
   "built": "DB6a built 2027-01-01 with the owner's go: a file's tab has its game path as a link, Open in ... and Open In...; a right-click on a file opens its tools; a record goes to REDcode's Open In...; a missing tool is offered as a link. 15 core tests. DB6b's requests filed the same day: REDcode#70 (the contract's files entries), EDGEmat#39, EDGEwave#20, EDGEfx#3, EDGEquest#15, EDGEfab#16, EDGEhack#8.",
   "left": [
    "Test 3 passed by EDGEweb's runs on 2027-01-01, below",
    "The tools' own declarations (DB6b), each tool's to do; EDGEdb works without them",
    "DB6c built and live 2027-01-01 (c3107aa): test 6, steps 1 to 4 for EDGEweb's script, 5 to 8 the owner's (GD12)"
   ],
   "refs": [
    "GD12"
   ],
   "links": [
    {
     "label": "Open in a tool",
     "url": "https://edgemodders.github.io/EDGEdb/open-in-tools.html"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEdb/testing.html#3-a-game-file-in-its-tool"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "A game file in its tool from the EDGEdb extension: the side bar's right-click, a file's tab (its path as a link, Open in ..., Open In...), a record through REDcode, and the words without REDcode (DB6a)",
     "status": "passed",
     "ranBy": "script",
     "result": "Passed by EDGEweb's runs on 2027-01-01: steps 1 to 3, 6, 7, 8 and 10 on d0ada39 and 9dd9a07; step 5 (REDcode's CR2W editor only brought the 3D view's tab forward) and step 9 (a list of one) went otherwise and changed at 798095c, with step 4; steps 4, 5 and 9 then passed again on 798095c. Also found and folded: embedded copies listed as extra rows of one path (a search for prx8 now gives 15 rows, no path twice).",
     "where": "in a scratch VS Code profile on the dev PC",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A file opening in REDcode or the EDGE tool made for it, from the side bar and from a file's tab.",
     "needs": [
      "As test 1: a scratch profile in the HUD theme, the extension's build from EDGEdb main, edgedb.url at a PC's own EDGEdb API on the full copy",
      "In the same profile: REDcode with its game folder set, EDGEmat, EDGEwave and EDGEanim; not EDGEfab"
     ],
     "steps": [
      { "n": "1", "do": "**Search...** for `prx8`, then right-click the row `prx8.mesh`", "expect": "A menu with **Open in Its Tool** and **Open In...** only" },
      { "n": "2", "do": "**Open in Its Tool**", "expect": "REDcode's 3D view of `prx8.mesh` opens in a tab" },
      { "n": "3", "do": "Click the row", "expect": "The file's tab, with its game path in cyan under the name, then **Open in REDcode (3D view)** and **Open In...**" },
      { "n": "4", "do": "**Open In...**", "expect": "REDcode (3D view), EDGEmat, then **Get EDGEfab...**; no REDcode (CR2W editor), since the 3D view is that editor's tab" },
      { "n": "5", "do": "In REDcode's 3D view, press **Tree**", "expect": "The file's tree, read-only" },
      { "n": "6", "do": "Click the game path under the name", "expect": "REDcode's 3D view again" },
      { "n": "7", "do": "In **Uses**, right-click a `.mi` or `.mt` file, then **Open in Its Tool**", "expect": "REDcode's CR2W editor on that file" },
      { "n": "8", "do": "**Search...** `judy_q`, right-click a `.wem` row, **Open in Its Tool**", "expect": "EDGEwave opens the sound" },
      { "n": "9", "do": "**Search...** `Preset_Katana`, click the row under **TweakDB records**", "expect": "REDcode's record page at once, with no list first (Open In... only when another tool claims records)" },
      { "n": "10", "do": "Disable REDcode and EDGEmat, reload, open `prx8.mesh`'s tab", "expect": "\"Opening game files needs REDcode...\" with **Get REDcode**, which opens REDcode's page" }
     ],
     "report": "The step that went otherwise, with a picture in the HUD theme, and the EDGEdb output channel's lines.",
     "source": "EDGEdb docs/testing.md, test 3"
    },
    {
     "name": "Open a page's file in its tool: Open in <tool> on the pages in VS Code's tab, and Open in VS Code or EDGEkit on edgemods.ai (DB6c)",
     "status": "partly run",
     "ranBy": "script",
     "result": "Steps 1 to 4 passed by EDGEweb's run on 2027-01-02 on c3107aa: the sector in REDcode's sector view, the mesh with REDcode (3D view), EDGEmat and Get EDGEfab, the record on REDcode's record page. Two looks mended since (the Stock buttons' line; Console's row in the Database bar at 1083px). Steps 5 to 8 are the owner's (GD12).",
     "ref": "GD12",
     "where": "in a scratch VS Code profile on the dev PC (steps 1 to 4), then edgemods.ai in the owner's browser (steps 5 to 8)",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A file's page opens the file in the EDGE tool that edits it, in VS Code's tab and from the website.",
     "needs": [
      "The EDGEdb and EDGEmods extensions from main (c3107aa or later), REDcode with its game folder, EDGEmat",
      "For steps 5 to 7: signed in on edgemods.ai, and EDGEkit with the same extensions for step 7"
     ],
     "steps": [
      { "n": "1", "do": "**Open the Explorer** (the browser button in EDGEdb's title bar), search `always_loaded`, open the world sector `always_loaded_0.streamingsector`", "expect": "**Open in REDcode (sector view)** first in the buttons under the key" },
      { "n": "2", "do": "Press it", "expect": "REDcode's sector view of it" },
      { "n": "3", "do": "Open `prx8.mesh`'s file page", "expect": "**Open in REDcode (3D view)** and **Open In...**, which lists EDGEmat too" },
      { "n": "4", "do": "Open a record's page (search `Preset_Katana`)", "expect": "**Open in REDcode**, which opens REDcode's record page" },
      { "n": "5", "do": "On edgemods.ai, signed in, **Database**, the same world sector", "expect": "**Open in VS Code** and **Open in EDGEkit** first in its buttons" },
      { "n": "6", "do": "**Open in VS Code**", "expect": "The browser asks to open VS Code; then REDcode's sector view of it" },
      { "n": "7", "do": "**Open in EDGEkit**", "expect": "The same in EDGEkit" },
      { "n": "8", "do": "**Look:** is it clear which button opens the file and which the dossier?", "expect": "Yes or no, and what to change" }
     ],
     "report": "The step that went otherwise, and the EDGEdb output channel's lines (a link shows as \"Link: /open ...\").",
     "source": "EDGEdb docs/testing.md, test 6"
    }
   ]
  }
 }
};
