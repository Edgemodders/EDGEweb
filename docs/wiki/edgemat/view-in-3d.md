---
title: View in 3D with EDGEmat
nav_title: View in 3D
section: EDGEmat
order: 6
description: "See a garment or a prop on its mesh as the game draws it, approximately: EDGEmat's View in 3D opens REDcode's 3D viewer and gives it each material's colors, shine, bumps, glass, glow, car paint, decals, hair, skin and eyes, and follows your edits as you make them."
reviewed: 2027-01-02
---

# View in <span class="y">3D</span>

The color map in the setup editor shows where each layer goes on a flat texture. **View in 3D** shows the garment itself, in [REDcode](../redcode/)'s 3D viewer, where you can turn it around. Since EDGEmat 0.4.0 it looks much more like the game: each layer has its surface, color, shine and bumps, glass is see-through, lights glow, and car paint, decals, hair, skin and eyes have their own looks.

EDGEmat doesn't have a viewer of its own: REDcode shows the mesh (the garment's 3D shape), and EDGEmat gives REDcode's viewer the materials. So you need REDcode installed. Its REDbridge starts by itself when VS Code opens.

> **Use REDcode 0.10.19 or later.** It draws everything on this page. An older REDcode draws less: colors and grain, without some or all of shine, glass, glow, car paint, decals, hair and the live drawing. Update REDcode in the Extensions view.

