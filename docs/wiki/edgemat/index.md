---
title: EDGEmat
nav_title: Overview
section: EDGEmat
order: 0
description: "EDGEmat, the EDGE platform's material editor for Cyberpunk 2077: see what a garment is made of, in plain words and in 3D, recolor it, make new materials from your words, or ask an AI assistant to."
reviewed: 2027-01-02
---

# EDGE<span class="y">mat</span>

EDGEmat is the EDGE platform's material editor for Cyberpunk 2077. It runs inside VS Code. Type a garment's in-game name, such as "punk jeans", and EDGEmat shows what it is made of: each layer in plain words ("leather, black, 6% of the jacket"), a map of where each layer sits, and the garment in 3D with its colors. Change a layer's color, save the change into a mod project, and wear it in the game. You can also describe a new material in words and put it on the garment, or ask an AI assistant such as Claude to do any of this for you.

A **mod project** is a folder that holds your changes until they are packed into a mod. [REDcode](../redcode/), EDGE's editor for game files, makes one for you and packs it.

**New here?** Read this page, then [Install and set up](install.html), then follow [Tutorial: recolor a jacket](tutorial-recolor.html). It takes about 20 minutes, with no coding and no paid key. If you would rather ask Claude to do it, [Recolor a jacket with EDGEchat](../edgechat/recolor.html) does the same job by chat.

{% include shot.html caption="EDGEmat in VS Code" src="/assets/shots/edgemat/index-overview.png" alt="EDGEkit with EDGEmat selected in the activity bar: the Desk, Game Materials and Find views in the side bar, Find showing the Sunny Ammo synthetic high-tops, and the setup editor open on their material with the colour map and the layer list." shows="VS Code with EDGEmat's icon selected in the activity bar: the Desk, Game Materials and Find views in the sidebar, and the setup editor open on the Sunny Ammo sneakers, showing the color map and the layer list." %}

