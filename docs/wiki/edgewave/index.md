---
title: EDGEwave
nav_title: Overview
section: EDGEwave
order: 0
description: "EDGEwave, the EDGE platform's sound studio for Cyberpunk 2077: find a game sound, edit and mix it inside VS Code, put it into your mod, and make new sounds and voices with ElevenLabs."
reviewed: 2027-01-01
---

# EDGE<span class="y">wave</span>

EDGEwave is the EDGE platform's sound studio for Cyberpunk 2077. It runs inside VS Code. Find one of the game's sounds, such as the sound of V drawing a katana, and listen to it. Open it, cut it, fade it, layer other sounds on it or make it sound like a radio. Then put your version into a mod, and hear it in the game. You can also make new sounds and spoken lines through ElevenLabs, an AI sound service, with your own account.

A **mod project** is a folder that holds your changes until they are packed into a mod. [REDcode](../redcode/), EDGE's editor for game files, makes one for you and packs it. EDGEwave works beside REDcode, and installing EDGEwave installs REDcode too.

**New here?** Read this page, then [Install and set up](install.html), then follow [Tutorial: your first sound mod](tutorial.html). It takes about 20 minutes, with no coding and no paid account.

{% include shot.html caption="EDGEwave's sound editor" src="/assets/shots/edgewave/index-editor.png" alt="A game sound open in the EDGEwave editor: three lanes in the mix, the waveform with a selection in yellow, one edit, Fade in, in the Edits list, and the Render pane at the bottom." shows="A game sound open in the EDGEwave editor: the waveform with a selection, the Edits list, and the Render pane, in REDcode's HUD colours." %}

