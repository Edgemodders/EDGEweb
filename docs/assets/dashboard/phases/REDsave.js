window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["REDsave"] = {
 "checkedBy": "REDnode session (Claude), 2026-12-04",
 "phases": {
  "S5": {
   "summary": "Two additions chosen by the owner on 2026-12-04. **Clear Old Saves** moves all but the newest saves of each playthrough out of the game's Load Game list into a loadout, so the list is short again. And an AI assistant such as Claude Code can find, move, swap and clear saves through REDsave's tools, asking the player before anything moves.",
   "built": "Built on main in REDsave 0.2.0 on 2026-12-04 (fb39de8), not released. A test build is in the repo folder: `E:\\Modding\\Cyberpunk 2077\\REDsave\\redsave-0.2.0.vsix`.",
   "left": [
    "The owner's hand test, S5 Assistants and old saves.",
    "Then the release of 0.2.0 (issues #1 and #2, which it needed, were done on 2026-12-04).",
    "After it passes: a request to EDGEchat to add REDsave to the EDGE plugin, so Claude Code sees its tools with no pasted command."
   ],
   "notes": "Clearing old **autosaves** was the first idea, but the game keeps at most 20 autosaves and 10 quick saves itself; the dev PC's 926 manual saves are what fill the list, so Clear Old Saves covers every kind. Point of no return and end game saves always stay. Nothing is ever deleted.",
   "links": [
    {
     "label": "Design: Assistants and old saves (S5)",
     "url": "https://edgemodders.github.io/REDsave/design.html"
    },
    {
     "label": "Player guide",
     "url": "https://edgemodders.github.io/REDsave/guide.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "S5 Assistants and old saves",
     "where": "in the editor and a terminal",
     "status": "not run",
     "ranBy": "owner",
     "time": "about 15 minutes",
     "cost": "nothing (Claude Code's own use of your plan)",
     "what": "Clear Old Saves in VS Code, then Claude Code finding, clearing, undoing and swapping saves through REDsave's tools, all on the test copy of saves.",
     "needs": [
      "REDsave 0.2.0: `E:\\Modding\\Cyberpunk 2077\\REDsave\\redsave-0.2.0.vsix`, installed over 0.1.1 (Extensions view, **...**, **Install from VSIX...**)",
      "The test copy of saves: `C:\\Users\\VYRAL\\Saved Games\\REDsave-test\\saves` (14 saves, Dogtown run in the game) and its library `C:\\Users\\VYRAL\\Saved Games\\REDsave-test\\library` (Saved on 2026-11-04 with 46)",
      "Claude Code in a terminal",
      "The game closed"
     ],
     "before": "In VS Code's settings (Ctrl+,, the **User** tab, not Workspace) set **REDsave: Saves Path** to `C:\\Users\\VYRAL\\Saved Games\\REDsave-test\\saves` and **REDsave: Library Path** to `C:\\Users\\VYRAL\\Saved Games\\REDsave-test\\library`. These moves are real moves of save folders: step 0 checks they go to the test copy, not your own saves.",
     "steps": [
      {
       "n": "0",
       "do": "Open the **Saves page** and read its bottom line. Look at the side bar",
       "expect": "The bottom line starts with `C:\\Users\\VYRAL\\Saved Games\\REDsave-test\\saves`. **In the game** says \"14 · Dogtown run\"; **Loadouts** lists Dogtown run (in the game) and Saved on 2026-11-04 (46). If you see Street Kid or Corpo Male V Saves, the Library Path is not in effect: stop and tell Claude"
      },
      {
       "n": "1",
       "do": "In the Saves view's **...** menu, **Clear Old Saves...**. Type `3`, Enter",
       "expect": "The box asks how many of each playthrough's newest saves stay, with 10 filled in"
      },
      {
       "n": "2",
       "do": "Read the question, then press **Move**",
       "expect": "\"Move 10 old saves out of the game?\": 10 of 14 go to Old saves, the newest 3 of each of 2 playthroughs stay. Then \"Moved 10 saves to Old saves.\" In the game says 4, and **Old saves** is under Loadouts with 10"
      },
      {
       "n": "3",
       "do": "**...** menu, **Clear Old Saves...** again with `3`",
       "expect": "A notice says there is nothing to clear"
      },
      {
       "n": "4",
       "do": "Right-click **Loadouts**, **Undo the Last Move**, **Undo**",
       "expect": "In the game says 14 again, and Old saves 0"
      },
      {
       "n": "5",
       "do": "**...** menu, **Connect an Assistant (MCP)...**, **Copy the Claude Code command**. Paste it in a PowerShell terminal, Enter",
       "expect": "\"Added stdio MCP server redsave\". The command holds `REDsave-test`: it names the test folders"
      },
      {
       "n": "6",
       "do": "In the same terminal, start `claude` and type `/mcp`, then Esc",
       "expect": "**redsave** is connected, with 7 tools"
      },
      {
       "n": "7",
       "do": "Ask: \"List my five newest saves, with their levels.\"",
       "expect": "Claude Code answers without asking you first (`save_search`)"
      },
      {
       "n": "8",
       "do": "Ask: \"How many saves would Clear old saves move if I keep 3 per playthrough?\"",
       "expect": "It answers without asking: 10 of 14 (`save_old`)"
      },
      {
       "n": "9",
       "do": "Ask: \"Clear them.\" Allow the call when Claude Code asks",
       "expect": "It asks first (`save_clear_old`), then says 10 saves moved. Within a few seconds, with no Refresh, VS Code's side bar shows In the game 4 and Old saves 10"
      },
      {
       "n": "10",
       "do": "Ask: \"Undo that.\" Allow it",
       "expect": "It asks first (`save_undo`). VS Code shows In the game 14 again, by itself"
      },
      {
       "n": "11",
       "do": "Ask: \"Swap in Saved on 2026-11-04.\" Allow it. Then ask \"Undo that\" and allow it",
       "expect": "It asks first (`save_swap`). VS Code shows In the game \"46 · Saved on 2026-11-04\" and Dogtown run 14; after the undo, Dogtown run is in the game again with 14"
      },
      {
       "n": "12",
       "do": "Quit Claude Code (`/exit`), then run `claude mcp remove redsave` in the terminal",
       "expect": "The entry that points at the test copy is gone"
      },
      {
       "n": "13",
       "do": "Ctrl+,, search `redsave`, delete the text in **REDsave: Saves Path** and **REDsave: Library Path**",
       "expect": "The Saves page's bottom line shows your real save folder again"
      }
     ],
     "after": "Steps 12 and 13 put things back: the Claude Code entry removed and both settings empty.",
     "report": "Which steps passed, and anything that looked wrong.",
     "result": "Not run. Before it, on 2026-12-04: 50 unit tests, and the MCP SDK's own client driving the built server on a scratch copy of the same 14 saves, 29 checks, all passed.",
     "source": "REDsave docs/testing.md, \"S5 Assistants and old saves\""
    }
   ]
  }
 }
};
