---
title: REDbridge
nav_title: Overview
section: REDbridge
order: 0
description: "REDbridge, the helper program that reads and writes Cyberpunk 2077's game files for the other EDGE tools: what it is, whether you need to do anything, whether it is safe, and its status."
reviewed: 2026-12-31
---

# RED<span class="y">bridge</span>

REDbridge is a small helper program that reads and writes Cyberpunk 2077's game files for the other EDGE tools. It has no window. You don't open it or use it yourself: the tools download it with one click and start it when they need it. Inside, it uses the same code as [WolvenKit](https://github.com/WolvenKit/WolvenKit), the community's main modding tool.

{% include shot.html caption="REDbridge at work" src="/assets/shots/redbridge/index-edgedeck-footer.png" alt="The EDGEdeck page scrolled to its footer: the library folder, last deploy, disk use, and a green dot beside REDbridge 0.12.1 (WolvenKit 10.0.0)." shows="The footer of the EDGEdeck page in VS Code, with the green dot and the version of the running REDbridge." %}

**New here?** You most likely don't need to read further. When a tool needs REDbridge, it offers a **Get REDbridge** or **Install REDbridge** button: press it. Come back if a tool says REDbridge is missing or too old: [Troubleshooting](troubleshooting.html).

| On this page | |
|---|---|
| [What it's for](#what-its-for) | What each tool does with it |
| [Do I need to do anything?](#do-i-need-to-do-anything) | Usually one click |
| [Is it safe?](#is-it-safe) | What it can and can't reach |
| [Status](#status) | The current release |
| [For tool makers](#for-tool-makers) | Where the reference is |

## What it's for

Cyberpunk 2077 keeps its models, textures, sounds and game data packed inside `.archive` files, in formats only specialist tools can read. WolvenKit is the community's tool for that, built over years. REDbridge puts WolvenKit's reading and writing code in a program the EDGE tools can call, so each tool doesn't have to learn the game's formats again.

You notice REDbridge through what the other tools can do with it:

| Toolkit | What REDbridge lets it do |
|---|---|
| [EDGEdeck](../edgedeck/) | See [conflicts inside mod archives](../edgedeck/conflicts.html), and list what is in an archive |
| [REDcode](../redcode/) | Browse and open the game's files, view models and textures, look up items and texts, and pack your mod |
| [EDGEbuilder](../edgebuilder/) | List the game's models, and your mods', with their sizes and looks. [Bake a scene](../edgebuilder/baking.html) into a mod |
| [EDGEmat](../edgemat/), [EDGEwave](../edgewave/), [EDGEquest](../edgequest/) | Read and write the game's materials, sounds and spoken lines |
| [REDnode](../rednode/) | Mods you allow can read the game's files while you play |
| AI assistants | Claude and other assistants reach the same abilities through REDcode's connection for assistants. [EDGEchat](../edgechat/) sets it up for you |

REDbridge can also read what the game itself placed in the world. EDGEbuilder will use that for a world map and an inspector, which are planned.

## Do I need to do anything?

Usually one click, once.

| You use | What to do |
|---|---|
| EDGEdeck | Press **Get REDbridge** in the Set up group |
| REDcode | Press **Install REDbridge** when REDcode asks at its first start |
| Only tools in the game, such as EDGEbuilder | Press **Get REDbridge** in REDnode's Mod Manager. If EDGEdeck or REDcode already fetched a copy, REDnode uses that one and you do nothing |

REDbridge needs Microsoft's free .NET 10 runtime. EDGEdeck and REDnode install it for you, and REDcode offers to. After that, each tool tells you when a newer REDbridge is out.

[Install and update](install.html) has the details: where each copy goes, which version each tool needs, and installing by hand.

## Is it safe?

- **It runs only on your PC**, and only while a tool needs it. The tool that started it stops it again.
- **Only the tool that started it can talk to it.** REDbridge opens no network port. It takes requests from the program that launched it and from nothing else.
- **In the game, you decide.** A REDnode mod can use REDbridge only after you switch on **Allowed** for it in the Mod Manager, because REDbridge can read and write files. See [Permissions](../rednode/mod-manager.html#permissions).
- **Its source is public.** REDbridge is open source, under the GPL-3.0 licence, as WolvenKit is.

## Status

**Released.** The latest is REDbridge 0.26.0 (2026-12-31), for game 2.5 and 2.51, built with WolvenKit 10.0.0-beta.1. 0.26.0 lays roads and cables along a curve, adds traffic lanes for the game's cars and people, and bakes a ground of your own from a height picture: the part V walks on, and now the part that is seen (see [Building into the world](building.html)). It reads the game's sound banks, so EDGEwave can find every sound an event plays. A model imported for a particle effect can take the game's own mesh layout, and the import now warns when a model has no vertex colour, which makes it draw invisible in a particle effect. And several tools sending it requests at the same moment no longer make one fail. 0.25.0 lets EDGEbuilder, and tools of your own, build more into the world and change what the game placed: lights, particles, effects, decals and invisible collision; copies of things the game placed; and the game's own things moved, scaled, given another look, or removed whole, one copy or one collision shape at a time. See [Building into the world](building.html). It also imports a picture whose path is very long (260 characters or more), which failed before as "invalid data". 0.24.0 imports a mask set (`.masklist`) whose masks come in three or more sizes without one of them coming out wrong: an `.mlmask` keeps only two sizes, so REDbridge scales the in-between masks up to the largest first, and says which it scaled. It also reads four of the game's world sectors that it could not read before, for REDcode's world index, and says what in them it left out. 0.23.0 fixes REDbridge closing with `Stack overflow.` while reading a very deep file, such as a body's animation graph (`woman_base_deformations.animgraph`), for REDcode. 0.22.0 adds a second download with .NET 10 built in, for Linux under Proton, where .NET can't be installed: REDnode 0.81.0 and later fetch it there. It also keeps the game's window drawn right in REDcode's coming Game view when the window changes size or your monitors use different scaling. 0.21.0 reads, for each mesh in a world sector, the distances at which the game hides it: a stand-in mesh for distance goes when you come close, and detail goes from far. It also reads every copy of an occluder (a shape the game uses to skip drawing what is behind it) and gives each copy its own box. Both are for REDcode's sector view. 0.20.0 lets REDcode's file editor read and change what is packed inside a world sector, such as each copy of an instanced mesh, which before was one block of data. It also lists a sector's variants (the versions of an area that quests switch between) and the sectors that installed mods and your own project add, for REDcode's sector layers. And it can hold the game's window inside a VS Code tab, for REDcode's coming Game view; that part is off unless REDcode asks for it. 0.19.0 names Uthana in the shared key store, and an animation imported from Blender no longer crashes the game when it starts, for REDcode's Animation Tools. 0.18.0 keeps the EDGE tools' shared AI service keys, for REDcode's Keys view: only a tool that asks for the key store when it starts REDbridge can read them, so REDnode's mods cannot. 0.17.0 reads where each member of a synced animation stands, for REDcode's synced sets, and fixes animations that collapsed to one point or moved too fast. 0.16.0 removes things such as doors from the game's own world, for EDGEbuilder. 0.15.0 imports animations from Blender. 0.14.0 reads the game's animations without unpacking them, for EDGEdirector's animation index. It is on [GitHub](https://github.com/Edgemodders/REDbridge/releases), and the tools fetch it from there.

| | |
|---|---|
| **Runs on** | Windows, 64-bit, with the .NET 10 runtime |
| **Game version** | 2.5 and 2.51. On a game kept at 2.31, see [Game 2.31](install.html#game-231) |
| **Used by** | EDGEdeck, REDcode, REDnode, EDGEbuilder, EDGEmat, EDGEwave, EDGEquest and EDGEchat |
| **In the game** | The baking it does for EDGEbuilder passed its tests in game 2.5: baked objects are in the world, solid, and drawn at the distance the scene sets. On 2.51, 0.25.0's particles, effects, decals, lights, collision, copies, removals, and moves, scales and new meshes of the game's own things were seen working in the game, and so were 0.26.0's roads, cables, traffic lanes and ground V walks on; a changed look or character, and 0.26.0's seen ground, are not yet seen there ([details](building.html#what-has-been-seen-in-the-game)) |
| **On Linux** | Under Proton, the build with .NET inside (0.22.0 and later) runs in the game's prefix. A Linux program of its own is planned, not scheduled |

What changed in each release is in the [changelog](https://github.com/Edgemodders/REDbridge/blob/main/CHANGELOG.md).

<a id="reading-and-building-the-world"></a><a id="solid-objects"></a>

## For tool makers

REDbridge answers requests in JSON from the program that starts it. If you are making a tool of your own, the reference is on REDbridge's side, not here:

| You want | Read |
|---|---|
| Every method, by group, and how a program talks to REDbridge | The [README](https://github.com/Edgemodders/REDbridge#readme) |
| Each method's parameters, with examples: reading the world's sectors (`sector.find`, `sector.nodes`), sizes and looks (`mesh.info`), baking with solid objects (`sector.build`), and animations (`anims.info`, `project.export` with `animations`) | The [changelog](https://github.com/Edgemodders/REDbridge/blob/main/CHANGELOG.md) |
| Using REDbridge from a REDnode mod | REDnode's [overlay apps guide](https://edgemodders.github.io/REDnode/overlay-apps.html#the-games-files-through-redbridge) |
| Using it from an AI assistant | [REDcode's MCP server](https://edgemodders.github.io/REDcode/mcp.html) |
| Building REDbridge from source | The [REDbridge docs](https://edgemodders.github.io/REDbridge/) |

For what baking does from a user's side, such as which objects end up solid, see EDGEbuilder's [Baking](../edgebuilder/baking.html) page.

REDbridge is GPL-3.0 because it includes WolvenKit's GPL-3.0 code. The tools that use it keep their own MIT licence, and talk to it only as a separate program.

## In this section

| Page | |
|---|---|
| [Install and update](install.html) | How each tool gets REDbridge, which copy is used, versions, the .NET 10 runtime, installing by hand, removing it |
| [Building into the world](building.html) | For tool makers and hand-written scenes: lights, effects and solid objects, copies of the game's own things, and moving or removing what the game placed |
| [Troubleshooting](troubleshooting.html) | REDbridge missing, too old, or not starting |

## Reference

- [REDbridge docs](https://edgemodders.github.io/REDbridge/) and its [README](https://github.com/Edgemodders/REDbridge#readme)
- [Releases](https://github.com/Edgemodders/REDbridge/releases), [source and issues](https://github.com/Edgemodders/REDbridge)
