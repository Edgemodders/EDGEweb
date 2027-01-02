---
title: Game materials on a prop
nav_title: Game materials
section: EDGEfab
order: 7
description: "Give a prop's parts the game's own materials in EDGEfab: Match Materials, Use a Game Material, painted rust and drawings, Keep as Painted, and editing a material in EDGEmat."
reviewed: 2027-01-02
---

# Game <span class="y">materials</span>

A model made from words wears flat pictures: the rust, the shine and the shadows are all painted on. The game's own materials shine and react to light as the rest of Night City does. EDGEfab can put them on a prop's [parts](models.html#parts), one by one or all at once.

Your choices stay on the Desk until you are happy with them. **Add to Project**, **Add to Library** and **View in Shadow Box** carry them into the game.

{% include shot.html caption="Match Materials" src="/assets/shots/edgefab/materials-match-materials.png" alt="REDcode&#39;s 3D view of a lit vending machine with the Match Materials tab beside it: 3 of 6 parts wear game materials, and each part has a row with its painted picture, what it wears now, and buttons such as Match, Edit and Lock. The back is chosen and outlined in the 3D view." shows="REDcode's 3D view of a vending machine with the Match Materials tab beside it: a row for each part with its painted picture, what it wears now, and the Match, Edit and Lock buttons." %}

| On this page | |
|---|---|
| [Match Materials](#match-materials) | Every part, one press |
| [Use a Game Material](#use-a-game-material) | You pick, part by part |
| [What is painted on a part](#what-is-painted-on-a-part) | Rust, dirt and drawings |
| [Keep as Painted](#keep-as-painted) | A notice, a tray, a keypad |
| [Change a material](#change-a-material) | In EDGEmat, beside the model |
| [Good to know](#good-to-know) | |

## Match Materials

Right-click a prop made in parts, **Match Materials**. EDGEfab compares each part's painted texture with the game's surfaces and gives the part the closest one in its color, one part after another.

| It | |
|---|---|
| Keeps the shapes painted on a part | Seams, bolts and vents stay as bumps |
| Leaves pictures alone | Screens, labels, goods behind glass and lit parts keep their textures, and it says why |
| Leaves your own choices alone | Unless **Replace All** is ticked |
| **Lock** | A locked part never changes until you unlock it |
| **Cancel**, **Undo Match Materials** | Cancel keeps what is done so far. Undo puts everything back |

With a REDcode newer than 0.10.20 you watch it on the model, in a **Match Materials** tab beside it, with **Before** and **After**. With an older one the 3D view shows the result at the end.

## Use a Game Material

Open **N parts, a material each** under the prop and click a part (or right-click the part in the 3D view). Then choose:

| Choice | Gives |
|---|---|
| A game surface | Steel, painted metal, rubber, plastic, wood, concrete and more: type to search. Then a color, the closest to the part's paint first |
| **Exactly its paint** | When no color of that surface is close: the part's own color, on a copy of the surface |
| **A worn material...** | A surface with up to four layers of wear over it, such as rust in patches or scratches |
| One of the game's materials | As it is |
| **Back to its own texture** | Takes the game material off |

**View in Shadow Box** then offers the prop **with and without its game materials**, side by side: see [The Shadow Box](shadow-box.html).

## What is painted on a part

Match Materials tells rust, grime and graffiti from the surface under them. It matches the plain surface, puts the wear back as layers of the game's own, and keeps drawings and labels as a decal cut from the part's picture. It guesses from color and shape, so look it over:

1. Right-click a matched part, **Painted On...**. It lists what was found.
2. If something is called the wrong thing, say what it is. The part is matched again that way.
3. **Swap for Game Decals...** opens the **Drawings** tab: each drawing beside about 330 of the game's own. Click one to put it in the drawing's place. **Own Picture** puts the painted one back.

## Keep as Painted

Right-click one thing on a part in the 3D view, such as a paper notice, and choose **Keep as Painted**. It keeps its painted look while the part round it wears the game material. **Bigger**, **Smaller** and **Undo** put its size right. Needs a REDcode newer than 0.10.20.

## Change a material

**Edit** on a matched part's row, or the pencil on the part on the Desk, opens the part's material in [EDGEmat](../edgemat/) beside the model. Change a color, a surface or a roughness, and the model follows. `Ctrl+S` puts it on the prop. Closing without saving puts the part back.

## Good to know

| | |
|---|---|
| Cost | Free and offline. It reads your own game's files |
| The 3D view | Close to the game, not exact. Judge it in the [Shadow Box](shadow-box.html) |
| The game's own props | They wear the game's materials already |
| A clean start | A model with no dirt painted in is easier to match: choose **Clean** in [Generate from Words](pictures.html) |
| In a project instead | EDGEmat can also change a part on the prop in one project only: [Game materials on a part](add-to-project.html#game-materials-on-a-part) |
| An assistant | "Match my vending machine's parts to game materials, and tell me why you picked each" |

Next: [Looks, weathering and motion](looks.html).
