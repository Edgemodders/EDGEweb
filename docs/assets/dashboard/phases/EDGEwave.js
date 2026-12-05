window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEwave"] = {
 "checkedBy": "EDGEwave session, 2026-12-05, from EDGEwave's docs/testing.md at main 8a14211",
 "phases": {
  "#13": {
   "summary": "Other tools (REDcode's Lip Sync tab, an assistant) ask EDGEwave to speak one line for a character with ElevenLabs, and get the WAV back with the time of every letter, so a face can move its mouth to it. EDGEwave keeps one list of character voices and asks once per tool before it spends your credits.",
   "built": "On main, not released. speakLine built 2026-11-20; Design a voice from a description 2026-11-21; the studio's voice tools send a game line after the rights question since 2026-11-29; the clone of a character's game lines, behind the same question, back in the voice picker since 2026-12-04 (main 06cc8c2).",
   "left": [
    "The next release, at the owner's word. The hand test passed 2026-12-05, every step."
   ],
   "refs": ["EW4"],
   "notes": "The owner's rule (2026-11-29, standing since 2026-12-04): EDGEwave informs and asks, never refuses, since it cannot know whether the modder has the right to send the game's audio. A script never presses **I have the right to send it**.",
   "links": [
    { "label": "Speaking a line with timings (EDGEwave API)", "url": "https://edgemodders.github.io/EDGEwave/api.html#speaking-a-line-with-timings" },
    { "label": "The test record", "url": "https://edgemodders.github.io/EDGEwave/testing.html#speaking-a-line-with-timings" },
    { "label": "Issue #13", "url": "https://github.com/Edgemodders/EDGEwave/issues/13" }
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
      { "n": "1", "done": true, "do": "**EDGEwave: Character Voices…** > **A voice for another character…** > `judy` > **Design a voice for judy from a description…**, describe her in a sentence", "expect": "Three voices to hear; a click plays one and the list stays open; **Keep Voice N** keeps it" },
      { "n": "1b", "done": true, "do": "**Character Voices…** > judy", "expect": "**Hear It**, **Design Again from Its Description…**, **Pick Another Voice…**, **Reveal in File Explorer**, **Forget It**" },
      { "n": "2", "done": true, "do": "A line for Judy from another tool's Lip Sync tab", "expect": "Asked once whether that tool may spend your credits; the line plays on the head; the same line again is free" },
      { "n": "3", "done": true, "do": "In REDcode's Lip Sync tab (**REDcode: Open Lip Sync**), pick a character not in Character Voices (panam, say), type a short new line and press Enter. In EDGEwave's voice picker, pick one of your account's voices (not Design, which costs more). Allow REDcode when asked. Then say a second line", "expect": "The picker is titled with the character, with **Design a voice for panam from a description…** first, then your voices; a toast says panam speaks as the voice picked; then **Allow REDcode** with the line's cost. **The line plays on the head, and the mouth moves with the words** (this is what is left to judge). The second line asks nothing and uses the same voice" },
      { "n": "4", "done": true, "do": "In a quest's Voice Lines, pick a voice for a speaker not in the list", "expect": "**Use It Everywhere** adds it to Character Voices, asked once" },
      { "n": "5", "done": true, "do": "Generate, Regenerate and **Previous** a line in Voice Lines", "expect": "`<take>.timings.json` beside each WAV, moved with `.previous` and Previous" },
      { "n": "6", "done": true, "do": "Ask an assistant for `voice_speak_line` with `character: \"judy\"`", "expect": "A take with timings under `%LOCALAPPDATA%\\EDGEwave\\lines\\judy\\`" },
      { "n": "7", "done": true, "do": "Warning: sends a game line's audio to ElevenLabs and spends credits. Open a game voice line in EDGEwave (Game Assets > a voice line > **Open in EDGEwave**). **Speak Line…** > **In the selected line's voice**, type a short line, **Speak**. First press **Read ElevenLabs' terms**, then **Speak** again and press **I have the right to send it**. Then **Re-Voice…** on the same line, and Re-Voice another game line into one of your voices", "expect": "**Read ElevenLabs' terms** opens their terms in your browser, and the question comes back. **I have the right to send it**: the line is cloned and spoken as a new track, with no second question about cloning. **Re-Voice…** on the same line asks nothing (once per line in a window). Another game line asks once. (Cancel, and a recording of your own asking nothing, passed by script on 2026-11-30)" },
      { "n": "8", "done": true, "do": "Warning: sends about two minutes of a character's game lines to ElevenLabs and makes a clone. With `EDGEWAVE_HOME` empty (see Before): **EDGEwave: Character Voices…** > **A voice for another character…** > `panam` > **Clone panam's voice from their game lines…**. First press Cancel. Then pick it again and press **I have the right to send it**. Then pick the clone for panam once more. Last, `v` (female) the same way", "expect": "The picker lists **Design a voice for panam from a description…**, then **Clone panam's voice from their game lines…** (saying it sends the game's audio and asks first), then your voices. A notification while the lines are read, then the question naming how many lines and about how many seconds, with **I have the right to send it**, **Read ElevenLabs' terms** and Cancel. Cancel: \"Cancelled: nothing was sent to ElevenLabs.\" and panam has no voice. **I have the right to send it**: \"cloning panam's voice\", then \"panam's voice is cloned from N of their lines…\", Character Voices lists panam as cloned, and Output › EDGEwave lists the lines used. Picking it again asks nothing and makes no second clone. For V female: only female V's lines (`_f_` in their names)" }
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
   "refs": ["EW9"],
   "notes": "Since 2026-12-04 (main 2da7c08) the override message names Pack and Play under REDnode as the other way to hear it; whether it swaps an EDGEwave override in a running game is untried, so the step uses Pack and Install.",
   "links": [
    { "label": "A3 Into the game: the routes", "url": "https://edgemodders.github.io/EDGEwave/a3-game.html" },
    { "label": "The test record", "url": "https://edgemodders.github.io/EDGEwave/testing.html#a3-into-the-game" }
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
      { "n": "14", "do": "In EDGEwave's Project view, **+** (**Create a Sound in the Project…**). Drop your own sound file on the lanes (hold Shift while dropping). **Add to Project…**", "expect": "**A new sound for this project…** first, then **Pick a game sound to replace…**, saying no track in the mix is a game sound effect, then **Replace a game event by name…**", "done": true },
      { "n": "14", "do": "**Pick a game sound to replace…**, type `katana_equip` (with the underscore: with a space nothing matches), pick `w_melee_katana_equip`, and a variation if it asks. Pick **Override sound `<hash>`**", "expect": "The routes **Override sound `<hash>`**, **Replace the event…** and **Silence the event…**. After Override: a new lane, unchecked (at the bottom when this ran; on top since 2026-12-05, main 9c3546f), with the katana sound; a message naming the `.opuspak`; the saved mix keeps that track unchecked", "done": true },
      { "n": "14", "do": "**Add to Project…** again", "expect": "The katana sound listed under its own track, **not in the mix · last time**; the Pick row says the game sounds kept out of the mix are listed below. Picking it again adds no second lane", "done": true },
      { "n": "14", "do": "In REDcode, **Pack and Install** the project. Restart the game, load the save and equip the katana", "expect": "Your file alone, in place of the game's katana equip sound", "done": true }
     ],
     "after": "Uninstall the scratch project's mod (REDcode or EDGEdeck), so the katana sounds as before.",
     "report": "Heard or not: your file, the game's sound, or both.",
     "result": "Steps 1 to 13 passed (2026-10-20 to 2026-12-04). Step 14's editor part ran by script 2026-12-04 (EDGEweb, main 5cc9f23, REDcode 0.10.18): as expected. The in-game part passed: the owner's file plays in place of the katana equip sound (reported 2026-12-05).",
     "source": "EDGEwave docs/testing.md, \"A3 Into the game\", step 14"
    }
   ]
  }
 }
};
