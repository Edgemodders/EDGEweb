---
title: Install and set up EDGEfx
nav_title: Install and set up
section: EDGEfx
order: 1
description: "What EDGEfx needs, what each feature needs, installing it in VS Code, the first read of the game's effects, setting up Play Live with REDnode, Game Tab, an OpenAI key for pictures from words, updating and uninstalling."
reviewed: 2027-01-02
---

# Install and set up <span class="y">EDGEfx</span>

EDGEfx is an **extension**: an add-on for [VS Code](https://code.visualstudio.com/), a free editor from Microsoft. It is not a game mod. You install it in VS Code, and it makes effects for game mods. You don't need to code.

Only the first part of this page is needed to find, read, make and change effects. The rest sets up the extras, each when you want it: playing effects in the running game, the game in a tab, and pictures drawn from your words.

| On this page | |
|---|---|
| [What you need](#what-you-need) | To run EDGEfx |
| [What each feature needs](#what-each-feature-needs) | REDnode, an OpenAI key and the rest, in one table |
| [Install EDGEfx](#install-edgefx) | In VS Code, and [other ways](#other-ways-to-install) |
| [First start](#first-start) | The game folder, REDbridge, and the first read of the game's effects |
| [Where it shows](#where-it-shows) | Its icon and its five views |
| [Set up Play Live](#set-up-play-live) | REDnode, **Install App**, **Allow**, and the archives permission |
| [Game Tab](#game-tab) | The game in a tab beside the effect's page |
| [Pictures from words: your OpenAI key](#pictures-from-words-your-openai-key) | The only part that costs money |
| [Assistants](#assistants) | Connecting an AI assistant, if you want one |
| [Updating](#updating), [Uninstalling](#uninstalling) | |

## What you need

| You need | Notes |
|---|---|
| Windows | EDGEfx reads the game's files through REDbridge, which is Windows 64-bit only |
| Cyberpunk 2077 | Steam, GOG or Epic. EDGEfx 0.1.1 was tested on game 2.51, which has 4,382 effects |
| [VS Code](https://code.visualstudio.com/) 1.90 or later | Or an editor built on it that uses the Open VSX store, such as VSCodium. Open VSX still has EDGEfx 0.1.0 |
| [REDcode for Cyberpunk 2077](../redcode/) | Reads the game's files for EDGEfx. VS Code installs it with EDGEfx, so you don't fetch it yourself |

That is all EDGEfx needs to find and read the game's effects, make new ones, make copies, change them, give them other pictures, check them, and add them to a project. The game does not have to be running for any of that.

## What each feature needs

| To do this | You need |
|---|---|
| Find and read effects, **Create** and its **Shatter**, **Clone to the Desk**, **Change...**, **Colour...**, **Add Part...** (all but **From Words...**) and **Add Light...**, **Picture...** with a game sheet or your own image, **Check the Packed Copy** and **Fix** | Nothing more |
| **Add to Project**, **Replace the Game's Own in the Project...** | A project open in [REDcode](../redcode/projects.html) |
| **Add to Library** | Nothing more. The first time, EDGEfx asks where the [EDGE Library](../library.html) should go, if no EDGE tool has made one yet |
| Put your project in the game as a mod | [REDcode's Pack and Install](../redcode/pack-install.html), and [EDGEdeck](../edgedeck/) if you use other mods |
| **Play Live** of the game's own effects, in front of V or **Where V looks** | [REDnode](../rednode/) 0.78.1 or later in the game, with [Codeware](https://github.com/psiberx/cp2077-codeware) 1.14 or later, and EDGEfx's small app for REDnode. See [Set up Play Live](#set-up-play-live) |
| **Play Live** of a copy of your own, and **Play This** | The same, and EDGEfx's app allowed to swap archives in REDnode's Mod Manager |
| **Game Tab** | REDcode 0.10.20 or later, besides what Play Live needs. See [Game Tab](#game-tab) |
| **Generate** in Create (for a plain start or for Shatter), **Generate** under **From Words...** on a Picture page, and **Add Part...**, **From Words...** | An OpenAI key of your own, in REDcode's [Keys view](../redcode/settings.html#the-keys-view). OpenAI charges your account for each picture. See [Pictures from words](#pictures-from-words-your-openai-key) |
| Work with an AI assistant | Claude Code or another MCP client, and Node 20 or later or VS Code to run the server. See [Assistants](assistants.html) |

Nothing else in EDGEfx costs money.

## Install EDGEfx

1. Open VS Code.
2. Open the **Extensions** view: click the icon of four squares in the **activity bar** (the strip of icons down the far left edge of the window), or press `Ctrl+Shift+X`.
3. Type `EDGEfx` in the search box.
4. Pick **EDGEfx** by **Edgemodders** and press **Install**.

VS Code installs **REDcode for Cyberpunk 2077** with it, since EDGEfx is built on REDcode. If you have REDcode already, it stays as it is.

EDGEfx is marked **Preview** in the store: what is there is tested, and new features come in small updates.

**You should see** EDGEfx's icon, a burst of sparks, in the activity bar, and REDcode's icon too if you didn't have it. If they don't appear, press `Ctrl+Shift+P`, type `Developer: Reload Window` and press Enter.

Don't install EDGEfx with Vortex, EDGEdeck or another mod manager. It is not a game mod.

### Other ways to install

| Way | When | How |
|---|---|---|
| **Open VSX** | Editors built on VS Code that use the Open VSX store, such as VSCodium, and the EDGEkit app | Search for `EDGEfx` in the editor's Extensions view, or see [EDGEfx on Open VSX](https://open-vsx.org/extension/edgemodders/edgefx). **Open VSX still has 0.1.0**: 0.1.1 comes there later. For 0.1.1 now, install its `.vsix` from GitHub (below) |
| **From the web** | You like to read the listing first | [EDGEfx on the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=edgemodders.edgefx) |
| **A terminal** | You prefer typing | `code --install-extension edgemodders.edgefx` |
| **A `.vsix` file** | No store access, or you want one exact version | Download `edgefx-<version>.vsix` from the [releases page](https://github.com/Edgemodders/EDGEfx/releases). In the Extensions view, press the **`...`** menu at the top right, choose **Install from VSIX...** and pick the file. If REDcode is not installed yet, install it first, from the store or from its own [releases page](https://github.com/Edgemodders/REDcode/releases) |

## First start

EDGEfx reads the game through REDcode, so REDcode has to know where the game is and have REDbridge, its helper program. If you have used REDcode before, both are done and you can skip to [The first read](#the-first-read).

### The game folder and REDbridge

Click REDcode's icon in the activity bar. The first time, REDcode asks two things:

| REDcode asks | Press |
|---|---|
| "REDcode found Cyberpunk 2077 at ... Use it?" | **Use It**. If it found the wrong copy, **Choose Another...** |
| Whether to install REDbridge | **Install REDbridge**. REDcode downloads it for you. There is nothing to type |

REDcode's page [Install and set up REDcode](../redcode/install.html#first-start) has the details, and what to do when a PC has no .NET 10 runtime.

### The first read

Click EDGEfx's icon in the activity bar. The first time, EDGEfx reads the list of the game's effects, once:

| What you should see | |
|---|---|
| A notification at the bottom right | "EDGEfx reads the game's effects, once", with a count. It took about 20 seconds in the tests |
| Then the **Effects** view | The game's effects by kind, each kind with its number: Explosions 195, Muzzle flashes 192, and on down. The total, 4,382 on game 2.51, is beside the view's title |
| After that | The list comes at once, even after VS Code is restarted. EDGEfx reads it again by itself after the game is updated |

To read it again by hand, use **Read the Game's Effects Again** in the Effects view's **`...`** menu.

{% include shot.html src="/assets/shots/edgefx/effects-list.webp" caption="EDGEfx's side bar after the first read" alt="EDGEfx's side bar: Create folded at the top; the Desk, Project and Library views, each empty with a short text and a button (Clone an Effect to the Desk, Open REDcode's Side Bar, About the EDGE Library); and the Effects view with 4382 beside its title and the game's effects by kind: Explosions 195, Muzzle flashes 192, Bullet trails 17, Blood 194, Breaking things 460, Impacts 396, Electricity 202, Sparks 223, Fire 255, Smoke and steam 594 and more." shows="EDGEfx's side bar after the first read: Create, Desk, Project and Library, and the Effects view with 4382 beside its title and the kinds with their numbers." %}

If the Effects view shows a line of text in place of the list, it says what is missing:

| It says | Do this |
|---|---|
| "EDGEfx needs REDcode for Cyberpunk 2077. Install it from the Extensions view." | Install REDcode, as in [Install EDGEfx](#install-edgefx) |
| "EDGEfx needs a newer REDcode. Update it in the Extensions view." | Update REDcode |
| "REDcode does not know where Cyberpunk 2077 is. Open REDcode's side bar and pick the game folder." | Click REDcode's icon and answer its question, or run **REDcode: Set Game Folder** |
| "REDcode's REDbridge is not running. Open REDcode's side bar, or run REDcode: Restart REDbridge." | Do either. REDcode's [Troubleshooting](../redcode/troubleshooting.html) has more |

More fixes are on [Troubleshooting](troubleshooting.html).

## Where it shows

Click EDGEfx's icon in the activity bar. Its side bar has five views, from the top:

| View | What it holds |
|---|---|
| **Create** | A form for a new effect: from a description, a plain start, or one of the game's. See [Create](create.html) |
| **Desk** | The effects you work on, your own copies, in folders if you like. Kept in EDGEfx's own folder, not in a project. **Add to Project** copies one into your project |
| **Project** | The effects in the project open in REDcode. Empty until you open one there |
| **Library** | The effects you keep for good, in the [EDGE Library](../library.html) every EDGE tool shares |
| **Effects** | The game's own effects, by kind and by where they belong. The magnifying glass is **Search...**, and the funnel **Filter...** |

An effect's page opens as an editor tab, like a file. [Desk, Project and Library](desk-project-library.html) explains the three middle views.

## Set up Play Live

**Play Live** plays an effect in the running game, in front of V. It works through [REDnode](../rednode/), EDGE's runtime in the game, and a small app of EDGEfx's that runs inside REDnode. The app has no window. You install it and allow its archives once. Only the **Allow** in step 2 comes back, each time the game is started.

**Before you start:** the game with [REDnode](../rednode/install.html) 0.78.1 or later and [Codeware](https://github.com/psiberx/cp2077-codeware) 1.14 or later. REDnode needs RED4ext and redscript, as its [install page](../rednode/install.html#what-you-need) says. Start the game and load a save.

### 1. Install App

1. In VS Code, open any effect's page and press **Play Live**.
2. While the app is not in the game, EDGEfx says so: "EDGEfx's small app for REDnode is not running in the game." Press **Install App**.
3. A question, "Put EDGEfx's app in the game?", says where it goes: two small files in the game's `red4ext\plugins\REDnode\apps\edgefx` folder, which play effects when you press **Play Live** and do nothing else. Press **Install App** again.
4. **You should see** "EDGEfx's app is in the game." The game can stay open: REDnode starts the app by itself.

You can also install it before you start the game: **Install App in the Game...** is in the Effects view's **`...`** menu. It needs REDnode in the game folder already.

{% include shot.html src="/assets/shots/edgefx/install-app.webp" caption="The app is not in the game yet" alt="VS Code with a copy named Shoots open on its page, and a warning notification at the bottom right: EDGEfx's small app for REDnode is not running in the game. Install it, or switch EDGEfx on in REDnode's Mod Manager if it is there. Its buttons are Install App and How to Play Live." shows="The warning that EDGEfx's small app for REDnode is not running in the game, with the Install App and How to Play Live buttons." %}

### 2. Allow, in the game

Press **Play Live** again. The first time, REDnode asks in the game, in its **Editor request** window, whether EDGEfx may play there. Press **Allow**. Your answer holds until the game closes, so REDnode asks again each time the game is restarted.

{% include shot.html src="/assets/shots/edgefx/play-rednode-asks-the-first-time.webp" caption="REDnode asks in the game" alt="A dark window over the game, titled A tool asks to call a mod: EDGEfx on this PC asks to call EDGEfx, a mod you have installed. Allow lasts until REDnode restarts. Press F10 to use the mouse here. Its buttons are Deny and Allow." shows="In the game, REDnode's Editor request window asking whether EDGEfx may call its app, with the Allow button, and the game's world behind it." %}

**You should see** the effect play 4 m in front of V (12 m for an explosion), and **Stop** with the effect's name in VS Code's status bar.

### 3. The archives permission, for your own copies

The game's own effects play now. A copy of your own, on the Desk, in a project or in the Library, is in none of the game's archives, so EDGEfx puts it in a small archive of its own, `edgefx_try.archive`, and the app swaps that into the running game. **Play This**, which plays one emitter alone, works the same way. For that, the app needs a permission:

1. In the game, press **F10**, click the **REDNODE** tab, and switch on **Mod Manager** to open REDnode's [Mod Manager](../rednode/mod-manager.html).
2. Select **EDGEfx**'s row. Its details open on the right.
3. Under its permissions, beside "swapping archives in the game's mod folder while the game runs", switch on **Allowed**.

You can take it back the same way at any time. Without it, the game's own effects still play. REDnode's page on [permissions](../rednode/mod-manager.html#permissions) says what this one allows.

{% include shot.html src="/assets/shots/edgefx/install-edgefx-allowed-to-swap-archives.png" caption="EDGEfx allowed to swap archives" alt="REDnode's Mod Manager with EDGEfx 0.2.2 chosen and running; on the right, under Permissions, swapping archives in the game's mod folder while the game runs is Allowed." shows="REDnode's Mod Manager in the game with EDGEfx's details open, and Allowed switched on beside swapping archives in the game's mod folder while the game runs." %}

This passed in the owner's run of the Install App test: from nothing to one of the game's effects playing, with nothing to switch on first, and then a copy from the Desk. [Your first effect](first-effect.html) goes on from here, and [Play in the game](play.html) explains **Where V looks**, **Metres ahead of V**, and what plays how long.

### When EDGEfx says it could not play

| EDGEfx says | Do this |
|---|---|
| "Start Cyberpunk 2077 with REDnode and load a save, then press Play again." | REDnode is not running. Start the game with REDnode |
| "The game is still starting. Load a save, then press Play again." | Load a save |
| "... Update REDnode." | REDnode is too old. [Update it](../rednode/install.html#updating-rednode) |
| "EDGEfx's small app for REDnode is not running in the game ..." | **Install App**, as above. If the app is there, switch **EDGEfx** on in the Mod Manager |
| "EDGEfx's app in the game is ...; this EDGEfx needs ..." | A newer EDGEfx needs a newer app. Press **Update App** |
| "The game said no. ..." | You pressed **Deny** in REDnode's **Editor request** window. Restart the game, and press **Allow** when it asks |
| "The game could not play it: ..." | The rest is the game's reason. For a copy of your own, or **Play This**, check that EDGEfx may swap archives, as in step 3 |

**How to Play Live**, on these messages, opens the page on playing on EDGEfx's docs site.

**Put there by a mod manager?** If EDGEdeck or another mod manager put EDGEfx's app in the game, EDGEfx leaves it alone and says so. Update it in that mod manager.

## Game Tab

**Game Tab** runs the game in a VS Code tab beside the effect's page, so you see the effect play without switching windows. It is REDcode's **Run Game in Tab**, and needs **REDcode 0.10.20 or later**. With an older REDcode the button is not there at all.

| Where | |
|---|---|
| On an effect's page | **Game Tab**, beside **Play Live** and **Stop** |
| In the Desk view's title bar | An icon of a play button in a circle |
| In the command palette | **EDGEfx: Run Game in a Tab** |

1. Open an effect's page and press **Game Tab**. The game starts in a tab beside the page. If it was running already, it moves into the tab.
2. Load a save. To give the mouse and keyboard back to VS Code, press the release key the tab names on its status line: Ctrl+Alt+Backspace, unless you changed REDcode's setting.
3. Press **Play Live**. The effect plays in the tab, with its page still in view.

This passed in the owner's run, on their laptop, with a colour change saved and played without leaving VS Code. Play Live still needs everything in [Set up Play Live](#set-up-play-live).

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="Game Tab, beside Play Live" alt="A copy named Shoots open on its page, with the buttons Play Live, Stop and Game Tab at the top, then Where: In front of V and Metres ahead of V: 4. The Desk view's title bar has the Game Tab icon, and the status bar says Stop My Blue Fire." shows="An effect's page with the Game Tab button beside Play Live and Stop." %}

**With any REDcode:** set the game's own **Video** settings to **Windowed** and put its window beside VS Code. **Play Live** works the same.

## Pictures from words: your OpenAI key

**Generate**, in the Create view, and **Generate** under **From Words...**, on an emitter's Picture page, draw a picture from your description. OpenAI draws it, a paid service, with a key of your own. This is the only part of EDGEfx that costs money. Everything else works without a key. **From Words...** itself only opens the form: nothing is drawn until you press **Generate**.

| You press | It draws | OpenAI charges about |
|---|---|---|
| **Generate**, in Create | A sheet of 64 pictures, then makes the effect, or the shattered shape ([Shatter](shatter.html)) | $0.11 |
| **Generate** under **From Words...**, with **Make** set to a sheet of 64 pictures | A sheet for one emitter | $0.11 |
| **Generate** under **From Words...**, with **Make** set to one picture | A single picture for one emitter | $0.05 |
| **Add Part...**, **From Words...** | A sheet of 64 pictures for a new part ([Parts](parts.html)) | $0.11 |

The prices are near, not exact. Each **Generate** button's tooltip says its price. EDGEfx spends only when you press one of those buttons, and one at a time: a second press while a picture is being made does not spend twice. A sheet takes about a minute, one picture about 10 seconds. An AI assistant connected to EDGEfx can draw pictures too, on the same key and at the same price: see [Assistants](assistants.html).

### Set the key

1. Get a key from your OpenAI account, at [platform.openai.com](https://platform.openai.com).
2. In EDGEfx's **Create** view, while no key is set, a notice says: "Pictures from words are drawn by OpenAI, a paid service. You need a key of your own, from platform.openai.com." Press **Add Key...**.
3. REDcode opens a box that shows dots. Paste the key and press Enter. A key added this way is allowed for EDGEfx at once.

**You should see** the notice go away, and **Generate** under the form. It stays greyed out until you describe something.

**A key you set before**, in REDcode's Keys view or in another EDGE tool, works too. Then the first time EDGEfx reads it, REDcode asks: "EDGEfx wants your OpenAI key." Press **Allow**. REDcode remembers the answer.

{% include shot.html src="/assets/shots/edgefx/create-add-key.webp" caption="The Create view, before a key is set" alt="EDGEfx's Create view with no OpenAI key set: Describe it, Start from One burst, Colour As it is, Metres across 1.5, Seconds 2, Name picked for you, the notice that pictures from words are drawn by OpenAI, a paid service, with its Add Key... button, and Create below it." shows="The Create view before an OpenAI key is set, tall enough to show all of it: Describe it, Start from, Colour, and the notice about OpenAI with its Add Key... button." %}

The key is kept by REDcode, in the one store of keys every EDGE tool shares, encrypted for your Windows account. You can see it, change it or remove it in REDcode's [Keys view](../redcode/settings.html#the-keys-view), which never shows the key itself. A key set there, or in another EDGE tool, works in EDGEfx too.

| The notice says | Press | Then |
|---|---|---|
| "Pictures from words are drawn by OpenAI ..." | **Add Key...** | Paste your key |
| "You told REDcode that EDGEfx may not use your OpenAI key. Its Keys view can change that." | **Show Keys** | In REDcode's Keys view, press **Forget Tool Permissions for This Key...** on the OpenAI row, then **Allow** when REDcode asks next time |
| "Pictures from words need a newer REDcode." | **Show REDcode** | Update REDcode |

The same notice shows in the Picture page's **From Words...**. [Pictures](pictures.html) has the whole of it.

## Assistants

EDGEfx comes with an MCP server, so an AI assistant such as Claude Code can find, make, change and play effects for you. **Connect an Assistant (MCP)...**, in the **`...`** menu of the Effects or Desk view, has a **Connect ...** row for each assistant EDGEfx finds on your PC (Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode), and the server's entry to copy for any other. Nothing to set up unless you want it: see [Assistants](assistants.html).

## Updating

VS Code updates extensions by itself, unless you turned that off. Each version's changes are in EDGEfx's [changelog](https://github.com/Edgemodders/EDGEfx/blob/main/CHANGELOG.md). An extension installed from a `.vsix` file does not update: install the newer file the same way. Your Desk, your Library and your key stay either way.

When a new EDGEfx needs a newer app in the game, **Play Live** says so and offers **Update App**.

## Uninstalling

In the Extensions view, find **EDGEfx**, click the gear and choose **Uninstall**. REDcode stays: uninstall it the same way if you no longer want it. What stays behind:

| What | Where | To remove it |
|---|---|---|
| Your effects on the Desk | `%LOCALAPPDATA%\EDGEfx\desk` | They are yours. Delete the folder if you no longer want them |
| The pictures drawn from your words | `%LOCALAPPDATA%\EDGEfx\made` | They were paid for. Keep them, or delete the folder |
| Your effects in the Library | The EDGE Library's folder | They are yours, and other EDGE tools may use the same folder. Keep it |
| The effects you added to projects | In each project's `source\archive` folder | They are yours. A mod you already installed keeps working without EDGEfx |
| EDGEfx's app in the game | `red4ext\plugins\REDnode\apps\edgefx`, in the game folder | Delete that folder, or update or remove it in the mod manager that put it there |
| The archive Play Live tried your copies from | `archive\pc\mod\edgefx_try.archive`, in the game folder | Delete it. It holds only the last copy you played |
| EDGEfx's copies of its app and its MCP server, and the server's own files | `%LOCALAPPDATA%\EDGEfx\rednode`, `%LOCALAPPDATA%\EDGEfx\server` and `%LOCALAPPDATA%\EDGEfx\mcp` | Delete them |
| Your OpenAI key | REDcode's [Keys view](../redcode/settings.html#the-keys-view) | Shared with every EDGE tool. **Remove Key...** there, if no tool needs it |
| The connection to Claude Code, if you made one | Claude Code's settings | Run `claude mcp remove --scope user edgefx` in a terminal |
| The connection to another assistant, if you made one | Codex: its own settings. Claude Desktop, Gemini CLI, Cursor, Windsurf, OpenCode: the `edgefx` entry in their settings file, with EDGEfx's backup of the file beside it (`.edgefx-backup`) | Codex: `codex mcp remove edgefx`. The others: delete the `edgefx` entry from the file |
