---
title: Ad Editor examples
nav_title: Examples
section: REDcode Ad Editor
order: 7
description: "Three complete ads for Cyberpunk 2077 made in REDcode's Ad Editor, with every value to type: a neon sign that blinks and loops, a poster with a picture and a moving headline, and a small video ad on one billboard."
reviewed: 2027-01-01
---

# Ad <span class="y">examples</span>

Three finished ads, each from an empty one to the game. Every value is given, so you can type along. Each stands alone.

| Example | You learn | Time |
|---|---|---|
| [1. A neon sign that blinks](#1-a-neon-sign-that-blinks) | Blinking, a glitch, the loop, lamps | 10 minutes |
| [2. A poster with a moving headline](#2-a-poster-with-a-moving-headline) | Your own picture, a slow zoom, layers that come and go | 15 minutes |
| [3. A small video on one billboard](#3-a-small-video-on-one-billboard) | A video, and a screen of its own | 20 minutes |

For all of them you need [REDcode set up](../redcode/install.html) and [a project](../redcode/projects.html#make-a-new-project) open. To open the editor, press `Ctrl+Shift+P`, type `Open Ad Editor` and press Enter. After you add a layer or a clip, its settings are in the column at the right. That is where the values below go.

Three things come up again and again:

- **Nothing picked** means: click in the dark area beside the picture.
- **Click `3s` on the ruler** means: on the strip with the seconds above the tracks, click at 3.
- **Exact times:** if the clip is not where the table says, type the time into **Start**.

## 1. A neon sign that blinks

Pink letters that flicker like an old tube, blue lines, six seconds, for ever.

**Draw it**

1. Beside **Yours**, press **New Ad**, type `Noodle Neon` and press Enter.
2. At the right, set **Background** to `#0a0614` and **Length** to `6`.
3. Press **Box** under the picture. Set **Color** `#19f3ff`, **Across** `512`, **Down** `140`, **Width** `800`, **Height** `10`.
4. Press `Ctrl+D` for a second line. Set **Across** `512` and **Down** `446`.
5. Press **Text**. Set **Words** `NOODLES`, **Font** Orbitron, **Style** Black, **Size** `120`, **Color** `#ff2e88`, **Across** `512`, **Down** `250`.
6. Press **Text**. Set **Words** `OPEN 24H`, **Font** Rajdhani, **Style** Bold, **Size** `70`, **Color** `#19f3ff`, **Across** `512`, **Down** `375`.

**Let it blink**

Click NOODLES in the picture. For each row, click the time on the ruler, press **Add Move**, pick the move, then set the rest at the right.

| At | Move | **Start** | **Length** | **Easing** | **To** |
|---|---|---|---|---|---|
| `1s` | **Fade** | `1` | `0.1` | Jump at End | 20% |
| `1.3s` | **Fade** | `1.3` | `0.1` | Jump at End | 100% |
| `1.6s` | **Fade** | `1.6` | `0.05` | Jump at End | 40% |
| `1.7s` | **Fade** | `1.7` | `0.05` | Jump at End | 100% |

A lamp does not fade, it is on or off: that is what **Jump at End** is for. Zoom in with `Ctrl` and the wheel if the clips are hard to hit.

Then click `3.5s` on the ruler, press **Add Move** and **Glitch**. Leave it as it is.

**Let the other line breathe**

Click OPEN 24H in the picture, and `4s` on the ruler. Press **Add Move**, then **Grow**. Set **Length** `0.5`, **To Width, %** `110` and **Height, %** `110`.

**Check it**

Press `Space`.

**You should see** the pink word go dark twice shortly after one second, break up for a moment at 3.5, and the blue line swell at 4. In the last second the blue line goes back to its size, and the round begins again without a jump. Press **All Shapes**: in the tall ones the word is smaller, and still whole.

{% include shot.html caption="The neon sign" src="/assets/shots/ad-editor/example-neon.webp" alt="The Ad Editor with NOODLES in pink neon between two blue lines, and the row of small Fade clips on its track." shows="Noodle Neon from the first example with the exact values from the page, in 16:9, stopped at 2 s, NOODLES picked: pink NOODLES, blue OPEN 24H, two thin blue lines on near black; in the timeline the four short Fade clips and the two Glitch clips on the NOODLES track, and the Grow clip on OPEN 24H." %}

**Hang it up**

1. With nothing picked, press **Lamps from Picture**. The billboard now throws the sign's color on the street.
2. Under **In the City**, press **None**, then tick **Kabuki**, **Little China**, **Northside** and **Japantown**.
3. Press **Apply** at the top right.
4. Close the game if it runs. Press **Pack and Install**, the rocket in the title bar of REDcode's Project view, and start the game.

Players need TweakXL. To meet the sign sooner, let it also take the place of some of the game's ads: [Instead of](where.html#instead-of).

**Try next:** let the lines blink too. Pick a **Fade** clip, press `Ctrl+C`, click a line's name beside the timeline, click the ruler, and press `Ctrl+V`.

## 2. A poster with a moving headline

Your picture fills the screen and comes slowly nearer. A dark band and a headline slide in, a light passes over it, and a small line appears for a few seconds.

You need a picture, best 1920 x 1080: a screenshot from photo mode is fine.

**Draw it**

1. Press **New Ad**, type `Night Rain` and press Enter. At the right, set **Length** to `8`.
2. Press **Picture** under the picture and choose yours. Then press **Fill Screen** at the right.
3. Press **Box**. Set **Color** `#0a0614`, **Opacity** 70%, **Across** `512`, **Down** `450`, **Width** `900`, **Height** `130`.
4. Press **Text**. Set **Words** `NIGHT RAIN`, **Font** Orbitron, **Style** Black, **Size** `80`, **Color** `#ffe14d`, **Across** `512`, **Down** `450`.
5. Press **Text**. Set **Words** `OUT NOW`, **Font** Rajdhani, **Style** Bold, **Size** `60`, **Across** `512`, **Down** `90`.

**Let it move**

| Click this layer's name | At | **Add Move** | Then set |
|---|---|---|---|
| Your picture | `0s` | **Grow** | **Length** `7`, **Easing** Even, **To Width, %** `110`, **Height, %** `110` |
| The box | `0s` | **Slide In from Bottom** | **Easing** Slow End |
| NIGHT RAIN | `0s` | **Slide In from Left** | **Start** `0.5`, **Easing** Slow End |
| NIGHT RAIN | `3s` | **Light** | **Length** `1.5` |

The names are beside the timeline. The picture has the name of its file.

Now the small line. Click OUT NOW beside the timeline, and under **Time** at the right set **From** `3` and **Until** `7`. It fades in and out by itself, because it comes and goes while the ad runs.

**Check it**

Press `Space`.

**You should see** the picture grow a little the whole time. The band comes up from below, then the headline from the left. OUT NOW appears at 3 and is gone at 7, where the way back begins. In the last second the headline and the band go out again and the picture returns to its size.

Press **All Shapes**. In the tall shapes your picture loses its sides. If the important part is cut off, press that shape, such as **9:16**, click the picture in it and drag it sideways. That changes this shape only.

**Hang it up**

1. With nothing picked, look at **In the City**: all districts are on. Leave them.
2. Press **Apply**, then **Pack and Install** in the Project view, and start the game.

Players need TweakXL.

**Try next:** a second picture. Add it, set its bar to run from `4` to `7`, and put its name directly above the first one. The first picture fades into the second.

## 3. A small video on one billboard

A short film that shows on one billboard in Little China and nowhere else.

> The ad in this place, without a video, was seen in the game. A **video** from this editor has not been yet: see [Effects and videos](effects-video.html#videos). Everything up to the last step is checked.

| You need | |
|---|---|
| An MP4, 3 to 10 seconds, wide (16:9) | H.264, the usual kind |
| RAD Video Tools, free | [What you need for an MP4](effects-video.html#what-you-need-for-an-mp4) |
| REDbridge 0.25.0 or later | **REDcode: Update REDbridge** |
| TweakXL and ArchiveXL in your game | [Getting the frameworks](../edgedeck/frameworks.html#getting-the-frameworks) |

**Pick the billboard**

1. With your project open, press `Ctrl+Shift+P`, type `Search Game Files` and pick **REDcode: Search Game Files...**.
2. Type `exterior_-22_20_0_0.streamingsector` and press Enter on it. Press **3D** in the tab that opens.
3. In the box at the bottom, type `poor_digital_billboard_g` and press Enter. Two billboards are selected.
4. Click one of them. In its panel, in the row **Links**, press **Show My Ad**.
5. Pick **New Ad** if REDcode asks, type `Only Here` and press Enter.

**You should see** the Ad Editor with an empty 16:9 ad. At the right, under **On This Screen**, is "16:9 at -1405, 1311, 16" or its neighbor "16:9 at -1408, 1318, 16". No district is ticked.

**Make the ad**

1. Press **Video** under the picture and choose your MP4. In an empty ad it also sets the length.
2. If it does not fill the screen, press **Fill Screen** at the right.
3. With the video picked and the time marker at `0s`, press **Add Move**, then **Wipe In**.
4. Press **Text**. Set **Words** `ONLY HERE`, **Font** Orbitron, **Style** Black, **Size** `70`, **Color** `#ffe14d`, **Down** `490`.
5. Press **Add Move**, then **Slide In from Right**.
6. Press `Space`.

**You should see** your film uncovered from the left, and the words come in from the right.

**Into the game**

1. Press **Apply**. A notification shows how far the video is. The first time takes longer than later ones.
2. Close the game if it runs. Press **Pack and Install** in the Project view, and start the game.
3. Go to the billboard in Little China. In the sector's 3D view you see what stands around it. **Show**, beside the screen under **On This Screen**, takes you back there.

**You should see** your ad on that billboard, and the game's ads on the one beside it. Does the video play? Tell us on [Discord]({{ site.discord }}), whichever way it goes.

Players need TweakXL and ArchiveXL. There is a text for your mod's page under [What to tell your players](where.html#what-to-tell-your-players).
