---
title: The Desk
nav_title: The Desk
section: EDGEfab
order: 3
description: "EDGEfab's Desk: where what you make waits, what each line under a prop means, bringing a model of your own, and every action on a prop."
reviewed: 2027-01-02
---

# The <span class="y">Desk</span>

The Desk is EDGEfab's scratch area. Everything you make lands here and stays, across restarts, until you put it in a project or the Library. Nothing on the Desk is in a mod yet, so you can try things freely.

{% include shot.html caption="The Desk" src="/assets/shots/edgefab/desk.png" alt="The Desk view with four props. One is open, showing its lines: the picture it came from, its height, three levels of detail, its textures, its parts and its notes." shows="The Desk view with a few props, one opened to show its lines: the picture it came from, its size, its levels of detail, its textures and its parts." %}

| On this page | |
|---|---|
| [What's on it](#whats-on-it) | A picture, or a model |
| [The lines under a prop](#the-lines-under-a-prop) | What each one tells you |
| [Bring a model of your own](#bring-a-model-of-your-own) | Import a Model, Make a Prop |
| [What you can do with a prop](#what-you-can-do-with-a-prop) | Every action |
| [Search and Filter](#search-and-filter) | |
| [Rename](#rename) | The files take the name too |
| [Where the Desk lives](#where-the-desk-lives) | |

## What's on it

Each line on the Desk is one thing you are making:

| It is | Means | Click it to |
|---|---|---|
| **A picture** | Drawn from your words, not 3D yet | Open its [Pictures tab](pictures.html) |
| **A model** | A 3D model, ready for the game | [Open it in 3D](models.html#open-in-3d) |
| **A game prop** or **a car** | One of the game's own: [Game props and cars](game-things.html) | See it in 3D |
| **A building** | Made from the city's pieces: [Buildings](buildings.html) | See it in 3D |

The buttons at the top of the view are **Import a Model...** and **Generate from Words...**. Its **`...`** menu has the rest: **Open a Game Prop...**, **Open a Game Car...**, **Make a Building...**, **Building Kits...** and **Connect an Assistant (MCP)...**. The book button opens this page.

## The lines under a prop

Open a prop with the arrow at its left to read about it.

| Line | Tells you |
|---|---|
| **From picture 2** | Which picture the model was made from. Hover for the words |
| **1.80 m tall** | Its real height, with its width and depth beside it |
| **Size unknown: Set Size before adding it** | Tripo gives no real size for models in parts and you gave none yet. See [Size](models.html#size) |
| **3 levels of detail** | The triangle count of each level |
| **Textures: color, roughness and metal, normal** | Which kinds of texture the model brought |
| **9 parts, a material each** | Opens to a row for each part, with its picture and what it wears. Click one to give it a [game material](materials.html#use-a-game-material) |
| A look's name | A [weathered look](looks.html). Click it to see it in 3D |
| **Glows in places, from its glow map** | It glows, and how strongly |
| A note, such as **Turned a quarter to face forward** | Something EDGEfab changed to make the model fit the game. See [what EDGEfab does to a model](models.html#what-edgefab-does-to-a-model) |
| **In the Library, version 2** | It is in the [Library](library.html), and where |
| The license line | Where the model came from and whether it is yours to release |

## Bring a model of your own

A `.glb` or `.gltf` works by itself. A `.blend`, `.fbx` or `.obj` needs [Blender](blender.html#blender-fbx-and-obj-files) on your PC.

| Way | How |
|---|---|
| **Import a Model...** | The button at the top of the Desk. Pick the file |
| **Make a Prop (EDGEfab)** | Right-click the file in VS Code's Explorer |
| **Open in EDGEfab** | The cube button at the top right of REDcode's 3D view |
| **Make a Prop** | On a model file in the [Library](library.html) view |

EDGEfab prepares it the same way as a generated one and puts it on the Desk. It needs no key and no network.

| Good to know | |
|---|---|
| Size | The file carries its size. If yours comes out too big or small, use **Set Size...** |
| Facing | The model's front is turned to face forward in the game. A mesh exported from the game already does and is left as it is |
| Its license | EDGEfab can't know where your file came from. It records "from a file on disk": check the model's terms before you release a mod with it |

## What you can do with a prop

Right-click a prop. The icons at the right of its line are the ones you'll use most, such as **Open in 3D**, **Add to Project** and **View in Shadow Box**.

{% include shot.html caption="A prop's menu" src="/assets/shots/edgefab/desk-a-props-menu.png" alt="The right-click menu on a vending machine on the Desk, from Generate 3D Model..., Edit Picture... and Open the Pictures, through Add to Project, Open in 3D, View in Shadow Box, Match Materials and Fit on Body..., to Rename... and Delete." shows="The right-click menu on a prop on the Desk, with every action listed." %}

| Action | Does | More |
|---|---|---|
| **Add to Project** | Puts the prop into your mod project as game files | [Add to Project](add-to-project.html) |
| **Open in EDGEmat** | Opens the prop's mesh in your project on EDGEmat's Desk, to give its parts game materials. Adds the prop to the project first if it isn't there | [Game materials on a part](add-to-project.html#game-materials-on-a-part) |
| **Add to Library...** | Keeps it in the EDGE Library, ready for any project | [The Library](library.html) |
| **Open in 3D** | Shows it in REDcode's 3D view | [3D models](models.html#open-in-3d) |
| **View in Shadow Box** | Shows it alone in the running game | [The Shadow Box](shadow-box.html) |
| **Set Size...** | Sets its height in metres | [Size](models.html#size) |
| **Match Materials**, **Use a Game Material...** | The game's own materials on its parts | [Game materials](materials.html) |
| **Weather a Part...**, **Put a Decal On...** | A new look, the original kept | [Looks](looks.html) |
| **Add Motion...** | It moves by itself in the game | [Add motion](looks.html#add-motion) |
| **Fit on Body...** | Makes it something V wears | [Things V wears](wearables.html) |
| **Fix Mesh**, **Edit in Blender** | Changes its shape | [Blender](blender.html) |
| **Make the Painted Lights Glow...**, **Glow Strength...**, **Stop the Glow** | The glow | [Glow](models.html#glow) |
| **Open Tripo's Preview** | The preview picture Tripo sent with the model | |
| **Reveal in File Explorer** | Opens the prop's folder | |
| **Rename...** | A new name, for it and its files | [Below](#rename) |
| **Delete** | Removes it from the Desk, with its model, textures and pictures. It asks first. A copy in a project or the Library stays |

A prop made from words also has **Generate 3D Model...**, **Edit Picture...** and **Open the Pictures** at the top of its menu. While it is still a picture, those and **Reveal**, **Rename** and **Delete** are the whole menu.

## Search and Filter

| Button | Does |
|---|---|
| **Filter...** | Narrows what the view shows to names with every word you type, in any order |
| **Search...** | Finds props by more than their names: the words they were made from, their parts, looks and materials |
| **Clear** | Takes the filter off first, then the search |

They work the same way in the Library. The Project view has the Filter.

## Rename

**Rename...** gives a prop a new name in words, such as `Neon vending machine`. Its files follow, in lowercase with `_` for spaces: `neon_vending_machine`.

| What takes the new name | |
|---|---|
| The prop's line on the Desk | `Neon vending machine` |
| Its folder, its model, every texture and every material | `neon_vending_machine.glb`, `neon_vending_machine_body_basecolor.png`, the material `neon_vending_machine_body`, and so on |
| Its game files, at the next Add to Project | `neon_vending_machine.mesh`, `neon_vending_machine.ent`, `neon_vending_machine_body.mi` |

| Good to know | |
|---|---|
| A name already taken | The new one gets `_2` |
| Open tabs | The prop's Pictures tab and 3D view close and open again on the renamed files |
| It doesn't move | Close the prop's 3D view in any **other** VS Code window first. Windows won't move a folder that another window is showing |
| A project it is already in | Keeps the old files until you **Add to Project** again. Then delete the old folder from the project |
| The Library | Knows it as the same prop: its id doesn't change |

## Where the Desk lives

`%LOCALAPPDATA%\EDGEfab\desk`, one folder for each prop, named `<name>.prop.asset`. It is the same shape as an item in the [EDGE Library](../library.html), so adding to the Library is a copy.

An assistant sees the same Desk: what Claude makes shows up here, and the other way round. See [Assistants](assistants.html).
