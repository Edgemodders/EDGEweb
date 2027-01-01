---
title: REDcode Ad Editor
nav_title: Overview
section: REDcode Ad Editor
order: 0
description: "REDcode's Ad Editor: make your own ads for Cyberpunk 2077's billboards and screens from pictures, texts, boxes, gradients and videos, move them on a timeline, and hang them in the city. What it is, what it needs, what players need, and where to start."
reviewed: 2027-01-01
---

# Ad <span class="y">Editor</span>

The Ad Editor makes ads for the billboards and screens of Night City. You lay pictures, texts and colors over each other, let them move on a timeline, and choose where in the city the ad shows. REDcode then writes the files the game needs into your project. You don't need to code, and no other drawing program is needed.

**New here?** Read this page, then do the [Quickstart](quickstart.html). It takes you from an empty project to your own ad in Kabuki in 10 to 15 minutes.

{% include shot.html caption="The Ad Editor" src="/assets/shots/ad-editor/overview.webp" alt="The Ad Editor tab: the list of ads at the left, a noodle ad in the middle with the shape buttons above it, the timeline below it, and the settings at the right." shows="The whole Ad Editor tab with an own ad open: at the left Yours with two ads and The game's ads below; in the middle the ad in 16:9 with one text picked (yellow frame and handles), the shape buttons above, the Add row and a timeline with four tracks and several clips below; at the right the settings of the picked text. The bar at the top reads In the project." %}

## What it is for

An **ad** in Cyberpunk 2077 is a flat drawing with layers, and most of them move. The game has hundreds of them, and about 30,000 screens in the city that show them. One ad holds a drawing for each **shape** of screen, up to nine: wide, square, tall and so on.

With the Ad Editor you can:

- **make a new ad** from your own pictures, the game's fonts, boxes, gradients and videos, and let it join the game's ads in the districts you pick;
- **let it move**: slide, grow, turn, fade, change color, and the effects **Wipe**, **Glitch**, **Light** and **Blur**;
- **draw one shape only**: REDcode lays the other eight out from it, and you change what you want by hand;
- **take the place of the game's ads** you choose, everywhere they hang;
- **give one single screen an ad of its own**, such as the sign over your mod's shop;
- **look at the game's ads**, playing, in every shape they have, and make a copy of one to change.

## Why you might want it

| If you... | The Ad Editor gives you |
|---|---|
| Made a mod with a shop, a brand or a band | Billboards for it, in the districts where it belongs |
| Build a place with [EDGEbuilder](../edgebuilder/) | A nearby screen that always shows your ad |
| Want the city to feel new | Your own ads beside the game's, or in place of the ones you have seen too often |
| Have a picture and nothing else | A finished ad in a few minutes |
| Know video editors | A timeline that works as you expect, with bars, clips and a time marker |

## What you need

| | |
|---|---|
| REDcode, set up with the game's folder | [Install and set up REDcode](../redcode/install.html) |
| A project, the folder your mod lives in | [Make a new project](../redcode/projects.html#make-a-new-project). Without one you can look at the game's ads, but not make your own |
| [TweakXL](../glossary.html#game-and-modding-terms) in your game, to see the ad there | A free framework. [Getting the frameworks](../edgedeck/frameworks.html#getting-the-frameworks) |
| Only for [On This Screen](where.html#on-this-screen) | [ArchiveXL](../glossary.html#game-and-modding-terms) in your game, and REDbridge 0.25.0 or later (**REDcode: Update REDbridge**) |
| Only for an MP4 in an ad | RAD Video Tools, a free program from another company. See [Effects and videos](effects-video.html#what-you-need-for-an-mp4) |

## What players need

| Where your ad shows | Your players need |
|---|---|
| [In the City](where.html#in-the-city) | TweakXL |
| [Instead of](where.html#instead-of) one of the game's ads | TweakXL |
| [On This Screen](where.html#on-this-screen) | TweakXL and ArchiveXL |

TweakXL and ArchiveXL themselves need RED4ext. Players do not need REDcode, REDnode or RAD Video Tools. [Where your ad shows](where.html#what-to-tell-your-players) has a text you can paste on your mod's page.

## A tour of the screen

Open it: press `Ctrl+Shift+P`, type `Open Ad Editor` and press Enter. The full name is **REDcode: Open Ad Editor**. The first time it reads the game's ads, which takes up to half a minute. After that the list is there at once, until the game is updated.

| Part | What is there |
|---|---|
| The left column | **Filter** at the top narrows both lists below it. **Yours** has the ads of the open project, with **New Ad** beside it. **The game's ads** has the game's own 303, each with a small picture |
| The bar at the top, with your own ad open | The ad's name, how it stands (such as **Not applied yet** or **In the project**), **Delete**, **Take Out** and **Apply** |
| The bar at the top, with one of the game's ads open | Its name and **Edit a Copy** |
| Above the picture | A button for each shape, and **All Shapes** |
| The picture | The ad at the time marker. Click a thing to pick it, drag it to move it |
| Under the picture | **Add**: **Picture**, **Video**, **Text**, **Box**, **Gradient** |
| The timeline | One track for each layer, with **Play**, **Add Move**, **Delete Clip**, **Record** and **Fit** above them |
| The right column | The settings of what is picked: a clip, a layer, or, with nothing picked, the whole ad and where it shows |

Changes are kept by themselves, a moment after you make them. **Apply** is the step that makes the game's files from your ad.

## Which page to read

| Page | |
|---|---|
| [Quickstart](quickstart.html) | One ad, from nothing to a screen in Kabuki |
| [Drawing](drawing.html) | Layers, pictures, texts and fonts, boxes, gradients, and the nine shapes |
| [The timeline](timeline.html) | Moves, **Record**, fades, the loop, a shape's own time |
| [Effects and videos](effects-video.html) | Wipe, Glitch, Light, Blur, and an MP4 in an ad |
| [Copy one of the game's ads](copy.html) | **Edit a Copy**, what comes along and what does not |
| [Where your ad shows](where.html) | Districts, in place of the game's ads, one screen, and what is seen from far away |
| [Examples](examples.html) | A neon sign, a poster, a video on one billboard, each with the values to type |
| [Reference](reference.html) | Keys, buttons, limits, the files it writes |
| [Troubleshooting](troubleshooting.html) | What you see, why, and what to do. Also how to take an ad out again |

## What it cannot do

- **Sound.** An ad has none, and a video loses its own.
- **Printed things.** Posters on walls, the tall street light boxes and the fronts of nearly all vending machines are not from the game's list of ads. They are pictures on 3D models: [EDGEmat](../edgemat/) is the tool for those.
- **Screens with a shape of their own**, such as the few vending machines with a screen. An ad has the nine shapes only.
- **Fonts from your PC.** Texts use nine of the game's fonts. For another font, make the words into a picture in a drawing program and add that.
- **Choosing which ad of a list a screen shows.** The game does that. To be certain of one screen, use [On This Screen](where.html#on-this-screen).
- **The view from very far away.** The game shows a still picture of its own there. See [From far away](where.html#from-far-away).

## What has been tried in the game

Ads of this kind were seen in the game (version 2.51): in the districts, in place of one of the game's ads, and alone on a billboard, a street sign and a street stand, moving as made. **A video in your own ad has not yet been seen on a billboard**: the editor and the files it writes were checked, the game was not. The editor's pictures of **Glitch**, **Light** and **Blur** are REDcode's own drawing of them, so they look a little different in the game.
