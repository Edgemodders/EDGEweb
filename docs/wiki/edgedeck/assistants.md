---
title: Assistants and the command line
nav_title: Assistants and command line
section: EDGEdeck
order: 13
description: "Let Claude or another AI assistant manage your mods through EDGEdeck: what you can ask, what it can and can't do, how to connect it with EDGEchat or by hand, and the edgedeck command line."
reviewed: 2027-01-01
---

# Assistants and the <span class="y">command line</span>

An AI assistant can do most of what you do in the Mods view: look at your mods, add them, turn them on and off, and deploy. That's the EDGE platform's idea: a tool you can use, an assistant can use too.

| On this page | |
|---|---|
| [What you can ask](#what-you-can-ask) | With examples |
| [What an assistant can and can't do](#what-an-assistant-can-and-cant-do) | |
| [Connect an assistant](#connect-an-assistant) | The easy way first |
| [Safety](#safety) | What asks you first |
| [The command line](#the-command-line) | For your own scripts |

## What you can ask

Once an assistant is connected, ask in plain words:

> Which of my mods are off?

> Add the zip in my Downloads folder and tell me if it conflicts with anything.

> What will the next deploy change?

> Deploy my mods and tell me what changed.

> Save my current setup as a loadout called "photo mode".

{% include shot.html caption="An assistant managing mods" src="/assets/shots/edgedeck/assistants-an-assistant-managing-mods.png" alt="Claude Code in a terminal, asked which mods conflict and to put the green badge coat above the blue one. It names two conflicts, says that green is now above blue and wins, and asks whether to deploy. Below it, EDGEdeck's Mods view with four mods, Badge Coat, Green above Badge Coat, Blue." shows="Claude Code in a terminal answering &quot;which of my mods conflict?&quot; using EDGEdeck's tools, and the Mods view in its new order." %}

## What an assistant can and can't do

| It can | It can't, yet |
|---|---|
| List your mods and look at one in full: files, sizes, where it came from, conflicts, and what a Nexus mod needs (since 0.35.0) | Download from Nexus, sign in to Nexus, check for updates or update mods |
| Add a mod from a file or folder on your PC | Get the frameworks |
| Add or refresh your own REDcode or WolvenKit project | See conflicts inside archives. It sees conflicts by file path only |
| Turn mods on or off, move them in the order, rename, remove | Make or change sections |
| Say what the next deploy will change | Start the game |
| Deploy everything or one mod, and undo a deploy | Move the library |
| List files changed in the game folder, and files in the game not from EDGEdeck (since 0.37.1) | Take files not from EDGEdeck out of the game |
| Save, switch and list loadouts | |
| List and import Vortex's mods | |

For the things in the right-hand column, use the buttons.

## Connect an assistant

Assistants reach EDGEdeck through **MCP**, the standard way AI assistants use tools (see the [Glossary](../glossary.html)). You don't need to know more than that: pick your row.

| You use | Do this |
|---|---|
| **Claude Code with EDGEchat**, the easy way, and what the EDGEkit app sets up | Nothing more. [EDGEchat](../edgechat/), the EDGE plugin for Claude Code, already connects EDGEdeck along with the other EDGE tools. See [Install EDGEchat](../edgechat/install.html) and [Connect Claude Code](../connect-claude-code.html) |
| **Agents built into VS Code** (VS Code 1.101 or later) | Nothing. They see EDGEdeck's tools as soon as EDGEdeck is installed |
| **Claude Code without EDGEchat** | Run **Connect an Assistant (MCP)...** and pick **Connect Claude Code**. See [The Connect list](#the-connect-list) below |
| **Codex** | The same command, **Connect Codex**. Not tried by the developer, who has no Codex |
| **Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode** | Since 0.38.0, the same command: **Connect Claude Desktop** and so on. It writes EDGEdeck's entry into that app's own settings file. See [Apps connected by their settings file](#apps-connected-by-their-settings-file) |
| **Another assistant that speaks MCP** | The same command can copy a settings entry for it |
| **No VS Code at all** | EDGEdeck's tools are also on npm: `claude mcp add edgedeck -- npx -y @edgemodders/edgedeck-mcp` adds them to Claude Code. They use the same library as the extension |

> **Connect it one way only.** If you have EDGEchat, don't also add EDGEdeck by hand: Claude would then see every EDGEdeck tool twice. If that has happened, the Connect list says **connected twice** (see below), and `/edge:setup` in Claude Code finds the copy you added by hand and explains how to remove it.

**Check that it worked:** start a new session and ask "Which of my mods are on?". The assistant should answer with the mods from your list.

### The Connect list

**Connect an Assistant (MCP)...** is in the Mods view's **`...`** menu, and in the command palette (`Ctrl+Shift+P`) as **EDGEdeck: Connect an Assistant (MCP)...**. Since 0.37.1 it shows the same choices as every EDGE tool with assistant tools:

| Row | What it does |
|---|---|
| **Connect Claude Code**, **Connect Codex** | One row for each of the two that EDGEdeck finds on your PC, saying how EDGEdeck reaches it now (table below). Picking it runs that assistant's own `mcp add` command for you, after removing an older EDGEdeck entry of yours. The next session has the tools |
| **Connect Claude Desktop**, **Connect Gemini CLI**, **Connect Cursor**, **Connect Windsurf**, **Connect OpenCode** | Since 0.38.0. One row for each of these apps whose settings folder is on your PC. Picking it writes EDGEdeck's entry, with your library, into the app's own settings file (below) |
| **Copy the ... command** | The same command, to paste in a terminal yourself. Not for an assistant the EDGE plugin already connects |
| **Copy the ... entry** | For each of the five apps: EDGEdeck's entry, to paste into the app's settings file yourself |
| **Copy a JSON entry** | For any other assistant that speaks MCP: an entry for its settings file |
| **Reveal the server file** | Shows the server file in File Explorer |

What a Connect row can say:

| It says | Meaning |
|---|---|
| connected | EDGEdeck's tools are there in every project |
| connected in this folder only | Your entry applies to the open folder alone. Connect adds it for every project |
| connected by the EDGE plugin | [EDGEchat](../edgechat/) brings EDGEdeck's tools already. Connect adds nothing, since a second entry would run every tool twice |
| connected twice | The EDGE plugin brings the tools and an entry of your own is there too. The row offers the line that removes your entry, to run yourself. EDGEdeck never removes anything itself |
| its ... command is not on the PATH | EDGEdeck found the assistant's settings folder, but not its command on the PATH. It also looks where the assistant's installer puts the command, and runs it from there |

Since 0.37.1 the server is copied to `%LOCALAPPDATA%\EDGEdeck\server`, and refreshed each time EDGEdeck starts. So updating EDGEdeck no longer leaves an assistant pointing at a folder that is gone. Without [Node.js](https://nodejs.org/) 20 or newer, the entry runs the server with the editor's own program.

Connect Claude Code, its server files and its copied command passed the developer's test. The **connected twice** line passed the developer's runs.

### Apps connected by their settings file

Since 0.38.0. Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode have no `mcp add` command for EDGEdeck to run. So their **Connect** row writes EDGEdeck's entry into the app's own settings file:

| App | Settings file | Entry |
|---|---|---|
| Claude Desktop | `%APPDATA%\Claude\claude_desktop_config.json` | `mcpServers.edgedeck` |
| Gemini CLI | `%USERPROFILE%\.gemini\settings.json` | `mcpServers.edgedeck` |
| Cursor | `%USERPROFILE%\.cursor\mcp.json` | `mcpServers.edgedeck` |
| Windsurf | `%USERPROFILE%\.codeium\windsurf\mcp_config.json` | `mcpServers.edgedeck` |
| OpenCode | `%USERPROFILE%\.config\opencode\opencode.json` | `mcp.edgedeck` |

When you pick the row, EDGEdeck:

1. keeps a copy of the file as it was, beside it: `<file>.<time>.edgedeck-backup`;
2. sets only EDGEdeck's own entry. Every other entry in the file stays as it was;
3. says what to do next (for Claude Desktop: quit it from its icon by the clock and start it again), where the entry is, and the name of the copy.

To undo it, put the kept copy back, or delete the `edgedeck` entry from the file.

A file that isn't plain JSON, for example a `.jsonc` with comments in it, is left untouched. EDGEdeck then offers **Copy the Entry**, so you can add it yourself.

Tested: Claude Desktop by the developer (after a restart it lists the mods). The writing of the file for all five passed by script. Gemini CLI, Cursor, Windsurf and OpenCode themselves were not tried: the developer has none of them.

The routes outside VS Code (`npx` and the npm package) need Node.js 20 or newer. If a copied command fails because `node` or `npx` isn't found, install it.

## Safety

- **Deploy, undo and remove ask first.** Those change the game folder or delete from your library, so they're marked as needing your say. Claude Code asks you before every one of them, in every permission mode, auto mode included.
- **The game must be closed.** Deploy and undo refuse while the game is running, as the buttons do.
- **One deploy at a time.** Since 0.37.1, a deploy or undo started while another runs in the same game folder, from VS Code, the command line or an assistant, is refused and says who is deploying. See [One deploy at a time](deploying.html#one-deploy-at-a-time).
- **What you see stays true.** The Mods view reloads by itself when an assistant changes your library or deploys.
- **Same rules as you.** An assistant goes through EDGEdeck, so it can only remove files EDGEdeck placed, and everything it deploys can be undone.

## The command line

For people who write scripts. The same engine runs from a terminal as the `edgedeck` command, which comes in the npm package with the assistant tools.

| To | Run |
|---|---|
| Try it without installing | `npx -p @edgemodders/edgedeck-mcp edgedeck <command>` |
| Install it once | `npm i -g @edgemodders/edgedeck-mcp`, then `edgedeck <command>` |

Add `--json` to any command for output a script can read.

| Command | Does |
|---|---|
| `list [--size]` | What's in the library, with sizes and status, and files in the game not from EDGEdeck. `--size` sorts by size |
| `mod <id>` | One mod in full: files, sizes, source, Nexus data, conflicts |
| `add <file or folder> [--name N] [--option FOLDER]` | Add a mod from a zip, 7z or rar, a single mod file or a folder. `--option` picks one of a download's option folders. The version comes from the file or folder name, as in the extension (`REDnode-0.98.1` is 0.98.1; since 0.37.1). A mod with a FOMOD installer installs with its saved choices when they still fit; otherwise it lists its options, and `--fomod-choices` gives them (an assistant does this for you) |
| `install-project <.cpmodproj> [--follow \| --keep-both]` | Add a REDcode or WolvenKit project's packed output, or refresh it, and turn it on. Beside a mod of the same name, `--follow` makes that mod follow this project and `--keep-both` adds the project as another version of it |
| `on <id>`, `off <id>` | Turn a mod on or off |
| `up <id>`, `down <id>` | Move it in the order (first wins conflicts) |
| `rename <id> [name]` | A name of your own for the mod, for all its versions. No name puts the original back |
| `remove <id>` | Remove it from the library |
| `deploy [--keep PATH...] [--restore PATH...] [--mod ID]` | Deploy. `--keep` and `--restore` answer the "changed in game folder" question per file; `--mod` deploys that mod's changes only. Writes a deploy report and prints where. Refuses while the game is running |
| `undo` | Undo deploy. Refuses while the game is running |
| `changes` | Files changed in the game folder since the last deploy |
| `pending` | What the next deploy would do, and why |
| `conflicts` | Conflicts by file path |
| `requirements <id>` | What a mod needs, down every level, as Nexus lists it, and whether the library has each on, off or not at all. A mod id or a Nexus id; no sign-in |
| `loadout save <name>`, `loadout load <name or file>`, `loadout list` | Loadouts. `load` makes one active (a file is imported first); `list` marks the active one |
| `vortex list`, `vortex import` | See and import Vortex's mods |
| `mcp` | Start the server that assistants connect to |

`--library <folder>` and `--game <folder>` override the folders. Since 0.37.1, without `--library` the command line and the assistant server use the library set in EDGEdeck's **Library path** setting in VS Code (`edgedeck.libraryPath`), so an assistant sees a library you moved; with that setting empty, `%USERPROFILE%\EDGEdeck`. Without `--game`, they use the **Game path** setting, else the game folder the library remembers, or find the game the way the extension does.
