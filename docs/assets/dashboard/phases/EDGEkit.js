window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEkit"] = {
 "checkedBy": "EDGEkit session, 2026-12-28",
 "phases": {
  "R0": {
   "summary": "EDGEkit as a server: the same editor, with every EDGE tool, opened in a web browser on this PC. The first step of Remote control, which later reaches it from another device.",
   "built": "On the remote branch, not merged and not released (2026-12-19): tools/build.ps1 -Server, the Release workflow's server box (build only), the server's own settings and webviews. About 106 MB zipped.",
   "left": [
    "The player's real library and game, REDcode with REDbridge, a browser other than Chrome, and Claude Code in the browser",
    "These come with R1's hand test from another device, which waits on the remote.edgemodders.ai address and its connecting page"
   ],
   "waitsOn": [
    "The owner: the DNS record for remote.edgemodders.ai",
    "EDGEweb: the connecting page on remote.edgemodders.ai"
   ],
   "requests": [10],
   "notes": "The server listens on 127.0.0.1 only, with a token of its own at each start; the webviews come from a second address, so a page cannot take the token.",
   "links": [
    { "label": "Design: R0 as built (remote branch)", "url": "https://github.com/Edgemodders/EDGEkit/blob/remote/docs/design.md#r0-as-built" }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "R0: the server in a browser on this PC",
     "status": "passed",
     "ranBy": "script",
     "where": "in a headless Chrome on this PC",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "The server build starts on scratch folders and a browser gets the whole editor, with the EDGE tools, and nothing without the token.",
     "needs": ["The server build of the remote branch (Release workflow, server box)", "tools/server-test.mjs on the remote branch"],
     "before": "Build the server; the test makes its own scratch folders.",
     "steps": [
      { "n": "1", "do": "Open the server's address with its token", "expect": "EDGEkit's name, in the REDnode HUD theme", "done": true },
      { "n": "2", "do": "Open the scratch folder", "expect": "It opens in the browser", "done": true },
      { "n": "3", "do": "Look at the activity bar", "expect": "The nine EDGE tools", "done": true },
      { "n": "4", "do": "Open EDGEdeck's page", "expect": "The library copied from the desktop settings", "done": true },
      { "n": "5", "do": "Look for Copilot", "expect": "None", "done": true },
      { "n": "6", "do": "Read the extension host's log", "expect": "Every extension started", "done": true },
      { "n": "7", "do": "Watch the network", "expect": "No request to Microsoft's servers", "done": true },
      { "n": "8", "do": "Open the address without the token", "expect": "Nothing is served", "done": true }
     ],
     "result": "13 of 13 checks on 2026-12-19, by script on scratch folders",
     "source": "EDGEkit's design on the remote branch, R0 as built"
    }
   ]
  }
 }
};
