---
title: Voices for quests and mods with EDGEwave
nav_title: Voices for quests and mods
section: EDGEwave
order: 7
description: "Voice Lines gives every line of an EDGEquest quest a voice through ElevenLabs, and makes it real dialogue with your own Wwise. EDGEwave Voice for REDnode lets REDnode mods speak text aloud in the running game. How to set each up, what it costs, and what works in the game today."
reviewed: 2026-12-18
---

# Voices for quests and <span class="y">mods</span>

Two features voice many lines at once. Both use [ElevenLabs](https://elevenlabs.io) with your own key, so read [Cost, privacy and your key](voices.html#cost-privacy-and-your-key) first.

| On this page | |
|---|---|
| [Voice a quest](#voice-a-quest) | Voice Lines, for a quest written in EDGEquest |
| [The Voice Lines panel](#the-voice-lines-panel) | Voices, takes, and fixing one line |
| [Real dialogue, through Wwise](#real-dialogue-through-wwise) | The `.wem` files the game plays |
| [How a line is spoken](#how-a-line-is-spoken) | Delivery tags and the model |
| [EDGEwave Voice for REDnode](#edgewave-voice-for-rednode) | Mods that speak, in the running game |
| [For mod authors](#for-mod-authors) | Calling EDGEwave Voice from your mod |

## Voice a quest

[EDGEquest](../edgequest/) is EDGE's quest maker: you write a quest's story, with its dialogue, and it builds the quest. **Voice Lines** takes that quest's lines and gives each one a spoken take.

> **To hear the lines in the game you need two more things.** Wwise, a free sound tool on your PC, which EDGEwave uses to make each take a file the game plays ([below](#real-dialogue-through-wwise)). And an EDGEquest later than 0.1.1, which tells the game about those files: it is built, and not released yet. Until then the lines show as subtitles only. Voice your quest now, and the takes are ready.

| You need | |
|---|---|
| EDGEquest, with a quest that has lines | The lines come from its Storyboard |
| An ElevenLabs key | [Your key](voices.html#your-key). Every line voiced spends credits, and each of V's lines is voiced twice, once for each of V's voices |
| Optional: Wwise 2023.1.14 | Free, from Audiokinetic. Only to make the files the game plays. See [Real dialogue, through Wwise](#real-dialogue-through-wwise) |

**To start:**

1. In EDGEquest, open your quest on its Storyboard and click a beat's card.
2. On the beat's page, press **Voice all N lines** beside a scene's name. To voice a single line, press **Generate** on that line.
3. EDGEwave opens a tab, **Voice Lines: `<quest>`**, with those lines.

| What you should see | |
|---|---|
| The tab | The scene's lines, each with its speaker and text, all marked **no take**. V's lines have two takes each, **F** and **M** |

To come back to a quest you voiced before, run **EDGEwave: Voice Lines...** from the command palette (`Ctrl+Shift+P`).

## The Voice Lines panel

1. **Pick the voices.** At the top, choose a voice for each speaker from your ElevenLabs account, and two for V: female V and male V. **▶** plays a voice's sample. EDGEwave then offers that voice to the speaker's [character voice](voices.html#character-voices), so other tools speak them the same way.
2. **Press Generate All.** It voices every line that has no take yet, or whose words changed since its take. **Stop** ends the run. What was made is kept.
3. **Listen.** **▶** on a take plays it.
4. **Fix what you don't like**, line by line.

| On a line | Does |
|---|---|
| **Generate**, **Regenerate** | Voices just this line, again |
| **Previous** | Swaps back to the take before, and again to the new one |
| **Use a file...** | Uses a recording of your own for this take: a WAV, MP3, OGG or FLAC file |
| **Studio** | Opens the take in EDGEwave's [editor](editing.html), to trim it or add effects. Press **Render WAV** there, and the panel plays the edited take |

| What you should see | |
|---|---|
| While it runs | The header counts the voiced lines, and the line being made says **voicing...** |
| When a line is done | It says **voiced**, with what made it and when, such as `Made with eleven_v3` |
| In EDGEquest | The Storyboard shows the same lines as voiced. Change a line's text there, and both show it as changed |

Your voice choices are remembered for the quest. The takes are in your project, in `source\raw\edgewave\voice\<quest>`: one WAV per take, named the way the game names voice files, and `voice.json`, the record of what was made from what. Since EDGEwave 0.3.0 each take also has `<take>.timings.json` beside it: when each letter is spoken, for lip sync later. It costs nothing extra. Takes made before 0.3.0 have none.

{% include shot.html caption="The Voice Lines panel" src="/assets/shots/edgewave/voice-lines-panel.png" alt="The Voice Lines tab for the quest door_mystery: 3 lines, 3 voiced, 0 to voice, the Model menu on eleven_v3 and Generate All, a voice picked for female V and for male V, and three of V's lines marked voiced, each with F and M takes, play buttons, Use a file, Studio and Regenerate." shows="The Voice Lines tab for a quest: the header with the count of voiced lines, the Model menu and Generate All, the voice pickers for V's two voices and one other speaker, and three lines with their F and M takes, play buttons, and the Use a file, Studio, Regenerate and Previous buttons." %}

## Real dialogue, through Wwise

The game plays dialogue from `.wem` files, a format that only Audiokinetic's **Wwise** makes. Since EDGEwave 0.4.0, Voice Lines makes each take a `.wem` through the Wwise on your own PC. It is free, spends no credits, and nothing leaves your PC. EDGEwave can't include Wwise, so you install it yourself.

1. If the panel says "Wwise 2023.1.14 was not found", press **Where to get Wwise**. Audiokinetic's page has its Launcher.
2. In the Launcher, install **Wwise 2023.1.14**. That version exactly: it is the one the game uses. Other versions can sit beside it.
3. Back in the panel, press **Look Again**.

From then on it works by itself: after each new take, and when the panel opens.

| What you should see | |
|---|---|
| Under the panel's header | `.wem for the game: 8 of 8 takes`, with Wwise's version. When the quest has lines this tab doesn't show, it counts both: `8 of 8 takes here, 16 of 16 in the quest` |
| Beside a take | A small `.wem` mark. Hover over it for the file's path in the game |
| In the project | The files under `source\archive`, in the folder EDGEquest names for your quest, so they are packed with your mod |

| Good to know | |
|---|---|
| **Wwise somewhere else** | Set `edgewave.wwise.path` to it, or to `off` to make no `.wem` files ([Settings](settings.html#settings)) |
| **A take changed** | Its `.wem` is made again, also after you render the take in the **Studio** |
| **Heard in the game** | Yes: on 2026-12-05 a line voiced this way played in its voice, with its subtitle, on the developer's PC, with a build of EDGEquest newer than 0.1.1 |
| **Lips** | EDGEwave makes the sound only. A quest's new lines have no lip movement from it |

## How a line is spoken

By default each line is spoken as its subtitle reads. To direct it, write the line again in its **Say** box in EDGEquest, with **delivery tags** in square brackets:

```
[whispers] Here it is. [sighs] Not what I expected.
```

| Model, in the panel's header | With tags |
|---|---|
| `eleven_v3`, the default | Follows them: the line is whispered, with a sigh. The tag words are not read out |
| Any other, such as `eleven_multilingual_v2` | Speaks plainly. The tags are taken out first |

The model Voice Lines starts with is the setting `edgewave.voiceLines.model`.

## EDGEwave Voice for REDnode

**EDGEwave Voice** is a small game mod, a [REDnode](../rednode/) package. It lets other REDnode mods speak lines of text aloud while you play, in a voice you set up. It is for mods that write their words as they go, such as an AI companion. On its own it does nothing you can hear, except a test line.

| | |
|---|---|
| **Needs** | REDnode 0.36 or later in the game, and an ElevenLabs key |
| **Costs** | Each new line spends your ElevenLabs credits. Every line is kept on disk, so the same words in the same voice play again at once and for free |
| **Sounds** | On the game's **Dialogue** volume slider. It pauses in menus. There is no lip movement, and subtitles are up to the mod that speaks |

**Set it up:**

1. In VS Code, run **EDGEwave: Voices for REDnode...** from the command palette. Pick the ElevenLabs voices that mods may use. Voices EDGEwave made come first.
2. Start the game and load a save. Press **F10** and open **EDGEwave Voice** from REDnode's launcher.
3. Paste your ElevenLabs key into the window and press **Enter**. The **Copy the Key** button in step 1's message puts the key on the clipboard for this.
4. Under **Try a line**, press **Speak**.

| What you should see | |
|---|---|
| After step 1 | A message naming the voices by short names, such as `judy`. In the game folder, `red4ext\plugins\REDnode\apps\edgewave-voice`, with a `voices.json` that lists them. The first is the default |
| After step 2 | The window says "No key yet" |
| After step 3 | "Key set", and the box empties |
| After step 4 | The line, spoken, a second or two later. Press **Speak** again: it plays at once, "from the cache" |

Good to know:

- **The key is typed in the game** because a REDnode package can read only its own secrets. REDnode keeps it encrypted with your Windows account. EDGEwave can't hand it over for you.
- **Once a key is set, the window stays closed** when the game starts. To open it, load a save and switch EDGEwave Voice off and on in the launcher.
- **To rename a voice** or change the default, edit `voices.json`. Running **Voices for REDnode...** again keeps the names you have.
- **Without VS Code**, the package is also a download of its own, `edgewave-voice-<version>.zip`, on EDGEwave's [releases page](https://github.com/Edgemodders/EDGEwave/releases) and as an optional file on [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/35493). Unzip it into the game folder. The zip has no `voices.json`: the command in step 1 makes it.
- **A voice belongs to one ElevenLabs account.** A mod you share with other players needs their own key and voices.
- **For a game character,** use one of your voices or [design one from a description](voices.html#character-voices). EDGEwave sends none of the game's audio to ElevenLabs unless you confirm you have the right to ([Voice clones](voices.html#voice-clones)).

The cached lines are in the package's `.cache` folder, up to 200 MB. The oldest go first.

## For mod authors

A REDnode mod reaches EDGEwave Voice as a service:

```js
import { service } from 'rednode';

const voice = await service.connect('edgewave-voice');
const line = await voice.speak('Choom, you look like hell.', 'judy');
voice.$on('ended', (e) => { if (e.id === line.id) nextLine(); });
```

| Function | Does |
|---|---|
| `speak(text, voice?, options?)` | Makes the line, or finds it in the cache, and plays it |
| `prepare(text, voice?, options?)` | Makes the line without playing it, so the next one starts sooner |
| `stop(id?, fadeOut?)` | Stops one line, or all |
| `voices()`, `status()` | The names set up, and whether it can speak |

A line can be up to 2,500 characters. Speak a conversation line by line: each line starts sooner. Add `"requires": { "edgewave-voice": ">=0.1" }` to your mod's manifest, so REDnode says when it is missing. The full reference, with the options and the errors, is on EDGEwave's docs: [EDGEwave Voice for REDnode](https://edgemodders.github.io/EDGEwave/rednode-voice.html).
