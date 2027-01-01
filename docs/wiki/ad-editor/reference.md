---
title: Ad Editor reference
nav_title: Reference
section: REDcode Ad Editor
order: 8
description: "Reference for REDcode's Ad Editor: the nine shapes and their sizes, every key, what each button does, the limits, the words in the top bar, and every file it writes into a project."
reviewed: 2027-01-01
---

# <span class="y">Reference</span>

Everything in tables, for looking things up.

| On this page | |
|---|---|
| [The shapes and their sizes](#the-shapes-and-their-sizes) | |
| [Keys](#keys) | |
| [The words in the top bar](#the-words-in-the-top-bar) | What **Not applied yet** and the others mean |
| [Limits](#limits) | |
| [Commands and settings](#commands-and-settings) | |
| [Files](#files) | What it writes, and where |

## The shapes and their sizes

In the ad's own pixels. The middle is half of each.

| Shape | Across | Down | | Shape | Across | Down |
|---|---|---|---|---|---|---|
| **16:9** | 1024 | 576 | | **9:16** | 576 | 1024 |
| **4:3** | 1024 | 768 | | **3:4** | 768 | 1024 |
| **21:9** | 1024 | 439 | | **9:21** | 439 | 1024 |
| **3.3:1** | 1024 | 310 | | **1:3.3** | 310 | 1024 |
| **1:1** | 1024 | 1024 | | | | |

Pictures go into the game at up to twice the size they are drawn at. So a picture that fills 16:9 is best 1920 x 1080 or a little larger.

## Keys

**Everywhere in your own ad**

| Key | What it does |
|---|---|
| `Space` | Play, pause |
| `Ctrl+Z` | Undo, up to 300 steps back. Opening another ad forgets them |
| `Ctrl+Y` or `Ctrl+Shift+Z` | Redo |
| `Ctrl+C`, `Ctrl+V` | Copy and paste. With a clip picked, the clip: it lands at the time marker on the picked layer. Else the layer, also into another ad |
| `Ctrl+D` | A second one of the picked layer |
| `Delete` | Deletes the picked clip, or the layer if no clip is picked |
| `Alt+Up`, `Alt+Down` | The picked layer forward or back |
| Arrow keys | Move the picked layer by one pixel. With `Shift`, by ten |
| `Esc` | One step back: from the clip to its layer, from the layer to the ad |
| Enter | In a value box: takes the value and leaves the box |

**While you drag in the picture**

| Hold | What it does |
|---|---|
| `Ctrl` | Nothing snaps |
| `Shift` | Moving: straight across or down. Turning: steps of 15 degrees. Sizing: a picture or video out of form, a box in form |

**After a click in the timeline**

| Key | What it does |
|---|---|
| `Left`, `Right` | The time marker by 0.05 seconds. With `Shift`, by half a second |
| `Home`, `End` | To the start or the end |
| `Alt`, held in a drag | Nothing snaps |
| Wheel | Scrolls the tracks, or the time when all tracks fit |
| `Shift` and the wheel | Scrolls the time |
| `Ctrl` and the wheel | Zooms |

**With one of the game's ads open:** `Space` plays and pauses, and the up and down arrows go through the list.

## The words in the top bar

| It says | Meaning |
|---|---|
| **Empty** | The ad has no layer yet |
| **Shows nowhere yet** | No district, no game ad and no screen is chosen. **Apply** would refuse |
| **Not applied yet** | The game's files have not been made from it |
| **In the project** | The files are there and up to date. They reach the game with [Pack and Install](../redcode/pack-install.html) |
| **Changed since Apply** | You changed the ad afterwards. Press **Apply** again |
| **Game updated** | The game was updated since, and the ad has a screen under **On This Screen**. Press **Apply** again |
| **Making** | It is writing the files |

| Button | What it does |
|---|---|
| **Apply** | Makes the game's files in your project |
| **Take Out** | Removes those files again. The ad itself stays |
| **Delete** | Takes the ad out and moves it to the recycle bin |
| **Edit a Copy** | With one of the game's ads open: makes a copy in your project |

## Limits

| What | Limit |
|---|---|
| Length of an ad | 0.5 to 120 seconds |
| **Loop** | At most half the length |
| Pictures | PNG, JPG, TGA, DDS, BMP, TIFF. Up to 8192 pixels each way |
| All pictures of one ad together | They share one sheet of at most 4096 pixels each way. If they do not fit, all are made smaller together |
| Videos | MP4, M4V or `.bk2`, up to ten minutes. At most 1920 pixels on the long side in the game |
| A video dropped onto the page | Up to 1 GB. Use the **Video** button for a larger one |
| Layers in an ad | 400 |
| Clips on a layer | 400 |
| A text | 2,000 characters |
| Screens near V in **Pick a Screen** | Within 80 metres |

## Commands and settings

| Press `Ctrl+Shift+P` and type | |
|---|---|
| `Open Ad Editor` | **REDcode: Open Ad Editor** |
| `Build World Index` | **REDcode: Build World Index**, for a complete list in **Pick a Screen** |
| `Update REDbridge` | **REDcode: Update REDbridge**, when **On This Screen** asks for a newer one |

| Setting | What it is for |
|---|---|
| `redcode.radVideoToolsPath` | The full path of `radvideo64.exe`, if RAD Video Tools is not in its usual folder. Empty: REDcode looks there itself |

## Files

All in your project's folder. `<mod>` is the project's name in small letters, and `<ad>` is made from the name you first gave the ad.

**Yours, the source of the ad:**

| File | What it is |
|---|---|
| `source/ads/<ad>.redcode-ad.json` | The ad: layers, clips, where it shows. Keep it, and add it to version control if you use that |
| `source/raw/ads/` | Your pictures and videos, as you gave them |

**Made by Apply, for the game:**

| File | What it is |
|---|---|
| `source/archive/<mod>/ads/<ad>.inkwidget` | The drawing, one for each shape |
| `source/archive/<mod>/ads/<ad>.inkanim` | The moves. Only if there are any |
| `source/archive/<mod>/ads/<ad>.inkatlas` and its `.xbm` files | The pictures. Only if there are any |
| `source/archive/<mod>/ads/<ad>/<video>.bk2` | A video |
| `source/resources/r6/tweaks/<mod>/ad_<ad>.yaml` | Tells the game about the ad: its lists, and what it takes the place of. TweakXL reads it |
| `source/archive/<mod>/ads/<ad>.streamingsector`, `.streamingblock` | The copy of the screen. Only with **On This Screen** |
| `source/resources/archive/pc/mod/<mod>_ad_<ad>.archive.xl` | Takes the game's own screen out. ArchiveXL reads it. Only with **On This Screen** |

Do not change the second group by hand: the next **Apply** writes them anew. If you did, or if a file of that name is there already, **Apply** asks before it writes over it.

None of these replaces a file of the game.
