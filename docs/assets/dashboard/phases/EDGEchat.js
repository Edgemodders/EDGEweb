window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEchat"] = {
 "checkedBy": "EDGEchat session, 2026-12-04",
 "phases": {
  "P5": {
   "summary": "EDGEchat grows with the EDGE tools: each new tool's MCP server joins the plugin when the tool ships, so one install gives Claude Code all of them. The plugin also keeps each server at its newest safe version.",
   "built": "Released in 0.2.1 (2026-11-25): seven servers, rednode, redcode, edgedeck, edgemat, edgefab, edgehack and edgequest, with every test passed. On main for 0.2.3, not released: edgedeck-mcp 0.34.4, and the EDGEmodders wiki copied again into the `edge-tools` skill (with EDGEdir renamed EDGEdirector).",
   "left": [
    "The release of 0.2.3, when the owner asks, after the plugin's evals are run again (they cost about $11 of API calls).",
    "redcode-mcp 0.8.0: held at 0.7.0 until a release has REDcode#44's fix (game_start and game_stop ask first). It is fixed on REDcode's main and checked on a local build; it ships with REDcode's next full release.",
    "EDGEwave, EDGEdirector, EDGEmods and EDGEguide join as each one publishes its server. EDGEguide's part is its G4, after EDGEguide's G1 to G3."
   ],
   "waitsOn": [
    "REDcode: the redcode-mcp release with REDcode#44's fix",
    "The owner: EC4, and the go for 0.2.3"
   ],
   "refs": ["EC4"],
   "notes": "Every tool that changes the game or the game folder must make Claude Code ask before each call, through its server's flag, not through advice in its description. A server version that breaks this is not taken in.",
   "links": [
    { "label": "The tests in EDGEchat's repo", "url": "https://edgemodders.github.io/EDGEchat/testing.html" },
    { "label": "EDGEchat's design", "url": "https://edgemodders.github.io/EDGEchat/design.html" },
    { "label": "REDcode#44", "url": "https://github.com/Edgemodders/REDcode/issues/44" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Update from GitHub: the settings form after an update in VS Code",
     "where": "in the editor",
     "status": "partly run",
     "ranBy": "script",
     "ref": "EC4",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Whether Claude Code's settings form opens by itself when an update of the plugin adds a new option, in VS Code. In the terminal it does not: the update says nothing about the new option.",
     "needs": [
      "A scratch editor started with `CLAUDE_CONFIG_DIR` set to the scratch config below, not your own Claude Code",
      "The scratch config and marketplace EDGEchat's session made: `<scratch>\\upd\\config` and `<scratch>\\upd\\market`, where `<scratch>` is `%LOCALAPPDATA%\\Temp\\claude\\3448a9f6dc817875\\24aa8a86-9b5d-48db-b7c2-a9cb37b8fc3d\\scratchpad`",
      "Node.js, for the script in step 3"
     ],
     "before": "Use a separate program for the scratch editor (EDGEweb's nightly run used a trial EDGEkit on a scratch profile), so it does not join your open VS Code. Your own Claude Code and its `edge` 0.2.1 are not touched. If the scratch folder is gone (a reboot can clear it), ask EDGEchat's session to make it again.",
     "steps": [
      { "n": 1, "do": "Start the scratch editor with `CLAUDE_CONFIG_DIR` set to `<scratch>\\upd\\config`. Open the Claude Code panel and sign in (EC4).", "expect": "It asks how to log in, then shows the prompt box." },
      { "n": 2, "do": "Type `/plugins` and open the **Plugins** tab.", "expect": "`edge` 0.2.2 is installed." },
      { "n": 3, "do": "In a terminal: `node <scratch>\\upd-tools\\bump.cjs <scratch>\\upd\\market`", "expect": "The scratch plugin is version `0.2.3-test`, with one new optional option, `update_test`." },
      { "n": 4, "do": "In `/plugins`, update the marketplace `edgemodders`, then update `edge`. The dialog's exact buttons are not checked yet.", "expect": "`edge` 0.2.3-test." },
      { "n": 5, "do": "Watch the panel after the update.", "expect": "Either way is the finding: does a settings form open by itself for `update_test`? If not, the gear on the `edge` row lists `update_test`, not set." },
      { "n": 6, "do": "Close the scratch editor. In a normal terminal: `claude plugin list`.", "expect": "Your own `edge` is unchanged, 0.2.1." }
     ],
     "after": "Nothing to put back: the scratch config is not your own.",
     "report": "Step 5: whether the form opened by itself, or only from the gear. Any step that went otherwise, with its number.",
     "result": "The terminal half passed (2026-10-21, and again 2026-11-27 in the scratch config). The VS Code half stopped at step 1 on 2026-11-27: the scratch config is not signed in.",
     "source": "EDGEchat docs/testing.md, \"Update from GitHub\", the VS Code half's steps"
    }
   ]
  }
 }
};