| On this page | |
|---|---|
| [What it's for](#what-its-for) | Why changing a game sound used to take three tools |
| [What it can do](#what-it-can-do) | The features, each with its page |
| [How the game plays sounds](#how-the-game-plays-sounds) | Events and recordings, in four sentences |
| [Words you'll meet](#words-youll-meet) | Event, variation, hash, track, mix and the rest |
| [Why you might want it](#why-you-might-want-it) | |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](#status) | What works, what was heard in the game, what comes next |
| [In this section](#in-this-section) | Every page |

## What it's for

Cyberpunk 2077 stores its sounds in formats that ordinary audio tools can't open, packed inside the game's archives. Changing a gunshot, a menu click or a line of dialogue used to mean extracting it with one tool, editing it in another and converting it back with a third.

EDGEwave puts those steps in one place, next to your mod project. It reads the sound from your own game, lets you change it, and writes the result into the project in the form the game loads.

## What it can do

| You can | Where |
|---|---|
| **Find and hear any game sound**: sound effects, voice lines and music, with Search and Filter. Find a voice line by what it says, who says it or its quest | [Find and play sounds](finding.html) |
| **Search the game's voice lines and sound events** in one tab, with fields such as `speaker:judy`, `quest:q307` and `tag:melee`, and details with links | [Sound Search](finding.html#sound-search) |
| **Find what a thing plays**: every event of a weapon, vehicle or door (`object:katana`), a radio station's tracks (`radio:att_rock`), and for any event the things and stations that play it | [Things and radio stations](finding.html#things-and-radio-stations) |
| **Edit a sound**: trim, cut, copy and paste, silence, fades, volume, mono or stereo, with undo | [Edit and mix](editing.html#the-edits) |
| **Mix several sounds** on tracks, each with its own volume, position and speed | [Edit and mix](editing.html#tracks) |
| **Add effects**, or pick a ready-made one: **Radio**, **Holocall**, **PA speaker**, **Muffled through a wall** | [Edit and mix](editing.html#effects-and-presets) |
| **Start from nothing**, or from your own sound files | [Find and play sounds](finding.html#a-new-empty-sound) |
| **Keep sounds in progress** on the Desk, and sounds for good in the EDGE Library, to use in any project | [Your own sounds](finding.html#your-own-sounds-desk-project-and-library) |
| **Save a WAV file** of the result | [Edit and mix](editing.html#render-a-wav) |
| **Put it into the game**: replace one game sound, replace or silence everything an event plays, or add a new sound that a quest or a script plays by name | [Into the game](into-the-game.html) |
| **Make a sound from a description**, speak a line in a voice, or re-voice a line, through ElevenLabs with your own key | [Voice tools](voices.html) |
| **Give each game character a voice**, one of yours or one designed from a description, for every tool that speaks their lines | [Character voices](voices.html#character-voices) |
| **Voice a quest's dialogue** written in [EDGEquest](../edgequest/), line by line, and make it real dialogue through your own Wwise | [Voices for quests and mods](voice-lines.html#voice-a-quest) |
| **Let other REDnode mods speak** lines of text in the running game | [Voices for quests and mods](voice-lines.html#edgewave-voice-for-rednode) |
| **Work through an AI assistant**: Claude and other assistants can search the game's voice lines and sound events, make a new sound event, voice lines and speak a character's line | [Assistants](assistants.html) |

Your edits are never applied to the game's files. EDGEwave saves them as a list of steps in a small **sound document** (a `.edgewave` file) in your project. The document holds no audio, so it holds no game data and is safe to share. EDGEwave fetches the sound again from your own game when you open it.

## How the game plays sounds

The game doesn't play sound files by name. Its code asks for an **event**, such as `w_melee_katana_equip`, "V draws a katana". An event can have several recordings, called **variations**, and the game picks one each time, so the same action doesn't always sound the same. Each recording is known by a number, its **hash**.

That gives you two ways to change a sound: replace **one recording**, or replace **everything the event plays**. [Into the game](into-the-game.html#which-should-i-pick) compares them.

## Words you'll meet

| Word | Means |
|---|---|
| **Sound effect** | A short game sound such as a shot, a door or a footstep. The game keeps about 73,000 of them packed together |
| **Voice line** | One spoken line of dialogue, a `.wem` file in the game |
| **Music cue** | An event that starts or stops a piece of the game's music. Its name starts with `mus_` |
| **Event** | The game's name for something to play, such as `w_melee_katana_equip`. Quests, scenes and scripts ask for events, never for files |
| **Variation** | One of the recordings an event can play. The game picks one each time |
| **Hash** | The number that stands for one recording, such as `746693166`. Events have one too |
| **Sound bank** | A game file that says which sounds each event plays, and how it picks one |
| **Audio entry** | A named list in the game's audio metadata of the events a thing plays, and what for, such as `audio_melee_metadata_katana` for the katana. Radio stations have one too, with their tracks |
| **Sound document** | The `.edgewave` file EDGEwave keeps for a sound you opened: your edits and your mix, never the audio. These pages also call it a mix |
| **Track** | One sound in a mix, on its own row (its **lane**) |
| **Mix** | Several tracks played together. What goes into the game is the mix of the ticked tracks |
| **Clip** | The selected track's sound, shown as a waveform |
| **Render** | Write the mix out as one sound file |
| **WAV** | A plain, uncompressed sound file that every audio tool reads |
| **Project** | Your mod project: a folder REDcode makes for your changes. It is the same kind of project WolvenKit uses |
| **Pack** | Turn a project into the files the game loads. REDcode does it |
| **Override** | Replace one recording of a game sound effect with yours |
| **REDmod** | CD PROJEKT RED's own mod format. It is the only one that can add new sounds, or replace everything an event plays |
| **Custom sound** | A WAV file in a REDmod that the game plays for an event name |
| **Take** | One attempt from a voice tool. You keep the one you like |
| **Voice clone** | A copy of a voice, made by ElevenLabs from a recording. EDGEwave asks before it sends any of the game's audio |
| **Wwise** | Audiokinetic's sound tool, free to install. It makes `.wem`, the format the game's dialogue is in |
| **Character voice** | The one voice a game character speaks in, for every tool that speaks their lines |
| **Desk** | EDGEwave's scratch space for sounds in progress |

More terms are in the wiki's [glossary](../glossary.html).

## Why you might want it

| If you... | EDGEwave gives you |
|---|---|
| Want to change how something in the game sounds | The game's own sound, found by name and opened in one click, with no converting by hand |
| Are new to audio editing | The common edits as buttons, ready-made effects, and undo and redo like any VS Code file |
| Want a sound the game doesn't have | Drop in your own sound file, or describe the sound and let ElevenLabs make it |
| Write quests with [EDGEquest](../edgequest/) | Your own sounds as events a quest can play, a search over the game's sound events, and voices for your lines |
| Share your mod's source, for example on GitHub | Sound documents list your edits, never the audio itself, so they are safe to share |
| Make mods for [REDnode](../rednode/) | A sound your mod's code can play, and a way for mods to speak text aloud |

## How it fits into EDGE

| Part | Role for EDGEwave |
|---|---|
| [REDcode](../redcode/) | Required, 0.10.3 or later. It owns the mod project, reads game sounds for EDGEwave, and packs and installs the mod. Since 0.10.16 its **Keys** keep your ElevenLabs key for every EDGE tool. From its release after 0.10.20, its **Open In...** on a game `.wem` offers [Open in EDGEwave](finding.html#open-a-sound-in-the-editor). Installing EDGEwave installs it |
| [REDbridge](../redbridge/) | The small program that reads the game's files for REDcode, and writes a replaced sound effect in the game's format. REDcode installs it. Reading the game's [sound banks](finding.html#the-sound-banks) needs REDbridge 0.26.0 or later, once REDcode bundles it |
| [REDnode](../rednode/) | Optional, in the game. It plays events in the running game for **Play in the Game**, runs packages that play your sounds, and runs EDGEwave Voice. Its [Sound Tools](../rednode/sound-tools.html) show which event the game plays when you do something |
| [EDGEquest](../edgequest/) | Optional. Its sound pickers search and play sounds through EDGEwave, and it hands a quest's lines to EDGEwave to voice. See [Music and sound](../edgequest/music-sound.html) |
| [The EDGE Library](../library.html) | Your own folder of work kept for good, shared by every EDGE tool. EDGEwave keeps sounds there |
| Claude and other assistants | EDGEwave's MCP server lets an AI assistant search the game's voice lines and sound events, make a sound into a new event, voice lines and speak a character's line. **Connect an Assistant** sets up Claude Code, Claude Desktop and others. See [Assistants](assistants.html) |
| [EDGEkit](../edgekit/) | The EDGEkit app has EDGEwave built in. From EDGEkit's next release, a book in EDGEwave's side bar header there opens this wiki. In VS Code, the EDGEkit extension pack installs it with the other EDGE tools |

EDGEwave ships no game files. It makes no network calls of its own, except to ElevenLabs when you use a voice tool. It sends none of the game's audio there unless you confirm you have the right to.

## Status

**A preview, released.** The latest is EDGEwave 0.7.0 (2027-01-01), on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgewave), [GitHub](https://github.com/Edgemodders/EDGEwave/releases) and [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/35493). On [Open VSX](https://open-vsx.org/extension/edgemodders/edgewave), where editors such as VSCodium get it, 0.6.0 and 0.7.0 are not up yet: 0.5.0 is there until they are. The first release, 0.1.0, came out on 2026-10-20. 0.7.0 brings [things and radio stations](finding.html#things-and-radio-stations) to Sound Search: `object:katana` lists every event a weapon, vehicle or door plays, `radio:att_rock` a station's tracks, and an event's details say which things and stations play it. It also lets REDcode's **Open In...** offer **Open in EDGEwave** on a game `.wem`, from REDcode's next release. 0.6.0 brought the [Sound Search](finding.html#sound-search) tab, Search that finds voice lines by what they say, Search and Filter in every view as in the other EDGE tools, and **Connect an Assistant** for more assistants. 0.5.0 brought a book button that opens these wiki pages from each view and editor tab. 0.4.0 brought dialogue files for the game through your own Wwise and **Pick a game sound to replace**. Windows only.

| | |
|---|---|
| **Works, and heard in the game** | One game sound replaced (an override). A quest's line as real dialogue, made through Wwise, with a build of EDGEquest newer than 0.1.1. Everything an event plays replaced, and silenced, through REDmod. A new named sound played by a quest. A sound played by a REDnode package made in the game folder. An event played in the running game from VS Code. EDGEwave Voice for REDnode speaking lines |
| **Works, tested in VS Code** | The editor, the mixer, effects and presets, Render WAV. Game Assets, the Desk, the Project and Library views, with Search and Filter. Voice lines found by their words, and Sound Search, with a thing's sounds and a radio station's tracks. Generate Sound, Speak Line and Re-Voice, with a real ElevenLabs account. Character voices, designed ones too, and lines spoken with timings, also from REDcode's [Lip Sync editor](../redcode/lipsync.html#adding-a-line) (0.10.17 or later). The key in REDcode's Keys. Voice Lines with EDGEquest. The MCP server, connected to Claude Code and Claude Desktop |
| **Built, not confirmed in the game** | A REDnode package made inside the project, installed while the game runs. An override packed as a REDmod. Swapping a sound mod into a running game: install and restart instead |
| **Built, waiting on REDbridge** | What the game's [sound banks](finding.html#the-sound-banks) say: how an event chooses its sounds, and a music cue's tracks played in the editor. REDbridge 0.26.0 reads them; tested in VS Code with a development build of REDbridge; off until REDcode bundles 0.26.0 or later |
| **Built, waiting on REDcode** | **Open In...** on a game `.wem` in REDcode's Game Assets offers **Open in EDGEwave**. Tested with a development build of REDcode; it comes with REDcode's release after 0.10.20 |
| **Not tried** | **Connect an Assistant** with Codex, Gemini CLI, Cursor, Windsurf and OpenCode: tested only with stand-in settings files, not with the real apps |
| **Not there yet** | Replacing one of the game's own voice lines. A quest's voiced lines in the game with a released EDGEquest: its part is built and comes with its next release. **Translate**. Pitch without a change of speed |
| **Coming next** | Nothing planned yet. Left from the things and radio stations work, not built: a weapon's shown name beside its audio entry, lists to browse the things and stations, and a station's tracks played one after another |

The tests were run on the developer's PC, by hand or by script, on EDGEwave built from its source. An automated test checks the packaged extension. Each version's changes are in EDGEwave's [changelog](https://github.com/Edgemodders/EDGEwave/blob/main/CHANGELOG.md), and every test with its result is on its [Tests page](https://edgemodders.github.io/EDGEwave/testing.html).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](install.html) | What you need, installing the preview, the first start, where files go |
| [Tutorial: your first sound mod](tutorial.html) | The katana's draw sound through a radio, from finding it to hearing it in the game |
| [Find and play sounds](finding.html) | Game Assets, Search and Filter, Sound Search with things and radio stations, the sound banks, opening a sound, a new empty sound, the Desk, Project and Library views |
| [Edit and mix](editing.html) | The editor window, the edits, tracks, effects and presets, Render WAV |
| [Into the game](into-the-game.html) | Add to Project: the routes, which to pick, how to hear the result and how to take it out |
| [Voice tools](voices.html) | Generate Sound, Speak Line and Re-Voice through ElevenLabs: the key, the cost, character voices, voice clones |
| [Voices for quests and mods](voice-lines.html) | Voice Lines for an EDGEquest quest, and EDGEwave Voice for REDnode |
| [Assistants](assistants.html) | Let Claude search sound events, make new ones, voice lines and speak a character's line |
| [Settings and commands](settings.html) | Every setting, command, button and key |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Credits

EDGEwave builds on [WolvenKit](https://github.com/WolvenKit/WolvenKit), through REDbridge, and on the [Cyberpunk 2077 modding wiki](https://wiki.redmodding.org/)'s sound guides. Its Sound Search is inspired by [Cyberpunk 2077 SoundDB](https://gitlab.com/cp2077-sounddb/frontend) by Zhincore. It is written from scratch from SoundDB's public documentation, uses none of its code or data, and builds its index from your own game. EDGEwave is not affiliated with CD PROJEKT RED, ElevenLabs or Audiokinetic.

## Reference

- [EDGEwave docs](https://edgemodders.github.io/EDGEwave/): the [design](https://edgemodders.github.io/EDGEwave/design.html), the [routes into the game](https://edgemodders.github.io/EDGEwave/a3-game.html) and the research behind them, and the [Tests page](https://edgemodders.github.io/EDGEwave/testing.html). They are the developer reference
- [Source and issues](https://github.com/Edgemodders/EDGEwave)
