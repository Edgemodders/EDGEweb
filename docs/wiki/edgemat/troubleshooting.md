---
title: Troubleshooting EDGEmat
nav_title: Troubleshooting
section: EDGEmat
order: 15
description: "What to do when EDGEmat can't find the game or REDbridge, Game Items finds nothing, the color map looks scrambled, a save finds no mesh, a change doesn't show in the game, an image service refuses, the 3D view is flat, or Claude doesn't see the tools."
reviewed: 2027-01-02
---

# Troubleshooting <span class="y">EDGEmat</span>

Find what you see in the left column. The sections follow the order you work in.

| On this page | |
|---|---|
| [Start with the log](#start-with-the-log) | Where EDGEmat says what it did |
| [Setting up](#setting-up) | The game, REDbridge, Game Materials, missing views |
| [Finding and editing](#finding-and-editing) | Game Items, the color map, colors, the Desk |
| [Saving into a project](#saving-into-a-project) | Save to Project and Add to Project |
| [In the game](#in-the-game) | The change doesn't show, or shows on one body |
| [New Material](#new-material) | The image service refuses or doesn't answer |
| [View in 3D](#view-in-3d) | Nothing opens, or flat colors |
| [Assistants](#assistants) | Claude doesn't see the tools |
| [Still stuck](#still-stuck) | Where to ask |

## Start with the log

Open it with **Show Log** in Game Materials' **`...`** menu, or **View**, **Output**, then **EDGEmat** in the dropdown. It says which game and which REDbridge EDGEmat uses ("Using REDcode's REDbridge for ...", or "Starting REDbridge from ..."), how the Game Materials build went, what each save wrote, and every file it couldn't read. When you ask for help, include those lines.

## Setting up

| You see | Do this |
|---|---|
| "EDGEmat needs your Cyberpunk 2077 folder" | EDGEmat couldn't find the game through REDcode, EDGEdeck or the usual Steam, GOG and Epic folders. Press **Set Game Folder** and pick the folder that contains `bin`, `archive` and `r6`. It only accepts a folder with `bin\x64\Cyberpunk2077.exe` in it |
| "EDGEmat reads the game through REDbridge, which was not found" | EDGEmat needs REDbridge 0.8.0 or later. Install [REDcode](../redcode/install.html) and run its **Install REDbridge**, then press **Rebuild Game Materials**. Or set `edgemat.bridgePath` to `REDbridge.exe` ([Settings](settings.html#settings)) |
| The log says REDbridge "could not start" | The .NET 10 runtime may be missing, or installed for your user only. REDcode's **Install REDbridge** offers to fetch it. For a per-user install, see `edgemat.dotnetRoot` in [Settings](settings.html#settings) |
| "Game Materials could not be built" | Press **Show Log** for the reason, then **Try Again**. Common causes: REDbridge stopped (it restarts when needed, so try again), or REDcode's REDbridge is older than 0.8.0 (update it in REDcode). A few files listed as "missing in the game" are normal and not an error |
| Game Materials shows old data after a game update | EDGEmat checks the game's files on every start and rebuilds when they changed. If it didn't, press **Rebuild Game Materials**, the refresh icon in the view's title bar |
| There is no Desk, and the middle view is called **Library** | That is an older EDGEmat. Update it in the Extensions view. In the EDGEkit app, the built-in copy updates itself from Open VSX |
| There is no **Find** view any more | It is called **Game Items** since EDGEmat 0.6.0, and works the same |
| Game Items is missing from the sidebar | It is there, below the Desk, Project and Game Materials, often folded at the bottom: click its **GAME ITEMS** header. Fold the others (click their headers) if Game Items is squeezed. The funnel on Game Materials is a filter for that list, not a search for garments |
| There is no **Project** view | It came with EDGEmat 0.4.0: update EDGEmat. It sits between the Desk and Game Materials, and may be folded: click its **PROJECT** header |
| The Project view says "No project open" | Open your WolvenKit project in REDcode, or **File** › **Open Folder...** on the project's folder. See [The Project view](desk.html#the-project-view) |
| **Open in EDGEmat** is missing on a file in REDcode's Game Assets | It shows only on meshes (`.mesh`), setups (`.mlsetup`) and surfaces (`.mltemplate`). A garment's look comes from its mesh: open that |

## Finding and editing

| You see | Do this |
|---|---|
| A view is empty, or lines are missing | A filter may hide them: the funnel is filled, and the line above the rows says **Filter: "..."**. Press **Clear the Filter** |
| Game Items finds nothing | Names come from your game in English: try part of the name (`ammo`), or part of the record id (`CasualShoes`). Items added by other mods aren't followed yet: find their meshes by path. If REDbridge isn't running, Game Items says so |
| The first search or the first "worn by" list is slow | Normal, once per game version. The first search reads the game's clothing list (a few seconds). The first list of items that wear a look reads every clothing item (about ten seconds) |
| The setup editor's color map looks scrambled | The setup is drawn with the wrong mask set, the images that say where each layer goes. A setup doesn't name its masks, so when you open one directly EDGEmat guesses by name. Press **Change** on the "Mask set" line under the map and pick another. Or open the setup through [Game Items](game-items.html), which uses the mask set the garment's mesh names |
| A layer says "shows white" | The layer names a color its surface doesn't offer, and the game draws such a color white. It is in the file itself, often from hand editing. Click the layer, pick one of its surface's colors, and [save](setup-editor.html#save-to-project) |
| The color I want isn't in the grid | Each surface has a fixed list of colors. Type the color in the filter box: when the surface has none of that name, it shows its closest colors first. Pick one, change the layer's surface to one with a better color, or add your own with [**New Color...**](setup-editor.html#a-color-the-surface-doesnt-have). Many world surfaces, such as asphalt and concrete, have greys only. See [Colors come from a list](index.html#colors-come-from-a-list) |
| `Ctrl+Z` does nothing in the setup editor | Click an empty part of the page first. While the cursor is in a box, the keys undo typing in that box |
| A look on the Desk says **no item** | Only NPCs wear that look, so V can't. Edit another look of the mesh, one marked **worn by ...** |
| **Use a Game Surface...** says "this works on a material of a mesh on the Desk or in a project" | You used it in Game Items, which shows the game's files and has no copy to change. Put the mesh on the Desk first (Game Items' **+**, or **Open in EDGEmat** in REDcode's Game Assets or Project view), then right-click one of its materials there. See [A prop's parts](desk.html#a-props-parts) |
| A click on a material opens a menu, not the setup editor | That material has no layers, so it has no setup. The menu offers what can go on it instead: a game surface, a game material or a new material. In Game Items only **New Material Here...**: put the mesh on the Desk for the other two |
| Match a Picture picks an odd surface for one color | Say what that color is made of: choose it in the list before **Build it** and type, for example, `rust` or `rubber` |
| A surface made from planks or brick looks broken up on a generated model | The model's texture is cut into small pieces at different angles, and a pattern with a direction shows it. Use an even material there, or a game surface. See [Make a Surface](match-a-picture.html#make-a-surface-from-a-picture) |
| A game surface on a prop's part has its grain far too big or too small | Click the part's row to open its setup, change **Tiling** and press `Ctrl+S`. A higher number makes the grain smaller |
| The Desk is empty after I deleted `%LOCALAPPDATA%\EDGEmat` | The Desk lived in that folder, in `desk`, and its unsaved edits are gone. What you added to projects is safe. Game Materials builds itself again |

## Saving into a project

| You see | Do this |
|---|---|
| Save to Project says no mesh uses the setup | The message says why. EDGEmat looks for meshes beside the setup, and in your project, that use it. If the setup came from a loose file, or no mesh near it uses it, EDGEmat can save only the setup, and nothing in the game will use it. Easiest: open the garment through [Game Items](game-items.html) and save from there |
| The list of meshes names another garment, not mine | The garment borrows a setup stored with another garment. Cancel, put your garment's mesh on the [Desk](desk.html), edit it there and use **Add to Project**. See [Two ways into a project](game-items.html#two-ways-into-a-project) |
| The list has only one mesh | The two body types use different setups for this garment, such as the punk jeans. Recolor the other body's material too: open it from the other body's row in Game Items |
| Add to Project says "nothing new to write" and the line stayed on the Desk | The project has its own copy of that mesh with other materials, and you chose **Keep the Project's**. Add the line again and choose **Replace with the Desk's** if you want the Desk's version. What the project's copy had is then lost |
| There is no **Pack and Play** button in the message | It shows only when REDcode has that project open. Open the project's folder in VS Code, then use REDcode's **Pack and Install** |
| "Saving into a project needs REDbridge" | See [Setting up](#setting-up) |

## In the game

| You see | Do this |
|---|---|
| My change doesn't show at all | Work through the checks in [If you don't see your change](in-the-game.html#3-if-you-dont-see-your-change): the mod is in `archive\pc\mod`, the game was restarted, V wears the item you edited, the look and the way you saved |
| It shows on one body type only | The other body wears another mesh, and your project doesn't have it. A Desk line changes one mesh. Add the other body's mesh too: [Two ways into a project](game-items.html#two-ways-into-a-project) |
| The color in the game is not quite the color I picked | Expected, within limits. The game adds lighting, shine and wear on top of the layer's color. Before EDGEmat 0.6.0 the swatches were also too dark, so update EDGEmat: [Colors on screen and in the game](surfaces.html#colors-on-screen-and-in-the-game) |
| The mod went to `mods`, not `archive\pc\mod` | REDcode's `redcode.pack.redmod` setting is on. See [If REDmod packing is on](in-the-game.html#if-redmod-packing-is-on) |
| Pack and Play installed the mod instead of swapping it in | The swap needs the game running with REDnode, its **MCP server** switched on, and a save loaded. Otherwise REDcode installs for the next start. See [Keep the game running](in-the-game.html#keep-the-game-running) |
| REDnode's launcher has no **Console** | The Console needs REDnode 0.49.5 or later: [update REDnode](../rednode/install.html#updating-rednode) |
| `addItem` answers with an error | Load a save first: at the main menu V isn't in the world. Then check the id, which must match exactly, capitals included |

## New Material

| You see | Do this |
|---|---|
| "... refused the key" | The key is wrong, revoked, or for the other service. Run **Set Image Service Key...** and enter it again |
| "You told REDcode that EDGEmat may not use your ... key" | You pressed **Don't Allow** when REDcode asked. REDcode's Keys view › **Forget Tool Permissions for Keys**, then Generate again and press **Allow** |
| "No answer from ... in ... s" | The service was slow or down. Try again. Nothing was added |
| The service says the request was blocked | It refused the words. Rephrase them, or edit **The words sent** |
| OpenAI asks to verify your organization | That is OpenAI's rule for GPT Image. Verify on platform.openai.com, or use Gemini |
| "Cancelled." | You pressed Cancel. The service may still count the call |
| Generate keeps failing with a new or free key | Press **List models** to see which image models your key can use, and pick one. The services set the limits, and a free key may not be allowed any image model |
| A garment shows no bumps from my material, or the bumps look like dents | The material was made before EDGEmat 0.3.3. Make it again: bumps now lie over the garment's folds, and come out raised. See [On a garment](new-material.html#on-a-garment-the-garment-keeps-its-folds) |
| I can't see the bumps in photo mode | Turn **Depth of Field** off on photo mode's **Camera** tab, and look close, with light from above |

## View in 3D

| You see | Do this |
|---|---|
| The eye says REDcode isn't installed | View in 3D needs [REDcode](../redcode/). The message offers to show REDcode's extension page |
| "REDcode's REDbridge is not running" | Press **Restart REDbridge** in the message, wait for it, then click the eye again |
| The garment shows other colors than I expect | Check the look in the viewer's **Appearance** list. With REDcode 0.10.18 or later the eye opens the look you clicked; an older REDcode starts on the mesh's first look, and the status bar names the right one |
| Glossy or metal parts look matte, there are no bumps, glass is solid, or hair, decals and car paint look plain | Update REDcode to 0.10.19 or later: older REDcodes don't draw these. See [What you see, and what you don't yet](view-in-3d.html#what-you-see-and-what-you-dont-yet) |
| Every material is flat | Check the [log](#start-with-the-log) for `3D view:` lines. With none, REDcode didn't ask EDGEmat: restart VS Code with both extensions installed. If each layer is one flat color, update EDGEmat |
| Dark hair looks lighter and glossier than in the game | Known. REDcode doesn't draw hair's own shading yet ([REDcode #56](https://github.com/Edgemodders/REDcode/issues/56)), so hair also changes with REDcode's **Light** setting. Its color is right |
| Skin looks a little waxy | Known. The game's soft light through skin is not drawn |
| A strong glow looks no brighter than a weaker one | Normal: the 3D view has no bloom |
| My edit doesn't show in 3D, and the setup is open in two tabs | Fixed in EDGEmat 0.5.0, where the 3D view follows the tab you edited last. On an older one, close the other tab |
| Neon signs glow white, or a parked car glows white in REDcode's sector view | Fixed in EDGEmat 0.4.0. Update EDGEmat |
| A right-click on a part in the 3D view only moves the view | The part menu needs REDcode's next release, after 0.10.20, and a mesh on the Desk or in your project. See [Change a part from the 3D view](view-in-3d.html#change-a-part-from-the-3d-view) |
| View in Shadow Box says to start the game, or that the Shadow Box isn't in the game | Start the game with REDnode and load a save. The Shadow Box comes with EDGEfab 0.2.2 or later. If you pressed Don't Allow, restart the game to be asked again |
| My Desk edit doesn't show in 3D | Open the 3D view from the eye on that Desk line or one of its looks. A view opened from Game Items shows the game's own mesh. See [Live while you edit](view-in-3d.html#live-while-you-edit) |
| Colors look lighter or darker than in the game | The preview is approximate, and its light is REDcode's own. Try REDcode's **Light** setting, and Room or Outdoors. Trust the game over the preview: [Colors on screen and in the game](surfaces.html#colors-on-screen-and-in-the-game) |

## Assistants

| You see | Do this |
|---|---|
| "EDGEmat: Claude Code's claude command isn't on the PATH" | Since EDGEmat 0.4.0 it looks in `%USERPROFILE%\.local\bin`, where Claude Code's own installer puts `claude.exe`, and in npm's folder, so update EDGEmat first. If it still says so, either add that folder to your user PATH in Windows' environment variables, restart VS Code and press **Connect Claude Code** again; or press **Copy the Command**, paste it in a terminal and put the full path `%USERPROFILE%\.local\bin\claude.exe` (in quotes) in place of the first word, `claude` |
| Claude doesn't see EDGEmat's tools | Start a **new** Claude Code session after connecting. Run `claude mcp list` in a terminal: `edgemat` should show as connected. If it isn't listed, run **Connect an Assistant (MCP)...** › **Connect Claude Code** again |
| Every EDGEmat tool is listed twice | Both EDGEchat and Connect Claude Code added a server. In EDGEmat 0.6.0 or later, **Connect an Assistant (MCP)...** › **Connect Claude Code** says so and gives you the line that removes one. Keep one: [The easy way: EDGEchat](assistants.html#the-easy-way-edgechat) |
| Claude has no `mat_desk` or `mat_restyle` | Its server is the earlier one that comes with REDnode. The [newer tools](assistants.html#newer-tools) need the server connected from EDGEmat |
| Claude has no `mat_match`, `mat_looks`, `mat_compose`, `mat_layer_part` or `mat_mesh_decal`, or `mat_apply` takes no `desk_id` or `newColor` | They came with EDGEmat 0.4.0, 0.5.0 and 0.6.0. EDGEchat 0.2.1 runs an earlier server. Connect the server from EDGEmat instead: [Assistants](assistants.html#newer-tools) |
| Claude says it has no key for making materials | Hand the key over: [A key for new materials](assistants.html#a-key-for-new-materials) |
| Claude says the library isn't built | Ask it: "Build the EDGEmat library." Or open EDGEmat in VS Code once, which builds the same list |

## Still stuck

Ask on the community [Discord]({{ site.discord }}), or [open an issue](https://github.com/Edgemodders/EDGEmat/issues) with the log lines and what you did. Never paste an API key.
