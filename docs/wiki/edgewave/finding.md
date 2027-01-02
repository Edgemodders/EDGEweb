---
title: Find and play sounds in EDGEwave
nav_title: Find and play sounds
section: EDGEwave
order: 3
description: "EDGEwave's Game Assets view lists the game's sound effects, voice lines and music. How to search and filter them, find a voice line by what it says, use the Sound Search tab, find the sounds a weapon or vehicle plays and a radio station's tracks, hear a sound, open one in the editor, start a new empty sound, play an event in the running game, and what the Desk, Project and Library views show."
reviewed: 2027-01-01
---

# Find and play <span class="y">sounds</span>

Before you can change a sound you have to find it. EDGEwave's **Game Assets** view lists the game's sounds and nothing else, with a play button on every row. The **Sound Search** tab searches the game's voice lines and sound events in more depth. Its **Desk**, **Project** and **Library** views list your own work.

| On this page | |
|---|---|
| [The three kinds of sound](#the-three-kinds-of-sound) | Sound effects, voice lines, music |
| [Browse Game Assets](#browse-game-assets) | The groups, and what each row can do |
| [Search and Filter](#search-and-filter) | Two buttons, and how they work together |
| [Search](#search) | Loose words: sound effects by name or tag, voice lines by what they say |
| [Filter](#filter) | Exact words or a pattern, in every view, with a Try it |
| [Sound Search](#sound-search) | One tab over the game's voice lines and sound events, with fields such as `speaker:`. The sounds of a weapon, vehicle or door (`object:`), and a radio station's tracks (`radio:`) |
| [The sound banks](#the-sound-banks) | What an event plays, and a music cue's tracks: once REDcode comes with a REDbridge that reads them |
| [Open a sound in the editor](#open-a-sound-in-the-editor) | A game sound, a voice line, a file from your PC, a `.wem` from REDcode's Game Assets |
| [A new, empty sound](#a-new-empty-sound) | Start from nothing |
| [The Hear tab](#the-hear-tab) | Every recording of an event |
| [Play in the Game](#play-in-the-game) | An event, on V, in the running game |
| [Which event am I hearing?](#which-event-am-i-hearing) | From a sound in the game to its name |
| [Your own sounds: Desk, Project and Library](#your-own-sounds-desk-project-and-library) | Sounds in progress, the project's mixes and what it puts in the game, and the EDGE Library |

## The three kinds of sound

| Group in Game Assets | What it holds | How it is arranged |
|---|---|---|
| **Sound effects** | Shots, doors, footsteps, interface clicks: every event that has recordings, about 20,000 | By **event**, the game's name for something to play. Under each event are its **variations**, the recordings the game picks from. An event the game's lists have no name for shows as `event` and a number, marked **no name** |
| **Voice lines** | Every spoken line, one `.wem` file each. English alone has about 100,000. A line's row shows what it says | **Base game** and **Phantom Liberty**, then each language whose voices you have installed, then the folders `vo` (normal speech), `vo_holocall`, `vo_helmet` and `vo_rewinded` |
| **Music and streamed sounds** | About 4,800 long sounds, mostly music, named by number, with their sizes. Once EDGEwave can read [the sound banks](#the-sound-banks), each also says which event plays it | One list |

Music **cues**, the events that start and stop the game's music, are not in this view: they have no recording of their own to list. [Sound Search](#sound-search) finds them by name (`music:yes`), and [EDGEquest](../edgequest/music-sound.html)'s pickers and [assistants](assistants.html) search them through EDGEwave.

## Browse Game Assets

Click EDGEwave's icon in the activity bar. **Game Assets** is the lower view. Unfold a group with the small arrow beside it.

Big folders are grouped by the parts of the names, split at `_`. Under Sound effects you first see groups such as `amb` and `w`, each with a count such as `312 events`. Voice lines unfold the same way: `judy`, then `judy_q307`, then the lines.

Move the mouse over a sound and buttons appear on its row. Right-click it for the same actions as a menu.

| Action | Where | Does |
|---|---|---|
| **▶** (Play) | On the row | Plays it at once, with no tab. An event plays one of its variations, picked at random as the game does. **▶** again stops it |
| **+** (Add to the Open Sound) | On the row | Adds it as a new track to the sound you have open in the editor. With none open, it offers **Open in EDGEwave** or **Create a Sound** |
| **Open in EDGEwave** (a page with an arrow) | On the row | Opens it in the [editor](editing.html) as its own sound document. On an event, that is its first variation |
| Click the row, or **Hear** | The row; the right-click menu | Opens [the Hear tab](#the-hear-tab) |
| **Play in the Game** | Right-click an event | Plays the event in the running game. See [below](#play-in-the-game) |
| **Copy Name** | Right-click | An event's name, for a quest or a script. A variation's hash. A file's game path |

| What you should see | |
|---|---|
| After **▶** | The status bar at the bottom of VS Code says `EDGEwave: playing ...`. The first sound takes about a second to start, later ones start at once |
| After **+** | The status bar says `EDGEwave: added to <name> as a new track`, and the editor has one more lane |

**▶** plays through Windows' default sound output. If it can't play a sound, a message says why and offers the Hear tab.

Point at a row and wait for its tooltip. An event's shows its number and its tags. A voice line's shows its file's path, what it says, who says it, the quest and the scene.

{% include shot.html caption="Game Assets" src="/assets/shots/edgewave/tutorial-katana-event.png" alt="EDGEwave's side bar with the Desk and the Project view on top, the Library folded, and Game Assets below, filtered by katana equip: Sound effects with w_melee_katana_equip opened into Variation 1, 2 and 3 with their numbers, and the play, add and open buttons on the hovered row. The katana mix is open in the editor." shows="EDGEwave's sidebar with the Desk and Project views on top and Game Assets below it: Sound effects unfolded to an event with three variations, Voice lines and Music and streamed sounds folded, and the play, add and open buttons on the hovered row." %}

## Search and Filter

Since EDGEwave 0.6.0, the views have two buttons on their title bars, as in every EDGE tool. VS Code shows a view's buttons while you point at it.

| Button | What it does | Where |
|---|---|---|
| **Search...** (the magnifier) | Decides what is in the view. It takes loose words, any of which may match, and finds more than names: a sound effect's tags, what a voice line says. The best hits come first | Game Assets |
| **Filter...** (the funnel) | Narrows whatever the view shows, the whole list or the search's hits. Only rows whose name or path has every word you typed stay, in their folders. It never adds a row | Every view: the Desk, Project, Library and Game Assets |

Both stay on until you clear them. While one is on:

| You see | |
|---|---|
| A filled icon | The magnifier is filled while a search is on, the funnel while a filter is on |
| A line above the rows | What is on, such as `Search: "katana" · Filter: "equip"`. It wraps in a narrow side bar |
| A word in the view's header | `searched`, `filtered`, or both |
| One **Clear** button, right of the funnel | With a filter on, it is **Clear the Filter**. With only a search on, **Clear the Search**. With both on, the first press clears the filter and keeps the hits, the second clears the search |
| An empty group | It says which emptied it: "No ... matches the search" or "The filter ... hides ..." |

**EDGEwave: Clear the Search** and **EDGEwave: Clear the Filter** are in the command palette (`Ctrl+Shift+P`) while they have something to clear. So you can clear the search alone and keep the filter. Search and Filter themselves are only buttons.

Folders you had open before are open again after the Clear. A folder you fold by hand while a search or filter is on stays folded when you change the words or clear them. A new filter that finds something inside it opens it again.

## Search

Press the magnifier in the Game Assets title bar (**Search...**) and type a few words.

| It looks in | Such as |
|---|---|
| A sound effect's name and its tags | `katana`, `melee`, `door`. The game tags its events, such as Melee or Katana |
| File names | `judy`, `q307` |
| What a voice line says, who says it and its quest | `breathe`, `choom` |
| A number | An event's hash, or one of its recordings' |

Any of the words may match, and a row with more of them comes first.

| Group | What a search shows |
|---|---|
| **Sound effects** | The events that match, best first, in one list. With more than 400, the best 400 and a note |
| **Voice lines** | The lines that match by their file name or by what they say, in their folders. The folders with the best lines come first, and a vo folder's lines come best first, in one list |
| **Music and streamed sounds** | The files that match. Once EDGEwave can read [the sound banks](#the-sound-banks), also the files of an event whose name matches: `q307_coma` finds the tracks of the cue `mus_q307_coma_START` |

The first search reads the game's voice lines and their subtitles, in English and in your game's subtitle language. A notice says "reading the game's voice lines and subtitles", for about 20 seconds. EDGEwave keeps what it read, and reads again only after a game update.

A search of the files stops at 5,000 per word, and the group says so. A longer word, or a filter, shows the rest.

### Try it: Judy's lines

1. In Game Assets, press the magnifier, type `judy q307` and press Enter.
2. Unfold **Voice lines**, then the folders under it.
3. Move the mouse over a line and press **▶**.

| What you should see | |
|---|---|
| After step 1 | The first time, the notice about reading the voice lines. Then the line `Search: "judy q307"` above the rows |
| After step 2 | **Phantom Liberty** first: Judy's q307 lines are there. Her lines from q307 come first, each with what she says beside its file name |
| After step 3 | You hear the line |

A voice line's file name ends in `_f_` or `_m_` and a long number. For V's own lines that is the female or the male voice.

## Filter

Press the funnel on a view's title bar (**Filter...**).

| You type | It keeps |
|---|---|
| Words, such as `katana equip` | Rows whose name or path has every word, in any order |
| A pattern with `*` (any text) and `?` (any one character), such as `*_q307_f_*` | Names that fit the pattern |
| A number, in Game Assets | The event with that hash, or the event that has that recording |

In Game Assets a filter covers all three groups at once, and its voice lines keep their folders (game, language, vo folder). With no search on, it looks for the files through REDbridge, so type at least two letters. The filter matches only names and paths: to find a line by what it says, use Search.

On the Desk, Project and Library it keeps the matching sounds in their groups and folders. A word nothing has: "The filter ... hides every ... here".

## Sound Search

**Sound Search** is a tab for finding one line or one event among thousands. It searches the game's voice lines and sound events at once, with fields such as `speaker:judy`, and shows a hit's details beside the list. It is new in EDGEwave 0.6.0. Since 0.7.0 it also finds the sounds of the game's things, such as a weapon, a vehicle or a door, and a radio station's tracks: see [Things and radio stations](#things-and-radio-stations).

To open it, press the **...** menu on Game Assets' title bar and choose **Open Sound Search**, or run **EDGEwave: Open Sound Search** from the command palette. With a search on in Game Assets, the tab starts with its words.

| Part of the tab | What it does |
|---|---|
| The search box and **Search** | Type, then press Enter or **Search** |
| **Look in** | **All**, **Voice lines** or **Sound events** |
| **V** | **Female V** or **Male V**. V's lines show and play that V's words and recording |
| **How to search** | The fields, with examples. Click it to unfold it |
| **Speakers**, **Quests**, **Tags** | The most common ones among the hits, with counts. A click adds that term to the search |
| The list | The hits, best first, 50 to a page. **Previous** and **Next** below it, with `51–100 of N` |
| The details, on the right | The selected hit: see below |

The arrow keys move through the list, and the details follow. Enter or a double-click plays the selected hit.

### What to type

| You type | It finds |
|---|---|
| Words, such as `judy q307` | Hits that match every word: the start of a word said, a speaker, a quest, part of a scene's name. For an event, part of its name, a tag or its hash |
| `"a phrase"` | Lines that say it as typed |
| `-word` | Leaves out what matches |
| A name with its underscores, such as `q307_02_coma`, `judy_q307` or `victor_vector` | That scene, that speaker, or the file names |

| Field | Example | Finds |
|---|---|---|
| `speaker:` | `speaker:judy` | Lines this speaker says. It takes the whole name: `speaker:v` is V alone. End with `*` for names that start so: `speaker:jackie*` |
| `quest:` | `quest:q307` | Lines from this quest. The whole id, or `*` for its start |
| `scene:` | `scene:q307_02` | Lines from scenes whose name has this |
| `said:` | `said:"come back"` | Lines that say this |
| `lang:` | `lang:en-us` | Lines in this language |
| `group:` | `group:quest` | Lines of one group: `quest`, `open_world` (lines heard in the streets) or `media` |
| `id:` | `id:<line id>` | One line, by its id |
| `event:` | `event:katana` | Events whose name has this |
| `tag:` | `tag:melee` | Events with this tag |
| `hash:` | `hash:746693166` | The event with this number |
| `music:` | `music:yes` | Music cues |
| `kind:` | `kind:line`, `kind:event` | Only lines, or only events |
| `sound:` | `sound:854154025` | The events that play this recording or file |
| `object:` | `object:katana` | The events a thing of the game plays, by part of its audio entry's name, such as `audio_melee_metadata_katana`. Not the name the game shows for it. Since EDGEwave 0.7.0 |
| `radio:` | `radio:att_rock`, `radio:"att rock"` | A radio station's tracks. A station is found only with `radio:`, never with `object:`. Since EDGEwave 0.7.0 |

A word with a colon that isn't a field is left out, and the tab says so: "Not a field, so left out: ...".

### The details

| For | It shows |
|---|---|
| A voice line | What is said; **Play**, **Open in EDGEwave**, **Copy Path**; the speaker, quest, scene, language, line id and file. A line of V's has both files, female and male, each with **Play**, and says "Female V hears: ..." or "Male V hears: ..." when the other V's words differ. Its holocall, helmet and rewinded recordings are listed too, each with **Play** |
| A sound event | Its name; **Play**, **Open in EDGEwave**, **Copy Name**; its hash with **Copy**; its tags; each variation with **Play** and **Open**. Since EDGEwave 0.7.0, **Used by**: the things and radio stations that play it, and what for. See [Things and radio stations](#things-and-radio-stations) |
| A music cue, or another event with no recording | **Play in the Game**: it plays in the running game, through [REDnode](#play-in-the-game). Once EDGEwave can read [the sound banks](#the-sound-banks), a cue also gets **Play** for its tracks in the editor |

The speaker, quest, scene, line id, tags, a variation's number and the names under **Used by** are links. A click searches for that: the scene's lines, the speaker's, the events with that tag, the events that play that recording, the other sounds of that thing or station.

**Play** plays in [the Hear tab](#the-hear-tab).

### Try it: a scene's lines

1. Open Sound Search, type `judy q307` and press Enter.
2. Press **Play** in the details.
3. Click the scene's name in the details.

| What you should see | |
|---|---|
| After step 1 | Judy's q307 lines first, the hits counted below the list, and Speakers and Quests buttons above it. The first hit's details on the right |
| After step 2 | The line plays in the Hear tab |
| After step 3 | The search becomes `scene:` and that scene's name: every line of the scene |

### Things and radio stations

Since EDGEwave 0.7.0, Sound Search knows which of the game's things play each sound event. A thing is a weapon, a vehicle, a door or another object that the game gives an **audio entry**: a named list of the events it plays, and what for. The katana's entry is `audio_melee_metadata_katana`. The radio stations are listed there too, each with its tracks.

| You type | It finds |
|---|---|
| `object:katana` | The events of every audio entry whose name has `katana` in it: the katana's equip sound, its block, its hits |
| `object:audio_melee_metadata_katana` | The events of that one entry |
| `radio:att_rock`, or `radio:"att rock"` | That station's tracks, such as `mus_radio_01_att_rock_chippin_in` |

`object:` looks at the audio entry's name, not at the name the game shows for the item, such as its name in the inventory. Use the plain words entries are named with, such as `katana`. A radio station is found only with `radio:`: `object:att_rock` finds nothing.

An event's details list the things that play it under **Used by**:

| You see | Means |
|---|---|
| The first line | How many things play it, such as `5 things of the game`. With more than 24, "(the first 24)" |
| A row marked **Radio** | A radio station, such as `radio_station_01_att_rock`, that plays it as "a track". Stations come first |
| Any other row | An audio entry's name, then its kind and what for, such as "melee weapon configuration: equip sound" |
| A click on a name | Searches `object:` with that entry, or `radio:` with that station: everything else it plays |

A radio track's list also shows the playlists that play it in the world, such as `radio_playlist_afterlife_default`.

EDGEwave reads this from the game's audio metadata, the files `cooked_metadata.audio_metadata` under `base\sound\metadata` and Phantom Liberty's `ep1\sound\metadata`. It reads them through REDcode once for each game version. The first time, a notice says "EDGEwave: reading which sounds the game's things and radio stations play (once for each game version)", for a second or two. It works with the REDbridge REDcode comes with today: unlike [the sound banks](#the-sound-banks), it needs nothing newer. On game 2.51 that is about 8,100 events, played by about 2,400 things and 18 radio stations.

| Not there yet | |
|---|---|
| A weapon's shown name | Beside its audio entry, so `object:` could find it by the name you see in the game |
| Lists to browse | All the things, or all the stations, as lists of their own |
| A station played | Its tracks played one after another. A track is an event like any other: **Play** when EDGEwave can play its recording, else **Play in the Game**. Which tracks EDGEwave itself can play has not been checked |

### Try it: a katana's sounds

1. Open Sound Search, type `object:katana` and press Enter.
2. Pick `w_melee_katana_equip` in the list.
3. Under **Used by**, click `audio_melee_metadata_katana`.
4. Search `radio:att_rock`, and pick `mus_radio_01_att_rock_chippin_in`.

| What you should see | |
|---|---|
| After step 1 | The first time, the notice about reading what the game's things play. Then katana events such as `w_melee_katana_equip`, `w_melee_katana_impact_block` and `w_melee_katana_impact_basic` |
| After step 2 | **Used by** lists the katana's audio entries, `audio_melee_metadata_katana` and its numbered kin, each "melee weapon configuration: equip sound" |
| After step 3 | The search becomes `object:audio_melee_metadata_katana`: that entry's events, 19 on game 2.51 |
| After step 4 | The station's tracks, 15 on game 2.51. The track's **Used by** starts with **Radio** `radio_station_01_att_rock`, "a track", then the playlists that play it in the world |

[Assistants](assistants.html#the-tools) get the same search, as the tool `sound_search`.

## The sound banks

The game keeps what links an event to the sounds it plays in its **sound banks**. EDGEwave 0.6.0 can read them, through REDbridge, and then shows more:

| Where | With the sound banks |
|---|---|
| Sound Search's details | How an event chooses among its sounds, such as "Plays one of 4 sounds, chosen by a switch or state", or "chosen at random or in sequence" |
| A music cue in Sound Search | Its tracks, **File 1**, **File 2** and so on, each with **Play** and **Open**. **Play** plays them in the Hear tab, in the editor, with no game |
| `sound:` with a file's number | The events that play that file. A click on a file's number searches it |
| Game Assets' **Music and streamed sounds** | Each file says which event plays it, and its tooltip lists them all |
| Game Assets' Search | Finds a music file by the name of an event that plays it |

**Not yet with the released tools.** This needs a REDbridge that can read sound banks. REDbridge 0.26.0 (2026-12-31) can, but the REDbridge that comes with REDcode today can't. It comes once REDcode bundles 0.26.0 or later. Until then these parts are off, the rest of EDGEwave works as before, and EDGEwave's log says once that the bank index is off and why. Since EDGEwave 0.7.0 that line also names REDbridge 0.26.0. It was tested in VS Code with a development build of REDbridge, not with the released 0.26.0.

The first time it can, EDGEwave reads the banks once for each game version, with a notice "reading the game's sound banks", for a few seconds.

## Open a sound in the editor

Opening a sound makes a **sound document** for it, a `.edgewave` file in your project, and opens that in EDGEwave's editor. With no project open, it goes on the [Desk](#the-desk) instead, with no question about a folder. Opening the same sound again reopens the same document, with your edits.

| You have | Do this |
|---|---|
| A game sound effect | In Game Assets, press **Open in EDGEwave** on a variation |
| A game voice line | In Game Assets, unfold **Voice lines**, find the line (Search finds it by what it says) and press **Open in EDGEwave**. The editor marks it as a voice line, which the [voice tools](voices.html) use |
| A hit in Sound Search | Press **Open in EDGEwave** in its details, or **Open** beside one of an event's variations |
| A game `.wem` in REDcode's [Game Assets](../redcode/game-assets.html) | Right-click it and choose **Open In...**: the list has **Open in EDGEwave** first, then **Open in REDcode**. It comes with REDcode's release after 0.10.20, not out yet. See below |
| A sound playing in REDcode | REDcode's sound list (**REDcode: Browse Game Sounds**) and its audio player both have an **Open in EDGEwave** button. See [The game's sound effects](../redcode/viewers.html#the-games-sound-effects) |
| A sound file on your PC | In the **Desk** view's title bar, press the folder icon (**Open Sound in EDGEwave...**) and pick the file. Or right-click a sound file in VS Code's Explorer or REDcode's Project view and choose **Open Sound in EDGEwave...**. It takes `.wav`, `.ogg`, `.mp3`, `.flac`, `.opus` and `.wem` |

To add a sound to a mix you already have open, use **+** instead: see [Tracks](editing.html#tracks).

**Open In... in other tools.** Since EDGEwave 0.7.0, EDGEwave tells the other EDGE tools which game files it opens: `.wem` files, the game's voice lines and music. A tool that reads that list offers **Open in EDGEwave** for them:

| Tool | Where | State |
|---|---|---|
| REDcode | Game Assets: right-click a `.wem`, **Open In...**. **Open in EDGEwave** comes first, **Open in REDcode** last | In REDcode's release after 0.10.20, not out yet. Tested with a development build of REDcode |
| EDGEdb | Uses the same list | Not tested from EDGEwave's side |

The file opens as a new sound, as **Open in EDGEwave** does in EDGEwave's own Game Assets. A voice line is marked as one. The game's sound effects are not on the list: they sit inside `.opuspak` files, not in files of their own.

{% include shot.html caption="Open in EDGEwave, and the mix in the Project view" src="/assets/shots/edgewave/finding-open-in-edgewave.png" alt="REDcode's sound browser filtered by katana equip, w_melee_katana_equip's first variation picked, with the Open in EDGEwave button at its top right; in the side bar, EDGEwave's Desk with its sounds and Recent, and the Project view listing the project's mix and its two project sounds." shows="REDcode's sound browser with the Open in EDGEwave button, and EDGEwave's Desk and Project views in the side bar listing the project's mix." %}

## A new, empty sound

A sound doesn't have to start from the game.

1. In the **Project** view's title bar, press **+** (**Create a Sound in the Project...**).
2. A save box opens in your project's `source\raw\edgewave\sounds` folder, with the name `New sound.edgewave`. Change the name if you like and press **Save**.

With no project open, or for a sound you are not sure about yet, press **+** in the **Desk** view instead (**Create a Sound on the Desk...**) and give it a name.

| What you should see | |
|---|---|
| The editor | One empty lane, and a note: "No sound yet. Drop sound files here or on the lanes (hold Shift as you drop them), or use Add Sound (+), Generate Sound or Speak Line." |
| The buttons | **Render WAV** and **Add to Project...** are greyed until the sound has a track |

Fill it by dropping your own sound files on it, with **Add Sound**, or with a [voice tool](voices.html). [Edit and mix](editing.html#tracks) has the details.

## The Hear tab

Clicking a sound's row opens a tab titled **Hear: ...** beside the editor. It plays one recording, and has a **Play** button for each recording of an event, plus **Play a random one**. Use it to compare an event's variations. **Play** in Sound Search opens it too.

| It shows | |
|---|---|
| For a voice line | What the line says, and who says it where (speaker, quest and scene), above the **Play** button. A line's holocall, helmet and rewinded recordings show its words too |
| For a music cue from Sound Search | Its tracks, each with **Play**, and **Play a random one**. Only once EDGEwave can read [the sound banks](#the-sound-banks) |
| While a sound plays | Its **Play** button is marked, and only while the sound really plays |

Some windows don't let the tab start a sound by itself. Then EDGEwave plays the sound for it, as the row's **▶** does, and the tab still marks **Play**.

The Hear tab plays the raw recordings. In the game, the same event can sound different: the game adds its own effects and distance.

## Play in the Game

To hear an event as the game plays it, right-click it in Game Assets and choose **Play in the Game**. In Sound Search, an event with no recording, such as a music cue, has the same button in its details.

| You need | |
|---|---|
| [REDnode](../rednode/install.html) 0.43 or later in the game | It takes the request from VS Code |
| The game running, with a save loaded | The sound plays on V |

| What you should see | |
|---|---|
| With the game running | The status bar says `EDGEwave: playing <event> in the game`, and you hear it in the game, with the game's own mix |
| Without it | A message saying to start the game with REDnode |

**EDGEwave: Stop Sound**, in the command palette, stops a long sound. The next sound you play in the game also stops the one before.

Two things to know. The game says nothing about a name it doesn't know: you just hear nothing. And some events change the game's own sound state: in testing, after about 25 events tried in a row, all game sound stopped. Opening the pause menu and going back brought it back.

## Which event am I hearing?

Often you know the sound from playing, not its name. Two ways to get from one to the other:

- **Guess and search.** Event names are built from plain words, such as `w_melee_katana_equip` for a weapon or `dev_vending_machine_can_falls` for a vending machine, and many events have tags such as Melee or Katana. Try the thing's name in Search and listen with **▶**. For a line of dialogue, search for words you heard.
- **Trace it in the game.** REDnode's [Sound Tracer](../rednode/sound-tools.html#sound-tracer) lists every event the game plays, as it plays it. Do the thing in the game, read the name, and search for it here.

One action can play several events at once. A can dropping from a vending machine is several sounds layered together, so changing one of them changes only part of what you hear.

<a id="the-sounds-view"></a>

## Your own sounds: Desk, Project and Library

Since EDGEwave 0.3.0, three views above Game Assets list your own work. Up to 0.2.0 they were one view, **Sounds**.

| View | What it holds |
|---|---|
| [**Desk**](#the-desk) | Sounds you are working on, kept across restarts until you move them into a project or add them to the Library. Below them, **Recent**: the sound documents you opened lately, from any folder |
| [**Project**](#the-project-view) | The open project: its **Mixes**, and **Project sounds**, what it puts in the game |
| [**Library**](#the-library-view) | Your [EDGE Library](../library.html)'s folders, with the sounds in them |

A **▶** on a mix's row plays its render at once, with no tab. A mix you haven't rendered yet shows it greyed: **Render it first**.

Each of the three has **Filter...** (the funnel) on its title bar since EDGEwave 0.6.0. It keeps the sounds whose name or path has every word you type, in their groups or folders. See [Filter](#filter).

### The Desk

The Desk is EDGEwave's own scratch space, for sounds that don't belong to a project yet. It is kept in `%LOCALAPPDATA%\EDGEwave\desk`, and no other tool reads it.

| How a sound gets on the Desk | |
|---|---|
| **+** in the Desk's title bar (**Create a Sound on the Desk...**) | Asks a name, then an empty sound |
| **Create a Sound** or **Open in EDGEwave** on a game sound, with no project open | Lands here, with no question about a folder |
| **Copy to the Desk**, on a project's mix or a Recent one | A copy with its files. The original stays where it was |
| **Edit on the Desk**, on a Library sound | A copy to change and add to the Library again |
| **Open on the Desk**, on a plain sound file in the Library | A new sound with the file as its first track |

| On a Desk sound (hover, or right-click) | Does |
|---|---|
| **▶** | Plays its render |
| **Move to Project...** | Copies it into the open project, `source\raw\edgewave\sounds\<name>\`, and takes it off the Desk. Then its own **Add to Project...** puts it in the game |
| **Add to Library...** | Asks a Library folder and copies it there. It needs a render first. For a sound made from a game file, the folder list starts with **Use the game path**, which files it under the game's own folders. Adding it again later updates it there, one version up |
| **Reveal in Library** | Shows its copy in the Library view. The row says both versions |
| **Rename...** | Renames it and its files |
| **Take Off the Desk...** | Sends it to the Recycle Bin. A copy in the Library stays |

A copy always stands alone: any sound file it used from another folder is copied with it. The game's own sounds are never copied: a sound made from a game file keeps reading it from your game.

### The Project view

| Group | Shows | Click |
|---|---|---|
| **Mixes** | The project's sound documents. One taken from the Library says **from the Library, v*n*** | Opens it in the editor |
| **Project sounds** | What the project puts in the game, read from the project's own files: named sounds (a new sound, or one that replaces or silences a game event), overrides of a game sound, and REDnode package sounds. It lists them wherever the mix that made them is kept | Opens the Hear tab |

| Button | Where | Does |
|---|---|---|
| **Filter...** | Title bar | Narrows the lists to the rows that match. See [Filter](#filter) |
| **+** | Title bar | **Create a Sound in the Project...** |
| **Refresh from Library...** | Title bar | Lists the project's Library sounds that have a newer version there, and copies in the ones you tick. A change you made to the project's copy is lost then, and the list says so |
| Refresh | Title bar | Reads the lists again |
| **▶**, **Open the Mix That Made It** | Hover a project sound | Plays it; opens its mix, when EDGEwave knows it |
| **Copy Name** | A named sound's row, or right-click | The name a quest, scene or script plays it by |
| **Show the WAV** | Right-click a named sound | Its WAV file, in VS Code's Explorer |
| **Reveal in File Explorer** | Right-click a project sound | Its file in Windows' File Explorer. For named sounds since EDGEwave 0.4.0 |

The view shows the project in the open folder: open the project's own folder in VS Code, the one with the `.cpmodproj` file directly in it.

### The Library view

The [EDGE Library](../library.html) is one folder of your own that every EDGE tool shares, for work you keep for good. The first time, EDGEwave offers `Documents\EDGE Library`, or a folder you pick. The folders under it are yours: EDGEwave never makes one by itself. The view shows every folder, but only the sounds in it: EDGEwave's sounds, and plain `.wav`, `.ogg`, `.mp3` and `.flac` files. Other tools' items are theirs to show.

| On a Library sound | Does |
|---|---|
| A click | The Hear tab |
| **▶** | Plays it at once |
| **Add to Project** | Copies it into the open project, and notes where it came from in the project's `source\library.json`. Adding it again later replaces that copy |
| **Edit on the Desk** | A copy on the Desk, to change |
| **Reveal in File Explorer** | Its folder in Windows' File Explorer. Each folder has the same button on hover, and the title bar has it for the whole Library |

**Set the Library Folder...**, in the title bar, picks another folder.

{% include shot.html caption="The Desk, Project and Library views" src="/assets/shots/edgewave/finding-desk-project-library.png" alt="EDGEwave's side bar: the Desk with four sounds, the first hovered with its play and Add to Library buttons, and Recent below; the Project view with the katana mix under Mixes and two Project sounds; the Library with Sounds, then Doors unfolded to a sound item, Front door v3, and a plain sound file; Game Assets folded below. The katana mix is open in the editor." shows="EDGEwave's side bar with the Desk (a sound or two, one with its ▶ and Add to Library buttons on hover, and Recent below), the Project view (Mixes and Project sounds), the Library view with a folder unfolded, and Game Assets below." %}
