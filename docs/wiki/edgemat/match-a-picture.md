---
title: "Match a Picture, and make a surface from one"
nav_title: Match a Picture
section: EDGEmat
order: 8.5
description: "Give EDGEmat a picture of a texture. Match a Picture finds the game's surfaces that look like it and builds them in layers on a part. Make a Surface from a Picture turns a photo into a surface the game doesn't have."
reviewed: 2027-01-02
---

# Match a <span class="y">Picture</span>

You have a picture of how something should look: the texture of a 3D model you made, or a photo of rusty metal. The game has about 390 surfaces of its own, and they look best in its light. **Match a Picture** finds the ones that look most like your picture, and can build them onto a part of a mesh in layers: red paint here, rust there, bare metal where the paint is worn off.

When the game has nothing like it, such as old wooden planks, **Make a Surface from a Picture** turns the picture itself into a surface.

Both came with EDGEmat 0.6.0. Both work on your PC from your own game: no AI service, no key and nothing sent anywhere.

| You want to | Use |
|---|---|
| Know which game surfaces look like a picture | [Find surfaces like a picture](#find-surfaces-like-a-picture) |
| Dress a part so it looks like its picture, in the game's own surfaces | [Build it on a part](#build-it-on-a-part) |
| A material the game doesn't have, from a photo | [Make a Surface from a Picture](#make-a-surface-from-a-picture) |

## Find surfaces like a picture

1. Open **Match a Picture...** from the **`...`** menu of [Game Materials](game-materials.html), from the command palette, or by right-clicking a picture in VS Code's Explorer.
2. Choose the picture: a PNG, JPG, TGA, DDS, BMP or TIFF.
3. Say what it is made of, such as `metal painted` or `leather`, and press Enter. You can leave it empty, but a word helps more than anything else. A category word, such as `metal` or `fabric`, keeps the search to that category.

| What you should see | |
|---|---|
| A list | Your picture split into its main colors, called regions, each with its share of the picture |
| Under each region | The five surfaces that fit it best, each with its color, why it was chosen, and a small picture of it in that color |
| After choosing one | Its [surface page](surfaces.html) |

The first time takes longer: EDGEmat looks at each of the game's surfaces once, and keeps the result.

{% include shot.html caption="Surfaces like a picture" src="/assets/shots/edgemat/match-a-picture-surfaces-like-a-picture.png" alt="The Match a Picture list for a rusty red dumpster texture: each region of the picture as a heading with its share and color, and metal surfaces under each, with a small picture in that color." shows="The Match a Picture list for a rusty red dumpster texture with the words 'metal': regions as headings with their share and color, and five metal surfaces under each with a small picture in that color." %}

## Build it on a part

This puts the result on a part of a mesh: a mesh on the [Desk](desk.html), or one in your mod project. It suits a generated model best, such as a prop [EDGEfab](../edgefab/) made, since each of its parts has a texture to match.

1. On the Desk, right-click the part › **Match a Picture...**.
2. Choose the picture. A part that wears a texture offers **Its own texture**, or **The model's own texture**. Any part takes **Choose a picture...**.
3. If you chose a picture, say what kind it is (below).
4. Say what it is made of, such as `metal painted`, and press Enter.
5. A list shows the picture's colors, each with its share and the surface it would get. Is one wrong? Choose it, type what it is made of, such as `rust`, and press Enter.
6. Choose **Build it**.

| The kind of picture | Use it for |
|---|---|
| **Laid out for this part** | A texture made for this very mesh, such as a generated model's own. Each color lands where it is in the picture |
| **A texture that repeats** | A photo of a surface, such as rusty metal. The other colors are scattered over the main one by the game's wear patterns |
| **A texture that repeats, to use as it is** | A pattern the game has no surface for. This is [Make a Surface](#make-a-surface-from-a-picture) |

| What you should see | |
|---|---|
| A message | What the part wears now, and how close it came, such as "very close to the picture" |
| **Show the Comparison**, in the message | Your picture on the left, the result on the right |
| **Open Setup**, in the message | The [setup editor](setup-editor.html), with one layer for each color, to change like any other |
| **View in 3D** on the look | The part in its new surfaces |

{% include shot.html caption="The comparison" src="/assets/shots/edgemat/match-a-picture-the-comparison.png" alt="Match a Picture&#39;s comparison for the dumpster: the red, rusty picture on the left and the built layers on the right, with the same red in the same places and the rust and bare metal as one brown-grey." shows="Match a Picture's comparison for the dumpster: the red rusty picture on the left and the built layers on the right, the same red in the same places, the rust and bare metal as one brown-grey." %}

Good to know:

- **A color the game's surface lacks** is added to a copy of the surface, as [New Color...](setup-editor.html#a-color-the-surface-doesnt-have) does.
- **A flat part stays flat.** When the part has its own bump texture, EDGEmat reads it to see how bumpy the part is, and sets each surface's bumps to match.
- **Only what the part shows counts.** The empty areas of a model's texture, and the areas other parts use, are left out.
- **Thin lettering**, as on a sign, gets a color and a layer of its own.
- **Small areas** can get an odd surface when you give no words. Say what they are made of in step 5.

## Make a Surface from a Picture

For a material the game doesn't have: old planks, a weave, a printed cloth, a tile pattern. Your picture becomes a surface like the game's own, repeated over the part. You can then change its color, shine, bumps and tiling in the setup editor.

Use a picture of a flat piece of the material, taken straight on, in even light. EDGEmat crops it square and blends its edges so it repeats.

1. On the Desk, right-click the part › **Make a Surface from a Picture...**.
2. Choose the picture.
3. Choose its finish: **Matte**, **Satin**, **Glossy**, **Metal, satin** or **Metal, glossy**. A picture doesn't say how it shines.
4. Choose its bumps: **Moderate** and **Strong** read them from the picture, light parts raised and dark parts sunk. **Flat** is for a printed or painted pattern.
5. Type a name, such as `old planks`, and press Enter.

| What you should see | |
|---|---|
| A message | The part now wears your surface, with **Open Setup** |
| **View in 3D** | The part in your material, with its bumps |
| Where you pick a surface | Yours, under **Made from pictures, here**, for other parts of the same mesh or project |

{% include shot.html caption="A surface made from a picture" src="/assets/shots/edgemat/match-a-picture-a-surface-made-from-a-picture.png" alt="REDcode&#39;s 3D view of medium_dumpster_a.mesh with its body made of wooden planks: brown boards with dark gaps between them, made from a picture of planks." shows="REDcode's 3D view of medium_dumpster_a.mesh with its body made of wooden planks: brown boards with dark gaps between them, made from a picture of planks." %}

You can start from other places too:

| From | Do |
|---|---|
| **Use a Game Surface...** on a part | **Make a surface from a picture...**, at the top of the list |
| The [setup editor](setup-editor.html#changing-a-layer) | A layer's **Change...** in its **Surface** row, then the same line. The surface goes on that layer |
| **Match a Picture...** on a part | Choose a color in the list › **Make a surface from this part of the picture**. EDGEmat says when no game surface has that color's pattern |

Its files go beside your mesh's others, and **Add to Project** takes them along: the surface and its three textures. The game draws it: seen in the game.

> **Planks and brick on a generated model.** A pattern with a direction can break up into patches there, because the model's texture is cut into many small pieces at different angles. Even materials, such as rust, plaster or leather, don't show it. On most of the game's own meshes planks are fine.

## Ask an assistant instead

An assistant connected to EDGEmat can do all of this: "make the vending machine's front look like its own texture, in game surfaces; the brown is rust". The tools are `mat_match` (which surfaces fit), `mat_match_build` (build them on a part) and `mat_surface` (a surface from a picture). See [Assistants](assistants.html#newer-tools).
