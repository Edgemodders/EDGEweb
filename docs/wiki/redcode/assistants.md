---
title: Assistants and MCP
section: REDcode
order: 11
description: "Let Claude Code or another AI assistant work on your mod with REDcode's tools: which assistant fits, what it can do (game files, animations, lip sync, sectors, building in the world), the easy way to connect it with EDGEchat or REDcode's Connect an Assistant, and how to connect redcode-mcp by hand."
reviewed: 2027-01-02
---

# Assistants and <span class="y">MCP</span>

REDcode is built so an AI assistant can work on your mod with you. You don't need to know how a game file is laid out: ask in plain words, and the assistant finds the file, reads it, changes your project's copy, and packs the mod.

| On this page | |
|---|---|
| [Which assistant](#which-assistant) | REDagent or Claude Code |
| [What you can ask](#what-you-can-ask) | With an [example, start to finish](#an-example-start-to-finish) |
| [Building in the world](#building-in-the-world) | Add, copy, move and remove things in the city, and see where first |
| [What it can do](#what-it-can-do) | The tools, in groups |
| [Connect it: the easy way](#connect-it-the-easy-way) | EDGEchat, the EDGE plugin for Claude Code |
| [Connect it from REDcode](#connect-it-from-redcode) | **Connect an Assistant (MCP)...** in the Project view, with nothing else to install |
| [Connect it by hand](#connect-it-by-hand) | `redcode-mcp` from npm |
| [Tips for working with an assistant](#tips-for-working-with-an-assistant) | |

## Which assistant

EDGE has two assistants, for two kinds of mod:

| You want | Use | Where it runs |
|---|---|---|
| A mod made of **game files**: a look, a texture, a text, a stat, a sound | **Claude Code** with REDcode's tools. This page | On your desktop, in VS Code or a terminal |
| A mod that **runs in the game**: something on the HUD, a window, a reaction to what happens | [REDagent](../redagent/) | Inside the game |

**VS Code's own chat** has REDcode's tools with no setup at all, since REDcode 0.10.21, when its AI features are on. See [Connect it from REDcode](#connect-it-from-redcode).

**Claude Code** is Anthropic's AI assistant for working with files. It has its own account and its own cost, separate from EDGE: see [Claude Code's setup](https://code.claude.com/docs/en/setup). REDcode's tools reach it through **`redcode-mcp`**, a small program that gives an assistant the same engine the REDcode editor uses. [MCP](../glossary.html#mcp-server) is the standard that lets AI assistants use tools; any assistant that speaks it can use `redcode-mcp`.

## What you can ask

Once it's connected, for example:

> Find the texture for the Mantis Blades and show it to me.

> In my project, make the photo mode area light's radius 12 instead of its default.

> List every jacket in TweakDB with its price.

> Export every texture under my project's Archive folder to PNG.

> Find the revolver reload sound effects and save them to my desktop.

> Pin the sliding feet of the animation I made, then turn his head to the left at 2.5 seconds.

> In my project's copy of this sector, find every node with a streaming distance under 45 m and set it to 90.

> Write me a sector script that selects every light.

> Where in the city does this bench stand? List the nearest places first.

> Show me in the sector view where you would put a street lamp here.

{% include shot.html caption="An assistant using redcode-mcp" src="/assets/shots/redcode/assistants-an-assistant-using-redcode-mcp.png" alt="Claude Code in a terminal, asked which mesh the Arasaka samurai jacket uses and which materials it names. It called redcode twice and answers with the mesh&#39;s game path and its 20 materials, grouped by look." shows="Claude Code in a terminal answering a request about a game file, with its calls to redcode-mcp tools such as archive_search and cr2w_read visible." %}

### An example, start to finish

This exchange is illustrative: the wording will differ, the steps are what happens. The edit in it is one of the checks `redcode-mcp` was tested with.

> **You:** In my project, make the photo mode area light's radius 12.

| The assistant | You see |
|---|---|
| Searches the game's files for the light, and finds `base\entities\lights\photomode_arealight.ent` | Its search, and the path it found |
| Reads the file's components and finds the light's `radius` | The current value |
| Asks to write a changed copy into your project, at the same game path under `source\archive` | Claude Code's permission prompt. Allow it |
| Says what it changed | The file under **Archive** in REDcode's Project view (press **Refresh Project** if it isn't there yet) |

Then you take over: open the file in the [CR2W editor](editing.html) to check the value, and press **Pack and Install**. Or ask the assistant to pack. Installing and starting the game are yours, or EDGEdeck's tools' if you have [EDGEchat](../edgechat/).

## Building in the world

An assistant can put things into the city, and move or take out what the game placed there. It doesn't change the game's sector files: it writes a small sector of your own, and a file for ArchiveXL, into your project. Anyone who uses your mod needs [ArchiveXL](../glossary.html#game-and-modding-terms) installed.

**Tell it which place and which things.** Open the sector in REDcode's [3D view](sectors.html) and click the thing. The line under the view starts with its id, such as `exterior_-22_7_0_0#455.2`: paste that. You can also say it in words, and give the spot where V stands if the assistant can ask the game through REDnode.

This one is illustrative too. Keep VS Code open with a project.

> **You:** Put a street lamp beside `exterior_-22_7_0_0#455.2`. Show me first.

| The assistant | You see |
|---|---|
| Reads that thing's place from its sector, and looks for a street lamp among the game's meshes | Which lamp it picked |
| Draws the lamp where it would stand | The sector comes forward in VS Code, with the camera at the spot. The drawing is under **Assistant** in the **Tools** tab |
| Waits for your answer. You say: *"A metre further from the wall. Then build it, and make it solid."* | The lamp drawn at its new place |
| Asks to write it into your project: the lamp, with a collision box fitted to it | Claude Code's permission prompt. Allow it |
| Says what it wrote | The new sector under **Archive**, and a file ending `.archive.xl` under **Resources**, in the Project view |

Then press **Pack and Install**, and start the game. Press **Take Away** in the **Tools** tab when you no longer need the drawing.

More you can ask for:

| You ask | What happens |
|---|---|
| *"Copy this light and this bench to the other side of the street"* | It finds both, and adds copies of them at the new places. The originals stay |
| *"Move the parked car two metres back and take out the bin"* | It writes the car as moved and the bin as removed. Both are the game's own, so this applies to everyone who installs your mod |
| *"Take out the third piece of this fence"* | Only that one copy of the fence goes. The pieces beside it stay |
| *"Which sectors are within 50 metres of here?"* | It lists them, with their level and kind, to open in REDcode |

Good to know:

- If one part of a request can't be done, **nothing is written**, and it tells you everything that is wrong.
- Nothing changes in the game until you pack, install and start it again.
- A copied device or other **entity** can lose what its sector said about its parts, such as how bright a light in it is. A copied light or mesh keeps everything.
- The 3D drawing needs REDcode 0.10.21 or later running in VS Code. The rest works without.
- For building by hand, in the running game, use [EDGEbuilder](../edgebuilder/).

**How far it's tested.** New meshes, lights, effects, collision, copies, and things moved, resized and taken out were all seen in the game. The drawing in the sector view was tested by script.

## What it can do

| Group | The assistant can |
|---|---|
| Archives | Search the game's files, list folders, extract files, and look inside a mod's `.archive` on disk |
| Game files | Read any game file as WolvenKit JSON, write one from JSON, and open a file to read or change it part by part |
| Textures and hashes | Decode a texture to PNG, and turn file hashes into paths |
| Meshes | Find the items in TweakDB that wear a mesh, with their `.app` looks |
| Project | Export to Raw, import from Raw, and pack, as REDcode's buttons do |
| TweakDB | List record types and records, read a record or one value, search by words |
| Texts | Find the game's on-screen texts (LocKeys) by key or words, in any of its languages, including the texts your project changes |
| Sounds | Find sound effect events by name or tag, save their sounds as `.opus` files, and replace sound effects in your project from WAV files |
| Animations | Make an animation from words with [Uthana](../glossary.html#uthana) (it costs you money, so the assistant asks you first), from a `.glb`, or in place of a game animation, for an average man or woman, a big man, or V on V's own skeleton; list the ones you made. Then edit one as REDcode's [Edit tab](../edgeanim/editing.html#editing-a-made-clip) does: read its steps and where its feet slide, and add, change or remove steps (trim, loop, key a bone, pin a foot or hand, layer another animation, put an item in V's hand, turn V's view). Steps you changed in REDcode and haven't applied are kept: the assistant sees them and asks you before it would drop them. It asks too before it rebuilds an animation whose tree you changed by hand |
| Lip sync | List the characters with lip sync and a character's lines, scene by scene; read one line's lip sync as curves; and turn a spoken line, with its timing from [EDGEwave](../edgewave/assistants.html), into the game's lip sync, from its letters or from [the voice itself](lipsync.html#lips-from-the-voice), make stretches stronger, later or smoother, and write it into your project with its voice. See [the Lip Sync editor](lipsync.html) |
| Sectors | List a sector's nodes, filtered by class, mesh, a value (such as a streaming distance under 45) or a box in the world; read one in full; change values in a project's copy. The game's copy is refused |
| The whole world | With the [world index](sectors.html#the-world-index) built: list what stands in a box anywhere in the city, by kind or by file, find [every copy of a mesh](sectors.html#find-every-copy), and find the sectors that reach into one |
| Building in the world | Find the sectors near a place and what each holds, and write a scene into your project: meshes, entities, lights, decals, effects and collision, copies of the game's own things, and things the game placed moved, changed or taken out. See [Building in the world](#building-in-the-world) |
| Showing you a place | Draw marks, boxes, areas and meshes over a sector in REDcode's [sector view](sectors.html#an-assistant-shows-you-a-place), or light up the things it means, and take them away again |
| Sector scripts | List and run your [sector scripts](sectors.html#sector-scripts), read one, and write a new one, which REDcode's **Scripts** menu lists at once. A new script runs in REDcode only after you say yes. It also picks up the requests your scripts hand to an assistant, and marks them done |
| EDGE Library | Save a game file or a project file, with the files it needs, as an item in the [EDGE Library](../library.html), a made animation included |
| The game | Start Cyberpunk 2077 for a test, windowed at a small size or in REDcode's [game tab](viewers.html#the-game-in-a-tab), wait until REDnode answers, and close it again, putting your window mode and size back. Claude Code asks you every time before it starts or closes the game, in every permission mode |

It never changes the game's archives. When it edits a game file, it writes a changed copy: into your project, or wherever you ask. Every edit can be reversed: ask the assistant to undo its last change.

**How far it's tested.** Each group of tools was checked with an MCP client against the game when it was added: the archive, game file and texture tools, the TweakDB tools, the sound list tools, the text tools, the mesh tool, export and import, the Library tool, the lip sync tools, and the sector and script tools. The animation editing tools were also tested in the game: an assistant pinned an animation's feet and turned its head, and it played so. An assistant writing a script that REDcode then listed and ran was tested by hand, and so were the game tools: started, checked and stopped the game by themselves. Packing, sound import, reading a mod's archive and making animations through `redcode-mcp` have no check of their own on record beyond answering; they call the same code as REDcode's buttons, which were tested by hand.

The [MCP docs](https://edgemodders.github.io/REDcode/mcp.html) and the [package README](https://github.com/Edgemodders/REDcode/blob/main/packages/redcode-mcp/README.md) list every tool.

## Connect it: the easy way

Use **[EDGEchat](../edgechat/)**, the EDGE plugin for Claude Code. One install connects `redcode-mcp` together with the other EDGE tools (REDnode, EDGEdeck, EDGEmat), and teaches Claude how Cyberpunk's files fit together.

1. Set up REDcode as on [Install and set up](install.html), so the game and REDbridge are found.
2. Follow [Install EDGEchat](../edgechat/install.html).
3. In Claude Code, run `/edge:setup`. It checks each connection and says what is missing.

Then come back here and try a request from [What you can ask](#what-you-can-ask). EDGEchat may carry a slightly older `redcode-mcp` than the newest on npm. That is fine for most requests, but showing you a place in the sector view needs 0.11.0: if Claude says it has no tool for that, EDGEchat hasn't got it yet.

> **Don't connect it twice.** If you add `redcode-mcp` by hand or from REDcode and also install EDGEchat, Claude Code has two copies of the same tools. `/edge:setup` finds servers added by hand that duplicate the plugin's and tells you how to remove them, and so does REDcode's **Connect an Assistant (MCP)...**. Pick one way.

## Connect it from REDcode

For Claude Code without EDGEchat, or another assistant, when you'd rather not install anything else. REDcode carries `redcode-mcp` inside it, and one menu item hands it to your assistant.

**VS Code's own chat needs nothing.** With VS Code 1.101 or later and its AI features on, it sees REDcode's tools by itself. That goes for that chat only: Claude Code is connected as below, and [EDGEkit](../edgekit/) has VS Code's chat switched off.

1. Open the **`...`** menu at the top of REDcode's **Project** view. **Connect an Assistant (MCP)...** is in a group of its own at the end. It is also in the command palette (`Ctrl+Shift+P`) as **REDcode: Connect an Assistant (MCP)...**.
2. REDcode looks for assistants on your PC and lists what it found. Pick one:

| Pick | Does |
|---|---|
| **Connect Claude Code**, **Connect Codex** | Registers REDcode's server through the assistant's own command, for every session, in place of an older registration of the same name |
| **Connect Claude Desktop**, **Gemini CLI**, **Cursor**, **Windsurf** or **OpenCode** | Writes one entry in that assistant's own settings file. REDcode keeps a copy of the file beside it first, and leaves every other entry as it is |
| **Copy the Claude Code command**, or the **Codex** one, or another assistant's entry | Copies the same thing, to put in place yourself |
| **Copy a JSON entry** | Copies the server's entry for any other MCP client's settings file |
| **Reveal the server file** | Shows the server's start file, for an MCP client you set up by hand |

3. Start a new session of that assistant, in your project's folder, and ask it to find a game file.

A **Connect** row shows only for an assistant REDcode finds, and says how that one is connected now.

{% include shot.html caption="Connect an Assistant, in REDcode 0.10.20. It has a row for each assistant found since 0.10.21" src="/assets/shots/redcode/assistants-connect-an-assistant.png" alt="REDcode's Connect an Assistant (MCP) list: Connect Claude Code, Copy the Claude Code command, Copy a JSON entry and Reveal in File Explorer, each with a line on what it does." shows="The quick pick with a Connect row for each assistant found (such as Claude Code, Codex and Cursor), one saying connected, then the copy rows, Copy a JSON entry and Reveal the server file." %}

| You see | It means |
|---|---|
| "REDcode is connected to Claude Code." | Done. If REDcode doesn't know your game folder yet, it says to run **REDcode: Set Game Folder** first |
| A message that it didn't work, with **Copy the Command** or **Copy the Entry** | Put it in place by hand. **Show Log** says what went wrong |
| "connected by the EDGE plugin" on the row | [EDGEchat](../edgechat/) already brings REDcode's tools. REDcode adds nothing beside it |
| "connected twice", and "every tool runs twice" | Both are there. **Copy the Remove Command** gives you the line that takes REDcode's own entry out. Run it in a terminal |
| A settings file it leaves alone | The file has comments, or isn't plain JSON, so REDcode doesn't touch it. **Copy the Entry** and add it yourself |

Good to know:

- Nothing is connected until you pick something in this list.
- The server is copied to `%LOCALAPPDATA%\REDcode\mcp`, and REDcode brings that copy up to date each time it starts. It also tells it of a new REDbridge or game folder when you change them in REDcode. So it stays in step with REDcode, with no update of its own.
- It runs with Node.js 20 or later when your PC has it, and otherwise with VS Code's own program, so you need not install Node.
- It is the same server as the npm package below, with the same tools, built into this REDcode.

## Connect it by hand

For another assistant, or Claude Code without EDGEchat, from npm. `redcode-mcp` is published there as [`@edgemodders/redcode-mcp`](https://www.npmjs.com/package/@edgemodders/redcode-mcp). You register it with your assistant once. [Connect it from REDcode](#connect-it-from-redcode) does the same without npm or Node.js.

**You need:** REDcode set up as on [Install and set up](install.html) (so REDbridge and the game are found), and [Node.js](https://nodejs.org/) 20 or later. VS Code doesn't have to be running: `redcode-mcp` starts REDbridge itself.

In a terminal:

```powershell
claude mcp add redcode -- npx -y @edgemodders/redcode-mcp
```

On Windows, if Claude Code can't start the server, register it through `cmd` instead, because `npx` is a `.cmd` script there:

```powershell
claude mcp add redcode -- cmd /c npx -y @edgemodders/redcode-mcp
```

Then start Claude Code and ask away. Other MCP clients take the same command: `npx -y @edgemodders/redcode-mcp`.

See [Connect Claude Code](../connect-claude-code.html) for the other EDGE servers, REDnode and EDGEdeck, which add powers of their own.

### How it finds REDbridge and the game

On a PC where REDcode is set up, nothing more is needed: the server reads REDcode's own settings. To point it somewhere else, it looks in this order: the command line, then environment variables, then VS Code's settings.

| What | Command line | Environment | REDcode setting |
|---|---|---|---|
| REDbridge.exe, or its folder | `--bridge <path>` | `REDBRIDGE_EXE` | `redcode.bridgePath` |
| The game folder | `--game <path>` | `REDCODE_GAME_PATH` | `redcode.gamePath` |
| A per-user .NET runtime | `--dotnet-root <path>` | `DOTNET_ROOT` | `redcode.dotnetRoot` |

An empty environment variable counts as unset, so REDcode's settings still apply. Prefer the command line or REDcode's setting for .NET. Setting `DOTNET_ROOT` for your whole Windows account breaks other .NET programs.

For example:

```powershell
claude mcp add redcode -- npx -y @edgemodders/redcode-mcp --bridge "D:\Tools\REDbridge" --game "D:\Games\Cyberpunk 2077"
```

### Good to know

- The server starts REDbridge on the first tool call, which takes about 7 seconds longer. After 15 minutes without a call REDbridge ends, to free about 1 GB of memory, and the next call starts it again. While the assistant has a game file open for editing, it stays.
- [**Stop REDbridge**](troubleshooting.html#redbridge-and-memory) in REDcode frees the assistant's one too, when it isn't busy.
- The first TweakDB call takes about 12 seconds, as in REDcode.
- If REDbridge stops, the next call starts it again. Files the assistant had open for editing are closed by that, so it has to open them again.
- It works with the REDbridge that REDcode installs.
- `redcode-mcp` needs no key of its own. The assistant you connect it to has its own account and its own costs.
- `redcode-mcp` 0.11.0 is the latest, released with REDcode 0.10.21. It works with REDbridge 0.24.0 or later, and REDcode 0.10.21 brings 0.26.0. With REDbridge 0.24.0, building in the world is limited: a request that needs more is refused whole, and the message names each part. Every tool says whether it only reads or also changes something, for assistants such as Codex that ask by that. The animation tools take your Uthana key from the shared store you set in the [Keys view](settings.html#the-keys-view), or from the `UTHANA_API_KEY` environment variable.
- REDnode adds two more tools when REDcode is open, through REDnode's own MCP server: `redcode__project`, the project open in REDcode, and `redcode__display`, the game's window mode and resolution with the sizes it offers. See [REDnode](other-tools.html#rednode).

## Tips for working with an assistant

- **Start in your project's folder,** so "my project" means something to the assistant. In VS Code, open the project folder (**File**, **Open Folder...**) and start Claude Code there. In a terminal, go to the folder first: `cd "C:\path\to\my_jacket"`, then `claude`.
- **Ask it to explain first.** "What does this `.ent` file do?" is a good start before "change it".
- **Check before you pack.** Open the changed file in the CR2W editor, or ask the assistant what it changed, and ask it to undo anything you don't want.
- **It knows the format's rules.** The tools tell the assistant the three rules of the file format (see [Why a value looks different after saving](editing.html#why-a-value-looks-different-after-saving)), so it edits `components`, not `compiledData`.
- **For looks and colours,** [EDGEchat's recolor walkthrough](../edgechat/recolor.html) shows a whole mod made this way.
