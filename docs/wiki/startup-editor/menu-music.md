---
title: Music in the main menu
nav_title: Menu music
section: REDcode Startup Editor
order: 6
description: "Play a song of your own in Cyberpunk 2077's main menu: choose a music file or take the sound of your menu video, cut it on its wave, join its end to its start, pack the mod as a REDmod, and tell your players what they need."
reviewed: 2027-01-01
---

# Menu <span class="y">music</span>

The game plays a song of its own in the main menu. Here you put one of yours in its place, over and over. Choose it, cut it to the part you want, and make its end run softly into its start.

This part asks more of your players than the rest of the Startup Editor: the mod becomes a **REDmod**, CD PROJEKT RED's own mod format, the only one that can add new sounds. Read [What players need](#what-players-need) before you decide.

| On this page | |
|---|---|
| [Choose a song](#choose-a-song) | Which files |
| [From the video](#from-the-video) | The sound of your menu video |
| [Cut it](#cut-it) | Starts and Ends |
| [Join the end to the start](#join-the-end-to-the-start) | So it repeats without a break |
| [How loud](#how-loud) | Strength, and the player's slider |
| [Into the game](#into-the-game) | Pack as a REDmod |
| [What players need](#what-players-need) | With text to paste |

## Choose a song

1. Press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.
2. At the left, under **Main menu**, click **Menu Music**.
3. At the right, click **Choose Music...** and pick a file: MP3, WAV, M4A, AAC, FLAC or WMA, or an MP4 with sound.

**You should see**, after two or three seconds, the song drawn as a wave, with its name and length over it. The row at the left says **Yours**.

You can drop a file on the page too, while **Menu Music** is picked: hold `Shift` as you let go. OGG files are not read. Save such a song as an MP3 or a WAV first.

A song must be at least 2 seconds and at most 10 minutes long.

**Use only music you may give away.** Your mod holds the song, and everybody who downloads it gets it. A song you bought is not yours to share.

{% include shot.html caption="A song, cut on its wave" src="/assets/shots/startup-editor/menu-music.webp" alt="The Startup Editor with Menu Music picked: the song's wave with a bright part between two lines, Play under it, Starts, Ends and Join, Strength, and the line about redscript and REDmod." shows="The Startup Editor with Menu Music picked and a song chosen (one made for this picture): the wave with both ends dragged in, so the middle is bright and the rest dim, and under it Play, Starts 12, Ends 72, Join 2, Strength 80%, Choose Another... and Remove. The game's menu in the middle." %}

## From the video

If your [menu video](main-menu.html#the-menus-video) is an MP4 with sound, click **From the Video**. Its sound becomes the menu's music, under the video's name.

The button shows only when the menu has an MP4. The sound of a `.bk2` cannot be taken.

Sound and picture are two things in the game from then on. With a **Join** of 0 and nothing cut they last equally long, but nothing holds them together.

## Cut it

Only the bright part of the wave plays.

- **Drag** its left or right end to where the music should start or end.
- Or type seconds into **Starts** and **Ends** and press Enter.

Click **Play** under the wave to hear it as the menu will play it, over and over. A line runs along the wave. Click **Stop** to end it. With the name **Menu Music** marked in the list, the `Space` key does the same.

Where to cut: start right on a beat, and end right before the same beat some bars later. 30 to 90 seconds are plenty, since most players leave the menu sooner. The part must be at least 2 seconds long.

The line over the wave says how much your mod grows. A minute is about 11.5 MB and four minutes about 46 MB, because a REDmod holds sounds as WAV, a format that is not made smaller.

## Join the end to the start

**Join** is a time in seconds. For that long, the end fades out while the start comes up again under it.

| **Join** | Good for |
|---|---|
| `0` | Music that was made to repeat. End and start touch as they are |
| `1` | Most songs. This is the value at first |
| `3` to `10` | Slow, soft sounds, such as rain or a long chord |

It can be a third of the cut part at most, and never more than 10. A larger number is made smaller by itself.

Listen to the place where it comes round: click **Play** and wait for the line to reach the end. If you hear a stumble, move **Ends** by a tenth of a second at a time.

## How loud

**Strength** is how loud the song is. 100% is as loud as the file. It cannot be louder. Make a quiet song louder in a sound editor first.

In the game the song follows the player's **Effects** slider, not the one for music: REDmod has no kind of sound for music.

## Into the game

1. Click **Apply** at the top right.
2. The first time, a message asks to pack the mod as a REDmod. Click **Pack as REDmod**. This turns on the setting `redcode.pack.redmod` for this project, and it stays on. Without it the song is left out of the mod.
3. Close the game. In the title bar of REDcode's **Project** view, click **Pack and Install**, the rocket. With [EDGEdeck](../edgedeck/) the REDmod is also prepared for the game, which each REDmod needs after it is installed.
4. Click **Run Game**, the play triangle beside it. It starts the game with its REDmods on. Started in another way, the game may leave your song out.

**You should hear** your song in the main menu, and again and again until you leave it. It goes on in **Settings**. It ends when a game loads, and on the page where a new V's life path is picked, where the game's own music plays.

| Seen in the game | Not checked yet |
|---|---|
| The song starts, and starts again exactly on time, also after **Settings** | How the join sounds to a person. By measure there is no gap |
| It does not play while a game loads, in the city, or on the life path page | That nothing of the game's own menu sound is left under it |

The whole project packs as a REDmod now, with everything else that is in it. See [Packing as a REDmod](../redcode/pack-install.html#packing-as-a-redmod).

## What players need

| They need | Why |
|---|---|
| [redscript](../glossary.html#redscript) | A small script of your mod starts and ends the song |
| REDmod, the game's own free mod tool. On Steam, GOG and Epic it is an add-on of the game to install | To load the sound |
| The game started with its mods on | The game loads REDmods only then. EDGEdeck's **Run game** does it. By hand it is the start option `-modded` |

Text for your mod's page:

> This mod plays its own music in the main menu. It needs redscript and the game's free REDmod add-on, and the game has to be started with mods enabled (the start option -modded, or the Run game button of your mod manager). The volume follows the Effects slider in the game's sound settings.

If you don't want to ask that of every player, make two projects: one mod with your start and your menu, and a second, small one with the music alone.

## Take it out

Click **Remove** in the song's settings, or `Delete` while **Menu Music** is marked in the list. Then click **Apply**. The sound, its script and its line in the mod's sound list leave the project.

If nothing else in the project needs a REDmod, turn the setting off again: open VS Code's settings (`Ctrl+,`), click **Workspace**, search for `redcode.pack.redmod` and take the tick away.

## If something is wrong

| You see or hear | Do this |
|---|---|
| "Windows cannot read ... Save it as an MP3 or a WAV and choose that." | The file is of a kind Windows does not read, such as OGG. Save it again as the message says |
| "... has no sound that Windows can read." | The video has no sound track. Choose another file |
| "... is too short to play over and over" | It needs at least 2 seconds |
| "... The menu's music can be 10 minutes at most: cut it first." | Cut it in a sound editor |
| "The music ... is not in the project any more." | Its WAV is gone from `source/raw/startup`. Choose the song again |
| The game's own song plays | The game was started without its REDmods, or the mod was packed without the setting. Do [Into the game](#into-the-game) again, from step 2. Then check that redscript is installed |
| No music at all | Look at the **Effects** slider in the game's sound settings |
| "source\resources\info.json, the list of the mod's sounds, cannot be read" | That file was changed by hand and is not right any more. Mend it, or move it away if the project has no other sounds of its own |
