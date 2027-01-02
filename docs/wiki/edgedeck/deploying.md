---
title: Deploying and undo
section: EDGEdeck
order: 5
description: "What EDGEdeck's Deploy does, why the game must be closed, one deploy at a time, Run game, deploying one mod, hardlinks and copies, files changed outside EDGEdeck, files not from EDGEdeck, deploy reports and Undo deploy."
reviewed: 2027-01-01
---

# Deploying and <span class="y">undo</span>

**Deploy** is the one EDGEdeck word worth learning. Ticking and unticking mods only changes your list. Deploy makes the game folder match the list: it puts in the files of the mods that are on, and takes out the files of the mods that are off.

| On this page | |
|---|---|
| [Turn on, then deploy](#turn-on-then-deploy) | The routine, why the game must be closed, one deploy at a time |
| [Check before you deploy](#check-before-you-deploy) | See every file a deploy will touch |
| [Start the game](#start-the-game) | Run game |
| [Deploying one mod](#deploying-one-mod) | Without the rest of your waiting changes |
| [Undo deploy](#undo-deploy) | Take everything out again |
| [Changes made outside EDGEdeck](#changes-made-outside-edgedeck) | Steam verify, game updates, [files not from EDGEdeck](#files-not-from-edgedeck), [mods you installed by hand](#mods-you-installed-by-hand) |
| [What deploy does](#what-deploy-does) | Hardlinks, load order, REDmod, the manifest |

## Turn on, then deploy

1. Tick the mods you want, untick the ones you don't. The status bar at the bottom of the window counts what is waiting, for example `12 of 14 mods on · Deploy (3 changes)`.
2. **Close the game.**
3. Press **Deploy**: in the Mods view's title bar, on the EDGEdeck page's toolbar, or by clicking the status bar.

**What you should see:** a progress notification as soon as you click, saying what Deploy is doing: looking for changed files, stopping REDbridge, the number of files, preparing REDmod mods. The file count moves while it works. Then a short message such as "Deployed: 3 files for 1 mod. 12 mods in the game now." It also says how many conflicts there are, if any, and names any [files in the game not from EDGEdeck](#files-not-from-edgedeck), with **Take out...**. Each mod's status changes to `deployed`, and the status bar ends in `deployed`.

Before 0.37.1, nothing showed for some seconds on a large library. Since 0.37.1 a deploy of thousands of files is also several times faster: 3,000 files took 7 s before and under 2 s now, in the developer's measurements.

**View** on that message opens a report of every file the deploy added, replaced or removed, mod by mod.

{% include shot.html caption="Deploy waiting" src="/assets/shots/edgedeck/install-set-up-group.png" alt="The Mods view with six of seven example mods switched on, each saying not deployed yet, two of them with 1 conflict, and the status bar reading 6 of 7 mods on, Deploy (6 changes)." shows="The Mods view with a few mods switched on, their status not deployed yet, and the Deploy button counting the changes waiting." %}

### Close the game first

Cyberpunk 2077 keeps mod files open while it runs, and Windows won't let anything replace or delete an open file. So if the game is running when you press **Deploy** or **Undo deploy**, EDGEdeck says "Cyberpunk 2077 is running" and waits. Quit the game, then press **The game is closed now**.

Rarely, another program holds a file in the game folder open. Then the deploy stops at that file, and the message names it. Close what has it open and deploy again: what the deploy already finished is kept, and the rest is still waiting. Since 0.37.1 the files it put in before it stopped are on its record, so Undo deploy and the next deploy take them out like any other. Before, they were treated as files placed by hand.

### One deploy at a time

Since 0.37.1, only one deploy or Undo deploy runs in a game folder at a time. That holds whoever starts it: the Mods view, the EDGEdeck page, the command line, an [assistant](assistants.html), or EDGEdeck with another library. A second one stops before it asks anything, and says who is deploying and since when, for example:

`Another deploy is under way in this game folder (EDGEdeck in VS Code, since 14:02:11). Try again when it has finished.`

Wait for the first one to finish, then try again. If the program that was deploying has closed or crashed, or the first deploy started more than an hour ago, the next deploy takes over by itself. Before 0.37.1, two deploys at once could lose one's record of the files it put in, so EDGEdeck later called its own files "not from EDGEdeck". This passed the developer's runs.

### Deploy reports

Every deploy writes a report: each mod's files added, replaced or removed, with their paths in the game folder. **View** on the deploy message opens it. To look back at an earlier one, open the `deploys` folder in your [library](library.html); the newest 30 are kept. It's the quickest answer to "what did my last deploy change?".

## Check before you deploy

**Show pending changes**, in the Mods view's **`...`** menu, lists every file the next deploy will touch, and why:

| Reason | Meaning |
|---|---|
| Added | A mod you turned on puts this file in the game |
| Replaced | A different mod's version of this file takes its place, because that mod is now higher in [the order](conflicts.html#who-wins) |
| Put back | A file EDGEdeck moved aside earlier comes back |
| Relinked | The mod's file changed in your library (for example after you packed your own project again), so the game's copy is refreshed |
| Removed | A mod you turned off or removed takes this file out |

On the EDGEdeck page, click a mod's status to see the same list for that mod only.

{% include shot.html caption="Pending changes" src="/assets/shots/edgedeck/deploying-pending-changes.png" alt="The Pending changes page with 6 changes: a Deploy now button, a search box, a chip per mod, and a table of files, each marked add, with the mod it belongs to and the reason, new in the game folder; modlist.txt is listed as generated by EDGEdeck." shows="The pending-changes list before a deploy: each file with its reason (added, replaced, put back, removed) and the mod it belongs to." %}

## Start the game

**Run game**, the play button in the Mods view's title bar (also on the EDGEdeck page's toolbar), starts Cyberpunk 2077.

- If changes are waiting, it deploys them first, so the game gets what your list shows.
- It adds `-modded`, a launch option that tells the game to load mods in CD PROJEKT RED's REDmod format. Most mods aren't REDmod mods and load without it. If you start the game another way and use REDmod mods, add `-modded` to the game's launch options yourself.
- A game from Steam starts through Steam. Any other starts from `bin\x64\Cyberpunk2077.exe`. The setting `edgedeck.launch` can force one way: see [Settings](settings.html#settings).
- If the game is already running, it's left alone.
- Since 0.37.1, while the game folder holds [files not from EDGEdeck](#files-not-from-edgedeck), it asks before starting.

## Deploying one mod

Sometimes you want one mod in or out of the game now, without the rest of your waiting changes. On the EDGEdeck page, the first button in each mod's Actions column does that. It shows what fits the mod:

| The mod | Button | What it does |
|---|---|---|
| On, with changes waiting | **Deploy** (yellow) | Puts only its changes in the game |
| Off, not in the game | **Deploy** | Turns it on and puts it in the game |
| On and in the game, nothing waiting | **Undeploy** | Turns it off and takes only its files out |
| Off, its files still in the game | **Undeploy** | Takes only its files out |

Good to know:

- Every other mod's changes keep waiting for the next full Deploy. The message says how many.
- Since 0.38.0 it also takes out files that only an older version of the same mod had, so after an update nothing of the old version stays in the game.
- Deploying or undeploying one mod also ticks or unticks it in your list, so a later full Deploy doesn't reverse what you did.
- Like a full Deploy, it waits until the game is closed, and it asks about files changed in the game folder.
- If another mod wins some of this mod's files, the message says so and offers **Let ... win**. See [Conflicts and who wins](conflicts.html).
- The mod's detail panel has the same button. In the Mods view, right-click a mod for **Deploy this mod** and **Undeploy**, or hover its row for the **Deploy this mod** button, the first one.
- While the EDGEdeck page shows a [loadout](loadouts.html) that isn't the active one, the button isn't there: the game always follows the active loadout.

{% include shot.html caption="Deploy one mod" src="/assets/shots/edgedeck/deploying-one-mod.png" alt="The EDGEdeck page with a yellow Deploy button first in the Actions column of a mod that is not deployed yet, and the message after deploying another mod alone: 1 file for 1 mod, and changes for other mods wait for the next Deploy." shows="A row on the EDGEdeck page with its yellow Deploy button first in the Actions column, and the message after pressing it saying the mod went in and how many other changes still wait." %}

REDcode's **Install** does the same for a project's own mod. See [EDGEdeck and REDcode](redcode.html).

## Undo deploy

**Undo deploy**, in the Mods view's **`...`** menu and on the EDGEdeck page's toolbar, takes out every file EDGEdeck put in the game, and nothing else. It asks first, saying how many files it will remove. Like Deploy, it waits until the game is closed. It then puts back any files deploy moved aside, and removes folders it emptied.

Your library and your list aren't touched: press **Deploy** to put everything back.

Use it to:

- go back to a clean game, for example to check whether a problem comes from a mod;
- hand the game back to another mod manager;
- prepare to uninstall EDGEdeck.

> **EDGEdeck never deletes a file it didn't put there.** Everything it removes is on its own list of what it deployed, and each file is checked to be the one it placed before it is removed.

**Your saves are safe.** Deploy and Undo deploy only change mod files inside the game folder. They never touch save games. Keep in mind what any mod manager will tell you: a save made with a mod may miss that mod's items, or misbehave, once the mod is gone.

## Changes made outside EDGEdeck

Other things touch the game folder too: Steam's **Verify integrity of game files**, a game update, a framework's own updater, or you editing a file by hand. EDGEdeck notices when a file it deployed has changed, and the mod shows `changed in game folder`.

At the next deploy it asks **one question per file**. When several files changed, each question also has **Keep all** and **Put all back**, which answer that file and every one after it at once:

| Answer | What happens |
|---|---|
| **Keep the changed file** | The changed file is copied into your library, so it becomes the mod's version |
| **Put the mod's file back** | The game gets the mod's own file again |

Two cases need no question. If a deployed file has gone missing, deploy puts it back. If a file was replaced by an identical copy, EDGEdeck quietly puts its own file back.

**A changed file of a mod that is off.** When you turned the mod off, the deploy would take its files out. For a file that changed in the game folder, the question offers instead:

| Answer | What happens |
|---|---|
| **Keep the changed file** | Since 0.38.0, the changed file stays in the game. It is no longer EDGEdeck's, so it shows as [not from EDGEdeck](#files-not-from-edgedeck). Before 0.38.0 this answer deleted it all the same |
| **Take it out** | The file leaves the game, like the mod's other files |

**Show pending changes** says of such a file that it changed in the game folder, not only that it will be removed. This passed the developer's runs.

### Files in the way

If a file that EDGEdeck needs to place is already in the game folder and isn't EDGEdeck's, deploy moves it into the library's `backup` folder first. **Undo deploy** puts it back. Since 0.37.1 this works also when the library is on another drive (before, that deploy stopped with an error), and a second file in the way at the same path no longer overwrites the first one's backup.

**A hand copy stays out when its mod goes off.** Say you had copied a mod into the game by hand, then added it to EDGEdeck and deployed: your copy went into `backup`. Since 0.37.1, when you later turn that mod off and deploy, your old copy stays in `backup` instead of coming back into the game, so off means off. The deploy message says so. This holds only in the folders mods use, such as `archive\pc\mod`, `r6\scripts` or `red4ext`: a file of the game's own still goes back. **Undo deploy** still puts everything back. This passed the developer's test.

### Files not from EDGEdeck

Since 0.37.1, EDGEdeck tells you about files in the game's mod folders that it didn't put there: copied in by hand, or by another tool. The game loads them whatever EDGEdeck's list says, so a mod you turned off can still be in the game.

| What EDGEdeck finds | Where it says so |
|---|---|
| Files of a mod in your library: a mod that is off but still in the game, or older files left in a mod's folder | The mod's status says `3 files in game not from EDGEdeck`, in yellow, in the Mods view, on the EDGEdeck page and in its detail panel, with a button to take them out. On the page, the **Not from EDGEdeck** chip lists those mods |
| Folders, archives and REDnode apps that no mod in your library has | A line on the [EDGEdeck page](mods-view.html#the-edgedeck-page-part-by-part), above the loadouts. Open it to list them |

The deploy message names them too, with **Take out...**. And **Run game** asks before starting while any are there: **Take out...**, or **Start anyway**, which remembers that set and asks again only when it changes.

**Taking out** moves the files out of the game into the library's `taken-out` folder, in a folder named after the time. Nothing is deleted. With several mods or folders, **Take out...** shows a list where you tick which ones go; mods that are off start ticked. The same is in the command palette as **EDGEdeck: Take Out Files Not from EDGEdeck**. To put something back, move it from `taken-out` into the game folder yourself.

Log files and data that mods write while the game runs aren't counted. This passed the developer's test on a test game folder; taking files out of a real game hasn't been tried yet.

### Mods you installed by hand

Mods you dropped into the game folder yourself, before EDGEdeck or beside it, aren't in EDGEdeck's list: it shows only the mods in its library. Since 0.37.1 EDGEdeck points them out (see [Files not from EDGEdeck](#files-not-from-edgedeck)). It doesn't move them on its own: only **Take out**, or a deploy of a library mod with the same files (below), does.

To have EDGEdeck manage such a mod, add its original download with **Add mod** and deploy. Where the mod's files are already in the game, deploy moves your hand-placed copies into the `backup` folder and puts its own in their place, as described under [Files in the way](#files-in-the-way).

Until you do, a hand-installed mod can't appear on the [Conflicts](conflicts.html) page, so EDGEdeck can't tell you when it clashes with a mod in your list.

## What deploy does

For the curious. You don't need this to use EDGEdeck.

1. **It places the files** of every mod that's on into the game folder.
    - If your library is on the **same drive** as the game, EDGEdeck uses **hardlinks**. A hardlink makes one file appear in two folders at once: the file shows up in the game folder without taking any extra space, because it is the very file in your library.
    - If the library is on **another drive**, EDGEdeck **copies** the files instead, and each mod takes up space twice. **Move library...** puts the library on the game's drive. See [Moving the library](library.html#moving-the-library).
    - The EDGEdeck page's footer says which one it's using.
2. **It writes the archive load order** to `modlist.txt` in `archive/pc/mod`. That is a list the game reads to decide which archive's files load first, and EDGEdeck fills it from [the order](conflicts.html#who-wins) of your mods. EDGEdeck rewrites it whenever your switched-on archive mods change, so new mods are always included. You don't need to rename archives with `#` or `00_` prefixes.
3. **It prepares REDmod mods** with the game's own `redMod.exe` when any are on, in the same order. You don't have to run REDmod's deploy step yourself. Most players can ignore REDmod unless a mod's page mentions it.
4. **It records everything** in a **manifest**: a file in the game folder, `edgedeck.deployment.json`, that lists every file EDGEdeck placed and the game's version. Undo deploy works from this list.

Scripts, CET mods and plugins have no load order: they all load together.

## Living with Vortex

Only one mod manager can have mods deployed in the game folder at a time. While Vortex does, EDGEdeck refuses to deploy. See [Switch from Vortex](switch-from-vortex.html).
