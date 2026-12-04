---
title: Get involved
description: How to join EDGEmodders, the AI-first Cyberpunk 2077 modding community, and how to help build it.
---

# Get <span class="y">involved</span>

EDGEmodders is a new Cyberpunk 2077 modding community with one goal: **anyone can mod**. We build open-source, AI-first tools so a person with an idea can make a mod with an AI assistant, without first learning every file format and toolchain.

The community is just starting. Here is how to take part today.

<a class="discord" href="{{ site.discord }}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.099.246.198.373.292a.077.077 0 0 1-.007.128c-.598.349-1.22.645-1.873.891a.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029zM8.02 15.331c-1.182 0-2.157-1.086-2.157-2.42 0-1.332.956-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.419 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.086-2.157-2.42 0-1.332.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.419 0 1.333-.946 2.419-2.157 2.419z"/></svg>Join our Discord</a>

## Where we are

| Place | Use it for |
|---|---|
| [Discord](https://discord.gg/63qP3Erw43) | Chat, questions, showing off what you made, finding people to build with |
| [github.com/Edgemodders](https://github.com/Edgemodders) | Source code, issues and pull requests for every tool |
| Issues in each repo | Bugs, feature ideas, "I got stuck here" reports |

New here? Start on Discord and say what you want to make.

## Ways to help

### Never modded before

You are who these tools are for. [Your first hour](wiki/first-hour.html) shows where to begin. Try the tools, then tell us:

- what you wanted to make,
- where you got stuck,
- what the assistant got wrong.

Tell us on Discord. If you use GitHub, you can also open an issue in the repo of the tool you were using. A plain description is enough.

### Experienced modders

You know things no model knows yet: which records matter, which frameworks clash, what a clean mod looks like. Help by:

- reviewing how the tools handle the formats and frameworks you know,
- writing short guides an assistant can follow and a beginner can read,
- pointing out where we should use or credit existing community work.

### Tool builders

The stack is TypeScript, JavaScript, Node, VS Code extensions, C# (.NET), C++ and MCP. Each repo has its install steps in `docs/dev-setup.md`, or in its README for REDagent.

| Repo | What it is | Language |
|---|---|---|
| [REDagent](https://github.com/Edgemodders/REDagent) | Modding agent inside the game, powered by Claude | JavaScript |
| [REDcode](https://github.com/Edgemodders/REDcode) | Modding IDE built on VS Code | TypeScript |
| [EDGEdeck](https://github.com/Edgemodders/EDGEdeck) | Mod manager inside VS Code | TypeScript |
| [REDbridge](https://github.com/Edgemodders/REDbridge) | The helper that reads and writes the game's files with WolvenKit's code, over JSON-RPC | C# |
| [REDnode](https://github.com/Edgemodders/REDnode) | The runtime in the game: runs JavaScript and TypeScript mods and draws their windows | C++, TypeScript |
| [EDGEbuilder](https://github.com/Edgemodders/EDGEbuilder) | World builder inside the game, a REDnode package | TypeScript |
| [EDGEwave](https://github.com/Edgemodders/EDGEwave) | Sound studio beside REDcode | TypeScript |
| [EDGEmat](https://github.com/Edgemodders/EDGEmat) | Material editor | TypeScript |
| [EDGEquest](https://github.com/Edgemodders/EDGEquest) | Quest maker beside REDcode | TypeScript |
| [EDGEhack](https://github.com/Edgemodders/EDGEhack) | Quickhack editor beside REDcode | TypeScript |
| [EDGEdirector](https://github.com/Edgemodders/EDGEdirector) | Director's tool: scenes of the game's people on a timeline, played in the game. Not released yet | TypeScript |
| [EDGEkit](https://github.com/Edgemodders/EDGEkit) | The EDGEmodders editor app (built from Code - OSS) and its extension pack | JavaScript |
| [EDGEchat](https://github.com/Edgemodders/EDGEchat) | The EDGE plugin for Claude Code: skills and MCP servers | Markdown |
| [REDsave](https://github.com/Edgemodders/REDsave) | Save game manager for VS Code, built into EDGEkit | TypeScript |

## Ground rules

- **Be kind to beginners.** Every question is welcome. Nobody gets mocked for not knowing something.
- **Credit people.** Name the mods, tools and authors you build on. Respect each mod's license and its author's wishes.
- **AI is a tool, not an excuse.** You own what you publish. Test it, and say plainly when something is untested.
- **No piracy, no cheats for online play, no game files.** Never share files extracted from the game.
- **Respect the wider community.** WolvenKit, Nexus Mods and the framework authors made Cyberpunk modding possible. We work with them.

> EDGEmodders is a fan community and is not affiliated with or endorsed by CD PROJEKT RED. Cyberpunk 2077 is a trademark of CD PROJEKT S.A.
