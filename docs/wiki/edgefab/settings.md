---
title: EDGEfab settings and commands
nav_title: Settings and commands
section: EDGEfab
order: 16
description: "Every EDGEfab setting, command, button and menu entry, the environment variables it reads, and where it keeps its files."
reviewed: 2027-01-02
---

# Settings and <span class="y">commands</span>

| On this page | |
|---|---|
| [Settings](#settings) | |
| [Commands in the palette](#commands-in-the-palette) | `Ctrl+Shift+P`, then type EDGEfab |
| [Buttons and menus](#buttons-and-menus) | The views, the Pictures tab, the Explorer, REDcode |
| [Environment variables](#environment-variables) | Keys, mostly for assistants |
| [Where EDGEfab keeps things](#where-edgefab-keeps-things) | Folders |

## Settings

Open VS Code's Settings (`Ctrl+,`) and search for **EDGEfab**.

| Setting | Values | Default | Does |
|---|---|---|---|
| **Collision** (`edgefab.collision`) | `physical`, `box`, `none` | `physical` | How a prop added to a project is solid: see [Collision](add-to-project.html#collision) |
| **Generate In Parts** (`edgefab.generateInParts`) | on, off | on | Generated models come in named parts, a material each. Costs Tripo 20 to 30 credits more, and EDGEfab asks the height: see [Parts](models.html#parts) |
| **Replace All Materials** (`edgefab.replaceAllMaterials`) | on, off | off | [Match Materials](materials.html#match-materials) also changes parts that have a game material already. Locked parts never change |
| **Unlock Cars** (`edgefab.unlockCars`) | on, off | on | A car look in a project comes with a script that makes the car V's: see [The car in your mod](game-things.html#the-car-in-your-mod) |
| **Give Worn Items** (`edgefab.giveWornItems`) | on, off | on | Something V wears comes with a script that gives V the item once: see [Make it an item](wearables.html#make-it-an-item) |
| **Blender Path** (`edgefab.blenderPath`) | a path | empty | Where Blender is. Empty, EDGEfab finds it: see [Which Blender](blender.html#which-blender) |

In `settings.json`:

```json
{
  "edgefab.collision": "physical",
  "edgefab.generateInParts": true
}
```

Three more choices are kept by EDGEfab itself, not in VS Code's settings, because assistants share them:

| Choice | Set with |
|---|---|
| Your Tripo plan, paid or free | **EDGEfab: Set Tripo Plan (Paid or Free)** |
| The Library's folder | **Set the Library Folder...** in the Library view's **`...`** menu. Shared with every EDGE tool |
| Your own folder in game paths | **Set Your Folder in Game Paths...** in the same menu |

## Commands in the palette

| Command | Does |
|---|---|
| **EDGEfab: Import a Model...** | A model of your own onto the Desk |
| **EDGEfab: Generate from Words...** | A picture first, or straight to 3D |
| **EDGEfab: Open a Game Prop...**, **Open a Game Car...** | One of the game's own onto the Desk |
| **EDGEfab: Make a Building...**, **Building Kits...** | [Buildings](buildings.html) |
| **EDGEfab: Stop Watching Blender** | Ends [Edit in Blender](blender.html#edit-in-blender). Also on the status bar |
| **EDGEfab: Open the Wiki** | This section, in an editor tab |
| **EDGEfab: Set Tripo Key**, **Clear Tripo Key** | Your Tripo key, in REDcode's Keys (Clear points you to REDcode's Keys view) |
| **EDGEfab: Set OpenAI Key**, **Clear OpenAI Key** | Your OpenAI key, the same way |
| **EDGEfab: Set Tripo Plan (Paid or Free)** | Which plan your Tripo key is on |
| **EDGEfab: Connect an Assistant (MCP)...** | Connects Claude Code and the other assistants on your PC: see [Assistants](assistants.html) |
| **EDGEfab: Set the Library Folder...** | Where the EDGE Library lives |
| **EDGEfab: Set Your Folder in Game Paths...** | Your own folder for Library props' game files |
| **EDGEfab: Refresh Project from Library...** | Newer Library versions into the open project |
| **EDGEfab: Show Log** | Everything EDGEfab did, with file paths and errors. Look here first when something fails |

EDGEfab has no keyboard shortcuts of its own, except `Ctrl+Enter` in the Pictures tab, which is **Edit Picture**.

## Buttons and menus

**The Desk**

| Where | Entry |
|---|---|
| Top of the view | **Import a Model...**, **Generate from Words...**, **Filter...**, **Search...**, **Refresh**, and the book button for the wiki. Under **`...`**: **Open a Game Prop...**, **Open a Game Car...**, **Make a Building...**, **Building Kits...**, **Connect an Assistant (MCP)...** |
| A model's right-click menu | **Add to Project**, **Add to Library...**, **Open in 3D**, **Open Tripo's Preview**, **Reveal in File Explorer**, **Set Size...**, **Make the Painted Lights Glow...**, **Glow Strength...** and **Stop the Glow** (when it glows), **Match Materials**, **Use a Game Material...**, **Weather a Part...**, **Put a Decal On...**, **Add Motion...**, **Fit on Body...**, **Fix Mesh**, **Edit in Blender**, **View in Shadow Box**, **Rename...**, **Delete** |
| A part's right-click menu | **Use a Game Material...**, **Edit in EDGEmat**, **Painted On...**, **Lock**, **Add Motion...** |
| A car's right-click menu | **Switch Look...**, **Change Look...**, **Delete a Look...**, **View in Shadow Box** |
| A building's right-click menu | **Change Building...**, **Undo Building Change**, **Place in the City...** |
| On a picture's line | **Generate 3D Model...**, **Open the Pictures** |
| A picture's right-click menu | **Generate 3D Model...**, **Edit Picture...**, **Open the Pictures**, **Reveal in File Explorer**, **Rename...**, **Delete** |

**The Pictures tab**

| Button | Does |
|---|---|
| **Generate 3D Model** | Makes the 3D model from the picture in view |
| **Edit Picture** (`Ctrl+Enter`) | Changes the picture in view by your words |
| **Draw Picture** | Draws a new picture from your words alone |
| **Cancel** | Stops a picture being drawn |

**The Library**

| Where | Entry |
|---|---|
| Top of the view | **Filter...**, **Search...**, **Refresh Project from Library...**, **Refresh the Library**, and under **`...`**: **Set the Library Folder...**, **Set Your Folder in Game Paths...** |
| A prop's right-click menu | **Add to Project**, **Open in 3D**, **Edit on the Desk**, **Reveal in File Explorer** |
| A model file's right-click menu | **Make a Prop**, **Reveal in File Explorer** |

**Project and Game Assets**

| Where | Entry |
|---|---|
| [Project view](add-to-project.html#the-project-view) | **Filter...**, and on a prop **Open in EDGEmat**, **Reveal in REDcode**, **Copy Entity Path** |
| [Game Assets](game-things.html#the-game-assets-view) | **Filter...**, **Search...**, and on a mesh **Add to Desk**, **View in REDcode**, **Copy Game Path**, **View in Shadow Box** |

**REDcode**

| Where | Entry |
|---|---|
| The cube button on its 3D view | **Open in EDGEfab** |
| A mesh in its Game Assets and Project views | **Open in EDGEfab** |

**VS Code's Explorer**

| Where | Entry |
|---|---|
| Right-click a `.glb`, `.gltf`, `.blend`, `.fbx` or `.obj` file | **Make a Prop (EDGEfab)** |

## Environment variables

| Variable | Read by | For |
|---|---|---|
| `TRIPO_API_KEY` | The extension and the MCP server | Your Tripo key. It wins over the key in REDcode's Keys |
| `OPENAI_API_KEY` | The extension and the MCP server | Your OpenAI key, the same way |
| `EDGEFAB_REDBRIDGE` | The MCP server | The REDbridge.exe to use, or the folder it is in, for everything the server does with game files and keys. EDGEchat sets it. Without it, the server uses REDcode's `redcode.bridgePath`, then PATH (since 0.2.1; 0.2.0 read it for keys only) |

You don't need them: the extension and the MCP server both read REDcode's Keys. See [Keys for the server](assistants.html#keys-for-the-server).

## Where EDGEfab keeps things

| What | Where |
|---|---|
| The Desk | `%LOCALAPPDATA%\EDGEfab\desk\<name>.prop.asset`. A car is a `.vehicle.asset`, a building a `.building.asset` |
| What it made once from your game's files | `kits`, `dolls` and `preview` beside the Desk. Safe to delete: EDGEfab makes them again |
| The MCP server | `%LOCALAPPDATA%\EDGEfab\mcp\edgefab-mcp.cjs` |
| Your Tripo plan and your game folder name | In `%LOCALAPPDATA%\EDGEfab` |
| Where the Library is | `%APPDATA%\EDGE\library.json`, shared by every EDGE tool |
| Your keys | REDcode's Keys, shared by every EDGE tool (`%APPDATA%\Edgemodders\keys`, encrypted for your Windows user) |
| A prop in a project | `<project>\source\archive\<project>\props\<name>\` and the same under `source\raw` |

Inside a prop's folder on the Desk:

```text
neon_vending_machine.prop.asset\
    asset.json                        its name, id, source, license and history
    source\raw\neon_vending_machine\
        neon_vending_machine.glb      the model for the game
        view.glb                      the same model with its textures, for the 3D view
        original.glb                  the model as it arrived
        neon_vending_machine_<part>_basecolor.png, _normal.png, _orm.png
        prepared.json                 size, parts, levels of detail, glow, notes
        picture\1\, picture\2\ ...    each picture: the four views and the sheet
```

You can read these files freely. Change them through EDGEfab, so its records stay true.
