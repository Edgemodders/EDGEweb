window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEbuilder"] = {
 "checkedBy": "EDGEbuilder session, 2026-12-04",
 "phases": {
  "ST": {
   "summary": "Sector Tools: the game's world is cut into streaming sectors. On EDGEbuilder's World tab, the Sectors sub-tab finds them, and a drawer lists what each one places, so you can pick an entry, fly to it, hide it or remove it. It works together with REDcode's sector view in VS Code.",
   "built": "S1 Sectors is released (0.13.2, 2026-11-23). Open in REDcode, a button in the Sector drawer and in Selected Node, passed in game on 2026-12-03 with REDcode 0.10.18. It is switched on from 0.14.1, which is ready on main and held until the owner's Nexus account works again.",
   "left": [
    "S2: a 3D view of a sector in a drawer, drawn with REDcode's `@edgemodders/world-view` package (EDGEbuilder #8).",
    "S3: previews that REDcode's sector view asks for, shown live in the game."
   ],
   "waitsOn": [
    "S2 and S3 come after B4-4 Detail and B5-4 Colliders in EDGEbuilder's order of work."
   ],
   "requests": [8, 9, 11],
   "links": [
    { "label": "Sector Tools (S1 to S3)", "url": "https://edgemodders.github.io/EDGEbuilder/world-objects.html" },
    { "label": "The tests", "url": "https://edgemodders.github.io/EDGEbuilder/testing.html" }
   ],
   "updated": "2026-12-04"
  },
  "G1": {
   "summary": "Generated scenes: a modding team builds arena maps with their own generator, about 5,000 objects a build. G1 gives them a written scene format they can rely on and a command line that checks and bakes a scene with the game closed.",
   "built": "The first slice is released in 0.14.0 (2026-11-27): a JSON Schema for each scene format, the rule for change and a format changelog, and `edgebuilder/cli.mjs` with `check`, `bake`, `--pack`, `--dry-run` and `--json`. Its test passed, 11 steps. The team's club map, 3,501 objects, bakes and packs in about 9 seconds.",
   "left": [
    "More of G1 as the team asks for it."
   ],
   "notes": "G0, the probe before it, finished on 2026-12-04: one sector of 4,965 objects loads with no hitch or pop-in, and a re-baked sector swapped into the running game is used once it streams out and back in.",
   "links": [
    { "label": "Generated scenes", "url": "https://edgemodders.github.io/EDGEbuilder/generated-scenes.html" },
    { "label": "Scene format", "url": "https://edgemodders.github.io/EDGEbuilder/scene.html" },
    { "label": "The arena team's status page", "url": "https://edgemodders.github.io/EDGEbuilder/arena.html" }
   ],
   "updated": "2026-12-04"
  },
  "B4-4": {
   "summary": "Detail: a setting on baked meshes for which level of detail the game draws at a distance, so big generated scenes look right far away. A probe comes first, since the game's mesh nodes only offer `lodLevelScales`, which nobody here has tried.",
   "built": "Not started. Planned and agreed on 2026-11-22.",
   "left": [
    "The probe, questions L-1 to L-5.",
    "A `detail.lod` setting in the scene format and the bake, if the probe says it works."
   ],
   "notes": "Next in EDGEbuilder's order of work.",
   "links": [
    { "label": "Detail (B4-4)", "url": "https://edgemodders.github.io/EDGEbuilder/detail.html" }
   ],
   "updated": "2026-12-04"
  },
  "B5": {
   "summary": "More kinds of objects in a scene, one kind at a time, each with its own probe, bake change and test: B5-1 lights, B5-2 decals, B5-3 particles, effects and fog, B5-4 colliders, B5-5 sounds.",
   "built": "Not started.",
   "left": [
    "B5-4 Colliders first, right after B4-4: G0's look showed the arena team's map cannot be walked without their collision boxes. It also brings **Make solid with a box** for a mesh with no collision data.",
    "Then B5-1, B5-2, B5-3 and B5-5 later in the order of work."
   ],
   "links": [
    { "label": "Design: the roadmap", "url": "https://edgemodders.github.io/EDGEbuilder/design.html" },
    { "label": "Generated scenes: Collision", "url": "https://edgemodders.github.io/EDGEbuilder/generated-scenes.html" }
   ],
   "updated": "2026-12-04"
  },
  "T0-T3": {
   "summary": "Tools: other REDnode packages add their own tools to EDGEbuilder. Each one gets a button on a Tools tab and opens in a drawer, with an API to read and change the scene as one undo step.",
   "built": "T0, the probe, passed in game on 2026-12-03: a tool package is found, its page opens in a drawer and reads the scene. It is switched on from 0.14.1, which is ready on main and held until the owner's Nexus account works again.",
   "left": [
    "T1: the Tools tab, the first-use question, the read API, and one sample tool (Align).",
    "T2 and T3: more of the API."
   ],
   "notes": "T1 will require REDnode 0.73.0 or later, for `service.providers` (REDnode #58).",
   "links": [
    { "label": "Tools design", "url": "https://edgemodders.github.io/EDGEbuilder/tools.html" }
   ],
   "updated": "2026-12-04"
  }
 }
};
