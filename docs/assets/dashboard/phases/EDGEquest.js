window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEquest"] = {
 "checkedBy": "EDGEquest session, 2026-12-05",
 "phases": {
  "Q0": {
   "summary": "The design: how the game's quests are built, what EDGEquest writes, and which other EDGE tool does what.",
   "built": "Done 2026-10-21. The design and the file formats, checked against the game, ArchiveXL and two quest mods.",
   "links": [
    {
     "label": "Design",
     "url": "https://edgemodders.github.io/EDGEquest/design.html"
    },
    {
     "label": "Formats",
     "url": "https://edgemodders.github.io/EDGEquest/design/formats.html"
    }
   ],
   "updated": "2026-12-04"
  },
  "Q1": {
   "summary": "Reading the game's quests in plain words: every quest, phase and scene in a tree, a page per quest with its steps, and Check Quest Mod for other people's quest mods.",
   "built": "Released in 0.1.0 (2026-11-04). On main since 2026-12-04, not released: each step on a quest or scene page has its own **raw** link, which opens the file in REDcode's editor at that step's node (EDGEquest #2, through REDcode's `openFile`; REDcode #12's steps 2 and 3 passed 2026-12-05).",
   "links": [
    {
     "label": "Reading the game's quests (wiki)",
     "url": "https://edgemodders.ai/wiki/edgequest/reading.html"
    },
    {
     "label": "The tests in EDGEquest's repo",
     "url": "https://edgemodders.github.io/EDGEquest/testing.html"
    }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "Q1 Read, and following a game quest without raw files",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor",
     "what": "A modder follows a whole side quest on EDGEquest's pages alone.",
     "result": "Passed 2026-11-03; the step trail it asked for passed 2026-11-04.",
     "source": "EDGEquest docs/testing.md, \"By hand (the owner)\""
    },
    {
     "name": "REDcode #12 steps 2 and 3: a step's raw link opens REDcode at its node",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "EQ14",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A step's **raw** link on a quest or scene page opens the game file in REDcode with that step's node selected.",
     "needs": [
      "REDcode's repo and EDGEquest's repo checked out side by side, EDGEquest built at aada07b or later (`npm run build` in `extensions/edgequest`)",
      "The game's files readable through REDbridge (no running game)"
     ],
     "before": "Open REDcode's repo in VS Code. No game needs to run.",
     "steps": [
      {
       "n": "2",
       "do": "F5 with **Run REDcode with Opens Test and EDGEquest (no other extensions)**. In EDGEquest's **Game Quests** view (or Find Quest) open `sq030`, then a phase page. Press a step's small **raw** link; then another step's; then a step's inside an inline phase; then, on a scene page, a node's **raw**",
       "expect": "Each time the file opens, or its tab comes to the front, with the tree open at that step's node and the node selected; the Properties view shows it. The page's own **Raw** still opens the whole file at its root",
       "done": true
      },
      {
       "n": "3",
       "do": "Same window: run **Opens Test: Open a Mesh File at appearances.0**",
       "expect": "The mesh opens in the tree, not the 3D view, at that node; the header button offers **3D**",
       "done": true
      }
     ],
     "report": "Which links opened at the right node, and any that opened at the root or not at all.",
     "source": "REDcode docs/testing.md, the openFile test (REDcode #12), steps 2 and 3",
     "result": "Passed 2026-12-05, run by script by EDGEweb's session (REDcode c403e56, EDGEquest 1d87a3e) and recorded in REDcode's docs/testing.md (d2b45f9). Raw links selected `graph.Data.nodes.4` and `.5`, an inline phase's `...phaseGraph.Data.nodes.26` and a scene's `sceneGraph.Data.graph.36`; step 3 opened the mesh at `appearances.0`. The page's own Raw on a file already open brings its tab to the front as it is, as REDcode designed."
    }
   ]
  },
  "Q2": {
   "summary": "Writing new quests: a short story file in plain words becomes the game's quest files. Beats with journal objectives, a place on the map, a scene where V speaks and chooses, and branches to different endings.",
   "built": "Released in 0.1.0 and 0.1.1: the story file, New Quest, the Storyboard, making on save, the checklist, kinds of choice options, and the MCP tools to start, edit and make a quest. Made quests played in the game in tests 4, 5, 7 and 8.",
   "left": [
    "Phone calls with a game character.",
    "Copy Scene: copy a game scene into your quest and clean it.",
    "The next release once those are ready (owner's EQ3)."
   ],
   "refs": [
    "EQ3"
   ],
   "links": [
    {
     "label": "Writing a quest (wiki)",
     "url": "https://edgemodders.ai/wiki/edgequest/writing.html"
    },
    {
     "label": "The story file",
     "url": "https://edgemodders.github.io/EDGEquest/story.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "In-game test 8: kinds of choice options",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "what": "Yellow and white options, a lifepath option, an attribute check and a payment show and work as the game's own do.",
     "result": "Passed 2026-11-03. Its last two checks passed 2026-12-04: a check V passes (`check: { body: medium }`) could be chosen, and with V's lifepath set to Nomad the Corpo option was gone.",
     "source": "EDGEquest docs/testing.md, \"In the game (Q2)\", test 8"
    }
   ]
  },
  "Q3": {
   "summary": "Trying a quest in the running game: pack, deploy, start the quest or jump to a step, and watch its facts live through REDnode.",
   "built": "Not started.",
   "updated": "2026-12-04"
  },
  "Q4": {
   "summary": "Voice, sound and the world: voiced lines in the game, music and sounds in a quest, and places and people from EDGEbuilder.",
   "built": "Released in 0.1.0: music cues and sounds in beats and scenes, picked and heard through EDGEwave (in-game test 6 passed 2026-11-03). On main since 2026-12-04, not released: play a line's takes on the Storyboard, delivery tags in a line, a sound that plays on a thing in the world (`on:`), and voiced lines in the game through a voice-over map from EDGEwave's `.wem` files.",
   "left": [
    "The #7 hand test in the editor (owner's EQ11).",
    "In-game test 9, a sound on a thing in the world (EQ12).",
    "A release of EDGEwave with the `.wem` step, so voiced lines work for modders.",
    "Places and people, from EDGEbuilder."
   ],
   "waitsOn": [
    "EDGEwave: a release with the `.wem` step (EDGEwave #5, #7)",
    "EDGEbuilder: quest places and people (EDGEbuilder #3)",
    "EDGEdirector: the animation index's extension API, for an Animation picker (EDGEquest #6)"
   ],
   "requests": [
    6,
    7
   ],
   "notes": "Issue #7's item 3 (every voice id in the test quest changed once, on 2026-11-06) is not reproduced. Nothing in EDGEquest gives a line a new id when it has one, so the ids were probably lost first.",
   "links": [
    {
     "label": "Music and sound (wiki)",
     "url": "https://edgemodders.ai/wiki/edgequest/music-sound.html"
    },
    {
     "label": "The story file: voice and sound",
     "url": "https://edgemodders.github.io/EDGEquest/story.html"
    }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "#7 hand test: take play buttons, tags in the line, a sound's on box, the picker's note",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor",
     "ref": "EQ11",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "Voice takes play on the Storyboard, a tag in a line stays out of its subtitle, and a sound step can name a thing in the world.",
     "needs": [
      "EDGEquest's repo at 56ba1c6 or later, run with F5",
      "EDGEwave 0.2.0 or later installed (for step 4's picker)",
      "The test project `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEquest_Q2`, which has voice takes, or a copy of it"
     ],
     "before": "F5 in EDGEquest's repo. In the window that opens, open `EDGEquest_Q2` and its `eq_test.quest.yaml` on the Storyboard, and click the beat \"You're home\". Step 3 changes a line and makes the quest: put the line back afterwards, or work in a copy of the project.",
     "steps": [
      {
       "n": "1",
       "do": "Look at each of the four lines",
       "expect": "Each has **▶ F** and **▶ M**. Each plays its take at once; a second click stops it; another button stops the first"
      },
      {
       "n": "2",
       "do": "Look at the first line, \"Home. Something feels different.\" (its Say adds \"definitely\"), and hover Say",
       "expect": "The note \"Spoken words differ from the subtitle\"; Say's tooltip says what Generate speaks",
       "done": true
      },
      {
       "n": "3",
       "do": "Change a line to `[sighs] Long day. Not now.`, then Make and open the scene in Made Files",
       "expect": "The line saves in quotes and its status says it changed since its take, with no note. The made subtitle reads \"Long day. Not now.\"",
       "done": true
      },
      {
       "n": "4",
       "do": "+ Step, Sound; then a scene's + Sound",
       "expect": "The picker's title says it plays on V, and its list starts with \"If the game goes quiet, open the pause menu and come back\". A scene's + Sound says it plays on V, with no on box",
       "done": true
      },
      {
       "n": "5",
       "do": "On the sound step, type `#mq000_tr_vs_apartment` in the **on** box; clear it; then type `the door`",
       "expect": "The YAML gets `on: \"#mq000_tr_vs_apartment\"`; clearing it removes the `on:`. `the door` is not saved: a warning names what on: takes, the box keeps the text and the board stays. `mq000_tr_vs_apartment` (no #) gets \"Did you mean \"#mq000_tr_vs_apartment\"?\"",
       "done": true
      }
     ],
     "after": "Put the changed line back and remove the test sound step, or delete the copy.",
     "report": "Each step's number, and what differed.",
     "source": "EDGEquest docs/testing.md, \"In the game (Q2)\", #7 hand test",
     "result": "Run by script 2026-12-05 by EDGEweb's session, in a copy of the project: all 5 steps as expected; step 1 by the page's state only, since a script cannot hear. Two findings fixed the same day (1d87a3e): a bad on: value was saved and hid the whole board, and a name without its # got no hint. Left for the owner: hear step 1, and step 5 with the fix. Step 5 ran again at 1d87a3e, as expected; a lowercase v, taken for a bare name, counts as V since 56ba1c6. Left for the owner: hear step 1."
    },
    {
     "name": "In-game test 9: a sound on a thing in the world (on:)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EQ12",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "A quest's sound plays from a thing in the world, as most of the game's own quest sounds do, not from V.",
     "needs": [
      "EDGEquest built from main (2026-12-04 or later)",
      "RedHotTools in the game, to find a NodeRef",
      "The test project `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEquest_Q2`",
      "A save with the test quest active, before reaching home",
      "Headphones or surround sound"
     ],
     "before": "Run the #7 hand test first. Rebuild or turn off EDGEdeck's `edgequest-q2-quest-files`: it is a copy that does not update.",
     "steps": [
      {
       "n": "1",
       "do": "In the game, with RedHotTools, find a placed speaker or prop near V's apartment door and copy its NodeRef",
       "expect": "A NodeRef starting with `#` or `$/`"
      },
      {
       "n": "2",
       "do": "On the Storyboard, beat \"You're home\" (`at_home`): + Step, Sound, `sa_airdrop_package_land`, and paste the NodeRef in the step's **on** box",
       "expect": "The YAML has the step with `on:` and the NodeRef"
      },
      {
       "n": "3",
       "do": "Save (it makes the quest), then **Pack** and **Install**",
       "expect": "No problems in the Problems panel"
      },
      {
       "n": "4",
       "do": "Load the save and go home",
       "expect": "The airdrop sound comes from the thing, not from V. Nothing plays if the thing is not loaded"
      }
     ],
     "after": "Keep or remove the sound step as you like.",
     "report": "Where the sound came from, and the NodeRef used.",
     "source": "EDGEquest docs/testing.md, \"In the game (Q2)\", test 9"
    },
    {
     "name": "In-game test 10: voiced lines (EDGEwave's V2 step 17)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "EQ13",
     "time": "about 30 minutes",
     "cost": "one or two ElevenLabs generations, if a line is regenerated",
     "what": "A line voiced through EDGEwave is spoken in the game, by V's female or male voice as V is, with its subtitle.",
     "needs": [
      "EDGEquest built from main (776324f or later)",
      "EDGEwave from its main (c09c89d or later) and Wwise 2023.1.14 installed",
      "The test project `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEquest_Q2`",
      "A save with the test quest active, before reaching home"
     ],
     "before": "This is also EDGEwave's V2 step 17: one run counts for both. Rebuild or turn off EDGEdeck's `edgequest-q2-quest-files` before installing.",
     "steps": [
      {
       "n": "1",
       "do": "In EDGEquest_Q2, Regenerate one line of the scene `at_the_door`, or open EDGEwave's Voice Lines on the quest, so its takes get `.wem` files",
       "expect": "`voice.json` shows `wem` for the line",
       "done": true
      },
      {
       "n": "2",
       "do": "Save the story file",
       "expect": "The checklist's voice item counts that line; `loc\\en-us\\voiceovermap.json` is made and the `.xl` lists it under `vomaps:`",
       "done": true
      },
      {
       "n": "3",
       "do": "Rebuild or turn off EDGEdeck's `edgequest-q2-quest-files`, then **Pack** and **Install**",
       "expect": "No problems",
       "done": true
      },
      {
       "n": "4",
       "do": "Load the save and go home",
       "expect": "V speaks that line, female or male as V is, with its subtitle; the other lines show as text",
       "done": true
      },
      {
       "n": "5",
       "do": "Listen to the line's end",
       "expect": "Say whether it is cut short or runs into the next line",
       "done": true
      }
     ],
     "report": "Whether V spoke the line, and step 5's answer. If the game also needs a line length, EDGEwave can give each take's length.",
     "source": "EDGEquest docs/testing.md, \"In the game (Q2)\", test 10",
     "result": "Passed 2026-12-05 (the owner, with EDGEwave's session; EDGEwave's V2 step 17, recorded in EDGEwave ca98d48). Make wrote `loc\\en-us\\voiceovermap.json` with 4 rows, each with V's `_f_` and `_m_` `.wem`, listed under `vomaps:`; in the game a voiced line was heard in its voice, with its subtitle. No line-length entry was needed. Not covered: the other V gender, and whether the line was cut short."
    }
   ]
  },
  "Q5": {
   "summary": "Shipping: the docs, the stores, npm, Nexus Mods, and EDGEkit and EDGEchat listing EDGEquest.",
   "built": "0.1.0 released 2026-11-04 and 0.1.1 on 2026-11-06: VS Code Marketplace, Open VSX, GitHub, Nexus Mods (mod 35750) and `@edgemodders/edgequest-mcp` on npm. The wiki section is up to date with 0.1.1.",
   "left": [
    "A non-coder makes a small quest from the docs alone (the phase's own test).",
    "EDGEchat lists `edgequest-mcp` (EDGEchat #3); EDGEkit builds it in (EDGEkit #7)."
   ],
   "waitsOn": [
    "EDGEchat #3",
    "EDGEkit #7"
   ],
   "links": [
    {
     "label": "Getting started",
     "url": "https://edgemodders.github.io/EDGEquest/guide.html"
    },
    {
     "label": "EDGEquest on Nexus Mods",
     "url": "https://www.nexusmods.com/cyberpunk2077/mods/35750"
    }
   ],
   "updated": "2026-12-04"
  },
  "Q6": {
   "summary": "An assistant writes a whole quest from a few sentences, working through the quest's checklist with the other EDGE tools: voice from EDGEwave, places and people from EDGEbuilder, items from EDGEfab.",
   "built": "Not started; after Q5.",
   "updated": "2026-12-04"
  },
  "Q7": {
   "summary": "A quest calls REDnode packages' functions: a choice in a scene starts a mod's function in the game, and a beat can wait for one to finish.",
   "built": "Not started; after Q3.",
   "waitsOn": [
    "REDnode #22: a switch for calls from mods"
   ],
   "updated": "2026-12-04"
  },
  "Q8": {
   "summary": "Happenings: scripted moments in the city that are not a quest, made with the quest engine, as the game makes its own city scenes.",
   "built": "Direction agreed 2026-11-02; the details are a proposal. Experiments for the owner's Trauma Team arrival: X2 done 2026-11-03 in the game; X1 is next.",
   "waitsOn": [
    "EDGEbuilder #3: the stage",
    "REDnode #39 and REDcode #21: animations"
   ],
   "updated": "2026-12-04"
  },
  "H1": {
   "summary": "A happening file at a game place with V alone: when it appears, how often, sounds and a V-only scene when V arrives.",
   "built": "Not started; right after Q2.",
   "updated": "2026-12-04"
  },
  "H2": {
   "summary": "A stage from EDGEbuilder: props on and off, people at spots.",
   "built": "Not started.",
   "waitsOn": [
    "EDGEbuilder's stage (EDGEbuilder #3)"
   ],
   "updated": "2026-12-04"
  },
  "H3": {
   "summary": "Groups of happenings that take turns, and quests that switch happenings on and off.",
   "built": "Not started; after H2.",
   "updated": "2026-12-04"
  },
  "H4": {
   "summary": "Happenings around V: people and vehicles arriving wherever V is, an AV like MaxTac's.",
   "built": "Not started.",
   "waitsOn": [
    "REDnode, and Q7, for an AV"
   ],
   "updated": "2026-12-04"
  }
 }
};
