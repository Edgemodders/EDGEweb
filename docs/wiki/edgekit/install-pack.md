---
title: Install the EDGEkit extension pack
nav_title: Install the extension pack
section: EDGEkit
order: 3
description: "Install the EDGEkit extension pack in VS Code or VSCodium to get the EDGE tools there in one go: what it installs in each editor, first steps, updates and uninstalling."
reviewed: 2026-12-20
---

# Install the <span class="y">EDGEkit</span> extension pack

The EDGEkit extension pack is one extension that installs the published EDGE extensions for you. It is for modders who want to stay in VS Code or VSCodium. If you'd rather have one app with everything built in, [install the EDGEkit app](install.html) instead. The pack itself has no features: it is a list, and installing it installs everything on the list.

**It is a preview**, like the EDGE extensions inside it. Expect rough edges, and tell us about them.

## What you need

| You need | Notes |
|---|---|
| [VS Code](https://code.visualstudio.com/) 1.80 or later, or [VSCodium](https://vscodium.com/) | |
| Windows, 64-bit | The EDGE tools read the game's files through REDbridge, which runs on Windows only. On other systems only the theme and Redscript IDE install |
| Cyberpunk 2077 | For the EDGE tools to be useful |

## What it installs

| Extension | What it does | In VS Code | In VSCodium |
|---|---|---|---|
| [REDcode](../redcode/) for Cyberpunk 2077 | The modding workspace: browse the game's archives, edit game files, view textures, meshes and sounds, pack mod projects | Yes | Yes |
| [EDGEdeck](../edgedeck/) | The mod manager | Yes | Yes |
| [EDGEmat](../edgemat/) | The material editor: find a garment's materials, recolor them, make new ones from your words | Yes | Yes |
| [EDGEwave](../edgewave/) | The sound studio: edit, mix and re-voice the game's sounds | Yes | Yes |
| [EDGEquest](../edgequest/) | The quest maker: read the game's quests, write your own | Yes | Yes |
| [EDGEhack](../edgehack/) | The quickhack editor | Yes (from pack 0.7.1) | Yes |
| [EDGEfab](../edgefab/) | The asset maker: props from a 3D model or your words | Yes | Yes |
| [EDGEmap](../edgemap/) | The map maker: new cities for the game's map screen, baked into a mod | Yes (from pack 0.8.0) | Yes (from pack 0.8.0) |
| [EDGEanim](../redcode/edgeanim-vscode.html) | Animations on a body in 3D with a timeline, over REDcode. Windows x64 | Yes (from pack 0.9.0) | Yes (from pack 0.9.0) |
| [EDGEfx](../edgefx/) | The effects editor: the game's sparks, fire and smoke, changed and played in the game | Yes (from pack 0.9.0) | Yes (from pack 0.9.0) |
| [REDsave](https://edgemodders.github.io/REDsave/) | The save game manager | Yes | Yes |
| REDnode HUD | A dark theme in the EDGE house style | Yes | Yes |
| Redscript IDE, by jac3km4 | Language support for redscript, the game's scripting language | Yes | No |

The two editors get their extensions from different places: VS Code from Microsoft's Marketplace, VSCodium from [Open VSX](https://open-vsx.org/). The pack lists only what each place has: Redscript IDE isn't on Open VSX.

New EDGE tools join the pack as they are published. If you installed an older pack, your editor updates it and installs what was added.

**The pack doesn't include the AI assistant.** For that, install Claude Code and then EDGEchat: see [EDGEchat's Install and connect](../edgechat/install.html).

## Install it

1. Open the **Extensions** view (`Ctrl+Shift+X`).
2. Search for **EDGEkit** and pick the one published by Edgemodders (id `edgemodders.edgekit`).
3. Press **Install**. VS Code installs the pack and every extension in it.

When it finishes, each tool has its own icon in the activity bar, the strip down the left edge of the window: REDcode, EDGEdeck, EDGEmat, EDGEwave, EDGEquest, EDGEhack, EDGEfab, EDGEmap, EDGEanim, EDGEfx and REDsave.

Or install it from a terminal:

```powershell
code --install-extension edgemodders.edgekit
```

The listings: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgekit) and [Open VSX](https://open-vsx.org/extension/edgemodders/edgekit).

{% include shot.html caption="The EDGEkit pack in the Extensions view" src="/assets/shots/edgekit/install-pack-extensions.png" alt="VS Code's Extensions view with EDGEkit selected: its page with the Install button and, under Details, Extension Pack (10) listing REDscript IDE, REDcode for Cyberpunk 2077, REDnode HUD, EDGEdeck, EDGEwave, EDGEmat and more." shows="VS Code's Extensions view with EDGEkit selected, its Extension Pack tab listing the EDGE extensions." %}

## After installing

The pack installs the extensions; each still has its own first steps.

| Extension | First steps |
|---|---|
| REDcode | Run **REDcode: Install REDbridge** from the command palette (`Ctrl+Shift+P`) to fetch the engine it needs. See [REDcode](../redcode/) |
| EDGEdeck | Click the EDGEdeck icon in the activity bar and follow its Set up steps. See [Install and set up EDGEdeck](../edgedeck/install.html) |
| EDGEmat | Build its material library from your game once. See [Install and set up EDGEmat](../edgemat/install.html) |
| EDGEwave | Needs REDcode set up and a REDcode project. See [Install and set up EDGEwave](../edgewave/install.html) |
| EDGEquest | See [Install and set up EDGEquest](../edgequest/install.html) |
| EDGEhack | Needs REDcode set up. See [Install and set up EDGEhack](../edgehack/install.html) |
| EDGEfab | Needs Windows x64. A Tripo key only to make props from words. See [Install EDGEfab](../edgefab/install.html) |
| EDGEmap | Click its icon, then **New Map**. Add to Project needs REDbridge, which REDcode fetches. See [EDGEmap](../edgemap/) |
| EDGEanim | Needs REDcode 0.10.20 or later, set up. See [EDGEanim in VS Code](../redcode/edgeanim-vscode.html) |
| EDGEfx | Needs REDcode set up; its Game Tab needs REDcode 0.10.20. See [Install and set up EDGEfx](../edgefx/install.html) |
| REDnode HUD | Optional: pick it with **Preferences: Color Theme** |

## Updates

Each extension updates itself, as VS Code extensions normally do. When a new EDGE tool is published, a new version of the pack adds it. The latest pack is 0.9.0 (2026-12-20), which added EDGEanim and EDGEfx. Before it, 0.8.0 added EDGEmap, 0.7.0 EDGEfab, and 0.7.1 EDGEhack in VS Code.

## Uninstalling

Uninstalling the pack offers to remove its extensions too. You can keep or remove each one on its own. If you remove EDGEdeck, press **Undo deploy** in EDGEdeck first, so your game folder goes back to how it was (see [Uninstalling EDGEdeck](../edgedeck/install.html#uninstalling)).
