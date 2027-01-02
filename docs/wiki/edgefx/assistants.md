---
title: Assistants and EDGEfx
nav_title: Assistants
section: EDGEfx
order: 11
description: "Using Claude Code or another AI assistant with EDGEfx 0.1.1: what it can do, connecting Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode from VS Code, the 14 tools, which ask you first, what costs money, requests to try, and what it cannot do yet."
reviewed: 2027-01-02
---

# <span class="y">Assistants</span>

EDGEfx has a server for AI assistants. With it, an assistant such as Claude Code can work on Cyberpunk 2077's effects with you. You ask in plain words, and it finds effects, reads them, clones them to your Desk, creates new ones, shatters shapes, adds and removes parts, changes them, gives them other pictures, and plays them in the running game. The server speaks **MCP**, the standard way AI assistants use tools (see the [Glossary](../glossary.html)).

The assistant works on the same Desk as EDGEfx in VS Code. A copy it makes shows on your Desk, and a copy you make there is one it can change.

| On this page | |
|---|---|
| [What an assistant can do](#what-an-assistant-can-do) | And what it can't, yet |
| [Connect an assistant](#connect-an-assistant) | From EDGEfx's menu in VS Code: a row for each assistant on your PC |
| [Requests to try](#requests-to-try) | Three that passed in the game, word for word |
| [More to ask](#more-to-ask) | |
| [The 14 tools](#the-14-tools) | Each one, and whether it asks first |
| [Playing while you are away](#playing-while-you-are-away) | `fx_pack` and a test session granted in the game |
| [The server frees its REDbridge](#the-server-frees-its-redbridge) | After 15 minutes without a call |
| [What asks you first](#what-asks-you-first) | |
| [What costs money](#what-costs-money) | Pictures drawn from words, and nothing else |
| [Where you see the results](#where-you-see-the-results) | |
| [What it writes to the game folder](#what-it-writes-to-the-game-folder) | |
| [What it needs](#what-it-needs) | |
| [Without VS Code](#without-vs-code) | Other MCP clients, and the server's options |
| [When something goes wrong](#when-something-goes-wrong) | |
| [What was tested](#what-was-tested) | |

## What an assistant can do

| It can | It can't, yet |
|---|---|
| Find any of the game's effects by words, as **Search...** does | Remove an effect from the Desk, or rename one |
| Read an effect in plain words, as its page says it | Make folders on the Desk |
| Check whether the game plays what an editor shows, and **Fix** a file that differs | **Recolour as a Group**. It can recolour one effect at a time |
| Clone one of the game's effects to your Desk | **Replace the Game's Own in the Project** |
| Create a new effect: a plain start, one of the game's ten, or from a description | **Install App** and **Game Tab**. Use VS Code for those |
| [Shatter](shatter.html) a sphere, cube, plane or GLB shape into burning pieces | |
| Build an effect in [parts](parts.html): add a part or a light, move a part to another start, or take one away | |
| Change a copy: size, how many, how long they live, how fast they start, colour or hue | |
| Give one emitter another picture: a sheet of the game's, an image on disk, or one drawn from words | |
| Play an effect in the running game, in front of V or where V looks, and stop it | |
| Copy an effect into your project, or into the [EDGE Library](../library.html) | |

For the things in the right-hand column, use the buttons in VS Code. The other pages of this section say how.

## Connect an assistant

You need an assistant that speaks MCP, such as [Claude Code](https://claude.com/claude-code), and EDGEfx in VS Code.

1. In EDGEfx's side bar, open the **...** menu of the **Effects** view or the **Desk** view, and pick **Connect an Assistant (MCP)...**. The Command Palette (`Ctrl+Shift+P`) has it too, as **EDGEfx: Connect an Assistant (MCP)...**.
2. The list has a **Connect ...** row for each assistant EDGEfx finds on your PC. Pick yours. EDGEfx registers its server for every session of it, in place of an older registration, and says "EDGEfx is connected to ...".
3. Start a **new** session of the assistant. Start it in your project's folder, the one with the `.cpmodproj` file, so the effects it adds go into that project.
4. In Claude Code, type `/mcp`. It lists `edgefx` with fourteen tools.

**Check that it worked:** ask "Find a looping steam effect with sound". The assistant should answer with effects of the game. The first search reads every effect of your game, which takes about 20 seconds. After that the list is kept until the game updates.

{% include shot.html caption="Connect an Assistant (MCP)..., on a PC with Claude Code and Codex" src="/assets/shots/edgefx/assistants-connect-an-assistant-mcp.png" alt="EDGEfx's Connect an Assistant (MCP) list: Connect Claude Code, Connect Codex, Copy the Claude Code command, Copy the Codex command, Copy a JSON entry and Reveal the server file, each with a line on what it does." shows="The list Connect an Assistant (MCP)... opens in VS Code: a Connect row for each assistant found, each saying whether EDGEfx is connected, its copy row, then Copy a JSON entry and Reveal the server file." %}

### The rows

| Row | Shows when | What it does |
|---|---|---|
| **Connect Claude Code** | Claude Code is on the PC: its `claude` command, or its settings in your user folder | Runs Claude Code's own `claude mcp add --scope user edgefx ...`, after removing EDGEfx's earlier registration, also one made for the open folder only |
| **Connect Codex** | Codex is on the PC: its `codex` command, or its `.codex` folder | Runs `codex mcp add edgefx ...`, after removing EDGEfx's earlier one |
| **Connect Claude Desktop** | Claude Desktop's settings folder is there | Quit Claude Desktop from its icon by the clock first. Writes EDGEfx's entry into `claude_desktop_config.json`; then start Claude Desktop again |
| **Connect Gemini CLI** | `.gemini` in your user folder | Writes the entry into `.gemini\settings.json`. Start a new session |
| **Connect Cursor** | `.cursor` in your user folder | Writes it into `.cursor\mcp.json`. Cursor takes it at its next start, or in its settings' MCP list |
| **Connect Windsurf** | `.codeium\windsurf` in your user folder | Writes it into `mcp_config.json` there. Refresh Windsurf's MCP list, or start it again |
| **Connect OpenCode** | `.config\opencode` in your user folder | Writes it into `opencode.json` there. Start a new session |
| **Copy the ... command**, **Copy the ... entry** | With each assistant found | The same registration to do yourself: a line to paste in a terminal, or the entry to paste into the app's settings file |
| **Copy a JSON entry** | Always | The server's entry, for any other MCP client's settings file |
| **Reveal the server file** | Always | Shows `edgefx-mcp.cjs` in Explorer |

Each **Connect ...** row says how EDGEfx reaches that assistant now: **connected**, **connected in this folder only**, or **connected by the EDGE plugin**.

**Good to know:**

- **A copy of the settings file is kept.** Before EDGEfx writes into an app's settings file, it keeps the file as it was beside it (`<file>.<date and time>.edgefx-backup`). Every other entry in the file stays. A file that is not plain JSON, such as one with comments, is left as it is: EDGEfx says so and offers the entry to add yourself.
- **Found by its folder.** EDGEfx finds these apps by their settings folder alone, without starting them. An app you removed but whose folder is still there still gets a row.
- **No command on the PATH.** If an assistant's command is not on the PATH (Claude Code's VS Code extension keeps its own), EDGEfx says so and offers **Copy the Command**, to run it where the assistant works.
- **Tried by hand:** Claude Code and Claude Desktop, in the owner's run on 2027-01-02. Claude Desktop listed effects from EDGEfx's tools, and its row still said connected after Claude Desktop was quit. The rows for Codex, Gemini CLI, Cursor, Windsurf and OpenCode are checked only by EDGEfx's own tests, against a scratch user folder: not tried with the real apps.

| You use | Do this |
|---|---|
| **Claude Code** | **Connect Claude Code** |
| **Claude Code with [EDGEchat](../edgechat/)**, the EDGE plugin | EDGEchat does not bring EDGEfx's server today ([Connect Claude Code](../connect-claude-code.html)), so **Connect Claude Code** as above. When a plugin does bring it, the row says **connected by the EDGE plugin**, and EDGEfx adds nothing: a second registration would run every tool twice. If Claude Code has an entry of EDGEfx's own beside the plugin's, the row says **connected twice**; picking it offers **Copy the Remove Command**, the line that takes EDGEfx's own entry away and leaves the plugin's. EDGEfx never removes it by itself |
| **Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode** | Its **Connect ...** row |
| **Agents built into VS Code** (VS Code 1.101 or later) | Nothing. EDGEfx gives them its server by itself. Not tried by hand yet: unverified. Claude Code does not read what EDGEfx gives the editor, so it still needs **Connect Claude Code**. EDGEkit turns the editor's own chat off, so there **Connect Claude Code** is the way |
| **Another assistant that speaks MCP** | **Copy a JSON entry**, and paste it into that client's MCP settings. See [Without VS Code](#without-vs-code) |

## Requests to try

These three passed in the owner's runs in the game, on 2026-12-19 and 2026-12-20. Type them word for word in a new Claude Code session, after **Connect Claude Code**.

### 1. Find, clone, play and stop

**Before:** for the playing, the game running with a save loaded, and EDGEfx's app in REDnode. [Play in the game](play.html) sets that up.

| | Type | You should see |
|---|---|---|
| 1 | "Find a looping steam effect with sound and describe it" | An effect of the game and what it plays, in plain words. It does not ask you first |
| 2 | "Clone it to my Desk as Test Steam" | Claude Code asks you first. Say yes, and **Test Steam** is on EDGEfx's Desk in VS Code |
| 3 | Ask it to play the effect, then to stop it | It asks you first before it plays. The steam plays in front of V, then stops |

Keep **Test Steam** if you want to try [More to ask](#more-to-ask) below. To tidy up afterwards, remove it from the Desk in VS Code: the assistant has no tool to remove one.

### 2. Create a new effect from words

This costs about **$0.11** at OpenAI, on your own key. See [What costs money](#what-costs-money).

**Before:** an OpenAI key in REDcode's [Keys view](../redcode/settings.html#the-keys-view). For step 2, the game as in request 1.

| | Type | You should see |
|---|---|---|
| 1 | "Create a new effect for my Cyberpunk mod: a burst of orange magic with curling sparks, 2 metres wide. Draw its picture." | It names the price and asks you first. After about a minute the effect is on your Desk |
| 2 | With the game running, ask it to play that effect | The burst plays in front of V, with its own picture, in orange |

{% include shot.html src="/assets/shots/edgefx/assistants-an-assistant-s-effect-in-the-game.webp" caption="An assistant's effect in the game" alt="A large orange burst with sparks flying out of it, about 4 m in front of V at night, its glow on the wet ground." shows="The orange burst of magic with curling sparks that Claude Code created from words, playing about 4 m in front of V, with Claude Code's terminal beside the game or in a corner." %}

### 3. Use a picture again, for free

**Before:** a copy named **Fast Sparks** on your Desk (clone `lib_sparks_impact_small_02`, in VS Code or by asking), a picture of flames you drew from words before (with **From Words...** on a [Picture page](pictures.html), or with an assistant), and the game as in request 1. If your picture is of something else, such as the burst from request 2, name it by its words in place of "the flame picture".

| | Type | You should see |
|---|---|---|
| 1 | "Give Fast Sparks' first emitter the flame picture I made before, and play it." | It finds the picture you had drawn, asks you first, and draws no new one. The sparks play, changed by the new picture |

Every picture drawn from words is kept, so using one again costs nothing.

## More to ask

These use tools that passed their checks by script, run as an assistant runs them. They have not yet been asked for by a person in a test, so tell us what you find.

| Ask | The assistant |
|---|---|
| "What's on my Desk, and which effects are in my project?" | Lists your Desk, your Library, your project's effect files, and the pictures drawn from words before |
| "Make Test Steam twice as big, and blue." | Changes the copy on your Desk, on every emitter, and says what changed |
| "Make only the second emitter of Test Steam live half as long." | Changes that emitter alone |
| "Does the game play what WolvenKit shows for this file?", with a path to an `.effect` | Checks it, names each value that differs with both values, and can **Fix** it if you want the editor's values |
| "Add Test Steam to my project." | Copies it into the project under your mod's own folder, never over a file that is there unless you say so |
| "Put Test Steam in my Library, in a folder called Effects/Steam." | Copies it into the EDGE Library |
| "Play only the first emitter of lib_fire_medium, where V is looking." | Plays that one part alone, on the wall or floor V looks at |
| "Add the sparks of a small explosion to Test Steam, starting at 0.3 seconds." | Adds that part with `fx_parts`, and says what it added |
| "Shatter a cube into burning pieces that fall, and play it." | Makes **Cube fall**, 12 pieces, with `fx_shatter`, and plays it |

The assistant cannot see the game. It works from the effect's files and words, so judge the look yourself, and tell it what to change.

## The 14 tools

You don't need to know these names to use the assistant, but `/mcp` lists them, and Claude Code names them when it asks you. EDGEfx 0.1.0 had eleven; 0.1.1 adds `fx_shatter`, `fx_parts` and `fx_pack`.

| Tool | What it does | Asks first |
|---|---|---|
| `fx_find` | Finds the game's effects by words, as **Search...** in the Effects view does. Every word has to begin one of an effect's words: its path, its kind, its emitters' names, "loops" or "once", and whether it has light, sound, decals or screen effects. 50 at a time by default | No |
| `fx_describe` | One effect in plain words, as its page in EDGEfx says it: whether it loops and how long it is, its timeline, and each emitter's particles, size, movement, material, colour and picture sheet. For a game effect or a file on disk | No |
| `fx_check` | [Checks the packed copy](check.html) of a game effect or a file on disk, and names each value that differs, with both values. The same report as **Check the Packed Copy** | No |
| `fx_desk` | What is on your Desk, in the EDGE Library and among your project's effect files, and the pictures drawn from words before | No |
| `fx_clone` | Copies one of the game's effects to the Desk under a name of yours. The game's own file is not touched | Yes |
| `fx_create` | [Creates a new effect](create.html) on the Desk, as the **Create** view does: a plain start or one of the game's ten. A plain start's picture can be an image on disk, or drawn from a description | Yes |
| `fx_shatter` | [Shatters a shape](shatter.html) on the Desk, as **Create**'s Shatter does: a sphere, cube or plane, or a GLB file of up to 90 triangles, breaks into burning pieces that burst, fall or drift. Its pieces can carry an image on disk, or one drawn from a description | Yes |
| `fx_parts` | Works on the [parts](parts.html) of an effect of yours: adds one (plain, one part of one of the game's effects, or drawn from a description), adds a light, moves one to another start, or takes one away | Yes |
| `fx_change` | [Changes a copy of yours](changing.html): size, how many, how long they live, how fast they start, colour or hue, on every emitter or one. It also has **fix**, which makes the game play what an editor shows | Yes |
| `fx_picture` | [Gives one emitter another picture](pictures.html): a sheet of the game's, an image on disk, or one drawn from a description | Yes |
| `fx_add` | Copies an effect from the Desk or the Library into your project, or from the Desk into the Library. It will not write over a file or a Library item unless told to | Yes |
| `fx_play` | [Plays an effect in the running game](play.html), in front of V or where V looks, until `fx_stop`: one of the game's, a file of your own, or one emitter alone | Yes |
| `fx_pack` | The first half of `fx_play`, which changes nothing in the game: packs a file of your own, or one emitter alone, into EDGEfx's own archive in EDGEfx's own folder, and answers with the request that plays it. See [Playing while you are away](#playing-while-you-are-away) | No |
| `fx_stop` | Stops what `fx_play` started | No |

### The changes fx_change makes

It can make several at once.

| Change | What it does | Like in VS Code |
|---|---|---|
| size | How big the particles are, by so many times: 2 is twice, 0.5 is half | **Bigger or smaller** |
| count | How many particles there are, by so many times | **More or fewer** |
| life | How long each particle lives, by so many times | **Live longer or shorter** |
| speed | How fast they start, by so many times | **Faster or slower** |
| colour | Red, orange, yellow, green, cyan, blue, purple, pink, white, or a code such as `#3080ff`. Fire, sparks and lightning take their colour from heat, so they turn as near to it as their hue goes | **Colour, on a wheel** |
| hue | Turns fire, smoke, sparks and lightning round the colour wheel, from 0 to 1 | |
| fix | Writes what an editor shows into the packed copy the game plays, for a file `fx_check` says differs | **Fix**, in a check's report |

It changes only your own copies: on the Desk, in a project or in the Library. Never the game's own: `fx_clone` makes a copy first. Each change goes into both of an emitter's copies, so the game shows it, as in VS Code. [Changing an effect](changing.html) says more about what each change does.

### How a new effect starts

`fx_create` starts from the same choices as the **Create** view:

| Start | How it plays |
|---|---|
| One burst | One large burst, once. The default |
| One spot, again and again | One spot, again and again, until stopped |
| Many at once, scattered | About fourteen small ones, scattered, once |
| Rising, again and again | They climb, again and again |
| Ten of the game's | Fire small, medium and large; smoke rising slowly; steam pouring; dust kicked up; sparks from welding and from a hit; electricity; a small explosion |

Any start can take a colour. A plain start shows a puff of the game's smoke until it gets a picture. It also takes a width in metres (1.5 by default) and a life in seconds (2 by default). A picture, drawn from words or an image on disk, is for the plain starts only: a copy of one of the game's comes with its own pictures, and `fx_picture` changes them afterwards. For any other effect of the game, ask the assistant to find it and clone it. [Create](create.html) shows the same starts in VS Code.

## Playing while you are away

`fx_play` asks you every time. For an assistant that tries effects in the game while you are away, EDGEfx 0.1.1 splits it in two:

1. `fx_pack` packs an effect of yours into EDGEfx's own archive, in EDGEfx's own folder on your PC. It changes nothing in the game, so it does not ask.
2. EDGEfx's app in the game (0.2.3, which comes with EDGEfx 0.1.1) offers its own **play**, **stop** and **swap** to assistants through REDnode's server, as `edgefx__play`, `edgefx__stop` and `edgefx__swap`. **swap** takes no archive but EDGEfx's own `edgefx_try.archive`.

REDnode asks in the game before each of the app's tools, except in a **test session** you granted in the game. So an assistant plays effects without a click only in a session you granted. This needs a REDnode that lets a test session run mods' tools: REDnode 0.107.0, which is newer than the last REDnode release (0.106.3) when EDGEfx 0.1.1 came out. It passed in EDGEweb's run with REDnode 0.107.0 on 2026-12-30: an effect packed, swapped in and played, stopped, and another archive refused. REDnode's [Test sessions](../rednode/agents.html#test-sessions) says how to grant one.

## The server frees its REDbridge

Run outside VS Code, the server starts a REDbridge of its own to read the game's files, which holds about 1 GB of memory. Since 0.1.1 it ends it after 15 minutes without a call, and when REDcode's **Stop REDbridge** asks (in a REDcode release after 0.10.20). The next call starts it again, and takes a few seconds longer. Both passed in EDGEweb's runs on 2027-01-01.

## What asks you first

Eight tools write a file or touch the game: `fx_clone`, `fx_add`, `fx_change`, `fx_create`, `fx_shatter`, `fx_parts`, `fx_picture` and `fx_play`. Claude Code asks you before every call of these, and shows what the assistant asked for. You say yes or no each time. EDGEfx marks them so that Claude Code asks in every permission mode. That it asks was seen in the owner's runs; that it asks in every mode is from the code only, not tried by hand: unverified.

The other six only read, pack into EDGEfx's own folder, or stop what plays: `fx_find`, `fx_describe`, `fx_check`, `fx_desk`, `fx_pack` and `fx_stop`. They run without asking.

Other MCP clients may not ask by themselves.

{% include shot.html caption="Claude Code asks first" src="/assets/shots/edgefx/assistants-claude-code-asks-first.png" alt="Claude Code in a terminal, asked to copy a steam effect and call it Roof Steam. It stops at EDGEfx&#39;s Fx Clone tool, shows the path of the game&#39;s e_steam_stream_01 effect and the new name, says what the tool does, and asks: Do you want to proceed? Yes or No." shows="Claude Code in a terminal asking for permission to run fx_clone, with the game path of a steam effect and the name Test Steam shown, and the choice to allow it or not." %}

Some mistakes are caught before anything is written or drawn: a name already on the Desk, a description to draw for a copy of one of the game's effects, or an emitter the effect does not have. The assistant then gets a plain message saying what was wrong.

## What costs money

**Only one thing: a picture drawn from words.** That is `fx_create`, `fx_shatter`, `fx_parts` or `fx_picture` with a description to draw. Nothing else EDGEfx does costs money. The assistant itself is separate: Claude Code, or any other, runs on its own plan or account.

| What is drawn | Price | Takes |
|---|---|---|
| A sheet of 64 pictures of one motion, 8 by 8 | About $0.11 | About a minute |
| One still picture (`fx_picture` only) | About $0.05 | |

OpenAI draws it, on your own OpenAI key. The prices are near, not exact: they come from EDGEfx's own trial on 2026-12-19.

- **You are asked each time.** The server tells the assistant to say the price and have your yes first, and not to draw again for a better one without asking. Claude Code also asks before each call, as above.
- **The answer says what it cost.**
- **A picture is kept**, in `%LOCALAPPDATA%\EDGEfx\made`. `fx_desk` lists the ones drawn before, so the assistant can use one again for free. So can you, in **Picture...** in VS Code.
- **The key** is the one in REDcode's [Keys view](../redcode/settings.html#the-keys-view), which every EDGE tool shares, or `OPENAI_API_KEY` in the server's environment. It goes to OpenAI and nowhere else. It is never in an answer to the assistant.

[Pictures](pictures.html) has more about pictures from words, and how a sheet plays.

## Where you see the results

What the assistant puts on the Desk, in a project or in the Library shows in EDGEfx's views in VS Code, as if you had done it there. Open its page to see it, change it by hand, or press **Play Live**.

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="Your effects in VS Code" alt="EDGEfx's side bar with a Desk holding the folder Recoloured green, with 4 effects, and My Blue Fire; the Project view of Smoke Mod with four fire effects in place of the game's own and my_blue_fire marked newer in the Library (v2); the Library view with My Blue Fire v2. My Blue Fire's page and the Recolour a group page are open beside it." shows="The Desk, the Project and the Library views, where an assistant's copies show as your own do." %}

`fx_describe` says an effect in the words of its page in EDGEfx.

{% include shot.html src="/assets/shots/edgefx/effect-page.webp" caption="An effect's page" alt="The page of the game's lib_fire_medium: Play Live, Stop, Game Tab, Where and Metres ahead of V at the top; the summary that it plays on until it is stopped, with 7 emitters and 1 light; Clone to the Desk, Check the Packed Copy, Copy the Path and Open in REDcode; the Timeline with a light and particles; and under Parts the first part, fire_3, in plain sentences with Play This. The game's own picture is left blank in this screenshot." shows="The page of lib_fire_medium. fx_describe gives the assistant the same words: the summary, the timeline and each part." %}

`fx_check` gives the same report as **Check the Packed Copy**, as text the assistant shows you.

{% include shot.html src="/assets/shots/edgefx/check-differs.webp" caption="A check's report" alt="The report for Shoots, a copy of q113_fake_shoots: The game does not play what the editor shows, for 1 of 2 emitters. Life time is 0.4 to 0.7 s in the editor and 0.5 to 1 s in the game, then Why, What to do, and the Fix button." shows="The report that fx_check gives in words: which emitter differs, both values, why, and what to do." %}

An effect `fx_create` makes is made the same way as one from the **Create** view, so its page looks the same. This one was made in VS Code, from the words "green smoke rising from a vent".

{% include shot.html src="/assets/shots/edgefx/created-effect.webp" caption="An effect made from words" alt="The page of Green Smoke Rising Vent in EDGEfx, an effect made from words with the start Rising, again and again: one emitter, and its own picture sheet of 8 by 8 pictures." shows="A new effect made from a description, with its own picture sheet on its emitter." %}

## What it writes to the game folder

Only `fx_play` writes there, and only for a file of your own or for one emitter alone. It packs the effect into EDGEfx's own small archive, `edgefx_try.archive`, in the game's `archive\pc\mod`, and EDGEfx's app swaps it into the running game. That is **Try in Game**, as in VS Code. It plays under `edgefx\try\`, so it never replaces a mod's file.

For this, EDGEfx's app must be allowed to swap archives in REDnode's Mod Manager (**F10**). The first time something plays after the game starts, REDnode asks in the game, in its **Editor request** window: press **Allow**. [Play in the game](play.html) has both steps.

A game effect played as it is (not a file of yours, and not one emitter alone) writes nothing to the game folder.

`fx_pack` writes only in EDGEfx's own folder on your PC. The archive reaches the game folder when EDGEfx's app swaps it in (`edgefx__swap`), as above.

A [shattered](shatter.html) effect's piece meshes are packed into the same archive with it.

## What it needs

| Part | Why |
|---|---|
| EDGEfx in VS Code, or Node 20 or later | To run the server. When Node 20 or later is not on the PATH, **Connect Claude Code** runs it with VS Code's own Node |
| [REDbridge](../redbridge/) and .NET 10 | They read the game's files. [REDcode](../redcode/) or REDnode's Mod Manager fetch both. The server finds the newest copy |
| Cyberpunk 2077 | Its effects are read from your own install. The server finds Steam's, or the folder REDcode or EDGEdeck is set to. For GOG or Epic, set REDcode's game folder, or give `--game`. EDGEfx was tested on game 2.51 |
| A project | Only for `fx_add` to a project. The server uses the project in the folder Claude Code was started in, or one the assistant names |
| [REDnode](../rednode/) 0.78.1 or later, Codeware, and EDGEfx's app | Only for `fx_play` and `fx_stop`. **Install App** in VS Code puts the app in the game. See [Install and set up](install.html). Playing without a click in a test session needs REDnode 0.107.0 or later and the app 0.2.3: see [Playing while you are away](#playing-while-you-are-away) |
| An OpenAI key | Only for pictures drawn from words |

## Without VS Code

The server is one file, `edgefx-mcp.cjs`. EDGEfx puts it in `%LOCALAPPDATA%\EDGEfx\server` each time it starts in VS Code, so the path stays the same for every version. Start EDGEfx in VS Code once to put it there. It is not on npm.

Any MCP client can run it over stdio with Node 20 or later. **Connect Claude Code** and **Connect Codex** run commands of this shape, with your own user folder:

```
claude mcp add --scope user edgefx -- "node" "C:\Users\<you>\AppData\Local\EDGEfx\server\edgefx-mcp.cjs"
codex mcp add edgefx -- "node" "C:\Users\<you>\AppData\Local\EDGEfx\server\edgefx-mcp.cjs"
```

Each of these can be given as an option after the file, or as a variable. An option wins.

| Option | Or the variable | What it sets |
|---|---|---|
| `--project <folder or .cpmodproj>` | `EDGEFX_PROJECT` | Your project. Left out: a project in the folder the server runs in. The assistant can also name one for each call |
| `--bridge <REDbridge.exe or its folder>` | `REDBRIDGE_EXE` | REDbridge. Left out: REDcode's setting, then the newest copy REDnode, EDGEdeck or REDcode fetched |
| `--game <folder>` | `EDGEFX_GAME_PATH` | The game's folder. Left out: REDcode's or EDGEdeck's setting, then Steam's libraries |
| | `OPENAI_API_KEY` | The key for pictures from words, in place of REDcode's **Keys** |

The server keeps its own files in `%LOCALAPPDATA%\EDGEfx\mcp`. It shares the Desk (`%LOCALAPPDATA%\EDGEfx\desk`) and the pictures drawn from words with EDGEfx in VS Code.

## When something goes wrong

The server answers the assistant in plain words, and the assistant passes them on. The ones you are most likely to meet:

| The assistant says | What to do |
|---|---|
| `/mcp` does not list `edgefx` | Start a **new** Claude Code session after **Connect Claude Code**. A session that was open before does not see it |
| Every EDGEfx tool runs twice | EDGEfx is registered twice: by the EDGE plugin and by an entry of its own. **Connect an Assistant (MCP)...** says **connected twice** on Claude Code's row, and picking it offers **Copy the Remove Command** |
| "The Cyberpunk 2077 folder was not found" | Set the game folder in REDcode's settings in VS Code, or add `--game` to the server's command |
| "REDbridge.exe was not found" | Get REDbridge with REDcode in VS Code or with REDnode's Mod Manager, as the message says, or add `--bridge` |
| "No WolvenKit project" | Start Claude Code in your project's folder, the one with the `.cpmodproj`, or tell the assistant which project |
| "No EDGE Library is set up yet" | Use **Add to Library** once in any EDGE tool in VS Code. It asks where the Library goes |
| "Nothing on the Desk or in the Library is named ..." | Ask it what is on your Desk, and use that name |
| "There is no OpenAI key" | Add one in REDcode's [Keys view](../redcode/settings.html#the-keys-view) |
| "The OpenAI key in REDcode's Keys was saved by another Windows user" | Set the key again in REDcode's Keys view |
| Playing fails, or nothing shows in the game | Check that the game runs with a save loaded and EDGEfx's app is on. See [Play in the game](play.html) and [Troubleshooting](troubleshooting.html) |

## What was tested

| What | How | Result |
|---|---|---|
| Every tool, over stdio, with the real REDbridge and game files | By script, as an assistant calls them | Pass |
| Find, describe, clone, play and stop, in the game | The owner's run with Claude Code, 2026-12-19 | Pass |
| `fx_create` from words, then played in the game | The owner's run with Claude Code, 2026-12-19 | Pass |
| `fx_picture` with a picture drawn before, then played | The owner's run with Claude Code, 2026-12-20 | Pass |
| `fx_picture` drawing a new picture from words | By script, with a stand-in for OpenAI | Not tried by hand |
| `fx_add`, `fx_change` and `fx_check` | By script | Not yet asked for by a person in a test |
| `fx_parts`: the sparks of a small explosion added at 0.3 s, then played in the game | EDGEweb's run through the server, 2026-12-30 | Pass. Claude Code's own question was not seen |
| `fx_shatter`: a falling cube of 12, then played in the game | EDGEweb's run through the server, 2026-12-31 | Pass |
| `fx_pack`, then the app's swap, play and stop in a granted test session | EDGEweb's run, REDnode 0.107.0, 2026-12-30 | Pass. Another archive was refused |
| The server's REDbridge ended at **Stop REDbridge** and after 15 minutes, and started again | EDGEweb's runs, 2027-01-01 | Pass |
| **Connect Claude Code** and **Connect Claude Desktop** | The owner's run, 2027-01-02 | Pass |
| **Connect Codex**, **Gemini CLI**, **Cursor**, **Windsurf**, **OpenCode** | EDGEfx's own tests, with a scratch user folder | Not tried with the real apps |
| VS Code's own agents | | Not tried |

The steps of each test, and their results, are on EDGEfx's [tests page](https://edgemodders.github.io/EDGEfx/testing.html#assistants-mcp), under "Assistants (MCP)", and request 3 under "Before the first release: three small ones". The tests of 0.1.1 are there too: "Parts, on the page", "Shatter", "Plays in a granted test session", "The assistants' REDbridge, ended when not used" and "Connect an Assistant, a row for each assistant found". For how assistants reach the other EDGE tools, see [Connect Claude Code](../connect-claude-code.html).
