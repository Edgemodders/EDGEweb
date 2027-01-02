---
title: EDGEmat's Looks editor
nav_title: The Looks editor
section: EDGEmat
order: 4.5
description: "EDGEmat's Looks editor: a mesh's looks in one tab, part by part. Make a new look, change a part in one look or in all of them, hide a part, and undo."
reviewed: 2027-01-02
---

# The <span class="y">Looks</span> editor

A mesh can have several **looks**: the same shape in different materials, such as a green dumpster and a red one. The game's files call them appearances. The Looks editor shows them all in one tab: which looks the mesh has, which parts each is made of, and what each part wears. Use it to make a new look beside the game's, to change a part in one look and leave the others alone, or to hide a part.

It came with EDGEmat 0.6.0. It works on a mesh on the [Desk](desk.html) and on a mesh in your mod project.

| On this page | |
|---|---|
| [Open it](#open-it) | From the Desk or the Project view |
| [What's on the page](#whats-on-the-page) | Looks at the left, parts at the right |
| [Make a new look](#make-a-new-look) | A copy to change |
| [Change a part](#change-a-part) | In this look only, or in every look that wears it |
| [Hide a part](#hide-a-part), [Undo](#undo) | |
| [Into your mod](#into-your-mod) | |

{% include shot.html caption="The Looks editor" src="/assets/shots/edgemat/looks-the-looks-editor.png" alt="EDGEmat&#39;s Looks editor on medium_dumpster_a.mesh: the list of looks at the left with the added look &#39;mine&#39; chosen and marked as yours, and its parts at the right, the body in red painted iron worn in this look only, with the Change... and Hide buttons." shows="EDGEmat's Looks editor on medium_dumpster_a.mesh: the list of looks at the left with the added look 'mine' chosen and marked yours, and its parts at the right, the body in red painted iron worn in this look only, with Change... and Hide, and the Hidden: not drawn box below." %}

## Open it

| From | Do |
|---|---|
| The [Desk](desk.html) | Hover a mesh line, or one of its looks, and press the **palette** icon (**Edit Looks**). It is in the right-click menu too. A look opens on that look |
| The [Project view](desk.html#the-project-view) | Right-click a mesh › **Edit Looks** |
| REDcode's 3D view of the mesh | Right-click a part › **Edit Looks...** ([needs a newer REDcode](view-in-3d.html#change-a-part-from-the-3d-view)) |

A mesh straight from the game goes on the Desk first: **+** on its row in [Game Items](game-items.html).

## What's on the page

| Part | What it shows |
|---|---|
| The looks, at the left | Every look of the mesh. One you added is marked **yours**, and a game look you changed is marked **changed** |
| The parts, at the right | Each part of the chosen look, and what it wears: a layered material's surface and color, or the material's file. Below that, the other looks that wear the same material ("Also worn in default, appearance_3"), or **Worn in this look only** |
| **Hidden: not drawn** | Parts this look doesn't draw. Many of the game's own looks hide some |
| **View in 3D** | The chosen look in REDcode's 3D view. Press it again after a change |

## Make a new look

1. Choose the look to start from.
2. Press **New Look...**, type a name such as `mine`, and press Enter.

The new look is a copy, so at first it is drawn the same. **Rename...** and **Remove** appear for it. The game's own looks can't be renamed or removed, because the game finds them by name.

## Change a part

Press **Change...** on the part. If other looks wear the same material, EDGEmat first asks where the change should show:

| Choose | What happens |
|---|---|
| **In this look only** | This look gets its own copy of the material. The other looks stay as they are |
| **In every look that wears it** | The material changes for all of them |

Then a menu offers what can go on the part, as on the Desk: **Edit Its Layers**, **Use a Game Surface...**, **Use a Game Material...**, **Compose a Material...** and more. See [A prop's parts](desk.html#a-props-parts).

The part's **Wears** list does something simpler: it puts another of the mesh's own materials on the part, such as the paint of another look.

### Try it: a red dumpster beside the green one

1. In [Game Items](game-items.html), search `medium_dumpster_a` and press **+** on `medium_dumpster_a.mesh`.
2. On the Desk, hover its look **appearance_4** and press the **palette** icon.
3. Press **New Look...** and call it `mine`.
4. On the body, press **Change...** › **In this look only** › **Use a Game Surface...**, choose **iron cast painted 01 300**, then a red.
5. Press **View in 3D**.

| What you should see | |
|---|---|
| After step 4 | The body wears the red paint, and the page says **Worn in this look only** |
| After step 5 | A red dumpster. Pick **appearance_4** in the viewer's **Appearance** list: it is still green |

## Hide a part

Press **Hide** on a part: the chosen look doesn't draw it, the way the game's own looks leave parts out. It moves to **Hidden: not drawn**. Other looks still show it.

## Undo

**Undo**, at the top, takes back the last change made in this tab, then the one before. If the mesh was changed in another way since, such as a new surface on a part, EDGEmat says so and leaves it alone.

## Into your mod

On the Desk, your looks wait until you press **Add to Project...** on the mesh's line: the changed mesh and its new materials go into the project. On a mesh in your project, changes are written at once.

A new look needs something to ask for it by name: the entity you place, or an item of your own. [EDGEbuilder](../edgebuilder/) places a prop and can switch its look. New and changed looks were seen in the game.

## Ask an assistant instead

An assistant connected to EDGEmat can do the same: "give the dumpster on my Desk a new look called mine, with a red body in that look only". The tool is `mat_looks`. See [Assistants](assistants.html#newer-tools).
