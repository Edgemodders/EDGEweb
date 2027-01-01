---
title: Videos in the start and the menu
nav_title: Videos
section: REDcode Startup Editor
order: 4
description: "Use your own video in the Startup Editor: an MP4 through the free RAD Video Tools or a finished Bink file, how to install the tools, which size and length to make, what takes long, and what the editor says when a video will not do."
reviewed: 2027-01-01
---

# Your own <span class="y">videos</span>

A video of yours can play [before the menu](start.html) or [behind the menu](main-menu.html#the-menus-video). Both take the same files, and this page is about those files.

| On this page | |
|---|---|
| [Which files](#which-files) | MP4 and `.bk2` |
| [Install RAD Video Tools](#install-rad-video-tools) | Once, for MP4 files |
| [Add a video](#add-a-video) | By the button, or by dropping it |
| [Make a good one](#make-a-good-one) | Size, shape, length |
| [How long it takes](#how-long-it-takes) | And what is made again |
| [Sound](#sound) | There is none |

## Which files

Cyberpunk 2077 plays one kind of video: **Bink**, in files that end in `.bk2`. Few programs make them. So the editor takes two kinds of file:

| Your file | What happens | In the preview |
|---|---|---|
| An MP4 (`.mp4`, `.m4v`) | **Apply** makes the Bink video from it, with RAD Video Tools on your PC | It plays, without sound |
| A finished Bink video (`.bk2`) | It is used as it is. You don't need RAD Video Tools | It cannot play here. You see its name and length |

Use an MP4 when you can: you see what you get. Any video editor saves one. Choose **H.264**, the common kind.

## Install RAD Video Tools

RAD Video Tools are a free Windows program by the makers of Bink. They are not part of REDcode. REDcode only starts them, with their window hidden, when it has a video to make.

1. In the Startup Editor, [add an MP4](#add-a-video).
2. In its settings at the right, click **Get RAD Video Tools**. Your browser opens [their download page](https://www.radgametools.com/bnkdown.htm).
3. On that page click the link **The RAD Video Tools** to download the installer, and run it. Keep the folder that it offers.
4. Go back to VS Code.

**You should see** the line in the video's settings change to "Apply makes the game's Bink video from it, with your RAD Video Tools."

REDcode looks in the folder `RADVideo` in `C:\Program Files (x86)` and in `C:\Program Files`. If you installed them elsewhere, open VS Code's settings (`Ctrl+,`), search for `redcode.radVideoToolsPath`, and type the full path of `radvideo64.exe` or of the folder it is in.

Only you need them. Players of your mod do not.

## Add a video

**With the button.** Click **Add Video...** under the list. For the menu, click **Menu Video** at the left and then **Choose Video...** at the right. Pick the file.

**By dropping it.** Drag the MP4 from Windows Explorer onto the editor's page, **hold `Shift`**, and let go. Without `Shift`, VS Code opens the file instead. With a row under **Main menu** picked, the file goes to that row, so pick a row of the list first when you want the video before the menu. Files over 1 GB must be added with the button.

**You should see** a new row with the file's name and its length.

The editor copies the file into your project, into `source/raw/startup`. Your own file is not touched, and you can move it away afterwards. That folder is not packed into the mod. Only the Bink video goes into it.

{% include shot.html caption="A video in the list" src="/assets/shots/startup-editor/video-row.webp" alt="A video row picked in the Startup Editor: a still of the MP4 in the picture, and its settings with Name, the line about RAD Video Tools, and Up, Down and Remove." shows="The Startup Editor with a row team_intro picked: a still from the MP4's middle in the picture, its length in the list, and at the right Name, 'An MP4, 6 s. It has no sound in the game yet.', the line 'Apply makes the game's Bink video from it, with your RAD Video Tools.' and the buttons Up, Down and Remove." %}

## Make a good one

| | Before the menu | Behind the menu |
|---|---|---|
| Shape | 16:9, the screen's. How the game shows another shape here has not been tried, so add black bars in your video editor if you need them | Any. **Fill** or **Fit** decides: see [Fill or Fit](main-menu.html#fill-or-fit) |
| Size | 1920 x 1080 is good. 3840 x 2160 is as much as the start can show | The same. An MP4 larger than the menu is made smaller by itself |
| Length | Short: 3 to 10 seconds | 10 to 60 seconds. It begins again at its end, so let the last picture be like the first |
| At most | 10 minutes | 10 minutes |

- **Cut it before you add it.** The editor does not cut: it plays from the first picture to the last.
- **The mod gets larger by about the size of your MP4.** A minute of video can be tens of megabytes, and every player downloads it.
- **Don't put text near the edges** of a menu video. Fill cuts them, and the menu's lines stand at the left.
- **Flashing pictures** can make people ill. If you have them, play the game's **Warning** or a notice of your own first.

## How long it takes

**Apply** makes a Bink video only when it needs one: for a new MP4. The notification shows the file's name and the percent, and has a **Cancel** button. Cancel ends it at once and leaves nothing half made. The editor then still says **Not applied yet**.

As a measure: 12 seconds of video at 1920 x 1080 took 23 seconds on one PC. A minute takes about two minutes, and 3840 x 2160 longer.

The next **Apply** is quick, since the finished video stays in the project. It is made again only if the MP4 in `source/raw/startup` is newer. A skipped row's video is not made at all.

To use a newer cut of your video, add the new file and remove the old row. For the menu, click **Choose Another...**.

## Sound

Videos before the menu and behind it have **no sound** in the game. Your MP4's sound is not used. The game's own videos have none either: the game plays a sound beside them.

Say what matters in the picture. For the main menu, the sound of your MP4 can play as the [menu's music](menu-music.html#from-the-video).

## What the editor says

| You see | It means | Do this |
|---|---|---|
| "... is neither a Bink video (.bk2) nor an MP4 that REDcode can read." | The file has the right ending but other contents, or it is an MP4 of a rare make | Save it again from a video editor as an MP4 with H.264 |
| "... is longer than ten minutes." | The limit | Cut it first |
| "This video is of a kind this page cannot play. RAD Video Tools may still take it" | Only the preview fails, often with H.265 (HEVC) | Save it as H.264 to see it, or apply and look in the game |
| "The game plays Bink videos. RAD Video Tools make one from your MP4, but they are not on this PC." | They are not installed, or not found | [Install RAD Video Tools](#install-rad-video-tools) |
| "RAD Video Tools made no video from ...: they cannot read this video" | They do not take this file | Save it as an MP4 with H.264, or make a `.bk2` yourself |
| "RAD Video Tools made no video from ...: they could not write the file. Is the disk full?" | The disk of your project is full, or the folder is locked | Make room, then **Apply** again |
| "The video ... is not in the project any more. Add it again, or remove it." | The file is gone from `source/raw/startup` | Add it again, and remove the old row |
