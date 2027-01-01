---
title: Copy one of the game's ads
nav_title: Copy a game ad
section: REDcode Ad Editor
order: 5
description: "Edit a Copy in REDcode's Ad Editor: make one of Cyberpunk 2077's own ads into layers and clips you can change, what comes along, what does not, and a walk-through."
reviewed: 2027-01-01
---

# Copy a <span class="y">game ad</span>

**Edit a Copy** takes one of the game's ads apart into layers and clips, in your own project. Change a logo, swap the picture, add a line, and the rest still moves as the game's artists made it. The game's own ad is not touched.

It is also the best way to learn. Copy an ad you like, and look at how it is made.

| On this page | |
|---|---|
| [Find an ad](#find-an-ad) | The list, its filter, the shapes |
| [Make the copy](#make-the-copy) | A walk-through |
| [Change it](#change-it) | What to do with 60 tracks |
| [What comes along](#what-comes-along) | |
| [What does not](#what-does-not) | And which ads cannot be copied |

## Find an ad

The list **The game's ads** at the left has 303 of them. Type into **Filter** at the top left to narrow it: every word you type must be in the name. `combatcab animated` finds the moving taxi ads.

Many ads are there twice, still and moving. The moving one has **Animated** in its name.

Click one, and it plays. The buttons above it are its shapes. Under it are **Pause**, a slider for the time, in how many of the game's lists the ad is, and **Open File**, which opens the ad's file in REDcode. The arrow keys go through the list.

Some of the game's ads show naked people. The list has them all, as the game does.

## Make the copy

You need an open project. This walk-through copies an ad for All Foods.

1. Press `Ctrl+Shift+P`, type `Open Ad Editor` and press Enter.
2. Type `all foods 2` into **Filter** and click **All Foods 2 Animated**.
3. Above the picture, press **16:9**. The shape you look at last becomes the copy's own shape.
4. In the bar at the top, press **Edit a Copy**.
5. Type `My Foods` and press Enter.

**You should see**, after a few seconds, **My Foods** under **Yours**, open, with a timeline of 11 tracks and **50 More** under their names. Press `Space`: it plays like the game's.

Now put your own line on it:

1. Press **Text** under the picture. Set **Words** to `NOW WITH REAL FOOD`, **Size** to `44` and **Color** to `#ffffff`.
2. Drag it where there is room.
3. Press **Add Move**, then **Slide In from Right**.
4. Press **All Shapes** and look where your line stands in each. Put it right in the ones where it covers something: [Change one shape by hand](drawing.html#change-one-shape-by-hand).
5. Press **Apply** at the top right. Then [pack and install](quickstart.html#6-apply-pack-and-install).

{% include shot.html caption="A copy of a game ad with its own line" src="/assets/shots/ad-editor/copy.webp" alt="The Ad Editor with My Foods, a copy of All Foods 2 Animated, its own text picked, and the many small clips of the game's ad in the timeline." shows="My Foods, the copy of All Foods 2 Animated, open in 16:9 with the added text NOW WITH REAL FOOD picked; the timeline with the game's tracks and their many small clips, 50 More under the names; at the left My Foods under Yours." %}

**Where the copy shows.** It takes the place of the ad it was made from: **All Foods 2 Animated** stands under **Instead of**, and no district is ticked. So you meet it wherever that ad hangs. The still one, **All Foods 2**, is another ad and stays the game's. To replace it too, press **Choose Ads** and tick it. If another ad of your project has the place already, the copy joins all districts instead.

## Change it

The game's moving ads have many layers and many small clips. 120 clips is usual, and the largest has nearly 3,000. Some ways to find your way:

- **Click in the picture.** The layer you hit is picked, and so is its track.
- **Untick** the box beside a track's name to see what it was. Tick it again, or press `Ctrl+Z`.
- **Replace** at the right puts your own picture in the place of the game's. It keeps the place, the width and all moves. This is the quickest way to your own brand on a professional ad.
- **Zoom** into the timeline with `Ctrl` and the wheel. A clip too narrow for its name shows a small sign for its kind.
- Drag a whole layer in the picture with no clip picked: its moves go along.

**Each shape runs by itself.** The game stages many ads anew for each shape, with other lengths and other figures. In the copy such a shape has [its own time](timeline.html#a-shape-with-its-own-time). If you change a clip in 16:9, look whether 9:16 needs it too: a line at the right names the shapes that will not follow. A change of a picture, a color or a word shows in all of them.

## What comes along

| In the game's ad | In your copy |
|---|---|
| Each thing it draws | A layer, with the name from the game's file |
| Pictures | Cut out of the game's sheets into your project's `source/raw/ads`, as PNG files you can also change in a drawing program |
| Real texts | Texts. Few ads have any: most words in them are pictures |
| Boxes and plain gradients | Boxes and gradients |
| Circles, frames, drawn shapes, gradients that fade away | Pictures of them |
| Slides, grows, turns, slants, fades, colors and effects | Clips |
| Every shape the ad has | The same shapes, each with its own places |

Nearly all copies play like the game's ad to within a few pixels. In a fast move the difference can be larger for a moment.

## What does not

A message names what is missing, after "Not as in the game:". It can be:

| The message says | Meaning |
|---|---|
| the film | The ad shows a video. Add one of your own with **Video** |
| a mask that moves over a part: the copy is cut as it is at rest | A moving cut-out. The part is cut as it stands when nothing moves |
| a second wipe that moves over the same part | A layer can have one wipe that moves. Wipes that stand still are cut into the picture |
| a wipe over several slanted parts | One moving line that uncovers parts lying at an angle. They show whole in the copy |
| a light that passes over several parts at once, a glow, a change of colors over a part | Effects the editor has no clip for |
| the font of a text | The text uses a font the editor does not offer |

**Which ads can be copied.** 215 of the 303. The others are for screens with a shape of their own, such as vending machines. For those, **Edit a Copy** is grey, and its tooltip says why.
