window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEhack"] = {
 "checkedBy": "first pass by EDGEweb's session from EDGEhack's docs/testing.md at 2a49f1e, 2026-12-04; the session that looks after EDGEhack (REDnode's) has not checked it",
 "phases": {
  "H4": {
   "summary": "Try Live and assistants: a quickhack being edited goes into the running game without packing a mod, and Claude Code can make, change, pack and try quickhacks through EDGEhack's server.",
   "built": "Released. Try Live passed from the editor on 2026-11-11, and the server's hand test passed steps 1 to 7 that day. Its last step, Try Live asked of Claude Code, passed on 2026-12-04.",
   "notes": "Try Live cannot change names: the game reads its text tables at load, so a tried tier may carry the old name until the mod is packed.",
   "refs": ["EH3"],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "H4.5 The MCP server with Claude Code",
     "where": "in the game",
     "status": "passed",
     "ranBy": "owner",
     "ref": "EH3",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The last step of the server's hand test: Try Live asked of Claude Code in words, through EDGEhack's server (`hack_try`). Steps 1 to 7 are in the repo's test record.",
     "needs": [
      "The game running with a save loaded, and REDnode 0.62.1 or later in it",
      "EDGEhack installed, and its server connected to Claude Code",
      "The project `E:\\Modding\\Cyberpunk 2077\\EDGEhack_Test1`, which holds Static Bloom"
     ],
     "before": "Open a terminal in the project's folder and start a new Claude Code session there.",
     "steps": [
      { "n": "8a", "do": "Type: \"Try Static Bloom live and give me its Rare tier.\"", "expect": "Claude Code asks before it acts (`hack_try`)" },
      { "n": "8b", "do": "Allow the call. In the game, press F10 if a request to allow EDGEhack shows, and allow it", "expect": "The game asks you to allow EDGEhack, unless you allowed it in an earlier test" },
      { "n": "8c", "do": "Open V's backpack", "expect": "Static Bloom's Rare tier is there" },
      { "n": "8d", "do": "Type: \"Stop trying it.\"", "expect": "The game is put back: the tried changes are gone" }
     ],
     "result": "Passed by the owner on 2026-12-04, as reported. Steps 1 to 7 passed on 2026-11-11.",
     "source": "EDGEhack docs/testing.md, \"H4.5 The MCP server\""
    }
   ]
  },
  "H3c": {
   "summary": "Scripts: a quickhack can carry a script that decides whether it can be used on an enemy, and one that runs when it lands.",
   "built": "Released. The scripts spike of 2026-11-05 tried what such a script can do; its last two steps ran on 2026-12-04.",
   "notes": "With Contagion at Epic or better in V's cyberdeck, a hit on a burning target removes every Contagion poison. That is the game's rule: a poison a script adds to a burning enemy then lasts under a second. The spike used its own script, so whether REDnode's `hack.spread` flag is set on an enemy a hack spreads to is still unverified.",
   "refs": ["EH4"],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "H3.1 and H3c.1 Spikes, steps 16 and 18",
     "where": "in the game",
     "status": "passed",
     "ranBy": "owner",
     "ref": "EH4",
     "what": "A status effect put on an enemy by a script's function, with V as the one who did it, and whether a script hears a landing for each enemy a quickhack spreads to.",
     "needs": [
      "The two spike mods from EDGEdeck's library: **EDGEhack H3.1 spike v2** and **EDGEhack H3c.1 spike v3**",
      "For step 16: no Contagion at Epic or better in V's cyberdeck",
      "For step 18: a way for V to spread Overheat"
     ],
     "before": "With the game closed, turn both spikes on in EDGEdeck, turn EDGEhack_Test1 off, and deploy. Each time you press a button in the spike's window: F10, click the button, F10, then scan an enemy again.",
     "steps": [
      { "n": "Set up", "do": "Load a save. In REDnode's launcher (F10), switch on **Console** and **EDGEhack scripts spike**. In the Console, run `await game.player.addItem(\"Items.OverheatLvl2Program\")` and put Rare Overheat in the cyberdeck", "expect": "The spike's window opens and its log says \"Watching\"" },
      { "n": "Save", "do": "Make a save", "expect": "A save to come back to" },
      { "n": "16", "do": "Press **Effect**, then upload Overheat on an enemy", "expect": "They burn, and are poisoned too. The log has \"a status effect from V: true\" and lists Poisoned each second" },
      { "n": "18", "do": "Press **Nothing** and upload Overheat into a group until it spreads", "expect": "A \"Landed\" line for each enemy it reached" },
      { "n": "End", "do": "Press **Counts**, then quit the game", "expect": "Tell Claude, who reads the logs" }
     ],
     "after": "Turn the two spikes off in EDGEdeck and deploy.",
     "result": "Both passed by the owner on 2026-12-04. Step 16: with Epic Contagion in the deck the poison was removed within a second; with it out, the log listed Poisoned for about 6 seconds beside the burn. Step 18: at 19:14:13 Overheat spread and the log has a Landed line for each of two enemies in the same second; one arrived with two stacks of the burn, noted and not explained. The other 19 steps passed on 2026-11-05.",
     "source": "EDGEhack docs/testing.md, \"H3.1 and H3c.1 Spikes\""
    }
   ]
  }
 }
};
