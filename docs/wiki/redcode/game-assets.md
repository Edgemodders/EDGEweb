---
title: Game Assets
section: REDcode
order: 4
description: "Browse the game's archives in REDcode's Game Assets view, filter and search them, open any file read-only, add files to your project, and find the game's texts in the LocKeys view."
reviewed: 2027-01-02
---

# Game <span class="y">Assets</span>

The game keeps its files in **archives**: `.archive` files, each a package of thousands of game files. The **Game Assets** view, in REDcode's sidebar under Project and Library, shows what's inside them as one folder tree, as if they were unpacked: `base\characters`, `base\gameplay`, `ep1\...` (Phantom Liberty) and so on. Nothing is unpacked on disk: REDbridge reads the archives as you go.

| On this page | |
|---|---|
| [Browsing](#browsing) | Open any game file, read-only |
| [Add to Project](#add-to-project) | Take a file into your mod |
| [Right-click menu](#right-click-menu) | Everything a row can do |
| [Search](#search) and [Filter](#filter) | Find a file by its path, or clothing by its name in the game, and narrow what a view shows |
| [Sounds, TweakDB and texts](#sounds-tweakdb-and-texts) | The other ways into the game's data |
| [The LocKeys view](#the-lockeys-view) | The game's on-screen texts, with a [Try it](#try-it-find-a-text) |

Don't know what the file you want is called? See [Finding what you want to change](finding.html).

{% include shot.html caption="The Game Assets view" src="/assets/shots/redcode/game-assets-tree.png" alt="Game Assets opened from base down to the folder of a pair of shoes, each folder with its file count, and the hover buttons and path tip on the shoe mesh." shows="The Game Assets view with base expanded a few levels, folders showing their file counts, and the hover buttons on one file row." %}

## Browsing

Folders open when you expand them and show how many files they hold. Click a file to open it, straight from the game:

| File | Opens in |
|---|---|
| A texture (`.xbm`) | The [texture viewer](viewers.html#textures) |
| A mesh (`.mesh`) | The CR2W editor's [3D view](viewers.html#meshes-in-3d) |
| Animations (`.anims`) | The [Animations view](../edgeanim/watching.html#the-animation-view) |
| A streaming sector (`.streamingsector`) | The CR2W editor's [3D view of the sector](sectors.html) |
| A sound (`.wem`) | The [audio player](viewers.html#sounds) |
| The sound effect index (`sfx_container.opusinfo`) | The [game sound list](viewers.html#the-games-sound-effects) |
| Any other game file | The [CR2W editor](editing.html) |

Files opened from Game Assets are **read-only**, and a banner says so. The game's own files are never changed. To change a file, add it to your project first: **Add to Project** in the editor's header does it from the file you are looking at. For an animation, **Edit a Copy** in the animation view makes a copy of your own to change, on [EDGEanim](../edgeanim/in-vscode.html)'s Desk when you have it, else in your project.

A file that takes a moment to open says what it is waiting on, with a spinner.

## Add to Project

**Add to Project** copies a game file, or a whole folder of them, into your project's `source/archive`, at the same game path. It's the first hover button on every row (a page with a plus), and the first item in the right-click menu.

- REDcode then shows what it added in the Project view, opened down to the file, because editing it is usually the next step.
- For a folder, REDcode asks first and says how many files it will add.
- It needs a project open. Without one, make one with **REDcode: New Project**. See [Projects](projects.html).

**When the project has the file already**, REDcode asks before it writes over it, because your copy may hold changes:

| Choice | Does |
|---|---|
| **Open the Project's Copy** | Opens your copy and shows it in the Project view. Nothing is changed |
| **Replace It** | Puts the game's file over your copy. An editor open on your copy closes first, and asks about unsaved changes |
| **Add the Others** | For a folder: adds only the files not in the project yet, and leaves yours as they are |
| **Replace All** | For a folder: replaces every file, yours included |

Closing the question changes nothing. The same question comes from the editor's header and the sector view. Before REDcode 0.10.16, Add to Project replaced your copy without asking.

Only add the files you mean to change. Every file in `source/archive` goes into your mod and replaces the game's copy.

## Right-click menu

| Command | Does |
|---|---|
| Add to Project | Copies the file or folder into the project, as above |
| Extract to... | Copies the file or folder to any folder you choose, as it is in the archive. Use it to look at a file in another program. To change a file for your mod, use Add to Project instead |
| Add to Library... | Saves the file, with the files it needs, as one item in the [EDGE Library](../library.html), the store the EDGE tools share. See [The EDGE Library](other-tools.html#the-edge-library) |
| Open Texture | On a texture: opens it in the texture viewer, as a click does |
| Open in Editor | Opens the file read-only in its editor or viewer, as a click does |
| Open In... | Only on a file type that an EDGE tool you have says it opens: picks between those tools and REDcode. A click on the file still opens REDcode's own view |
| Find Every Copy | On a mesh: lists every sector of the city that places it. See [Find Every Copy](sectors.html#find-every-copy) |
| Open as JSON | Opens a copy of the file as WolvenKit JSON text, for reading. Changes to that copy go nowhere: to change the file, add it to your project. See [Editing as JSON](editing.html#editing-as-json) |
| Copy Game Path | Copies the path inside the game, such as `base\gameplay\...`. Also a hover button. The status bar shows what was copied |

## Filter

**Filter...** (the funnel) in the view's title bar narrows what the view shows while you type: the whole tree, or a search's hits.

- A filter is **words separated by spaces**, in any order, and a file must match all of them. A plain word matches anywhere in the path, so `osprey mesh` finds the Nokota Osprey's meshes.
- `*` and `?` are wildcards: `ep1\weapons\*.xbm` or `*.inkatlas`. `/` works as well as `\`, and case doesn't matter.
- The folders on the way to the matches open by themselves, and a chain of single folders shows as one row. A folder you fold stays folded as you type on.
- **Enter**, or a click away, keeps the filter. The funnel is filled in while it is on, and the line above the tree shows it with how many files match. **Clear the Filter**, the button next to it, takes it off.
- Game Assets shows at most 5,000 matches, and says so when there are more. Add words to narrow it down.
- **Add to Project** on a folder in a filtered tree takes only the matching files under it.

Every view in REDcode's sidebar that lists things has the same **Filter...**: Project, Library, Game Assets, TweakDB and LocKeys. The box opens on the words you typed last, and an empty box clears the filter.

On file rows the filter matches **file paths**, not the names you see in the game. The Osprey works because its files happen to carry its name; many don't. See [Finding what you want to change](finding.html).

{% include shot.html caption="A filtered tree" src="/assets/shots/redcode/game-assets-filtered.png" alt="Game Assets with the line Filter osprey mesh: 38 files above the tree, and the Osprey rifle folder opened to its textures and mesh files." shows="Game Assets filtered with a pattern such as osprey mesh, the message above the tree showing the pattern and match count, and the matching mesh files with their folders opened." %}

## Search

**Search...** (the magnifier) in the view's title bar opens a box at the top of the window. As you type, the view itself shows what it finds:

- **files** across all archives, with every word somewhere in their path, in their folders;
- **clothing**, by its name in the game or its TweakDB id: `comfy rocker` lists the Comfy rocker aramid-weave slim-fits. Open an item to see the meshes it wears, for each body.

The hits are rows like any other in Game Assets, so everything works on them: a click opens a file, and **Add to Project** and the right-click menu are there. They stay in the view while you work, until **Clear the Search**, the button that appears in the title bar. The magnifier is filled in while a search is on.

The first search for clothing after a game update loads the item names in the background, which takes about 15 seconds; file results wait for it that once. [EDGEmat](../edgemat/) shares that list, so whichever tool runs first spares the other the wait.

**REDcode: Open game file as JSON**, from the command palette, finds a file in the same way in a box of its own, and opens the one you pick as JSON straight away.

### Both at once

**Search decides what is in the view. Filter narrows whatever it shows.** So you can search for `jacket`, then filter the hits by `leather`. The line above the rows always tells you where you are:

```text
Search: "jacket" (42 found) · Filter: "leather"
```

When the list is empty, it says which of the two emptied it. One Clear button shows at a time: **Clear the Filter** first, then **Clear the Search**. To drop the search and keep the filter, use **REDcode: Clear the Game Assets Search** in the command palette. Folders you opened by hand are open again afterwards.

{% include shot.html caption="A search in REDcode 0.10.20, where the hits were in the box. Since 0.10.21 they are in the view" src="/assets/shots/redcode/game-assets-search.png" alt="The Search game files box with badge typed in, reading 4 items, 86 files: four clothing items by their in-game names, then file results with their archive and size, one row showing its Add to project, Copy path and Open as JSON buttons." shows="The Game Assets view after Search... with jacket and Filter... with leather: both the magnifier and the funnel filled in, the line above the rows reading Search: jacket (N found), Filter: leather, one clothing item opened to its meshes, and some file hits in their folders." %}

## Sounds, TweakDB and texts

Three more ways into the game's data sit next to Game Assets:

- **Browse Game Sounds**, in the Game Assets **`...`** menu, opens the game's 73,000 sound effects as a list you can filter and play. See [Textures, meshes and sounds](viewers.html#the-games-sound-effects).
- The **TweakDB** view lists the game's database records: items, weapons, vehicles and their stats. See [TweakDB and tweaks](tweakdb.html).
- The **LocKeys** view finds the game's on-screen texts. See below.

## The LocKeys view

The game doesn't store its texts where they're used. An item's name, for example, is a reference such as `LocKey#12345`, and the text for each language sits in the game's localization files. A **LocKey** is that reference: a numbered text. The **LocKeys** view in the REDcode sidebar finds them, for the base game and Phantom Liberty.

| Button | Does |
|---|---|
| **Search...** (the magnifier) | Finds texts. Type words that must all be in the text, or a key such as `LocKey#12345`, or just its number. Some entries also carry a name, called a secondary key, and that works too |
| **Filter...** (the funnel) | Narrows what the search found, by the LocKey, the secondary key or the text |
| **LocKey Language...** (the globe) | Picks one of the game's 19 languages. The setting is `redcode.loc.language` (default `en-us`) |
| **Clear the Filter**, then **Clear the Search** | Take the filter off, then empty the view |

On each entry:

| Action | Does |
|---|---|
| Click | Opens the entry on its row in its localization file, in the [table view](editing.html#localization-files-the-table-view): the game's copy read-only, your project's to edit |
| **Add to Project Onscreens** (hover button) | Copies the entry into your project, so you can change its text. "Onscreens" is the game's name for its on-screen texts. The first time, REDcode creates your project's text file, `<mod name>\localization\<language>.json` under Archive, and a small `.xl` file under Resources that tells ArchiveXL to load it. It then opens the file on that row, ready to change. Your mod needs [ArchiveXL](../glossary.html#game-and-modding-terms) installed in the game |
| **Copy LocKey** (hover button) | Copies the key, to paste into a tweak or a game file |
| **Copy Text** (right-click) | Copies the text |

The view also searches the texts in your project. Where your project and the game have the same key, it shows yours, with a pencil icon, because that is the one the game will show.

Hover over `LocKey#...` in a tweak, YAML, JSON, Lua or redscript file to see its text. The CR2W editor shows the text beside `LocKey#...` values too.

{% include shot.html caption="The LocKeys view" src="/assets/shots/redcode/lockeys-search.png" alt="The LocKeys view after a search for sunny ammo high-tops: one entry, Sunny Ammo synthetic high-tops, LocKey#4123, with its two hover buttons and a tip giving its secondary key." shows="The LocKeys view with a search for a word, entries with their keys and texts, and the hover buttons on one entry." %}

### Try it: find a text

1. In the LocKeys view, press **Search...** and type `johnny silverhand`.
2. Click one of the entries.

**You should see** the game's own text file open as a table, on that entry's row, read-only. To change a text and see it in the game, follow [Your first mod](first-mod.html): it renames an item this way.

## When the view is empty

Game Assets shows **Set Game Folder**, **Show REDbridge log** and **Restart REDbridge** when REDbridge isn't running or has no game loaded. See [Troubleshooting](troubleshooting.html#setting-up).
