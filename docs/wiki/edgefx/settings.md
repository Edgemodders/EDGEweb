---
title: EDGEfx settings and commands
nav_title: Settings and commands
section: EDGEfx
order: 12
description: "Every EDGEfx command with where you find it (command palette, a view's title bar, a row, a page), the one keyboard shortcut, what EDGEfx takes from REDcode in place of settings, and where it keeps your effects."
reviewed: 2027-01-02
---

# Settings and <span class="y">commands</span>

A reference page for EDGEfx 0.1.1. You don't need to learn it: each button is explained on the page where you use it. Come here when you know what you want and not where it is.

| On this page | |
|---|---|
| [Settings](#settings) | EDGEfx has none of its own. What it takes from REDcode instead |
| [Command palette](#command-palette) | The commands you can run by name |
| [In the side bar](#in-the-side-bar) | Each view's title bar and rows: [Create](#create), [Desk](#desk), [Project](#project), [Library](#library), [Effects](#effects) |
| [The status bar](#the-status-bar) | **Stop**, while something plays |
| [Buttons on EDGEfx's pages](#buttons-on-edgefxs-pages) | The effect's page, the colour wheel, Picture, the report, Recolour a group |
| [Keys](#keys) | One shortcut |
| [Where things are kept](#where-things-are-kept) | Files and folders, and the two places EDGEfx writes in the game folder |

## Settings

**EDGEfx adds no settings to VS Code.** Search for `edgefx` in VS Code's settings (`Ctrl+,`) and you find nothing. What it needs, it takes from [REDcode](../redcode/), which VS Code installs with it:

| What EDGEfx needs | Where it comes from | Change it in |
|---|---|---|
| The game folder | REDcode's game folder | REDcode's side bar. If REDcode does not know it, EDGEfx says "Open REDcode's side bar and pick the game folder" |
| REDbridge, which reads and writes the game's files | The REDbridge REDcode runs | REDcode. If it is not running, EDGEfx says so and names **REDcode: Restart REDbridge** |
| The open project, for the **Project** view and **Add to Project** | The project open in REDcode | REDcode's side bar |
| An OpenAI key, only for pictures from words | REDcode's shared keys, which every EDGE tool uses. REDcode asks you once whether EDGEfx may read it | **Add Key...** on the Create view or the Picture page, or REDcode's **Keys** view. See [What costs money](index.html#what-costs-money) |
| The EDGE Library's folder | The one file every EDGE tool reads, `%APPDATA%\EDGE\library.json`. EDGEfx asks the first time you press **Add to Library**, and suggests `Documents\EDGE Library` | See [the EDGE Library](../library.html). It cannot be inside the game folder |

Two switches live in the game, in [REDnode](../rednode/), not in VS Code. Both are explained in [Play in the game](play.html):

- the first time EDGEfx asks the game to play something, REDnode's **Editor request** window asks you to **Allow** it. It asks again after each restart of the game;
- your own copies and **Play This** need EDGEfx's app to be allowed to swap archives, in REDnode's Mod Manager (**F10**).

The MCP server for assistants takes a few options of its own, such as which project and which game folder. They are given in the assistant's command, or as variables, not in VS Code: see [Assistants](assistants.html).

## Command palette

Press `Ctrl+Shift+P` and type `EDGEfx`. Each command shows as **EDGEfx: _name_**. Names ending in `...` ask you something before they act.

Commands that act on one effect pick it from where you are: the row you clicked, or the page that is open. Run from the palette, they ask which of the game's effects you mean, from a list you can type into.

**Finding and reading**

| Command | What it does | More |
|---|---|---|
| **Open an Effect** | Asks which of the game's effects, and opens its page | [Finding and reading effects](finding.html) |
| **Search...** | Asks for loose words, such as "looping steam with sound", and leaves in the **Effects** view only the effects that have every one. Called **Find an Effect** before 0.1.1 | [Finding and reading effects](finding.html#search) |
| **Clear the Search** | Clears the words, so the **Effects** view shows every effect again. A filter stays on. Called **Show All Effects** before 0.1.1 | |
| **Clear the Filter** | Only while a view's filter is on. Takes the filter off, and the view shows what it showed before. Each view's has the same name | [Finding and reading effects](finding.html#filter) |
| **Read the Game's Effects Again** | Forgets the list of the game's effects and reads it again from the game (about 20 seconds). EDGEfx does this by itself after a game update | |
| **Copy the Path** | Puts the effect's game path on the clipboard | |
| **Open in REDcode** | Opens the effect's file in REDcode's editor | [REDcode](../redcode/) |

**Making and changing**

| Command | What it does | More |
|---|---|---|
| **New Effect** | Opens the **Create** view at the top of EDGEfx's side bar | [Create](create.html) |
| **Clone to the Desk...** | Asks for a name, puts a copy of the effect on your Desk under it, and opens the copy's page | [Desk, Project and Library](desk-project-library.html) |
| **Recolour All Found as a Group...** | Only while a search is on in **Effects**. Opens **Recolour a group** with every effect the search left | [Changing an effect](changing.html) |

**Checking**

| Command | What it does | More |
|---|---|---|
| **Check the Packed Copy** | Checks whether the game plays what an editor shows for the effect, and opens the report | [Check and Fix](check.html) |
| **Check an Effect File...** | The same check for any `.effect` or `.particle` file on your PC, such as one from another mod. Asks for the file | [Check and Fix](check.html) |

**In the game**

| Command | What it does | More |
|---|---|---|
| **Play Live** | Plays the effect in the running game, in front of V or where V looks, until you stop it | [Play in the game](play.html) |
| **Stop What Plays in the Game** | Stops what EDGEfx is playing in the game | [Play in the game](play.html) |
| **Install App in the Game...** | Puts EDGEfx's small app for REDnode in the game, after a question that says where its two files go. It plays effects when you press **Play Live**, and does nothing else | [Install and set up](install.html) |
| **Run Game in a Tab** | Only when your REDcode can do it (REDcode 0.10.20 or later). Runs the game in an editor tab beside the page. The page's button for it is **Game Tab** | [Play in the game](play.html) |

**Assistants and help**

| Command | What it does | More |
|---|---|---|
| **Connect an Assistant (MCP)...** | Registers EDGEfx's MCP server with an assistant found on your PC (Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode), or copies the command or an entry to do it yourself, or shows the server file | [Assistants](assistants.html) |
| **Open the EDGEfx Wiki** | Opens this wiki's EDGEfx section. In EDGEkit it is also the book at the top of EDGEfx's side bar, in an EDGEkit release after 1.143.4 with EDGEfx 0.1.1 from Open VSX | |
| **Open the Docs** | Opens EDGEfx's docs site | |
| **Open Create in the Docs** | The docs site's page on Create | |
| **Open the Desk in the Docs** | The docs site's part on the Desk | |
| **Open the Project View in the Docs** | The docs site's part on the Project view | |
| **Open the Library in the Wiki** | This wiki's page on [the EDGE Library](../library.html) | |

Since 0.1.1, every book button and docs command opens its page in a tab of the editor, which has its own **Open in External Browser**. An editor with no browser of its own opens the system browser.

**Not in the palette.** These act on a row or on a page, so they are only there: **Change...**, **Picture...**, **Add Part...**, **Add Light...**, **Remove Part...**, **Move Part** (the **Starts at** box), **Filter...** (each view's funnel), **Recolour as a Group...**, **Replace the Game's Own in the Project...**, **Rename...**, **Duplicate...**, **Move to Folder...**, **Remove from the Desk...**, **Add to Project**, **Add to Library**, **Refresh from Library**, **Remove from Project...**, **Copy to the Desk**, **Remove from Library**, **Reveal in File Explorer**, **Refresh**, and **Fix the Copy the Game Plays** (the **Fix** button on a report). One more, **Refresh the Page**, is in no menu: EDGEfx uses it to bring an effect's page up to date after a picture is saved.

**New in 0.1.1:** the **Parts** buttons on a copy's page ([Parts](parts.html)), and **Shatter** in the Create view ([Shatter](shatter.html)), which has no command of its own.

## In the side bar

Click EDGEfx's icon in the Activity Bar. The side bar has five views, from top to bottom: **Create**, **Desk**, **Project**, **Library** and **Effects**.

On a row, the buttons show when you point at it. A right-click opens the row's menu, with more. In **Effects**, **Desk** and **Project** you can select several rows with `Ctrl` or `Shift`; **Recolour as a Group...**, **Move to Folder...**, **Remove from the Desk...**, **Remove from Project...** and **Replace the Game's Own in the Project...** then act on all of them.

{% include shot.html src="/assets/shots/edgefx/game-tab-button.webp" caption="The Desk's title bar and a row's buttons" alt="EDGEfx's side bar. The Desk view's title bar has four buttons: Stop, a plus for Clone to the Desk, Game Tab and a book. The Desk has the folder Recoloured green with 4 effects, and the row Shoots from q113_fake_shoots, pointed at, with Stop, Play Live, Add to Project, Add to Library and a bin. Below, the Project view of Smoke Mod, the Library with My Blue Fire v2, and Effects with 3 found for q113 fake shoots, the first row with Stop, Play Live and a plus. On the right, the page of Shoots with Play Live, Stop and Game Tab." shows="The Desk's title bar with Stop, Clone to the Desk, Game Tab and the book; a Desk row pointed at, with its five buttons; and an Effects row with Stop, Play Live and Clone to the Desk. The status bar says Stop My Blue Fire." %}

### Create

| Where | Action | What it does |
|---|---|---|
| Title bar | **Open Create in the Docs** (book) | The docs site's page on Create |
| The view | **Generate**, **Create** and the form | See [Buttons on EDGEfx's pages](#create-view) below |

### Desk

| Where | Action | What it does |
|---|---|---|
| Title bar, while something plays | **Stop What Plays in the Game** (square) | Stops it |
| Title bar | **Filter...** (funnel) | Keeps the effects with every word, as typed, in their name, game path, the effect they came from, or their folder, and the folders that hold them. Filled while a filter is on |
| Title bar, while a filter is on | **Clear the Filter** (clear-all icon) | Takes the filter off |
| Title bar | **Clone to the Desk...** (+) | Asks which of the game's effects, then a name |
| Title bar, when REDcode can | **Run Game in a Tab** | The game in a tab |
| Title bar | **Open the Desk in the Docs** (book) | |
| Title bar, **`...`** menu | **Connect an Assistant (MCP)...** | |
| The empty Desk | **Clone an Effect to the Desk** | The same as the + |
| An effect | Click | Opens its page |
| An effect | **Play Live** (triangle) | Puts it in the game through EDGEfx's own archive, and plays it |
| An effect, while something plays | **Stop** (square) | |
| An effect | **Add to Project** | Copies it into the open REDcode project, as an effect of your own |
| An effect | **Add to Library** | Keeps it in the EDGE Library. The first time, asks where the Library goes. Each time, asks which folder in it, unless the Library has it already |
| An effect | **Remove from the Desk...** (bin) | Asks, then moves it to the Recycle Bin. A project or the Library keeps its own copy |
| An effect, right-click | **Add to Project**, **Duplicate...**, **Replace the Game's Own in the Project...**, **Rename...**, **Add to Library**, **Move to Folder...** | **Duplicate...** makes a second copy under a new name. **Replace the Game's Own** puts it in the project at the path of the game effect it was cloned from. **Rename...** renames it and its file. **Move to Folder...** moves it into a folder on the Desk, or a new one |
| An effect, right-click | **Change...**, **Play Live**, **Stop** | **Change...** opens the list of changes: see [Changing an effect](changing.html) |
| An effect, right-click | **Recolour as a Group...** | Opens **Recolour a group** with the selected effects |
| An effect, right-click | **Check the Packed Copy** | The report |
| An effect, right-click | **Open in REDcode** | Its file in REDcode's editor |
| An effect, right-click | **Remove from the Desk...** | As the bin |
| A folder | Click | Opens or closes it |
| A folder | **Remove from the Desk...** (bin) | Asks, then moves the folder and every effect in it to the Recycle Bin |
| A folder, right-click | **Replace the Game's Own in the Project...** | Every effect in it into the project, each at the path of the game effect it came from |
| A folder, right-click | **Recolour as a Group...** | Every effect in it, in one colour. They are changed where they are |
| A folder, right-click | **Rename...** | Renames the folder. The effects in it keep their names |

### Project

The **Project** view shows the effects and particle systems in the project open in REDcode. A row says "in place of the game's own" when the file is at one of the game's paths, and "newer in the Library (v2)" when the Library has a newer version than the project took.

{% include shot.html src="/assets/shots/edgefx/desk-project-library.webp" caption="The Desk, Project and Library views" alt="EDGEfx's side bar with the Desk (the folder Recoloured green, with 4 effects, and My Blue Fire from lib_fire_medium), the Project view of Smoke Mod with four of the game's fire effects in place of the game's own and my_blue_fire newer in the Library (v2), and the Library with My Blue Fire from lib_fire_medium, v2. On the right, My Blue Fire's page and the Recolour a group page." shows="The Project view of a project: effects in place of the game's own, and one that is newer in the Library. The Library view with My Blue Fire v2." %}

| Where | Action | What it does |
|---|---|---|
| Title bar, while something plays | **Stop What Plays in the Game** | |
| Title bar | **Filter...** (funnel), and **Clear the Filter** while one is on | Keeps the files with every word, as typed, in their name or path |
| Title bar | **Refresh** | Reads the Desk, the project and the Library again |
| Title bar | **Open the Project View in the Docs** (book) | |
| No project open | **Open REDcode's Side Bar** | To open one there |
| An effect | Click | Opens its page |
| A particle system | Click | Opens it in REDcode's editor |
| An effect | **Play Live**, and **Stop** while something plays | |
| An effect the Library has newer | **Refresh from Library** | Asks, then takes the Library's version in place of the project's. Changes made to it in the project since are lost |
| An effect or particle system | **Remove from Project...** (bin) | Asks, then moves it, and pictures of its own beside it, to the Recycle Bin. The Desk and the Library keep their own copies |
| An effect or particle system, right-click | **Change...** | As on the Desk, on the project's own file |
| An effect, right-click | **Play Live**, **Stop**, **Add to Library**, **Recolour as a Group...** | |
| An effect, right-click, when the Library has it newer | **Refresh from Library** | As the button |
| An effect or particle system, right-click | **Check the Packed Copy**, **Reveal in File Explorer**, **Copy the Path**, **Open in REDcode**, **Remove from Project...** | |

### Library

The **Library** view shows the effects in the [EDGE Library](../library.html), the folder every EDGE tool shares.

| Where | Action | What it does |
|---|---|---|
| Title bar, while something plays | **Stop What Plays in the Game** | |
| Title bar | **Filter...** (funnel), and **Clear the Filter** while one is on | Keeps the effects with every word, as typed, in their name, game path, the effect they came from, or their folder, and the folders that hold them |
| Title bar | **Refresh** | Reads the views again |
| Title bar | **Open the Library in the Wiki** (book) | This wiki's [Library page](../library.html) |
| The empty Library | **About the EDGE Library** | The same page |
| An effect | Click | Opens its page |
| An effect | **Play Live**, and **Stop** while something plays | |
| An effect | **Add to Project** | Copies it into the open project. The project notes the version, so **Refresh from Library** can follow it |
| An effect | **Remove from Library** (bin) | Asks, then moves it to the Recycle Bin. Projects that took it keep their copy |
| An effect, right-click | **Add to Project**, **Copy to the Desk**, **Replace the Game's Own in the Project...**, **Reveal in File Explorer** | **Copy to the Desk** puts the Library's version on your Desk to work on |
| An effect, right-click | **Change...**, **Play Live**, **Stop**, **Check the Packed Copy** | **Change...** changes the Library's own copy |

### Effects

The **Effects** view lists the game's effects by kind, with how many of each: 4,382 in game 2.51. While a search or a filter is on, the header says `search`, `filter` or `search · filter`, and a line above the rows gives the whole state, such as `Search "lib fire medium": 4 found · Filter "badlands": 1 of 4`.

{% include shot.html src="/assets/shots/edgefx/play-controls.webp" caption="The Effects view while a search is on, and Stop in the status bar. The picture is from 0.1.0: in 0.1.1 the header says search, and a line above the rows says what the search found" alt="EDGEfx's side bar. The Effects view says 4 with lib fire medium, and the row lib_fire_medium pointed at, with Stop, Play Live and a plus. The page of My Blue Fire is open, and the status bar at the bottom left says Stop My Blue Fire. On the right, the report for lib_fire_medium.effect." shows="The Effects view while a search is on: the words beside its title, a row with Stop, Play Live and Clone to the Desk; and Stop My Blue Fire in the status bar." %}

| Where | Action | What it does |
|---|---|---|
| Title bar | **Search...** (magnifier) | Asks for loose words. The view keeps the effects that have all of them. Filled while a search is on |
| Title bar | **Filter...** (funnel) | Asks for words. The view keeps the effects with all of them, as typed, in their name or path, from the whole list or the search's hits. Filled while a filter is on |
| Title bar, while a filter or a search is on | **Clear the Filter**, or **Clear the Search** (clear-all icon) | One button. With both on, it clears the filter first, then the search |
| Title bar | **Stop What Plays in the Game** (square) | |
| Title bar, while a search is on | **Recolour All Found as a Group...** (palette) | Every effect the search left, on **Recolour a group** |
| Title bar | **Open the Docs** (book) | EDGEfx's docs site, in a tab of the editor |
| Title bar | **Collapse All** | VS Code's own: closes every kind |
| Title bar, **`...`** menu | **Read the Game's Effects Again**, **Check an Effect File...**, **Connect an Assistant (MCP)...**, **Install App in the Game...** | As in the palette |
| An effect | Click | Opens its page |
| An effect | **Play Live** (triangle) | Plays the game's own effect. No archive is needed for this |
| An effect, while something plays | **Stop** (square) | |
| An effect | **Clone to the Desk...** (+) | Asks for a name for your copy |
| An effect, right-click | **Play Live**, **Stop**, **Clone to the Desk...** | |
| An effect, right-click | **Copy the Path**, **Open in REDcode** | |
| An effect, right-click | **Recolour as a Group...** | The selected effects on **Recolour a group**. New copies are made: the game's own files are never changed |
| An effect, right-click | **Check the Packed Copy** | The report |

## The status bar

While EDGEfx sends an effect to the game, the status bar's left end says **Playing _name_...**. Once it plays, it says **Stop _name_**, such as **Stop My Blue Fire**, or **Stop fire_3 of My Blue Fire** after **Play This**. Click it to stop. It goes away when nothing plays.

## Buttons on EDGEfx's pages

These have no command of their own. Each is explained on the page where you use it.

**An effect's page**

| Button | When it shows | What it does | More |
|---|---|---|---|
| **Play Live**, **Stop** | Always | Play in the running game, and stop | [Play in the game](play.html) |
| **Game Tab** | When your REDcode can run the game in a tab | The game in a tab beside the page | [Play in the game](play.html) |
| **Where**: **In front of V** or **Where V looks** | Always | Where the next **Play Live** puts it | [Play in the game](play.html) |
| **Metres ahead of V**: 2, 4, 8, 12 or 20 | Always | How far in front of V | [Play in the game](play.html) |
| **Clone to the Desk** | On one of the game's effects | A copy of the whole effect on your Desk | [Desk, Project and Library](desk-project-library.html) |
| **Change...** | On a copy of your own | Bigger or smaller, more or fewer, live longer or shorter, faster or slower, or colour | [Changing an effect](changing.html) |
| **Colour...** | On a copy of your own with a part that has a colour, or a light | Opens the colour wheel | [Changing an effect](changing.html) |
| **Check the Packed Copy**, **Copy the Path**, **Open in REDcode** | Always | As the commands | |
| **Play This** | On each emitter, when the effect has more than one | Plays that emitter alone. Nothing in the effect changes | [Play in the game](play.html) |
| **Picture...** | On each emitter of a copy of your own that draws a picture | Opens the Picture page for that emitter | [Pictures](pictures.html) |
| **Add Part...**, **Add Light...** | Under **Parts**, on a copy of your own | Adds a part (from words, from one of the game's effects, plain, or all of one of the game's) or a light | [Parts](parts.html) |
| **Starts at**, **Remove** | On each part's card, and on each row of the **Timeline**, on a copy of your own | When it starts, from 0 to 120 s; take it out, after asking | [Parts](parts.html) |

**The colour wheel** (from **Colour...**): the wheel, **Brightness**, **As a number**, nine colours by name, **For** (every part that has a colour and the light, only the light, or one emitter), then **Save and Play**, **Save** or **Cancel**. See [Changing an effect](changing.html).

**The Picture page** (from **Picture...**): **Columns**, **Rows**, **Plays** (over its life, so many a second, or one picture at random), **Save and Play**, **Save**, **Use an Image of Your Own...**, **From Words...** (with **Generate**), **Made from your words**, and **Sheets of the game that fit** with **Find**. **Generate** costs money on your own OpenAI key, and its tooltip says how much. See [Pictures](pictures.html).

<a id="create-view"></a>**The Create view**: **Describe it**, **Start from**, **Colour**, **Metres across** and **Seconds** (for the plain starts), **Motion**, **Strength**, **Metres across** and **Seconds** (for the Shatter starts: [Shatter](shatter.html)), **Name**, then **Generate** (draws a picture from your words, on your own OpenAI key; the tooltip says the price) or **Create** (free, no picture drawn). See [Create](create.html).

**The key notice**, on the Create view and under **From Words...**, when EDGEfx cannot use an OpenAI key: **Add Key...** (no key yet), **Show Keys** (you told REDcode that EDGEfx may not use it) or **Show REDcode** (REDcode is too old for shared keys).

**The report** (from **Check the Packed Copy**): **Fix**, on a file of your own whose values can be fixed, and **Copy the Report**. See [Check and Fix](check.html).

**Recolour a group**: the colour wheel, **Recolour _n_...**, **All**, **None**, and a tick box for each effect. For the game's effects it then asks where the new ones go: **On the Desk, in a folder** or **In _project_, in place of the game's own**. See [Changing an effect](changing.html).

## Keys

| Key | Where | What it does |
|---|---|---|
| `F2` | The **Desk** view, on an effect or a folder | **Rename...** |

EDGEfx sets no other shortcut. Add your own in VS Code's Keyboard Shortcuts (`Ctrl+K Ctrl+S`): search for `EDGEfx`.

## Where things are kept

| What | Where |
|---|---|
| The Desk | `%LOCALAPPDATA%\EDGEfx\desk`. Each effect is a folder named after it, in small letters with underscores, such as `my_blue_fire.effect.asset`, with the effect and any pictures of its own inside, and a shattered shape's piece meshes. A Desk folder is a folder there |
| Pictures drawn from your words | `%LOCALAPPDATA%\EDGEfx\made`, as they came and made ready, with the words. They are kept because they were paid for, and **Made from your words** offers them again for free |
| The EDGE Library | The folder you picked the first time, named in `%APPDATA%\EDGE\library.json`. Suggested: `Documents\EDGE Library` |
| An effect added to a project | The project's `source\archive`, at its game path. An effect from the Desk goes under the mod's own name, `<mod>\fx\`, so two mods never ship the same path. One put in place of the game's goes at the game's own path |
| EDGEfx's app for REDnode | A copy in `%LOCALAPPDATA%\EDGEfx\rednode`, kept up to date by each EDGEfx. **Install App** copies it into the game (below) |
| The MCP server for assistants | `%LOCALAPPDATA%\EDGEfx\server\edgefx-mcp.cjs`. Its own files are in `%LOCALAPPDATA%\EDGEfx\mcp` |
| The list of the game's effects, the pictures shown on pages, and what is packed for the game | VS Code's own storage for EDGEfx. **Read the Game's Effects Again** clears the list |
| The log | **View › Output**, then **EDGEfx** in the list |

**In the game folder**, EDGEfx writes in two places only:

| What | Where | When |
|---|---|---|
| EDGEfx's app for REDnode, two small files | `red4ext\plugins\REDnode\apps\edgefx` | When you press **Install App** and say yes. To remove the app, delete that folder |
| `edgefx_try.archive` | The game's `archive\pc\mod` | When you play a copy of your own, or use **Play This**. It holds only what you try, under `edgefx\try\`, so it never replaces a mod's file. EDGEfx tells you this the first time |

The game's own files are never changed. Your effects reach the game for good only when you pack and install your project's mod, with [REDcode](../redcode/) and [EDGEdeck](../edgedeck/).
