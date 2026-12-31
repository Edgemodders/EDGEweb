---
title: "Live editing: see a change without a restart"
nav_title: Live editing
section: Start here
order: 7
description: "The loop you will use most: change a look in EDGEmat or REDcode, swap it into the running Cyberpunk 2077, and see it in seconds, for clothes V wears and for things in the city, with no game restart."
reviewed: 2026-12-20
---

# Live <span class="y">editing</span>

Starting Cyberpunk 2077 again for every change is slow. With the EDGE tools you keep the game running: you change something, swap it in, and look. The swap itself takes well under a second, so you can try one colour after another.

The idea is always the same:

> **Change it. Swap it in. Make the game load it again.**

The third step is the one people miss. The game keeps what it has already loaded, so a swapped file shows only once the game loads it again. How you do that depends on what you changed.

| You changed | How the game loads it again |
|---|---|
| Clothing V is wearing | By itself, a moment after the swap |
| Another item | Unequip it and equip it again |
| Something in the city: a sign, a wall, a prop | [The camera loop](#the-camera-loop), below |
| Tweaks, scripts, `.xl` files, or a scene baked with EDGEbuilder | It can't: these come in only when the game starts |

## What you need

| | For |
|---|---|
| [REDnode](rednode/install.html) in the game, with its **MCP server** switched on (F10, the launcher's **Settings**) | The swap |
| [REDcode](redcode/install.html) in VS Code, with your project open | **Pack and Play**, the button that swaps |
| [EDGEmat](edgemat/) | Changing materials and colours |
| [EDGEbuilder](edgebuilder/install.html) in the game | The camera loop |
| Optional: REDcode's [Run Game in Tab](redcode/viewers.html#the-game-in-a-tab) | The game in an editor tab beside your files, so the loop never leaves VS Code. `Ctrl+Alt+Backspace` gives you the mouse back between steps |

Install your mod once the normal way first, with **Pack and Install**. After that, Pack and Play is enough.

## The camera loop

For anything that is part of the city. EDGEbuilder's camera flies free while V stays where they are, and **the game loads the city around the camera**. Send the camera away and the game lets go of the place. Send it back and the game loads the place again, with your new files.

**Before you start,** put V far from the place you are working on, in another part of the map: the Badlands will do. If V stands near it, the game keeps it loaded.

**The first time:**

1. In REDcode, open the sector and click the thing you want to change. [The sector view](redcode/sectors.html) explains how to find it.
2. Press **Show in Game**. EDGEbuilder's camera flies to it.

**Then, for each change:**

| Step | Where | Do |
|---|---|---|
| 1. Change | EDGEmat | Change the material, and save it into your project |
| 2. Let go | The game | Switch EDGEbuilder's **Edit** off. The view goes back to V |
| 3. Swap | REDcode or EDGEmat | Press **Pack and Play** |
| 4. Look | REDcode | Press **Show in Game** again. The camera flies back, and your change is there |

{% include shot.html src="/assets/shots/redcode/live-editing-sign.png" caption="A recolored sign, live" alt="Above, a neon KARAOKE sign high over Little China seen from EDGEbuilder's camera in the game, its flat board now ochre, with EDGEbuilder's window naming it as entry 3600. Below, REDcode's 3D view of the same part of the city with the same sign, #3600, picked in blue." shows="A neon sign in Night City seen from EDGEbuilder's camera, its board in a new colour, and under it REDcode's sector view with the same sign picked." %}

**Try it.** Open `exterior_-6_4_0_2.streamingsector` in REDcode and find `neon_24_open_arrow_a.mesh`, a glowing arrow high over Little China. Change the colour of its flat frame a few times with the loop. This is how the loop was first tested, on game 2.51: four changes to that sign in about eight minutes, with V almost 4 km away and no restart.

## Try, then keep

EDGEmat's [Save to Project](edgemat/setup-editor.html#save-to-project) asks how to save a changed material. For live editing the choice matters, because one of them is gone after a restart. Both were tested on the sign above.

| Save to Project | Shows live | After a game restart | Use it to |
|---|---|---|---|
| **In place of the game's setup** | Yes | Gone: the game goes back to its own, unless the Material Texture Override mod is installed | Try one colour after another |
| **As a new setup** | Through Pack and Play too | **Stays**, with no other mod | Keep it, or share the mod |

So try colours in place, and when you like one, save it **As a new setup**. Then delete the setup you saved in place from your project: it has done its job. Restart the game once and look again before you share the mod.

## Good to know

- **Every copy changes.** You are changing the game's own file, so the same sign looks new everywhere in the city. Changing only one of them is planned.
- **The mod stays in the game.** A swap puts your mod's archive in the game folder, and it is still there next time. See [A swap is not temporary](rednode/redswap.html#a-swap-is-not-temporary).
- **Save it the right way to keep it.** See [Try, then keep](#try-then-keep).
- **V is next to it?** Fast travel to another district and come back. The game lets go of the place on the way.

## If your change doesn't show

| Check | Why |
|---|---|
| Did Pack and Play say that REDnode swapped the archive? | If not, it fell back to Pack and Install, which needs a restart. [What each message means](redcode/pack-install.html#pack-and-play-into-the-running-game) |
| Did you switch **Edit** off before the swap, or at least before going back? | If the camera stayed, the game still shows what it had loaded |
| Is V far away? | Near the place, the game never lets go of it |
| Does the thing itself not show, not even the old one? | Your project may hold an old copy of that sector. Run **REDcode: Check Sector Copies** |
| Did it show before, and is gone since you restarted the game? | It was saved in place of the game's setup. Pack and Play brings it back for now; save it **As a new setup** to keep it. [Try, then keep](#try-then-keep) |
| Does it show from close by only? | That is how the game saves work: small things are drawn only from near |

## Where each part is explained

| | |
|---|---|
| The swap | REDcode's [Pack and Play](redcode/pack-install.html#pack-and-play-into-the-running-game), and [REDswap](rednode/redswap.html) |
| The game beside your files | REDcode's [Run Game in Tab](redcode/viewers.html#the-game-in-a-tab) |
| The camera and Edit | EDGEbuilder's [camera and builder mode](edgebuilder/camera.html) |
| Materials | EDGEmat's [setup editor](edgemat/setup-editor.html), and [your mod in the game](edgemat/in-the-game.html) |
| Asking an assistant to do it | EDGEchat's [Change it while you play](edgechat/live.html) |
