---
title: EDGEmat's Desk
nav_title: The Desk
section: EDGEmat
order: 4
description: "EDGEmat's Desk: a scratch area for the garments you are working on, with your edits and variations, kept across restarts until you add them to a mod project; the parts of a mesh, each given a game surface or a game material; and the Project view, which lists what your project holds for EDGEmat."
reviewed: 2027-01-02
---

# The <span class="y">Desk</span>

The Desk is where you try things before they go into a mod. Put a garment's mesh on it (its 3D shape, a `.mesh` file), recolor its materials, give a part another of the game's materials, look at it in 3D, make a second version beside it, and add the one you like to a project when you are ready. Nothing on the Desk touches your projects or the game until you say so, and the Desk keeps everything when you close VS Code.

It is the first view in EDGEmat's sidebar, above the [Project](#the-project-view) view, [Game Materials](game-materials.html) and [Game Items](game-items.html). If your EDGEmat has a **Library** view and no Desk, it is an older version: update it in the Extensions view.

Each mesh or setup on the Desk is one **line**. A mesh line unfolds into its **looks** (the same shape in different materials; the game's files call them appearances), and each look into its materials.

| On this page | |
|---|---|
| [Desk, or straight from Game Items?](#desk-or-straight-from-game-items) | When to use it |
| [Put something on the Desk](#put-something-on-the-desk) | From Game Items, from REDcode, from your project |
| [Edit on the Desk](#edit-on-the-desk) | `Ctrl+S` keeps the edit here |
| [Try it: two colors, side by side](#try-it-two-colors-side-by-side) | A ten-minute walkthrough |
| [Variations](#variations) | Several versions of one garment |
| [Add to a project](#add-to-a-project) | One line or all of them, and both body types |
| [Looks](#looks) | A new look, or a part changed in one look only |
| [Filter](#filter) | When the Desk gets long |
| [Compose a material](#compose-a-material) | A worn material from a base and layers, with no mask to paint |
| [A prop's parts](#a-props-parts) | A game surface, a game material or the model's texture on each part of a prop, and [on a game mesh](#a-game-meshs-parts) |
| [Layers on a prop's part](#layers-on-a-props-part) | A new look with rust and dirt over paint, from EDGEfab |
| [Remove things](#remove-things), [Where it lives](#where-it-lives) | |
| [The Project view](#the-project-view) | What your open project holds for EDGEmat |

{% include shot.html caption="The Desk" src="/assets/shots/edgemat/desk.png" alt="The Desk with a line for the jeans mesh l1_012_pwa_pants__jeans_tight reading edited on the Desk, opened to its looks: leather, worn by 2 items, is open and its layered material also reads edited on the Desk; default reads no item. A second line for the same mesh sits below the list." shows="EDGEmat's Desk with two lines for the same jeans mesh, the second named 'blue', both reading 'edited on the Desk', the first unfolded to its looks (leather 'worn by 2 items', default 'no item') and leather's layered material." %}

## Desk, or straight from Game Items?

You don't have to use the Desk. A setup you open from Game Items can be saved straight into a project with **Save to Project**. The short version:

| Use | When |
|---|---|
| **Game Items, then Save to Project** | You want one plain recolor in a project now. It usually covers both body types in one go |
| **The Desk, then Add to Project** | You want to try several versions, come back to it later, or the garment is one Save to Project can't reach. Each Desk line changes one mesh, so one body type |

The full comparison is on the Game Items page: [Two ways into a project](game-items.html#two-ways-into-a-project).

## Put something on the Desk

| From | Do |
|---|---|
| [Game Items](game-items.html) | Find a garment by its name, such as `comfy rocker`. Unfold it to its mesh, hover the mesh row and press **+** (**Add to Desk**) |
| REDcode's **Game Assets** view | Right-click a `.mesh` › **Open in EDGEmat**. Game Assets knows file paths, not in-game names: use its funnel (**Filter Game Assets**) with part of the file name, such as `l1_012_pwa`. With REDcode 0.10.5 or later the command shows only on meshes, setups (`.mlsetup`) and surfaces (`.mltemplate`) |
| REDcode's **Project** view, VS Code's Explorer, or a mesh's editor tab | Right-click a `.mesh` › **Open in EDGEmat**. A mesh from your project shows **from &lt;project&gt;** on its line |
| EDGEmat's [Project view](#the-project-view) | Click a mesh |
| REDcode's 3D view | **Open in EDGEmat** in its toolbar, on the mesh you are looking at. The look on screen opens |
| A game `.mlsetup` in Game Assets | **Open in EDGEmat** puts the setup itself on the Desk and opens it |

| What you should see | |
|---|---|
| On the Desk | The mesh as a new line, selected, with its looks under it. One look is unfolded: the one the most in-game items wear, or the one you found it under in Game Items |
| In the editor area | If that look has just one layered material, it opens in the [setup editor](setup-editor.html) straight away. If it has several, a message in the status bar (the strip at the bottom of VS Code) asks you to click the one you want |
| Beside each look | Who wears it: **worn by 2 items**, or **no item** |

> **Pick a look that an item wears.** A look marked **no item** is worn only by NPCs, so V can't put it on and you can't check your change in the game. Hover a look for the names and ids of the items that wear it. If the look you wanted says **no item**, choose another look of the same mesh.

The first time, the "worn by" marks take about ten seconds to appear, while EDGEmat reads every clothing item in the game.

## Edit on the Desk

1. Under a look, click a layered material. It has a stacked-sheets icon and the grey text **multilayered · ...mlsetup**.
2. The setup editor opens. Under the title it says "on the Desk" and "Ctrl+S saves it on the Desk".
3. Change layers as usual ([Changing a layer](setup-editor.html#changing-a-layer)), then press `Ctrl+S`.

EDGEmat does not ask where to save: the edit stays on the Desk. The line and the material now read **edited on the Desk**.

- **View in 3D** (the eye on a mesh line, or on one of its looks) shows the Desk's edit, on that look. If you open the same mesh from Game Items or from REDcode's Game Assets, you still see the game's original colors.
- The edit lives on that Desk line only. Your projects and the game don't change.
- A material with no layers, such as `metal_base.remt` on a shoe's lights, has no setup to open. A click on it opens a short menu of what can go on it instead: see [A game mesh's parts](#a-game-meshs-parts).

## Try it: two colors, side by side

You need REDcode installed, for the 3D view. No project is needed until the last step.

1. In **Game Items**, search `comfy rocker` and unfold **Comfy rocker aramid-weave slim-fits**.
2. Under your V's body, hover the mesh `l1_012_pwa_pants__jeans_tight.mesh` (feminine; `l1_012_pma_...` on the masculine body) and press **+**.
3. The Desk shows the mesh with its look **leather** open, and the setup editor opens on leather's layers. Click the biggest layer, pick another color, and press `Ctrl+S`.
4. On the Desk, hover the look **leather** and press its **eye**. The 3D view opens on leather. (With a REDcode older than 0.10.18 it opens on the first look: pick **leather** in its **Appearance** list.)
5. Back in Game Items, press **+** on the same mesh again.
6. Recolor the new line differently: unfold its look **leather**, click its layered material, pick a color, `Ctrl+S`.
7. Right-click the new line › **Rename...**, type `blue` and press Enter.

| What you should see | |
|---|---|
| After step 3 | The line and its material read **edited on the Desk** |
| After step 4 | The pants in your new color, in REDcode's 3D view |
| After step 5 | A second line, **..., variation 2**, with the game's colors. The status bar says it is a fresh copy |
| After step 7 | Two lines, the second reading **..., blue**. The eye on each line shows its own color |

To wear one of them, go on to [Add to a project](#add-to-a-project). To throw both away, see [Remove things](#remove-things).

## Variations

A variation is a second copy of the same garment on the Desk, with its own edits. What happens when you put a mesh on the Desk again depends on the line that is already there:

| The line that is there | Putting the mesh on the Desk again |
|---|---|
| Has no edit yet | Just selects that line |
| Has an edit | Adds a fresh line, **..., variation 2**, with the game's colors |

"Putting it on again" means the **+** in Game Items, or **Open in EDGEmat** in REDcode, as the first time.

Right-click a line › **Rename...** to give it a name, such as `blue`. The line then reads **..., blue**.

## Add to a project

| Button | Adds |
|---|---|
| The **new-file icon** on a line (hover it), or right-click › **Add to Project...** | That line |
| The **+** in the Desk's title bar (**Add the Desk to Project...**) | Every line. When one mesh is there twice, it asks which variation goes in: a mesh can wear only one in the game |

1. Save your edits first with `Ctrl+S`. EDGEmat warns you if a setup on that line still has unsaved changes.
2. Press the button. If REDcode has a project open, the line goes there. Otherwise you pick a project folder.
3. A dialog says what will be written. Choose **Add to Project**, or **Add and Remove from the Desk** (**Add and Clear the Desk** when you add everything).

| What you should see | |
|---|---|
| A message | "EDGEmat: Added ... to &lt;project&gt;: 2 files written", with **Reveal in REDcode** and **Pack and Play** buttons |
| In REDcode's Project view | Your setup under a new name, ending in your project's name, and the mesh. **Reveal in REDcode** selects the mesh there (REDcode 0.10.10 or later) |

What was written: each edited setup is saved as a **new setup**, and the mesh on that line is copied into the project and changed to use it. So the change shows in the game without any helper mod. A mesh the project already has is kept, and only changed to use the new setup. A mesh whose parts you changed on the Desk ([A game mesh's parts](#a-game-meshs-parts)) goes in changed, with its new material files. So does a surface you gave a [new color](setup-editor.html#a-color-the-surface-doesnt-have).

Every EDGEmat message starts with **EDGEmat:**, so you can tell it from another tool's: EDGEfab has a Desk and an Add to Project too.

**Both body types.** A Desk line is one mesh, and most garments have one mesh for the feminine body and another for the masculine. Adding one line recolors one body type only. To cover both, put both meshes on the Desk, make the same change on each, and add both. Or use the other route: [Two ways into a project](game-items.html#two-ways-into-a-project).

Two special cases:

- **The project isn't open in REDcode.** EDGEmat opens it afterwards, so you can see what went in. If this window has no folder open, the window reloads on the project. That is normal, and the Desk stays as it is. If this window already has a folder open, the project opens in a new window. REDcode's Project view then comes forward, with the same message and **Pack and Play**.
- **The project already has its own copy of the mesh, with other materials.** For example, you put a [new material](new-material.html) on the same look earlier. EDGEmat asks first. **Replace with the Desk's** puts the Desk's mesh in, with your Desk edits, and what the project's copy had is lost. **Keep the Project's** leaves the project as it is, and the line stays on the Desk with its edits.

Then pack and install: [Your mod in the game](in-the-game.html). The **In the game** section of the setup editor, and right-click › **Copy REDnode Command** on a look, give you the command that puts the right item on V.

## A prop's parts

A prop is often made of parts, each with its own material: a vending machine's front, its body, its glass. A prop that [EDGEfab](../edgefab/), EDGE's asset maker, made from a 3D model has one material per part, all wearing the model's own texture. On the Desk you can give any part a surface or a material from the game instead, or give it the model's texture back.

This works on a mesh in your mod project, an EDGEfab prop or any other, and on a mesh straight from the game ([below](#a-game-meshs-parts)). Put a project's mesh on the Desk from the project: in REDcode's **Project** view, right-click the `.mesh` › **Open in EDGEmat**. Under its look, each part is one row, saying what it wears:

| The row shows | The part wears |
|---|---|
| A picture icon and **the model's own texture** | The texture its model came with |
| A layers icon and **multilayered · &lt;part&gt;.mlsetup** | A game surface in one of its colors, put on with **Use a Game Surface...** |
| The name of a material file, such as `z_emissive_blue.mi` | A game material, or one made with [New Material](new-material.html) |

{% include shot.html caption="A prop's parts on the Desk" src="/assets/shots/edgemat/desk-parts.png" alt="The Desk with vending_parts.mesh from a project, its look unfolded to nine part rows: one multilayered setup, several reading the model's own texture and some wearing a game material, with the right-click menu open on a part: Copy REDnode Command, New Material Here..., Use a Game Surface..., Use a Game Material... and Back to the Model's Texture." shows="The Desk with vending_parts.mesh from a project, its look unfolded to nine part rows: most reading 'the model's own texture', one 'multilayered' car paint setup, one z_emissive_blue.mi, and the right-click menu open on a part with Use a Game Surface..., Use a Game Material..., New Material Here... and Back to the Model's Texture." %}

Right-click a part's row for these commands. Hovering the row also shows two icons at its right: colors for **Use a Game Surface...** and the sparkle for **New Material Here...**. A click on a part with no layers, such as one that wears the model's texture, opens a short menu with the same choices: it has no setup to open. A click on a layered part opens its setup.

| Command | Does |
|---|---|
| **Use a Game Surface...** | Pick one of the game's surfaces, such as car paint or concrete, then one of its colors, or **New Color...** for one it lacks. EDGEmat writes a setup with that one layer for the part. The [setup editor](setup-editor.html) opens it like any other, so you can change its color or tiling later |
| **Use a Game Material...** | Pick one of the game's materials that suit any shape: glass, glows, tiling metals and woods. Type words to search: every word counts, in the name, the path, "glow" for one that glows and "glass" for glass, so `glow blue` finds the blue glows. Or choose **A game path...** and type the path of any other `.mi`, such as one from REDcode's Game Assets |
| **Match a Picture...** | The game's surfaces that look like a picture, such as the part's own texture, built in layers: [Match a Picture](match-a-picture.html#build-it-on-a-part) |
| **Make a Surface from a Picture...** | A material the game doesn't have, such as old planks, from a photo: [Make a Surface](match-a-picture.html#make-a-surface-from-a-picture) |
| **Compose a Material...** | A whole layered material from plain choices, such as painted metal with rust and dirt over it: [Compose a material](#compose-a-material) |
| **New Material Here...** | A material of your own, from words or a photo: [New Material](new-material.html) |
| **Back to the Model's Texture** | Only on a prop EDGEfab made. The part wears its model's texture again |

You can also right-click the part itself in REDcode's 3D view: [Change a part from the 3D view](view-in-3d.html#change-a-part-from-the-3d-view).

On a mesh in your project, these change the project's own mesh straight away, not a Desk copy. Pack the project to see them in the game. Each message has **Reveal in REDcode**, which selects the changed mesh, or the new `.mi`, in REDcode's Project view.

### Try it: car paint on one part

You need a project with a prop in it, open in REDcode.

1. In REDcode's **Project** view, right-click the prop's `.mesh` › **Open in EDGEmat**. The Desk shows the mesh with its look unfolded: one row per part.
2. Hover a part's row and click the colors icon at its right (**Use a Game Surface...**).
3. A list of the game's surfaces opens at the top of the window. Type `car paint` and choose **car paint metallic 01**.
4. The list of its colors opens. Type `red` and choose **red**.
5. Press **Open Setup** in the message, or click the part's row.
6. On the look row, above the parts, click the **eye** (View in 3D).

| What you should see | |
|---|---|
| After step 4 | A message: "... now wears car paint metallic 01, red. Tiling ..." with an **Open Setup** button. The row now has the layers icon and reads **multilayered · ...mlsetup** |
| After step 5 | The setup editor with one layer: car paint metallic 01, red. Change it and press `Ctrl+S`: it saves in the project |
| After step 6 | REDcode's 3D view with that part in red, with car paint's shine (REDcode 0.10.15 or later; an older one shows it flat). Still approximate: the game has the last word on the look |

Then pack and install the project ([Your mod in the game](in-the-game.html)), and place the prop in the game, for example with [EDGEbuilder](../edgebuilder/).

### Good to know

- **Tiling.** EDGEmat sets a surface's tiling from the part's size, about one repeat a metre, and the message says the number. On a vending machine's front car paint came out at the right size in the game. If the grain looks far too big or too small, change **Tiling** in the setup editor.
- **The first Use a Game Material** reads your game's materials once, about ten seconds, with a notification. After that the list opens at once. Its title says how many suit any shape, a few hundred.
- **A material that may not fit.** Decals, and layered materials painted for one particular mesh, are left out of the list. A path you type that may not fit gives a warning, such as "blood_b.mi may not suit this part: made for another kind of mesh or effect (decal.remt). Use it anyway?" **Cancel** changes nothing.
- **Decals.** A decal goes on a decal patch of its own, not on a whole part. EDGEmat writes a decal's material when an assistant asks with `mat_mesh_decal` (made for [EDGEfab](../edgefab/)'s decals): from one of the game's decals (graffiti, signs, stains, letters; one letter or frame of an atlas), or from your own PNG with see-through, such as a sticker or a logo. Road markings and effects have no mesh decal and are refused.
- **Parts follow the model.** How the parts were split is the model's. On the test vending machine, the shelves of drinks belonged to the front, so they took the car paint too.

### A game mesh's parts

The same commands work on a mesh straight from the game: a garment, a shoe, a prop. Put it on the Desk with **Open in EDGEmat** in REDcode's Game Assets, or Game Items' **+**. Each material under its looks is a part. The change is made in the Desk line's own copy of the mesh, so the game and your projects don't change until you add the line to a project.

| Command | Does |
|---|---|
| **Use a Game Surface...**, **Use a Game Material...**, **Match a Picture...**, **Make a Surface from a Picture...**, **Compose a Material...** | As on a project's mesh, above, in the Desk line's copy |
| **Back to the Game's Material** | Only on a part you changed. It wears the game's own material again |

| What you should see | |
|---|---|
| On the part's row | **changed on the Desk**, then what it wears, such as "one surface · red.mlsetup" or `z_emissive_blue.mi` |
| On the mesh line | **edited on the Desk**. Its tooltip names the parts you changed |
| In the 3D view | The change, as with any Desk edit: [Live while you edit](view-in-3d.html#live-while-you-edit) |

A game surface's files go in a folder of their own beside the mesh, `<mesh folder>\edgemat\<mesh name>`, which the game doesn't have, so they never replace a game file. **Add to Project** (the new-file icon on the line) puts the changed mesh and those files into the project. If the project already has its own copy of that mesh with other materials, EDGEmat asks first: **Replace with the Desk's** or **Keep the Project's**.

**Try it: blue car paint sneakers.** In REDcode's Game Assets, filter `s1_055_pwa_shoe__converse` (`s1_055_pma_...` on the masculine body), right-click the `.mesh` › **Open in EDGEmat**, and open its look **red** (worn by 3 items). Click the colors icon on its material **red**, type `car paint`, choose **car paint metallic 01**, then a blue. Add the line to a project, pack it, and give V `Items.CasualShoes_01_basic_05`, the **Street tactical-fiber high-tops**: they are in car paint in the game.

## Looks

A mesh with several looks often shares one material between them: change it, and every one of them changes. To change one look only, to add a look of your own or to hide a part, use the [Looks editor](looks.html). Open it with the **palette** icon (**Edit Looks**) on a mesh line or on a look.

## See it in the game

The **half-dark circle** on a mesh line or a look (**View in Shadow Box**) shows the mesh in your running game, in a black room with one lamp, without packing a mod. It needs REDnode and the Shadow Box: [In the game's own light](view-in-3d.html#in-the-games-own-light-the-shadow-box).

## Filter

When the Desk gets long, press the **funnel** in its title bar (**Filter...**) and type part of a mesh's, a look's or a material's name. Only the lines that have it show, and a line above the rows says **Filter: "..."**. Nothing is removed. **Clear the Filter** brings every line back. If a mesh you put on the Desk is hidden by the filter, a message says so.

## Compose a material

Since EDGEmat 0.5.0 you can make a whole worn material for a part from plain choices: painted metal with light rust and patches of dirt, for example. There is no mask to paint. Each layer over the base is placed by a **microblend**, one of the game's detail patterns such as scratches or dirt stains, at the share you ask for.

It works on a part of any mesh on the Desk: a mesh in your project, or one straight from the game.

1. Right-click the part's row › **Compose a Material...**.
2. Pick the base surface, such as `iron cast painted`, then its color. **New Color...** at the top of the list takes a color the surface lacks, such as `beige`.
3. Choose **Add a layer over it...** and pick a surface (`rust thick flaky`), its color, how much it covers, and the microblend that places it. Those marked **fits** suit that much cover; type a name to find any other.
4. Add more layers the same way, then choose how to finish.

| How much it covers | About |
|---|---|
| All | The whole part. No microblend needed |
| Most, Half | 70%, 50% |
| Patches | 30% |
| Light wear | 15% |
| Scratches, Specks | 8%, 4% |

| Finish with | Does |
|---|---|
| **Compose it on the part** | The part wears it in every look that uses the part |
| **Compose it as a new look...** | A new look of the mesh wears it, under the name you type. The other looks stay as they are |

| What you should see | |
|---|---|
| A message | What the part, or the new look, now wears, with **Open Setup** |
| View in 3D, on the part's look or the new one | The base in its color, with the wear over it |
| The setup editor | One layer for the base and one for each you added, to change like any other. Each layer's share there is what you still see of it, so it can be less than you asked where a layer above hides it |

Seen in the game: an air conditioner in beige paint with rust specks and dirt. The dirt came out lighter there than in the 3D view, so trust the game for how strong the wear is.

## Layers on a prop's part

A part of a prop can wear several of the game's surfaces in layers, each cut by a mask: rust and dirt over paint, for example. It comes as a **new look** of the mesh, so the prop's other looks stay as they were. This was made for [EDGEfab](../edgefab/)'s weathering, coming in EDGEfab's next release, which draws the mask from the part's shape. An assistant can make one with `mat_layer_part` ([Assistants](assistants.html#newer-tools)). A part that is layered already, as most game props' bodies are, can keep all its own layers, with the new ones on top.

Where you see it:

| Where | What |
|---|---|
| On the Desk | The mesh with the new look, such as `weathered`, beside its others. Under it the part's material is a layered one, with the new look's name in it |
| The setup editor | A click on that material opens its setup: the layers, and the map drawn from the project's own mask set |
| View in 3D | The eye on the new look shows the part in its layers, the rest of the prop as before |

Pack the project and switch the prop to the new look in the game. How it looks in the game is tested with EDGEfab's weathering.

## Remove things

| Button | Does |
|---|---|
| The **×** on a line (hover it), or right-click › **Remove** | Removes that line from the Desk. A line with edits, or with parts you gave other materials, asks first ("Remove ... from the Desk?"), because they are deleted. If a setup from that line is open with changes not saved yet, it says so too, and closes the setup's tab. (Take Off the Desk before 0.3.4) |
| **Clear the Desk...** in the title bar (the trash can) | Removes everything, edits included, after asking |

**Add to Project** with **Add and Clear the Desk** also closes the tabs of setups from the Desk.

Your projects keep what you added to them. If a setup tab or 3D view still has one of the Desk's files open, Windows may hold that file for a moment. The Desk is empty all the same, a note says so, and EDGEmat deletes the file when it next starts.

## Where it lives

In `%LOCALAPPDATA%\EDGEmat\desk`, on your PC only, with one folder per line.

> **Deleting `%LOCALAPPDATA%\EDGEmat` deletes the Desk,** with every edit you have not added to a project. The rest of that folder is safe to delete: see [Where EDGEmat keeps things](install.html#where-edgemat-keeps-things).

EDGEmat's Desk is its own. Other EDGE tools that have a Desk keep theirs separately. The shared store for work you keep for good is the [EDGE Library](../library.html).

## The Project view

The **Project** view, under the Desk, lists what the open project holds for EDGEmat, in four groups with a count each. It is the same kind of view other EDGE tools have, such as EDGEwave's and EDGEhack's. It reads the project's own `source\archive` folder, every folder below it, so files another tool or you put there show too, and it keeps up as files come and go.

| Group | Lists | A click |
|---|---|---|
| **Meshes** | `.mesh` files | Puts the mesh on the Desk, as **Open in EDGEmat** does |
| **Setups** | `.mlsetup` files | Opens the setup in the [setup editor](setup-editor.html) |
| **Materials** | `.mi` files | Opens the file in an editor tab |
| **Mask sets** | `.mlmask` files | Nothing: a mask set is read through a setup |

Each row is a file's name, with its folder beside it, such as `edgefab_partmaterials\props\vending_parts`.

| Button | Where | Does |
|---|---|---|
| **Filter...** (funnel), **Clear the Filter** | Title bar | Shows only the files whose name or folder has your words |
| **Refresh** | Title bar | Reads the project again |
| **Reveal in File Explorer** | Hover a row (the open-folder icon), or right-click | Opens File Explorer on the file's folder, with the file selected |
| **Copy Path** | Right-click a row | Copies the file's full path |
| **Open in EDGEmat** | Right-click a mesh | Puts it on the Desk |
| **Edit Looks**, **View in Shadow Box** | Right-click a mesh | The mesh's [looks](looks.html), and the mesh [in your running game](view-in-3d.html#in-the-games-own-light-the-shadow-box) |
| **Open Material in EDGEmat...** | Right-click a setup | Opens it in the setup editor |

| The view says | Means |
|---|---|
| "No project open. Open a WolvenKit project in REDcode ..." | Open your project in REDcode's Project view, or **File** › **Open Folder...** on the project's folder |
| "The open project has nothing for EDGEmat yet ..." | No mesh, setup, material or mask set under `source\archive` yet. **Open in EDGEmat** on a game mesh, then **Add to Project** on the Desk, puts one there |

## Ask an assistant instead

An assistant connected to EDGEmat can use the Desk too: "put the slim-fits on EDGEmat's Desk, then list the Desk". The tool is `mat_desk`. For a prop's parts, ask "which parts does my vending machine have, and what does each wear?" or "put red car paint on its front": the tools are `mat_parts`, `mat_materials` and `mat_apply`, which also work on a game mesh on the Desk. A worn material from a base and layers is `mat_compose`: "make the crate's frame weathered beige steel". Layers through a mask of your own are `mat_layer_part`. They need EDGEmat's own server, not the older one that comes with EDGEchat. See [Assistants](assistants.html).
