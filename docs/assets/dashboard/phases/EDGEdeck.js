window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdeck"] = {
 "checkedBy": "EDGEdeck session, 2027-01-01 (M6 brought up to date: 45, 46, 47 and 49 passed, 48 left; M7 Linux and M8 Parts added)",
 "phases": {
  "M6": {
   "summary": "Setup, the part of EDGEdeck that gets a new player going: moving the library, getting the frameworks, and now requirements. Requirements means EDGEdeck knows which other mods a mod needs, says so in red on its row, and offers to get them.",
   "built": "Move library and Get the frameworks released in 0.29.0 (2026-10-26); Requirements released in 0.35.0 (2026-12-10), and the built frameworks that meet requirements in 0.36.0 (2026-12-11).",
   "left": [
    "Test 48, requirements with a free Nexus account: it waits on a free account to run it with (the owner's is Premium). Nothing else of the phase is open."
   ],
   "links": [
    {
     "label": "The tests in EDGEdeck's repo",
     "url": "https://edgemodders.github.io/EDGEdeck/testing.html"
    },
    {
     "label": "Design: Next (M6)",
     "url": "https://edgemodders.github.io/EDGEdeck/design.html"
    },
    {
     "label": "Checks runs (test builds)",
     "url": "https://github.com/Edgemodders/EDGEdeck/actions/workflows/checks.yml"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "45 Requirements of a framework, no sign-in",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A framework's own requirement is found and fetched from GitHub with no Nexus sign-in.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "Signed out of Nexus in EDGEdeck",
      "An empty scratch library, not your real one (see Before)"
     ],
     "before": "Run **Nexus: sign out** if you are signed in. Set `edgedeck.libraryPath` to a new, empty folder and reload the window. **Do not press Deploy or Run game while the scratch library is in use** (tests 45 to 48): it would take your real mods out of the game. Deploying again from your own library puts them back.",
     "steps": [
      {
       "n": "1",
       "do": "Run **Get the frameworks** with only ArchiveXL ticked",
       "expect": "ArchiveXL is in the library"
      },
      {
       "n": "2",
       "do": "Right-click ArchiveXL, **Check requirements**",
       "expect": "\"ArchiveXL needs a mod you don't have: RED4ext.\" with **Get it** and **Not now**. There is no Choose... for a single mod"
      },
      {
       "n": "3",
       "do": "Press **Get it**",
       "expect": "RED4ext is added from GitHub, switched on, and the message offers **Deploy now**: do not press it. No sign-in is asked for"
      },
      {
       "n": "4",
       "do": "**Check requirements** on ArchiveXL again",
       "expect": "\"ArchiveXL has everything it needs.\""
      },
      {
       "n": "5",
       "do": "Open `requirements.json` in the library folder",
       "expect": "It has the entries 4198 and 2380"
      }
     ],
     "after": "Keep the scratch library for tests 46 to 48. When they are done, set `edgedeck.libraryPath` back to your own library, reload, and sign in to Nexus again.",
     "report": "Pass or fail, with the step number and the message's words where it differed.",
     "result": "Run by script on 2026-12-02 by EDGEweb's session (a build of 33f6931, a scratch EDGEkit profile and library, a fake game folder, signed out): as expected. Get it added RED4ext 1.31.1, on, and the message offered Deploy now.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 45"
    },
    {
     "name": "46 'needs 1 mod', the Needs filter and the details",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A mod with something missing says so in red on its row, the page can be filtered to those mods, and a missing mod that is only switched off can be turned on from the message.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "Signed out of Nexus, with an empty scratch library"
     ],
     "before": "As test 45: signed out, and `edgedeck.libraryPath` set to another new, empty folder, then reload. Do not press Deploy or Run game.",
     "steps": [
      {
       "n": "1",
       "do": "**Get the frameworks** with only ArchiveXL and Codeware ticked, then reload the window",
       "expect": "Both rows say `needs 1 mod` in red, first in the status. The Mods view's icon is red too, even while the mod waits for a deploy"
      },
      {
       "n": "2",
       "do": "Open the EDGEdeck page",
       "expect": "The words `needs 1 mod` are a link, and **Needs mods 2** is a filter chip"
      },
      {
       "n": "3",
       "do": "Open ArchiveXL's details",
       "expect": "A Needs list with RED4ext, \"not in the library\""
      },
      {
       "n": "4",
       "do": "Get RED4ext with **Get the frameworks**, then turn it off. Press ArchiveXL's `needs 1 mod` link",
       "expect": "\"ArchiveXL needs RED4ext, which is in the library but off.\" with **Turn it on**"
      },
      {
       "n": "5",
       "do": "Press **Turn it on**",
       "expect": "RED4ext is on, and both rows lose the status"
      },
      {
       "n": "6",
       "do": "Turn RED4ext off again, pick the **Needs mods** chip on the page, then turn RED4ext on from ArchiveXL's link as in step 5",
       "expect": "When the last need is solved the table goes back to All within a few seconds, not an empty table"
      }
     ],
     "after": "Keep this library for test 49, step 4. Then as test 45: set `edgedeck.libraryPath` back and reload.",
     "report": "Pass or fail by step, and whether the red is easy to see in the Mods view.",
     "result": "Run by script on 2026-12-02 and, after three fixes, again on 2026-12-03 (a build of c28ac68): as expected. The red came on 2026-12-04, after those runs, so no script has seen it. Also seen: at the side bar's default width the status is cut off; the label's tooltip has it.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 46"
    },
    {
     "name": "47 Requirements from Nexus, Premium",
     "where": "in the editor, with your Nexus account",
     "status": "passed",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A mod downloaded from Nexus brings its requirements with it, without a click for each, on a Premium account.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "Signed in to Nexus with a Premium account",
      "EDGEdeck handling Nexus download links (Set up offers **Handle download links** when another program has them)",
      "A library without AMM's requirements: a new scratch library, as in test 45"
     ],
     "before": "Set `edgedeck.libraryPath` to a new, empty folder and reload. Do not press Deploy or Run game.",
     "steps": [
      {
       "n": "1",
       "do": "On AMM's Nexus page (https://www.nexusmods.com/cyberpunk2077/mods/790), press **Mod manager download**",
       "expect": "After the download: \"AMM - Appearance Menu Mod needs N mods you don't have: ...\" naming RED4ext, ArchiveXL, Codeware, Cyber Engine Tweaks and Appearance Runtime Plugin, less what the library has"
      },
      {
       "n": "2",
       "do": "Press **Choose...**",
       "expect": "They are listed, ticked: the frameworks \"from GitHub\", the plugin \"from Nexus\""
      },
      {
       "n": "3",
       "do": "Press **Get them**",
       "expect": "All of them download without another click, the frameworks from GitHub. One message lists what came in. Nothing is deployed"
      }
     ],
     "after": "Set `edgedeck.libraryPath` back to your own library and reload.",
     "report": "Which mods the message named, and whether any asked for a click.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 47"
    },
    {
     "name": "48 Requirements from Nexus, free account",
     "where": "in the editor, with a free Nexus account",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The same on a free account, where Nexus allows a download only from a button on its own page.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "A free Nexus account. The owner's account is Premium, so this needs a second account or a contributor",
      "EDGEdeck handling Nexus download links (it changes the PC's link handler)",
      "A new scratch library, as in test 45"
     ],
     "before": "Set `edgedeck.libraryPath` to a new, empty folder and reload. Do not press Deploy or Run game.",
     "steps": [
      {
       "n": "1",
       "do": "As test 47, step 1 to 3, on the free account",
       "expect": "The frameworks come from GitHub at once. Then a notification: \"Requirements: 1 of 1: Appearance Runtime Plugin. Press \"Mod manager download\" on the page that opened.\" and its Nexus file page opens"
      },
      {
       "n": "2",
       "do": "Press **Mod manager download** on that page",
       "expect": "The file comes in and the notification ends"
      },
      {
       "n": "3",
       "do": "Again with a mod that has two Nexus-only requirements. Press Cancel during the second",
       "expect": "The first stays in the library, and the message says which did not come in"
      },
      {
       "n": "4",
       "do": "With another program handling the links (for example after Vortex has started), start a requirements download",
       "expect": "A message says so and offers **Handle download links**"
      }
     ],
     "after": "Set `edgedeck.libraryPath` back to your own library and reload. If step 4 left Vortex with the links, take them back with **Handle download links** if you want EDGEdeck to keep them.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 48"
    },
    {
     "name": "49 Requirements from the command line and assistants",
     "where": "in a terminal and Claude Code",
     "status": "passed",
     "ranBy": "script",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The same answer from EDGEdeck's command line and from an assistant through EDGEdeck's server.",
     "needs": [
      "EDGEdeck's command line at 0.35.0: `npx -p @edgemodders/edgedeck-mcp edgedeck ...` once 0.35.0 is on npm; before that, `node bin/edgedeck.mjs ...` in EDGEdeck's repo after `npm run build`",
      "A new empty scratch folder for `--library`, and test 46's scratch library for step 4"
     ],
     "steps": [
      {
       "n": "1",
       "do": "Run `edgedeck requirements 790 --library <new empty folder>`, then the same with `--json`",
       "expect": "The tree of AMM's requirements, each \"not in the library\", with RED4ext under ArchiveXL and Codeware"
      },
      {
       "n": "2",
       "do": "Run `edgedeck requirements 10395` (NIGHT CITY ALIVE) with the same `--library`",
       "expect": "CET and RED4ext as Nexus mods, REDmod as outside Nexus, and Phantom Liberty by the game folder"
      },
      {
       "n": "3",
       "do": "Run it with a made-up id",
       "expect": "It says Nexus does not know it"
      },
      {
       "n": "4",
       "do": "Run step 1 with `--library` at test 46's scratch library (ArchiveXL, Codeware and RED4ext on). Then `edgedeck off` RED4ext there (its id from `edgedeck list`) and run it again",
       "expect": "The walk stops at a mod that is on: nothing under ArchiveXL and Codeware, and RED4ext shows only under mods that are not on. After the off: RED4ext shows as \"in the library, off\""
      },
      {
       "n": "5",
       "do": "In Claude Code, ask for AMM's requirements (`edgedeck_requirements`)",
       "expect": "The same tree; whether each mod is on, off or missing follows the library EDGEdeck's server reads, which is your own unless set otherwise"
      }
     ],
     "after": "Nothing to put back: the command line changes only the scratch libraries you name.",
     "report": "Pass or fail by step, and anything in the tree that looks wrong.",
     "result": "Run by script on 2026-12-02 by EDGEweb's session: as expected for 790, 10395 and a made-up id, with `--json` and through the server alike. Not exercised: an \"in the library, off\" line on the command line (step 4's second half, added 2026-12-04).",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 49"
    }
   ]
  },
  "M7": {
   "summary": "EDGEdeck on Linux, for players who run the game through Steam's Proton: the same library, deploy and undo, with no PowerShell and Linux's own folders. Step 1 gets EDGEdeck itself running; download links and REDbridge come after.",
   "built": "Begun on main after 0.37.1: the game's version read from Cyberpunk2077.exe in JavaScript (L4, 81de688; also about 2 s sooner on Windows), and one place for EDGEdeck's own folders with Linux's XDG folders (L2 begun, ccbc0a6).",
   "left": [
    "L1 a linux-x64 VSIX beside the Windows one",
    "L2 the rest of EDGEdeck's folders",
    "L3 finding the Steam game on Linux, Flatpak Steam included",
    "L5 is the game running",
    "L6 7-Zip on Linux",
    "L7 letter case: deploy into the game's existing folders",
    "L9 Run game through Steam's link",
    "L10 Vortex hidden on Linux",
    "L11 Connect an Assistant through sh",
    "The owner's test on the laptop with a test build; the stores only after it passes"
   ],
   "waitsOn": [
    "Nothing for step 1. REDbridge on Linux is REDbridge's session's and the owner's to decide (step 3)."
   ],
   "requests": [
    21
   ],
   "notes": "The owner's decisions of 2026-12-30: a test build for the laptop first; follow the letter case of the game's existing folders; REDbridge's route left to REDbridge; GOG and Epic only if asked.",
   "links": [
    {
     "label": "The Linux plan",
     "url": "https://edgemodders.github.io/EDGEdeck/linux-plan.html"
    }
   ],
   "updated": "2027-01-01"
  },
  "M8": {
   "summary": "Leave out parts of a mod: a clothing mod's pieces, colors and body refits the player doesn't want stay in the library but not in the game, which gets a smaller copy. A Parts... window with the sizes before and after, and Pick your bodies for many mods at once.",
   "built": "Not started. The plan was agreed by the owner as written on 2026-12-31 (ED18). EDGEnpc's reader gives the file lists it needs (EDGEnpc b23435f).",
   "left": [
    "P1 the reader, copied from EDGEnpc",
    "P2 EDGEdeck's own archive writer, and a trimmed mod tried in the game",
    "P3 the Parts... window",
    "P4 deploy with the trimmed copy",
    "P5 updates keep the choice",
    "P6 Pick your bodies",
    "P7 drag and drop on the page",
    "P8 replacers and separate archives"
   ],
   "waitsOn": [
    "M7's step 1 first (the owner's decision)."
   ],
   "requests": [
    22
   ],
   "refs": [
    "ED18"
   ],
   "notes": "Ported in part from CyberTrim by ratstick, with the author's permission; credited in the code.",
   "links": [
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEdeck/leave-out-plan.html"
    }
   ],
   "updated": "2027-01-01"
  }
 }
};