| On this page | |
|---|---|
| [How to use it](#how-to-use-it) | The eye button, on a mesh or on a look |
| [What you see, and what you don't yet](#what-you-see-and-what-you-dont-yet) | Each kind of material, and what is still missing |
| [Live while you edit](#live-while-you-edit) | And where the preview reaches |
| [Change a part from the 3D view](#change-a-part-from-the-3d-view) | Right-click the part you mean |
| [In the game's own light: the Shadow Box](#in-the-games-own-light-the-shadow-box) | The real thing, in your running game |
| [Good to know](#good-to-know) | |

{% include shot.html caption="The Sunny Ammo sneakers in 3D" src="/assets/shots/edgemat/view-in-3d-sneakers.png" alt="REDcode's 3D view of s1_055_pwa_shoe__converse.mesh with the look red_yellow_graphic picked: black soles, red trim and a yellow upper, and the note EDGEmat: approximate in the toolbar line." shows="REDcode's 3D view of s1_055_pwa_shoe__converse.mesh with the look red_yellow_graphic picked: black sole, red trim and the orange-brown upper, and the 'EDGEmat: approximate' note in the viewer's toolbar." %}

## How to use it

1. In [Game Items](game-items.html), search for a garment and unfold it to a mesh. A mesh on the [Desk](desk.html) works the same way, and shows the Desk's edits.
2. Hover the mesh's row, or one of its look rows, and click the **eye** (or right-click › **View in 3D**).
3. REDcode opens the mesh in a new tab, on its 3D view, on the look you clicked. A mesh can have several looks (the game's files call them appearances). Click the eye on another look of the same mesh and the open tab switches to it.
4. Drag to turn the model. Switch looks in the viewer's **Appearance** list to compare them.

| What you should see | |
|---|---|
| After step 3 | The garment in 3D, on the look you clicked, and an **approximate** note in the viewer |

With a REDcode older than 0.10.18, the view always starts on the mesh's first look, which is often not yours. The status bar at the bottom of VS Code then names the one you came from, for example: *EDGEmat: pick the look "red_yellow_graphic" in the 3D view*. Choose that name in the viewer's **Appearance** list.

Without REDcode installed, the eye says so and offers to show REDcode's extension page.

## What you see, and what you don't yet

| Kind of material | In the 3D view |
|---|---|
| Layered (`.mlsetup`), on most clothing and many objects | Each layer's own surface, such as felt, leather or chrome, with its grain, in the layer's color, where its mask puts it, with smooth edges. Each layer's **Roughness** and **Metal** presets give it its shine: metal trim reflects the light, leather is glossier than canvas, rubber stays matte. Its **Bumps** preset, and its microblend's wrinkles, wear and dust, show as relief over the garment's own folds and seams |
| Textured, such as logos, stitches and a prop's model texture | Its own color texture, with its tint, and its own shine and bump textures where it has them |
| Glowing: lights, screens, signs | They glow in their own color, brighter than anything lit, and keep glowing when you turn REDcode's light down. Neon signs too, in each look's color |
| Glass | See-through, with its tint |
| Car paint | The paint with its clear coat: a sharp highlight on top, where the game coats it, and none on the trims, rubber and chrome beside it |
| Decals: graffiti, stickers, signs on a mesh | Their shapes in their colors, with the surface showing round them. Patches a look hides are hidden |
| Hair | Strands, in the hair color the game gives that look, with gaps between them, and the hair cap on the scalp |
| Skin | Each skin-tone look (pale to dark, and the NPC variants) in its own tone, keeping the skin's detail |
| Eyes | The iris in its color (brown, green, blue...), at the size the game gives it, so cyberware eyes such as Takemura's show their ring. Lashes as strands. The wet shell over each eye is a faint shadow at the corners |

The viewer marks EDGEmat's picture **approximate**. It is drawn from what the game shows, not from the game's own shaders, so it is close but not the same. What it doesn't show yet:

| Not yet | So |
|---|---|
| Hair's own shading | Dark hair looks lighter and glossier here than in the game, and it changes with REDcode's [Light](../redcode/viewers.html#the-light) setting. REDcode doesn't draw hair's own shading yet ([REDcode #56](https://github.com/Edgemodders/REDcode/issues/56), being worked on) |
| Light through skin | Skin looks a little waxy. The game's soft light through skin is not drawn |
| A glow's halo | There is no bloom, so a strong glow and a stronger one look alike here. A glow doesn't light what is near it |
| An eye's wetness | Eyes look dry |
| The game's lighting | Light and shadow are REDcode's viewer's own: its **Light** setting, and Room or Outdoors for reflections. See [the light](../redcode/viewers.html#the-light) |

Some looks are not measured against the game yet: how see-through each glass is, and car paint's lacquer. Small differences remain too, such as a few specks or patches on some surfaces. Trust the game over the preview.

{% include shot.html caption="The Arasaka jacket in 3D" src="/assets/shots/edgemat/view-in-3d-jacket.png" alt="REDcode's 3D view of t2_078_ma_jacket__samurai.mesh on its default look: a dark grey patterned jacket with pale trim, five submeshes listed on the right." shows="REDcode's 3D view of t2_078_ma_jacket__samurai.mesh on its default look: a near-black jacket with the Arasaka decals and stitches showing as textures." %}

## Live while you edit

Keep the 3D view open beside the [setup editor](setup-editor.html). While a setup is open, the 3D view shows it as edited, before you save, and follows each change, undo (`Ctrl+Z`) and redo (`Ctrl+Y`). Close the editor without saving and the 3D view goes back to the saved setup. When a mesh's looks share one setup and it is open in two tabs, the view follows the tab you edited last (since EDGEmat 0.5.0).

EDGEmat draws a layered material live: REDcode's viewer works out each pixel itself, so fine grain stays sharp up close. A change to a layer's **Tiling**, **Offset**, **Opacity**, color, or its **Roughness**, **Metal** or **Bumps** preset shows the moment you make it. A new surface or microblend takes about a second, while EDGEmat makes its pictures.

After a save, a [new material](new-material.html) put on the mesh, or a change to a part on the Desk (a game surface, a game material, back to the model's or the game's material: see [A prop's parts](desk.html#a-props-parts)), the view draws the materials again by itself.

The live preview only reaches a 3D view opened from the same place as the setup:

| You opened the setup from | Open View in 3D from |
|---|---|
| Game Items (a game file) | The mesh row in Game Items |
| A line on the Desk | The eye on that Desk line, or on one of its looks |
| A game `.mlsetup` in REDcode's Game Assets (**Open in EDGEmat**) | Any 3D view of a game mesh that uses it |
| Your project | The project's copy of the mesh |

A 3D view of the game's mesh, opened from Game Items or from REDcode's Game Assets, keeps the game's look. It does not show an edit you made on a Desk mesh.

## Change a part from the 3D view

In the 3D view of a mesh on the Desk or in your project, right-click a part without dragging. The part is outlined, and a small menu with its material's name offers the same commands as its row on the Desk: **Use a Game Surface...**, **Use a Game Material...**, **Match a Picture...**, **Compose a Material...**, **Edit Looks...** and **More for This Part...**. See [A prop's parts](desk.html#a-props-parts).

> **Needs a newer REDcode.** This menu comes with REDcode's next release, the one after 0.10.20. Until then a right-click moves the view, as before, and you use the part's row on the Desk.

A game mesh opened from Game Items has no such menu: it is the game's own file. Put it on the Desk first (**+**).

## In the game's own light: the Shadow Box

The 3D view is close to the game. **View in Shadow Box** is the game: it shows a mesh, a surface or your unsaved edits in your running game, in a black room with one lamp. There is no mod to pack and no restart.

What you need:

| | |
|---|---|
| The game | Running with [REDnode](../rednode/), with a save loaded |
| The Shadow Box | A REDnode app that [EDGEfab](../edgefab/) puts into your game, from EDGEfab 0.2.2 |

| Where the button is | What you see |
|---|---|
| The Desk: the **half-dark circle** on a mesh line or a look | The mesh in that look's materials |
| Game Items and the Project view: right-click a mesh | The same |
| A setup's tab: the half-dark circle in its title bar | The garment with your changes, saved or not |
| A [surface's page](surfaces.html#see-it-on-a-cube-in-the-game) | The surface in the color you chose, on a cube |

1. Press the button. EDGEmat packs a small preview, which takes a few seconds.
2. The first time, the game asks whether EDGEmat may do this. Press **Allow** there (F10 gives you the mouse).
3. Drag to turn it. Press the button again after another change: it changes in place, seen from where you left it.
4. Press Esc to leave. The game is as it was.

If nothing can be shown, the message says what is missing: the game isn't running with a save loaded, or the Shadow Box isn't in the game yet.

{% include shot.html caption="A mesh in the Shadow Box" src="/assets/shots/edgemat/view-in-3d-a-mesh-in-the-shadow-box.png" alt="The game&#39;s Shadow Box: the medium dumpster in its green painted look in a black room, lit by one lamp." shows="The game's Shadow Box: the medium dumpster in its green painted look in a black room, lit by one lamp." %}

## Good to know

- The first time a material is shown, EDGEmat makes its pictures from the game's files. That takes about a second for a whole jacket. After that they are kept.
- **Show Log** in Game Materials' **`...`** menu lists each request, such as `3D view: 5 of 5 materials for ...t2_078_ma_jacket__samurai.mesh, look default, in 1055 ms`.
- **View in 3D** on a mesh in your project opens the project's copy, and EDGEmat reads your project's copies of its setups and textures first. That holds for a project's mesh opened on the Desk too, such as a [prop's parts](desk.html#a-props-parts) with game surfaces or new materials on them.
- You can go the other way too: **Open in EDGEmat** in the 3D view's toolbar puts the mesh you are looking at on the [Desk](desk.html).
- REDcode's sector view uses the same drawing: its **Materials** shows a picked thing's materials as EDGEmat renders them ([REDcode's sector view](../redcode/sectors.html#picking-a-thing-and-its-materials)).
