window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdeck"] = {
 "checkedBy": "EDGEdeck session, 2026-12-04 (first pass by EDGEweb's session)",
 "phases": {
  "M6": {
   "summary": "Setup, the part of EDGEdeck that gets a new player going: moving the library, getting the frameworks, and now requirements. Requirements means EDGEdeck knows which other mods a mod needs, says so in red on its row, and offers to get them.",
   "built": "Move library and Get the frameworks are released (0.29.0, 2026-10-26). Requirements was built on 2026-12-02 and is on main for 0.35.0, with the fixes from the script runs and the owner's tests of 2026-12-03 and 12-04 (the red status, the filter going back to All, the loadout count, local dates). 0.35.0 is not released yet.",
   "left": [
    "The owner's hand tests 45 to 49. Tests 45, 46 and 49 were run by script and went as expected; they wait for the owner. 47 and 48 need a real Nexus account and have not been run.",
    "The release of 0.35.0. It waits on a fix to the owner's account, then the owner's go."
   ],
   "notes": "The hand tests need not wait for the release: a test build of main runs them now, as tests 32 and 33 were run on 2026-12-04. Take the `.vsix` from the latest **Checks** run on main (the run's Artifacts), or ask EDGEdeck's session for one, and install it with **Install from VSIX...**. After the release, the installed 0.35.0 does the same.",
   "links": [
    { "label": "The tests in EDGEdeck's repo", "url": "https://edgemodders.github.io/EDGEdeck/testing.html" },
    { "label": "Design: Next (M6)", "url": "https://edgemodders.github.io/EDGEdeck/design.html" },
    { "label": "Checks runs (test builds)", "url": "https://github.com/Edgemodders/EDGEdeck/actions/workflows/checks.yml" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "45 Requirements of a framework, no sign-in",
     "where": "in the editor",
     "status": "not run",
     "ranBy": "owner",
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
      { "n": "1", "do": "Run **Get the frameworks** with only ArchiveXL ticked", "expect": "ArchiveXL is in the library" },
      { "n": "2", "do": "Right-click ArchiveXL, **Check requirements**", "expect": "\"ArchiveXL needs a mod you don't have: RED4ext.\" with **Get it** and **Not now**. There is no Choose... for a single mod" },
      { "n": "3", "do": "Press **Get it**", "expect": "RED4ext is added from GitHub, switched on, and the message offers **Deploy now**: do not press it. No sign-in is asked for" },
      { "n": "4", "do": "**Check requirements** on ArchiveXL again", "expect": "\"ArchiveXL has everything it needs.\"" },
      { "n": "5", "do": "Open `requirements.json` in the library folder", "expect": "It has the entries 4198 and 2380" }
     ],
     "after": "Keep the scratch library for tests 46 to 48. When they are done, set `edgedeck.libraryPath` back to your own library, reload, and sign in to Nexus again.",
     "report": "Pass or fail, with the step number and the message's words where it differed.",
     "result": "Run by script on 2026-12-02 by EDGEweb's session (a build of 33f6931, a scratch EDGEkit profile and library, a fake game folder, signed out): as expected. Get it added RED4ext 1.31.1, on, and the message offered Deploy now.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 45"
    },
    {
     "name": "46 needs 1 mod, the Needs filter and the details",
     "where": "in the editor",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A mod with something missing says so in red on its row, the page can be filtered to those mods, and a missing mod that is only switched off can be turned on from the message.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "Signed out of Nexus, with an empty scratch library"
     ],
     "before": "As test 45: signed out, and `edgedeck.libraryPath` set to another new, empty folder, then reload. Do not press Deploy or Run game.",
     "steps": [
      { "n": "1", "do": "**Get the frameworks** with only ArchiveXL and Codeware ticked, then reload the window", "expect": "Both rows say `needs 1 mod` in red, first in the status. The Mods view's icon is red too, even while the mod waits for a deploy" },
      { "n": "2", "do": "Open the EDGEdeck page", "expect": "The words `needs 1 mod` are a link, and **Needs mods 2** is a filter chip" },
      { "n": "3", "do": "Open ArchiveXL's details", "expect": "A Needs list with RED4ext, \"not in the library\"" },
      { "n": "4", "do": "Get RED4ext with **Get the frameworks**, then turn it off. Press ArchiveXL's `needs 1 mod` link", "expect": "\"ArchiveXL needs RED4ext, which is in the library but off.\" with **Turn it on**" },
      { "n": "5", "do": "Press **Turn it on**", "expect": "RED4ext is on, and both rows lose the status" },
      { "n": "6", "do": "Turn RED4ext off again, pick the **Needs mods** chip on the page, then turn RED4ext on from ArchiveXL's link as in step 5", "expect": "When the last need is solved the table goes back to All within a few seconds, not an empty table" }
     ],
     "after": "Keep this library for test 49, step 4. Then as test 45: set `edgedeck.libraryPath` back and reload.",
     "report": "Pass or fail by step, and whether the red is easy to see in the Mods view.",
     "result": "Run by script on 2026-12-02 and, after three fixes, again on 2026-12-03 (a build of c28ac68): as expected. The red came on 2026-12-04, after those runs, so no script has seen it. Also seen: at the side bar's default width the status is cut off; the label's tooltip has it.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 46"
    },
    {
     "name": "47 Requirements from Nexus, Premium",
     "where": "in the editor, with your Nexus account",
     "status": "not run",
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
      { "n": "1", "do": "On AMM's Nexus page (https://www.nexusmods.com/cyberpunk2077/mods/790), press **Mod manager download**", "expect": "After the download: \"AMM - Appearance Menu Mod needs N mods you don't have: ...\" naming RED4ext, ArchiveXL, Codeware, Cyber Engine Tweaks and Appearance Runtime Plugin, less what the library has" },
      { "n": "2", "do": "Press **Choose...**", "expect": "They are listed, ticked: the frameworks \"from GitHub\", the plugin \"from Nexus\"" },
      { "n": "3", "do": "Press **Get them**", "expect": "All of them download without another click, the frameworks from GitHub. One message lists what came in. Nothing is deployed" }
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
      { "n": "1", "do": "As test 47, step 1 to 3, on the free account", "expect": "The frameworks come from GitHub at once. Then a notification: \"Requirements: 1 of 1: Appearance Runtime Plugin. Press \"Mod manager download\" on the page that opened.\" and its Nexus file page opens" },
      { "n": "2", "do": "Press **Mod manager download** on that page", "expect": "The file comes in and the notification ends" },
      { "n": "3", "do": "Again with a mod that has two Nexus-only requirements. Press Cancel during the second", "expect": "The first stays in the library, and the message says which did not come in" },
      { "n": "4", "do": "With another program handling the links (for example after Vortex has started), start a requirements download", "expect": "A message says so and offers **Handle download links**" }
     ],
     "after": "Set `edgedeck.libraryPath` back to your own library and reload. If step 4 left Vortex with the links, take them back with **Handle download links** if you want EDGEdeck to keep them.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 48"
    },
    {
     "name": "49 Requirements from the command line and assistants",
     "where": "in a terminal and Claude Code",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The same answer from EDGEdeck's command line and from an assistant through EDGEdeck's server.",
     "needs": [
      "EDGEdeck's command line at 0.35.0: `npx -p @edgemodders/edgedeck-mcp edgedeck ...` once 0.35.0 is on npm; before that, `node bin/edgedeck.mjs ...` in EDGEdeck's repo after `npm run build`",
      "A new empty scratch folder for `--library`, and test 46's scratch library for step 4"
     ],
     "steps": [
      { "n": "1", "do": "Run `edgedeck requirements 790 --library <new empty folder>`, then the same with `--json`", "expect": "The tree of AMM's requirements, each \"not in the library\", with RED4ext under ArchiveXL and Codeware" },
      { "n": "2", "do": "Run `edgedeck requirements 10395` (NIGHT CITY ALIVE) with the same `--library`", "expect": "CET and RED4ext as Nexus mods, REDmod as outside Nexus, and Phantom Liberty by the game folder" },
      { "n": "3", "do": "Run it with a made-up id", "expect": "It says Nexus does not know it" },
      { "n": "4", "do": "Run step 1 with `--library` at test 46's scratch library (ArchiveXL, Codeware and RED4ext on). Then `edgedeck off` RED4ext there (its id from `edgedeck list`) and run it again", "expect": "The walk stops at a mod that is on: nothing under ArchiveXL and Codeware, and RED4ext shows only under mods that are not on. After the off: RED4ext shows as \"in the library, off\"" },
      { "n": "5", "do": "In Claude Code, ask for AMM's requirements (`edgedeck_requirements`)", "expect": "The same tree; whether each mod is on, off or missing follows the library EDGEdeck's server reads, which is your own unless set otherwise" }
     ],
     "after": "Nothing to put back: the command line changes only the scratch libraries you name.",
     "report": "Pass or fail by step, and anything in the tree that looks wrong.",
     "result": "Run by script on 2026-12-02 by EDGEweb's session: as expected for 790, 10395 and a made-up id, with `--json` and through the server alike. Not exercised: an \"in the library, off\" line on the command line (step 4's second half, added 2026-12-04).",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 49"
    }
   ]
  }
 }
};
