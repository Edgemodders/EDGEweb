---
title: EDGEwave and AI assistants
nav_title: Assistants
section: EDGEwave
order: 8
description: "Let an AI assistant such as Claude use EDGEwave for you: search the game's voice lines and sound events, make a sound into a new event for a quest, voice a quest's lines, and speak a character's line. How to connect Claude Code, Claude Desktop and other assistants, how the server reads your ElevenLabs key, and every tool."
reviewed: 2027-01-01
---

# EDGEwave and <span class="y">assistants</span>

An AI assistant can do some of EDGEwave's work for you. You ask in plain words, such as "find the music cues for the Dex meeting" or "find Judy's lines in q307", and the assistant searches the game's sound events and voice lines. It can also turn a WAV file into a new sound event in your project, voice a quest's lines, and speak a single line in a character's voice.

It works because EDGEwave comes with an **MCP server**: a small program that offers these abilities to an assistant as tools. [MCP](../glossary.html#mcp-server) is the standard way AI assistants use tools. The main assistant on this page is [Claude Code](https://claude.com/claude-code), Anthropic's assistant that runs in a terminal or inside VS Code. Since EDGEwave 0.6.0, **Connect an Assistant** also sets up Claude Desktop, Codex and others.

The assistant gets eight tools, not the whole studio. Editing, mixing and Add to Project's other routes are done with the buttons.

| On this page | |
|---|---|
| [What you can ask](#what-you-can-ask) | Examples, and what comes back |
| [Connect an assistant](#connect-an-assistant) | The Connect list, Claude Code in three steps |
| [The ElevenLabs key](#the-elevenlabs-key) | Only for voices, read from REDcode's Keys |
| [Other assistants](#other-assistants) | VS Code's own agents, other clients |
| [The tools](#the-tools) | All eight |
| [Good to know](#good-to-know) | Credits, the event list, what it can write |

## What you can ask

| Ask | What comes back |
|---|---|
| "Find Judy's lines in q307 where she says 'wake up'." | The lines, best first, each with its words, speaker, quest, scene and file, from `sound_search` |
| "Which events have the tag Melee and katana in their name?" | The katana's melee events, with their tags and recordings |
| "Which sounds does the katana play, and what for?" | The events of the katana's audio entries, from `sound_search` with `object:katana`. Each says which things play it and what for, such as "melee weapon configuration: equip sound" |
| "Which tracks does the radio station att_rock play?" | The station's tracks, from `radio:att_rock` |
| "Search the game's sound events for an airdrop landing." | Matching events, such as `sa_airdrop_package_land`, with their lengths and tags |
| "Which music cues does the quest q001 have for meeting Dex?" | The `mus_q001_...` cues that start and stop that music |
| "Which sounds does my project `C:\Mods\my_quest` already have?" | The project's own named sounds first, then the game's |
| "Make `C:\Sounds\knock.wav` a sound my quest can play, in my project `C:\Mods\my_quest`. Call it knock." | A new event, `edgewave_knock`, written into the project. Then pack and install, as in [A new sound for this project](into-the-game.html#a-new-sound-for-this-project) |
| "Which ElevenLabs voices do I have that sound like an older man?" | Voices from your account. Needs your key |
| "Voice the lines of my quest with EDGEwave." | With [EDGEquest](../edgequest/) connected too: a take for each line, as in [Voice a quest](voice-lines.html#voice-a-quest). Needs your key, and spends credits |
| "Have Judy say 'Took you long enough.', tired." | A WAV of the line in Judy's [character voice](voices.html#character-voices), with its timings. Needs your key and a voice for `judy` set in VS Code. A new line spends credits; the same line again is free |

<a id="connect-claude-code"></a>

## Connect an assistant

The server comes with the EDGEwave extension. [EDGEchat](../edgechat/), the EDGE plugin for Claude Code, does not include EDGEwave today, so you connect it here.

**Connect an Assistant (MCP)...** is in the command palette (`Ctrl+Shift+P`) as **EDGEwave: Connect an Assistant (MCP)...**, and in the Desk view's **...** menu. Since EDGEwave 0.6.0 it shows the same list as the other EDGE tools:

| Row | What it does |
|---|---|
| **Connect Claude Code**, **Connect Codex** | One row for each that EDGEwave finds on your PC, with its state (table below). Picking it runs that assistant's own command to add EDGEwave, after removing an older EDGEwave entry of yours |
| **Connect Claude Desktop**, **Connect Gemini CLI**, **Connect Cursor**, **Connect Windsurf**, **Connect OpenCode** | One row for each app whose settings folder EDGEwave finds. Picking it writes EDGEwave's entry into that app's own settings file. It keeps a copy of the file beside it first, and leaves every other entry as it was. Close Claude Desktop before you pick its row |
| **Copy the ... command**, **Copy the ... entry** | The same, to add yourself: a command to paste in a terminal, or an entry for the app's settings file. Not shown for an assistant the EDGE plugin already connects |
| **Copy a JSON entry** | For any other assistant that speaks MCP: an entry for its settings file |
| **Reveal the server file** | Shows the server file in File Explorer |

What a Connect row can say:

| It says | Meaning |
|---|---|
| connected | EDGEwave's tools are there in every session |
| connected in this folder only | Your entry applies to the open folder alone. Connect adds it for every session |
| connected by the EDGE plugin | The EDGE plugin for Claude Code brings EDGEwave's tools already. Connect adds nothing, since a second entry would run every tool twice |
| connected twice | The EDGE plugin brings the tools and an entry of your own is there too, so every tool runs twice. Picking the row changes nothing: it warns you and offers **Copy the Remove Command**, the lines that remove your entry, to run yourself |
| its command isn't on the PATH | EDGEwave found the assistant's settings folder, but not its command. Copy the command and run it where the assistant works |

When a connection fails, the message offers **Copy the Command** (or **Copy the Entry**) and **Show Log**.

Connect Claude Code and Connect Claude Desktop passed the developer's test with their real settings. Codex, Gemini CLI, Cursor, Windsurf and OpenCode were not tried with the real apps: only with stand-in settings files.

### Claude Code, step by step

1. In VS Code, press `Ctrl+Shift+P` and run **EDGEwave: Connect an Assistant (MCP)...**.
2. Choose **Connect Claude Code**. It doesn't ask about your ElevenLabs key: the server reads it from REDcode's Keys itself. See [The ElevenLabs key](#the-elevenlabs-key).
3. Start a **new** Claude Code session. A session that was already open doesn't see the new tools.

| What you should see | |
|---|---|
| Step 1 | The list, with **Connect Claude Code** and its state, such as `connected` |
| After step 2 | "EDGEwave is connected to Claude Code. Start a new Claude Code session in your project's folder and ask it to find a sound event, or to voice a quest's lines. It reads your ElevenLabs key from REDcode's Keys, through REDbridge." |
| After step 3 | Ask "Which EDGEwave tools do you have?": Claude lists `sound_search`, `sound_events`, `sound_custom`, `voice_lines`, `voice_status`, `voice_voices`, `voice_speak_line` and `voice_take_wem`. Or run `claude mcp list` in a terminal: `edgewave` shows as connected |

This connects EDGEwave for every Claude Code session on your PC, whichever folder you start it in, and replaces an older connection. You don't need to install anything else: if you don't have [Node.js](https://nodejs.org/) 20 or later, the server runs with the copy built into VS Code. If EDGEwave can't find Claude Code's `claude` command, it offers to copy the line for you to run yourself.

### Claude Desktop and the other apps

Pick the app's **Connect** row. The message says where EDGEwave's entry went, the name of the copy it kept (`<file>.<date>.edgewave-backup`), and how that app takes the new entry: Claude Desktop, quit it from its icon by the clock and start it again; Gemini CLI and OpenCode, a new session; Cursor and Windsurf, a restart or their MCP settings. The row says `connected` the next time you open the list.

All the EDGE servers, side by side: [Connect Claude Code](../connect-claude-code.html).

{% include shot.html caption="Connect an Assistant" src="/assets/shots/edgewave/assistants-connect.png" alt="The list titled EDGEwave: Connect an Assistant (MCP): Connect Claude Code, Connect Claude Desktop, Copy the Claude Code command, Copy the Claude Desktop entry, Copy a JSON entry and Reveal the server file." shows="The list titled 'EDGEwave: Connect an Assistant (MCP)' in VS Code: Connect Claude Code, Connect Claude Desktop, Copy the Claude Code command, Copy the Claude Desktop entry, Copy a JSON entry and Reveal the server file." %}

## The ElevenLabs key

Only the voice tools need a key: `voice_lines`, `voice_voices` and `voice_speak_line`. Sound Search, searching sound events and making a new event work without one.

Since EDGEwave 0.3.0 no assistant holds your key. The server reads it from [REDcode's Keys](voices.html#your-key), the store every EDGE tool shares, each time a voice tool needs it. So a key you change or remove in REDcode's Keys counts at once, and REDcode's Keys view lists "EDGEwave MCP" among the tools that read it.

| | |
|---|---|
| **Connected with EDGEwave 0.2.0** | That connection may hold your key in Claude Code's settings file, in plain text. Connect again: the new connection replaces it with one that holds no key. **Connect Claude Code** says so when it finds the old one, and so does the message when your key moves to REDcode's Keys |
| **With a REDcode older than 0.10.16** | No Keys. When you connect any assistant, EDGEwave asks "Give the assistant your ElevenLabs key too?". **Yes** puts the key in the assistant's entry, which keeps it **in its own settings file, in plain text**. **No** keeps it in VS Code, and the voice tools don't work for the assistant. A command or entry you copy shows `<key>` in its place, never the key itself |

## Other assistants

| Assistant | How |
|---|---|
| **Agents inside VS Code** (1.101 or later) | Nothing to do: they see EDGEwave's tools by themselves, and the server reads your key from REDcode's Keys |
| **Claude Desktop, Codex, Gemini CLI, Cursor, Windsurf, OpenCode** | Their own **Connect** row in the same list, when EDGEwave finds them. See [Connect an assistant](#connect-an-assistant) |
| **Another MCP client** | In the same list, choose **Copy a JSON entry** and paste it into the client's MCP settings. **Copy the Claude Code command** gives the one-line command instead. Neither holds your key |
| **By hand** | **Reveal the server file** shows it: `%LOCALAPPDATA%\EDGEwave\mcp\edgewave-mcp.cjs`. Any MCP client can run it with Node.js 20 or later. It reads the key from REDcode's Keys, or from the environment variable `ELEVENLABS_API_KEY` when that is set |

The server needs no VS Code to run. It reads EDGEwave's settings from VS Code's settings file.

## The tools

| Tool | Does | Writes? |
|---|---|---|
| `sound_search` | The [Sound Search](finding.html#sound-search) tab's search: the game's voice lines by what they say, who says them, their quest or scene, and its sound events by name, tag or hash, with the same fields (`speaker:judy`, `quest:q307`, `tag:melee`, `music:yes`). Best first, with the most common speakers, quests and tags. Since EDGEwave 0.7.0, also [`object:` and `radio:`](finding.html#things-and-radio-stations): the events a weapon, vehicle or door plays, and a radio station's tracks. Each event then has `usedBy`, the things and stations that play it (each with `name`, `kind` and `what`, what for), at most 24, and `usedCount`, how many in all. Once EDGEwave can read [the sound banks](finding.html#the-sound-banks), also how an event chooses its sounds and a music cue's files | No |
| `sound_events` | Searches the game's sound events by words, tags or hash. It can keep to music cues, or to events marked for quests. With a project's folder, the project's own sounds come first | No |
| `sound_custom` | Makes a WAV file into a new event, `edgewave_<name>`, in a project: a sound effect with a position, or music that plays the same everywhere | Yes, into the project |
| `voice_lines` | Voices a quest's lines through ElevenLabs and saves the takes and their record. With Wwise on the PC it also makes the [`.wem` files the game plays](voice-lines.html#real-dialogue-through-wwise) | Yes, into the project. Spends credits |
| `voice_status` | Says which lines of a quest are voiced, changed or missing, and how many takes have their `.wem` | No |
| `voice_voices` | Lists the voices in your ElevenLabs account, with a search | No |
| `voice_speak_line` | Speaks one line in a character's voice, or a voice you name, with how it is spoken, such as `tired, quiet`. Gives back the WAV and its timings, for lip sync. The character's voice must be in [Character voices](voices.html#character-voices), set in VS Code | Yes, into EDGEwave's own folder. Spends credits for a new line |
| `voice_take_wem` | Makes a line from `voice_speak_line` a `.wem`, the format of the game's dialogue, through [your own Wwise](voice-lines.html#real-dialogue-through-wwise). The game plays it only when a mod's voice-over map names it. Not yet heard in the game | Yes, into the project, replacing a file of that name. Free |

## Good to know

- **`voice_lines` and `voice_speak_line` do not ask first.** An assistant that decides to voice lines does so, and each new line spends ElevenLabs credits. If you want a say, tell the assistant to ask you before it voices anything.
- **The event list comes from VS Code.** `sound_events` reads a list EDGEwave builds from your game. If the assistant says EDGEwave has not read the game's sound events yet, open VS Code with a REDcode project, click EDGEwave's icon and unfold **Sound effects** in Game Assets once. Then ask again.
- **So do the voice lines.** `sound_search` reads the voice lines EDGEwave read from your game. If the assistant says EDGEwave has not read them yet, open VS Code with REDcode and EDGEwave and search once in Game Assets or Sound Search. Then ask again.
- **And what the game's things play.** `object:`, `radio:` and `usedBy` come from what EDGEwave read in VS Code from the game's audio metadata. Until then `object:` and `radio:` find nothing and events have no `usedBy`. Search once in Sound Search in VS Code, then ask again.
- **A new event needs packing.** `sound_custom` only writes into the project. The game plays the sound after you switch on [the REDmod setting](into-the-game.html#the-redmod-setting), **Pack and Install**, and start the game with **Run Game**.
- **An open Voice Lines tab follows along.** While the assistant voices lines, each row in the tab flashes as its take changes.
- **Privacy.** The server makes no network calls of its own. Only the voice tools reach ElevenLabs, as on [Voice tools](voices.html#cost-privacy-and-your-key). What the assistant itself sends to its maker is that assistant's business.
