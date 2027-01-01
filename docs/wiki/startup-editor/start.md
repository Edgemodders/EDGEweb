---
title: What plays before the menu
nav_title: Before the menu
section: REDcode Startup Editor
order: 2
description: "The Startup Editor's list: play or skip the game's logos, warning and trailer, add your own videos, cards and notices, put them in order, see how long it all takes, play it in the preview, and apply it."
reviewed: 2027-01-01
---

# Before the <span class="y">menu</span>

This page is about the list **Plays before the main menu**, at the left of the Startup Editor. It holds the game's three parts and everything you add, in the order it plays.

Open the editor first: press `Ctrl+Shift+P`, type `Open Startup Editor` and press Enter.

| On this page | |
|---|---|
| [The game's three parts](#the-games-three-parts) | What they are, and skipping them |
| [Add something of your own](#add-something-of-your-own) | Video, card, notice |
| [The order](#the-order) | Moving rows, and where a row should stand |
| [Play it in the preview](#play-it-in-the-preview) | One row, or the whole start |
| [Apply](#apply) | Into the project |
| [Undo](#undo) | One history for everything |

## The game's three parts

| Row | What it is | Length |
|---|---|---|
| **Logos** | The logos of the companies that made the game | 12 or 15 seconds. Which one depends on the player's graphics card and shop |
| **Warning** | The game's health warning about flashing lights, in the player's language | 9 seconds |
| **Trailer** | The game's trailer with the radio host | 57 seconds. The game may not play it at every start |

To skip one or play it again, click the button at the right end of its row. It says **Plays** or **Skipped**. In a new list all three are skipped.

The three keep their order, and you cannot remove them from the list.

**Think before you skip the warning.** It is there for people whom flashing lights can make ill. If your own mod flashes, play the warning or [write one of your own](examples.html#example-2-a-warning-of-your-own).

After the last of these parts the game shows **Press any key**, whatever your list says.

## Add something of your own

The three buttons under the list:

| Button | Makes | Read |
|---|---|---|
| **Add Video...** | A row with a video from your PC: an MP4, or a finished Bink video (`.bk2`) | [Videos](videos.html) |
| **Add Card** | An empty card, 5 seconds long. You put pictures, texts and colors on it | [Cards](cards.html) |
| **Add Notice** | A card with a heading and a second text to type over | [Notices](cards.html#a-notice-in-five-minutes) |

A new row comes **under the picked one** and is picked itself. So pick the row it should follow first, by a click on its name. When a row under **Main menu** is picked, the new row comes first in the list.

A new row plays. To leave it out for now, click its **Plays** button, so that it says **Skipped**: the row and its work stay in the editor, and it is not in the game.

To take a row out, pick it and click **Remove** in its settings at the right, or press `Delete` while its name in the list is marked. `Ctrl+Z` brings it back.

For a video, the settings have a box **Name**. It is only for your list: the player does not see it. A card's name is in the card's own settings.

## The order

Your own rows can stand anywhere: before the logos, between the game's parts, or after them. There are three ways to move one:

- drag the row by its dots or its name to another place. A line shows where it goes;
- click its name in the list, then press `Alt+Up` or `Alt+Down`;
- click **Up** or **Down** in its settings at the right.

**Put your rows above Trailer.** The game does not promise to play its trailer at every start, and a row under **Trailer** belongs to it: it plays only when the trailer would. That is so also when the trailer is skipped. The settings of such a row say so.

Some useful orders:

| You want | The list, from the top |
|---|---|
| Your card in place of the logos, the rest as the game has it | Your card, **Logos** skipped, **Warning** plays, **Trailer** plays |
| Your start and nothing else | Your rows, then **Logos**, **Warning** and **Trailer**, all skipped |
| The game's start, with one notice at its end | **Logos** and **Warning** play, your notice, **Trailer** skipped |

The line under the buttons adds up the time: "Plays for about 15 s before the menu. Skips about 78 s of the game's own." Keep it short. Players see your start each time they start the game.

## Play it in the preview

**One row.** Click its name. A video or a card shows a still from its middle. The game's own parts show their name and length, since this page does not play the game's videos.

**The whole start.** Click **Play** at the top right. Everything that plays runs from the top, one after the other, and the button says **Stop** until the end. The strip under the picture shows which part is on. Click a piece of the strip to pick that row.

{% include shot.html caption="The whole start in the preview" src="/assets/shots/startup-editor/playing.webp" alt="The Startup Editor while it plays: an own video in the picture, the strip under it with Team card, team_intro and Credits, and the button Stop at the top." shows="The Startup Editor in the project team_start while the whole start plays: the modder's MP4 in the picture, the strip under it with three pieces (Team card, team_intro, Credits) and the middle one marked, and the button Stop at the top right." %}

- Videos play here without sound, as in the game.
- A `.bk2` cannot play here. It shows its name and length.
- In the game each part waits for the one before it to end, as in the preview. The start of the game's program, a black time before all this, is not in the preview.

With a card picked, a second **Play** is above its timeline. That one plays the card alone.

## Apply

**Apply**, at the top right, writes the list into your project:

1. It makes the game's kind of video from each new MP4. This can take a while: see [How long it takes](videos.html#how-long-it-takes).
2. It makes one picture sheet for each card that has pictures.
3. It writes the game's own files for the start, changed for your list.

**You should see** **In the project** at the top right.

Then [pack and install the mod](../redcode/pack-install.html) with the game closed. Use **Pack and Install**, not **Pack and Play**: the game reads its start only when it starts.

If a file of the game's start is in your project already, from another tool or changed by hand, Apply asks: "The project already has its own version of a file of the game's start. Replace it?" **Replace** writes over it. **Cancel** changes nothing.

After a change, the top right says **Not applied yet** again until the next Apply.

To take it all out, click **Back to the Game's**: see [Take it out of the project](troubleshooting.html#take-it-out-of-the-project).

## Undo

`Ctrl+Z` takes back one step and `Ctrl+Y` brings it again. One history covers the list, every card and the main menu, and the editor shows the row that the step changed. The last 300 steps are kept until you close the tab.

While the cursor is in a box you type in, `Ctrl+Z` takes back the typing in that box. Press Enter to leave the box first. In a box of several lines Enter begins a new line: click the picture instead.