| On this page | |
|---|---|
| [What it's for](#what-its-for) | How the game colors clothes, in four sentences |
| [What it can do](#what-it-can-do) | The features, each with its page |
| [Colors come from a list](#colors-come-from-a-list) | The one surprise to know about |
| [Words you'll meet](#words-youll-meet) | Setup, surface, look, mask and the rest |
| [Why you might want it](#why-you-might-want-it) | |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](#status) | What works, what was tested, what comes next |
| [In this section](#in-this-section) | Every page |

## What it's for

In Cyberpunk 2077, most clothing and many objects get their look from **multilayered materials**. A jacket isn't one picture: it is a stack of up to 20 layers, such as leather, metal studs and stitching. Each layer has a **surface** (leather, denim, chrome), a color from that surface's list, and a **mask**: a black-and-white image that says which part of the garment the layer covers. A small file, the **setup** (`.mlsetup`), holds the stack.

Recoloring a garment means editing that file. Until now that took specialist tools and some knowledge of how the layers fit together. EDGEmat's aim is to make it a few clicks, or one sentence to an assistant.

## What it can do

| You can | Where |
|---|---|
| **Find a garment's materials** from its in-game name, down to the exact files, for each body type | [Game Items](game-items.html) |
| **Read the layers in plain words**: surface, color, shine, metal, bumps and how much of the garment each covers | [The setup editor](setup-editor.html) |
| **See where each layer goes**, on a color map you can click | [The setup editor](setup-editor.html#the-color-map) |
| **Recolor a layer**: its surface, color (one it offers, or a new one you name), finish and detail, with undo. Then save it into your mod project. It shows in the game without any helper mod installed | [The setup editor](setup-editor.html#changing-a-layer) |
| **Keep work in progress on the Desk**, a scratch area: garments with your edits, in several versions, kept across restarts until you add them to a project | [The Desk](desk.html) |
| **See what your project holds**: its meshes, setups, materials and mask sets, each a click from EDGEmat | [The Project view](desk.html#the-project-view) |
| **See the garment in 3D**, close to the game's look: each layer's surface, color, shine and bumps, and glass, glow, car paint, decals, hair, skin and eyes, in REDcode's viewer, following your edits as you make them | [View in 3D](view-in-3d.html) |
| **Find out which in-game item wears the garment you changed**, and get the command that puts it in V's inventory, so you can see your change | [Your mod in the game](in-the-game.html#2-put-the-item-on-v) |
| **Make a new material** from words, through Google Gemini or OpenAI with your own key, or from a photo, and put it on part of a garment. Its bumps lie over the garment's own folds and wrinkles | [New Material](new-material.html) |
| **Dress a mesh's parts** in the game's own materials: a surface such as car paint in one of its colors, glass, a glow, or back to the model's or the game's own. For props [EDGEfab](../edgefab/) makes, any mesh in your project, or a game mesh on the Desk. Layers through a mask on a part, such as rust over paint, and decal materials, were made for EDGEfab's weathering and decals, coming in EDGEfab's next release | [The Desk](desk.html#a-props-parts) |
| **Match a picture**: give EDGEmat a picture of a texture, and it finds the game's surfaces that look like it and builds them in layers on a part | [Match a Picture](match-a-picture.html) |
| **Make a surface the game doesn't have**, such as old planks, from a photo | [Match a Picture](match-a-picture.html#make-a-surface-from-a-picture) |
| **Change a mesh's looks**: add one of your own, change a part in one look only, or hide a part | [The Looks editor](looks.html) |
| **See it in the game's own light** without packing a mod, in a black room in your running game | [The Shadow Box](view-in-3d.html#in-the-games-own-light-the-shadow-box) |
| **Compose a worn material** from plain choices: a base, then rust, dirt, dust or worn paint over it, each with how much it covers. No mask to paint | [The Desk](desk.html#compose-a-material) |
| **Browse every surface and detail pattern** in your game, with every color as a named swatch | [Game Materials](game-materials.html), [Surface pages](surfaces.html) |
| **Open a material file from anywhere**: the game, your project, a file on disk or another mod's archive, also with a right-click | [The setup editor](setup-editor.html#opening-a-setup) |
| **Work through an AI assistant**: Claude, or another assistant you connect, can do each of these for you | [Assistants](assistants.html) |

## Colors come from a list

Each surface in the game offers a fixed list of colors, from a handful to over a thousand. So "red" usually means the closest red that surface has. If none is close enough, you have two ways on: switch the layer to another surface with a better red, or add your own with [**New Color...**](setup-editor.html#a-color-the-surface-doesnt-have).

EDGEmat is built around that. The color picker shows only the colors the layer's surface has, a filter narrows them by words such as `dark red`, and each [surface page](surfaces.html#finding-the-right-color) sorts its colors by how close they are to one you name. A new color goes into a copy of the surface in your project, so the game's own surface stays as it is.

## Words you'll meet

| Word | Means |
|---|---|
| **Material** | How one part of a garment looks: its colors, wear and shine. A garment has one or more |
| **Multilayered material**, or layered material | A material built from a stack of layers. Most clothing uses them, and they are the ones EDGEmat recolors |
| **Layer** | One coat in the stack: a surface, a color and a mask |
| **Surface** | One kind of stuff, such as a leather, a denim or a chrome: a grey texture plus the list of colors and finishes it can take. In the game's files, an `.mltemplate` |
| **Setup** | The file that holds a material's stack of layers, an `.mlsetup`. Recoloring changes a setup |
| **Mask**, **mask set** | A mask is a black-and-white image that says where one layer shows. A garment has one per layer. Together they are its mask set, an `.mlmask` |
| **Microblend** | A small detail pattern, such as wear, dirt, scratches or a print, that a layer can carry on top of its surface. These pages also call it a detail texture |
| **Mesh** | A garment's 3D shape, a `.mesh` file. The mesh also names the materials it wears |
| **Look** | One set of materials for a mesh: the same jacket shape in black, or in red. The game's files call it an appearance |
| **Body type** | V's body, feminine or masculine. Many garments have a separate mesh for each, so a recolor has to reach both |
| **Record id** | The game's internal name for an item, such as `Items.Pants_01_basic_01`. You use it to give the item to V |
| **Project** | Your mod project: a folder REDcode makes for your changes. It is the same kind of project WolvenKit uses, so these pages also say WolvenKit project |
| **Pack** | Turn a project into the one `.archive` file the game loads. REDcode does it |
| **The Desk** | EDGEmat's scratch area for garments you are working on, before they go into a project |

More terms are in the wiki's [glossary](../glossary.html).

## Why you might want it

| If you... | EDGEmat gives you |
|---|---|
| Want to recolor a jacket but don't know where to start | Type the jacket's name. EDGEmat finds its files and lays out its layers in plain words |
| Use MlsetupBuilder or WolvenKit today | The same layers, read through WolvenKit's own engine, with names in plain words. It also finds the files behind an item for you |
| Wonder which file a mod changed, or why a layer shows white | Open the mod's archive. EDGEmat reads its setups and flags what looks wrong |
| Want Claude to do it for you | Tools to find, describe, recolor and make materials: "make the punk jeans dark green" |
| Want a look the game doesn't have | Describe it ("dark green snakeskin") and wear it in the game minutes later: [Tutorial: worn leather](tutorial-worn-leather.html) |

## How it fits into EDGE

| Part | Role for EDGEmat |
|---|---|
| [REDbridge](../redbridge/) | Reads every game file, using WolvenKit's engine. EDGEmat needs it. REDcode installs it |
| [REDcode](../redcode/) | Recommended. With it, EDGEmat takes the game folder and REDbridge from REDcode, so there is nothing to set up. EDGEmat saves into REDcode's open project, REDcode packs it for the game, and REDcode's 3D viewer shows EDGEmat's materials. REDcode 0.10.19 or later draws all of them |
| [REDnode](../rednode/) | Optional, in the game. Its Console gives V the item you changed, and it lets REDcode swap your mod into the running game |
| Claude and other assistants | EDGEmat's MCP server lets an AI assistant find, describe, recolor and make materials. Whatever the buttons can do, an assistant can do too. [EDGEchat](../edgechat/) connects it for you |
| [EDGEkit](../edgekit/) | The EDGEkit app has EDGEmat built in. In VS Code, the EDGEkit extension pack installs it with the other EDGE tools |

EDGEmat builds its list of game materials from your own game the first time it runs. So it ships no game data, and it stays current after game patches. It makes no network calls of its own, except to an image service you chose, when you press Generate.

## Status

**A preview, released.** The latest is EDGEmat 0.6.0 (2027-01-02), on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgemat), [Open VSX](https://open-vsx.org/extension/edgemodders/edgemat), [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/35422) and [GitHub](https://github.com/Edgemodders/EDGEmat/releases), with its MCP server on npm ([`@edgemodders/edgemat-mcp`](https://www.npmjs.com/package/@edgemodders/edgemat-mcp)) and its core for other tools ([`@edgemodders/edgemat-core`](https://www.npmjs.com/package/@edgemodders/edgemat-core)). Windows only. Its 3D looks need REDcode 0.10.19 or later.

**New in 0.6.0:** [Match a Picture](match-a-picture.html), the game's surfaces that look like a picture, built in layers on a part. [Make a Surface from a Picture](match-a-picture.html#make-a-surface-from-a-picture), for a material the game doesn't have. [The Looks editor](looks.html), to add, change and hide a mesh's looks. [View in Shadow Box](view-in-3d.html#in-the-games-own-light-the-shadow-box), a material as your running game draws it. Find is now called [Game Items](game-items.html), and every view has a filter. Color swatches show a color as the game draws it: many were too dark. Connect an Assistant also connects Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode.

**New in 0.5.0:** [New Color](setup-editor.html#a-color-the-surface-doesnt-have), a color a surface lacks. [Compose a Material](desk.html#compose-a-material), a whole worn material from a base and layers, with no mask to paint.

| | |
|---|---|
| **Works, and seen in the game** | Recoloring a garment's layers and saving them into a project, from Game Items and from the Desk. The command that gives V the item. New materials from words or a photo, on a garment, with their bumps raised over its folds. Game surfaces and game materials on a prop's parts, and on a game mesh's parts on the Desk. A material built from a picture, a surface made from one, and new, changed and hidden looks. A surface and a mesh in the Shadow Box. A new color on a surface, and a composed material (its dirt lighter in the game than in the 3D view). Recolors and new materials made by asking Claude |
| **Works, tested in VS Code** | Game Materials, surface pages, Game Items, the Project view, the color map and its zoom, opening setups from files and other mods. View in 3D's looks, each passed by eye, several beside the game: shine, bumps, glass, glow, car paint, decals, hair, skin and eyes, marked approximate |
| **Newer tools for assistants** | `mat_match`, `mat_match_build`, `mat_surface`, `mat_looks`, `mat_preview`, `mat_parts`, `mat_materials`, `mat_compose`, `mat_layer_part`, `mat_mesh_decal`, `mat_restyle`, `mat_reshape` and `mat_from_model`. Some were tested less than the rest: see [Assistants](assistants.html#newer-tools) |
| **Not there yet** | In the 3D preview: hair's own shading (dark hair looks lighter and glossier than in the game, [REDcode #56](https://github.com/Edgemodders/REDcode/issues/56)), the soft light through skin (skin looks a little waxy), a glow's halo, an eye's wetness, and the game's lighting. Recoloring materials that are not layered. Items added by other mods, in Game Items |
| **Waiting on another tool** | The menu on a part in REDcode's 3D view needs REDcode's next release, after 0.10.20. View in Shadow Box needs the Shadow Box from EDGEfab 0.2.2 |
| **Coming next** | The 3D view's light closer to the game's, and a game item's plain materials. The first steps toward Linux are in the code, but there is no Linux release yet. More materials for brand-new clothes and objects, for [EDGEfab](../edgefab/), the asset maker. Wardrobe Designer, an in-game app that restyles what V wears, is built and was tested in the game, but is not released yet |

Each version's changes are in EDGEmat's [changelog](https://edgemodders.github.io/EDGEmat/changelog.html), and the plan is in its [design](https://edgemodders.github.io/EDGEmat/design.html).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](install.html) | What you need, installing the preview, the first start |
| [Tutorial: recolor a jacket](tutorial-recolor.html) | From a jacket's name to a blue jacket on V. No key needed |
| [Game Items](game-items.html) | From a garment's name to its materials, for each body type, and the two ways into a project |
| [The Desk](desk.html) | Work in progress: your edits and variations, until they go into a project. A mesh's parts. The Project view |
| [The Looks editor](looks.html) | A mesh's looks: a new one, a part changed in one look only, a part hidden |
| [The setup editor](setup-editor.html) | A garment's layers in plain words, the color map, changing layers and Save to Project |
| [View in 3D](view-in-3d.html) | The garment on its mesh, with its colors, shine and bumps, in REDcode's viewer. And in your running game, in the Shadow Box |
| [Your mod in the game](in-the-game.html) | Pack, install, and the item to give V to wear what you changed |
| [New Material](new-material.html) | A material from words or a photo, put on a garment |
| [Match a Picture](match-a-picture.html) | Game surfaces that look like a picture, and a new surface from a photo |
| [Tutorial: worn leather](tutorial-worn-leather.html) | Leather pants from one line of words, in the editor |
| [Tutorial: snakeskin](tutorial-snakeskin.html) | Snakeskin pants by asking Claude |
| [Game Materials](game-materials.html) | Every surface and detail pattern in your game |
| [Surface pages](surfaces.html) | A surface's colors as named swatches, and the closest color to one you name |
| [Assistants](assistants.html) | Let Claude find, describe, recolor and make materials for you |
| [Settings and commands](settings.html) | Every setting, command and shortcut |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Credits

EDGEmat learns from [MlsetupBuilder](https://github.com/Neurolinked/MlsetupBuilder) by Neurolinked, the multilayered material editor many modders already know, and from [WolvenKit](https://github.com/WolvenKit/WolvenKit) and the [Cyberpunk 2077 modding wiki](https://wiki.redmodding.org/). EDGEmat is a new editor written from scratch: it studied how MlsetupBuilder behaves, and uses none of its code or data. It is an EDGEmodders project, not made with or endorsed by MlsetupBuilder's author, who has been contacted about it.

## Reference

- [EDGEmat docs](https://edgemodders.github.io/EDGEmat/): the [design](https://edgemodders.github.io/EDGEmat/design.html), the [behavior spec](https://edgemodders.github.io/EDGEmat/design/behavior.html), the [changelog](https://edgemodders.github.io/EDGEmat/changelog.html) and the [progress log](https://edgemodders.github.io/EDGEmat/progress.html)
- [Source and issues](https://github.com/Edgemodders/EDGEmat)
