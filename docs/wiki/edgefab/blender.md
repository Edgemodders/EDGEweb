---
title: Blender and EDGEfab
nav_title: Blender
section: EDGEfab
order: 6
description: "Bring .blend, FBX and OBJ files into EDGEfab, tidy a prop with Fix Mesh, edit it in Blender by hand or with an assistant, and undo each."
reviewed: 2027-01-02
---

# EDGEfab and <span class="y">Blender</span>

EDGEfab works without Blender. With [Blender](https://www.blender.org/) on your PC it can also read Blender, FBX and OBJ files, tidy a prop's shape, and let you change a prop by hand.

| On this page | |
|---|---|
| [Which Blender](#which-blender) | How EDGEfab finds it |
| [Blender, FBX and OBJ files](#blender-fbx-and-obj-files) | Onto the Desk |
| [Fix Mesh](#fix-mesh) | One press, in the background |
| [Edit in Blender](#edit-in-blender) | By hand, each save back on the Desk |
| [With an assistant](#with-an-assistant) | "Add a handle on each side" |

## Which Blender

EDGEfab looks for Blender by itself: REDcode's **Blender Path** setting, then the newest one installed from blender.org, then Blender on Steam. To name another, set **Blender Path** (`edgefab.blenderPath`) in [Settings](settings.html#settings).

In the background Blender runs with its factory settings, so a `.blend` file's own scripts never run.

## Blender, FBX and OBJ files

**Import a Model...**, or right-click the file in VS Code's Explorer and choose **Make a Prop (EDGEfab)**. EDGEfab opens the file in Blender in the background and takes its visible meshes as one model, with modifiers applied. From there it goes the same way as a GLB.

| Good to know | |
|---|---|
| What is left out | Armatures, animation, shape keys, cameras, lights and hidden objects. EDGEfab says which it found |
| Materials made from nodes | One with no picture gives the game its plain color. Bake it to a picture in Blender first if you want more |
| Missing textures | Named, so you can find the files |
| Names | Up to ten objects with their own materials keep their names as the prop's [parts](models.html#parts) |
| Facing | The side Blender's **Front** view shows becomes the prop's front |

## Fix Mesh

Right-click a prop on the Desk, **Fix Mesh**. Blender tidies the shape in the background:

| It | |
|---|---|
| Merges doubled vertices, drops tiny loose bits, fills small holes | |
| Turns back faces that point the wrong way | They look see-through in the game |
| Presses rippled flat panels flat | Common on Tripo's models |

Everything else keeps its look, size, facing, parts and glow. It always starts from the model the prop was made from, so pressing it again doesn't pile up. **Undo Fix Mesh** puts the shape back.

## Edit in Blender

1. Right-click a prop on the Desk, **Edit in Blender**. Blender opens it as the game gets it: one object for each part, at its real size.
2. Change it and save with `Ctrl+S`. Each save comes back to the Desk, made ready for the game again.
3. If the prop is already in a project, **Add to Project** again. The parts you didn't change keep their materials.

| Good to know | |
|---|---|
| A new part | Give the new object its own material, and it becomes a part. Objects that share a material are one part |
| Your Blender file is kept | The next **Edit in Blender** opens it as you left it, modifiers and all |
| Checks | After a save EDGEfab tells you about a part that floats beside the rest, far more triangles than before, or a much bigger or smaller prop. It keeps the save all the same |
| **Undo Blender Edits...** | Puts the prop back as it was before your first save |
| Done | Close Blender, or press **Stop Watching Blender** on the status bar |
| The game's own props | Can't be edited in Blender from EDGEfab |

## With an assistant

An assistant such as Claude Code can work in that same Blender window, with a Blender MCP server of its own. [Blender Lab's](https://www.blender.org/lab/mcp-server/) is the one we recommend, for Blender 5.1 or later. EDGEfab doesn't come with one: you install it yourself, and it lets the assistant run code in your Blender.

Open the prop with **Edit in Blender**, then ask:

> The prop open in Blender is from my EDGEfab Desk. Add a handle on each side, then save it and tell me what EDGEfab took.

Next: [Game materials](materials.html).
