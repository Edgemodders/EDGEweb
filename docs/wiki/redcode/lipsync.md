---
title: The Lip Sync editor
nav_title: Lip Sync
section: REDcode
order: 7.6
description: "REDcode's Lip Sync editor: a character's lip synced lines scene by scene, each played on the character's own head in 3D with its curves under the voice, opened from the Command Palette, a voice line or a lip sync set, new lines spoken through EDGEwave, lips made from the letters or from the voice itself and corrected by hand, and a made line in your mod and in the game."
reviewed: 2027-01-02
---

# The Lip Sync <span class="y">editor</span>

When a character speaks in Cyberpunk 2077, their mouth follows the words. The game keeps that movement as **lip sync**: one short clip per spoken line, with curves for the jaw, the lips, the tongue, the brows and the blinks. The clips sit in `.anims` sets in the game's `lipsync` folders, one set per character per scene.

The **Lip Sync editor** shows those lines the way they play. Pick a character, pick a line, and hear it while it's spoken on the head it was made for, with the curves running under the voice. It came to REDcode from EDGEfab in REDcode 0.10.17.

| On this page | |
|---|---|
| [Opening it](#opening-it) | The command, and the links from the audio player and the animation view |
| [A character's lines](#a-characters-lines) | Scenes, lines and the filter |
| [Playing a line](#playing-a-line) | The head, the curves and the controls |
| [Adding a line](#adding-a-line) | New words in the character's voice, through EDGEwave |
| [Lips from the voice](#lips-from-the-voice) | The **Lips** row: from the letters, or from the sound itself, on your own PC |
| [Changing the lips by hand](#changing-the-lips-by-hand) | **Edit**: stronger, later, smoother, or one curve at a time |
| [Into your mod, and into the game](#into-your-mod-and-into-the-game) | Add a line to your project, and have someone in the game say it |
| [What it doesn't do yet](#what-it-doesnt-do-yet) | And what is planned |
| [For assistants and other tools](#for-assistants-and-other-tools) | The MCP tools and the API |

{% include shot.html caption="The Lip Sync editor" src="/assets/shots/redcode/lipsync-the-lip-sync-editor.png" alt="A Lip Sync tab on Judy: her scenes and lines on the left under the scene filter, the line So, uh, ahem, what the hell, I figured I'd just tell you here open on the right, paused at 3.12 s of 6.37 s, her head in 3D with the mouth open, and beside it the voice as a waveform with the curves in lanes under it: jaw, lips, tongue, brows, eyes and blinks, the marker part way along." shows="A Lip Sync tab on Judy: her scenes and lines on the left with the scene filter, one line open on the right with its words, the voice as a waveform, the curves in lanes under it (jaw, lips, tongue, brows, eyes) with the marker part way along, and Judy's head in 3D speaking the line." %}

## Opening it

| From | Do |
|---|---|
| The Command Palette | Press `Ctrl+Shift+P` and run **REDcode: Open Lip Sync**. Pick a character from the list: the ones with the most scenes come first (V, Johnny, Panam), and you can type to filter. A tab **Lip Sync: \<character\>** opens |
| A voice line in the [audio player](viewers.html#sounds) | A **Lip Sync** button shows a moment after the sound loads, when the game has lip sync for that line. It opens the tab at the line. Sounds that are no voice line have no such button |
| A lip sync set in the [animation view](../edgeanim/watching.html#the-animation-view) | **Open in Lip Sync**, in the view's bar, opens the tab at the line of the clip you picked. Other `.anims` files have no such button |

The audio player and the animation view stay each file's basic view: the Lip Sync editor adds to them. The tab comes back after a window reload, on the same character and line.

## A character's lines

The left of the tab lists the character's **scenes**, by the game's scene names, and the lines in each, with their words.

- Type in the **scene filter** to narrow the scenes, such as `mq` for minor quests.
- A character with many scenes shows them a page at a time: **Show More Scenes** lists more.
- **Change Character** picks another character, in the same tab.
- Opened at a line from elsewhere, the filter holds that line's scene. Clear the box to see them all.

## Playing a line

Pick a line. The right of the tab shows:

- the line's **words**, and the lip sync set it comes from;
- the **voice** as a waveform;
- the **curves**, in lanes: jaw, lips, tongue, brows and eyes, with how many of the clip's tracks move, such as "76 of 414 tracks move";
- the character's own **head** in 3D, within a few seconds. A sketch of a mouth stands in while it loads.

| To | Do |
|---|---|
| Play and stop | **Play**, or `Space` |
| Go to a moment | Drag the marker along the curves |
| Step a frame | The arrow keys |
| Back to the start, or to the end | `Home`, `End` |
| Turn the head | Drag it |
| Set the volume | The volume slider |

A thin line moves under the tab's header while it is reading, making or trying something.

The head has no hair or textures yet.

**Try it.** Run **REDcode: Open Lip Sync** and pick Judy. Pick her line "Heeeeey, V!" and press **Play**: you hear it while her head speaks, and the marker runs over the curves. With Phantom Liberty, open `ep1\localization\en-us\vo\angelica_whelan_mq306_f_2ce9c077837e0000.wem` from Game Assets and press **Lip Sync** in the audio player: the tab opens on Angelica Whelan at "There you are."

Tested by REDcode's developer and by script: the lines, the head, the curves and the controls, the filter, the links from the audio player and the animation view, and the tab coming back after a reload.

## Adding a line

You can type a new line for the character and see it spoken with lip sync. It needs [EDGEwave](../edgewave/) 0.3.0 or later, your [ElevenLabs key](../edgewave/voices.html#your-key) in REDcode's [Keys view](settings.html#the-keys-view), and a voice for the character in EDGEwave's [character voices](../edgewave/voices.html#character-voices).

1. In the tab, type a short line and press Enter, or **Speak**.
2. The first time, EDGEwave asks whether REDcode may spend your ElevenLabs credits.
3. EDGEwave speaks the line in the character's voice, with when each letter is spoken. REDcode makes the lip sync from the words and that timing, and plays both on the head.
4. **New Take** speaks it again, for another reading. Each take of the same words is a button above the curves, so you can compare them.

- Each take spends ElevenLabs credits, on your own account.
- Without EDGEwave, the tab says so. Without a voice for the character, EDGEwave says how to set one.
- Takes you speak, and the lines already in your project, are listed under **Made lines**, above the game's.
- A take you don't add to a project is gone from the list when the tab closes.

## Lips from the voice

The **Lips** row above the curves says where the mouth's movement comes from:

| On | Choices |
|---|---|
| A line you made | **Letters**: from when each letter is spoken. At once, and nothing to install. **Voice**: from the sound of the voice alone, brows included |
| One of the game's lines | **The game's**: what the game plays. **Voice**: the same, from the sound, only to compare. Nothing is written |

**Voice** follows how a line is said, not only what is said, so it can suit a shout or a whisper better. Try both on the same take and keep the one you like.

It runs on your own PC, with NVIDIA's **Audio2Face**. The voice never leaves your PC, it costs nothing, and you need no account. You need:

- an **NVIDIA RTX graphics card**, with about 6 GB of its memory free;
- **[Docker Desktop](https://www.docker.com/products/docker-desktop/)**, a free program that runs other programs in a box of their own, installed and started;
- about **28 GB** of disk space. The download is about 10 GB, once.

NVIDIA's terms allow it for non-commercial use, which a free mod is.

1. Pick a line and press **Voice** in the **Lips** row.
2. The first time, REDcode asks before it downloads anything. **Download** starts it, and **NVIDIA's Page** shows what it is. You can cancel the download.
3. The first line after a start takes about a minute, with a notification that shows it's working. The next ones take about 6 to 11 seconds.
4. Play it. Press **Letters** or **The game's** to compare.

It stops by itself 5 minutes after the last line, and when the tab or VS Code closes, so it doesn't hold your graphics card.

Tested by REDcode's developer and by script, on one graphics card, an RTX 4090. On other RTX cards it is untested.

**To take Audio2Face away again**, and get the disk space back, run these two lines in a terminal (PowerShell):

```powershell
docker rm -f redcode-audio2face
docker rmi nvcr.io/nim/nvidia/audio2face-3d:2.0
```

## Changing the lips by hand

When a mouth opens too little on one word, or too late, correct it. **Edit**, beside **Loop**, works on the lines you made. To change one of the game's, make the line anew.

1. Press **Edit**.
2. Drag along a lane, such as **Jaw**, over the moment you want to change. That marks a stretch. To mark it on every lane, hold Shift and drag on the voice.
3. Change it, and play it to see:

| Control | Does |
|---|---|
| **Strength** | Weaker or stronger: 0% to 200% |
| **Time** | Earlier or later, up to 0.3 seconds |
| **Smooth** | Takes out small jumps |
| Drag a curve up or down | Pulls that one curve. Hold Alt for only one side of the face |

Every change is in a list, each with a **×** that takes it off. **Undo** and **Redo** (`Ctrl+Z`, `Ctrl+Y`) work too, and **Reset** takes them all off. The lips as they were made stay underneath, so you can't spoil them. **Letters** and **Voice** keep their own changes.

**Try it.** On a made line, press **Edit**, drag along **Jaw** over one word, and set **Strength** to 200%. Play it: the mouth opens much wider on that word. Press the **×** on the change, and it's as before.

Tested by script.

{% include shot.html caption="Changing a made line's lips" shows="The Lip Sync tab on a made line with the Lips row on Voice and Edit pressed: a stretch marked on the Jaw lane, the Strength, Time and Smooth controls, two changes in the list each with its ×, and the head in 3D mid-word." %}

## Into your mod, and into the game

**Add to Project** writes the take you pick into the open project, with the lips shown and your changes to them: the lip sync as the game's own kind of file, with the words, the timing and the voice kept beside it, and a line id and its subtitle set up for the game. It also makes the voice's `.wem`, the game's sound format, from the take.

Change the lips of a line that is in the project already, and **Update Line** shows. Press it to write them. Until then **Try in Game** is greyed out, so you never try something else than you see.

**Try in Game** has a stand-in appear in front of V and say the line, with the voice and moving lips, while the game runs.

| You need | |
|---|---|
| [REDnode](../rednode/) 0.98.1 or later, with the game running and a save loaded | REDcode's small REDnode package must be on in REDnode's [Mod Manager](../rednode/mod-manager.html), and allowed to use **REDbridge** and **archives** |
| The line in your project | Press **Add to Project** first |
| [EDGEwave](../edgewave/) 0.5.0 or later, and Audiokinetic's free **Wwise** 2023.1.14 | They make the voice's `.wem`, on your PC, and it costs nothing. Without them, a message says what is missing, and **Pick a .wem** takes one you have |

1. Press **Try in Game**. The first time, REDcode asks to install REDnode's **speaking slots**. Press **Install Slots**, then quit and start the game once.
2. Press **Try in Game** again.
3. Someone appears in front of V, says the line with their lips moving, and goes. The subtitle shows "…" for now.

If the game was installed again or cleaned since, the slots can be gone. REDcode notices, names the missing file, and offers **Install Slots** again.

Tested in the game by REDcode's developer. Speaking a brand-new line spends your ElevenLabs credits, and that step was tested only with takes spoken earlier.

## What it doesn't do yet

| Not yet | Planned |
|---|---|
| See a line on another head | A **Head** picker: any character's head, V's among them |
| Pick a voice in the tab | A voice control through EDGEwave |
| A line spoken by a character already in the scene | Live lip sync on any NPC, through REDnode |

The plans are on REDcode's [Lip Sync design page](https://edgemodders.github.io/REDcode/design/lipsync.html).

## For assistants and other tools

- **Assistants:** `redcode-mcp` has `lipsync_lines` (the characters with lip sync, and a character's lines scene by scene), `lipsync_line` (one line's clip as curves), `lipsync_make` (a spoken line, with its timing from EDGEwave's `voice_speak_line`, into mouth shapes and the game's lip sync tracks) and `lipsync_write` (a take into your project, as **Add to Project** does, with the lips from the letters or the voice, and changes to them). Audio2Face is set up once in the tab, never by an assistant. See [Assistants and MCP](assistants.html#what-it-can-do).
- **Other extensions:** `REDcodeApi.openLipSync(character?, clip?)` opens the tab on a character, and at one of their lines, and `makeLine` writes a spoken line into a project. See [REDcode's API](other-tools.html#for-extension-authors-redcodes-api).

These were EDGEfab's `fab_lipsync_*` tools and its Lip Sync tab. EDGEfab now covers props and clothing; lip sync is REDcode's.
