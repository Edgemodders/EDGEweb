---
title: EDGEhack with assistants
nav_title: Assistants
section: EDGEhack
order: 8
description: "Ask Claude Code or another assistant to find, make and change quickhacks with EDGEhack: what an assistant can do, which assistants work today, how to connect one, and what it asks before changing anything."
reviewed: 2027-01-01
---

# EDGEhack with <span class="y">assistants</span>

You can ask an AI assistant to do what EDGEhack's page does: "Make a new quickhack from Overheat called Static Bloom, with 2 more RAM on every tier and Contagion's poison added." The assistant finds the quickhack, makes the change and tells you which file it wrote. It asks you before every change.

It works through EDGEhack's **MCP server**. MCP is the standard that lets an AI assistant use a tool, and the server is the small program that offers EDGEhack's tools to it. You connect it once.

| On this page | |
|---|---|
| [Which assistant](#which-assistant) | What works today, and what is coming |
| [What an assistant can do](#what-an-assistant-can-do) | Eight tools, and which ask first |
| [Connect Claude Code](#connect-claude-code) | From VS Code, or with one command; other assistants too |
| [What the server needs](#what-the-server-needs) | |
| [REDagent in the game](#redagent-in-the-game) | Making quickhacks while you play |
| [Try it](#try-it) | |

## Which assistant

| Assistant | Today |
|---|---|
| **Claude Code**, Anthropic's assistant for your desktop | Works. You connect EDGEhack yourself, below |
| **Claude Desktop** | Works from EDGEhack 0.1.7: its own **Connect** row, below |
| **Codex**, **Gemini CLI**, **Cursor**, **Windsurf**, **OpenCode** | Their **Connect** rows from EDGEhack 0.1.7, below. Not tried with EDGEhack by its developer |
| **[EDGEchat](../edgechat/)**, the EDGE plugin for Claude Code | Includes EDGEhack from EDGEchat 0.2.1 (EDGEhack 0.1.3). With EDGEchat, don't connect EDGEhack as below, or every tool shows twice. Its writing tools ask you first, in every permission mode |
| **Agents inside VS Code** (VS Code 1.101 or later) | See EDGEhack's tools with no connecting. Not tested by EDGEhack's developer |
| **Another MCP client** | Can run the server: see [Without VS Code](#without-vs-code) |
| **[REDagent](../redagent/)**, the assistant inside the game | Works with REDnode 0.65.3 and REDagent 0.4.4 or later: see [below](#redagent-in-the-game) |

New to Claude Code? Start with [Connect Claude Code](../connect-claude-code.html).

## What an assistant can do

| Tool | What it does | Asks you first |
|---|---|---|
| `hack_find` | Searches the game's quickhacks, and your own in the project, on the Desk and in the Library | No |
| `hack_describe` | Describes a game quickhack's tiers in plain words, or says what one of yours changes | No |
| `hack_effects` | Lists the effects that can be added: status effects, other quickhacks' effects, and what EDGEhack can build | No |
| `hack_new` | Makes a new quickhack from one of the game's, starts a change to a game quickhack, or adds a Desk or Library quickhack to the project | Yes |
| `hack_edit` | Changes a quickhack as the editor's page does: costs, texts, icons, cooldown, effects, Get it, feature lines, and from 0.1.7 its [Visuals](editor.html#visuals). It writes the mod files | Yes |
| `hack_script` | Writes a quickhack's [script](scripts.html): its scan check or its on-land function | Yes |
| `hack_pack` | Packs the project. It does not install the mod. Install it with **Pack and Play** in VS Code, or ask Claude to install the project with [EDGEdeck](../edgedeck/) if you use EDGEchat | Yes |
| `hack_try` | [Try Live](try-live.html) in the running game, and Stop. Ask "Try Static Bloom live and give me its Rare tier", then "Stop trying it". The first time, the game asks you to allow EDGEhack (press `F10` if you don't see it) | Yes |

- **It asks.** Claude Code asks you before every call of a tool marked **Yes**, whatever permission mode it is in.
- **It names the file.** Every answer names the quickhack's file. Open it in VS Code to see the change on EDGEhack's page.
- **The Library is yours.** An assistant can take a quickhack from the Library, but it can't add one. You do that yourself in VS Code, because you choose its folders.

{% include shot.html src="/assets/shots/edgehack/assistants-claude.webp" caption="Claude Code changing a quickhack" shows="Claude Code in VS Code, asked to set Static Bloom's duration to 6 on every tier: it reads the quickhack with hack_describe, then asks before running hack_edit, with Yes and No. Static Bloom is open in EDGEhack's editor beside it." %}

## Connect Claude Code

1. In VS Code, open EDGEhack's **Desk** view, click the **`...`** in its title bar, and choose **Connect an Assistant (MCP)...**. The command palette has it too, as **EDGEhack: Connect an Assistant (MCP)...**.
2. Choose **Connect Claude Code**. (From EDGEhack 0.1.7 the list has a **Connect** row for each assistant it finds on your PC: see the table below.)
3. Start a **new** Claude Code session in your project's folder.
4. Type `/mcp` in Claude Code.

| What you should see | |
|---|---|
| After step 2 | "EDGEhack is connected to Claude Code." |
| After step 4 | `edgehack` in the list, with eight tools |

The connection is made once, for every later Claude Code session. A session that was already running before step 2 doesn't see it: start a new one.

**Which project it works on.** The server works on the project in the folder where you started Claude Code. To work on another, give its folder in your request. With no project, new quickhacks go on EDGEhack's [Desk](desk-library.html).

Each **Connect** row says how EDGEhack reaches that assistant now: **connected**, **connected in this folder only**, or **connected by the EDGE plugin**. With [EDGEchat](../edgechat/)'s plugin, EDGEhack adds nothing beside it, since a second registration would run every tool twice. If both are there, the row says **connected twice (EDGE plugin and own entry)** and offers the line that removes EDGEhack's own entry, to run yourself. EDGEhack never removes it for you.

The rows in step 2, from EDGEhack 0.1.7:

| Row | Shows when | What it does |
|---|---|---|
| **Connect Claude Code** | Claude Code is on the PC | Registers EDGEhack with Claude Code's own command, for every session |
| **Connect Codex** | Codex is on the PC | The same, with Codex's own command |
| **Connect Claude Desktop**, **Gemini CLI**, **Cursor**, **Windsurf**, **OpenCode** | That app's settings folder is on the PC | Writes EDGEhack's entry into the app's own settings file, after keeping a copy of the file beside it. Every other entry stays. A file it can't read as plain JSON is left alone, with the entry to copy |
| **Copy the ... command** or **Copy the ... entry** | With each assistant found | The same registration, to run or paste yourself |
| **Copy a JSON entry** | Always | Another MCP client's settings file |
| **Reveal the server file** | Always | Any client that can run a file with Node 20 or later |

### Without VS Code

The same server is on npm as `@edgemodders/edgehack-mcp`, so it runs with no VS Code and no EDGEhack extension. It needs Node 20 or later. In a terminal:

```
claude mcp add --scope user edgehack -- npx -y @edgemodders/edgehack-mcp
```

Then start a new Claude Code session in your project's folder. Quickhacks made this way open in EDGEhack's editor later, if you install it.

| Option | Sets |
|---|---|
| `--project <folder or .cpmodproj>` | The project to work on |
| `--game <folder>` | The game folder, if it isn't found |
| `--bridge <REDbridge.exe or its folder>` | REDbridge, if it isn't found |

## What the server needs

| Part | Why |
|---|---|
| Cyberpunk 2077, version 2.5 | The server reads the quickhacks from your game. It finds a Steam install, or the game folder REDcode or EDGEdeck is set to |
| [REDbridge](../redbridge/) and .NET 10 | They read the game's files. REDcode fetches both, and so does REDnode's Mod Manager. The server finds the newest copy |
| A project | For mod files. Without one, new quickhacks go on the Desk |
| [REDnode](../rednode/install.html) in the game | Only for `hack_try`, and for scripts to run |

Run outside VS Code, the server starts a REDbridge of its own, which holds about 1 GB. From EDGEhack 0.1.8 it ends it after 15 minutes without a call, and when REDcode's **Stop REDbridge** asks, and starts it again at the next call (which then takes a few seconds longer). Inside VS Code, EDGEhack uses REDcode's REDbridge.

## REDagent in the game

[REDagent](../redagent/) is the assistant inside the game. With EDGEhack's tools it makes a quickhack while you play: the quickhack lands on EDGEhack's Desk, REDagent can try it live and put the tier you asked for in V's backpack, and you add it to a project in VS Code later. Its reads run at once; every change asks you first.

It needs REDnode 0.65.3 and REDagent 0.4.4 or later, both released on 2026-11-15, and passed its test in the game. REDnode comes with EDGEhack's tools: you install nothing else. Until the mod is packed, a new quickhack tried live shows its text key in place of its name.

{% include shot.html src="/assets/shots/edgehack/assistants-redagent.webp" caption="REDagent making a quickhack" shows="The game with REDagent's window: the player's request for a new quickhack, REDagent's ask card for hack_new, and its answer saying the quickhack is on EDGEhack's Desk." %}

## Try it

With Claude Code connected, start a new session in your project's folder and ask:

> Make a new quickhack from Overheat called Static Bloom, with 2 more RAM on every tier and Contagion's poison added.

| What you should see | |
|---|---|
| Claude Code looks first | It reads Overheat and Contagion's effects without asking |
| Then it asks | Once before making the quickhack, and again before each change |
| Its answer | The name of the file it wrote, ending `static_bloom.quickhack.json` |
| In VS Code | Static Bloom in the **Project** view. Click it to see the RAM and the poison on its page |

Then get it into the game with [Pack and Play](try-live.html#pack-and-play).
