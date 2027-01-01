---
title: Effects and videos in an ad
nav_title: Effects and videos
section: REDcode Ad Editor
order: 4
description: "The effects of REDcode's Ad Editor, Wipe, Glitch, Light and Blur, and videos in an ad: an MP4 made into the game's Bink video with the free RAD Video Tools, or a finished .bk2."
reviewed: 2027-01-01
---

# Effects and <span class="y">videos</span>

Two things that make an ad look like the game's: effects on a layer, and a video as a layer.

| On this page | |
|---|---|
| [Effects](#effects) | Wipe, Glitch, Light, Blur |
| [Try all four](#try-all-four) | On one word |
| [What you need for an MP4](#what-you-need-for-an-mp4) | RAD Video Tools, once |
| [Videos](#videos) | Adding one, its time, Apply |
| [Good videos for a billboard](#good-videos-for-a-billboard) | |

## Effects

Effects are clips, like a slide or a fade. Pick a layer, click the ruler at the moment it should happen, press **Add Move** and pick one.

| Effect | What you see | Settings |
|---|---|---|
| **Wipe In** | The layer is uncovered from one side. It is not there before | **Angle** sets the side it comes in from: `-90` the left, `90` the right, `0` the bottom, `180` the top |
| **Wipe Out** | The layer is covered again | **Angle**, the same one for all wipes of the layer |
| **Glitch** | A short burst in which the layer breaks up sideways. It makes two very small clips: one that brings it and one that ends it | **To** in the first clip is the strength. Drag the second clip to the right for a longer burst |
| **Light** | A leaning band of light passes over the layer once | **Lean** sets how it leans: `0` is upright. A longer clip makes it slower |
| **Blur** | The layer is smeared sideways. The next **Blur** makes it sharp again | **To** is how far. `4` is a strong blur, `0` is sharp |

Good to know:

- **A light cannot be seen on white.** Give a text a color first. REDcode says so at the right.
- A light does not pass back in the last second of the ad, as other moves do.
- Use the strong ones sparingly. One glitch in ten seconds is noticed. Five are hard to read.

**In the game they look a little different.** The editor's pictures of **Glitch**, **Light** and **Blur** are REDcode's own drawing, since the game's way of drawing them is not known in full. A blur was seen in the game as several copies side by side, cut off at the layer's edges, where the editor shows a soft one. The wipe is checked against the game's own ads.

## Try all four

1. In the Ad Editor, press **New Ad** beside **Yours**, type `Effects` and press Enter.
2. Under the picture, press **Text**. At the right, set **Color** to `#ff2e88`.
3. Press **Add Move** above the timeline, then **Wipe In**.
4. Click `3s` on the ruler. Press **Add Move**, then **Light**.
5. Click `5s` on the ruler. Press **Add Move**, then **Glitch**.
6. Click `6s`, then **Add Move** and **Blur**. Click `8s`, then **Add Move** and **Blur** again.
7. Click beside the picture, so that nothing is picked, and press `Space`.

**You should see** the word uncovered from the left, a band of light over it at 3 seconds, a short flicker at 5, soft letters from 6 and sharp ones again at 9. In the last second it is covered again.

{% include shot.html caption="A light passes over a text" src="/assets/shots/ad-editor/effect-light.webp" alt="The Ad Editor with a pink word and a bright leaning band over its middle, and the Light clip picked in the timeline." shows="The Effects ad from the steps on this page, stopped at 3.5 s: the pink text with the leaning band of light over its middle, the Light clip picked in the timeline beside the Wipe in, the two small Glitch clips and the two Blur clips, and the clip's settings with Lean at the right." %}

## What you need for an MP4

The game plays **Bink** videos (`.bk2`), a format made for games. RAD Video Tools, a program by the makers of Bink, turns your MP4 into one. It is free for a mod. REDcode runs it for you, hidden.

1. Add an MP4 to an ad, as below. If the program is not on your PC, the video's settings at the right have a button **Get RAD Video Tools**. It opens the [download page](https://www.radgametools.com/bnkdown.htm).
2. Install it where its installer suggests.
3. Come back to VS Code.

**You should see** at the right, with the video picked: "Apply makes the game's Bink video from it, with your RAD Video Tools."

Installed somewhere else? Set the path to `radvideo64.exe` in VS Code's settings, under `redcode.radVideoToolsPath`.

Have a finished `.bk2`? Then you do not need the program. Add the `.bk2` itself. The editor cannot play it and shows a dark card in its place.

Your players need none of this.

## Videos

Press **Video** under the picture and choose an MP4, or drag one from Windows Explorer onto the page and hold `Shift` while you let go. Up to ten minutes is possible, but see [below](#good-videos-for-a-billboard).

- It is as large as fits the screen. One that fills it goes behind the other layers.
- In an empty ad, the first video also sets the ad's length.
- The file is copied into your project, into `source/raw/ads`.

A video is a layer like a picture: move it, size it, turn it, tint it, wipe it in. **Fill Screen** makes it as large as the screen and cuts off what does not fit. In the tall shapes a video that fills the screen loses its sides, and is not squeezed.

| | |
|---|---|
| **When it plays** | It starts with its bar |
| **A bar longer than the video** | It plays over and over until the bar ends |
| **A shorter bar** | Cuts it off |
| **Sound** | None. The game's own video ads have none either. It would be heard from every screen at once |

**Apply** makes the Bink video. A notification shows the progress in percent, with **Cancel**. REDcode makes the video smaller when the ad draws it small, and never more than 1920 pixels on the long side. The next **Apply** does not make it again, as long as the video and its size are the same.

> **Not yet seen in the game.** The editor and the files were checked, and the files are built as those of the game's own video ads are. But nobody has yet looked at a video from this editor on a billboard in the running game, and not at one that plays over and over there. If you try it, tell us on [Discord]({{ site.discord }}) how it went.

## Good videos for a billboard

- **Short:** 3 to 10 seconds. A video makes the mod larger with every second.
- **H.264 MP4**, the common kind. The editor cannot play every other kind. RAD Video Tools may still take it, and the card says so.
- **No small text in the video.** Put words over it as a **Text** layer: they stay sharp, and you can change them.
- **An end that fits its start**, since it goes round.
- **Not the whole city.** A video in every district is a lot of video. One or two screens of their own, with [On This Screen](where.html#on-this-screen), suit it better. The [third example](examples.html#3-a-small-video-on-one-billboard) does that.
