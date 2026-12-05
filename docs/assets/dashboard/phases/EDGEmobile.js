window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmobile"] = {
 "checkedBy": "EDGEmobile session, 2026-12-04, from EDGEmobile's docs/design.md at 926d0ee",
 "phases": {
  "C3": {
   "summary": "Chooms!, the social feed on EDGEmobile's phone, comes alive: people V has met, the corporations and the gangs of V's district post by themselves every few minutes, comment on each other's posts and answer V. REDagent writes them with your Anthropic key, within a daily spending cap. Gangs remember fights with V. Johnny Silverhand comments where only V sees it. The gangs and corporations show their logos, read from your own game.",
   "built": "On main, not released: Chooms! 0.2.0 (needs REDnode 0.73.1 and REDagent 0.4.6). The posting code was built on 2026-11-25, Johnny on 2026-11-29 and the logos on 2026-12-02. 185 offline checks passed on 2026-12-02. Main at 31ccbf5 was deployed to the game on this PC on 2026-12-02. Nothing in Chooms!'s code has changed since, only docs.",
   "left": [
    "The owner's C3 test in the game (19 steps, below).",
    "Fixes from it, if any, then C4 (images)."
   ],
   "waitsOn": [
    "The owner: the C3 test in the game"
   ],
   "notes": "Unverified until the test: what a post costs in the game (REDagent adds its own briefing to each question), how Johnny's comments read, and whether REDbridge's calls from Chooms! work in the game as REDcode's do. Under Proton (Linux), REDbridge cannot decode textures yet, so the logos stay initials there.",
   "links": [
    { "label": "C3 plan (design)", "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#c3-plan" },
    { "label": "C3: built (design)", "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#c3-built-the-code-2026-11-25" },
    { "label": "C3 test (design)", "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#c3-test" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "C3 test (Chooms! posts by themselves)",
     "where": "in the game, on the PC",
     "status": "not run",
     "ranBy": "owner",
     "ref": "MB6",
     "time": "about 30 minutes, more if you play the 10 minutes of step 8 and the fight of step 12 in full",
     "cost": "It spends from your own Anthropic key through REDagent, at most the daily cap ($2 unless you change it). Step 8 asks the most, since the check runs every minute.",
     "what": "Chooms! posts, comments and answers V by itself, in character and with nothing from later in the story. It stops at the cap. Gangs post only on their turf and remember fights. Johnny comments only for V. The logos come from your game.",
     "needs": [
      "Cyberpunk 2077 on this PC (`E:\\SteamLibrary\\steamapps\\common\\Cyberpunk 2077`), with REDnode 0.73.1 and REDagent 0.4.6 (both in the game since 2026-11-25)",
      "REDagent with your Anthropic key set",
      "EDGEmobile 0.1.0, EDGEphone 0.1.0 and Chooms! 0.2.0 from main, as deployed on 2026-12-02 (in `red4ext\\plugins\\REDnode\\apps\\`)",
      "For steps 17 to 19: REDbridge (REDnode's Mod Manager gets it with **Get REDbridge**)",
      "Saves of one playthrough: a late one (past Playing for Time, for steps 10, 14 to 16), one before Playing for Time (step 13), and an older one (step 11)",
      "Optional: your phone paired with EDGEmobile, to read Chooms! there as well as on EDGEphone in the game"
     ],
     "before": "Chooms! keeps its feed and spending in its own data folder, never in your save. Steps 11 and 13 load other saves: whatever Chooms! wrote after the save you load is dropped from the feed, as designed. Step 12 is a real fight: save first, or don't save after it. Steps 8 and 9 change Chooms!'s settings: note them first (check every 10 min, cap $2, Johnny 25%) to put back after. Step 12 can be run in the same session as REDnode's fight events test.",
     "steps": [
      { "n": "1", "do": "Start the game. If the launcher or REDnode's Mod Manager asks whether Chooms! may use the assistant, allow it. In REDnode's overlay, open the **Chooms!** window (its settings), tab **Posting**", "expect": "The status line: \"Waiting for V: load a save.\"" },
      { "n": "2", "do": "Load the late save. In REDagent's **Mods** view, check that Chooms!'s daily limit is at least $2 (REDagent 0.4.6 sets $2 by itself). On Chooms!'s **Posting** tab, check **Most to spend per day (US$)** is 2", "expect": "The status line names the next check and V's district" },
      { "n": "3", "do": "Under **Today**, pick **Anyone who may post here** and press **Post now**", "expect": "A post within a minute. The log names who wrote it and its cost, and **Spent today** goes up. Open Chooms! on EDGEphone (or your phone): the post is there, in character, and says nothing from past where V is in the story" },
      { "n": "4", "do": "**Post now** with three or four of the cast in turn, picked in the list", "expect": "Each writes in their own voice, with nothing from later in the story. If an answer was thrown away as a spoiler, the log says so" },
      { "n": "5", "do": "In Chooms!, comment on one of those posts", "expect": "Within two minutes, the post's author answers V" },
      { "n": "6", "do": "In Chooms!, write a post of your own", "expect": "Within two minutes, one or two of the people who follow V answer it" },
      { "n": "7", "do": "In Watson (a district with gangs), pick a gang in the **Post now** list and press **Post now**. Then go to City Center (no gangs) and open the list again", "expect": "The gang posts in its voice. In City Center no gang is in the list" },
      { "n": "8", "do": "Set **Check for new posts every** to 1 min and play for 10 minutes, opening a menu and a scene now and then", "expect": "A few posts and comments come by themselves, and none while a menu or a scene is open" },
      { "n": "9", "do": "Set **Most to spend per day (US$)** just above **Spent today**", "expect": "Once it is reached, the status line says so and nothing more is asked" },
      { "n": "10", "do": "On the late save, look at Chooms!'s Choom Requests", "expect": "They come one at a time, only from the cast whose story point V has passed" },
      { "n": "11", "do": "Load an older save of the same playthrough", "expect": "What Chooms! wrote after that save is gone from the feed" },
      { "n": "12", "do": "In Watson, fight some Maelstrom (or Tyger Claws) and leave the fight. Then pick that gang in the list and press **Post now**", "expect": "The log says \"a fight with V in Watson: N of theirs downed, M killed\". The gang's post may call out the merc who did it" },
      { "n": "13", "do": "Load a save before Playing for Time. Open the **Post now** list, and search Chooms! for \"john\"", "expect": "Johnny is in neither" },
      { "n": "14", "do": "Load a save past Playing for Time. Write a post of your own in Chooms!. Then pick **Johnny Silverhand (a comment only V sees)** and press **Post now**", "expect": "A comment from Johnny under your post, in cyan italics, marked \"Only you can see this\", with no like button. The post's comment count leaves it out. He talks to V in his own voice, with nothing from later in the story" },
      { "n": "15", "do": "Reply to Johnny under that post", "expect": "Within two minutes Johnny answers, and no one else does. Tapping his name or picture opens nothing" },
      { "n": "16", "do": "Set **Chance Johnny Silverhand comments** to 0% and play through a few checks", "expect": "He says nothing" },
      { "n": "17", "do": "In the Chooms! window, tab **Story**, panel **Logos from your game**. If it says REDbridge is not installed, open REDnode's Mod Manager, pick Chooms! and press **Get REDbridge**. If it says Chooms! may not use it, allow it there. Then press **Read the logos again**", "expect": "\"15 of 15 read from your game.\"" },
      { "n": "18", "do": "In Chooms!, open search with nothing typed and look at the gangs and corporations", "expect": "The 11 gangs and Arasaka, Militech, Kang Tao and Trauma Team show the game's logos. Biotechnica and Petrochem show their drawn marks" },
      { "n": "19", "do": "Quit the game, start it again, and open the **Story** tab", "expect": "Still 15 of 15. The Mod Manager shows REDbridge not running for it (unless another package uses REDbridge)" }
     ],
     "after": "On the **Posting** tab, put back **Check for new posts every** (10 min), **Most to spend per day (US$)** (2) and Johnny's chance (25%), or the values you noted.",
     "report": "Each step's number with passed or what you saw instead. For any failure: the log lines from the **Posting** tab, and a screenshot if it's about how something looks. Also **Spent today** at the end, and roughly how many posts that was, so the cost per post can be written down.",
     "result": "Not run yet. The 185 offline checks (`node tests/all.mjs --offline`) passed on 2026-12-02, with a stand-in REDagent and a stand-in REDbridge. The logo reader was also run on the game's real atlas outside the game: all 15 came out whole.",
     "source": "EDGEmobile docs/design.md, \"C3 test\", steps 1 to 19"
    }
   ]
  }
 }
};
