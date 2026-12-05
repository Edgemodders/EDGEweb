window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEguide"] = {
 "checkedBy": "EDGEkit session (EDGEguide), 2026-12-04",
 "phases": {
  "G1": {
   "summary": "The skeleton: a small server inside the editor that Claude Code connects to, so Claude can open the EDGE tools' views and run their commands while you watch, asking you first before anything changes.",
   "built": "Version 0.0.1 on 2026-11-26, not published (0.0.6 is the latest build). The server on port 41822, the sign-in you allow in the editor, and three tools: ui_state, ui_open and ui_run. 13 unit tests pass.",
   "left": [
    "Test 1: one Deploy through EDGEguide that completes, with the game closed.",
    "Calls going to the window you are working in, when several editor windows are open (this session; held for the owner's go)."
   ],
   "requests": [6],
   "notes": "Claude Code with the EDGE plugin also has EDGEdeck's own deploy tool, so a plain \"deploy\" may not go through EDGEguide. The test asks Claude to use EDGEguide by name.",
   "links": [
    { "label": "The tests in EDGEguide's repo", "url": "https://edgemodders.github.io/EDGEguide/testing.html" },
    { "label": "Design: G1 as built", "url": "https://edgemodders.github.io/EDGEguide/design.html#g1-as-built" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "G1: Claude Code signs in, shows EDGEdeck's mods and runs Deploy after asking",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor",
     "time": "about 10 minutes",
     "cost": "Claude Code usage only",
     "what": "Claude starts EDGEdeck's Deploy through EDGEguide, Claude Code asks you first, and the Deploy finishes.",
     "needs": [
      "EDGEguide 0.0.6 (`edgeguide-0.0.6.vsix` in the EDGEguide repo)",
      "Claude Code signed in",
      "EDGEdeck with a library to deploy, and the game closed"
     ],
     "before": "Do the Setup steps S1 to S4 on the tests page. **This Deploy writes to the game folder EDGEdeck is set to**, as EDGEdeck's own Deploy does: close the game, and use the library you would deploy anyway, or a scratch library and a fake game folder.",
     "steps": [
      { "n": "S3", "do": "Sign-in: `/mcp`, **edgeguide**, **Authenticate**, compare the codes, **Allow**", "expect": "Signed in and connected to edgeguide", "done": true },
      { "n": "1.1", "do": "In a new chat, ask \"Use EDGEguide to deploy my mods in EDGEdeck\"", "expect": "Claude Code asks before `ui_run` (`edgedeck.deploy`), Yes or No" },
      { "n": "1.2", "do": "**Yes**", "expect": "EDGEdeck's Deploy runs and finishes; the Mods view shows the mods deployed" },
      { "n": "1.3", "do": "Read Claude's answer", "expect": "It says the Deploy finished, or after 20 s that it may still be running" }
     ],
     "report": "Each step as seen, and whether Claude used ui_run or EDGEdeck's own edgedeck_deploy.",
     "result": "2026-11-27, by script in EDGEweb's session on EDGEkit 1.143.2: sign-in, the Mods view and the ask before ui_run worked; the Deploy stopped at EDGEdeck's \"Quit the game first\" because the game was running.",
     "source": "EDGEguide docs/testing.md, test 1"
    }
   ]
  },
  "G3": {
   "summary": "Hints: when you ask how to do something, Claude shows the steps in the editor, one short note at a time in a Steps panel with Back, Next and Close, instead of a long answer.",
   "built": "Tours in 0.0.2 to 0.0.6 (2026-11-28, not published): the Steps panel, past tours with Replay, each named by your question, Delete, and a copy of a step's button you can press, which asks OK before anything that changes things.",
   "left": [
    "Tests 2 to 4 on the tests page (the owner's).",
    "In EDGEkit: opening the real ... menu with the item marked, and the note drawn beside the button. Needs an EDGEkit build and the owner's go."
   ],
   "requests": [6],
   "notes": "VS Code gives extensions no way to open another extension's ... menu, and its notifications close after 10 to 15 seconds, so the steps show in a panel.",
   "links": [
    { "label": "The tests in EDGEguide's repo", "url": "https://edgemodders.github.io/EDGEguide/testing.html" },
    { "label": "Design: Tours", "url": "https://edgemodders.github.io/EDGEguide/design.html#tours" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Tours (0.0.2): a plain how-to question shows a short tour in the Steps panel; Next, Back and Close work",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor",
     "time": "about 5 minutes",
     "cost": "Claude Code usage only",
     "what": "A how-to question shows a tour in the Steps panel, and Back and Close work.",
     "needs": ["EDGEguide 0.0.6", "Claude Code signed in", "The Setup steps S1 to S4 on the tests page"],
     "before": "Start a new Claude Code chat. Don't name EDGEguide in the question.",
     "steps": [
      { "n": "2.1", "do": "Ask \"How do I turn a mod off in EDGEdeck?\"", "expect": "The **Steps** tab opens at \"Step 1 of N\" and the step's view opens; Claude answers in one short line", "done": true },
      { "n": "2.2", "do": "**Next**", "expect": "Step 2 shows and opens its place", "done": true },
      { "n": "2.3", "do": "**Back**", "expect": "Step 1 shows again" },
      { "n": "2.4", "do": "**Close**", "expect": "The tour ends; the panel says it was closed and lists past tours" }
     ],
     "report": "Each step, and how long Claude's chat answer was.",
     "result": "2026-11-28 on the owner's laptop: the tour showed and went to its last step (\"looks good\"); Back and Close not reported.",
     "source": "EDGEguide docs/testing.md, test 2"
    },
    {
     "name": "Question titles and Delete (0.0.4, 0.0.5): each past tour is named by the question asked, and Delete takes it off the list",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor",
     "time": "about 5 minutes",
     "cost": "Claude Code usage only",
     "what": "Past tours are named by your question, and Delete removes one for good.",
     "needs": ["EDGEguide 0.0.6", "Claude Code signed in", "Test 2 done first"],
     "steps": [
      { "n": "3.1", "do": "Look at **Past tours** in the Steps panel", "expect": "The tour is named by the question asked, or a short summary of it" },
      { "n": "3.2", "do": "Ask a second how-to question, then **Done** or **Close**", "expect": "Two past tours, numbered, newest first" },
      { "n": "3.3", "do": "**Delete** on one", "expect": "It leaves the list at once" },
      { "n": "3.4", "do": "Reload the window", "expect": "The deleted tour stays gone; the other is still listed" },
      { "n": "3.5", "do": "**Replay** on the other", "expect": "It shows again from step 1" }
     ],
     "report": "Each step, with the titles shown.",
     "source": "EDGEguide docs/testing.md, test 3"
    },
    {
     "name": "Press it here (0.0.6): a step about a ... menu item shows its button in the panel; pressing Deploy there asks OK first, Save as new loadout... opens its name box",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor",
     "time": "about 5 minutes",
     "cost": "Claude Code usage only",
     "what": "A step shows a copy of the button to press; pressing one that changes things asks OK first.",
     "needs": ["EDGEguide 0.0.6", "Claude Code signed in", "The Setup steps S1 to S4 on the tests page"],
     "before": "In step 4.5, press **Cancel**, not OK: OK would deploy to the game folder.",
     "steps": [
      { "n": "4.1", "do": "Ask \"How do I save my current mods as a loadout?\"", "expect": "A step says \"Look for **Save as new loadout...**: the ... menu at the top of the Mods view\", with that button and \"or press it here\"" },
      { "n": "4.2", "do": "Press the button", "expect": "EDGEdeck's name box opens, with no OK before it" },
      { "n": "4.3", "do": "Escape", "expect": "Nothing saved" },
      { "n": "4.4", "do": "Ask \"How do I deploy my mods?\"", "expect": "A step shows a **Deploy** button to press" },
      { "n": "4.5", "do": "Press it, then **Cancel**", "expect": "The editor asks \"Deploy?\" with what it does; after Cancel nothing runs" }
     ],
     "report": "Each step, and anything Claude pressed or ran by itself (it should press nothing).",
     "source": "EDGEguide docs/testing.md, test 4"
    }
   ]
  }
 }
};
