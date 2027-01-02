---
title: Shatter a shape
nav_title: Shatter
section: EDGEfx
order: 5.5
description: "Shatter, in EDGEfx 0.1.1's Create view: a sphere, cube or plane, or a GLB shape of your own, breaks into burning pieces that burst, fall or drift apart. Every field, what it makes, how its meshes travel with the effect, its limits, fx_shatter for assistants, and steps that passed in the game."
reviewed: 2027-01-02
---

# Shatter a <span class="y">shape</span>

**Shatter** makes a 3D effect: a shape breaks into pieces, and each piece carries a picture, the game's fire unless you give it another. A sphere of fire bursts into burning pieces that fly out, turn and burn away. A cube drops in burning pieces that land on the ground. A shape of your own, from a GLB file, does the same.

It is new in EDGEfx 0.1.1, and it is part of [Create](create.html). The new effect goes on your **Desk** and its page opens, as any new effect does. Pressing **Create** costs nothing. Only **Generate**, which draws a picture for the pieces from your words, costs money.

{% include shot.html src="/assets/shots/edgefx/shatter-form.png" caption="Shatter in the Create view" alt="The Create view with Sphere, 20 pieces under Start from: Colour As it is, Motion Burst: pushed out from inside, Strength 3, Metres across 1, Seconds 4, a note that each triangle of the shape is a piece, up to 90, a note that pictures from words need an OpenAI key with Add Key..., and the Create button." shows="The Create view with Sphere, 20 pieces picked under Start from: Motion set to Burst, Strength 3, Metres across 1, Seconds 4, Colour As it is. No key is added here, so it shows Add Key... and Create; with a key there is Generate too." %}

