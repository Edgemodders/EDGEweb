window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdeck"] = {
 "checkedBy": "first pass by EDGEweb's session from EDGEdeck's docs/testing.md at e8592c7, 2026-12-04; EDGEdeck's session has not checked it",
 "phases": {
  "M6": {
   "summary": "Setup, the part of EDGEdeck that gets a new player going: moving the library, getting the frameworks, and now requirements. Requirements means EDGEdeck knows which other mods a mod needs, says so in red on its row, and offers to get them.",
   "built": "Move library and Get frameworks are released. Requirements was built on 2026-12-02 and is on main, for 0.35.0, which is not released yet.",
   "left": [
    "The owner's hand tests 45 to 49. Tests 45, 46 and 49 were run by script on a scratch profile and went as expected; 47 and 48 need a real Nexus account and are the owner's.",
    "The release of 0.35.0. It waits on a fix to the owner's account, then the owner's go."
   ],
   "notes": "The hand tests are planned for after the release of 0.35.0, on the installed version. To run them before the release you need a test build from EDGEdeck's session.",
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
      "An empty library. Use a scratch library folder, not your real one"
     ],
     "steps": [
      { "n": "1", "do": "Run **Get the frameworks** with only ArchiveXL ticked", "expect": "ArchiveXL is in the library" },
      { "n": "2", "do": "Right-click ArchiveXL, **Check requirements**", "expect": "\"ArchiveXL needs a mod you don't have: RED4ext.\" with **Get it** and **Not now**. There is no Choose... for a single mod" },
      { "n": "3", "do": "Press **Get it**", "expect": "RED4ext is added from GitHub, switched on, and the message offers Deploy. No sign-in is asked for" },
      { "n": "4", "do": "**Check requirements** on ArchiveXL again", "expect": "\"ArchiveXL has everything it needs.\"" },
      { "n": "5", "do": "Open `requirements.json` in the library folder", "expect": "It has the entries 4198 and 2380" }
     ],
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
     "what": "A mod with something missing says so on its row, the page can be filtered to those mods, and a missing mod that is only switched off can be turned on from the message.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "Signed out of Nexus, with an empty scratch library"
     ],
     "steps": [
      { "n": "1", "do": "**Get the frameworks** with only ArchiveXL and Codeware ticked, then reload the window", "expect": "Both rows say `needs 1 mod` in red, first in the status. The Mods view's icon is red too, even while the mod waits for a deploy" },
      { "n": "2", "do": "Open the EDGEdeck page", "expect": "The words `needs 1 mod` are a link, and **Needs mods 2** is a filter chip" },
      { "n": "3", "do": "Open ArchiveXL's details", "expect": "A Needs list with RED4ext, \"not in the library\"" },
      { "n": "4", "do": "Get RED4ext with **Get the frameworks**, then turn it off. Press ArchiveXL's `needs 1 mod` link", "expect": "\"ArchiveXL needs RED4ext, which is in the library but off.\" with **Turn it on**" },
      { "n": "5", "do": "Press **Turn it on**", "expect": "RED4ext is on, and both rows lose the status" },
      { "n": "6", "do": "Repeat with the **Needs mods** filter on when the last need is solved", "expect": "The table goes back to All" }
     ],
     "result": "Run by script on 2026-12-02 and, after three fixes, again on 2026-12-03 (a build of c28ac68): as expected. Also seen: at the side bar's default width the status is cut off; the label's tooltip has it.",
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
      "A library without AMM's requirements. A scratch library is the simplest"
     ],
     "steps": [
      { "n": "1", "do": "On AMM's Nexus page (cyberpunk2077/mods/790), press **Mod manager download**", "expect": "After the download: \"AMM - Appearance Menu Mod needs N mods you don't have: ...\" naming RED4ext, ArchiveXL, Codeware, Cyber Engine Tweaks and Appearance Runtime Plugin, less what the library has" },
      { "n": "2", "do": "Press **Choose...**", "expect": "They are listed, ticked: the frameworks \"from GitHub\", the plugin \"from Nexus\"" },
      { "n": "3", "do": "Press **Get them**", "expect": "All of them download without another click, the frameworks from GitHub. One message lists what came in. Nothing is deployed" }
     ],
     "report": "Which mods the message named, and whether any asked for a click.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 47"
    },
    {
     "name": "48 Requirements from Nexus, free account",
     "where": "in the editor, with a free Nexus account",
     "status": "not run",
     "ranBy": "owner",
     "what": "The same on a free account, where Nexus allows a download only from a button on its own page.",
     "needs": [
      "EDGEdeck 0.35.0, or a test build of main",
      "A free Nexus account. The owner's account is Premium, so this needs a second account or a contributor",
      "EDGEdeck handling Nexus download links (it changes the PC's link handler)"
     ],
     "steps": [
      { "n": "1", "do": "As test 47, step 1 to 3, on the free account", "expect": "The frameworks come from GitHub at once. Then a notification: \"Requirements: 1 of 1: Appearance Runtime Plugin. Press \"Mod manager download\" on the page that opened.\" and its Nexus file page opens" },
      { "n": "2", "do": "Press **Mod manager download** on that page", "expect": "The file comes in and the notification ends" },
      { "n": "3", "do": "Again with a mod that has two Nexus-only requirements. Press Cancel during the second", "expect": "The first stays in the library, and the message says which did not come in" },
      { "n": "4", "do": "With another program handling the links, start a requirements download", "expect": "A message says so and offers **Handle download links**" }
     ],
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
      "EDGEdeck 0.35.0's command line, or a build of main",
      "A scratch library, named with `--library`"
     ],
     "steps": [
      { "n": "1", "do": "Run `edgedeck requirements 790`, then the same with `--json`", "expect": "The tree of AMM's requirements, each \"not in the library\", \"in the library, off\" or \"on\", with RED4ext under ArchiveXL and Codeware" },
      { "n": "2", "do": "Run `edgedeck requirements 10395` (NIGHT CITY ALIVE)", "expect": "CET and RED4ext as Nexus mods, REDmod as outside Nexus, and Phantom Liberty by the game folder" },
      { "n": "3", "do": "Run it with a made-up id", "expect": "It says Nexus does not know it" },
      { "n": "4", "do": "Turn ArchiveXL and Codeware on in the scratch library and run step 1 again", "expect": "The walk stops at a mod that is on, so RED4ext shows only under the mods that are not" },
      { "n": "5", "do": "In Claude Code, ask for AMM's requirements (`edgedeck_requirements`)", "expect": "The same tree" }
     ],
     "result": "Run by script on 2026-12-02 by EDGEweb's session: as expected for 790, 10395 and a made-up id, with `--json` and through the server alike. Not exercised: an \"in the library, off\" line on the command line.",
     "source": "EDGEdeck docs/testing.md, \"Waiting for a hand test\", test 49"
    }
   ]
  }
 }
};
