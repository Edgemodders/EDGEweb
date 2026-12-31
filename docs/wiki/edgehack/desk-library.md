---
title: The EDGEhack Desk and the Library
nav_title: The Desk and the Library
section: EDGEhack
order: 7
description: "EDGEhack's Desk for quickhacks in progress outside a project, the Project view, Search and Filter, and the EDGE Library for quickhacks you keep: Add to Project, Add to Library, the Library view and Refresh from Library."
reviewed: 2026-12-31
---

# The Desk and the <span class="y">Library</span>

A quickhack you make can live in three places. A **project** is one mod: what gets packed and installed. The **Desk** is a scratch area for quickhacks that don't belong to a mod yet. The **Library** is where you keep finished quickhacks for good, to use in any mod.

You can ignore both the Desk and the Library. If you always have a project open in REDcode, everything you make goes straight into it.

A typical use: you made a quickhack you like in one mod, and want it in a second mod too. Add it to the Library, open the second project, and add it to that project from the Library.

| | Desk | Library |
|---|---|---|
| What it's for | Quickhacks you're working on, with no project needed | Quickhacks you keep for good |
| Where it is | EDGEhack's own folder, `%LOCALAPPDATA%\EDGEhack\desk` | The [EDGE Library](../library.html): one folder of your own that the EDGE tools share, `Documents\EDGE Library` unless you chose another |
| Organised | Newest first | In folders you make |
| Versions | No | Yes. Each save raises the version number |

Neither has mod files. A quickhack gets its mod files when you add it to a project.

