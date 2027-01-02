---
title: Surface pages in EDGEmat
nav_title: Surface pages
section: EDGEmat
order: 12
description: "A surface's page in EDGEmat: every color it offers as a named swatch, the closest color to one you name, its shine, metal and bumps in plain words, and its textures."
reviewed: 2027-01-02
---

# Surface <span class="y">pages</span>

A **surface** is one kind of stuff a layer can be made of, such as a leather, a denim or a chrome. Click a surface in [Game Materials](game-materials.html) and its page opens in an editor tab. It answers the questions you have before recoloring: which colors does this surface offer, which is closest to the one I want, and how shiny, metallic and bumpy can it be?

| On this page | |
|---|---|
| [What's on the page](#whats-on-the-page) | Each part |
| [Finding the right color](#finding-the-right-color) | Filter, and Closest to |
| [See it on a cube in the game](#see-it-on-a-cube-in-the-game) | View in Shadow Box |
| [Colors on screen and in the game](#colors-on-screen-and-in-the-game) | What a swatch shows |
| [Keeping a page open](#keeping-a-page-open) | One tab, or several |
| [Raw values](#raw-values), [Microblend pages](#microblend-pages) | |

{% include shot.html caption="A surface page" src="/assets/shots/edgemat/surfaces-surface-page.png" alt="The surface page of Leather Bull 01 30: the large image at the top left, the selected colour, Grey, with its preset and RGB under it, and the grid of 750 colour swatches with the Filter and Closest to boxes on the right." shows="The surface page of fabric › leather bull 01 30: the large tinted image at the top left, the selected color's panel under it, and the grid of color swatches with the Filter and Closest to boxes on the right." %}

## What's on the page

| Part | What it shows |
|---|---|
| The header | "Surface", its category ("fabric › leather"), and the game path with **Copy path** |
| The image | The surface's texture, tinted with the selected color. A small version shows at once and a sharper one replaces it within a second or two. Untick **Tint with the selected color** to see the texture alone. The tint is an approximation: the game lights and shades it too |
| The color panel, under the image | The selected color: a plain name ("dark muted blue"), the game's name for it, its RGB values and its swatch, each with **Copy** |
| **Colors** | Every color this surface offers, as swatches: greys first, then by hue. A surface offers anything from a few colors to over a thousand. Click one to select it |
| **Roughness**, **Metal**, **Bumps** | The finishes this surface offers, in plain words: "glossy to rough", "not metal", "strong bumps". The one marked default is what a new layer starts with |
| **Textures** | The surface's own images: detail, bumps and roughness. Where a surface has no image of its own for one of these, the page says "Shared default: none of its own" |

## Finding the right color

A layer takes its color from its surface's list ([Colors come from a list](index.html#colors-come-from-a-list)). If nothing in it is close, [**New Color...**](setup-editor.html#a-color-the-surface-doesnt-have) in the setup editor adds yours. Two boxes above the swatches help you choose:

| Box | Use it to |
|---|---|
| **Filter** | Show only colors whose plain name matches, such as `red` or `pale`. The count says how many match ("12 of 750 colors") |
| **Closest to** | Sort every color by how close it is to one you name: words such as `dark red` or `pale muted blue`, a hex value such as `#a03030`, or a pick from the color box beside it. The closest come first. A word EDGEmat doesn't know turns the box red |

If none of the close colors is close enough, another surface may have a better one. In the [setup editor](setup-editor.html#changing-a-layer), **Change...** in a layer's Surface row swaps the surface.

### Try it

1. In Game Materials, open **fabric**, then a leather.
2. Type `dark red` in **Closest to**.
3. Click the first swatch and read its plain name in the color panel.

You should see the swatches re-sorted, with the nearest dark reds first. In the setup editor, a layer that uses this leather offers the same swatches.

## Colors on screen and in the game

A swatch shows the color as the game draws it on this surface, in plain light. That was checked in the game on 2026-12-22. The game still adds its own light, shine and wear.

Before EDGEmat 0.6.0 the swatches were too dark, often by half, and so were the names beside them. If a color you know now looks brighter here, the page changed, not your mod.

A few colors are brighter than a screen can show. Their swatch carries a **+** and the color panel says "brighter than shown".

## See it on a cube in the game

**View in Shadow Box**, at the top right of the page, shows the surface in the color you chose on a cube in your running game: a black room with one lamp, drawn by the game itself. Turn the cube with the mouse and watch how the light meets each side. Choose another color, press the button again, and the cube changes where it is.

It needs the game running with REDnode, and the Shadow Box: [In the game's own light](view-in-3d.html#in-the-games-own-light-the-shadow-box).

{% include shot.html caption="A surface on a cube in the Shadow Box" src="/assets/shots/edgemat/surfaces-a-surface-on-a-cube-in-the-shadow-box.png" alt="The game&#39;s Shadow Box: a black room with a cube in red painted cast iron, three sides showing, each lit differently by the one lamp." shows="The game's Shadow Box: a black room with a cube in red painted cast iron, three sides showing, each lit differently by the one lamp." %}

## Surfaces you made

A surface you [made from a picture](match-a-picture.html#make-a-surface-from-a-picture) has a page too. Open it from a layer that wears it: **Open** in its Surface row in the setup editor. It shows your picture in its own colors, its finishes and its bumps.

## Keeping a page open

Clicking around Game Materials reuses one tab, as VS Code's Explorer does with previews, so you don't end up with forty tabs. Press **Keep open** at the top of a page to keep that one: the next click opens a new tab. A page remembers its selected color, filter and settings when you switch tabs and come back.

## Raw values

For people who also use WolvenKit, or who are asking for help on Discord. Tick **Raw values** to see the game's own names beside the plain words: the preset names (the game's word for a named color or finish choice) with their numbers for roughness, metal and bumps, and the color mask levels under Textures.

## Microblend pages

A **microblend** is a small detail pattern, such as wear, dirt, scratches or a print, that a layer can carry on top of its surface. Click one in Game Materials for its page: its mask image (white is where the detail shows), its name and game path, and a line on what a microblend does.

{% include shot.html caption="A microblend page" src="/assets/shots/edgemat/surfaces-microblend-page.png" alt="The page of the microblend edgewear 01: its black and white mask image, its name and game path, and a short explanation of microblends." shows="The page of a microblend such as edgewear 01: its mask image, name, game path and the short explanation of microblends." %}

## Ask an assistant instead

An assistant connected to EDGEmat can read the same page: "which dark reds does this leather have?" The tool is `mat_colors`. See [Assistants](assistants.html).
