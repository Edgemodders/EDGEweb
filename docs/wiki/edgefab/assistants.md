---
title: EDGEfab and AI assistants
nav_title: Assistants
section: EDGEfab
order: 15
description: "Let Claude make props for you with EDGEfab: what to ask, connecting Claude Code, the keys the server needs, using it beside EDGEchat, every tool with examples, and other assistants."
reviewed: 2027-01-02
---

# EDGEfab and <span class="y">assistants</span>

Whatever you can do with EDGEfab's buttons, an AI assistant can do too. You ask in plain words, such as "make me a rusty oil drum, 0.9 m tall, and add it to my project", and the assistant draws it, makes it 3D, sizes it and puts it in your mod.

It works because EDGEfab comes with an **MCP server**: a small program that offers EDGEfab's abilities to an assistant as tools. [MCP](../glossary.html#mcp-server) is the standard way AI assistants use tools. The assistant on this page is [Claude Code](https://claude.com/claude-code), Anthropic's assistant that runs in a terminal or inside VS Code.

| On this page | |
|---|---|
| [What you can ask](#what-you-can-ask) | Examples, and what comes back |
| [Connect Claude Code](#connect-claude-code) | Three steps |
| [Keys for the server](#keys-for-the-server) | Only for making things from words |
| [EDGEfab with EDGEchat](#edgefab-with-edgechat) | The whole trip, from words to the game |
| [A prop by chat, step by step](#a-prop-by-chat-step-by-step) | A worked example |
| [The tools](#the-tools) | All of them, with what they take |
| [Other assistants](#other-assistants) | Agents in VS Code, other clients, npm |
| [Good to know](#good-to-know) | Cost, privacy, and what it can write |

## What you can ask

| Ask | What happens | Needs a key |
|---|---|---|
| "What's on my EDGEfab Desk?" | The props and pictures there, with size, parts and license | No |
| "Make a prop from `D:\Models\crate.glb` and set it to 0.6 m tall." | The model is prepared for the game and waits on the Desk | No |
| "Draw a rusty blue oil drum with a hazard sticker." | A picture from four sides, on the Desk. Claude shows it to you | OpenAI |
| "Change picture 2 of the vending machine so the screen is cracked." | That picture, changed by your words, as a new picture | OpenAI |
| "Make the vending machine 3D from picture 5, 2 m tall." | Claude says the cost, then Tripo makes the model, in parts | Tripo |
| "Make its painted lights glow, bright." | A glow map from the painted lights | No |
| "Rename it Neon vending machine and add it to my project `D:\Mods\NeonProps`." | The game files, in your project | No |
| "Put the oil drum in my Library, under Production/Props." | A Library prop, ready for any project | No |
| "Which props in `D:\Mods\NeonProps` are newer in the Library? Update them." | The list, then the newer ones copied in | No |
| "Match my vending machine's parts to game materials, and tell me why you picked each." | A game material on each part that is one surface, pictures left alone | No |
| "Weather the barrel's body as if it stood in the harbour for years." | A new look, the clean one kept | No |
| "Make a four-storey Kabuki corner block with a shop, and stand it where V is." | A building, placed in your project. It reads V's place through REDnode | No |
| "Give the Type-66 a dark blue look with rust on the edges, and add it to my project." | A car of its own in your mod | No |
| "Put the watch on V's left wrist and make it an item called Night Watch." | The prop fitted on both bodies, an item at the next Add to Project | No |
| "How many Tripo credits do I have?" | Your balance, and the plan recorded. Never the key | Tripo |

Claude works on the same [Desk](desk.html) and [Library](library.html) as the extension. A picture Claude draws shows in the Pictures tab at once, and a prop you made by hand is there for Claude.

{% include shot.html src="/assets/shots/edgefab/assistants-claude-code-making-a-prop-with-edgefab.png" caption="Claude Code changing a prop's picture with EDGEfab" alt="Two tabs side by side: EDGEfab's Pictures tab with a red vending machine whose glass is cracked, and a Claude Code chat asked to give picture 1 of the vending machine cracked glass, answering that take 2 is made and take 1 is unchanged" shows="A Claude Code session answering 'give it cracked glass' with EDGEfab's fab_picture, and the new picture in the Pictures tab beside it." %}

## Connect Claude Code

The server comes with the EDGEfab extension. You need Claude Code installed.

1. In VS Code, open the command palette (`Ctrl+Shift+P`) and run **EDGEfab: Connect an Assistant (MCP)...**.
2. Choose **Connect Claude Code**. If EDGEfab is connected already, the row says "connected".
3. Start a **new** Claude Code session. A session that was already open doesn't see the new tools.

| What you should see | |
|---|---|
| After step 2 | "EDGEfab is connected to Claude Code. Start a new Claude Code session and ask it to make a prop." |
| After step 3 | Ask "Which EDGEfab tools do you have?": Claude lists tools whose names start with `fab_`. Or run `claude mcp list` in a terminal: `edgefab` shows as connected |

{% include shot.html caption="Connect an Assistant" src="/assets/shots/edgefab/assistants-connect-an-assistant.png" alt="The Connect an Assistant (MCP) list in VS Code: Connect Claude Code, Connect Codex, a row to copy each one&#39;s command, Copy a JSON entry for other MCP clients, and Reveal the server file." shows="The Connect an Assistant (MCP) list in VS Code: a row for each assistant found on the PC, with whether EDGEfab is connected, and the rows to copy a command or a JSON entry." %}

This connects EDGEfab for every Claude Code session on your PC, whichever folder you start it in. Connecting again replaces the earlier connection. You don't need to install anything else: without [Node.js](https://nodejs.org/) 20 or later, the server runs with the copy built into VS Code.

**By hand.** **Copy the Claude Code command** gives you the same thing as one line to run in a terminal:

```text
claude mcp add --scope user edgefab -- "node" "C:\Users\<you>\AppData\Local\EDGEfab\mcp\edgefab-mcp.cjs"
```

If EDGEfab can't find Claude Code's `claude` command, it offers to copy this line for you.

## Keys for the server

Without any key, the server still prepares models you bring, sizes them, makes them glow, renames them, adds them to projects and runs the Library. **Only making things from words needs keys**: `OPENAI_API_KEY` for pictures and `TRIPO_API_KEY` for 3D models.

Since EDGEfab 0.2.0 the server reads them from **REDcode's Keys**, the store every EDGE tool shares, through REDbridge 0.18.0 or later (it comes with REDcode 0.10.16). Nothing goes in Claude Code's settings or your environment:

1. Set the keys once, in EDGEfab or in REDcode's [Keys view](../redcode/settings.html#the-keys-view): see [Your keys](install.html#your-keys).
2. Start a new Claude Code session and ask: "Is EDGEfab's Tripo key set?"

The server reads each key when a tool needs it, so a key set or changed in REDcode's Keys counts at once. REDcode's Keys view lists **EDGEfab MCP** among the tools that read it.

| What you should see | |
|---|---|
| The keys are read | Claude answers that the key is set, where it comes from, and your credit balance. It never sees or shows the key itself |
| "No OpenAI API key" or "No Tripo API key" | No key is set in REDcode's Keys. Set it there, then ask again |
| "needs REDbridge 0.18.0 or later" | Update REDcode, or run **REDcode: Update REDbridge** |
| "OpenAI refused the key" | The key is wrong, revoked, or belongs to a project that is switched off. Make a new one |

> **An environment variable still wins.** If `TRIPO_API_KEY` or `OPENAI_API_KEY` is set in Windows (the way 0.1.0's server read its keys), the server uses it over REDcode's Keys. Any program you run can read such a variable, so remove it once your keys are in REDcode's Keys.

Tell Claude your Tripo plan once ("my Tripo plan is paid"), so each model is marked as yours: see [Your Tripo plan](install.html#your-tripo-plan). If you already answered in EDGEfab, the server knows.

## EDGEfab with EDGEchat

[EDGEchat](../edgechat/) is the EDGE plugin for Claude Code. From EDGEchat 0.2.1 one install connects seven tools, **EDGEfab included**, with EDGEfab 0.2.1. With EDGEchat you don't connect EDGEfab as above: if you did before, remove that copy, or Claude sees every `fab_` tool twice (`/edge:setup` explains how). EDGEchat's **REDbridge.exe** setting is the REDbridge EDGEfab uses, and the keys come from REDcode's Keys or EDGEchat's own key settings.

Together they cover the whole trip from a sentence to the prop standing in the game:

| Step | Tool | Connected by |
|---|---|---|
| Draw it, make it 3D, size it, glow, rename | **EDGEfab** (`fab_` tools) | EDGEchat, or Connect an Assistant |
| Add it to the project | **EDGEfab** | EDGEchat, or Connect an Assistant |
| Give its parts game materials, weather it | **EDGEfab** | EDGEchat, or Connect an Assistant |
| Make a material of your own | [EDGEmat](../edgemat/assistants.html) (`mat_` tools) | EDGEchat |
| Pack the project into a mod | [REDcode](../redcode/assistants.html) | EDGEchat |
| Install the mod, or turn it off | [EDGEdeck](../edgedeck/assistants.html) | EDGEchat |
| Swap it into the running game, spawn it, look at it | [REDnode](../rednode/agents.html) | EDGEchat |

With both connected, one message can go the whole way:

> Draw a neon noodle stand sign on a metal post. When I say it looks right, make it 3D at 3 m tall, make the neon glow bright, and add it to my project `D:\Mods\NeonProps`. Then pack the project and swap it into my running game.

REDnode asks for your OK inside the game before the first swap. To be asked before anything that costs credits, say so in your message. To place the prop, use EDGEbuilder in the game: [Tutorial, step 9](first-prop.html#9-place-it).

| Good to know | |
|---|---|
| Install EDGEchat | [Install and connect](../edgechat/install.html). `/edge:setup` checks its seven connections |
| Game materials on a part | EDGEfab's own `fab_material` does it on the Desk: [Game materials](materials.html) |
| All EDGE connections, side by side | [Connect Claude Code](../connect-claude-code.html) |

## A prop by chat, step by step

Each row is one thing you say, and the tool call Claude makes for it. You never type the tool calls: they are here, in short form, so you can read what Claude did.

**1. "Draw a battered cyberpunk vending machine with glowing product shelves."**

```json
{ "tool": "fab_picture", "words": "a battered cyberpunk vending machine with glowing product shelves" }
```

A new prop on the Desk with picture 1. Claude shows you the four views.

**2. "Make the cabinet red and the glow blue."**

```json
{ "tool": "fab_picture", "prop": "a_battered_cyberpunk_vending_machine_wit", "from": 1, "words": "make the cabinet red and the glow blue" }
```

Picture 2, changed from picture 1. Picture 1 is kept.

**3. "Good. Make it 3D from picture 2, 2 m tall."**

```json
{ "tool": "fab_make", "from": "picture", "prop": "a_battered_cyberpunk_vending_machine_wit", "take": 2, "height": 2 }
```

About 60 Tripo credits and four minutes. The prop on the Desk becomes a model, in parts.

**4. "Make the lights glow, and call it Neon vending machine."**

```json
{ "tool": "fab_glow", "prop": "a_battered_cyberpunk_vending_machine_wit", "action": "paint", "strength": 3 }
{ "tool": "fab_rename", "prop": "a_battered_cyberpunk_vending_machine_wit", "name": "Neon vending machine" }
```

**5. "Add it to my project D:\Mods\NeonProps."**

```json
{ "tool": "fab_add", "prop": "neon_vending_machine", "project": "D:\\Mods\\NeonProps" }
```

Claude answers with the entity's game path, `neonprops\props\neon_vending_machine\neon_vending_machine.ent`, and what to do next: pack, then place.

## The tools

You never have to name a tool: ask in plain words and the assistant picks.

| Tool | Does | Same as | Key |
|---|---|---|---|
| `fab_picture` | Draws an object from four sides. With `prop` and `from`, changes that picture by words. With `prop` alone, draws a new one into the same prop | [Pictures](pictures.html) | OpenAI |
| `fab_make` | Makes a prop: `from: "file"` (a `.glb`, or a `.blend`, `.fbx` or `.obj` with Blender), `from: "picture"` (a picture, any of them with `take`), or `from: "tripo"` (words alone) | Import a Model, [Generate 3D Model](models.html) | Tripo, except from a file |
| `fab_size` | Sets a prop's height in metres | [Set Size](models.html#size) | |
| `fab_glow` | `paint` makes painted lights glow, `strength` sets how strongly, `off` stops it | [Glow](models.html#glow) | |
| `fab_desk` | Lists the Desk: each prop's name, size, parts, pictures and license | [The Desk](desk.html) | |
| `fab_rename` | Renames a prop, its files and materials too | [Rename](desk.html#rename) | |
| `fab_fix` | Tidies a prop's shape with Blender, or undoes it | [Fix Mesh](blender.html#fix-mesh) | |
| `fab_edit` | Opens a prop in Blender, takes its saves back, says what the last save gave, or undoes the edits | [Edit in Blender](blender.html#edit-in-blender) | |
| `fab_material` | Shows each part, finds the game's surfaces, sets one, matches every part, sorts painted wear and drawings, keeps a spot as painted | [Game materials](materials.html) | |
| `fab_weather`, `fab_decal` | Weathering or one of the game's decals, as a new look. Recipes too | [Looks](looks.html) | |
| `fab_motion` | Makes a prop or a part move by itself | [Add Motion](looks.html#add-motion) | |
| `fab_wear` | Places a prop on V's two bodies, and names the item | [Things V wears](wearables.html) | |
| `fab_open` | Finds one of the game's own props and puts it on the Desk. Lists what a project holds | [A game prop](game-things.html#a-game-prop) | |
| `fab_vehicle`, `fab_vehicle_look` | A game car and its looks, and a look of your own, into a project | [A game car](game-things.html#a-game-car) | |
| `fab_building` | Kits, a building from words, its changes, and its place in the city | [Buildings](buildings.html) | |
| `fab_shadowbox` | Shows a prop or a car in the Shadow Box. Installs the box, when you ask | [The Shadow Box](shadow-box.html) | |
| `fab_add` | Puts a prop into a project, from the Desk or from the Library. Adding it again keeps the materials that didn't change and the parts given another material | [Add to Project](add-to-project.html) | |
| `fab_library` | Lists a Library folder. Sets the Library's folder or your game folder, when you say where | [The Library](library.html) | |
| `fab_library_add` | Adds a Desk prop to the Library, or updates it there | Add to Library | |
| `fab_library_edit` | Brings a Library prop back onto the Desk to change | Edit on the Desk | |
| `fab_refresh` | Says which of a project's Library props are newer in the Library, and copies them in | Refresh Project from Library | |
| `fab_tripo` | Whether a Tripo key is set, your plan and your credit balance. Records your plan | | Tripo |

What the main tools take:

| Tool | Inputs |
|---|---|
| `fab_picture` | `words`. Optional: `prop` (a Desk prop to draw into), `from` (the number of the picture to change), `name` |
| `fab_make` | `from`. Then `file`, or `prop` with optional `take`, or `prompt`. Optional: `name`, `height` in metres, `detail` (`standard` or `high`), `parts` (on by default), `plan` |
| `fab_glow` | `prop`, `action`. Optional: `amount` 0 to 1 (how much counts as a light, 0.5 by default), `strength`, `material` (one part) |
| `fab_add` | `prop`, `project`. Optional: `from` (`desk` or `library`), `name`, `mod` (the folder under `source\archive`), `collision` (`physical`, `box` or `none`). Adding it again: `textures` (`keep-unchanged` or `remake`) and `parts` (`keep` or `model`). The answer's `kept` and `swapped` say what stayed |
| `fab_library_add` | `prop`. Optional: `folder` (such as `Production/Props`), `useGamePath`, `collision` |

## Other assistants

| Assistant | How |
|---|---|
| Agents inside VS Code 1.101 or later | Nothing to do: VS Code lists EDGEfab among its MCP servers. For pictures and models it needs the same Windows environment variables |
| Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf, OpenCode | **Connect an Assistant (MCP)...** has a row for each one it finds on your PC. For all but Codex it adds its entry to the app's own settings file, and keeps a copy of the file beside it. Close Claude Desktop first. Codex asks you before the tools that can cost credits |
| Another MCP client | **Copy a JSON entry** in the same list, for the client's settings file |
| Without VS Code | The same server is on npm as `@edgemodders/edgefab-mcp`. It needs Node.js 20 or later |

The JSON entry looks like this:

```json
{
  "edgefab": {
    "command": "node",
    "args": ["C:\\Users\\<you>\\AppData\\Local\\EDGEfab\\mcp\\edgefab-mcp.cjs"]
  }
}
```

The server file is at `%LOCALAPPDATA%\EDGEfab\mcp\edgefab-mcp.cjs`, the same path for every version. Each update of the extension refreshes it, so a connection keeps working. **Reveal the server file** in the Connect list shows it.

## Good to know

- **It spends your credit.** `fab_picture` costs a few cents of OpenAI credit each time. `fab_make` from a picture or from words costs Tripo credits. The server tells Claude the cost, and Claude should tell you before it pays. If you want to be asked every time, say so at the start: "ask me before anything that costs credits".
- **It doesn't change the game's own files.** The server writes onto the Desk, into the Library, and into the project you name. Only `fab_shadowbox` puts something in the game folder: the Shadow Box, when you ask for it, and a preview of what you show.
- **No telemetry.** Its only network calls go to OpenAI and Tripo, with your keys, when you ask for a picture or a model. Claude Code talks to Claude with your own account.
- **While it adds a prop**, the server starts its own REDbridge. That is normal.
- Connected, but Claude doesn't see the tools, or a key isn't found? See [Troubleshooting](troubleshooting.html#assistants).
