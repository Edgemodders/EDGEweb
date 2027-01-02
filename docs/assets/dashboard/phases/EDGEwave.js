window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEwave"] = {
 "checkedBy": "EDGEwave session, 2027-01-01 (A5 passed; #20 written). Earlier: EDGEwave session, 2027-01-01 (A5 built, its test written)",
 "phases": {
  "#13": {
   "summary": "Other tools (REDcode's Lip Sync tab, an assistant) ask EDGEwave to speak one line for a character with ElevenLabs, and get the WAV back with the time of every letter, so a face can move its mouth to it. EDGEwave keeps one list of character voices and asks once per tool before it spends your credits.",
   "built": "On main, not released. speakLine built 2026-11-20; Design a voice from a description 2026-11-21; the studio's voice tools send a game line after the rights question since 2026-11-29; the clone of a character's game lines, behind the same question, back in the voice picker since 2026-12-04 (main 06cc8c2).",
   "left": [
    "The next release, at the owner's word. The hand test passed 2026-12-05, every step."
   ],
   "refs": [
    "EW4"
   ],
   "notes": "The owner's rule (2026-11-29, standing since 2026-12-04): EDGEwave informs and asks, never refuses, since it cannot know whether the modder has the right to send the game's audio. A script never presses **I have the right to send it**.",
   "links": [
    {
     "label": "Speaking a line with timings (EDGEwave API)",
     "url": "https://edgemodders.github.io/EDGEwave/api.html#speaking-a-line-with-timings"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEwave/testing.html#speaking-a-line-with-timings"
    },
    {
     "label": "Issue #13",
     "url": "https://github.com/Edgemodders/EDGEwave/issues/13"
    }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "Speaking a line with timings (#13)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, with REDcode's Lip Sync tab for step 3",
     "ref": "EW4",
     "time": "about 30 minutes for steps 3, 7 and 8",
     "cost": "ElevenLabs credits: about one credit per character spoken (a short line is under 50). Steps 7 and 8 each make a voice clone on your account, which takes one of its voice slots until you delete it",
     "what": "A character's line is spoken in its voice with timings, and the game's own audio goes to ElevenLabs only after you confirm you have the right to send it.",
     "needs": [
      "EDGEwave's main in the F5 host: open `E:\\Modding\\Cyberpunk 2077\\EDGEwave` in VS Code, pull, and press F5 (**Run EDGEwave**). The installed EDGEwave 0.3.0 does not have steps 7 and 8 as written",
      "REDcode 0.10.17 or later installed (step 3 uses its Lip Sync tab; step 8 reads the game's lines through REDbridge)",
      "Your ElevenLabs key in REDcode's Keys",
      "A REDcode project open in the F5 window, such as `E:\\Modding\\Cyberpunk 2077\\Projects\\EDGEquest_Q2`"
     ],
     "before": "For step 8, to keep your own Character Voices list as it is, start the F5 window with `EDGEWAVE_HOME` set to an empty folder (the list and takes go there). Steps 7 and 8 send the game's audio to ElevenLabs once you press **I have the right to send it**: press it only if you have that right.",
     "steps": [
      {
       "n": "1",
       "done": true,
       "do": "**EDGEwave: Character Voices…** > **A voice for another character…** > `judy` > **Design a voice for judy from a description…**, describe her in a sentence",
       "expect": "Three voices to hear; a click plays one and the list stays open; **Keep Voice N** keeps it"
      },
      {
       "n": "1b",
       "done": true,
       "do": "**Character Voices…** > judy",
       "expect": "**Hear It**, **Design Again from Its Description…**, **Pick Another Voice…**, **Reveal in File Explorer**, **Forget It**"
      },
      {
       "n": "2",
       "done": true,
       "do": "A line for Judy from another tool's Lip Sync tab",
       "expect": "Asked once whether that tool may spend your credits; the line plays on the head; the same line again is free"
      },
      {
       "n": "3",
       "done": true,
       "do": "In REDcode's Lip Sync tab (**REDcode: Open Lip Sync**), pick a character not in Character Voices (panam, say), type a short new line and press Enter. In EDGEwave's voice picker, pick one of your account's voices (not Design, which costs more). Allow REDcode when asked. Then say a second line",
       "expect": "The picker is titled with the character, with **Design a voice for panam from a description…** first, then your voices; a toast says panam speaks as the voice picked; then **Allow REDcode** with the line's cost. **The line plays on the head, and the mouth moves with the words** (this is what is left to judge). The second line asks nothing and uses the same voice"
      },
      {
       "n": "4",
       "done": true,
       "do": "In a quest's Voice Lines, pick a voice for a speaker not in the list",
       "expect": "**Use It Everywhere** adds it to Character Voices, asked once"
      },
      {
       "n": "5",
       "done": true,
       "do": "Generate, Regenerate and **Previous** a line in Voice Lines",
       "expect": "`<take>.timings.json` beside each WAV, moved with `.previous` and Previous"
      },
      {
       "n": "6",
       "done": true,
       "do": "Ask an assistant for `voice_speak_line` with `character: \"judy\"`",
       "expect": "A take with timings under `%LOCALAPPDATA%\\EDGEwave\\lines\\judy\\`"
      },
      {
       "n": "7",
       "done": true,
       "do": "Warning: sends a game line's audio to ElevenLabs and spends credits. Open a game voice line in EDGEwave (Game Assets > a voice line > **Open in EDGEwave**). **Speak Line…** > **In the selected line's voice**, type a short line, **Speak**. First press **Read ElevenLabs' terms**, then **Speak** again and press **I have the right to send it**. Then **Re-Voice…** on the same line, and Re-Voice another game line into one of your voices",
       "expect": "**Read ElevenLabs' terms** opens their terms in your browser, and the question comes back. **I have the right to send it**: the line is cloned and spoken as a new track, with no second question about cloning. **Re-Voice…** on the same line asks nothing (once per line in a window). Another game line asks once. (Cancel, and a recording of your own asking nothing, passed by script on 2026-11-30)"
      },
      {
       "n": "8",
       "done": true,
       "do": "Warning: sends about two minutes of a character's game lines to ElevenLabs and makes a clone. With `EDGEWAVE_HOME` empty (see Before): **EDGEwave: Character Voices…** > **A voice for another character…** > `panam` > **Clone panam's voice from their game lines…**. First press Cancel. Then pick it again and press **I have the right to send it**. Then pick the clone for panam once more. Last, `v` (female) the same way",
       "expect": "The picker lists **Design a voice for panam from a description…**, then **Clone panam's voice from their game lines…** (saying it sends the game's audio and asks first), then your voices. A notification while the lines are read, then the question naming how many lines and about how many seconds, with **I have the right to send it**, **Read ElevenLabs' terms** and Cancel. Cancel: \"Cancelled: nothing was sent to ElevenLabs.\" and panam has no voice. **I have the right to send it**: \"cloning panam's voice\", then \"panam's voice is cloned from N of their lines…\", Character Voices lists panam as cloned, and Output › EDGEwave lists the lines used. Picking it again asks nothing and makes no second clone. For V female: only female V's lines (`_f_` in their names)"
      }
     ],
     "after": "Delete the test clones: **EDGEwave: ElevenLabs Voices Made by EDGEwave…** > Delete on each. Close the F5 window; an empty `EDGEWAVE_HOME` folder can be deleted.",
     "report": "For step 3, whether the voice and the mouth look right. For 7 and 8, each expect that differed, with its step number.",
     "result": "Passed 2026-12-05, every step. Steps 1, 1b, 2, 4, 5 and 6 passed (the owner, 2026-11-21 and 22). Step 3 ran by script 2026-11-27 (EDGEweb, REDcode 0.10.17), and its sound and mouth passed 2026-12-05 (the owner). Step 7's parts that send nothing ran by script 2026-11-30, as expected; its sending half passed 2026-12-05 (the owner). Step 8 (added 2026-12-04) passed 2026-12-05 (the owner).",
     "source": "EDGEwave docs/testing.md, \"Speaking a line with timings\", steps 1 to 8"
    }
   ]
  },
  "PK": {
   "summary": "Add to Project gets a row **Pick a game sound to replace…** on every mix: pick any game sound effect from the game's list, then override it or replace its event, with your mix. Before, the mix had to hold that game sound on a track already.",
   "built": "On main e64e68a (2026-12-04, the owner's go), not released. The smoke test with its new step passed on f353c55 (EDGEweb, 2026-12-04). Hand test step 14 passed, in the game too (the owner, reported 2026-12-05).",
   "left": [
    "The next release, at the owner's word."
   ],
   "refs": [
    "EW9"
   ],
   "notes": "Since 2026-12-04 (main 2da7c08) the override message names Pack and Play under REDnode as the other way to hear it; whether it swaps an EDGEwave override in a running game is untried, so the step uses Pack and Install.",
   "links": [
    {
     "label": "A3 Into the game: the routes",
     "url": "https://edgemodders.github.io/EDGEwave/a3-game.html"
    },
    {
     "label": "The test record",
     "url": "https://edgemodders.github.io/EDGEwave/testing.html#a3-into-the-game"
    }
   ],
   "updated": "2026-12-05",
   "tests": [
    {
     "name": "A3 Into the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor, then in the game",
     "ref": "EW9",
     "time": "about 20 minutes, with a game restart",
     "cost": "nothing",
     "what": "A mix with no game sound on it replaces a game sound picked from the list, and the game plays the mix in its place. Only step 14 belongs to this phase; steps 1 to 13 passed earlier.",
     "needs": [
      "EDGEwave's main in the F5 host: open `E:\\Modding\\Cyberpunk 2077\\EDGEwave` in VS Code, pull, and press F5 (**Run EDGEwave**)",
      "REDcode installed, and a REDcode project open in the F5 window (a scratch one is best, since the override goes into it)",
      "A sound file of your own (a WAV or MP3) that you will recognise",
      "The game, and a save where you can trigger the sound (for the katana: a save with a katana in the inventory)"
     ],
     "before": "The override replaces the game sound for every mod that installs this project, so use a scratch project and uninstall it after.",
     "steps": [
      {
       "n": "14",
       "do": "In EDGEwave's Project view, **+** (**Create a Sound in the Project…**). Drop your own sound file on the lanes (hold Shift while dropping). **Add to Project…**",
       "expect": "**A new sound for this project…** first, then **Pick a game sound to replace…**, saying no track in the mix is a game sound effect, then **Replace a game event by name…**",
       "done": true
      },
      {
       "n": "14",
       "do": "**Pick a game sound to replace…**, type `katana_equip` (with the underscore: with a space nothing matches), pick `w_melee_katana_equip`, and a variation if it asks. Pick **Override sound `<hash>`**",
       "expect": "The routes **Override sound `<hash>`**, **Replace the event…** and **Silence the event…**. After Override: a new lane, unchecked (at the bottom when this ran; on top since 2026-12-05, main 9c3546f), with the katana sound; a message naming the `.opuspak`; the saved mix keeps that track unchecked",
       "done": true
      },
      {
       "n": "14",
       "do": "**Add to Project…** again",
       "expect": "The katana sound listed under its own track, **not in the mix · last time**; the Pick row says the game sounds kept out of the mix are listed below. Picking it again adds no second lane",
       "done": true
      },
      {
       "n": "14",
       "do": "In REDcode, **Pack and Install** the project. Restart the game, load the save and equip the katana",
       "expect": "Your file alone, in place of the game's katana equip sound",
       "done": true
      }
     ],
     "after": "Uninstall the scratch project's mod (REDcode or EDGEdeck), so the katana sounds as before.",
     "report": "Heard or not: your file, the game's sound, or both.",
     "result": "Steps 1 to 13 passed (2026-10-20 to 2026-12-04). Step 14's editor part ran by script 2026-12-04 (EDGEweb, main 5cc9f23, REDcode 0.10.18): as expected. The in-game part passed: the owner's file plays in place of the katana equip sound (reported 2026-12-05).",
     "source": "EDGEwave docs/testing.md, \"A3 Into the game\", step 14"
    }
   ]
  },
  "#17": {
   "summary": "One speakLine take made into a .wem at the game path its caller asks for, so REDcode's made lines can be heard in the game with their own voice: wemOf in EDGEwave's API, voice_take_wem in its MCP server.",
   "built": "Released in 0.5.0 (2026-12-20): makeTakeWem in src/voiceWem.ts, the same Wwise, conversion and checks as a quest's lines; Wwise runs one take at a time.",
   "left": [
    "A take made this way, heard in the game: it needs REDcode's made lines to call wemOf (REDcode #51)"
   ],
   "waitsOn": [
    "REDcode #51: its made lines calling wemOf"
   ],
   "requests": [
    17
   ],
   "links": [
    {
     "label": "The test in EDGEwave's testing.md",
     "url": "https://edgemodders.github.io/EDGEwave/testing.html#one-take-as-a-wem"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "One take as a .wem (#17)",
     "status": "partly run",
     "ranBy": "script",
     "where": "in a terminal, then in the game",
     "time": "a few minutes",
     "cost": "nothing",
     "what": "A take becomes a Wwise Vorbis .wem, mono, 48 kHz, at its game path, and the game says it.",
     "needs": [
      "Wwise 2023.1.14 (Audiokinetic Launcher)",
      "EDGEwave main or 0.5.0",
      "for step 3: REDcode with its made lines calling wemOf (REDcode #51), and the game"
     ],
     "steps": [
      {
       "n": 1,
       "do": "EDGEWAVE_REAL_WWISE=1 npm test in the EDGEwave folder",
       "expect": "Every test passes, test/wem.test.ts with the real Wwise included",
       "done": true
      },
      {
       "n": 2,
       "do": "Start dist/mcp/edgewave-mcp.cjs with Node and call voice_take_wem with a take's WAV and a game path under the project's source/archive",
       "expect": "A Wwise Vorbis .wem, mono, 48 kHz, at that path; a path outside source/archive refused with its reason",
       "done": true
      },
      {
       "n": 3,
       "do": "In REDcode, make a line with Lip Sync, pack it, and hear it in the game",
       "expect": "The line in its voice, with its subtitle"
      }
     ],
     "result": "Steps 1 and 2 passed by script on 2026-12-18 (100 of 100 with the real Wwise; voice_take_wem over stdio). Step 3 waits on REDcode #51."
    }
   ]
  },
  "#18": {
   "summary": "EDGEwave finds REDbridge under its Linux name (REDbridge, not REDbridge.exe), so EDGEkit's Linux build can read the ElevenLabs key from REDcode's Keys.",
   "built": "Released in 0.5.0 (2026-12-20): bridgeFile and findBridge in src/keyStore.ts. Nothing is released for Linux until the owner says so.",
   "left": [
    "Tried on EDGEkit's Linux build, on the owner's Pop!_OS laptop (EDGEkit #11)"
   ],
   "waitsOn": [
    "EDGEkit's Linux test (EDGEkit #11)"
   ],
   "requests": [
    18
   ],
   "links": [
    {
     "label": "The test in EDGEwave's testing.md",
     "url": "https://edgemodders.github.io/EDGEwave/testing.html#redbridge-under-its-linux-name"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "REDbridge under its Linux name (#18)",
     "status": "partly run",
     "ranBy": "script",
     "where": "in a terminal, then on Linux",
     "time": "minutes",
     "cost": "nothing",
     "what": "Each platform takes its own REDbridge, so EDGEwave reads the key store on Linux too.",
     "needs": [
      "EDGEwave main or 0.5.0",
      "for step 2: EDGEkit's Linux build with REDcode's Linux REDbridge"
     ],
     "steps": [
      {
       "n": 1,
       "do": "npm test in the EDGEwave folder (test/keyStore.test.ts, findBridge)",
       "expect": "With both names in one folder, Windows takes REDbridge.exe and Linux takes REDbridge, from the setting, REDcode's folder and the PATH",
       "done": true
      },
      {
       "n": 2,
       "do": "On EDGEkit's Linux build, open Speak Line... in EDGEwave, or ask the MCP server for voice_status",
       "expect": "EDGEwave finds REDbridge and reads the ElevenLabs key from REDcode's Keys"
      }
     ],
     "result": "Step 1 passes in every unit test run since 2026-12-18. Step 2 waits on EDGEkit's Linux test."
    }
   ]
  },
  "A4": {
   "summary": "Search all of the game's audio from the editor: voice lines by what they say, sound events by name and tags, and which recordings each event plays, built from the player's own game (nothing from SoundDB).",
   "built": "Released in 0.6.0 (2026-12-31). Step 1 (2026-12-22): voice lines with their subtitles in Game Assets' Search. Step 2 (2026-12-24): the Sound Search tab and MCP sound_search. Step 3 (2026-12-30): the game's sound banks through REDbridge's sound.graph: an event's sounds and how it chooses, a music cue's tracks played in the editor, sound:<id>, Game Assets' Music rows named.",
   "left": [],
   "waitsOn": [
    "For modders to get step 3: REDcode bundling a REDbridge with #33. REDbridge 0.26.0 has it (2026-12-31); REDcode 0.10.20 bundles 0.25.0. Until then the bank index is off and says so once."
   ],
   "links": [
    {
     "label": "Design: The index",
     "url": "https://edgemodders.github.io/EDGEwave/design.html"
    },
    {
     "label": "Tests",
     "url": "https://github.com/Edgemodders/EDGEwave/blob/main/docs/testing.md"
    }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "A4 step 1: voice lines by their words",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "what": "Game Assets' Search finds voice lines by what they say. Passed 2026-12-25 (EDGEweb's runs; step 3's look Yes by the owner)."
    },
    {
     "name": "Sound Search",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "what": "The Sound Search tab with field terms, pages and details. Passed by EDGEweb's runs 2026-12-28 and 29; the looks Yes by the owner; step 7 in the game 2026-12-29."
    },
    {
     "name": "The sound banks (A4 step 3)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "Which recordings each event plays and how it chooses, read from the game's banks. Passed by EDGEweb's run 2026-12-30 (b0a61c9).",
     "needs": [
      "A REDcode project open",
      "redcode.bridgePath set to a REDbridge built from its main (step 7 without it)"
     ],
     "steps": [
      {
       "n": 1,
       "do": "Open Sound Search, search mus_q307_coma_START",
       "expect": "The first time a notice, reading the game's sound banks; details: Plays one of 4 sounds, chosen by a switch or state; Play, Play in the Game, Open in EDGEwave; File 1 to 4 each with Play and Open",
       "done": true
      },
      {
       "n": 2,
       "do": "Play",
       "expect": "The Hear tab plays the cue's four tracks in the editor, with no game",
       "done": true
      },
      {
       "n": 3,
       "do": "Click a file's id",
       "expect": "The search becomes sound:<id>: the events that play that file",
       "done": true
      },
      {
       "n": 4,
       "do": "Search w_melee_katana_equip",
       "expect": "Plays one of 3 sounds, chosen at random or in sequence",
       "done": true
      },
      {
       "n": 5,
       "do": "Game Assets: open Music",
       "expect": "Each file names the event that plays it; the tooltip lists them",
       "done": true
      },
      {
       "n": 6,
       "do": "Game Assets: Search... q307_coma",
       "expect": "Music holds the cue's files",
       "done": true
      },
      {
       "n": 7,
       "do": "With REDcode's own REDbridge 0.25.0: the same searches",
       "expect": "As before step 3; the output says once that the bank index is off and why",
       "done": true
      }
     ]
    }
   ]
  },
  "A5": {
   "summary": "Find the sounds of the game's things: which sounds a weapon, vehicle or door plays, and each radio station's tracks, read from the player's own game.",
   "built": "Released in 0.7.0 (2027-01-01; built e29632a): Sound Search's object: (the events a weapon, vehicle, door or other thing plays, by its audio entry's name) and radio: (a station's tracks), and an event's Used by list; MCP sound_search the same. From the game's audio metadata (base and ep1 cooked_metadata.audio_metadata) through REDcode. Subtitles, scenes and V's gender came with A4 (0.6.0).",
   "left": [
    "Later, not planned yet: TweakDB item names beside the audio entries, browse lists, a station's track list played"
   ],
   "waitsOn": [],
   "notes": "Not checked yet: how TweakDB's 16 stations map to the metadata's names (by name, not index; HKGN has no obvious match), and which radio track events have recordings EDGEwave can play.",
   "links": [
    {
     "label": "Design: A5 plan",
     "url": "https://edgemodders.github.io/EDGEwave/design.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Objects and radios (A5)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "Sound Search finds an item's sounds and a station's tracks, and says who plays an event. Passed by EDGEweb's run 2027-01-01 on e29632a.",
     "needs": [
      "EDGEwave main e29632a or later, F5",
      "A REDcode project open; any REDbridge REDcode bundles"
     ],
     "steps": [
      {
       "n": 1,
       "do": "Open Sound Search, search object:katana",
       "expect": "The first time, a notice reading which sounds the game's things and radio stations play; then w_melee_katana_equip, _impact_block, _impact_basic and more",
       "done": true
      },
      {
       "n": 2,
       "do": "Pick w_melee_katana_equip",
       "expect": "Used by lists the katana's audio entries, each melee weapon configuration: equip sound",
       "done": true
      },
      {
       "n": 3,
       "do": "Click audio_melee_metadata_katana in Used by",
       "expect": "The search becomes object:audio_melee_metadata_katana: the katana's 19 events",
       "done": true
      },
      {
       "n": 4,
       "do": "Search radio:att_rock",
       "expect": "The station's 15 tracks, such as mus_radio_01_att_rock_chippin_in",
       "done": true
      },
      {
       "n": 5,
       "do": "Pick mus_radio_01_att_rock_chippin_in",
       "expect": "Used by starts with Radio radio_station_01_att_rock (a track), then the playlists that play it, such as radio_playlist_afterlife_default",
       "done": true
      },
      {
       "n": 6,
       "do": "Search object:att_rock",
       "expect": "Nothing: a station is radio:",
       "done": true
      },
      {
       "n": 7,
       "do": "MCP sound_search with object:katana",
       "expect": "The same events, each with usedBy and usedCount",
       "done": true
      }
     ]
    }
   ]
  },
  "A6": {
   "summary": "EDGEwave inside the rest of the EDGE platform: assistants (MCP), playing events in the running game through REDnode, and sounds in REDnode packages.",
   "built": "Released in parts: the MCP server and its tools (0.2.0 on), Play in the Game through REDnode's editor channel (0.2.0), Add to Project's REDnode package route (0.2.0), Connect an Assistant for seven apps (0.6.0).",
   "left": [
    "Effects that change in the running game (REDnode's Sound API S3)",
    "Playing an edited sound in the game without packing (REDnode S2 to S4)"
   ],
   "waitsOn": [
    "REDnode's Sound API S2 to S4 (REDnode docs/sound.md); not started there"
   ],
   "links": [
    {
     "label": "Design: phases",
     "url": "https://edgemodders.github.io/EDGEwave/design.html#phases"
    }
   ],
   "updated": "2027-01-01",
   "tests": []
  },
  "#20": {
   "summary": "Other EDGE tools that show game files (REDcode's Game Assets, EDGEdb) offer Open in EDGEwave on a .wem, found the same way for every tool.",
   "built": "Released in 0.7.0 (2027-01-01; built eb76590): package.json's edgemodders.opens claims .wem for edgewave.openSound, arg path, label Open in EDGEwave; openSound takes a plain path too. REDcode's Open In... is on its main (6efd63b), after 0.10.20.",
   "left": [],
   "requests": [
    20
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Open In... a game .wem (#20)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "5 minutes",
     "cost": "nothing",
     "what": "REDcode's Open In... on a game .wem lists Open in EDGEwave, which opens it. Passed by EDGEweb's run 2027-01-01 on 958bc17.",
     "needs": [
      "EDGEwave main eb76590 or later, F5",
      "REDcode main 6efd63b or later beside it",
      "A REDcode project open"
     ],
     "steps": [
      {
       "n": 1,
       "do": "REDcode's Game Assets: right-click a voice line's .wem (base\\localization\\en-us\\vo), Open In...",
       "expect": "Open in EDGEwave, then Open in REDcode last",
       "done": true
      },
      {
       "n": 2,
       "do": "Pick Open in EDGEwave",
       "expect": "EDGEwave opens the line as a new sound; Output > EDGEwave has Open sound: {\"path\":...}",
       "done": true
      },
      {
       "n": 3,
       "do": "Run edgewave.openSound with a plain game path (a string)",
       "expect": "The same",
       "done": true
      }
     ]
    }
   ]
  },
  "A5x": {
   "summary": "A5's smaller extras: find a weapon by the name the player sees, see a gun's sounds, and browse every thing and radio station in Sound Search.",
   "built": "On main, not released (2027-01-02): 1 (526bcba) TweakDB's weapon names in object: and Used by, and a gun's settings group gets the events of the entries it names; 2 (715ee77) object:* and radio:* and the Things and Radio buttons.",
   "left": [
    "3: a station's tracks played in order in the editor, after REDcode bundles REDbridge 0.26.0 (the bank index's .wem files; unverified that radio tracks have them)"
   ],
   "waitsOn": [
    "3 only: REDcode bundling REDbridge 0.26.0"
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "A5 extras: weapon names and browsing",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "Sound Search finds weapons by their shown names, lists a gun's sounds, and browses things and stations. Passed by EDGEweb's run 2027-01-02 on 715ee77.",
     "needs": [
      "EDGEwave main 715ee77 or later, F5",
      "A REDcode project open"
     ],
     "steps": [
      {
       "n": 1,
       "do": "Open Sound Search, search object:\"widow maker\"",
       "expect": "The notice once (the index made again), then the Achilles' events",
       "done": true
      },
      {
       "n": 2,
       "do": "Pick one of them",
       "expect": "Used by has wea_set_achilles with (M-179e Achilles, Widow Maker, ...) beside it, weapon settings group: player settings, ...",
       "done": true
      },
      {
       "n": 3,
       "do": "Search object:katana",
       "expect": "As before, 27 events or more; Used by shows the katana's shown names beside audio_melee_metadata_katana",
       "done": true
      },
      {
       "n": 4,
       "do": "MCP sound_search object:achilles",
       "expect": "Hits whose usedBy rows carry shown",
       "done": true
      },
      {
       "n": 5,
       "do": "Search radio:*",
       "expect": "Every station's tracks; the buttons include Radio with the stations and their counts",
       "done": true
      },
      {
       "n": 6,
       "do": "Click a station's button",
       "expect": "radio:<station> is added: that station's tracks",
       "done": true
      },
      {
       "n": 7,
       "do": "Search object:*",
       "expect": "Every event a thing plays, a page at a time; the buttons include Things",
       "done": true
      }
     ]
    }
   ]
  }
 }
};
