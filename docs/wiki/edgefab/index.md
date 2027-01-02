---
title: EDGEfab
nav_title: Overview
section: EDGEfab
order: 0
description: "EDGEfab, the EDGE platform's asset maker for Cyberpunk 2077: props from a 3D model or from words, looks for the game's own props and cars, buildings, and things V wears, in VS Code or by asking an AI assistant."
reviewed: 2027-01-02
---

# EDGE<span class="y">fab</span>

EDGEfab is the EDGE platform's asset maker for Cyberpunk 2077. It runs inside VS Code. Give it a textured 3D model, or describe an object in words, and it makes a **prop**: an object that stands in the world, such as a vending machine, a crate or a lamp. EDGEfab gets it ready for the game and puts it into your mod project. From there you place it in Night City with [EDGEbuilder](../edgebuilder/). It also makes buildings from the city's own pieces, looks of your own for the game's cars, and things V can wear. An AI assistant such as Claude can do every step for you.

> **EDGEfab 0.2.2 is a preview**, released on 2027-01-02. See [Status](#status).

**New here?** Read this page, then [Install and set up](install.html), then follow [Tutorial: your first prop](first-prop.html). It takes about 30 minutes.

{% include shot.html caption="EDGEfab in VS Code" src="/assets/shots/edgefab/index-overview.png" alt="VS Code with EDGEfab selected in the activity bar: the Desk with four props and the Library in the side bar, and the Pictures tab open on a red vending machine drawn from four sides, with its history of five pictures beside it." shows="VS Code with EDGEfab's icon selected in the activity bar: the Desk and Library views in the side bar, and the Pictures tab open on a vending machine drawn from four sides." %}

| On this page | |
|---|---|
| [What it's for](#what-its-for) | Why a prop is more than a model |
| [What it can do](#what-it-can-do) | The features, each with its page |
| [What it costs](#what-it-costs) | Your own keys, and when they are used |
| [Words you'll meet](#words-youll-meet) | Prop, Desk, part, level of detail and the rest |
| [How it fits into EDGE](#how-it-fits-into-edge) | What it needs from the other tools |
| [Status](#status) | What was tested, and what comes next |
| [In this section](#in-this-section) | Every page |

## What it's for

A new object in Cyberpunk 2077 is more than a 3D model. The game wants a mesh in its own format with levels of detail, materials and textures it can read, an entity that makes it solid, and the right path for every file. That used to mean Blender, WolvenKit and a good deal of know-how. EDGEfab does those steps for you, from a model or from a sentence.

## What it can do

| You can | Where |
|---|---|
| **Make a prop from your words**: a picture first, drawn from four sides, which you change by words until it's right. Then a 3D model made from that picture | [Pictures](pictures.html), [3D models](models.html) |
| **Bring a model of your own**: a textured GLB, or a Blender, FBX or OBJ file | [The Desk](desk.html#bring-a-model-of-your-own) |
| **Change its shape in Blender**, by hand or with an assistant, and tidy it with one press | [Blender](blender.html) |
| **Get it ready for the game, without Blender**: real size, standing on its base, three levels of detail, named parts with a material each | [3D models](models.html#what-edgefab-does-to-a-model) |
| **Make painted lights really glow**, as strongly as you like | [3D models](models.html#glow) |
| **Give its parts the game's own materials**, one by one or all with one press | [Game materials](materials.html) |
| **Weather it, put decals on it, make it move** | [Looks and motion](looks.html) |
| **Start from the game's own props and cars**, and give them looks of your own | [Game props and cars](game-things.html) |
| **Make a building from words** and stand it in the city | [Buildings](buildings.html) |
| **Make a watch, glasses, a hat or a pouch V can wear** | [Things V wears](wearables.html) |
| **See one object alone in the running game** | [The Shadow Box](shadow-box.html) |
| **See it in 3D** with its textures, parts and levels of detail | [3D models](models.html#open-in-3d) |
| **Keep work in progress on the Desk**, across restarts | [The Desk](desk.html) |
| **Put it into your mod project**, solid, with its materials and an entity to place | [Add to Project](add-to-project.html) |
| **Keep it in the EDGE Library**, ready for every mod you make | [The Library](library.html) |
| **Ask Claude to do any of it** | [Assistants](assistants.html) |

## What it costs

EDGEfab is free. Making things **from words** uses two AI services, each with your own key and your own credit:

| Service | Used for | About | Needed? |
|---|---|---|---|
| [Tripo](https://platform.tripo3d.ai/) | The 3D model | 60 credits a model from a picture, 80 with High detail | For any model made from words |
| [OpenAI](https://platform.openai.com/) | The picture drawn first | A few cents a picture | Optional. Without it, Tripo makes the model from the words alone |

EDGEfab shows the cost and your Tripo balance **before** anything is paid. Everything else on these pages needs no key and makes no network calls: a model of your own, game materials, looks, cars, buildings, things V wears, Add to Project and the Library.

> **A free Tripo plan keeps the rights.** On a paid Tripo plan the models are yours to use and release. On a free plan Tripo keeps all rights, so those models can't go in a released mod. EDGEfab asks once which plan your key is on and marks each model. See [Install and set up](install.html#your-tripo-plan).

## Words you'll meet

| Word | Means |
|---|---|
| **Prop** | An object that stands in the world, such as a crate. With [Fit on Body](wearables.html) it can also be something V wears |
| **GLB** | A common file format for a 3D model with its textures inside, `.glb`. Blender exports it |
| **The Desk** | EDGEfab's scratch area for what you are making, kept across restarts until it goes into a project or the Library |
| **Picture** | The object drawn from four sides (front, left, back, right), which the 3D model is made from |
| **Part** | One named piece of a model, such as `body`, `front` or `base`, with its own material |
| **Look** | Another version of the same thing: a rusty one beside the clean one |
| **Level of detail** | A simpler copy of the model that the game switches to as you walk away, so it costs less to draw. EDGEfab makes three |
| **Entity** | The game file that puts a mesh in the world and makes it solid, an `.ent`. It is what you place |
| **Collision** | What makes a prop solid, so V can't walk through it |
| **Project** | Your mod project: a folder [REDcode](../redcode/) makes for your changes and packs into a mod |
| **The EDGE Library** | One folder all EDGE tools share, outside any project, for things you reuse: [The EDGE Library](../library.html) |

More terms are in the wiki's [glossary](../glossary.html).

## How it fits into EDGE

| Part | Role for EDGEfab |
|---|---|
| [REDcode](../redcode/) | Needed. It holds the mod project, shows models in 3D and packs the mod. It also brings REDbridge |
| [REDbridge](../redbridge/) | Writes the game's file formats. EDGEfab uses REDcode's |
| [EDGEmat](../edgemat/) | Materials. EDGEfab makes every material with EDGEmat's code. With EDGEmat installed, weathered looks go into your project, and you can change a part's material by hand |
| [Blender](blender.html) (not an EDGE tool) | Optional. Blender, FBX and OBJ files, Fix Mesh and Edit in Blender |
| [EDGEbuilder](../edgebuilder/) | In the game: finds your prop in the mod and places it |
| [REDnode](../rednode/) | In the game: lets REDcode swap your mod in while the game runs, so you see the prop without a restart. The [Shadow Box](shadow-box.html) runs on it |
| [EDGEchat](../edgechat/) and Claude | EDGEfab's MCP server lets an assistant use every feature. EDGEchat 0.2.1 connects it, with the other tools around it: [Assistants](assistants.html) |

EDGEfab comes with no game files, and it never changes your game: it writes into your project and onto the Desk. It makes no network calls of its own, except to Tripo and OpenAI when you ask for something that needs them.

## Status

**0.2.2, a preview, released on 2027-01-02** on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgefab), [Open VSX](https://open-vsx.org/extension/edgemodders/edgefab) and [GitHub](https://github.com/Edgemodders/EDGEfab/releases). Its page on [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/38605) opens soon. Windows only, tested with game version 2.5. New in 0.2.2: Blender files, game materials, looks and motion, the game's own props and cars, buildings, things V wears, and the Shadow Box.

| | |
|---|---|
| **Works, and seen in the game** | Props made from words and from a GLB, added to a project and placed with EDGEbuilder: solid, facing the right way, levels of detail clean, back after a game restart. Painted lights that glow. Game materials on a prop's parts. Weathering, decals and motion. Buildings placed in the city, solid. A car look of its own, on the Type-66. A watch, a ring, glasses, a hat and a pouch on V, with and without Equipment-EX. The Shadow Box |
| **Works, tested in VS Code** | The rest of the commands |
| **Not tried yet** | Cars other than the Type-66 in the game. A building on a steep slope |
| **Not there yet** | Clothing that bends with the body. Props with a skeleton and animations of their own. The insides of buildings. A new car from a model |
| **Coming next** | Clothing: a game garment reshaped by words, then new clothing fitted to both bodies. People are another tool's job, EDGEnpc. See the [build plan](https://edgemodders.github.io/EDGEfab/plan.html) |

Each version's changes are in EDGEfab's [changelog](https://edgemodders.github.io/EDGEfab/changelog.html), and every test with its result is on its [Tests page](https://edgemodders.github.io/EDGEfab/testing.html).

## In this section

| Page | What it covers |
|---|---|
| [Install and set up](install.html) | What you need, installing, your keys and your Tripo plan |
| [Tutorial: your first prop](first-prop.html) | From one sentence to a glowing vending machine standing in Night City |
| [The Desk](desk.html) | Work in progress: what each line means, and every action on it |
| [Pictures](pictures.html) | Generate from Words, and changing a picture by words in the Pictures tab |
| [3D models](models.html) | Generate 3D Model, detail and cost, parts, size, glow, and the 3D view |
| [Blender](blender.html) | Blender, FBX and OBJ files, Fix Mesh, Edit in Blender |
| [Game materials](materials.html) | Match Materials, Use a Game Material, painted rust and drawings |
| [Looks and motion](looks.html) | Weathering, recipes, decals, and parts that move |
| [Game props and cars](game-things.html) | The game's own things, with looks of yours |
| [Buildings](buildings.html) | From words to the city |
| [Things V wears](wearables.html) | Fit on Body, and the item it becomes |
| [The Shadow Box](shadow-box.html) | One object alone in the running game |
| [Add to Project](add-to-project.html) | The files EDGEfab writes, collision, getting the prop into the game, and the Project view |
| [The Library](library.html) | Props kept for every mod: add, change, update, and refresh a project |
| [Assistants](assistants.html) | Claude Code, EDGEchat and the MCP server: connecting, keys, every tool, examples |
| [Settings and commands](settings.html) | Every setting, command and menu |
| [Troubleshooting](troubleshooting.html) | What you see, and what to do |

## Reference

- [EDGEfab docs](https://edgemodders.github.io/EDGEfab/): the [build plan](https://edgemodders.github.io/EDGEfab/plan.html), the [changelog](https://edgemodders.github.io/EDGEfab/changelog.html), the [tests](https://edgemodders.github.io/EDGEfab/testing.html) and the [Library asset's shape](https://edgemodders.github.io/EDGEfab/library.html)
- [Source and issues](https://github.com/Edgemodders/EDGEfab)

EDGEfab is not affiliated with CD PROJEKT RED, Tripo or OpenAI. It reads and writes game files through [WolvenKit](https://github.com/WolvenKit/WolvenKit)'s engine, by way of REDbridge.