| On this page | |
|---|---|
| [The Desk](#the-desk) | Work with no project open |
| [The Project view](#the-project-group) | The open project's quickhacks and their files, and removing one |
| [Search and Filter](#search-and-filter) | Finding a quickhack in any view |
| [Add to Library](#add-to-library) | Keeping a quickhack |
| [The Library view](#the-library-view) | Using a kept quickhack |
| [Refresh from Library](#refresh-from-library) | Taking a newer version into a project |
| [Try it](#try-it) | |

## The Desk

A quickhack lands on the Desk in two ways:

- Press the **+** in the Desk view's title bar (**Clone Quickhack**), pick one of the game's quickhacks, and name the new one.
- With no project open in REDcode, press **Edit...** or **Clone and Modify...** on a game quickhack's page.

You edit a Desk quickhack like any other, and **Try Live** works on it. Where a project quickhack has **Pack and Play**, its page has **Add to Project**.

Hover a Desk quickhack for its buttons, or right-click it for the same actions by name:

| Action | What it does |
|---|---|
| **Add to Project** | Copies it into the project open in REDcode, gives its internal ids the project's name, and writes its mod files. The copy on the Desk stays as it was. If the project already has it, EDGEhack asks before replacing it |
| **Add to Library** | Keeps a copy in the EDGE Library: see [below](#add-to-library) |
| **Duplicate...** | Right-click only, on a new quickhack: a second copy on the Desk under another name |
| **Remove from the Desk...** (the trash can) | Moves it to the Recycle Bin, after asking. A copy you added to a project stays in the project |

{% include shot.html src="/assets/shots/edgehack/desk-view.webp" caption="The Desk view" alt="EDGEhack's Desk view with five new quickhacks, each with its icon and the game quickhack it started from. Arc Flash is hovered and shows its Add to Project, Add to Library and trash icons." shows="The Desk view with a few quickhacks, one hovered with its Add to Project, Add to Library and trash icons." %}

## The Project view
{: #the-project-group}

The **Project** view, between the Desk and the Library, lists the quickhacks in the project open in REDcode. Each is marked `new, from Overheat` or `changes Overheat`. Click one to open it in the editor. (Before 0.1.5 this was a group at the bottom of the Desk view.)

Open a quickhack's row to see the files EDGEhack wrote for it: its TweakXL file and its own icons, and the EDGEfx effect it plays when it lands, if it has [Visuals](editor.html#visuals) (a click opens the effect in EDGEfx). **Shared files** lists what the project's quickhacks use together: the texts, the script new quickhacks need, and the files for scripts of your own. A click opens a file in VS Code.

The view reads the project's own folder, `source\raw\edgehack`, so a quickhack put there by hand or by another tool shows too. It says when no project is open, or when the project has no quickhack.

| Action | What it does |
|---|---|
| **Add to Library** (right-click) | Keeps a copy in the EDGE Library |
| **Refresh from Library** | Shown when the Library has a newer version: see [below](#refresh-from-library) |
| **Remove from Project...** (the trash can) | Takes the quickhack out of the project. A list shows what goes to the Recycle Bin: its document, its TweakXL file and its icons. Its texts are taken out of the project's text file. A script file you wrote stays. If the Recycle Bin can't take the files, as on a network drive, it offers **Delete Permanently** |
| **Reveal in File Explorer**, **Copy Path** (right-click) | On every row: shows the file in its folder, or copies where it is |

Removing a quickhack from the project does not take it out of the game. Press **Pack and Play** again afterwards, or uninstall the mod.

## Search and Filter

From EDGEhack 0.1.7, as in every EDGE tool. **Filter...** (the funnel) is on all four views; **Search...** (the magnifier) is on the Quickhacks view only.

| | What it keeps | Where |
|---|---|---|
| **Search...** | Quickhacks whose names, texts or effects have each of your words at the start of a word, and what they do: "fire" finds the hacks that burn, "blind" the ones that blind, though neither word is in their names | Quickhacks |
| **Filter...** | Rows with every word you typed, as typed, in their name or path. On the Quickhacks view it narrows a quickhack to the tiers it keeps: "lvl4" shows only its Lvl4 tiers | Every view |

While one is on, its button is filled, and the line above the rows says what it keeps and how many. One clear button beside them clears the filter first, then the search. A folder or quickhack you fold while filtering stays folded until a new filter finds something inside it; the ones you opened before are open again after you clear it. The command palette has **EDGEhack: Search...** and, while a view is filtered, **EDGEhack: Clear the Filter**.

## Add to Library

On a Desk quickhack, or by right-click on a Project one:

1. Choose **Add to Library**. The first time, EDGEhack asks where the EDGE Library should go, unless another EDGE tool already set it up.
2. A list asks **which folder**. Pick the Library's top folder, one of your folders, or **New Folder...** to make one, such as `Quickhacks/Electric`. The folder you used last is offered first.

**You should see** a message that the quickhack is in the EDGE Library, with a **Reveal** button, and the quickhack in the **Library** view.

{% include shot.html src="/assets/shots/edgehack/library-folder.webp" caption="Picking a Library folder" shows="The list at the top of VS Code titled Add to Library: Desk Spark: which folder?, with The Library's top folder, a Quickhacks/Electric folder marked Last used, and New Folder... at the bottom." %}

The quickhack is copied into that folder as `<name>.quickhack.asset`, with its own icons. When it comes from a project, the project's name is taken out of its ids, so the Library copy can be added to any project.

If you add the same quickhack again, EDGEhack finds its Library copy wherever you moved it, and asks before replacing it.

## The Library view

The view shows the Library folders that hold quickhacks, and each quickhack with its version number. **Refresh** in the title bar reads the folders again.

| On a quickhack | What it does |
|---|---|
| Click | Opens it in the editor. Each save raises its version. Its page offers **Add to Project** |
| **Add to Project** | Copies it into the open project, gives its internal ids the project's name, and writes its mod files. The project notes where it came from, in `source\library.json` |
| **Copy to the Desk** (right-click) | Makes a copy on the Desk to work on. When you add that copy to the Library again, it replaces this one, after asking |
| **Reveal in File Explorer** (right-click) | Opens its folder |
| **Remove from Library** (the trash can) | Moves it to the Recycle Bin, after asking. Projects that took it keep their copy |

{% include shot.html src="/assets/shots/edgehack/library-view.webp" caption="The Library view" shows="The Library view with a Quickhacks folder and an Electric folder inside, two quickhacks with their icons and versions, one hovered with its Add to Project and trash icons." %}

## Refresh from Library

A project keeps its own copy of a Library quickhack. When you later change the Library's one, the project's copy is marked **newer in the Library (v2)** in the Project view, with the Library's version number.

**Refresh from Library** on that row takes the new version, after asking. Changes you made to the project's copy since you added it are lost. Its mod files are written again.

{% include shot.html src="/assets/shots/edgehack/library-newer.webp" caption="A newer version in the Library" alt="The Project view with three quickhacks. Static Bloom is marked newer in the Library (v2) and shows its Refresh from Library and trash icons. Below, the Library view holds Static Bloom at v2 in a Fire folder." shows="The Project view with a quickhack marked newer in the Library (v2) and its Refresh from Library icon, and the Library view below with that quickhack at v2." %}

## Try it

You need a project open in REDcode.

1. Press the **+** in the Desk view's title bar, pick **Overheat**, and name the new quickhack `Desk Spark`.
2. Hover it and choose **Add to Library**. Pick **New Folder...** and type `Quickhacks/Test`.
3. In the **Library** view, hover Desk Spark and choose **Add to Project**.
4. Click Desk Spark in the Library view, change a number and save.
5. In the **Project** view, press **Refresh from Library** on Desk Spark.

| What you should see | |
|---|---|
| After step 1 | Desk Spark on the Desk, and its page with **Add to Project** where Pack and Play would be |
| After step 2 | Desk Spark in the Library view, under Quickhacks, then Test |
| After step 3 | Desk Spark in the Project view, and a message listing the mod files added |
| After step 4 | The Project view's Desk Spark marked **newer in the Library**, with the new version |
| After step 5 | The mark gone |

Clean up with the trash cans: in the Project view, on the Desk, and in the Library.
