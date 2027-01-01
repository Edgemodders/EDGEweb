---
title: Cards and notices
section: REDcode Startup Editor
order: 3
description: "Make a card for the start of Cyberpunk 2077 in the Startup Editor: a notice in five minutes, pictures, texts, boxes and gradients, moves on the timeline, lengths and fades, and what a card does not have that an ad has."
reviewed: 2027-01-01
---

# Cards and <span class="y">notices</span>

A **card** is a picture you build in the editor, as large as the screen: your team's name, credits, a warning. It is made of **layers**, one over the other, and each layer can move. A **notice** is a card that begins with two texts, so you only type.

| On this page | |
|---|---|
| [A notice in five minutes](#a-notice-in-five-minutes) | Type two texts |
| [The parts of the screen](#the-parts-of-the-screen) | Picture, layers, timeline, settings |
| [Add a layer](#add-a-layer) | Picture, text, box, gradient |
| [Place a layer](#place-a-layer) | By dragging, or by numbers |
| [Make it move](#make-it-move) | Slide, fade, wipe and the rest |
| [Time](#time) | How long, and when each layer shows |
| [A card and an ad](#a-card-and-an-ad) | What is different |

## A notice in five minutes

1. In the list at the left, click the name of the row the notice should follow, for example **Logos**.
2. Click **Add Notice**, under the list.
3. The heading is marked in the settings at the right. Type `THANK YOU FOR PLAYING`.
4. In the picture, click the second text. In **Words**, at the right, type two or three lines. Enter begins a new line.
5. Click the empty black of the picture. The settings now show the whole **Card**.
6. Type `8` into **Length** and press Enter.
7. If you want another color, click the box at **Background** and pick one.

**You should see** the notice in the picture in the game's own letters, and a row **Notice** with `8 s` in the list. Click **Play** above the timeline to see it come and go: both texts fade in and out in half a second.

Click **Apply** at the top right when it is good.

{% include shot.html caption="A notice" src="/assets/shots/startup-editor/notice.webp" alt="A notice in the Startup Editor: a heading and two lines in white on black, two tracks on the timeline under it, and the settings of the heading at the right." shows="The Startup Editor with a Notice row picked: THANK YOU FOR PLAYING and two smaller lines in white on black, the two tracks on the timeline, and the heading's settings at the right with Words, Font, Style and Size." %}

## The parts of the screen

| Where | What |
|---|---|
| The picture | The card at the moment the yellow line of the timeline is at. Click a layer to pick it, drag it to move it |
| **Add**, under the picture | **Picture**, **Text**, **Box** and **Gradient** |
| The timeline | One track for each layer. The top one is in front. The tick hides a layer, in the game too |
| The settings at the right | Of the picked layer, or of the picked clip on the timeline, or of the whole card when nothing is picked |

Press `Esc` to go from a clip to its layer, and from a layer to the whole card.

## Add a layer

| Button | What you get | Its own settings |
|---|---|---|
| **Picture** | One or more pictures from your PC: PNG, JPG, TGA, DDS, BMP or TIFF, at most 8,192 pixels each way. It comes in at the middle | **Replace**, **Fill Screen**, **Own Size**, **Name**, **Tint** |
| **Text** | `TEXT`, in large letters | **Words**, **Font**, **Style**, **Size**, **Left**, **Center**, **Right**, **Color** |
| **Box** | A yellow rectangle. Made thin, it is a line | **Name**, **Color** |
| **Gradient** | One color running into another, over the whole card, behind the rest | **Name**, **From**, **To**, **Angle**, **Fill Screen** |

Every layer also has **Opacity**, its **Place** and its **Time**, and the buttons **Duplicate** and **Delete Layer**.

- **Fill Screen** makes a picture as large as the screen. What does not fit is cut off.
- **Own Size** shows one pixel of the picture as one pixel of a 4K screen (3840 x 2160). A picture that is drawn larger than that gets soft. For a picture over the whole screen, 3840 x 2160 is best and 1920 x 1080 is good on most screens.
- A picture with see-through parts (a PNG) keeps them.
- Add pictures with the **Picture** button, or drag one from Windows Explorer onto the page while the card is picked, hold `Shift` and let go.

**Fonts.** A text uses one of the game's own fonts: Rajdhani, Orbitron, Industry, Blender, Arame, Digital Readout, Arial, Rajdhani Cyrillic or Mgen+ (Japanese). A letter that the font does not have shows here in another font, and may be missing in the game. For Cyrillic pick **Rajdhani Cyrillic**, for Japanese **Mgen+ (Japanese)**. Your texts are not translated: every player sees what you typed.

## Place a layer

Drag a layer in the picture. Drag a corner to size it: pictures and texts keep their form, and a picture is free to stretch while you hold `Shift`. Drag the round handle over it to turn it. Layers snap to the middle, the edges and each other; hold `Ctrl` to stop that.

For exact places, type into the numbers under **Place**. A card is **1024 wide and 576 high** for these numbers, on every screen.

| Box | Means | The middle of the card |
|---|---|---|
| **Across** | The layer's middle, from the left edge | `512` |
| **Down** | The layer's middle, from the top | `288` |
| **Width**, **Height** | Its size. A text and a picture keep their form: type one, and the other follows. A text's letters grow with it. Boxes and gradients take any size | The whole card is `1024` by `576` |
| **Turn** | In degrees | `0` is upright |

The line "Larger than the screen: its ends are cut off." means a text is too wide. Make **Size** smaller, or begin a new line in **Words**.

## Make it move

1. Click a layer, in the picture or by its name beside the timeline.
2. Click **Add Move**, above the timeline.
3. Pick one, for example **Slide In from Left**.
4. Click **Play** above the timeline.

**You should see** the layer come in from the left during the first second. On its track there is a **clip**, a small bar with the move's name. Drag the clip to another time, or drag its ends to make it faster or slower.

| You want a layer to | Pick |
|---|---|
| Come in from a side, or leave | **Slide In from Left** (or **Right**, **Top**, **Bottom**), **Slide Out to Left** and the others |
| Appear as if a blind opens | **Wipe In**, **Wipe Out** |
| Move, grow or turn while it shows | **Slide**, **Grow**, **Turn**, **Slant** |
| Get fainter, or change its color | **Fade**, **Color** |
| Flicker like a broken screen | **Glitch** |
| Get a band of light over it, or go out of focus | **Light**, **Blur** |

With **Record** on, you set the moment on the timeline and move the layer in the picture, and the editor makes the clip.

The timeline is the Ad Editor's. Its manual has every part of it: [The timeline](../ad-editor/timeline.html). The [Ad Editor's pages](../ad-editor/) also say more about layers.

## Time

**The whole card.** Click the empty picture, or press `Esc` until the settings say **Card**. Type a number into **Length**: from 0.5 to 120 seconds. Layers that lasted to the end of the card last to its new end.

**One layer.** Under **Time** in its settings:

| Box | Means |
|---|---|
| **From** | When it comes, in seconds |
| **Until** | When it is gone |
| **Fade In**, **Fade Out** | How long it takes to come and to go |

How long is long enough? Read the text aloud once, slowly, and add one second. A name needs 3 to 4 seconds and a short notice 6 to 8.

## A card and an ad

A card is made with the Ad Editor's picture and timeline. Where that manual and your screen differ, this is why:

| | A card of the start | An ad |
|---|---|---|
| Shape | The screen's, 16:9, and no other | Nine shapes |
| At its end | It stops, and the next row begins. There is no **Loop** | It begins again |
| Videos | Not on a card. A video is a row of its own in the list | A layer |
| Where it shows | At its place in the list. **Up**, **Down** and **Remove** are in the card's settings | On billboards in the city |
| Undo | One history with the whole list | Each ad has its own |
| Apply | One button for the whole start | For each ad |
