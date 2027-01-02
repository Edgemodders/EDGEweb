---
title: EDGEmat settings and commands
nav_title: Settings and commands
section: EDGEmat
order: 14
description: "Every EDGEmat setting with its default and when to change it, every EDGEmat command and button, and the keyboard shortcuts."
reviewed: 2027-01-02
---

# Settings and <span class="y">commands</span>

A reference page. Most people never change a setting: with REDcode set up, EDGEmat uses REDcode's game folder and REDbridge, and otherwise finds the game by itself.

| On this page | |
|---|---|
| [Settings](#settings) | The three settings |
| [Commands](#commands) | By view: [the Desk](#the-desk), [Project](#project), [Game Materials](#game-materials), [Game Items](#game-items), [other views and the Explorer](#from-other-views-and-the-explorer), [saving and image services](#saving-and-image-services), [the wiki](#the-wiki) |
| [Buttons on the pages](#buttons-on-the-pages) | In the setup editor and on surface pages |
| [Keyboard shortcuts](#keyboard-shortcuts) | |
| [Tools for assistants](#tools-for-assistants) | |

## Settings

Open VS Code's settings (`Ctrl+,`) and search for `edgemat`.

{% include shot.html caption="EDGEmat in VS Code's settings" src="/assets/shots/edgemat/settings-editor.png" alt="The Settings editor filtered to edgemat: Bridge Path, Dotnet Root and Game Path, all empty." shows="VS Code's Settings editor filtered to edgemat, showing its three settings, all empty." %}

| Setting | Default | What it does | Change it when |
|---|---|---|---|
| `edgemat.gamePath` | empty | The Cyberpunk 2077 folder, the one with `bin`, `archive` and `r6`. Empty means REDcode's game folder, then EDGEdeck's, then a search of Steam, GOG and Epic | EDGEmat finds no game, or the wrong one. **Set Game Folder** sets it for you |
| `edgemat.bridgePath` | empty | `REDbridge.exe`, or its folder. Empty means REDcode's `redcode.bridgePath`, then REDbridge on your PATH. When REDcode is running with the same game, EDGEmat uses REDcode's running REDbridge instead | You don't use REDcode, or you build REDbridge yourself |
| `edgemat.dotnetRoot` | empty | Where .NET is, for EDGEmat's own REDbridge process only. Empty means REDcode's `redcode.dotnetRoot` | .NET 10 is installed for your user only and REDbridge can't find it |

> **Never set `DOTNET_ROOT` for your whole Windows account.** Every .NET program then looks only there, and it breaks other tools. Use `edgemat.dotnetRoot`, which applies to EDGEmat's REDbridge alone.

Changing any of these, or REDcode's game folder or REDbridge, makes EDGEmat reconnect: it restarts its REDbridge and checks Game Materials against the game. Your Desk and your projects are not touched.

## Commands

Open the command palette (`Ctrl+Shift+P`) and type `EDGEmat`. Most commands are also buttons in EDGEmat's views. The ones that act on a row appear only on that row, when you hover it or in its right-click menu, and are not in the palette. The views are, top to bottom, the [Desk](desk.html), [Project](desk.html#the-project-view), [Game Materials](game-materials.html) and [Game Items](game-items.html).

### The Desk

| Command | Where | Does |
|---|---|---|
| Add the Desk to Project... | Desk title bar (**+**), and the palette | Puts every line into a project. Asks which variation when a mesh is there twice |
| Clear the Desk... | Desk title bar (trash can), when it has lines, and the palette | Removes everything, edits included, after asking |
| Add to Project... | A line (new-file icon), or right-click | Puts that line into a project. A project REDcode doesn't have open opens afterwards |
| Rename... | Right-click a line | Names a variation, such as `blue` |
| Remove | A line (**×**), or right-click | Removes that line from the Desk. Asks first if it has edits. (Take Off the Desk before 0.3.4) |
| Filter..., Clear the Filter | Desk title bar (funnel) | Shows only the lines with your words ([Filter](desk.html#filter)) |
| Edit Looks | A mesh line or a look (palette icon), or right-click | The mesh's looks, part by part ([The Looks editor](looks.html)) |
| View in Shadow Box | A mesh line or a look (half-dark circle), or right-click. Also on a setup's tab and a surface's page, and in the palette while one is in front | The mesh, or the surface on a cube, in your running game ([the Shadow Box](view-in-3d.html#in-the-games-own-light-the-shadow-box)) |
| View in 3D, Copy Game Path, New Material Here..., Copy REDnode Command | Rows under a line | As in [Game Items](#game-items), below, on the Desk's own copy |
| Use a Game Surface... | A part of a mesh on the Desk (colors icon), or right-click | A game surface in one of its colors on that part, as a one-layer setup. On a project's mesh it changes the project; on a game mesh, the Desk line's copy ([A prop's parts](desk.html#a-props-parts)) |
| Use a Game Material... | Right-click a part of a mesh on the Desk | A game material that suits any shape on that part, such as glass or a glow, or any `.mi` by its path |
| Match a Picture... | Right-click a part of a mesh on the Desk | Game surfaces in layers that look like a picture, on that part ([Match a Picture](match-a-picture.html#build-it-on-a-part)) |
| Make a Surface from a Picture... | Right-click a part of a mesh on the Desk | A surface the game doesn't have, made from a photo, on that part ([Make a Surface](match-a-picture.html#make-a-surface-from-a-picture)) |
| Compose a Material... | Right-click a part of a mesh on the Desk | A worn material from a base surface and layers over it, on that part or as a new look ([Compose a material](desk.html#compose-a-material)) |
| Back to the Model's Texture | Right-click a part of a prop EDGEfab made | The part wears its model's own texture again |
| Back to the Game's Material | Right-click a part you changed on a game mesh on the Desk | The part wears the game's own material again ([A game mesh's parts](desk.html#a-game-meshs-parts)) |
| (a click) | A part with no layers | A short menu of the commands above that fit it, since there is no setup to open |

### Project

| Command | Where | Does |
|---|---|---|
| Refresh | Project title bar | Reads the open project again ([The Project view](desk.html#the-project-view)) |
| Filter..., Clear the Filter | Project title bar (funnel) | Shows only the files with your words |
| (a click) | A row | A mesh goes on the Desk, a setup opens in the setup editor, a material opens as a file |
| Reveal in File Explorer | A row (open-folder icon), or right-click | File Explorer on the file's folder, the file selected |
| Copy Path | Right-click a row | The file's full path to the clipboard |
| Edit Looks, View in Shadow Box | Right-click a mesh | As on the Desk, above |
| Open in EDGEmat, Open Material in EDGEmat... | Right-click a mesh, or a setup | As from REDcode's Project view, below |

### Game Materials

| Command | Where | Does |
|---|---|---|
| New Material... | Title bar (sparkle), and the palette | Opens the [New Material](new-material.html) page, not set to a garment |
| Open Setup... | Title bar (a page with an arrow), and the palette | Opens a setup from the game, a file on disk, or a mod's archive |
| Filter... | Title bar (funnel), and the palette | Narrows the list by plain words |
| Clear the Filter | Title bar and the palette, while a filter is set | Shows the full list again |
| Rebuild Game Materials | Title bar (refresh), and the palette | Builds the list again from the game |
| Match a Picture... | Title bar's **`...`** menu, the palette, and right-click a picture in the Explorer | The game's surfaces that look like a picture ([Match a Picture](match-a-picture.html)) |
| Set Game Folder | Title bar's **`...`** menu, and the palette | Picks the Cyberpunk 2077 install EDGEmat reads, from the ones it found or a folder you browse to |
| Show Log | Title bar's **`...`** menu, and the palette | EDGEmat's log in the Output panel |
| Connect an Assistant (MCP)... | Title bar's **`...`** menu, here and on the Desk, and the palette | Connects Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode to EDGEmat's MCP server, copies the command or a JSON entry for another client, or shows the server file (**Reveal the server file**) ([Assistants](assistants.html#connect-claude-code)) |
| Open | Clicking a surface or microblend | Its [surface page](surfaces.html) |
| Copy Game Path | A row (copy icon), or right-click | The file's game path to the clipboard |

Up to EDGEmat 0.3.1 the view was called Library, and three of these were **Search Library**, **Clear Search** and **Rebuild Library**. Keyboard shortcuts you set for them then still work.

### Game Items

| Command | Where | Does |
|---|---|---|
| Search... | The button in the empty Game Items view, Game Items' title bar (magnifier), and the palette | Searches garments by name and meshes by path |
| Filter..., Clear the Filter | Game Items' title bar (funnel) | Narrows what the search found |
| Clear the Search | Game Items' title bar and the palette, after a search | Empties the view |
| Open Setup | Clicking a layered material | Its setup in the setup editor, with the mesh's own mask set. A material with no layers opens a short menu instead: **New Material Here...**, or put the mesh on the Desk for a game surface or material |
| Add to Desk | A mesh row (**+**), or right-click | Puts the mesh on the [Desk](desk.html) |
| View in 3D | A mesh row or a look row (eye), or right-click | The mesh in REDcode's 3D viewer on that look, with its materials from EDGEmat ([View in 3D](view-in-3d.html)) |
| New Material Here... | A material row (sparkle), or right-click | The [New Material](new-material.html) page, set to that material on the garment's mesh for both body types |
| Copy Game Path | A mesh or layered material (copy icon), or right-click | The mesh's path, or the material's setup path |
| Copy REDnode Command | Right-click an item, a mesh, a look or a material | `addItem("Items....")` for [REDnode's Console](in-the-game.html#2-put-the-item-on-v), to give V the item |

Before EDGEmat 0.6.0 this view was called Find, and two of these were **Find...** and **Clear Find**. Keyboard shortcuts you set for them still work.

### From other views and the Explorer

| Command | Where | Does |
|---|---|---|
| Open in EDGEmat | Right-click a `.mesh` in REDcode's Game Assets or Project view, in VS Code's Explorer or on its editor tab. Also a button in REDcode's 3D view. In Game Assets it shows only on a `.mesh`, `.mlsetup` or `.mltemplate` (REDcode 0.10.5 or later) | Puts the mesh on the [Desk](desk.html), with a look open and its layered material in the setup editor. On a game `.mlsetup` in Game Assets, it puts the setup on the Desk. On an `.mltemplate`, it opens the surface's page |
| Open Material in EDGEmat... | Right-click an `.mlsetup`, `.mlsetup.json` or `.mltemplate` in the Explorer or on its editor tab, or an `.mlsetup` in REDcode's Project view | A setup opens in the setup editor, a surface on its page. A plain click on an `.mlsetup` in the Explorer already opens the setup editor, which is VS Code's default editor for them |

### Saving and image services

| Command | Where | Does |
|---|---|---|
| Save to Project... | The setup editor's **Save to Project** button, the save icon in its title bar, and the palette while a setup editor is in front | Saves the setup into a project ([Save to Project](setup-editor.html#save-to-project)) |
| Set Image Service Key... | Command palette | Sets your Google Gemini or OpenAI key in REDcode's **Keys** view, shared by every EDGE tool (REDcode 0.10.16 or later). With an older REDcode, in VS Code's secret storage, after checking it looks right (an OpenAI key starts with `sk-`) |
| Clear Image Service Key... | Command palette | Points to **Remove Key** in REDcode's Keys view. With an older REDcode, removes EDGEmat's own key after asking |

### The wiki

| Command | Where | Does |
|---|---|---|
| Open the Wiki | The palette. In EDGEkit, from its next release, also the book at the top of EDGEmat's side bar | EDGEmat's front page of this wiki, in an editor tab |
| Open the Desk in the Wiki, and the same for Project, Game Materials and Game Items | The book button at the right of each view's title bar (shown while the pointer is over the view) | That view's page |
| Open This Page in the Wiki | The book button on the title bar of the setup editor, a surface page and New Material | That page's part of the wiki |

The wiki opens in VS Code's own browser tab, with back, forward and open-in-browser buttons.

## Buttons on the pages

These are buttons and switches on the pages themselves, not commands: **Keep open**, **Copy**, **Raw values**, **Hide unused slots**, **All layers** / **Selected layer**, the map's **+**, **−** and **Fit**, **Change** (the mask set, a layer's surface or microblend) and **Open** (a layer's surface or microblend). Each is explained on its page: [Surface pages](surfaces.html), [The setup editor](setup-editor.html), [New Material](new-material.html).

The setup editor is also an editor you can pick for any `.mlsetup`: **Reopen Editor With...** › **EDGEmat Setup Editor**.

## Keyboard shortcuts

EDGEmat adds no shortcuts of its own. These VS Code keys work in the setup editor:

| Key | Does |
|---|---|
| `Ctrl+S` | Saves the setup. Where it goes depends on where the setup was opened from: a game file opens **Save to Project**, a Desk setup saves on the Desk, a project file saves in place. See [Save to Project](setup-editor.html#save-to-project) |
| `Ctrl+Z`, `Ctrl+Y` | Undo and redo a change to a layer. Click an empty part of the page first if the cursor is in a box |
| `Ctrl+Shift+P` | The command palette, for every command above marked "the palette" |

## Tools for assistants

The MCP server's tools, such as `mat_find` and `mat_edit`, are listed on [Assistants](assistants.html#the-tools).
