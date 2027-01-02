---
title: "EDGEanim in VS Code: the five views"
nav_title: EDGEanim in VS Code
section: EDGEanim
order: 3
description: "EDGEanim for VS Code gives animations an icon of their own: start a figure standing still, import a GLB, copy one of the game's animations, or describe a movement; keep it on the Desk while you work, then put it in your mod. Its five views, their buttons and Filter."
reviewed: 2027-01-02
---

# EDGE<span class="y">anim</span> in VS Code

EDGEanim is a small extension that gives animations an icon of their own. You start an animation there, keep it on a desk while you work on it, and put it in your mod when it's ready. The editor it opens is [REDcode's animation view](watching.html), so everything on that page works here too.

Click the EDGEanim icon in the activity bar, a small figure waving, to see its five views. To install it, see [Install and set up](install.html#edgeanim-in-vs-code).

| On this page | |
|---|---|
| [The five views](#the-five-views) | Create, Desk, Project, Library, Animations, their buttons and Filter |
| [Good to know](#good-to-know) | What it costs, what it needs |

To try it, start with [Try it: raise a hand](try-it.html#try-it-raise-a-hand), then [change one of the game's](try-it.html#try-it-change-one-of-the-games) and [put two people together](try-it.html#try-it-two-people).

## The five views

{% include shot.html caption="EDGEanim's views" src="/assets/shots/redcode/edgeanim-views.webp" alt="EDGEanim's sidebar: Create with the body, length, name and New, and Describe it under it; the Desk with new_animation, not applied; Project with two animations that go together; and Animations filtered to guitar." shows="EDGEanim's sidebar with Create, Desk, Project, Library and Animations." %}

| View | What it holds |
|---|---|
| **Create** | Pick who it's for and how long, and press **New** for a figure standing still. Or describe a movement under it and press **Make** |
| **Desk** | What you're working on, outside any mod, kept when you close VS Code. Its title has **Import a GLB** |
| **Project** | Every animation in the mod you have open, the last changed first. Two that go together name each other |
| **Library** | The animations in your [EDGE Library](../library.html), ready to use again in any mod |
| **Animations** | The game's own animation files, 14,016 of them, by folder |

Every view but Create has a funnel, **Filter...**, on its title (since 0.1.1). It narrows the list to the animations with every word you type in their name, folder or who they're for, in any order, and stays on until **Clear the Filter**. The line above the list says `Filter: "..."` while it's on, and an empty list says the filter emptied it. Folders you had open are open again when you clear it. From anywhere, the Command Palette has **EDGEanim: Filter the Desk...**, **Filter the Project...**, **Filter the Library...** and **Filter Animations...**.

Animations from someone else's [Library](../library.html) item are safe to bring in: since 0.1.1, an animation's name comes from its file name, and nothing it carries can place or remove files outside the Desk or your project.

A dot beside an animation means it has changes you haven't applied yet.

Point at a row for its buttons:

| Where | Buttons |
|---|---|
| Desk | **Add to Project**, **Add to Library**, **Remove** (to the Recycle Bin) |
| Project | **Add to Library** |
| Library | **Add to Project**, **Edit on the Desk** |
| Animations | **Edit a Copy on the Desk** |

The Desk keeps its copy after **Add to Project**, so you can go on there and add it again.

Right-click a row for the rest:

| Where | Right-click menu |
|---|---|
| Desk | **Edit**, **Add to Project**, **Add to Library...**, **Reveal in File Explorer**, **Remove from the Desk** |
| Project | **Edit**, **Add to Library...**, **Show in REDcode's Project View**, **Reveal in File Explorer** |
| Library | **Watch**, **Edit on the Desk**, **Add to Project**, **Reveal in File Explorer** |
| Animations | **Open**, **Edit a Copy on the Desk...**, **Copy Path** |

Each view's title bar has its own buttons:

| View | Title bar |
|---|---|
| Create | A book: **Open Animations in the Wiki** |
| Desk | **Import a GLB...**, **Refresh**, **Filter...**, **Clear the Filter** while one is on, and the book |
| Project | **Refresh**, **Filter...** with a project open, **Clear the Filter** while one is on |
| Library | **Refresh**, and once the Library has animations in it **Filter...** (**Clear the Filter** while one is on) and, with a project open, **Refresh Project from Library**, and a book: **Open the Library in the Wiki** |
| Animations | **Filter...** once REDcode knows where the game is, **Clear the Filter** while one is on |

Every command is listed in [Settings and commands](settings.html).

## Good to know

- **Free, except words.** Posing, the game's animations, GLB files, pairs and packing cost nothing. **Make** from a description uses [Uthana](https://uthana.com) with a key of your own, and it says its price before you press it. See [Making an animation](making.html#making-a-clip).
- **Files on disk:** the Desk is a folder of its own, `%LOCALAPPDATA%\EDGEanim\desk`. Uninstalling the extension leaves it there.
- **An older REDcode:** Create says so when REDcode is older than 0.10.20. Update it in the Extensions view.
- **New things in the editor come with REDcode.** The editor is REDcode's, so [several views at once](watching.html#two-or-four-views-at-once), [positions in numbers](timeline.html#a-bones-position-in-numbers) and the rest need REDcode 0.10.21, not a new EDGEanim.
- **Into the game:** add the animation to your project, then use **Pack and Play** in REDcode's Project view, as for any mod. If an animation has changes you haven't applied, it asks: **Apply First**, or **Pack Without Them**. See [Pack and install](../redcode/pack-install.html).
