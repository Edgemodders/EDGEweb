window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmobile"] = {
 "checkedBy": "EDGEmobile session, 2026-12-28, from EDGEmobile's docs/design.md at 3d58f4f (M4 and M5 added; builds as in the game 2026-12-30)",
 "phases": {
  "M4": {
   "summary": "Mobile apps for modders: switching between apps with the bar at the bottom, up to three apps kept open, home screen pages, the rest of the library apps use (dial, message, open another app, knowing when they are shown), a sample app, Night City Now, and a guide for modders.",
   "built": "Built 2026-12-26 in EDGEmobile and EDGEphone 0.2.0 (0ac0899 to b67d692); 22 new checks passed (243 offline in all now). In the game through EDGEdeck: EDGEmobile and EDGEphone from main b2007fe since 2026-12-30, Chooms! 0.2.0 and Night City Now 0.1.0 from dda1698 since 2026-12-28 (a test build only: the sample is never in the player zip). The guide is `docs/mobile-apps.md` on EDGEmobile's docs site.",
   "left": [
    "The owner's M4 test in the game and on Android (11 steps, below)."
   ],
   "waitsOn": [
    "The owner: the M4 test. EDGEweb's clicks cannot reach inside EDGEphone's screen yet (it is an inner page), so it is not run by script"
   ],
   "notes": "Unverified until the test: whether the game keeps Esc for itself (step 6), and how the swipe feels on a real phone.",
   "links": [
    {
     "label": "M4: built (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#m4-built"
    },
    {
     "label": "M4 test (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#m4-test"
    },
    {
     "label": "The guide for mobile apps",
     "url": "https://edgemodders.github.io/EDGEmobile/mobile-apps.html"
    }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "M4 test (switching apps, pages, the sample app Night City Now)",
     "where": "in the game, and on your Android phone",
     "status": "partly run",
     "ranBy": "owner",
     "ref": "MB9",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "Apps switch with the bar and stay as they were left, Esc goes home, Night City Now follows V's district with a badge, and on the phone it shares a postcard.",
     "needs": [
      "The game with EDGEmobile and EDGEphone 0.2.2 (test build from main 00e9da6, deployed through EDGEdeck 2026-12-31; steps 1 to 7 ran on 0.2.0), Chooms! with the drawn marks and Night City Now 0.1.0, REDnode 0.107.6",
      "Your Android phone, paired"
     ],
     "before": "Start the game and load a save; have the phone connected as usual for steps 8 to 11.",
     "steps": [
      {
       "n": "1",
       "do": "Start the game and load a save. Open EDGEphone (the phone in the game).",
       "expect": "Night City Now's icon beside Chooms! and Settings.",
       "done": true
      },
      {
       "n": "2",
       "do": "Open Night City Now.",
       "expect": "V's district, the game's time, the day and the rain; no Share button in the game.",
       "done": true
      },
      {
       "n": "3",
       "do": "Drag the mouse to the left along the bar at the bottom.",
       "expect": "Chooms! takes the screen. Look: does the switch feel right, with nothing else moving?"
      },
      {
       "n": "4",
       "do": "Drag to the right along the bar.",
       "expect": "Night City Now again, as it was.",
       "done": true
      },
      {
       "n": "5",
       "do": "Click the bar. Then open Chooms!.",
       "expect": "Home; then Chooms! exactly as it was left (the same post at the top), with no loading screen.",
       "done": true
      },
      {
       "n": "6",
       "do": "In Chooms!, press Esc.",
       "expect": "Home (if Esc closes the overlay instead, the game keeps Esc: note it).",
       "done": true
      },
      {
       "n": "7",
       "do": "Drive V into another district, then look at the home screen.",
       "expect": "A badge 1 on Night City Now's icon. Open it: the new district, and the badge is gone.",
       "done": true
      },
      {
       "n": "8",
       "do": "On the Android phone (connected as usual), open Night City Now.",
       "expect": "The same place and time, and **Share a postcard**."
      },
      {
       "n": "9",
       "do": "Tap **Share a postcard** and pick an app.",
       "expect": "The phone's share sheet, with a picture. Look: is the postcard readable: the district in red, the time in yellow?"
      },
      {
       "n": "10",
       "do": "Swipe with the thumb along the bar at the bottom, left and right; then up.",
       "expect": "The other app, back, then home. Look: does the swipe never scroll the app above it instead?"
      },
      {
       "n": "11",
       "do": "In Chooms! on the phone, scroll the feed and open a post.",
       "expect": "Chooms! works as before."
      }
     ],
     "result": "Steps 1 to 7 passed by EDGEweb's runs in the game (step 1 on 2026-12-29, 2 to 7 on 2026-12-30 on REDnode 0.107.0). Step 3's look, how the switch feels, is yours; steps 8 to 11 need your phone.",
     "report": "Pass or Fail on each step of the Current Tests page (#MB9), with a note for anything odd; for the three looks, yes or no.",
     "source": "EDGEmobile docs/design.md, \"M4 test\""
    }
   ]
  },
  "M5": {
   "summary": "Installing EDGEmobile on your real phone as an app (a PWA): a proper Android icon that fills its shape, **Scan the code** when you hold the icon, a hint for iPhone, and a **Not now** that is kept for 14 days.",
   "built": "Built 2026-12-21. The loader lives on the web at https://mobile.edgemodders.ai/ (EDGEmobile's `docs/phone/`, live since 711f6b5), so nothing in the game changes for it. 18 checks in headless Chrome (`tests/loader.mjs`) passed. EDGEmobile and EDGEphone 0.2.0 are in the game (a test build from main b2007fe since 2026-12-30; 0.1.0 did as well for this test).",
   "left": [
    "The owner's M5 test on Android (9 steps, below).",
    "Pairing and the installed app on an iPhone, after the first release (MB3)."
   ],
   "waitsOn": [
    "The owner: the M5 test on an Android phone"
   ],
   "notes": "Only Android has been tried. The game must be running with EDGEmobile's tunnel started: the phone reaches the game through a private web address that only works with the QR code's one-time key and your Allow at the PC.",
   "links": [
    {
     "label": "M5: built (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#m5-built"
    },
    {
     "label": "M5 test (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#m5-test"
    }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "M5 test (installing the app on the phone)",
     "where": "on your Android phone, with the game running",
     "status": "not run",
     "ranBy": "owner",
     "ref": "MB7",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "The app installs from the loader with an icon that fills its shape, opens without a scan, offers Scan on the icon, and opens even when the game cannot be reached.",
     "needs": [
      "Your Android phone, paired before or not",
      "The game running with a save loaded, EDGEmobile 0.2.2 in it (test build from main 00e9da6, deployed through EDGEdeck 2026-12-31)"
     ],
     "before": "Start the game and load a save. In EDGEmobile's Connect window, **Start** the tunnel.",
     "steps": [
      {
       "n": "1",
       "do": "On the phone, hold the old EDGEmobile icon and remove it (Uninstall, or Remove from Home screen).",
       "expect": "It is gone from the home screen."
      },
      {
       "n": "2",
       "do": "In the game, open EDGEmobile's Connect window, **Start**. Scan the QR code with the phone's camera app.",
       "expect": "Chrome opens the phone's home screen. A phone paired before gets in with no Allow (if it shows a pairing code, Allow it at the PC). At the top, the offer to install. Look: is the offer at the top of the screen, with the phone's dock still clear below it?"
      },
      {
       "n": "3",
       "do": "Tap **Not now**. Close the tab and scan the code again.",
       "expect": "The phone's home screen, with no offer."
      },
      {
       "n": "4",
       "do": "In Chrome's menu, **Install app** (or Add to Home screen), then Install.",
       "expect": "EDGEmobile's icon on the home screen. Look: does the icon fill its shape (the dark ground to the edge, EM in the middle), with no white circle round it?"
      },
      {
       "n": "5",
       "do": "Open the installed app.",
       "expect": "The phone's home screen, with no scan."
      },
      {
       "n": "6",
       "do": "Hold the icon.",
       "expect": "A menu with **Scan**."
      },
      {
       "n": "7",
       "do": "In the game, **Stop** the tunnel. Open the installed app.",
       "expect": "\"Connecting to your game...\", then \"Can't reach your game\" within a few seconds."
      },
      {
       "n": "8",
       "do": "In the game, **Start** again (a new address). Hold the icon, tap **Scan** and point the camera at the new code.",
       "expect": "The camera opens at once; then the phone's home screen, with no Allow."
      },
      {
       "n": "9",
       "do": "Turn on airplane mode and open the app.",
       "expect": "It still opens, on \"Can't reach your game\". Turn airplane mode off."
      }
     ],
     "report": "Pass or Fail on each step of the Current Tests page (#MB7), with a note for anything odd; for the two looks, yes or no.",
     "source": "EDGEmobile docs/design.md, \"M5 test\""
    }
   ]
  },
  "C3": {
   "summary": "Chooms!, the social feed on EDGEmobile's phone, comes alive: people V has met, the corporations and the gangs of V's district post by themselves every few minutes, comment on each other's posts and answer V. REDagent writes them with your Anthropic key, within a daily spending cap. Gangs remember fights with V. Johnny Silverhand comments where only V sees it. The gangs and corporations show their logos, read from your own game.",
   "built": "On main, not released: Chooms! 0.2.0 (needs REDnode 0.73.1 and REDagent 0.4.6). The posting code was built on 2026-11-25, Johnny on 2026-11-29 and the logos on 2026-12-02. 185 offline checks passed on 2026-12-02 (244 offline in all on 2026-12-29). In the game through EDGEdeck since 2026-12-28: Chooms! 0.2.0 from main dda1698, with the dossier pictures of 2026-12-22; EDGEmobile and EDGEphone 0.2.0 from b2007fe since 2026-12-30. Nothing in Chooms!'s posting code has changed since 2026-12-02.",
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
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "C3 test (Chooms! posts by themselves)",
     "where": "in the game, on the PC",
     "status": "passed",
     "ranBy": "EDGEweb's run",
     "time": "about 30 minutes, more if you play the 10 minutes of step 8 and the fight of step 12 in full",
     "cost": "It spends from your own Anthropic key through REDagent, at most the daily cap ($2 unless you change it). Step 8 asks the most, since the check runs every minute.",
     "what": "Chooms! posts, comments and answers V by itself, in character and with nothing from later in the story. It stops at the cap. Gangs post only on their turf and remember fights. Johnny comments only for V. The logos come from your game.",
     "needs": [
      "Cyberpunk 2077 on this PC (`E:\\SteamLibrary\\steamapps\\common\\Cyberpunk 2077`), game 2.51, with REDnode 0.106 and REDagent (any REDnode 0.73.1 or later)",
      "REDagent with your Anthropic key set",
      "Chooms! 0.2.0 (test build from main dda1698, deployed through EDGEdeck 2026-12-28) with EDGEmobile and EDGEphone 0.2.0 (from b2007fe, 2026-12-30)",
      "For steps 17 to 19: REDbridge (REDnode's Mod Manager gets it with **Get REDbridge**)",
      "Saves of one playthrough: a late one (past Playing for Time, for steps 10, 14 to 16), one before Playing for Time (step 13), and an older one (step 11)",
      "Optional: your phone paired with EDGEmobile, to read Chooms! there as well as on EDGEphone in the game"
     ],
     "before": "Chooms! keeps its feed and spending in its own data folder, never in your save. Steps 11 and 13 load other saves: whatever Chooms! wrote after the save you load is dropped from the feed, as designed. Step 12 is a real fight: save first, or don't save after it. Steps 8 and 9 change Chooms!'s settings: note them first (check every 10 min, cap $2, Johnny 25%) to put back after. Step 12 can be run in the same session as REDnode's fight events test.",
     "steps": [
      { "n": "1", "do": "Start the game. If the launcher or REDnode's Mod Manager asks whether Chooms! may use the assistant, allow it. In REDnode's overlay, open the **Chooms!** window (its settings), tab **Posting**", "expect": "The status line: \"Waiting for V: load a save.\"", "done": true },
      { "n": "2", "do": "Load the late save. In REDagent's **Mods** view, check that Chooms!'s daily limit is at least $2 (REDagent 0.4.6 sets $2 by itself). On Chooms!'s **Posting** tab, check **Most to spend per day (US$)** is 2", "expect": "The status line names the next check and V's district", "done": true },
      { "n": "3", "do": "Under **Today**, pick **Anyone who may post here** and press **Post now**", "expect": "A post within a minute. The log names who wrote it and its cost, and **Spent today** goes up. Open Chooms! on EDGEphone (or your phone): the post is there, in character, and says nothing from past where V is in the story", "done": true },
      { "n": "4", "do": "**Post now** with three or four of the cast in turn, picked in the list", "expect": "Each writes in their own voice, with nothing from later in the story. If an answer was thrown away as a spoiler, the log says so", "done": true },
      { "n": "5", "do": "In Chooms!, comment on one of those posts", "expect": "Within two minutes, the post's author answers V", "done": true },
      { "n": "6", "do": "In Chooms!, write a post of your own", "expect": "Within two minutes, one or two of the people who follow V answer it", "done": true },
      { "n": "7", "do": "In Watson (a district with gangs), pick a gang in the **Post now** list and press **Post now**. Then go to City Center (no gangs) and open the list again", "expect": "The gang posts in its voice. In City Center no gang is in the list", "done": true },
      { "n": "8", "do": "Set **Check for new posts every** to 1 min and play for 10 minutes, opening a menu and a scene now and then", "expect": "A few posts and comments come by themselves, and none while a menu or a scene is open", "done": true },
      { "n": "9", "do": "Set **Most to spend per day (US$)** just above **Spent today**", "expect": "Once it is reached, the status line says so and nothing more is asked", "done": true },
      { "n": "10", "do": "On the late save, look at Chooms!'s Choom Requests", "expect": "They come one at a time, only from the cast whose story point V has passed", "done": true },
      { "n": "11", "do": "Load an older save of the same playthrough", "expect": "What Chooms! wrote after that save is gone from the feed", "done": true },
      { "n": "12", "do": "In Watson, fight some Maelstrom (or Tyger Claws) and leave the fight. Then pick that gang in the list and press **Post now**", "expect": "The log says \"a fight with V in Watson: N of theirs downed, M killed\". The gang's post may call out the merc who did it", "done": true },
      { "n": "13", "do": "Load a save before Playing for Time. Open the **Post now** list, and search Chooms! for \"john\"", "expect": "Johnny is in neither", "done": true },
      { "n": "14", "do": "Load a save past Playing for Time. Write a post of your own in Chooms!. Then pick **Johnny Silverhand (a comment only V sees)** and press **Post now**", "expect": "A comment from Johnny under your post, in cyan italics, marked \"Only you can see this\", with no like button. The post's comment count leaves it out. He talks to V in his own voice, with nothing from later in the story", "done": true },
      { "n": "15", "do": "Reply to Johnny under that post", "expect": "Within two minutes Johnny answers, and no one else does. Tapping his name or picture opens nothing", "done": true },
      { "n": "16", "do": "Set **Chance Johnny Silverhand comments** to 0% and play through a few checks", "expect": "He says nothing", "done": true },
      { "n": "17", "do": "In the Chooms! window, tab **Story**, panel **Logos from your game**. If it says REDbridge is not installed, open REDnode's Mod Manager, pick Chooms! and press **Get REDbridge**. If it says Chooms! may not use it, allow it there. Then press **Read the logos again**", "expect": "\"15 of 15 read from your game.\"", "done": true },
      { "n": "18", "do": "In Chooms!, open search with nothing typed and look at the gangs and corporations", "expect": "The 11 gangs and Arasaka, Militech, Kang Tao and Trauma Team show the game's logos. Biotechnica and Petrochem show their drawn marks", "done": true },
      { "n": "19", "do": "Quit the game, start it again, and open the **Story** tab", "expect": "Still 15 of 15. The Mod Manager shows REDbridge not running for it (unless another package uses REDbridge)", "done": true }
     ],
     "after": "On the **Posting** tab, put back **Check for new posts every** (10 min), **Most to spend per day (US$)** (2) and Johnny's chance (25%), or the values you noted.",
     "result": "Passed by EDGEweb's runs in the game, all 19 steps (2026-12-30 and 31; step 15 failed once and was fixed; steps 17 to 19 on the drawn marks build, 13 of 13).",
     "report": "Each step's number with passed or what you saw instead. For any failure: the log lines from the **Posting** tab, and a screenshot if it's about how something looks. Also **Spent today** at the end, and roughly how many posts that was, so the cost per post can be written down.",
     "source": "EDGEmobile docs/design.md, \"C3 test\", steps 1 to 19"
    }
   ]
  },
  "C4": {
   "summary": "Chooms!'s photo posts get their pictures: a selfie at one of the person's places, a photo of them doing something there, or Delamain's face, made from their portrait, body image and place with the post's scene line, by Nano Banana 3, Nano Banana Pro or GPT Image 2.6 with the player's own key. Each picture costs a few cents against the same daily cap; one that cannot be made leaves the post as text.",
   "built": "Planned with the owner and built on 2027-01-02, Chooms! 0.3.0 on main (c94f078), not released and not in the game. 235 checks in the apps mode, all against a stand-in for Google and OpenAI on this PC: nothing has been sent to either yet.",
   "left": [
    "The owner's go for the comparison, then the look at its page to pick the default model (MB11, below).",
    "Then the C4 test in the game and on the phone (written once the default is picked), and a deploy for it."
   ],
   "waitsOn": [
    "The owner: the word to spend about $1 to $2 on the comparison, and the look"
   ],
   "notes": "Unverified until the comparison: the real answers' shapes, the prices against real token counts, how long a picture takes.",
   "links": [
    {
     "label": "C4 plan (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#c4-plan"
    },
    {
     "label": "C4: built (design)",
     "url": "https://github.com/Edgemodders/EDGEmobile/blob/main/docs/design.md#c4-built-the-code-2027-01-02"
    }
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "C4 comparison (the three image models side by side, Chooms!)",
     "where": "on the PC, no game",
     "status": "not run",
     "ranBy": "owner",
     "ref": "MB11",
     "time": "about 5 minutes to run, then a few to look",
     "cost": "About $1 to $2 on your own Google Gemini and OpenAI keys (both set on the PC): six pictures from each of the three models.",
     "what": "Which model keeps each person looking like themselves, for Chooms!'s default.",
     "needs": [
      "Your Google Gemini and OpenAI keys in REDnode's shared keys (both are set)"
     ],
     "before": "Nothing in the game. The pictures and the page stay on the PC, in a folder git ignores.",
     "steps": [
      {
       "n": "1",
       "do": "Tell the EDGEmobile session to run the comparison",
       "expect": "It runs `node tools/chooms/compare-images.mjs --yes` and gives you the page: six posts (Judy twice, Panam twice, Vik, Delamain's face), each with its inputs and one picture per model, with its cost"
      },
      {
       "n": "2",
       "do": "Look at the page",
       "expect": "**Look:** which model keeps each person looking like themselves? Say which should be the default"
      }
     ],
     "report": "Your pick for the default, and anything that looked wrong (a face changed, a place ignored, text in a picture).",
     "source": "EDGEmobile docs/design.md, \"C4: built\""
    }
   ]
  }
 }
};
