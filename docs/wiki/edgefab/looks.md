---
title: Looks, weathering and motion
nav_title: Looks and motion
section: EDGEfab
order: 8
description: "Weather a prop with rust, dust and worn edges, put the game's decals on it, save weathering as a recipe, and make a prop or a part of it move by itself."
reviewed: 2027-01-02
---

# Looks, weathering and <span class="y">motion</span>

A **look** is another version of the same prop: a rusty one beside the clean one. The original always stays. A project gets each look with an entity of its own, such as `oil_drum_rusty.ent`, to place where you like.

| On this page | |
|---|---|
| [Weather a part](#weather-a-part) | Rust, grime, dust, worn edges |
| [Recipes](#recipes) | The same weathering on another prop |
| [Put a decal on](#put-a-decal-on) | The game's graffiti, brands and signs |
| [Add motion](#add-motion) | Spin, swing, bob or slide |

## Weather a part

1. Right-click a prop, **Weather a Part...**, and pick the part.
2. Choose how: a starter recipe, one of yours, or **Pick the kinds...**.
3. Choose how much, and name the look.

| Kind | Goes where |
|---|---|
| **Rusty edges**, **Worn edges** | Edges and corners that would be knocked |
| **Rust streaks** | Down from edges |
| **Rust all over** | The whole part, in patches |
| **Grime in the corners** | Where surfaces meet, and in hollows |
| **Dust on top** | Faces that look up, not under things |

EDGEfab works the places out from the part's own shape. Click the look on the Desk to see it in 3D.

| Good to know | |
|---|---|
| What is under it | A part with a painted texture gets a game surface under the weathering: painted metal, car paint, steel, plastic. A part with a [game material](materials.html) keeps it: **Keep its game material** |
| [EDGEmat](../edgemat/) 0.4 or later | Needed to carry weathering into a project or the Library. Without it the look stays on the Desk, and EDGEfab says so |
| **Remove Weathering...** | Takes a look, or a decal, off |

## Recipes

**Save Weathering as a Recipe...** keeps a part's weathering in the [EDGE Library](library.html), so **Weather a Part** offers it on any part of any prop. The places are always worked out anew from that part. Five come with EDGEfab: Harbour rust, Abandoned, Chipped paint, Lived-in and Storage dust.

## Put a decal on

**Put a Decal On...** puts one of about 100 of the game's own decals on a part: graffiti, brands, signs, stickers, dents. Pick the part, the decal (type to search), the side, the spot and the width.

If something stands in front of the spot, EDGEfab says how much of the decal it hides. A decal on one of the **game's own props** stays on the Desk for now.

## Add motion

**Add Motion...**, on a prop or on one of its parts, makes it move by itself in the game, with no skeleton and no animation to build.

| Motion | Such as |
|---|---|
| **Spin** | A fan, a hologram |
| **Swing** | A hanging sign |
| **Bob** | Something that floats |
| **Slide** | A part that goes back and forth |

EDGEfab proposes the direction, the speed and the point it turns about from the part's shape. Each can be changed, and two can go together.

| Good to know | |
|---|---|
| Solid or not | What moves isn't solid. The rest of the prop is |
| Seeing it | The 3D view plays it with a REDcode newer than 0.10.20. The [Shadow Box](shadow-box.html) plays it in the game |

Next: [The game's props and cars](game-things.html).
