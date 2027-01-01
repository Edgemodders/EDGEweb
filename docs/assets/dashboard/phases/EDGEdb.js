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
   "summary": "The web version's visualizations (graph, heatmap, explorer) in VS Code tabs, and MCP tools so an assistant can ask EDGEdb.",
   "built": "Not started. Waits for DB4's tests and the owner's go.",
   "left": [
    "The owner's go, after DB4's tests"
   ],
   "updated": "2027-01-01"
  }
 }
};
