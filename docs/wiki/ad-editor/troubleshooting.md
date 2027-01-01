---
title: Ad Editor troubleshooting
nav_title: Troubleshooting
section: REDcode Ad Editor
order: 9
description: "REDcode's Ad Editor does not do what you expect: an ad that does not show in Cyberpunk 2077, messages from Apply, videos, screens near V, and how to take an ad out of the game again."
reviewed: 2027-01-01
---

# Trouble<span class="y">shooting</span>

What you see, why, and what to do.

| On this page | |
|---|---|
| [The ad does not show](#the-ad-does-not-show) | Work through it from the top |
| [It looks different in the game](#it-looks-different-in-the-game) | |
| [Taking an ad out again](#taking-an-ad-out-again) | One ad, or all |
| [In the editor](#in-the-editor) | The list, pictures, moves |
| [When Apply refuses](#when-apply-refuses) | Each message |
| [Videos](#videos) | |
| [On This Screen](#on-this-screen) | |

## The ad does not show

1. **Is it applied?** Open the ad. The top bar must say **In the project**. If it says **Changed since Apply** or **Not applied yet**, press **Apply**.
2. **Is it in the game?** After **Apply**, press **Pack and Install** in REDcode's Project view.
3. **Was the game started after that?** Close it fully and start it again. **Pack and Play** is not enough for a new ad.
4. **Is TweakXL there?** In the game's folder there must be `red4ext/plugins/TweakXL`. For a screen under **On This Screen** also `red4ext/plugins/ArchiveXL`. After a game update, both may need an update too: [Getting the frameworks](../edgedeck/frameworks.html#getting-the-frameworks).
5. **Are you looking at the right thing?** Posters on walls, the tall light boxes on the street and the fronts of vending machines never show ads from these lists.
6. **Is it luck?** With **In the City** only, the game picks among dozens of ads for each screen. Walk on, or go to another street.

To be sure that the mod itself works, give the ad one screen of its own with [On This Screen](where.html#on-this-screen), and go there. If that one does not show either, see [My mod doesn't show in the game](../redcode/troubleshooting.html#my-mod-doesnt-show-in-the-game).

## It looks different in the game

| You see | Why, and what to do |
|---|---|
| Colors are brighter and paler | A screen glows, and the game adds its own light. Use stronger, darker colors |
| **Glitch**, **Light** or **Blur** looks different | The editor draws its own version of them. See [Effects](effects-video.html#effects) |
| Far away, a billboard shows something else | The largest ones show a still picture of the game's own beyond some distance. See [From far away](where.html#from-far-away) |
| Parts are missing at the sides of a tall screen | The picture fills the screen and loses its sides there. Press that shape in the editor and [move the picture](drawing.html#change-one-shape-by-hand) |
| A band ends before the edge of some screens | It does not reach both edges in the ad's own shape. In 16:9 set **Across** `512` and **Width** `1024`: then it reaches them in every shape |
| A letter is missing | The game's font does not have it. Take Rajdhani Cyrillic or Mgen+, or make the words a picture |

## Taking an ad out again

**One ad out of the game, but kept in the project:**

1. In the Ad Editor, click the ad under **Yours**.
2. Press **Take Out** in the top bar, and say yes.

   **You should see** **Not applied yet** in the top bar.

3. Press **Pack and Install** in the Project view, and start the game anew. The game's own ads are back.

**An ad you do not want any more:** press **Delete** in the top bar instead. It takes the files out, and moves the ad to the recycle bin. Its pictures and videos stay in `source/raw/ads`, since another ad may use them.

**The whole mod:** press **Uninstall** in the **...** menu of the Project view. Your project stays as it is.

Files of an ad that you changed by hand after **Apply** are kept, and REDcode names them. Delete them yourself if you don't want them.

## In the editor

| You see | What to do |
|---|---|
| The list stays empty, or a message that REDbridge is not running | REDbridge is the program that reads the game's files. Run **REDcode: Restart REDbridge** |
| "REDcode does not know the game's folder." | Run **REDcode: Set Game Folder** |
| "Open a project to make ads of your own." | Press **New Project**, or open the folder of one you have |
| A dropped picture opens in a tab of its own | VS Code took it. Hold `Shift` while you let go of it |
| A picture is refused | It must be PNG, JPG, TGA, DDS, BMP or TIFF, and at most 8192 pixels each way. Save it anew in a drawing program |
| A layer went behind another | Drag its name up in the list beside the timeline |
| Dragging a layer does not change its clip | That is so while **Record** is off: the whole layer moves. Pick the clip first, or switch **Record** on |
| The picture jumps at the end of the round | **Loop** is `0`, or a layer's bar ends with the ad but does not start with it. See [The length and the loop](timeline.html#the-length-and-the-loop) |
| A change in 16:9 does not show in 9:16 | The layer was placed by hand there, or the shape has its own time. Press **9:16**, then **Follow** for the place, or untick **Own Time in 9:16** |
| A light does not show | The layer is white. Give it a color |
| **Edit a Copy** is grey | Hold the mouse over it: no project is open, or the ad's screen has a shape of its own |
| A message that an ad "is from another version of REDcode" | The ad was made with a newer REDcode. Update REDcode |

## When Apply refuses

| The message | What to do |
|---|---|
| "shows nowhere. Pick a district under In the City, one of the game's ads under Instead of, or a screen under On This Screen." | Do one of the three: [Where your ad shows](where.html) |
| "has nothing in it." | Add a layer, or show a hidden one |
| A picture or video "is not in the project's source/raw/ads any more. Choose it again." | The file was moved or deleted. Pick the layer and press **Replace** |
| A question whether to replace files | Files with these names are in the project that the Ad Editor did not write, or that were changed since. Look at them first. **Replace** writes over them |
| "On This Screen needs REDbridge 0.25.0 or later" | Run **REDcode: Update REDbridge** |

## Videos

| You see | What to do |
|---|---|
| **Get RAD Video Tools** at the right | The program is not on this PC, or not where REDcode looks. Install it, or press **Open Setting** and give the path of `radvideo64.exe` |
| A dark card: "A Bink video. It plays in the game" | Normal for a `.bk2`. The editor cannot play that kind |
| A dark card: "This page cannot play its kind. RAD Video Tools may still take it" | The MP4 is of a kind VS Code cannot play. It may still work. To see it, save it as H.264 |
| "is neither a Bink video (.bk2) nor an MP4 that REDcode can read." | Save the film as an MP4 (H.264) |
| "is longer than ten minutes." | Cut it. For a billboard, 3 to 10 seconds are best |
| "is large. Add it with Video instead" | Press the **Video** button and choose the file, instead of dropping it |
| No sound | Ads have none |

## On This Screen

| You see | What to do |
|---|---|
| "The game did not say where V is." | Start the game with [REDnode](../rednode/), load a save, and press **Pick a Screen** again. Or pick the screen in [a sector's 3D view](where.html#from-a-sectors-3d-view) |
| "There is no ad screen near V" | Go nearer: the list goes out to 80 metres. Without the world index only the piece of the city V stands in is searched. Run **REDcode: Build World Index** |
| The screen shows the game's ads still | Is ArchiveXL there? Does another mod change the same screen or replace that piece of the city? |
| The top bar says "Game updated" | The game was updated since your last **Apply**, and the files hold a copy of the game's older screen. Press **Apply**, then pack and install again |
| A screen "is not in the game any more." | A game update changed it. Press **Remove** beside it, and pick it again |

Something else? [REDcode's log](../redcode/troubleshooting.html#start-with-the-log) often says more, and we are on [Discord]({{ site.discord }}).