| On this page | |
|---|---|
| [The form](#the-form) | Every field and both buttons |
| [The three motions](#the-three-motions) | Burst, Fall and Drift |
| [A shape of your own](#a-shape-of-your-own) | A GLB file of up to 90 triangles |
| [What it makes](#what-it-makes) | A part for each piece, and the piece meshes |
| [The meshes go with it](#the-meshes-go-with-it) | Try in Game, your project and the Library |
| [Limits](#limits) | What it does not do yet |
| [With an assistant](#with-an-assistant) | The tool `fx_shatter` |
| [Try it](#try-it) | Steps that passed in the game |
| [Messages you may see](#messages-you-may-see) | |

## The form

Open **Create**, at the top of EDGEfx's side bar. Under **Start from** there is a group named **Shatter**. Pick one of its starts, and the form shows **Motion** and **Strength**, and its own **Metres across** and **Seconds**, in place of the plain starts' fields.

| Field | What it is | Range, and what it starts at |
|---|---|---|
| **Start from** | **Sphere, 20 pieces**, **Sphere, 80 pieces**, **Cube, 12 pieces**, **Plane, 32 pieces**, or **A 3D file (GLB)...**. For a GLB, a window asks for the file when you press **Create** or **Generate** | |
| **Motion** | **Burst**, **Fall** or **Drift** ([below](#the-three-motions)) | **Burst** |
| **Strength** | How fast a burst pushes the pieces out, in metres a second. A fall takes a fifth of it, a drift two fifths | 0.1 to 50. Starts at 3 |
| **Metres across** | How wide the shape is before it breaks | 0.05 to 20 m. Starts at 1 |
| **Seconds** | How long each piece lives, burning, before it is gone. Each piece shrinks away over the last part of it | 0.5 to 30 s. Starts at 4 |
| **Colour** | **As it is** keeps the fire's own colour. Another colour turns the fire, as **Colour...** does on any fire ([Changing an effect](changing.html#fire-sparks-and-lightning-colour-from-heat)) | **As it is** |
| **Name** | The effect's name on your Desk. Leave it empty and one is picked, such as **Sphere burst** or **Cube fall** | Empty |
| **Create** | Makes it at once, with the game's fire on each piece. Free | |
| **Generate** | Draws a picture sheet from your words in **Describe it**, for the pieces, in place of the fire. **It costs money**, about $0.11 on your own OpenAI key: point at it to read the price | Needs a description |

While it works, a notification counts the pieces as they are made ("piece 3 of 20"). Then it says "... is on the Desk, in 20 pieces", and the page opens. A 20-piece sphere took from under a second to about ten seconds in EDGEfx's tests.

The price, your key and where pictures are kept are the same as for Create's **Generate**: see [What Generate costs](create.html#what-generate-costs) and [Your OpenAI key](create.html#your-openai-key).

## The three motions

| Motion | What the pieces do |
|---|---|
| **Burst** | They are pushed out from a point a little below the middle, the pieces nearer it faster, each spinning |
| **Fall** | They drop, and land on what is below them. They tumble as they fall, turn a little after landing, then lie still and burn out where they lie |
| **Drift** | They spin off slowly, as in space |

The pieces do not hit each other: the game has no physics between particles. Each flies from its own start, slowed by the air, or pulled down in a fall.

## A shape of your own

Pick **A 3D file (GLB)...** and press **Create**. A window asks for a `.glb` file (binary glTF). When [EDGEfab](../edgefab/) is installed, the window opens in EDGEfab's folder, so a simple prop made there is close at hand.

- **Each triangle becomes a piece**, so the shape may have **at most 90 triangles**. A model with more is refused, with the number it has. Make it simpler first, for example with Blender's **Decimate** modifier.
- **The shape is centred and made as wide as Metres across**, whatever its own size. It keeps its own proportions: a tall shape stays tall.
- The whole model must be in the one `.glb` file.

## What it makes

Each piece is a part of its own, with one particle drawn as a small mesh: the piece's triangle, seen from both sides. On the effect's page it reads as a burst of many parts, `piece_01`, `piece_02` and on, one for each piece.

Change it as any effect of your own:

| To | Press |
|---|---|
| Make the pieces bigger, or live longer | **Change...** ([Changing an effect](changing.html)) |
| Turn the fire to another colour | **Colour...** |
| Give a piece another picture | **Picture...** on its part ([Pictures](pictures.html)) |
| Add more parts or a light | **Add Part...**, **Add Light...** ([Parts](parts.html)) |

EDGEfx puts at most 15 pieces in each of the effect's particle systems, so an 80-piece sphere has six. The game's own effects never have more than 15 in one, and 20 in one crashed the game when it was tried.

## The meshes go with it

The piece meshes are files beside the effect, named after it: `<effect>_piece01.mesh`, `<effect>_piece02.mesh` and on, as a picture of your own is. They go wherever the effect goes:

| You press | The meshes |
|---|---|
| **Try in Game**, **Play Live** | Are packed and played with it |
| **Add to Project**, **Add to Library** | Are copied with it, and renamed for the effect's new path: `sphere_burst.effect` in a project has `sphere_burst_piece01.mesh` to `sphere_burst_piece20.mesh` beside it |
| **Remove from Project...** | Go with the effect |

## Limits

| | |
|---|---|
| **Pieces** | Up to 90 |
| **The picture** | Each piece carries the whole picture. One picture across the whole shape, which breaks with it, is planned, not built |
| **How a piece looks** | With the fire, a piece in flight reads as a tongue of flame, not as a triangle with straight edges. In the whole shape, before it breaks, the triangles' seams show |
| **Which way it faces** | A played effect keeps its direction in the world, whichever way V faces. A sphere or a cube looks the same from every side, but the plane faces along the world's north and south: seen from the east or the west it is a thin line. Turning an effect to face V is planned, not built |
| **Collisions** | The pieces land on the ground in a fall, but do not hit each other |

## With an assistant

An AI assistant can shatter a shape too, through EDGEfx's MCP server, with the tool `fx_shatter`: a sphere, cube or plane, or a GLB file of up to 90 triangles, in a burst, a fall or a drift. It asks you first. Its pieces can carry an image on disk, or a picture drawn from a description, which costs about $0.11. See [Assistants](assistants.html).

## Try it

These are steps of EDGEfx's test "Shatter". All ten passed, by EDGEweb's runs in the game on 2026-12-31, with no crash. You need the game running with a save loaded, REDnode, Codeware and EDGEfx's app, allowed to swap archives ([Play in the game](play.html)). Stand somewhere open, with ground in front of V. Nothing here costs money.

| | Do | You should see |
|---|---|---|
| 1 | In **Create**, open **Start from** | A **Shatter** group: **Sphere, 20 pieces**, **Sphere, 80 pieces**, **Cube, 12 pieces**, **Plane, 32 pieces**, **A 3D file (GLB)...**. Picking one shows **Motion**, **Strength**, **Metres across** and **Seconds** |
| 2 | **Sphere, 20 pieces**, **Burst**, the rest as they are, **Create** | The notification counts the pieces, then "Sphere burst is on the Desk, in 20 pieces". Its page opens, with 20 parts, `piece_01` to `piece_20` |
| 3 | **Play Live** | A ball of fire about 1 m wide bursts into burning pieces that turn, fly out and burn away in about 4 s |
| 4 | **Cube, 12 pieces**, **Fall**, **Create**, then **Play Live** | The burning pieces tumble down and stop on the ground. None goes through it |
| 5 | **Plane, 32 pieces**, **Drift**, **Colour** **Blue**, **Create**, then **Play Live** | Blue fire pieces spin off slowly. If the plane is edge-on, a thin line, turn V to face north or south and play it again ([Limits](#limits)) |
| 6 | **Sphere, 80 pieces**, **Burst**, **Create**, then **Play Live** | 80 smaller burning pieces burst. In EDGEweb's run the game kept its pace |
| 7 | **Add to Project** on **Sphere burst**, with a project open in REDcode | In the project, `sphere_burst.effect` with `sphere_burst_piece01.mesh` to `sphere_burst_piece20.mesh` beside it |

The test also shattered a standing diamond from a GLB of 8 triangles (it burst into its 8 pieces), refused a GLB of 320 triangles in words, and had an assistant make and play a falling cube with `fx_shatter`. That last step was run through EDGEfx's server by script, not typed by a person.

{% include shot.html src="/assets/shots/edgefx/shatter-a-sphere-bursting-in-the-game.png" caption="A sphere of fire bursting, in the game" shows="In the game, in front of V: the 20-piece Sphere burst from Try it, caught as its burning pieces fly out and turn." %}

## Messages you may see

| Message | Means | Do |
|---|---|---|
| "The shape has ... triangles, and Shatter breaks up to 90. Use a simpler shape (in Blender: Decimate), or one of the plain ones." | The GLB has too many triangles | Make the model simpler, or use a sphere, cube or plane |
| "It is not a GLB file. Save the model as binary glTF (.glb)." | The file is not a binary glTF | Export it again as `.glb` |
| "The GLB keeps its data in another file. Save it as one .glb." | The model's data is in a second file | Export it as one `.glb` |
| "The shape can be from 0.05 to 20 metres across." | **Metres across** is out of range | Change it |
| "The pieces can live from 0.5 to 30 seconds." | **Seconds** is out of range | Change it |
| "Shatter needs a newer REDcode, which makes meshes. Update it in the Extensions view." | Your REDcode cannot make the piece meshes | Update REDcode |
| "This game's files are not as EDGEfx expects (...), so it cannot shatter a shape." | A game file Shatter is built from is not as EDGEfx knows it, perhaps after a game update | Report it on EDGEfx's [issues](https://github.com/Edgemodders/EDGEfx/issues) |

More in [Troubleshooting](troubleshooting.html).

## Next

- [Parts](parts.html): add parts and lights to your shattered shape, and set when each starts.
- [Create](create.html): the rest of the Create view.
- [Play in the game](play.html): **Play Live**, **Stop** and the rest.
