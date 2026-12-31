---
title: Paths for cameras and other tools
nav_title: Paths
section: EDGEbuilder
order: 6.5
description: "Lay out a path in EDGEbuilder: a row of points in the world for a camera or another tool to follow. New path, P and Shift+P, smooth points and corners, closed paths, Fly along to try a camera move, and how other tools read a path."
reviewed: 2026-12-31
---

# <span class="y">Paths</span> for cameras and other tools

A **path** is a row of points in the world, joined one to the next. It is for a camera, or another tool, to follow: a slow move along a bar, a flight over a street, a loop round a building. You lay it out in the game, with Edit on, and try it with **Fly along**. From 0.14.1.

A path is not something the game draws. Only EDGEbuilder shows it, over the game, and a bake leaves it out. Paths are data for other tools, EDGEdirector first: there, a camera will move along one. Until a tool reads them, Fly along lets you try the move in EDGEbuilder.

| On this page | |
|---|---|
| [What you need](#what-you-need) | Versions and settings |
| [Make a path](#make-a-path) | New path, P and Shift+P |
| [Change a path](#change-a-path) | Points, corners, closed paths, the whole path |
| [Fly along](#fly-along) | Try a camera move |
| [Paths and the bake](#paths-and-the-bake) | Why a path is never baked |
| [For other tools](#for-other-tools) | The scene file and EDGEbuilder's service |
| [Try it](#try-it-a-camera-move-down-a-street) | A camera move down a street |

## What you need

EDGEbuilder 0.14.1 or later, a scene open on the [Scene tab](scenes.html#the-scene-tab), and **Edit** on with **Use EDGEbuilder's own camera** switched on in [Settings](settings.html#settings). A path is kept in the open scene and saved after every change, like any object.

## Make a path

1. On the Scene tab, press **New path**. **Path 1** is added to the open scene, with no points yet, and selected. The help line at the bottom of the screen says **P** adds a point.
2. Fly the camera to where the path starts, and face the way a camera there should look. Press **P**. A point is set where the camera is, facing the way the camera faces.
3. Fly on and press **P** again for each point. The line joins them as you go.

**P** sets a point at the camera, because a camera path is where a camera goes: fly there and press P. To put a point on the ground instead, point the cursor at a surface and press **Shift+P**. That point has no facing of its own.

How a path is drawn while Edit is on:

| You see | Means |
|---|---|
| A line through the points | The path. It curves through smooth points and turns sharply at corners |
| A ring round one point | The first point |
| A short tick at a point | Which way the camera faced when the point was set |
| A round point, or a diamond | A smooth point, or a corner |
| A white point with the gizmo on it | The picked point |

Paths show through walls, and only while Edit is on.

{% include shot.html src="/assets/shots/edgebuilder/paths-a-path-over-the-game.webp" caption="A path over the game" shows="The game with Edit on: a path of five points drawn over a street, curving through them, a ring round the first point, short ticks showing each point's facing, one point picked in white with the gizmo on it, and the Selected Object panel on the Scene tab with Closed, Make a corner, Delete point, Speed, m/s and Fly along." %}

## Change a path

| To | Do |
|---|---|
| Move a point | Click it to pick it. Drag one of the gizmo's arrows, or press **G** |
| Turn a point's facing | With the point picked, press **R** |
| Add a point after another | Pick the point, then **P** (at the camera) or **Shift+P** (on the surface under the cursor). The new point comes after it and is picked |
| Delete a point | Pick it and press **Delete**, or **Delete point** in Selected Object. The point before it is picked next |
| Make a corner, or smooth again | Pick the point and press **C**, or **Make a corner** in Selected Object |
| Close the path | Switch **Closed** on in Selected Object: the last point joins the first. Off lets go again |
| Move or turn the whole path | Click the line between two points, or the path's row in the Scene tab's list or the [Objects drawer](scenes.html#the-objects-drawer). The whole path is selected, with no point picked, and moves and turns as any object. Its gizmo stands at the middle of its points, and a turn goes round that middle |
| Move the whole path to typed numbers | Select the whole path. The **X**, **Y** and **Z** fields in Selected Object show its first point. Type new numbers and press **Apply**: the whole path moves by the difference. A **Z** 1 m higher raises the path 1 m |
| Copy the path | Select it and press **Ctrl+D**, or copy and paste it, as on [Arranging a scene](arranging.html) |

Every change is one undo step: **Ctrl+Z** puts it back. Paths can be grouped like other objects.

**Where a path is.** Selected Object says where a path starts, at its first point, and how many points it has. The tooltip of its row in the Objects drawer shows its first point too. A new path with no point yet has no gizmo. Before 0.14.2, the fields and the gizmo used the place the camera was when the path was made, and the row's tooltip said "undefined".

**Smooth or corner.** At a smooth point the path curves through it without loops or overshoot. At a corner it turns sharply. Between two corners the path is a straight line.

## Fly along

Select a path with at least two points. In the **Selected Object** panel, set **Speed, m/s** (3 to start with) and press **Fly along**. EDGEbuilder's camera moves along the path from its first point to its last, turning to face as the points face. The message line says how long the path is and how many seconds the move takes.

| To | Do |
|---|---|
| Stop | Press **Esc**. The camera stays where it is, and the camera keys work again |
| Stop and go back to V | Switch Edit off |

Where no point has a facing (a path of **Shift+P** points), the camera looks the way the path goes.

A path curves through the air between its points. A path of points on uneven ground can dip into the ground between them: move the path up, or add more points.

Speed is only for trying the move here. A tool that plays the path sets its own timing.

## Paths and the bake

A path is never baked. The Bake tab says so in a note, and names the paths it leaves out. The path stays in the scene file, where other tools find it.

## For other tools

This part is for mod makers and other tools.

| Where | What |
|---|---|
| The scene file | Each path is an object of kind `path`, with its points in the path's own space, a `join` of `smooth` or `corner` per point, an optional `facing`, and `closed`. A scene with a path is written as scene format 3 |
| EDGEbuilder's REDnode service | `paths` gives a scene's paths, with their points in the world. `pathSample` gives a place and a facing every few metres along one, ready to play. `refs()` lists paths with kind `path` |
| AI assistants | The same calls through REDnode, as `edgebuilder__paths` and `edgebuilder__pathSample` |

The curve is worked out the same way in every tool, so a camera in another tool follows the line you see here. The rule, and the file's shape, are on [Paths](https://edgemodders.github.io/EDGEbuilder/paths.html) in EDGEbuilder's docs, with the [scene format](https://edgemodders.github.io/EDGEbuilder/scene.html).

REDnode's own scene reader (`world.load`) leaves paths out: it places objects, and a path has nothing to place.

## Try it: a camera move down a street

1. Open a scene (a new one is fine) and switch **Edit** on.
2. On the Scene tab, press **New path**.
3. Fly to one end of a street, look down it and press **P**. Fly about 5 m on, turn a little, and press **P** again. Set three more points the same way.
4. Click the third point and press **C**: the line turns sharply there. Press **C** again to smooth it.
5. In Selected Object, set **Speed, m/s** to 3 and press **Fly along**. The camera glides along the line, turning as it faced when you set the points.
6. Press **Fly along** again and press **Esc** halfway: the camera stops where it is.
7. Open the **Bake** tab: a note says the path is not baked.
