window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEfab"] = {
 "checkedBy": "EDGEfab session, 2026-12-04",
 "phases": {
  "F3": {
   "summary": "Props from Blender. A `.blend`, FBX or OBJ file becomes a prop on EDGEfab's Desk, and a prop can be tidied by Blender (Fix Mesh), changed in Blender by hand (Edit in Blender), or changed in Blender by an assistant such as Claude. Every change comes back to the Desk and goes into a project with **Add to Project** as before.",
   "built": "All four stages are on main, not released (0.2.1, released 2026-11-25, has none of them): F3a Blender files onto the Desk (2026-11-26), F3b Fix Mesh (2026-11-28), F3c Edit in Blender (2026-11-29), F3d assistants in Blender (2026-11-30). Every offline check has passed. The latest build is `dist\\edgefab-0.2.1-7e67fde.vsix` in EDGEfab's folder (main since then changed only docs).",
   "left": [
    "The in-game steps: F3a step 5, F3b step 5, F3c step 6 (the owner's ref EF5). The steps before them in VS Code ran by script and went as expected.",
    "F3d's hand test, 6 steps with a real assistant and a Blender MCP server (EF7).",
    "Then a release (0.2.2 or 0.3.0) when the owner asks."
   ],
   "waitsOn": [
    "The owner: the in-game steps, and installing a Blender MCP server for F3d (it is someone else's software, so EDGEfab does not install it)"
   ],
   "refs": ["EF5", "EF7"],
   "notes": "Install the test build with **Extensions: Install from VSIX...** in VS Code, then reload. It needs REDcode (for the project, Pack and Play) and Blender 5.1 or later; EDGEfab finds Blender by itself, or set **EDGEfab: Blender Path**. No API key is used by any F3 test.",
   "links": [
    { "label": "The tests in EDGEfab's repo", "url": "https://edgemodders.github.io/EDGEfab/testing.html" },
    { "label": "Plan: F3 Blender sources, in stages", "url": "https://edgemodders.github.io/EDGEfab/plan.html#f3-blender-sources-in-stages-started-2026-11-26" },
    { "label": "Design: Blender and Blender MCP", "url": "https://edgemodders.github.io/EDGEfab/design.html#blender-and-blender-mcp" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "F3a Blender files onto the Desk (.blend, FBX, OBJ through Blender in the background)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor, then in the game",
     "ref": "EF5",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A `.blend` of your own becomes a prop that stands in the game with its textures, facing the way Blender's Front view shows.",
     "needs": [
      "EDGEfab built from main: `dist\\edgefab-0.2.1-7e67fde.vsix`",
      "REDcode with a project open",
      "Blender 5.1 or later",
      "A `.blend` of your own with textures, and the game"
     ],
     "before": "Steps 1 to 4 ran by script. If your Desk has no prop from a `.blend` yet, do step 1 first.",
     "steps": [
      { "n": "1", "do": "**Import a Model...** on the Desk's title bar, and pick a `.blend` of your own with textures", "expect": "It comes onto the Desk. The message says what Blender left out, if anything", "done": true },
      { "n": "2", "do": "**Open in 3D** on it", "expect": "Its parts and textures as in Blender, the parts named as in Blender (one per material). Its notes say it was turned half round to face forward", "done": true },
      { "n": "3", "do": "**Make a Prop (EDGEfab)** on an `.fbx` in VS Code's Explorer", "expect": "It comes onto the Desk the same way", "done": true },
      { "n": "4", "do": "Set **EDGEfab: Blender Path** to a folder with no Blender, then import a `.blend`", "expect": "\"Blender isn't found\", with **Set Blender Path** and **Get Blender**. Clear the setting afterwards", "done": true },
      { "n": "5", "do": "**Add to Project** on the `.blend` prop, then **Pack and Play**, and spawn or place it in the game", "expect": "It stands in the game, solid, with its textures, and the side Blender's Front view shows faces the way the entity faces" }
     ],
     "report": "Pass or fail, and which way it faced if it was wrong.",
     "result": "Steps 1 to 4 by script (EDGEweb) on 2026-11-27 and 28, as expected after the part names were fixed.",
     "source": "EDGEfab docs/testing.md, \"F3a: Blender files onto the Desk\", Part B"
    },
    {
     "name": "F3b Fix Mesh (Fix Mesh and Undo Fix Mesh on a Desk prop, Blender in the background)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor, then in the game",
     "ref": "EF5",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "A Tripo prop tidied by Fix Mesh looks no worse in the game than before.",
     "needs": [
      "EDGEfab built from main: `dist\\edgefab-0.2.1-7e67fde.vsix`",
      "REDcode with a project open",
      "Blender 5.1 or later",
      "A Tripo prop of your own on the Desk (with painted lights glowing, if it has them), and the game"
     ],
     "before": "Steps 1 to 4 ran by script. Fix Mesh can be undone (**Undo Fix Mesh**), so your prop is safe.",
     "steps": [
      { "n": "1", "do": "Right-click the prop, **Fix Mesh**", "expect": "A message says what was fixed, with **Open in 3D** and **Undo Fix**", "done": true },
      { "n": "2", "do": "**Open in 3D**", "expect": "It looks as it did, textures, parts and glow; flat panels flatter if it had ripples", "done": true },
      { "n": "3", "do": "**Undo Fix Mesh**", "expect": "It is as it was, and Undo Fix Mesh leaves the menu", "done": true },
      { "n": "4", "do": "Blender Path set to a folder with no Blender, then Fix Mesh", "expect": "\"Blender isn't found\", with **Set Blender Path** and **Get Blender**. Clear the setting afterwards", "done": true },
      { "n": "5", "do": "**Fix Mesh** again, then **Add to Project** and **Pack and Play**", "expect": "It stands in the game as before, its panels no worse, no holes or dark patches" }
     ],
     "report": "Pass or fail; if worse, where on the prop (holes, dark patches, rough panels).",
     "result": "Steps 1 to 4 by script (EDGEweb) on 2026-11-28 and 29, as expected.",
     "source": "EDGEfab docs/testing.md, \"F3b: Fix Mesh\", Part B"
    },
    {
     "name": "F3c Edit in Blender (a Desk prop opened in Blender by hand, each save back on the Desk, Undo Blender Edits)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor and Blender, then in the game",
     "ref": "EF5",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "A part added in Blender reaches the game, and every other part keeps its own material.",
     "needs": [
      "EDGEfab built from main: `dist\\edgefab-0.2.1-7e67fde.vsix`",
      "REDcode with a project open",
      "Blender 5.1 or later",
      "A prop of your own on the Desk (one from a `.blend` is fine), and the game"
     ],
     "before": "Steps 1 to 5 ran by script. Step 6 alone is left: it starts from a fresh edit.",
     "steps": [
      { "n": "1", "do": "Right-click the prop, **Edit in Blender**", "expect": "Blender opens it, one object per part, named by part, at its real size. The status bar says **Blender:** and its name", "done": true },
      { "n": "2", "do": "Add a cube on top (Shift+A, Mesh, Cube) with a new material, move one part up a little, save (Ctrl+S)", "expect": "A message says \"added: ...\" with **Open in 3D**; the Desk says \"Edited in Blender, 1 save\"", "done": true },
      { "n": "3", "do": "Close Blender, **Edit in Blender** again, delete the cube, save, close Blender", "expect": "Your file as you left it; the message says the cube is gone", "done": true },
      { "n": "4", "do": "On a Tripo prop: Edit in Blender, save without changing anything, close Blender", "expect": "**Open in 3D**: it looks as it did, glow and all", "done": true },
      { "n": "5", "do": "**Undo Blender Edits...** on the first prop", "expect": "It asks first, then the prop is as it was and Undo leaves the menu", "done": true },
      { "n": "6", "do": "**Edit in Blender**, add the cube again with a new material and save, then **Add to Project** and **Pack and Play**", "expect": "The prop stands in the game with the cube, every other part with its own material, as before" }
     ],
     "report": "Pass or fail; if a part shows the wrong material, which part.",
     "result": "Steps 1 to 5 by script (EDGEweb) on 2026-11-29; four small findings fixed and seen fixed by script on 2026-11-30 and 12-01.",
     "source": "EDGEfab docs/testing.md, \"F3c: Edit in Blender\", Part B"
    },
    {
     "name": "F3d Assistants in Blender (an assistant changes a Desk prop in Blender through a Blender MCP server; fab_edit 'last' and EDGEfab's checks after each save)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor, Blender and Claude Code",
     "ref": "EF7",
     "time": "about 30 minutes, setup included",
     "cost": "Claude Code use only; no Tripo or OpenAI",
     "what": "Claude changes a Desk prop in EDGEfab's Blender through a Blender MCP server, checks it is the right Blender, and passes on what EDGEfab took and checked.",
     "needs": [
      "EDGEfab built from main: `dist\\edgefab-0.2.1-7e67fde.vsix`, and its MCP server connected to Claude Code (EDGEchat, or as the wiki's Assistants page says)",
      "Blender 5.3 with Blender Lab's MCP add-on, and its server registered with Claude Code",
      "A crate (or any small prop) on the Desk, and a REDcode project for step 6"
     ],
     "before": "A Blender MCP server is someone else's software: you install it. It lets the assistant run any Python in that Blender, so keep only the prop's Blender open while it works.",
     "steps": [
      { "n": "1", "do": "In Blender 5.3, add Blender Lab's MCP add-on (from its page: drag its install link into Blender, once for the repository, once for the add-on). In Edit, Preferences, Add-ons, MCP: Auto Start on, port 9876. Register its server: `claude mcp add blender -- \"<the server's blender-mcp.exe>\"`. Close Blender", "expect": "`claude mcp list` shows `blender`; it connects once a Blender with the add-on is open" },
      { "n": "2", "do": "Open Blender by itself. In Claude Code: \"Open the crate on EDGEfab's Desk in Blender and add a handle on each side.\"", "expect": "EDGEfab's Blender opens the crate; the assistant finds the Blender it reaches is not the crate's file, changes nothing, and asks you to close the other Blender" },
      { "n": "3", "do": "Close the other Blender and say go on", "expect": "The handles appear and are saved; the assistant reports a new part and no checks. The Desk shows the save; **Open in 3D** shows the handles" },
      { "n": "4", "do": "\"Put a small sign 30 cm in front of it, not touching it.\"", "expect": "Taken, and the assistant passes on EDGEfab's check: the sign doesn't touch the rest, and how far" },
      { "n": "5", "do": "Close Blender. On the Desk, **Edit in Blender** on the crate; ask the assistant to \"remove the sign in the Blender that's open\"", "expect": "It changes the window the extension opened; VS Code's message says the save was taken and the sign is gone" },
      { "n": "6", "do": "**Add to Project** again", "expect": "The handles part has its own material. In the game (optional): the crate with its handles" }
     ],
     "after": "Remove the Blender MCP server if you don't want to keep it (`claude mcp remove blender`, and turn off its add-on in Blender).",
     "report": "Pass or fail by step, and the assistant's words where they differed.",
     "result": "Part A offline passed 2026-11-30 (24 checks, a stand-in assistant in Blender's window). Part B not run.",
     "source": "EDGEfab docs/testing.md, \"F3d: Assistants in Blender\", Part B"
    }
   ]
  },
  "FM": {
   "summary": "Looks and weathering: pick a part of a game mesh or of a Desk prop, give it a game material, and weather it (rust, dirt, cracks) as a new look, the original kept, watched on a copy in the running game.",
   "built": "Started 2026-12-06 at the owner's go, in five stages: FMa weathering on a part, FMb decals, FMc weathering in the Library, FMd a game prop in EDGEfab, FMe the game as the viewport. Three of its four checks ran offline the same day (a game prop's decals are submeshes of its own mesh; EDGEfab's own mask goes into the game's .mlmask and back; REDcode's 3D view draws layered materials through EDGEmat). FMa is on main, not released: Weather a Part and Remove Weathering on the Desk, fab_weather, six kinds of rust, grime, dust and worn edges placed from the part's shape, a preview look in 3D; Add to Project and Add to Library carry each look through EDGEmat's layerPart (#22, built) as a new appearance with its own entity. FMb built 2026-12-08: Put a Decal On on the Desk and fab_decal, the game's 99 mesh decals on a part in a look, carried into the project as submeshes of the first level of detail (no EDGEmat needed). Both ran by script 2026-12-08, as expected. FMc built 2026-12-09: weathering recipes, a part's weathering kept in the Library as a .weathering.asset and put on any part of any prop (masks from its own shape), five starters, Save Weathering as a Recipe, fab_weather recipe. Test build `dist\\edgefab-0.2.1-43d8924.vsix`.",
   "left": [
    "FMa and FMb: the owner's answers to their Looks (EF9), then the game (EF8, EF10).",
    "FMc: its five VS Code steps (by script); its game step with FMa's (EF8); the Library rules' draft 5 for its kind (EDGEbuilder #13, the owner's agreement).",
    "FMb with world decals and the modder's pictures (a mesh decal material from EDGEmat, #23).",
    "FMd a game prop in EDGEfab, FMe the game as the viewport."
   ],
   "waitsOn": ["EDGEmat 0.4 on npm for looks through the MCP server", "EDGEmat #23 for world decals and pictures"],
   "notes": "A Desk look's preview tints the part's own colors where each kind goes, and shows decals uncolored; the game's look comes from the surfaces (rust_thick, grime_film, dust_light, steel_old_scraped) and the decals' own materials.",
   "links": [
    { "label": "Plan: FM in stages", "url": "https://edgemodders.github.io/EDGEfab/plan.html#fm-in-stages-started-2026-12-06" },
    { "label": "Tests: FMa", "url": "https://edgemodders.github.io/EDGEfab/testing.html#fma-weathering-on-a-part" },
    { "label": "EDGEmat #22", "url": "https://github.com/Edgemodders/EDGEmat/issues/22" }
   ],
   "updated": "2026-12-06",
   "tests": [
    {
     "name": "FMa Weathering on a part (Weather a Part and Remove Weathering on the Desk; a preview look in 3D)",
     "status": "not run",
     "ranBy": "script",
     "where": "in the editor",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Rust and grime on a part of a Desk prop as a new look, seen in 3D, with the original kept.",
     "needs": [
      "EDGEfab built from main: `dist\\edgefab-0.2.1-f11e5c7.vsix`",
      "REDcode (its 3D view)",
      "A Tripo prop in parts on a scratch Desk (a copy of the vending machine)"
     ],
     "before": "Use a scratch Desk: weathering writes into the prop's folder. No game and no key.",
     "steps": [
      { "n": "1", "do": "Right-click the prop, **Weather a Part...**: its body, **Rusty edges** and **Grime in the corners**, **Medium**", "expect": "A message: \"EDGEfab weathered ...'s body as the look weathered: Rusty edges on ...%, Grime in the corners on ...% of it ... In the game it needs EDGEmat's layered material, still to come\", with **Open in 3D**. Under the prop: \"Look weathered, weathered\" with \"body: rusty edges, grime in the corners\"" },
      { "n": "2", "do": "**Open in 3D** (the message's, or a click on the look's line)", "expect": "The body rust-brown on its edges and corners and dark in its hollows; the other parts as they were" },
      { "n": "3", "do": "**Weather a Part...** on another part, into the look **weathered**", "expect": "The look's line lists both parts" },
      { "n": "4", "do": "**Weather a Part...**, **A new look...** named `dusty`, **Dust on top**, **Heavy**, on its top part", "expect": "A second look line" },
      { "n": "5", "do": "**Remove Weathering...**: `dusty`, the whole look; then click the prop itself", "expect": "The dusty line goes, weathered stays; Open in 3D shows the prop as it was, unweathered" },
      { "n": "6", "do": "**Rename...** the prop", "expect": "Its look line follows, and still opens in 3D" }
     ],
     "report": "As expected or not, by step, with the message's words where they differed.",
     "result": "Part A offline passed 2026-12-06 (34 checks).",
     "source": "EDGEfab docs/testing.md, \"FMa: Weathering on a part\", Part B"
    }
   ]
  },
  "F4a": {
   "summary": "Reshape a game garment by words: EDGEmat's Wardrobe Designer Reshape moved into EDGEfab, fitted past one bone and to both bodies.",
   "built": "Not started. EDGEmat's Reshape is the working version until then.",
   "waitsOn": ["F3's tests", "FM", "The owner's go"],
   "requests": [3],
   "updated": "2026-12-04"
  }
 }
};
