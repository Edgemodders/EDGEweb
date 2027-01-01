---
title: Drawing an ad
nav_title: Drawing
section: REDcode Ad Editor
order: 2
description: "Layers in REDcode's Ad Editor: adding pictures, texts in the game's fonts, boxes and gradients, moving, sizing and turning them, their order, and how one shape becomes all nine and is changed by hand."
reviewed: 2027-01-01
---

# <span class="y">Drawing</span>

An ad is a stack of **layers**: pictures, texts, boxes, gradients and videos, one over the other. This page is about what they are and where they stand. How they move is on [The timeline](timeline.html). Videos are on [Effects and videos](effects-video.html#videos).

| On this page | |
|---|---|
| [Add a layer](#add-a-layer) | And which one is in front |
| [Move, size and turn](#move-size-and-turn) | With the mouse, the keys or numbers |
| [Pictures](#pictures) | Sizes, see-through ones, Fill Screen |
| [Texts](#texts) | The game's fonts |
| [Boxes and gradients](#boxes-and-gradients) | |
| [The whole ad](#the-whole-ad) | Name, background, lamps |
| [The nine shapes](#the-nine-shapes) | How they follow, and changing one by hand |

## Add a layer

The row under the picture begins with **Add**.

| Button | What you get |
|---|---|
| **Picture** | A window to choose one or more pictures from your PC. Each becomes a layer |
| **Video** | An MP4 or a Bink video (`.bk2`) |
| **Text** | The word TEXT in white, in the middle |
| **Box** | A yellow rectangle in the middle |
| **Gradient** | One dark color running into another, over the whole screen |

You can also drag pictures and videos from Windows Explorer onto the page. Hold `Shift` while you let go, or VS Code opens the file instead.

A new layer goes in front of the others. A gradient goes behind everything, and so does a video that fills the screen.

**The order.** The names beside the timeline are the layers, the front one on top. Drag a name up to bring it forward, or pick it and press `Alt+Up` or `Alt+Down`. Untick the box beside a name to hide the layer. A hidden layer is not in the game either.

**Copies.** `Ctrl+D` or **Duplicate** makes a second one beside the first. `Ctrl+C` and `Ctrl+V` do the same, and also carry a layer into another ad of the project. **Delete Layer**, or the `Delete` key, takes one away.

## Move, size and turn

Click a thing in the picture. It gets a yellow frame.

| Do | What happens |
|---|---|
| Drag it | It moves. Hold `Shift` to go straight across or straight down |
| Drag a corner | It gets larger or smaller. Pictures, videos and texts keep their form. For a picture or a video, hold `Shift` to pull it out of form. For a box, hold `Shift` to keep it |
| Drag a side | It gets wider or taller. Texts have corners only |
| Drag the round handle above it | It turns. Hold `Shift` for steps of 15 degrees |
| Arrow keys | One pixel. With `Shift`, ten |

While you drag, things stop at the edges and the middle of the screen and of the other layers, and a pink line shows where. Hold `Ctrl` to go past them.

The exact numbers are at the right, under **Place in 16:9**:

| Number | Means |
|---|---|
| **Across**, **Down** | The middle of the layer, from the left edge and from the top |
| **Width**, **Height** | Its size |
| **Turn** | In degrees |

An ad is measured in its own pixels. A 16:9 screen is 1024 across and 576 down, so its middle is `512` and `288`. The game draws it larger on a large screen: the numbers are for placing things, not for sharpness.

A background that fills the screen is not dragged away by the click that picks it. Click it once to pick it, then drag.

## Pictures

- **Kinds:** PNG, JPG, TGA, DDS, BMP and TIFF, at most 8192 pixels each way.
- **See-through parts** stay see-through, with clean edges. Use a PNG for a logo.
- **How large?** REDcode puts a picture into the game at up to twice the size it is drawn at. For one that fills a 16:9 screen that is 2048 pixels across, so 1920 x 1080 is a good size. More is not wrong, it is made smaller.
- The picture is **copied into your project**, into `source/raw/ads`. Your own file is not touched.

| Setting | What it does |
|---|---|
| **Replace** | Another picture in the same place, at the same width |
| **Fill Screen** | As large as the screen. What does not fit is cut off at the edges |
| **Own Size** | One pixel of the picture to one of the ad |
| **Name** | What the timeline calls it. Players never see it |
| **Tint** | Colors it. White leaves its own colors |
| **Opacity** | How solid it is |

**Fill Screen** does not change the order. Add your background picture first and the rest after it, or drag its name to the bottom of the list.

## Texts

Type into **Words** at the right. Enter starts a new line. **Left**, **Center** and **Right** say how several lines are held.

| Font | Styles | Looks like |
|---|---|---|
| Rajdhani | Regular, Medium, Semi-Bold, Bold | The game's normal text |
| Orbitron | Regular, Medium, Bold, Black | Wide and square, good for headlines |
| Industry | Demi | |
| Blender | Book, Book Italic, Bold, Bold Italic | |
| Arame | Regular, Bold | |
| Digital Readout | Regular | A digital display |
| Arial | Regular, Bold | |
| Rajdhani Cyrillic | Medium, Semi-Bold | For Russian and its neighbors |
| Mgen+ (Japanese) | Light to Heavy | For Japanese |

- The words **stay text** in the game, so they are sharp on every screen. The first time you use one, it shows up after a second or two.
- **A letter the font does not have** is drawn in the editor in another font, and may be missing in the game. Use Rajdhani Cyrillic or Mgen+ for those languages, or a picture of the words.
- **Too long?** A line under **Words** says so: "Larger than the screen in 16:9: its ends are cut off there." Make **Size** smaller or break the line.
- Sizing a text in the picture changes its **Size**.

Most words in the game's own ads are pictures. For a special logo, a PNG is the usual way.

## Boxes and gradients

A **Box** is one color: a band behind words, a line, a frame made of four thin boxes. For a line, type a small **Height** such as `8`.

A **Gradient** runs from the color **From** to the color **To**. **Angle** says where to: `0` is down, `90` is to the right. It need not fill the screen: drag its corners like a box's. **Fill Screen** makes it whole again.

Lower the **Opacity** of a dark box to let words stand out over a busy picture.

## The whole ad

Click beside the picture, or press `Esc`, so that nothing is picked. At the top of the right column:

| Setting | What it does |
|---|---|
| **Name** | The ad's name in the list. Its files keep the name it was made with |
| **Background** | The color behind all layers |
| **Lamps** | The color of the light a billboard throws on the street around it |
| **Lamps from Picture** | Takes that color from the ad |

## The nine shapes

Screens in the city have nine shapes: **16:9**, **9:16**, **1:1**, **4:3**, **3:4**, **21:9**, **9:21**, **3.3:1** and **1:3.3**. A screen shows an ad only in a shape the ad has.

You draw in one of them, the **ad's own shape**. For a new ad that is 16:9. The others **follow** it, as long as you do not change them:

| What | In another shape |
|---|---|
| A picture or video that fills the screen | Fills that one too, and loses what does not fit. It is never squeezed |
| A box or gradient that fills the screen | Is stretched to fill that one |
| Everything else | Keeps about its size, and is made smaller where it would be wider than 94% of the screen. It stays as far from the nearest edge as it was, or in the middle if it was in the middle |

Look at them with **All Shapes**. A click on one opens it.

{% include shot.html caption="All nine shapes at once" src="/assets/shots/ad-editor/all-shapes.webp" alt="All Shapes in the Ad Editor: nine small versions of one ad, from 3.3:1 to 1:3.3, each with its headline and picture." shows="The Ad Editor with All Shapes pressed for an ad with a full background picture, a headline and a band: nine small pictures with their labels, all complete. The background picture must be cropped, not squeezed, in the tall ones." %}

### Change one shape by hand

1. Press the shape above the picture, such as **9:16**.
2. Drag, size or turn a layer.

That layer now has a place of its own in this shape: "Placed by hand in this shape." The other shapes do not change. What you have not touched goes on following. **Follow** forgets the layer's own place again.

To leave a layer out of one shape, pick the layer and untick **Show in 9:16** further down at the right. A long line of small print is a good thing to leave out of **1:3.3**.

What you change in any shape besides places (words, colors, opacity, the order) changes in all of them. So does adding a layer.

**A band as wide as the screen** does not reach the edges in the other shapes, because of the 94%. Widen it by hand in those you care about: in **9:16** the screen is 576 across, so type `576` into **Width** and `288` into **Across**.

### Leave shapes out

With nothing picked, **Shapes** near the end of the right column has a tick for each. Untick one, and the ad never shows on such a screen. The ad's own shape cannot be taken off, and another cannot be made the own one later. An ad made from a screen with [Show My Ad](where.html#from-a-sectors-3d-view) has that screen's shape as its own.

Sizes of all nine are in the [Reference](reference.html#the-shapes-and-their-sizes).
