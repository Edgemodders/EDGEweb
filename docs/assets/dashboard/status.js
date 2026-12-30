// The EDGE dashboard's data. See CLAUDE.md, Dashboard. Plain JSON after the equals sign.
window.EDGE_STATUS = {
 "asOf": "2026-12-30",
 "releaseDecisions": {
  "url": "https://claude.ai/artifact/4XtjAT3w2U53cTpkDJwMCW"
 },
 "ownerSummary": {
  "url": "https://claude.ai/artifact/2DWnvpnWxwxYkSgvLWDa2w",
  "refs": [
   "RA1",
   "RN1",
   "RN2",
   "RN3",
   "RC1",
   "RC10",
   "RN6",
   "RN7",
   "RC14",
   "RC5",
   "RC6",
   "RC17",
   "RC18",
   "ED1",
   "ED3",
   "ED4",
   "ED5",
   "EM9",
   "EM8",
   "EM1",
   "EM2",
   "EM3",
   "EM4",
   "EM6",
   "EM5",
   "EH3",
   "EH4",
   "EQ5",
   "EQ4",
   "EW9",
   "EW8",
   "EW4",
   "EW3",
   "RN16",
   "RN17",
   "RN18",
   "RN19",
   "RN20",
   "RN23",
   "RN24",
   "RN25",
   "RN26",
   "RC20",
   "RC21",
   "RC22",
   "RC24",
   "RC25",
   "RC26",
   "RC27",
   "RC28",
   "RN28",
   "RN29"
  ],
  "tests": {
   "RN1": 4,
   "RN3": 4,
   "RC1": 3,
   "RC10": 1,
   "RN6": 3,
   "RC14": 1,
   "RC5": 1,
   "RC6": 2,
   "RC17": 1,
   "ED1": 5,
   "EM9": 4,
   "EM8": 1,
   "EM1": 2,
   "EM2": 1,
   "EM6": 1,
   "EH3": 1,
   "EH4": 1,
   "EQ5": 1,
   "EQ4": 1,
   "EW9": 1,
   "EW8": 1,
   "EW4": 1,
   "RN16": 1,
   "RN17": 1,
   "RN18": 1,
   "RN19": 1,
   "RN20": 2,
   "RN24": 1,
   "RN25": 1,
   "RN26": 1,
   "RC20": 3,
   "RC21": 3,
   "RC22": 1,
   "RC24": 1,
   "RC25": 1,
   "RC26": 4,
   "RC27": 4,
   "RC28": 1,
   "RN28": 1,
   "RN29": 1
  },
  "steps": {
   "RN1": 38,
   "RN3": 38,
   "RC1": 27,
   "RC10": 17,
   "RN6": 17,
   "RC14": 9,
   "RC5": 2,
   "RC6": 10,
   "RC17": 2,
   "ED1": 5,
   "EM9": 15,
   "EM8": 12,
   "EM1": 9,
   "EM2": 4,
   "EM6": 3,
   "EH3": 4,
   "EH4": 5,
   "EQ5": 8,
   "EQ4": 6,
   "EW9": 5,
   "EW8": 5,
   "EW4": 8,
   "RN16": 9,
   "RN17": 8,
   "RN18": 9,
   "RN19": 7,
   "RN20": 8,
   "RN24": 10,
   "RN25": 8,
   "RN26": 10,
   "RC20": 14,
   "RC21": 9,
   "RC22": 4,
   "RC24": 3,
   "RC25": 7,
   "RC26": 19,
   "RC27": 8,
   "RC28": 5,
   "RN28": 10,
   "RN29": 6
  }
 },
 "shots": {
  "asOf": "2026-12-30",
  "dossier": "https://claude.ai/artifact/4vDocr9pddxgabrHEfL6Ru",
  "taken": 459,
  "missing": 24,
  "owner": 5,
  "game": 16,
  "editor": 8,
  "byTool": [
   {
    "tool": "EDGEchat",
    "game": 2,
    "editor": 3
   },
   {
    "tool": "REDnode",
    "game": 4,
    "editor": 0
   },
   {
    "tool": "EDGEquest",
    "game": 3,
    "editor": 0
   },
   {
    "tool": "EDGEanim",
    "game": 2,
    "editor": 0
   },
   {
    "tool": "REDcode",
    "game": 2,
    "editor": 0
   },
   {
    "tool": "EDGEdeck",
    "game": 0,
    "editor": 1
   },
   {
    "tool": "EDGEfab",
    "game": 0,
    "editor": 1
   },
   {
    "tool": "EDGEfx",
    "game": 1,
    "editor": 0
   },
   {
    "tool": "EDGEkit",
    "game": 0,
    "editor": 1
   },
   {
    "tool": "EDGEmat",
    "game": 0,
    "editor": 1
   },
   {
    "tool": "Wiki",
    "game": 1,
    "editor": 0
   },
   {
    "tool": "REDagent",
    "game": 1,
    "editor": 0
   },
   {
    "tool": "REDbridge",
    "game": 0,
    "editor": 1
   }
  ]
 },
 "note": "Snapshot for the EDGE dashboard. issues and each tool's lastTag, lastTagDate, lastCommit, commitsSinceTag are written by tools/dashboard/refresh.py; the rest is curated by hand from each tool's CLAUDE.md, docs/testing.md and changelog. sessions are local Claude session names seen in ListAgents on asOf: a hint to match on, since names change when a session restarts. checkedBy names the tool's own session that confirmed the entry, and when; an entry without it is a first pass by a reader.",
 "issues": [
  {
   "repo": "EDGEbuilder",
   "number": 3,
   "title": "Quest places: spots, trigger areas, map markers and NPC spawns with NodeRefs (for EDGEquest Q4)",
   "labels": [
    "request"
   ],
   "created": "2026-10-21",
   "updated": "2026-12-13"
  },
  {
   "repo": "EDGEbuilder",
   "number": 6,
   "title": "A vehicle kind in scenes, and an id in a scene file (for EDGEdir's sets)",
   "labels": [
    "request"
   ],
   "created": "2026-11-17",
   "updated": "2026-12-11"
  },
  {
   "repo": "EDGEbuilder",
   "number": 8,
   "title": "Sector view: a shared three.js drawing package from REDcode, for E0, E2 and E3",
   "labels": [
    "request"
   ],
   "created": "2026-11-19",
   "updated": "2026-12-05"
  },
  {
   "repo": "EDGEbuilder",
   "number": 9,
   "title": "Sector Tools: an EDGEbuilder app pack with the sector renderer in the game, linked with REDcode's sector view",
   "labels": [
    "request"
   ],
   "created": "2026-11-20",
   "updated": "2026-12-03"
  },
  {
   "repo": "EDGEbuilder",
   "number": 11,
   "title": "Open in REDcode from the Sector drawer, and who owns assemblies (from a modder's world editor request)",
   "labels": [
    "request"
   ],
   "created": "2026-11-24",
   "updated": "2026-12-15"
  },
  {
   "repo": "EDGEbuilder",
   "number": 12,
   "title": "Import on the Library tab: say why it's disabled when no REDcode project is open",
   "labels": [
    "request"
   ],
   "created": "2026-11-28",
   "updated": "2026-12-11"
  },
  {
   "repo": "EDGEbuilder",
   "number": 14,
   "title": "Wiki button on each view and editor tab, as REDcode has",
   "labels": [
    "request"
   ],
   "created": "2026-12-11",
   "updated": "2026-12-26"
  },
  {
   "repo": "EDGEbuilder",
   "number": 15,
   "title": "Request from REDcode: a removals command for Remove in REDcode's sector view",
   "labels": [
    "request"
   ],
   "created": "2026-12-13",
   "updated": "2026-12-26"
  },
  {
   "repo": "EDGEchat",
   "number": 9,
   "title": "Linux: POSIX launchers for the MCP servers and a Node.js check (for EDGEkit's Linux test, EDGEkit#11)",
   "labels": [
    "request"
   ],
   "created": "2026-12-15",
   "updated": "2026-12-21"
  },
  {
   "repo": "EDGEchat",
   "number": 10,
   "title": "EDGEguide: know it, say when it is not connected, and carry its server once it is published",
   "labels": [
    "request"
   ],
   "created": "2026-12-19",
   "updated": "2026-12-19"
  },
  {
   "repo": "EDGEdeck",
   "number": 20,
   "title": "edgedeck-mcp: read edgedeck.libraryPath from VS Code's settings when --library is not given (for Codex)",
   "labels": [
    "request"
   ],
   "created": "2026-12-13",
   "updated": "2026-12-14"
  },
  {
   "repo": "EDGEdeck",
   "number": 21,
   "title": "Linux: a linux-x64 build, REDbridge's Linux zip, Steam library, no PowerShell, nxm links (for EDGEkit's Linux test, EDGEkit#11)",
   "labels": [
    "request"
   ],
   "created": "2026-12-15",
   "updated": "2026-12-30"
  },
  {
   "repo": "EDGEdeck",
   "number": 22,
   "title": "Leave out parts of a mod: deploy only the pieces, colors and body refits the player picks (clothing first)",
   "labels": [
    "request"
   ],
   "created": "2026-12-29",
   "updated": "2026-12-29"
  },
  {
   "repo": "EDGEdirector",
   "number": 3,
   "title": "Moving shots in D6c, able to take REDcode's Shot keys (cutscenes through a moving camera)",
   "labels": [
    "request"
   ],
   "created": "2026-12-06",
   "updated": "2026-12-07"
  },
  {
   "repo": "EDGEdirector",
   "number": 4,
   "title": "Lines with lips: scenes baked into the mod, swapped in on edit (from REDnode #69)",
   "labels": [
    "request"
   ],
   "created": "2026-12-12",
   "updated": "2026-12-12"
  },
  {
   "repo": "EDGEfab",
   "number": 3,
   "title": "Fit a generated mesh onto a game garment, replacing it (Wardrobe Designer's Reshape)",
   "labels": [
    "request"
   ],
   "created": "2026-10-31",
   "updated": "2026-12-29"
  },
  {
   "repo": "EDGEfab",
   "number": 12,
   "title": "edgefab-mcp: MCP tool annotations, so Codex asks only before changes",
   "labels": [],
   "created": "2026-12-09",
   "updated": "2026-12-11"
  },
  {
   "repo": "EDGEfab",
   "number": 13,
   "title": "Wiki button on each view and editor tab, as REDcode has",
   "labels": [
    "request"
   ],
   "created": "2026-12-11",
   "updated": "2026-12-12"
  },
  {
   "repo": "EDGEfab",
   "number": 14,
   "title": "Linux: a linux-x64 build and REDbridge as REDbridge (for EDGEkit's Linux test, EDGEkit#11)",
   "labels": [
    "request"
   ],
   "created": "2026-12-15",
   "updated": "2026-12-25"
  },
  {
   "repo": "EDGEkit",
   "number": 1,
   "title": "EDGE extensions: status",
   "labels": [
    "watch"
   ],
   "created": "2026-10-15",
   "updated": "2026-12-29"
  },
  {
   "repo": "EDGEkit",
   "number": 6,
   "title": "Let Claude Code show the EDGE tools in the editor: a local 'show me' MCP server",
   "labels": [],
   "created": "2026-10-26",
   "updated": "2026-11-29"
  },
  {
   "repo": "EDGEkit",
   "number": 10,
   "title": "Remote control: EDGEkit in a browser from another device, paired the way EDGEmobile pairs a phone",
   "labels": [
    "request"
   ],
   "created": "2026-12-09",
   "updated": "2026-12-10"
  },
  {
   "repo": "EDGEkit",
   "number": 11,
   "title": "Linux build: a linux branch and a build-only workflow (.deb, .rpm, .tar.gz) for the owner's test before REDbridge's linux-native merges",
   "labels": [
    "request"
   ],
   "created": "2026-12-14",
   "updated": "2026-12-14"
  },
  {
   "repo": "EDGEmat",
   "number": 27,
   "title": "Linux: a linux-x64 build and REDbridge as REDbridge (for EDGEkit's Linux test, EDGEkit#11)",
   "labels": [
    "request"
   ],
   "created": "2026-12-15",
   "updated": "2026-12-18"
  },
  {
   "repo": "EDGEquest",
   "number": 6,
   "title": "Animation index: EDGEfab owns it, EDGEquest's picker uses it; the scenes' side from EDGEquest (from EDGEfab)",
   "labels": [
    "request"
   ],
   "created": "2026-11-04",
   "updated": "2026-12-08"
  },
  {
   "repo": "EDGEquest",
   "number": 7,
   "title": "Voice lines and sounds: Storyboard play buttons, tags in the line box, an id change, where a sound plays (from EDGEwave)",
   "labels": [
    "request"
   ],
   "created": "2026-11-07",
   "updated": "2026-12-17"
  },
  {
   "repo": "EDGEquest",
   "number": 10,
   "title": "edgequest-mcp: MCP tool annotations, so Codex asks only before changes",
   "labels": [],
   "created": "2026-12-09",
   "updated": "2026-12-23"
  },
  {
   "repo": "EDGEquest",
   "number": 11,
   "title": "Wiki button on each view and editor tab, as REDcode has",
   "labels": [
    "request"
   ],
   "created": "2026-12-11",
   "updated": "2026-12-23"
  },
  {
   "repo": "EDGEquest",
   "number": 12,
   "title": "A scene writer other tools can call: actors found by tag, game lines with lips (from REDnode #69)",
   "labels": [
    "request"
   ],
   "created": "2026-12-12",
   "updated": "2026-12-12"
  },
  {
   "repo": "EDGEquest",
   "number": 13,
   "title": "A test quest for EDGEbuilder's quest places probe (B4c-0): a marker, trigger areas, a community, a crowd area and a variant on our NodeRefs",
   "labels": [
    "request"
   ],
   "created": "2026-12-13",
   "updated": "2026-12-23"
  },
  {
   "repo": "EDGEspace",
   "number": 1,
   "title": "VR levels: what a level holds for REDnode's VR calls (from REDnode's VR design draft 1)",
   "labels": [
    "request"
   ],
   "created": "2026-12-25",
   "updated": "2026-12-25"
  },
  {
   "repo": "EDGEwave",
   "number": 19,
   "title": "API: warmUp(), so the first quiet playEvent is not seconds late (from EDGEdirector)",
   "labels": [
    "request"
   ],
   "created": "2026-12-29",
   "updated": "2026-12-30"
  },
  {
   "repo": "EDGEweb",
   "number": 6,
   "title": "A home for the rules EDGE tools follow to work together (packages, extension APIs, MCP, REDbridge), from EDGEfab's proposal",
   "labels": [
    "request"
   ],
   "created": "2026-11-04",
   "updated": "2026-11-28"
  },
  {
   "repo": "REDbridge",
   "number": 14,
   "title": "Animations and whole characters: .anims import from GLB, anims.info, an entity's appearance on one rig (for EDGEfab F5a and F7b-1)",
   "labels": [
    "request"
   ],
   "created": "2026-11-04",
   "updated": "2026-11-18"
  },
  {
   "repo": "REDbridge",
   "number": 23,
   "title": "Sector variants with their ranges, and sectors that mods register (for REDcode's sector layers)",
   "labels": [
    "request"
   ],
   "created": "2026-11-24",
   "updated": "2026-11-26"
  },
  {
   "repo": "REDbridge",
   "number": 29,
   "title": "modkit.import: an .mlmask with layers of different sizes comes back with a wrong layer (from EDGEmat and EDGEfab)",
   "labels": [
    "request"
   ],
   "created": "2026-12-11",
   "updated": "2026-12-14"
  },
  {
   "repo": "REDbridge",
   "number": 33,
   "title": "Read Wwise sound banks: events to sounds, with switches and parameters (for EDGEwave A4 step 3)",
   "labels": [
    "request"
   ],
   "created": "2026-12-23",
   "updated": "2026-12-23"
  },
  {
   "repo": "REDbridge",
   "number": 34,
   "title": "Terrain: a ground shaped outside the game, baked so V and cars can stand on it (for EDGEmap's T3 and EDGEworld's W4; step 11 of the NCWE review)",
   "labels": [
    "request"
   ],
   "created": "2026-12-27",
   "updated": "2026-12-28"
  },
  {
   "repo": "REDbridge",
   "number": 35,
   "title": "window.capture: live pictures of the game's window (for EDGEfactory's Game block)",
   "labels": [
    "request"
   ],
   "created": "2026-12-27",
   "updated": "2026-12-30"
  },
  {
   "repo": "REDcode",
   "number": 35,
   "title": "Sector view: a plugin contract, so EDGEbuilder (and other tools) can add features to it",
   "labels": [
    "request"
   ],
   "created": "2026-11-23",
   "updated": "2026-12-04"
  },
  {
   "repo": "REDcode",
   "number": 37,
   "title": "Animation Editor on a prop's rig made in EDGEfab: a rig that isn't human, a clip from nothing, the handoff",
   "labels": [
    "request"
   ],
   "created": "2026-11-27",
   "updated": "2026-12-06"
  },
  {
   "repo": "REDcode",
   "number": 49,
   "title": "redcode-mcp: MCP tool annotations, so Codex asks only before changes",
   "labels": [],
   "created": "2026-12-09",
   "updated": "2026-12-17"
  },
  {
   "repo": "REDcode",
   "number": 51,
   "title": "Lip Sync L2 now: a made line written as the game's .anims, for the speaking scene end to end (from REDnode #69)",
   "labels": [
    "request"
   ],
   "created": "2026-12-12",
   "updated": "2026-12-30"
  },
  {
   "repo": "REDcode",
   "number": 52,
   "title": "Weapons: V's arm clips and a gun's clips edited together (reload, cocking), for EDGEfab's FG",
   "labels": [
    "request"
   ],
   "created": "2026-12-12",
   "updated": "2026-12-14"
  },
  {
   "repo": "REDcode",
   "number": 53,
   "title": "redcode-mcp: tools for REDbridge's sector.build (new scene kinds, collision, copies of game objects, in-place edits) and its sector reads, with wiki pages (from REDbridge)",
   "labels": [
    "request"
   ],
   "created": "2026-12-14",
   "updated": "2026-12-22"
  },
  {
   "repo": "REDcode",
   "number": 54,
   "title": "Linux: a linux-x64 build, REDbridge's Linux zip, files in the Proton prefix (for EDGEkit's Linux test, EDGEkit#11)",
   "labels": [
    "request"
   ],
   "created": "2026-12-15",
   "updated": "2026-12-30"
  },
  {
   "repo": "REDcode",
   "number": 55,
   "title": "Pack and Play through REDnode's editor channel, so it works with the MCP server off",
   "labels": [
    "request"
   ],
   "created": "2026-12-17",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 56,
   "title": "3D view: hair shading (strand highlight, self-shadow) and a base-color-only view (from EDGEmat, HV4)",
   "labels": [
    "request"
   ],
   "created": "2026-12-18",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 57,
   "title": "3D view: actions on a clicked part, for the tool that opened the model (from EDGEfab, GM3)",
   "labels": [
    "request"
   ],
   "created": "2026-12-19",
   "updated": "2026-12-21"
  },
  {
   "repo": "REDcode",
   "number": 59,
   "title": "3D view: read a mesh's looks again when its file changes on disk (for EDGEmat's Looks editor)",
   "labels": [
    "request"
   ],
   "created": "2026-12-20",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 60,
   "title": "3D view: a character stage another extension drives part by part (skinned parts swapped while a clip plays, shape keys, camera presets), for EDGEfab's Character Designer",
   "labels": [
    "request"
   ],
   "created": "2026-12-21",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 61,
   "title": "openFile opens a mesh already open in another pane in the active pane, closing the first",
   "labels": [
    "request"
   ],
   "created": "2026-12-21",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 62,
   "title": "3D view: a tool's own section and live materials on a model it opened (progress rows, buttons, parts changed in place), for EDGEfab's Match Materials",
   "labels": [
    "request"
   ],
   "created": "2026-12-22",
   "updated": "2026-12-23"
  },
  {
   "repo": "REDcode",
   "number": 63,
   "title": "3D view: the tool's section and Submeshes as tabs in the side panel (from EDGEfab)",
   "labels": [
    "request"
   ],
   "created": "2026-12-24",
   "updated": "2026-12-24"
  },
  {
   "repo": "REDcode",
   "number": 64,
   "title": "3D view: one selection shared by the tool's rows, Submeshes and the model; Select All and De-select All (EDGEfab)",
   "labels": [
    "request"
   ],
   "created": "2026-12-24",
   "updated": "2026-12-24"
  },
  {
   "repo": "REDcode",
   "number": 65,
   "title": "3D view: a click passes over a part that draws nothing there (from EDGEmat)",
   "labels": [
    "request"
   ],
   "created": "2026-12-25",
   "updated": "2026-12-29"
  },
  {
   "repo": "REDcode",
   "number": 66,
   "title": "3D view: openModel's tabs come back after a window reload, and the tool that opened them is told",
   "labels": [
    "request"
   ],
   "created": "2026-12-25",
   "updated": "2026-12-25"
  },
  {
   "repo": "REDcode",
   "number": 67,
   "title": "API: pack any project folder, with other projects' files added, into a folder of the caller's (for EDGEfactory's Project: Pack)",
   "labels": [
    "request"
   ],
   "created": "2026-12-27",
   "updated": "2026-12-29"
  },
  {
   "repo": "REDcode",
   "number": 68,
   "title": "3D view: simple motions on a model a tool opened (spin, swing, bob, slide per part), for EDGEfab's Add Motion",
   "labels": [
    "request"
   ],
   "created": "2026-12-29",
   "updated": "2026-12-30"
  },
  {
   "repo": "REDnode",
   "number": 46,
   "title": "A written .workspot for an actor's clips, timed jumps, and setting the weather (a spike for EDGEdir's D0)",
   "labels": [
    "request"
   ],
   "created": "2026-11-16",
   "updated": "2026-12-21"
  },
  {
   "repo": "REDnode",
   "number": 47,
   "title": "V as an actor: a workspot on the player, or a stand-in copy (EDGEdir, for D5)",
   "labels": [
    "request"
   ],
   "created": "2026-11-16",
   "updated": "2026-12-04"
  },
  {
   "repo": "REDnode",
   "number": 70,
   "title": "useWorkspot on V: block weapons and aiming at tier 1 (a raised tier takes the camera from the clip), and a stop with no hitch",
   "labels": [
    "request"
   ],
   "created": "2026-12-14",
   "updated": "2026-12-16"
  },
  {
   "repo": "REDnode",
   "number": 74,
   "title": "Request from EDGEbuilder: hide, outline and pick an instanced mesh (worldInstancedMeshNode) live, whole or one copy",
   "labels": [
    "request"
   ],
   "created": "2026-12-22",
   "updated": "2026-12-22"
  },
  {
   "repo": "REDnode",
   "number": 80,
   "title": "The character creator on a stand-in: let one call take an NPCPuppet as the customization target (for EDGEnpc)",
   "labels": [
    "request"
   ],
   "created": "2026-12-28",
   "updated": "2026-12-28"
  },
  {
   "repo": "REDnode",
   "number": 81,
   "title": "scenes.play answers seconds late, or by timeout, after a short freeze of the game: a speaker's next line is dropped",
   "labels": [
    "request"
   ],
   "created": "2026-12-30",
   "updated": "2026-12-30"
  }
 ],
 "tools": [
  {
   "name": "REDagent",
   "code": "RA",
   "ownerSeq": 3,
   "group": "Core toolkits",
   "role": "The in-game modding agent: Claude in the game, writing, running and fixing REDnode mods with the player",
   "stage": "released",
   "version": "0.4.7",
   "lastTag": "v0.4.7",
   "lastTagDate": "2026-12-29",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 3,
   "sessions": [
    "REDnode, EDGEHack & REDagent"
   ],
   "wiki": "wiki/redagent/",
   "plan": {
    "name": "Phases C1 to C6",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "C1",
      "title": "Kernel MCP server (in REDnode)",
      "status": "done"
     },
     {
      "id": "C2",
      "title": "Chat in the game",
      "status": "done"
     },
     {
      "id": "C3",
      "title": "Authoring with diff cards and Undo",
      "status": "done"
     },
     {
      "id": "C4",
      "title": "Polish: history, game screen",
      "status": "done"
     },
     {
      "id": "C5",
      "title": "Agent API for mods",
      "status": "done"
     },
     {
      "id": "0.3.1",
      "title": "Mods' tools",
      "status": "done"
     },
     {
      "id": "C6",
      "title": "REDagent and the editor, option B (chosen 2026-11-23): a handoff to Claude Code with EDGEchat",
      "status": "in progress"
     },
     {
      "id": "C6a",
      "title": "Continue in VS Code: the chat's VS Code button writes a handoff for EDGEchat's /edge:continue (REDagent 0.4.5)",
      "status": "done"
     },
     {
      "id": "C6b",
      "title": "One source for REDagent's briefing and EDGEchat's rednode-mods skill",
      "status": "planned"
     },
     {
      "id": "C6c",
      "title": "REDagent's chats listed in REDcode, each opened in Claude Code",
      "status": "planned"
     },
     {
      "id": "#54",
      "title": "Mods choose how REDagent answers: tools: false and a model family (sonnet, opus, haiku), the context sent whole up to 64 KB (REDnode #54, with REDnode 0.72.0); REDagent 0.4.5",
      "status": "done"
     },
     {
      "id": "limit",
      "title": "A mod's daily limit $2.00 by default (was $0.25); mods never set by the player move up once (asked for by the owner through EDGEmobile on 2026-11-25, for Chooms!); REDagent 0.4.6",
      "status": "done"
     },
     {
      "id": "C7",
      "title": "OpenCode as a second engine beside Claude (asked for by the owner on 2026-12-26, for players who want a free option): the spike ran outside the game the same day, free models answer and call MCP tools through `opencode run`, with OpenCode's own PC tools set to ask so each is refused (REDagent docs/design.md, \"C7 OpenCode: the spike\"); the in-game part and the build wait for the owner's go",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.4.8",
    "needs": [],
    "state": "ready",
    "gates": [
     {
      "what": "REDnode's RN56, the test session's boxes, REDagent's step: not run",
      "refs": [
       "RN56"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "The owner's go",
      "go": true,
      "done": null
     }
    ],
    "gatesBy": "REDnode session (Claude), 2026-12-28",
    "byRun": [
     "RA3: C7's OpenCode spike in the game, steps 1 and 2 checked by EDGEweb's run on 2026-12-29"
    ]
   },
   "handTests": [
    {
     "name": "agent.ask options in the game (REDnode #54)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 with REDnode 0.73.0 and REDagent 0.4.6, all 6 steps; the $2.00 default limit seen on Ask mod and the Wardrobe Designer"
    },
    {
     "name": "#54 with a stand-in Agent SDK",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-25: 18 checks (scratchpad r71/a54check/check.mjs)"
    },
    {
     "name": "0.4.4 Replace the key",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-15"
    },
    {
     "name": "EDGEhack's tools for REDagent",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-11"
    },
    {
     "name": "C6a handoff, stand-in check",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed in game 2026-11-25 (dev PC, REDagent 0.4.6, REDnode 0.73.1, EDGEchat 0.2.0 from its repo): all 5 steps and EDGEchat's sixth; no key in the handoff"
    },
    {
     "name": "C6a test: a chat continued in VS Code",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 (dev PC, REDagent 0.4.6, REDnode 0.73.1, EDGEchat 0.2.0 from its repo): all 5 steps and EDGEchat's sixth; no key in the handoff"
    },
    {
     "name": "C7 OpenCode spike in the game: a free model reads the game through REDnode",
     "steps": 4,
     "status": "passed",
     "waits": "nothing",
     "ref": "RA3",
     "note": "Passed 2026-12-29: steps 3 and 4 in the run of 2026-12-27, steps 1 and 2 (Dogtown, 539,668) checked against the game by EDGEweb's run on the same save. REDagent docs/design.md, 'C7 in the game (RA3): passed'. Run by Claude on 2026-12-27 with the owner watching (OpenCode 1.19.6, REDnode 0.105.1): a free model (big-pickle) answered from REDnode's tools that V is in Dogtown, and V's money (539,668 eddies); a shell command and a change to the game (api_call) were refused by OpenCode. Found: OpenCode sometimes drops REDnode's tools in a run (REDnode answered every time), and the ask list must tell reads from writes per tool and cover mods' own tools. The owner's Pass or Fail on steps 1, 2 and 4 (what the game showed) is open. REDagent docs/design.md, C7",
     "ranBy": "script"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "EDGEchat",
     "what": "/edge:continue, which reads REDagent's handoff file",
     "ref": "EDGEchat #8"
    }
   ],
   "ownerActions": [
    {
     "ref": "RA1",
     "what": "Decide whether and when to start C6 (REDagent in REDcode)",
     "since": "2026-11-16",
     "done": "2026-11-23",
     "outcome": "Decided: go ahead with C6"
    },
    {
     "ref": "RA2",
     "what": "Choose C6's option: A a REDagent chat view in REDcode (2 to 3 weeks), B a handoff from REDagent to Claude Code with EDGEchat (a few days, recommended), or C drop it. REDagent's docs/design.md, \"C6 plan\"",
     "since": "2026-11-23",
     "done": "2026-11-23",
     "outcome": "Chose B, a handoff from REDagent to Claude Code with EDGEchat; C6a under way"
    },
    {
     "ref": "RA3",
     "what": "Press Pass or Fail for RA3 on the Current Tests page: the OpenCode spike in the game, run by Claude on 2026-12-27 (was V in Dogtown, with 539,668 eddies, and no water bottle added?)",
     "since": "2026-12-27",
     "done": "2026-12-29"
    }
   ],
   "risks": [
    {
     "what": "EDGEmobile's Chooms! needs more context and a choice of model in agent.ask (REDnode #54); its first part, #54a, is on REDnode's list: built in REDnode 0.72.0 with REDagent 0.4.5, passed in game with 0.73.0 and 0.4.6 on 2026-11-25, #54 closed",
     "done": "2026-11-25"
    },
    "A first question that reads the game cost about $0.45 on Opus",
    {
     "what": "EDGEmobile's Chooms! will need a choice of model in agent.ask for C3; no issue is filed for it yet",
     "done": "2026-11-21"
    }
   ],
   "checkedBy": "REDnode session (Claude), 2026-12-29 (REDagent 0.4.8's box passed in REDnode's RN56; ready for the owner's go). REDnode session (Claude), 2026-12-29 (RA3 passed, its looks checked by EDGEweb's run; off the Current Tests page). REDnode session (Claude), 2026-12-29 (REDagent 0.4.8 in the game with EDGEweb's whole deploy, 12:06; its step is RN56's step 9). REDnode session (Claude), 2026-12-28 (REDagent 0.4.8 built with REDnode 0.106.0: the test session's REDagent box and $2.00 cap; in EDGEdeck's library as redagent, not deployed). REDnode session (Claude), 2026-12-28 (REDagent 0.4.7 released at the owner's go, run 52417346104: GitHub v0.4.7 with its zip, Nexus 35670 0.4.7 primary and 0.4.6 archived; the wiki brought to 0.4.7). REDnode session (Claude), 2026-12-28 (RA3, the OpenCode spike in the game, added as a hand test and owner action). REDnode session (Claude), 2026-12-26 (C7 OpenCode spike, REDagent d5d1dd3). REDnode session (Claude), 2026-12-11 (0.4.7's window passed in game: close button and resizing; c1946b9), REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session, 2026-11-25 (REDagent 0.4.6 released; the wiki brought up to it)",
   "currentTests": "https://claude.ai/artifact/1CR7zTjn7YxDEK7LcmMg95#redagent",
   "currentTestCount": {
    "tests": 0,
    "steps": 0,
    "refs": [],
    "counted": "2026-12-29"
   }
  },
  {
   "name": "REDnode",
   "code": "RN",
   "ownerSeq": 58,
   "currentTests": "https://claude.ai/artifact/1CR7zTjn7YxDEK7LcmMg95#rednode",
   "group": "Core toolkits",
   "role": "The runtime: a Node.js API and an in-game HTML overlay for scripting the game, with REDswap for hot archive swaps",
   "stage": "released",
   "version": "0.105.1",
   "lastTag": "v0.105.1",
   "lastTagDate": "2026-12-28",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 33,
   "sessions": [
    "REDnode, EDGEHack & REDagent",
    "rednode-95"
   ],
   "wiki": "wiki/rednode/",
   "plan": {
    "name": "Roadmap: overlay, world, sound, TweakDB, ink, services, and requests from other tools",
    "source": "docs/index.md, docs/testing.md",
    "phases": [
     {
      "id": "P0-P1",
      "title": "Research and proof",
      "status": "done"
     },
     {
      "id": "O1-O6",
      "title": "Overlay windows, UI kit, apps, HUD, performance",
      "status": "done"
     },
     {
      "id": "O7",
      "title": "Display",
      "status": "planned"
     },
     {
      "id": "O8-O12",
      "title": "Mod Manager, Debugger, Layers, Spaces, Console",
      "status": "done"
     },
     {
      "id": "W1-W3",
      "title": "World API, packaging, REDbridge for players",
      "status": "done"
     },
     {
      "id": "T1-T2",
      "title": "TweakDB read and write",
      "status": "done"
     },
     {
      "id": "T3",
      "title": "TweakDB offline reads through REDbridge",
      "status": "planned"
     },
     {
      "id": "S1",
      "title": "Sound: play",
      "status": "done"
     },
     {
      "id": "S2",
      "title": "Sound: space",
      "status": "planned"
     },
     {
      "id": "SP1-SP4",
      "title": "Sound Tools app pack",
      "status": "done"
     },
     {
      "id": "H1-H3",
      "title": "Archive hot swap and REDswap",
      "status": "done"
     },
     {
      "id": "I1-I2d",
      "title": "Native game UI (ink) API",
      "status": "done"
     },
     {
      "id": "I3",
      "title": "Input: the controller is the first piece",
      "status": "in progress"
     },
     {
      "id": "UT1-UT3",
      "title": "UI Tools pack",
      "status": "done"
     },
     {
      "id": "SV1-SV3",
      "title": "Mod services",
      "status": "done"
     },
     {
      "id": "Q-A",
      "title": "Quest API",
      "status": "done"
     },
     {
      "id": "G1",
      "title": "Game 2.5 port",
      "status": "done"
     },
     {
      "id": "WP1-WP3",
      "title": "World pins",
      "status": "done"
     },
     {
      "id": "S24",
      "title": "World node registry spike (#24)",
      "status": "done"
     },
     {
      "id": "A1-A2",
      "title": "Animations on spawned people (#39)",
      "status": "done"
     },
     {
      "id": "#46a",
      "title": "Written workspots, for EDGEdirector",
      "status": "done"
     },
     {
      "id": "#46b",
      "title": "Weather API, for EDGEdirector: passed in game (0.67.2: giving it back blends back to the weather from before)",
      "status": "done"
     },
     {
      "id": "L1-L3",
      "title": "Localization",
      "status": "planned"
     },
     {
      "id": "AK",
      "title": "App keys: passed in game with 0.67.1 (a full-screen app keeps its view, the key hides its panels)",
      "status": "done"
     },
     {
      "id": "PM",
      "title": "Hide in the pause menu (on by default, F10 still works there) and the launcher's filter taking the keyboard: passed in game (0.67.3)",
      "status": "done"
     },
     {
      "id": "DD",
      "title": "Dropdown: rn-select in the UI kit and ui.select: passed in game (0.68.0)",
      "status": "done"
     },
     {
      "id": "ML",
      "title": "The Mod log window resizable (REDnode 0.68.1)",
      "status": "done"
     },
     {
      "id": "TV",
      "title": "Each app's version beside its title, with the launcher's Versions in title bars switch (REDnode 0.68.2)",
      "status": "done"
     },
     {
      "id": "HC",
      "title": "Hide on a click in the game, a launcher switch: passed in game, released in 0.69.0 (2026-11-21)",
      "status": "done"
     },
     {
      "id": "WL",
      "title": "world.load kinds and skip filters, the editor channel's service call (#48, #49), with a pin's id and facing (#50 part 3): passed in game with REDnode 0.70.0 (2026-11-23)",
      "status": "done"
     },
     {
      "id": "#47",
      "title": "V as an actor, the spike: answered in game 2026-11-23 (REDnode 0.70.0): the real V plays the game's player workspots; NPC clips do not play on V; the photo mode copy spawned as a plain entity crashes the game (a copy is left for the scene spike)",
      "status": "done"
     },
     {
      "id": "#56",
      "title": "The overlay cursor follows the Windows pointer in a windowed game, for REDcode's Game view: passed in game with REDnode 0.70.0 (2026-11-23)",
      "status": "done"
     },
     {
      "id": "0.71",
      "title": "The requests of 2026-11-24 and 25, built ahead of SC1 at the owner's word: a person spawned on the ground (#59), world.ray and world.pick's collision groups (#60), service.providers and onProviders (#58); REDnode 0.71.0, deployed in 0.72.0",
      "status": "done"
     },
     {
      "id": "SC1",
      "title": "Scene spike for EDGEdirector: a walk for a spawned person (#50), the gaps around a workspot, world.move during a written workspot, directing a person through a device (#48), the game's cutscene copy of V (#47); the Scene spike app 0.1.0 on REDnode 0.73.1, built 2026-11-25; done at the owner's word on 2026-12-01: every step has a result; 9b and 15 are findings for EDGEdirector, their follow-ups not scheduled, answers posted on #47, #48 and #50",
      "status": "done"
     },
     {
      "id": "#51a",
      "title": "world.load reads scene format 3 (EDGEbuilder's world edits listed in notes, not applied); a few hours",
      "status": "done"
     },
     {
      "id": "#57",
      "title": "Tests run by an assistant, for REDcode: load a save, a consent per test session, input to the game (docs/game-tests.md); step 1 (57b: game.saves, game.load, MCP game_saves and game_load, the saves permission) passed in game 2026-12-01 on REDnode 0.83.4; the owner said yes to steps 2 and 3 on 2026-12-01; step 2's spike ran with Claude Code the same day (a stateless server's tool list is read once, and a changed ask flag counts only from the next turn), so step 2 is recommended as one test_call tool checked by REDnode; the owner agreed that shape on 2026-12-02 and step 2 is built in REDnode 0.86.0 (test_session_start, test_call, the in-game Test session window, End in the launcher), passed in game 2026-12-07 (all 9 steps); step 3 (input) starts with a spike; step 2 (test sessions) passed in game 2026-12-07; step 3's input spike built in REDnode 0.89.0 (2026-12-07), its run waits for the owner (RN24); step 3, the MCP tool game_input, built in REDnode 0.99.0 on 2026-12-15",
      "status": "built, tests pending"
     },
     {
      "id": "CON",
      "title": "The Console resizable, and its ✕ asks before closing while TweakDB changes made from it are in place (tweakdb.changes() in the package): built in REDnode 0.79.0 on 2026-11-30; passed in game 2026-11-30 (laptop, 0.80.0)",
      "status": "done"
     },
     {
      "id": "#54a",
      "title": "agent.ask: the whole context with its limit stated, tools: false and a model family (#54, for EDGEmobile's Chooms! C3 and C5), with REDagent 0.4.5; REDnode 0.72.0, asked for by the owner on 2026-11-25",
      "status": "done"
     },
     {
      "id": "#61",
      "title": "Fight events for EDGEmobile's Chooms! C3: game.on('combat') and game.on('npcDowned') (entity, record, affiliation, killed, byPlayer) from the game's own handlers, never polled; sample Fight test; REDnode 0.73.0, asked for by the owner on 2026-11-25",
      "status": "done"
     },
     {
      "id": "N2",
      "title": "World nodes, full (#24), with #52 (an entity shown again after a load) and #51 step 2 (a scene's removals applied): N2a to N2e passed in game on game 2.51, 2026-12-12 to 2026-12-14 (REDnode 0.93.3 to 0.97.0); #24, #51 and #52 closed",
      "status": "done"
     },
     {
      "id": "#50",
      "title": "A move that holds on a spawned person, for EDGEdirector's Adjust (the owner's yes on 2026-12-04): Scene spike 0.2.0 section 6 tried the AI's teleport command, the game's teleport, world.move after a wait and a respawn; passed in game 2026-12-06: the AI's teleport holds, the respawn too, the other two do not (made into world.move: #50M)",
      "status": "done"
     },
     {
      "id": "#46c",
      "title": "Blend at a workspot jump and the T pose at a start (#46c), with a hold mid-clip (#68), for EDGEdirector: the Workspot spike ran 2026-12-15 (an enter blend of 1.5 s hides the T pose; time dilation and the freeze flag hold nothing); the calls are next",
      "status": "in progress"
     },
     {
      "id": "#70",
      "title": "V held while acting, for REDcode's EDGEanim pack: restrictions and an aim block on V at tier 1, a stop at the clip's end (REDnode 0.98.1; passed in game 2026-12-15; the pack's C-R6 and X6 next)",
      "status": "done"
     },
     {
      "id": "SN0-SN5",
      "title": "Semi-native overlay apps",
      "status": "planned"
     },
     {
      "id": "P2",
      "title": "Tier 2",
      "status": "in progress"
     },
     {
      "id": "P3-P4",
      "title": "Rules, and sync interceptors",
      "status": "planned"
     },
     {
      "id": "MP",
      "title": "Maps: new 3D city maps (done: Hong Kong on a map screen of its own from the hub, with five shaped districts and its own pins; V stands in a full-size Hong Kong 12 km west of Night City, MS1 a to c; next the map at that place with a fast travel point in, then real sectors; district icons wait for the owner's art, gangs for their names; the tool goes to EDGEmap)",
      "status": "built, tests pending"
     },
     {
      "id": "LX0-LX1",
      "title": "Linux under Proton: LX0 passed (REDnode 0.75.0's Windows zip runs as it is); Get REDbridge under Proton and fewer processes (2.6 GB instead of 8.7 GB) passed, released in REDnode 0.81.0 with the Proton Tools pack 0.1.0 (2026-11-30)",
      "status": "in progress"
     },
     {
      "id": "#64-#65",
      "title": "Window places for a package (MCP window_places, for EDGEweb's Screenshot Dossier) and solo's end putting its package behind the windows it hid (for EDGEbuilder): built in REDnode 0.79.0 on 2026-11-29",
      "status": "done"
     },
     {
      "id": "ME1-ME4",
      "title": "Mod Editor for REDnode app pack (ME1 passed in game; Mod Editor 0.1.3 released with REDnode 0.81.0 on 2026-11-30; ME2 API Docs passed in game 2026-12-01; ME3 completion and hover help passed in game 2026-12-01; Mod Editor 0.3.0 released 2026-12-01 with REDnode 0.84.0; Edit in every app's title bar built in REDnode 0.85.0 with Mod Editor 0.3.1, passed in game 2026-12-07; ME4 polish planned)",
      "status": "in progress"
     },
     {
      "id": "SM1-SM2",
      "title": "Save Manager for REDnode app pack (Nexus 39757): the game's saves like files in File Explorer, in virtual folders; SM1 passed in game 2026-12-01 (all 11 steps); released as 0.1.2 on 2026-12-01 with REDnode 0.84.0 (run 46712783956)",
      "status": "done"
     },
     {
      "id": "#67",
      "title": "A window's page drawn on a mesh (EDGEmobile, the phone in V's hand): plan agreed 2026-12-04, route C first; R67-1 (world.surface, experimental, REDnode 0.87.0 and 0.87.1, Surface spike 0.1.2) passed in game 2026-12-05; R67-0 (static reading) and R67-2 (the world UI or a dynamic texture) later; next, the phone test with REDcode's phone animation",
      "status": "in progress"
     },
     {
      "id": "#50M",
      "title": "world.move on a person through the AI's own teleport, the workspot played again at the new place (REDnode 0.88.0), for EDGEdirector's Adjust",
      "status": "done"
     },
     {
      "id": "N2a",
      "title": "World nodes: entities picked (a street lamp), the type filter (world.nodeKinds, exclude), entities outlined and hidden (#24)",
      "status": "done"
     },
     {
      "id": "N2b",
      "title": "Scene removals: a format 3 scene's remove edits through the node registry (#51 step 2)",
      "status": "done"
     },
     {
      "id": "N2c",
      "title": "World nodes: lists near a point, lookups by reference, faster picks, MCP tools (#24)",
      "status": "done"
     },
     {
      "id": "N2d",
      "title": "world.observer: the world streamed around a point, behind a new stream permission (#24)",
      "status": "done"
     },
     {
      "id": "N2e",
      "title": "#52 research: an entity node's entity back after a load",
      "status": "done"
     }
    ]
   },
   "nextRelease": {
    "version": "0.106.3",
    "needs": [
     "Save Manager 0.1.3's short check by EDGEweb's run (its test-session guards), then the release with REDagent 0.4.8 and Save Manager 0.1.3"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "#79 (a crash when a package stops mid-line): passed 2026-12-28 on EDGEweb's run",
      "refs": [
       "RN54"
      ],
      "done": "2026-12-28"
     },
     {
      "what": "The test session's switch for tools (now the tools box) and 408 for no answer: passed 2026-12-29 (RN56)",
      "refs": [
       "RN56"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "The test session's boxes (look, mods, code, saves, agent, tools): passed 2026-12-29 (RN56)",
      "refs": [
       "RN56"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "Save Manager 0.1.3's short check (Look alone refused, Saves box works): not run",
      "refs": [
       "RN58"
      ],
      "done": null
     },
     {
      "what": "The owner's go: given in chat on 2026-12-30, with REDagent 0.4.8 and Save Manager 0.1.3, once the Save Manager check passes",
      "refs": [],
      "go": true,
      "done": "2026-12-30"
     }
    ],
    "gatesBy": "REDnode session (Claude), 2026-12-28",
    "byRun": [
     "RN54: #79, a mod closed mid-line, passed by EDGEweb's run on 2026-12-28 (REDnode 0.105.3)",
     "RN55: steps 4, 5 and step 6 up to the Allow, by EDGEweb's run on 2026-12-29 (REDnode 0.105.3)",
     "RN56: steps 1, 3, 5 to 10 by EDGEweb's run on 2026-12-29 (REDnode 0.106.1)",
     "RN56: its last four steps by EDGEweb's run on 2026-12-29 (REDnode 0.106.3)"
    ]
   },
   "handTests": [
    {
     "name": "Effects on a person or at a place (#76), and a vehicle's template refused (#72) (REDnode 0.103.0)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN51",
     "note": "Passed 2026-12-27 by the owner on the second run, all 6 steps (REDnode 0.105.1); the first run's step 5 failed (a stopped mod's effect stayed), fixed in 0.105.1; #76 and #72 closed. docs/world.md, 'Effects: test'"
    },
    {
     "name": "World pins in a package's solo mode: ui.hidePins (#75; REDnode 0.102.2)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN49",
     "note": "Passed 2026-12-23 by the owner (dev PC, REDnode 0.102.2, Layers test 0.3.0, all 7 steps): plain solo keeps the pins, ui.hidePins leaves only the package's own, given back however solo ends; EDGEbuilder in solo still shows its pins. #75 closed. docs/overlay.md, 'World pins in a package's solo mode: results'"
    },
    {
     "name": "A package takes the mouse: ui.takeMouse (#73; REDnode 0.102.0)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN48",
     "note": "Passed 2026-12-21 by the owner (dev PC, REDnode 0.102.0, all 5 steps) with EDGEfab's Shadow Box: the mouse at once with no F10, Esc closed the box with no pause menu. #73 closed. REDnode docs/overlay.md, 'A package takes the mouse: results'"
    },
    {
     "name": "Input to the game for assistants' tests: game_input (#57 step 3; REDnode 0.101.1)",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN46",
     "note": "Passed: steps 1 to 7 on 2026-12-18, step 8 on 2026-12-21 with 0.102.0 (F10 stopped a played walk at once; End refused the next call). #57 closed"
    },
    {
     "name": "Assistants open and close the overlay: overlay_mode, and the mode after a Test session answer (REDnode 0.101.3)",
     "steps": 2,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN46",
     "note": "Passed 2026-12-21 (RN46's step 1, and EDGEweb's sessions of 2026-12-20)"
    },
    {
     "name": "The Test session window: your own length, and a window as tall as its text (REDnode 0.101.4)",
     "steps": 1,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN46",
     "note": "Passed 2026-12-21 (RN46's step 1; the owner used the length field for EDGEweb's session of 2026-12-20; the text fits)"
    },
    {
     "name": "Click and type in players' windows: window_input and window_controls (REDnode 0.102.0)",
     "steps": 0,
     "status": "passed",
     "ranBy": "other",
     "waits": "nothing",
     "ref": "RN53",
     "note": "Typing passed in game on 2026-12-27 (RN53, all 4 steps, REDnode 0.105.1): in a test session Claude typed into the UI kit's Call sign field and pressed Enter (its note showed), replaced the text with Ctrl+A and read it back, and ended the session. Clicks were used by EDGEweb on 2026-12-20."
    },
    {
     "name": "A weather hold carried in a save (REDnode 0.101.1)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "waits": "owner",
     "ref": "RN46",
     "note": "Passed 2026-12-18 on 0.101.1: a save made while REDnode held rain was given back to the game's cycle 8 s after V arrived; held false after"
    },
    {
     "name": "Workspots: pause, a moment in a clip, blends (#46c, #68; REDnode 0.101.4)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN46",
     "note": "Passed 2026-12-21 on 0.102.0: 7 of 7, no crash (0.101.1 had crashed; fixed in 0.101.2). A clip's own time runs from the jump. #68 closed; #46 open for EDGEdirector's look at the blends"
    },
    {
     "name": "Archive swaps from a tool with the MCP server off (REDnode 0.102.0)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN46",
     "note": "Passed 2026-12-21 on 0.102.0, all 5 steps: the Editor request window fit, swaps of 155 and 149 ms through REDswap with the MCP server off, the second with no question"
    },
    {
     "name": "IK spike: a hand held on another body (grapples), IK spike 0.1.6 (REDnode 0.102.1)",
     "steps": 6,
     "status": "failed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN47",
     "note": "Every step ran 2026-12-21 (dev PC, six runs with the owner): steps 1, 2, 4 and 5 passed (the hand held within 5 to 9 cm of the other's shoulder with a 12 cm surface offset, pull away straightened the arm and let go at 0.86 m, V held a head in first person); step 3 failed: the spike's own Grab_ slots do not resolve (a research item). The spike is not in the player zip, so it holds no release. REDnode docs/world.md, 'IK spike: results'"
    },
    {
     "name": "The release check: REDnode 0.97.0 and REDswap 1.1.2 on the official RED4ext 1.32.0",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "waits": "owner",
     "ref": "RN43",
     "note": "Passed 2026-12-14 (dev PC, all 4 steps): RED4ext 1.32.0 loaded REDnode 0.97.0 and REDswap 1.1.2; a swap through REDswap in 122 ms, 0 faults; a spawned person played. REDnode 0.97.0 released the same day"
    },
    {
     "name": "Workspot spike: the T pose, the blend and a hold (#46c, #68; REDnode 0.97.0, Workspot spike 0.1.0)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN42",
     "note": "Ran 2026-12-15, all 5 steps (a spike: it answers questions). An enter blend of 1.5 s hides the first-play T pose (bones and screenshots); jumps and second plays show none; time dilation holds nothing; the freeze flag holds nothing. Next: an enter blend and a jump blend on writeWorkspot, and #68 by the tree's pause entry. REDnode docs/world.md, \"Workspot spike: results\""
    },
    {
     "name": "V held while acting (#70; REDnode 0.98.1, V acting test 0.2.0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN44",
     "note": "Passed 2026-12-15 on the dev PC, all 9 steps: NoCombat and the aim block held at tier 1 with the view on the clip, given back at each stop and when the app stopped; Stop at the clip's end with no hitch; a save made during the hold loaded clean. Next: the EDGEanim pack's C-R6 and X6 by REDcode. REDnode docs/world.md, \"V held while acting: results\""
    },
    {
     "name": "Weather on game 2.51 (REDnode 0.98.1, Director spike 0.6.1)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN45",
     "note": "Passed 2026-12-15 on the dev PC, all 5 steps: the weather calls work on 2.51 (register 7 found). Seen in the log: a REDnode hold carried in the save was not given back at the load, so Give it back only released it; a small follow-up. REDnode docs/world.md, \"Weather on game 2.51: results\""
    },
    {
     "name": "N2e: a hidden door across a load (#52, REDnode 0.97.0, World nodes test 0.5.1)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "owner",
     "ref": "RN41",
     "note": "Passed in game 2026-12-14 (dev PC, game 2.51, all 5 steps): the door's entity came in 65 ms after its node and it was hidden again; shown again, it was the working door and opened for V. REDnode docs/world.md, \"N2e test: results\". #52 and #24 closed"
    },
    {
     "name": "N2d both places (#24, REDnode 0.96.2, World nodes test 0.5.0)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN40",
     "note": "Passed 2026-12-13 on the dev PC (game 2.51): with the world streaming 1 km ahead, V stayed standing and walked on loaded ground, 54 nodes found at the far point, no frame-rate cost. N2d is done. REDnode docs/world.md, \"N2d: both places\""
    },
    {
     "name": "N2d: the world around another point (#24, REDnode 0.96.1, World nodes test 0.5.0)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN39",
     "note": "Passed 2026-12-13 on the dev PC (game 2.51) on 0.96.1, all 6 steps: the world streamed 1 km ahead, nodes found there, given back by Stream back, End, a save load and the app switched off, V put back where V stood each time. Failed first on 0.96.0 (V fell, and kept falling after a load). Limit: V's ground unloads while it lasts; a both-points spike is next. REDnode docs/world.md, \"N2d test\""
    },
    {
     "name": "N2c: lists, lookups, speed, MCP tools (#24, REDnode 0.95.0 to 0.95.3, World nodes test 0.4.1)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN38",
     "note": "Passed 2026-12-13 on the dev PC (game 2.51), all 7 steps, and its follow-up the same day on 0.95.3: the first pick after a load 79 ms (was 2.4 s: boxes now worked out ahead, and S24's per-class diagnostic left out), an alias such as #q001_door_v_flat found through the game's ResolveNodeRef, MCP reads without asking and changes asking first. REDnode docs/world.md, \"N2c test: results\""
    },
    {
     "name": "N2b: scene removals (#51 step 2, REDnode 0.94.1, World nodes test 0.3.0)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN37",
     "note": "Passed 2026-12-13 on the dev PC (game 2.51) with two dumpsters: hidden at load, back at unload, still hidden after a fast travel, pending when loaded from far away and hidden on arrival, back when the app stopped. 0.94.1 also hides a node's render proxy; a piece of cardboard stayed, likely drawn twice by another node. REDnode docs/world.md, \"N2b test: results\""
    },
    {
     "name": "N2a: entities and the type filter (#24, REDnode 0.93.3, World nodes test 0.2.0)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN36",
     "note": "Passed 2026-12-13 on the dev PC (game 2.51), the registry's first run there (1,242 sectors, no bad ones): a street lamp and a bench picked, outlined, hidden, still hidden after a fast travel; a car and a person picked as entities, outlined and hidden; decals left out; kinds listed. 0.93.1 to 0.93.3 fixed what the runs found (a sector's shared collision put first; the line passing through cars and people; an outline index written as 2.000000). REDnode docs/world.md, \"N2a test: results\""
    },
    {
     "name": "world.speak: a made line spoken by a spawned person (#69, REDnode 0.92.4, Speak spike 0.4.7)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN35",
     "note": "Passed 2026-12-13 on the dev PC (REDnode 0.93.0, which carries 0.92.4's world.speak, with Speak spike 0.4.7; the first run of the framework builds on SDK ccc12ca3): after the setup and a restart, Angie said and mouthed the made line both times. REDnode docs/world.md, the world.speak results"
    },
    {
     "name": "scenes.play and the matched clip (#69, REDnode 0.92.3)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN34",
     "note": "Passed 2026-12-12 on the dev PC (game 2.51, REDnode 0.92.3 with the frameworks' fork builds on SDK e40ca883, their first run, no fault): through EDGEquest's test 13 phase, since our s69 phase took no fact in that save (likely resumed inside an old scene). scenes.play answered at each scene's end and refused a missing person; REDcode's clip from V's take spoke with lips. The try-id spike: a swapped voice file plays its new audio; a mid-game registration needs a restart; a clip on a man's head rig plays on Angie. REDnode docs/world.md, the TR1 results"
    },
    {
     "name": "#69 round 3: a scene of our own (Speak spike 0.4.0)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN32",
     "note": "Passed 2026-12-12 on the dev PC (game 2.51, REDnode 0.92.2, Speak spike 0.4.2): REDnode's Angie, found by the scene's tag, says a line with voice, lips and subtitle while a written workspot keeps her body. Also proven: a scene swapped in live is read again; a set written through REDbridge plays; a scene ends after its line and gives her back (S1) and plays again; and P-line, REDcode's first made lip clip (REDcode #51) on V's line from EDGEquest_Q2, with voice, subtitle and lips. A line needs its string id registered (voice-over and subtitle maps), or it shows only the speaker's name. Requests: EDGEquest #12, EDGEdirector #4, REDcode #51. REDnode docs/world.md, \"#69 round 3: passed\""
    },
    {
     "name": "#69: faces by spawn route (Speak spike 0.4.0)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN33",
     "note": "Ran 2026-12-11, answered: every route opened her mouth, and so did the game's own women; the cause was REDcode's LS2 archive (edgefab_ls2_shapes) replacing the women's face graph. With it out (2026-12-12) R1 reads jaw 0 degrees. REDnode docs/world.md, \"#69: faces by spawn route: results\""
    },
    {
     "name": "Esc ends only a pin drop (0.92.2)",
     "steps": 1,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RN31",
     "note": "Passed 2026-12-13 on REDnode 0.93.0: Esc ended Drop where I click and left the overlay open"
    },
    {
     "name": "#69 round 2: the lips (Speak spike 0.2.0)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN30",
     "note": "Ran 2026-12-11 on the dev PC (game 2.51, REDnode 0.92.1, Speak spike 0.2.0): subtitles work through the UI blackboard; no lips from the voice tag (inconclusive: the lip sync map keys voice tags by id), a workspot face event, or the face clip as a clip. Next: a static reading of the path a line outside a scene looks up lip sync under, for an ArchiveXL lipmap entry. REDnode docs/world.md, \"#69 round 2: results\""
    },
    {
     "name": "G3 Archive swaps on game 2.51 (0.92.1)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN29",
     "note": "Passed 2026-12-11 on the dev PC, all 6 steps: four swaps on game 2.51 through REDswap 1.1.0 (added, then replaced with the inventory open and closed), 82 to 91 ms, 0 faults; V and the inventory's preview showed each version at once, so 2.51 keeps no stale archive index for these swaps. REDnode docs/testing.md, \"G3: results\""
    },
    {
     "name": "G2 REDnode on game 2.51 (0.92.0)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN28",
     "note": "Passed 2026-12-11 on the dev PC, all 10 steps, with the owner's 2.51 fork frameworks: RED4ext loaded REDnode 0.92.0 and REDswap; no fault or missing pattern; bones, ink, quests, TweakDB, spawns, sound, the Sound Tracer and pins work; the swap and the world node registry refuse with their reasons. The first start failed on a stale r6/cache/modded copy of 2.5's scripts and TweakDB, replaced by the owner. docs/testing.md, \"G2: results\""
    },
    {
     "name": "Get REDagent in the Mod Manager (0.91.0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN27",
     "note": "Passed 2026-12-11 on the dev PC, REDnode 0.92.0 on game 2.51, all 9 steps (the owner). REDnode docs/testing.md, \"Get REDagent in the Mod Manager (0.91.0)\""
    },
    {
     "name": "A person speaks a line (#69, Speak spike 0.1.0)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN26",
     "note": "Ran to the end 2026-12-11 on the dev PC (game 2.51, REDnode 0.92.1, Speak spike 0.1.1); the spike's questions are answered, not every look was a yes: a spawned person's own voiced line plays from her, through a clip change and a walk, and stops part way; no lip sync, no subtitles, and a start part way in plays from the beginning. 0.1.0 wrote the workspot for the male rig (fixed in 0.1.1); the bark control cannot work on Angie (no voice tag). Lips need a second round. REDnode docs/world.md, \"#69 test: first run\""
    },
    {
     "name": "Drop where I click (Pins window), REDnode 0.90.0",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN25",
     "note": "Passed 2026-12-11 on the dev PC (REDnode 0.92.1, game 2.51), all 8 steps. The owner's observation, Esc closing the overlay too, is built into 0.92.2 (Esc ends only the drop); its retest is RN31. REDnode docs/world.md, \"Drop where I click: results\""
    },
    {
     "name": "Input spike (#57 step 3), REDnode 0.89.0",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "ref": "RN24",
     "note": "Ran to the end 2026-12-11 on the dev PC (game 2.51, REDnode 0.92.1); the spike's questions are answered: raw input posted to the game's window works (steps 2 to 7), also with the game not in front; the buffer and message routes do nothing (the game never calls GetRawInputBuffer and takes no gameplay keys from window messages). REDnode docs/game-tests.md, \"Step 3 spike: results\""
    },
    {
     "name": "A window on a surface (#67, R67-1), REDnode 0.87.0",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-05 (REDnode 0.87.1, Surface spike 0.1.2, dev PC): the page follows the pistol and holds its place on a suitcase with F10 closed, about 15 us a frame; steps 7 to 9 passed in the first run. Drawn by the overlay (route C): nothing in the game covers it. docs/overlay.md, \"R67-1 retest: results\"."
    },
    {
     "name": "A move that holds (#50), Scene spike 0.2.0",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-06 (REDnode 0.87.1, dev PC, all 8 steps): the AI's own teleport (AITeleportCommand) holds with no wait and the hold kept, in under 200 ms; the respawn holds too (about 0.7 s out of the world); the game's teleport and world.move do not. Next, to agree with the owner: world.move on a person through the AI's teleport, for EDGEdirector's Adjust. docs/world.md, \"A move that holds: results\"."
    },
    {
     "name": "world.move on a person (#50), REDnode 0.88.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-07 (dev PC, run twice): every move held at the aim, turned, the workspot played again on the last entry. A stand that waved came from AnimProbeD.archive (the owner's REDcode animation probe) replacing the game's male standing set, not REDnode. docs/world.md, \"world.move on a person: results\"",
     "ref": "RN21"
    },
    {
     "name": "Test sessions (#57 step 2), REDnode 0.86.0",
     "steps": 9,
     "status": "passed",
     "ranBy": "Claude, with the owner in game",
     "note": "Passed on 2026-12-07, all 9 steps (dev PC, REDnode 0.88.0, Claude Code driving through MCP, the owner playing): refused with no session, Allow, the launcher's TEST line counting calls, teleport, api_call and a save load with no ask, End, a direct call asking again, Deny, the Tools Manager marking the calls. docs/game-tests.md, \"Step 2 test: results\"",
     "ref": "RN18"
    },
    {
     "name": "Edit in a title bar, REDnode 0.85.0, Mod Editor 0.3.1",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-07, all 7 steps (dev PC, REDnode 0.88.0, Mod Editor 0.3.1, by the owner). docs/mod-editor.md, \"Edit in a title bar: results\"",
     "ref": "RN19"
    },
    {
     "name": "Save Manager: SM1, REDnode 0.84.0, pack 0.1.2",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/save-manager.md, 'SM1 test' (make a throwaway manual save first: step 8 deletes it). Mock game passed on the dev and packaged host (2026-12-01, by Claude: 34 checks of saving and deleting, 23 of the page). Passed in game 2026-12-01 on the dev PC, all 11 steps, with 0.1.1 (dragging with pointer events) and 0.1.2 (the library picker) built during the run"
    },
    {
     "name": "Mod Editor: ME3 completion and hover help, pack 0.3.0",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/mod-editor.md, 'ME3 test'. Plain Node passed (23 checks) and the mock game passed on the dev and packaged host (11 checks each), 2026-12-01, by Claude. Passed in game 2026-12-01 on the laptop, all 8 steps"
    },
    {
     "name": "The Console's Running line, REDnode 0.83.1",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, 'The Console's Running line (0.83.1)'. Mock game passed (2026-12-01, by Claude, 3 new checks). Asked for by the owner after #63's step 6 took 15 s with no sign of running. Passed in game 2026-12-01 on the laptop, all 3 steps"
    },
    {
     "name": "Mod Editor: ME2 API Docs, pack 0.2.1",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/mod-editor.md, 'ME2 test'. Passed 2026-12-01 on the Windows laptop, all 8 steps with F1; step 7 found an enum listed as methods named undefined, fixed in 0.2.1 and retested"
    },
    {
     "name": "Saves and loading (#57, 57b), REDnode 0.83.0 to 0.83.4",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/game-tests.md, '57b test: first run' (2026-12-01, Windows laptop; steps 6 and 7 by the laptop's own Claude Code session). Every load completed, but at step 4 a load at the title screen reached with Exit to Main Menu showed an undrawn loading screen and the player ended the game. 0.83.3's retest failed too (loaded from the opening press-Space screen, before the main menu exists). REDnode 0.83.4 loads outside a game only through the main menu's own controller, kept by the plugin, and refuses on the opening screen; its 4-step retest passed 2026-12-01: 57b is done"
    },
    {
     "name": "Places by name (#63), REDnode 0.82.0 to 0.83.2",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/world.md, '#63 test'. Passed 2026-12-01 on the Windows laptop (steps 1 to 5 by its own Claude Code session): step 4 first gave the pins' place (the game's transform was never read), fixed in 0.83.2 and retested; #63 closed"
    },
    {
     "name": "Fewer processes under Proton, REDnode 0.81.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/linux.md, 'Fewer processes: test' and 'Fewer processes: results'. Outside the game passed (2026-11-30, by Claude, 17 checks). 2026-11-30, dev PC: step 6 (Windows start) passed. 2026-11-30, Linux laptop under Proton: steps 1 to 5 passed; one shared mod process for the three mods, 4 Electron processes and 2.6 GB (PSS) against 16 and 8.7 GB on 0.75.0, overlay 0.10 ms a frame. Every test of 0.81.0 has passed: it meets the release gate"
    },
    {
     "name": "Get REDbridge after the Proton merge (#66), REDnode main",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, 'Get REDbridge after the Proton merge (#66)'. Outside the game passed (2026-11-29, by Claude, 12 checks). On Windows in the game: passed 2026-11-30 on the laptop with 0.80.0 (REDbridge 0.21.0, .NET for the Windows user). Under Proton: passed 2026-11-30 on the Linux laptop with 0.80.0 and REDbridge 0.22.0 (the self-contained zip, its SHA-256 matched, unpacked by REDnode's own zip reader, ready with .NET 10 inside it)"
    },
    {
     "name": "The Console: resizable, and its question before closing, REDnode 0.79.0",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, 'The Console: resizable, and its question before closing (0.79.0)'. Passed 2026-11-30 on the laptop with REDnode 0.80.0, all 5 steps"
    },
    {
     "name": "Solo's end and window places (#65, #64), REDnode 0.79.0",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, 'Solo's end and window places (#65, #64; 0.79.0)'. Steps 1 to 4 passed 2026-11-30 on the laptop with 0.80.0 (step 4 by a laptop Claude Code session; its findings fixed in 0.80.1: every page lists panels and drawn). Step 5 (optional, EDGEbuilder) to run on the dev PC. #64 closed; #65 open for step 5. 2026-11-30, dev PC, 0.81.0: step 5 (EDGEbuilder) passed, so every step has; #65 closed"
    },
    {
     "name": "The launcher closes, the Mod Manager's search, REDnode 0.77.0",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, 'The launcher closes, the Mod Manager's search (0.77.0)'. Asked for by the owner 2026-11-28: a click on a package's name closes the launcher and clears its filter; a package switched on from the launcher or the Mod Manager takes the keyboard when its window opens; the Mod Manager's search box has it at start. Built and pushed, not packaged or deployed Passed 2026-11-30 on the laptop with REDnode 0.80.0, all 5 steps"
    },
    {
     "name": "Bones (#62), REDnode 0.76.0 and 0.76.1",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/world.md, 'Bones test' and its retest. 0.76.0 read the rigs' bind pose (fixed); 0.76.1 passed in game 2026-11-26, all six steps (the live pose, about 70 ms a read; helpers keep their bind pose past about 20 m; step 5, MCP world_bones, from a new Claude Code session). REDcode matched 116 helpers at a median 1.6 mm. #62 closed"
    },
    {
     "name": "Load modded saves without the mod check, REDnode 0.75.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/overlay.md, 'Load modded saves: test'. Built and deployed 2026-11-26; compiles with 0 errors beside Codeware and Remove Mods Menu, and with the game's scc.exe; passed in game 2026-11-26, all six steps"
    },
    {
     "name": "Scene format 3 read (#51 step 1), REDnode 0.74.0",
     "steps": 3,
     "status": "passed",
     "ranBy": "Claude, with the owner in game",
     "note": "docs/world.md, 'Scene format 3: test'. Plain Node check 9 passed; the WL mock check still passes (25); passed in game 2026-11-26 (0.75.0, all three steps, Claude driving MCP)"
    },
    {
     "name": "Saves spike (#57 step 1), REDnode 0.74.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/game-tests.md, 'Saves spike: test'. Run 2026-11-26 (0.74.0, Saves spike 0.1.1): steps 1 to 4 pass (940 saves listed in 11 ms at the main menu, every name matches a folder, LoadSavedGame loads the save picked from the main menu in 3.7 s and from a game in 5.0 s); step 5 found that LoadLastCheckpoint does nothing at the main menu for a modded save (the game's Continue uses LoadModdedSave(0) then); step 6 passed (LoadLastCheckpoint(true) in a game, 3.6 s); all six steps passed 2026-11-26"
    },
    {
     "name": "The scene spike (SC1), Scene spike 0.1.2 on REDnode 0.80.0",
     "steps": 17,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/world.md, 'SC1 test'. 2026-11-27: steps 1 to 6 and 9 (the walk works since 0.76.2; nothing moves a person during a workspot). 2026-11-30: 7, 8, 10 to 14 and 16 ran: the cutscene copy of V spawns with no crash, looks like V, wears V's clothes and plays clips through a device; a plain person is directed with a brief T pose at each clip change; the game's crowd people stop but do not visibly play; a walk waits while a workspot runs; No_Impostor is a headless body. Then the same day 9b: the move did not hold (out of the workspot, world.move answered true but he stayed 1 m off and back in the workspot in place, with a T pose); 15: the copy reaches the pin but slides (its root runs the paperdoll graph, no locomotion). 17 passed (reported 2026-12-01). Every step has a result; done at the owner's word on 2026-12-01, the follow-ups (a move between workspots, a copy of V that walks) left for later"
    },
    {
     "name": "Fight events (#61), REDnode 0.73.0 and 0.73.1",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 (dev PC): steps 1 to 8 on 0.73.0, step 9 on 0.73.1 (no 'V left combat' after a load). A Northside fight downed four Maelstrom (3 killed, 1 defeated), all credited to V; quickhacks credited to V; killed false is the game's defeated state. Chooms! logged the fight and its C3 step 12 passed. #61 closed"
    },
    {
     "name": "agent.ask options (#54), REDnode 0.73.0 with REDagent 0.4.6",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 (dev PC, REDnode 0.73.0, REDagent 0.4.6), all 6 steps; REDagent's record: Sonnet with tools $0.088, Haiku no tools $0.00014, Opus with tools $0.265; #54 closed"
    },
    {
     "name": "Providers of a role (#58), REDnode 0.71.0",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 (dev PC, 0.73.0), all 5 steps (step 4 in a second run); #58 closed"
    },
    {
     "name": "A person on the ground, a ray, pick groups (#59, #60), REDnode 0.71.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-25 (dev PC, 0.72.0), all 6 steps: no T pose at step 4's start; step 6 on a baked floor, Static passed through it and Dynamic stopped at V's feet. #59 closed; #60 waits for EDGEbuilder's Pick"
    },
    {
     "name": "Tooltips on ui controls (#55), REDnode 0.70.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-23 (dev PC), all 6 steps; #55 closed"
    },
    {
     "name": "V as an actor (#47), REDnode 0.70.0",
     "steps": 17,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Holds up nothing: the spike is over; the copy of V went to SC1 and the call (#47, 0.78.0, below). Run 2026-11-23 with spike 0.2.1: the real V plays the game's player workspots in first person; NPC clips give a T pose; Spawn the copy (the photo mode puppet as a plain entity) crashed the game, so steps 9 to 11 and 16 were not run. The spike is not in the player zip",
     "waits": "nothing"
    },
    {
     "name": "V as an actor: the call (#47), REDnode 0.78.0",
     "steps": 14,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Waits on REDcode: the 0.78.1 retest passed on 2026-11-30 (docs/world.md, \"V as an actor: retest (0.78.1)\"); only step 15 is left, and it runs in REDcode's hand tests. docs/world.md, 'V as an actor: test results (0.78.0)'. Run 2026-11-29: steps 1 to 8 and 12 to 14 passed; the spawned camera with V's third-person body gives a third-person view (it can become a call). The tier read said 1 at every tier (wrong blackboard entry) and a mod's stop removed the device before V was given back: both fixed in 0.78.1, retest below. Step 15 runs in REDcode's hand tests",
     "waits": "other"
    },
    {
     "name": "V as an actor: retest (#47), REDnode 0.78.1",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/world.md, 'V as an actor: retest (0.78.1)'. Passed 2026-11-30 on the laptop with REDnode 0.80.0, all 6 steps: the tier read follows tiers 2 to 5, tier 3 holds V while the player looks round, tiers 4 and 5 only shift the first-person view, and V is given back before the device goes"
    },
    {
     "name": "The WL build, REDnode 0.70.0",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-23 (dev PC), all 8 steps, Claude driving the calls; #49 closed"
    },
    {
     "name": "Hide on a click in the game, REDnode 0.69.0",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-21, dev PC, 0.69.0, all six steps"
    },
    {
     "name": "Versions in title bars, REDnode 0.68.2",
     "steps": 5,
     "status": "passed",
     "ranBy": null,
     "note": "2026-11-19, laptop, 0.68.2"
    },
    {
     "name": "The Mod log resizable, REDnode 0.68.1",
     "steps": 4,
     "status": "passed",
     "ranBy": null,
     "note": "2026-11-19, laptop, 0.68.2"
    },
    {
     "name": "The dropdown, REDnode 0.68.0",
     "steps": 9,
     "status": "passed",
     "ranBy": null,
     "note": "2026-11-18, dev PC, all steps"
    },
    {
     "name": "App keys, REDnode 0.67.0",
     "steps": 9,
     "status": "passed",
     "ranBy": null,
     "note": "2026-11-18 on 0.67.1 (0.67.0 failed step 4)"
    },
    {
     "name": "Weather (#46), REDnode 0.66.10",
     "steps": 10,
     "status": "passed",
     "ranBy": null,
     "note": "2026-11-18: 0.67.0 all but step 9; 0.67.2's retest of giving it back passed"
    },
    {
     "name": "Update REDbridge while it runs (W3 retest)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Fixed in 0.67.0; passed its retest on 2026-11-18 with REDbridge 0.14.0 running"
    },
    {
     "name": "A written workspot: the call (#46), 0.66.9",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-16"
    },
    {
     "name": "A2 animations on a spawned person (#39), 0.66.8",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "Steps 1 to 8 passed 2026-11-16; step 9, the MCP route, passed 2026-11-18"
    },
    {
     "name": "S24 world node registry (#24), 0.66.7",
     "steps": 11,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Holds up nothing: the street lamp, the only step left, is part of N2 (planned). Passed except the street lamp (an entity node), moved to N2 by the owner on 2026-11-18",
     "waits": "nothing"
    },
    {
     "name": "Calls from mods (#22), 0.66.7",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-15"
    },
    {
     "name": "The controller (0.65.1)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-15, Xbox pad"
    },
    {
     "name": "The pause menu and the launcher's filter, REDnode 0.67.2",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-18: 0.67.2 failed step 6 (every other open), 0.67.3 passed; the filter passed on 0.67.2"
    },
    {
     "name": "world.jumpWorkspot answering false outside a workspot",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-18"
    },
    {
     "name": "The cursor in a windowed game (#56), 0.70.0",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-23 (dev PC), all 7 steps; #56 closed"
    },
    {
     "name": "Maps: Hong Kong on the game's map (MP1)",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-28 (dev PC): Hong Kong's meshes show on the game's map with its own materials, camera as Night City's, no flicker, no hitch; the flat pink building material is too bright. docs/maps.md, \"MP1 test: first run\""
    },
    {
     "name": "Maps: Hong Kong on a screen of its own (MP5)",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-28 (dev PC), all 8 steps: the hub's HONG KONG button opens the map on Hong Kong; Night City's map unchanged. docs/maps.md, \"MP5 test: results\""
    },
    {
     "name": "Maps: districts on the Hong Kong map (MD1)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-28 (dev PC), all 6 steps, with the owner's five districts as four-sided shapes. docs/maps.md, \"MD1 test: results\""
    },
    {
     "name": "Maps: district shapes from the Blender scene (MD2)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Looked at in game 2026-11-28 (dev PC): the five irregular outlines look good. docs/maps.md, \"MD2\""
    },
    {
     "name": "Maps: district icons on the Hong Kong map (MD3)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed: the drawn badges showed at a sensible size on the outlines and beside the name on 2026-11-29 (hong-kong-map-15); the owner called it passed on 2026-12-06. docs/maps.md, \"MD3\" and \"MS1 e and f: fourth run\""
    },
    {
     "name": "Maps: pins on the Hong Kong map (MN1)",
     "steps": 8,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Owner item (RN20). 2026-11-28: the first build crashed at the screen's opening (fixed: pins told apart by id); the second passed, with one fault, Night City's hidden pins still giving tooltips. The third build (that fault, and the GPS lines hidden) is deployed (hong-kong-map-8); two checks left. docs/maps.md, \"MN1 test: second run\"",
     "waits": "owner",
     "ref": "RN20"
    },
    {
     "name": "Maps: a place V can stand in Hong Kong (MS1 a to c)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-28 (dev PC, app 0.2.1, fourth run): V walks at street level in a full-size Hong Kong 12 km west of Night City, on ground that follows the terrain in 100 m steps; the buildings are the right size. docs/maps.md, \"MS1 a to c: fourth run, passed\""
    },
    {
     "name": "Maps: the map at the city's place, and a way in (MS1 e and f)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-02 (hong-kong-map-17, hong-kong-roads-3): no hub flash on travelling in, Hong Kong's map opens on the Star Ferry Pier zoomed out (V in Night City) and on V's marker (V in Hong Kong), Night City's map opens on the city's middle with V in Hong Kong, a Night City fast travel pin takes V back, and footsteps sound right on the road, sidewalks and ground. Earlier: Third run 2026-11-29 (hong-kong-map-12, Map place spike 0.4.0): every step passed but the arrival. The map opens on the city, a click on Star Ferry Pier takes V in, V's marker and the weather behave. Fault: V arrived in haze, unable to move, until the hub menu was opened and closed (the hub left half open, likely). Fourth run the same day (hong-kong-map-15): the arrival is fixed and the district badges pass. Left: the hub still shows for a moment before the teleport, both maps open on the wrong place with V in Hong Kong, and the map gives no way back to Night City. On hong-kong-map-16 (2026-12-02) the owner saw no hub flash on travelling in. hong-kong-map-17 and hong-kong-roads-3, deployed the same day, open the map on the Star Ferry Pier zoomed out and give the road and ground asphalt and concrete surfaces for footsteps; five checks await the owner (docs/maps.md, \"Surfaces, and the map's opening\"). docs/maps.md, \"MS1 e and f: fourth run\""
    },
    {
     "name": "Maps: one bended road in a Hong Kong sector (road spike R2)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed with findings on 2026-12-02 (dev PC, steps 1 to 6): a mod's sector holds one of the game's bended road nodes, and 123 m of a Night City road template shows and bends as laid out. V stands about 0.3 m under the road's surface (the road has no collision yet) and fell through at a sidewalk (cause unverified). Next for roads: collision. docs/maps.md, \"R2 test: results\""
    },
    {
     "name": "Maps: real streets round the pier, filled automatically (road fill spike F1)",
     "steps": 6,
     "status": "failed",
     "ranBy": "script",
     "note": "Second run 2026-12-29 by EDGEweb's run on the second build (REDnode 0.105.3): steps 1, 2, 3 and 6 as expected (Salisbury and Canton Roads unbroken, lane lines through every join, 68 to 74 fps); step 4 not as expected where a road meets another's end (about 7.5 m open, a fill.mjs fault); step 5 heights at junctions (68 of 103 ends over 1 m off, a 4.3 m step): the street-level ground question, the owner's decision (RN57). docs/maps.md, 'F1: second run'. Owner item (RN20). First run 2026-12-02 on hong-kong-roads-4 failed at step 2: a road under V on Salisbury Road, but further on the pieces break apart, do not line up, and a few float aside. That build wrote one road node per run (54) where the game's sectors hold one for every piece (likely cause, unverified). The second build, every piece in one node, is deployed since 2026-12-04 as hong-kong-roads-5, awaiting the owner's run of all 6 steps. Built 2026-12-02: 54 runs of real Tsim Sha Tsui streets within 600 m of the pier (5.9 km, 487 pieces) from OpenStreetMap lines, a road template picked by lanes, roadways without sidewalks (Night City's are too wide), junctions as gaps, 2,956 collision boxes. Known before the run: the scene's terrain is not street level (its heights take in roofs), so roads climb and sit in and out of the ground; a street-level ground is next. docs/maps.md, \"F1 test\"",
     "waits": "nothing",
     "ref": "RN20"
    },
    {
     "name": "Maps: the road's collision (road spike R3)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-12-02 (dev PC, hong-kong-roads-2): V steps up the kerb, the road and sidewalks are solid through the turn, V drops off the edges, bullets hit. So turned box colliders work and a sector may place an unseen solid. Seen: a pink wall at the turn's end that V walks through (likely a map mesh, unverified). Raised by the owner: footstep sounds follow the collider's physical material; a build with asphalt and concrete is packed, not deployed. docs/maps.md, \"R3 test: results\""
    },
    {
     "name": "Mod Editor: ME1, REDnode 0.80.0",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/mod-editor.md, 'ME1 test'. Passed 2026-11-30 on the laptop with REDnode 0.80.0 and Mod Editor 0.1.0, all 9 steps"
    },
    {
     "name": "A key a package hears while you play (#77, ui.hotkey), Hotkey test 0.1.0",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN51",
     "note": "Passed 2026-12-27 by the owner, all 8 steps (step 8 after a restart, on 0.105.1); #77 closed. docs/overlay.md, 'A key a package hears while you play: results'"
    },
    {
     "name": "Clicks on a surface (#78, world.surface input: true), Surface spike 0.2.0",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN51",
     "note": "Passed 2026-12-27 by the owner, all 8 steps; #78 closed (step 6 done with the suitcase: the gun stays in the middle of the screen). Built 2026-12-26 in REDnode 0.104.0 (9761ae2), deployed with #77 on 2026-12-27. Unit tests REDnode_surface_tests and REDnode_tests (the routing). docs/overlay.md, 'Clicks on a surface: test'"
    },
    {
     "name": "Semi-native apps, spike S1: a copy of the game's own cursor, Cursor spike 0.1.0",
     "steps": 9,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN52",
     "note": "Passed 2026-12-27 by the owner, all 9 steps (REDnode 0.105.0): the copy sits on the game's cursor (scale 0.5, no offset) and keeps up; contexts Default, Hover, Show, Hide, HoldToComplete; hiding the game's cursor works. Found: a small drift near the corners, where the game bends its menus (round 2, S1b). docs/semi-native.md, 'S1 test: results'"
    },
    {
     "name": "A package stopped mid-line (#79): its speakers kept until the scene ends",
     "steps": 1,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN54",
     "note": "Passed 2026-12-28 on EDGEweb's run at the owner's word (EDGEdirector's K11, REDnode 0.105.3): the window closed about 4 s into Judy's line; the other person went at once, the speaker kept until her line ended (host log: kept, removed after 5.9 s), no crash, a new play speaks again. #79 closed. Built 2026-12-28 in REDnode 0.105.2 (7371edf) from EDGEdirector's #79 (a crash when its app closed 2.5 s into a scenes.play line), deployed 2026-12-28 in REDnode 0.105.3 (rednode-18 through EDGEdeck), on the Current Tests page. Mock check scratchpad s79m/run.sh (6). docs/world.md, 'A package stopped mid-line (#79)'. Not in 0.105.1, which is released from the build tested before it.",
     "ranBy": "script"
    },
    {
     "name": "A test session that lets tools call mods; a tool's request answered 408 when nobody answers",
     "steps": 6,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN56",
     "note": "Passed 2026-12-29: the four steps left on REDnode 0.106.3 by EDGEweb's run with the owner at the game (the window whole and draggable at 4K, Look alone, the refused pin, the late Allow), the rest earlier the same day. RN55's last steps with it. Found: the TEST line cut off after the assistant's name (next build). Folded into RN56 on 2026-12-29 (its late Allow is RN56's last step; its other steps passed on EDGEweb's runs). EDGEweb's run 2026-12-29 (0.105.3, EDGEdirector 0.0.82): steps 4, 5 and step 6 up to the Allow as expected. Left for the owner: steps 1 to 3 and step 6's Allow; with 0.106.0 they fold into RN56. Built 2026-12-28 in REDnode 0.105.3 (cb3f785) from EDGEweb's EDGEdirector sitting, the owner's choice: the Test session window's switch (off by default) lets the editor channel's service calls through for the session; a request stays 15 minutes, an unanswered call is 408 with answered: false. Deployed 2026-12-28 through EDGEdeck (rednode-18), on the Current Tests page. Mock check scratchpad t1053/run.sh (15, dev and packaged host). docs/game-tests.md, 'A test session that lets tools call mods: test'.",
     "ranBy": "script"
    },
    {
     "name": "A test session's boxes: an assistant uses REDnode's own windows by the boxes the player ticks",
     "steps": 4,
     "status": "passed",
     "waits": "nothing",
     "ref": "RN56",
     "note": "Passed 2026-12-29: the four steps left on REDnode 0.106.3 by EDGEweb's run with the owner at the game (the window whole and draggable at 4K, Look alone, the refused pin, the late Allow), the rest earlier the same day. RN55's last steps with it. Found: the TEST line cut off after the assistant's name (next build). EDGEweb's run 2026-12-29 on 0.106.1: steps 1, 3, 5 to 10 as expected; 2 not as expected (mended in 0.106.2), 4 unsure (needs Look alone), 11 the owner's. Narrowed to 4 steps: deploy 0.106.2 with the game closed, then one session with Look alone (old 2, 3, 4) and the late Allow (old 11). 2026-12-29 on 0.106.1: step 2 not as expected (the owner at 4K: the window too tall, its bottom below the screen, not draggable); the boxes themselves work. Fixed in REDnode 0.106.2 (8f158f4: two columns, Allow and Deny always in view, draggable), now in 0.106.3 (e99eea4, also world.speak's slot check), in EDGEdeck as rednode-22, not deployed. 11 steps since 2026-12-29: RN55's steps left (the tools box, the late Allow) folded in. Built 2026-12-28 in REDnode 0.106.0 (abaa92e), now 0.106.1 (dce89b8: sound_trace, the Editor request window's name, input fixes) with REDagent 0.4.8 (42fbe80), from EDGEweb's ask and the owner's six boxes (look, mods, code, saves, agent, tools; a $2.00 REDagent cap counted by REDnode). Two reviews before commit, their findings fixed. In EDGEdeck's library as rednode-20 (0.106.1) and redagent; deployed 2026-12-29 11:56 (rednode-20, the owner's yes); REDagent 0.4.8 deployed with EDGEweb's whole deploy at 12:06. Mock check scratchpad t106/run.sh (28, dev and packaged host). docs/game-tests.md, 'A test session's boxes: test'.",
     "ranBy": "script"
    },
    {
     "name": "Save Manager 0.1.3: the test session's guards",
     "steps": 7,
     "status": "not run",
     "waits": "owner",
     "ref": "RN58",
     "note": "Save Manager 0.1.3 (test, 3710247) in the game since 2026-12-29 with REDnode 0.106.3. Steps 1 to 5 change nothing (EDGEweb drives them in a session the owner allows with Look only); 6 makes and 7 deletes a save, each by the owner's word. docs/save-manager.md, 'Save Manager 0.1.3: the test session's guards'. The release's last gate."
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "other",
     "what": "REDnode 0.97.0 released for game 2.51 on 2026-12-14 (run 49277179149: GitHub v0.97.0 with eight zips; Nexus REDnode 0.97.0, REDswap 1.1.2, Mod Editor for REDnode 0.3.1), on RED4ext 1.32.0 with the frameworks' 2.51 betas, the owner's choice that day. Built on the SDK fork (ccc12ca3, wopss/RED4ext.SDK #241 and #246); when those merge, rebuild on the official SDK and a small release. Still off on 2.51: sound archive swaps and the weather calls, each needing more reading of 2.51's code",
     "since": "2026-12-08"
    },
    {
     "who": "owner",
     "what": "Talk through semi-native apps before its first spike starts",
     "ref": "docs/semi-native.md"
    }
   ],
   "ownerActions": [
    {
     "ref": "RN14",
     "what": "Upload three screenshots to Save Manager for REDnode's Nexus page (39757, Images tab) and give Claude their links, or say to release without them: All saves as large icons, a folder in Details sorted by a column, and Save here's name dialog. The description has placeholders for them (packs/save-manager/nexus/README.md)",
     "since": "2026-12-01",
     "done": "2026-12-01",
     "outcome": "The owner uploaded three screenshots and a video to the page; pulled before the release run"
    },
    {
     "ref": "RN15",
     "what": "Say go for the release run: REDnode 0.84.0 with Mod Editor for REDnode 0.3.0 and Save Manager for REDnode 0.1.2 (first release, Nexus 39757), GitHub release and Nexus",
     "since": "2026-12-01",
     "done": "2026-12-01",
     "outcome": "Released 2026-12-01 (run 46712783956): REDnode 0.84.0, Mod Editor 0.3.0, Save Manager 0.1.2 (its first file; the owner publishes the page)"
    },
    {
     "ref": "RN1",
     "what": "Agree the order after the WL build (Console resizing, N2 and others are asked for, not built)",
     "since": "2026-11-18",
     "done": "2026-11-23",
     "outcome": "Agreed: the order REDnode's session proposed on 2026-11-23, 0.70.0's in-game tests first"
    },
    {
     "ref": "RN2",
     "what": "Remove packs/admin-tools/apps from the dev PC's development folders when convenient (Admin Tools 0.2.0 is released)",
     "since": "2026-11-18",
     "done": "2026-11-23",
     "outcome": "Removed from the overlay's settings by the EDGEweb session at the owner's request. The installed Admin Tools on the dev PC is older than 0.2.0 (Task Manager 0.1.0, Tools Manager 0.1.1): update it in EDGEdeck"
    },
    {
     "ref": "RN3",
     "what": "Run REDnode 0.70.0's four in-game tests in one session (deployed to the dev PC on 2026-11-23): the WL build, #47's spike, tooltips (#55), the windowed cursor (#56); Claude drives the WL test's calls",
     "since": "2026-11-23",
     "done": "2026-11-23",
     "outcome": "Run: WL, tooltips (#55) and the windowed cursor (#56) passed; #47's spike answered its question, its copy step crashed the game"
    },
    {
     "ref": "RN4",
     "what": "Decide whether REDnode 0.70.0 can be released: every test of it passed except #47's spike, partly run (its Spawn the copy crashes the game; the spike is not in the player zip). Recommended: release",
     "since": "2026-11-23",
     "done": "2026-11-25",
     "outcome": "Released: REDnode 0.70.0 on GitHub and Nexus (run 45621359741, from branch release/0.70.0)"
    },
    {
     "ref": "RN5",
     "what": "Place REDnode #58, #59 and #60 in the order. Recommended: #59 (a person put on the ground) inside SC1, the scene spike, which spawns people for workspots; #60 (pick groups) small, beside #51a; #58 (service.providers) after #54a",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "Build the requests now, ahead of the scene spike"
    },
    {
     "ref": "RN6",
     "what": "Retest step 9 of the fight events test (#61) on REDnode 0.73.1, deployed to the dev PC on 2026-11-25, with Chooms! C3's step 12 once EDGEmobile deploys it: load a save, and no 'V left combat' line should come. Steps 1 to 8 passed on 0.73.0 on 2026-11-25; #59, #60, #58 and #54 passed the same day",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "All passed: #59 and #60 on 0.72.0, #58, #54 and #61 on 0.73.0 and 0.73.1"
    },
    {
     "ref": "RN7",
     "what": "Place REDnode #61 in the order: combat and NPC-downed events for EDGEmobile's Chooms! (a short in-game spike first, to find which game handlers fire). Chooms! uses them only once they exist",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "Build next (the owner, through EDGEmobile): built in REDnode 0.73.0"
    },
    {
     "ref": "RN8",
     "what": "Release REDnode 0.73.1 and REDagent 0.4.6",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "REDnode 0.73.1 released (run 45723704456): GitHub v0.73.1 with five zips, Nexus 35419 (0.70.0 archived); the wiki brought up to 0.73.1. REDagent 0.4.6 released (run 45724406608): GitHub v0.4.6, Nexus 35670 (0.4.4 archived); its wiki pages brought up to it"
    },
    {
     "ref": "RN9",
     "what": "Deploy REDnode 0.74.0 (built on 2026-11-25) and run its two tests with the SC1 test: the Saves spike (from the main menu) and Scene format 3 (Claude drives it)",
     "since": "2026-11-25",
     "done": "2026-11-26",
     "outcome": "Deployed 0.74.0, then 0.75.0; the Saves spike, Scene format 3 and the new Load modded saves switch passed in game. SC1 still to run"
    },
    {
     "ref": "RN10",
     "what": "Run the Console test, 5 steps, in docs/testing.md 'The Console: resizable, and its question before closing (0.79.0)'. Deploy 0.79.0 or later first (Claude deploys it once the game is closed)",
     "since": "2026-11-30",
     "done": "2026-11-30",
     "outcome": "Passed on the laptop with REDnode 0.80.0, all 5 steps"
    },
    {
     "ref": "RN11",
     "what": "Run the solo's end and window places test (#65, #64), 5 steps, in docs/testing.md 'Solo's end and window places (#65, #64; 0.79.0)'; Claude drives step 4. Deploy 0.79.0 or later first (Claude deploys it once the game is closed)",
     "since": "2026-11-30",
     "done": "2026-11-30",
     "outcome": "Steps 1 to 4 passed on the laptop with 0.80.0 (#64 closed); step 5, EDGEbuilder's own case, left for the dev PC"
    },
    {
     "ref": "RN12",
     "what": "Run the Mod Editor's ME1 test, 9 steps, in docs/mod-editor.md 'ME1 test'. Deploy REDnode 0.80.0 and copy the pack's mod-editor app into the game first (Claude does both once the game is closed)",
     "since": "2026-11-30",
     "done": "2026-11-30",
     "outcome": "Passed on the laptop, all 9 steps (step 8 reworded to name the Mod Editor's own Debug button)"
    },
    {
     "ref": "RN13",
     "what": "Make the Nexus page for Mod Editor for REDnode (the new app pack, released with Proton Tools) and give Claude its mod id",
     "since": "2026-11-30",
     "done": "2026-11-30",
     "outcome": "Page 40125; pulled into packs/mod-editor/nexus with a description, README and brand images. Its three screenshots are still placeholders"
    },
    {
     "ref": "RN16",
     "what": "Look at the suitcase in Surface spike 0.1.2 (R67-1, #67): Follow A suitcase in front of V, Start, and say whether the suitcase shows with the page on its front. REDnode's part passed on 0.87.1 on 2026-12-05; this is the last check (docs/overlay.md, \"R67-1 retest: results\"). Holds up calling R67-1 done for EDGEphone (EDGEmobile #67)",
     "since": "2026-12-05",
     "done": "2026-12-05",
     "outcome": "R67-1 passed: two faults in the first run fixed in REDnode 0.87.1 (the page shows with F10 closed) and Surface spike 0.1.2 (a real suitcase); the retest and the suitcase passed the same day"
    },
    {
     "ref": "RN17",
     "what": "Run \"A move that holds\" (#50): 8 steps, REDnode docs/world.md, \"A move that holds: test\" (Scene spike 0.2.0 is in the dev PC's game). Holds up EDGEdirector's Adjust and REDnode's next release",
     "since": "2026-12-05",
     "done": "2026-12-06",
     "outcome": "Passed: the AI's teleport holds (no wait needed), the respawn is the fallback; the game's teleport and world.move do not"
    },
    {
     "ref": "RN18",
     "what": "Start the game for the test sessions test (#57 step 2): 9 steps, REDnode docs/game-tests.md, \"Step 2 test\". Claude drives it through MCP; you answer the Test session window when it shows. Holds up REDnode's next release",
     "since": "2026-12-05",
     "done": "2026-12-07"
    },
    {
     "ref": "RN19",
     "what": "Run \"Edit in a title bar\": 7 steps, REDnode docs/mod-editor.md, \"Edit in a title bar: test\" (REDnode 0.85.0 or later and Mod Editor 0.3.1 are in the dev PC's game). Holds up REDnode's next release with Mod Editor 0.3.1",
     "since": "2026-12-05",
     "done": "2026-12-07"
    },
    {
     "ref": "RN20",
     "what": "On Hong Kong's map, MN1's two checks left: no tooltip from Night City's hidden pins, no GPS lines (hong-kong-map-8). F1's road look is done: EDGEweb's run on 2026-12-29 (docs/maps.md, 'F1: second run'); its decision is RN57",
     "since": "2026-12-05"
    },
    {
     "ref": "RN21",
     "what": "Run \"world.move on a person\" (#50): 6 steps, REDnode docs/world.md, \"world.move on a person: test\" (REDnode 0.88.0 and Scene spike 0.2.1, deployed on the dev PC on 2026-12-07). Holds up EDGEdirector's Adjust and REDnode's next release",
     "since": "2026-12-06",
     "done": "2026-12-07"
    },
    {
     "ref": "RN22",
     "what": "Read the N2 plan (world node registry: #24 with #51 step 2 and #52) and answer its four questions: the order of N2a to N2e, when the registry starts, who may stream the world elsewhere, the MCP tools' asks. REDnode docs/world.md, \"N2: plan\" (https://edgemodders.github.io/REDnode/world.html). Holds up N2",
     "since": "2026-12-06",
     "done": "2026-12-07"
    },
    {
     "ref": "RN23",
     "what": "Say go in REDnode's chat for the 0.88.0 release with Mod Editor for REDnode 0.3.1 (every in-game test for it has passed: Edit in a title bar, test sessions, a window on a surface, world.move on a person). The Nexus account is fixed (2026-12-10); you chose that day to wait for the frameworks' support of game 2.51 before any release",
     "since": "2026-12-07",
     "done": "2026-12-14",
     "outcome": "Replaced by the 0.97.0 release (RN43): the owner chose on 2026-12-14 to release on RED4ext 1.32.0 with the frameworks' 2.51 betas"
    },
    {
     "ref": "RN24",
     "what": "Run the Input spike (#57 step 3): 10 steps, mostly looks (does V walk, turn, jump, fire; does the map open; with the game in front and not), REDnode docs/game-tests.md, \"Step 3 spike: test\". Claude deploys REDnode 0.89.0 and the Input spike app first, with your OK and the game closed. Holds up #57's input tool for REDcode's tests",
     "since": "2026-12-07",
     "done": "2026-12-11"
    },
    {
     "ref": "RN25",
     "what": "Run Drop where I click in the Pins window: 8 steps, two of them looks (does the yellow pin stay under the cursor, in the middle and near the screen's edge), REDnode docs/world.md, \"Drop where I click: test\". Claude deploys REDnode 0.90.0 first, with your OK and the game closed",
     "since": "2026-12-08",
     "done": "2026-12-11"
    },
    {
     "ref": "RN26",
     "what": "Run the Speak spike (#69, put first by you on 2026-12-08): 10 steps, mostly looks (does Angie say her own line with her lips moving, in a workspot, through a clip change and a walk), REDnode docs/world.md, \"#69: test\". Runnable now: REDnode 0.92.1 with REDswap 1.1.0 is in the game (archive swaps on 2.51 passed in G3), and the Speak spike app with it",
     "since": "2026-12-08",
     "done": "2026-12-11"
    },
    {
     "ref": "RN27",
     "what": "Once the frameworks support game 2.51, run Get REDagent in the Mod Manager (REDnode 0.91.0, your ask of 2026-12-11): 9 steps, two looks (REDagent listed greyed as NOT INSTALLED; Get REDagent installs it from GitHub into REDnode's own folder; the Ask mod offers the same button; Remove; a game folder copy wins). REDnode docs/testing.md, \"Get REDagent in the Mod Manager (0.91.0)\". Claude deploys REDnode first, with your OK and the game closed",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN28",
     "what": "Run G2 REDnode on game 2.51 on the dev PC: 10 steps, one look (do V's bone numbers change as V moves). REDnode 0.92.0 and REDswap were deployed on 2026-12-11 beside the 2.51 fork frameworks. REDnode docs/testing.md, \"G2 REDnode on game 2.51 (0.92.0)\"",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN29",
     "what": "Run G3 Archive swaps on game 2.51: REDnode 0.92.1 with REDswap 1.1.0 was deployed on 2026-12-11 (with REDagent 0.4.7: a close button and a resizable window). 6 steps, three looks (do V's test trousers change with each swap, and the inventory's preview too). Claude makes the swaps; save first, since these are the first swaps on 2.51. REDnode docs/testing.md, \"G3 Archive swaps on game 2.51 (0.92.1)\". Once it passes, RN26 (the Speak spike) can run",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN30",
     "what": "After RN24, say yes in REDnode's chat to copy Speak spike 0.2.0 into the game (a hot reload, no restart), then run #69 round 2, the lips: 7 steps, mostly looks (do Angie's lips move with her line after each of four tries: her voice tag, a workspot face event, the face clip as a clip; and does a subtitle show). REDnode docs/world.md, \"#69 round 2: test\"",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN31",
     "what": "REDnode 0.92.4 is deployed (2026-12-13): in the Pins window press Drop where I click and Esc: does only the yellow pin go, with the overlay left open, and does a second Esc close it as usual? REDnode docs/world.md, \"Drop where I click: results\" (Esc retest)",
     "since": "2026-12-11",
     "done": "2026-12-13"
    },
    {
     "ref": "RN35",
     "what": "In the game (REDnode 0.92.4 deployed 2026-12-13), Speak spike 0.4.7: load a save, press Speak setup (then restart), restart and load, then Write and swap, A1w and Speak: the made line, twice. Does Angie say \"Home. Something feels different.\" with lips each time? REDnode docs/world.md, the world.speak test",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN36",
     "what": "With the game closed, say go in REDnode's chat to deploy REDnode 0.93.2, then N2a's step 6 again: aim at a parked car, Pick (the \"it hit:\" line should say entity), Choose the hit entity, Outline, Hide, Show all hidden; then the same with a person. REDnode docs/world.md, \"N2a test\"",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN37",
     "what": "With the game closed, say go in REDnode's chat to deploy REDnode 0.94.0, then N2b's 6 steps with World nodes test 0.3.0: two objects added to a scene's removals, loaded (gone), unloaded (back), kept across a fast travel, loaded from far away (pending, gone on arrival), shown again when the app stops. REDnode docs/world.md, \"N2b test\"",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN38",
     "what": "With the game closed, say go in REDnode's chat to deploy REDnode 0.95.0, then N2c's 7 steps with World nodes test 0.4.0 (a pick's wait right after a load, Near, Look up by id and by #q001_door_v_flat at V's door, then Claude's MCP calls). REDnode docs/world.md, \"N2c test\"",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN39",
     "what": "N2d's step 2 on REDnode 0.96.1 (deployed): Stream 1 km ahead, wait 5 s, Nodes there (does it find nodes near the far point?), Stream back to V. REDnode docs/world.md, \"N2d test\"",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN40",
     "what": "With the game closed, say go in REDnode's chat to deploy REDnode 0.96.2, then: Stream 1 km ahead (does V stay standing?), walk a few steps, Nodes there, Stream back to V. REDnode docs/world.md, \"N2d: both places\"",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "RN41",
     "what": "REDnode 0.97.0 is deployed: at V's door, Look up #q001_door_v_flat, Hide, save, load, Show all hidden: does the working door open for V? REDnode docs/world.md, \"N2e test\" (5 steps).",
     "since": "2026-12-13",
     "done": "2026-12-14",
     "outcome": "Passed, all 5 steps: the door came back working and opened for V"
    },
    {
     "ref": "RN32",
     "what": "With the game closed, say go in REDnode's chat to install the scene spike's mod (zzz_rednode_s69.archive and its .xl in archive\\pc\\mod) and Speak spike 0.3.0, then run #69 round 3: 5 steps, mostly looks (does Angie say \"There you are.\" with her lips moving and a subtitle, in a scene of our own: one that spawns its own Angie, and one that finds the Angie REDnode spawned). REDnode docs/world.md, \"#69 round 3: test\"",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN33",
     "what": "Say go in REDnode's chat to install Speak spike 0.4.0 (an app copy, no restart needed), then run its section 8, Faces by spawn route: 7 steps, mostly looks (does Angie's mouth open after she appears, by each of four spawn routes). REDnode docs/world.md, \"#69: faces by spawn route: test\"",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RN34",
     "what": "With the game running, load the save from before the #69 tests, then run REDnode's scenes.play test in Speak spike 0.4.3 (Claude swaps in the scene first): 3 steps, one look (do Angie's lips follow V's take more closely), the rest read from the log. REDnode docs/world.md, \"scenes.play and the matched clip: test\"",
     "since": "2026-12-12",
     "done": "2026-12-12"
    },
    {
     "ref": "RN42",
     "what": "Run the Workspot spike (in the game since 2026-12-14): Write the variants, T pose round, Hold round, Freeze round, with a Look at each. REDnode docs/world.md, \"Workspot spike: test\" (5 steps)",
     "since": "2026-12-14",
     "done": "2026-12-15",
     "outcome": "Ran, all 5 steps; the Looks done by Claude with screenshots at the owner's word"
    },
    {
     "ref": "RN43",
     "what": "Run the release check on the official RED4ext 1.32.0 (4 steps on the Current Tests page, #RN43), then say go in REDnode's chat for the 0.97.0 release",
     "since": "2026-12-14",
     "done": "2026-12-14",
     "outcome": "Passed; the owner said go and REDnode 0.97.0 was released the same day (run 49277179149)"
    },
    {
     "ref": "RN44",
     "what": "Run \"V held while acting\" (REDnode 0.98.1 and V acting test 0.2.0 deployed 2026-12-14; 9 steps on the Current Tests page, #RN44)",
     "since": "2026-12-14",
     "done": "2026-12-15",
     "outcome": "Passed, all 9 steps"
    },
    {
     "ref": "RN45",
     "what": "Run \"Weather on game 2.51\" (REDnode 0.98.1 deployed 2026-12-14, Director spike 0.6.1; 5 steps on the Current Tests page, #RN45)",
     "since": "2026-12-14",
     "done": "2026-12-15",
     "outcome": "Passed, all 5 steps"
    },
    {
     "ref": "RN46",
     "what": "One sitting with Claude on REDnode 0.101.1 and REDswap 1.1.3 (deployed 2026-12-18): game_input, the weather follow-up, the workspot pause and archive swaps with the MCP server off (12 steps for you on the Current Tests page, #RN46; write \"ready\" in REDnode's chat with a save loaded)",
     "since": "2026-12-15",
     "done": "2026-12-21",
     "outcome": "Passed, every step (the pause round 7 of 7)"
    },
    {
     "ref": "RN47",
     "what": "Run the IK spike with Claude after RN46 (a hand held on another body, for grapples; IK spike 0.1.0 comes in the 0.101.1 build; 6 steps on the Current Tests page, #RN47)",
     "since": "2026-12-18",
     "done": "2026-12-21",
     "outcome": "Ran every step: 4 of 5 passed; the own grab points (step 3) a research item"
    },
    {
     "ref": "RN48",
     "what": "Run RN48: the Shadow Box opened from VS Code takes the mouse with no F10 (5 steps on the Current Tests page, #RN48); needs EDGEfab's Shadow Box 0.1.4 or later with its solo switch on",
     "since": "2026-12-21",
     "done": "2026-12-21",
     "outcome": "Passed, all 5 steps"
    },
    {
     "ref": "RN49",
     "what": "Run RN49: world pins hidden by a package in solo mode, with the Layers test (7 steps on the Current Tests page, #RN49)",
     "since": "2026-12-23",
     "done": "2026-12-23",
     "outcome": "Passed, all 7 steps"
    },
    {
     "ref": "RN50",
     "what": "Read REDnode's VR design draft 1 (docs/vr-design.md) and answer its six questions, the headset you test with first; then XR0 can start",
     "since": "2026-12-25"
    },
    {
     "ref": "RN51",
     "what": "Finish REDnode's RN51 on the Current Tests page (0.105.1 deployed 2026-12-27): RN51a's restart step (#77), and RN51c's second run, 6 steps in the Console (#76 effects ended when a mod stops, #72)",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "All three passed (#77, #78, and #76 with #72 on a second run after the fix in 0.105.1)"
    },
    {
     "ref": "RN52",
     "what": "Run the semi-native apps' cursor spike S1 (9 steps on the Current Tests page, #RN52), with REDnode's MCP server on so Claude can take pictures, in the same sitting as REDagent's OpenCode spike",
     "since": "2026-12-27",
     "done": "2026-12-27",
     "outcome": "Passed, all 9 steps; a drift near the corners found (S1b)"
    },
    {
     "ref": "RN53",
     "what": "Watch Claude type into the UI kit's Call sign field (window_input) in a test session: 4 steps on the Current Tests page",
     "since": "2026-12-27",
     "done": "2026-12-27",
     "outcome": "Passed, all 4 steps"
    },
    {
     "ref": "RN54",
     "what": "Run #79's test (REDnode 0.105.3, deployed 2026-12-28): with EDGEdirector's game app, close it about 2 s into a spoken line; the game goes on (Current Tests page, RN54)",
     "since": "2026-12-28",
     "done": "2026-12-28"
    },
    {
     "ref": "RN55",
     "what": "RN55's steps left (REDnode 0.105.3): the Test session window's switch, its look and Allow (steps 1 to 3), and the late Allow in step 6 with the play after it; EDGEweb ran the rest on 2026-12-29. With 0.106.0 deployed they fold into RN56. Folded into RN56 (its steps 10 and 11) with 0.106.1's deploy",
     "since": "2026-12-28",
     "done": "2026-12-29"
    },
    {
     "ref": "RN56",
     "what": "Say yes to deploying REDnode 0.106.3 (rednode-22, with 0.106.2's window fix) (the game closed), then RN56's four steps left: the Test session window's look and drag, Look alone with a refused pin, and the late Allow (Current Tests page, RN56)",
     "since": "2026-12-28",
     "done": "2026-12-29"
    },
    {
     "ref": "RN57",
     "what": "Decide whether the street-level ground for Hong Kong is built next: F1's second run (EDGEweb, 2026-12-29) shows the streets whole, but 68 of 103 road ends sit over 1 m off the road they meet, and the roads float over a stepped ground (docs/maps.md, 'F1: second run'). The end-to-end junction gaps are a fix in fill.mjs either way. Decided 2026-12-29 (through EDGEweb): not next; fix the end-to-end junction gaps now (built as F1's third build), the street-level ground later on the maps roadmap",
     "since": "2026-12-29",
     "done": "2026-12-29"
    },
    {
     "ref": "RN58",
     "what": "Allow a test session with Look only for Save Manager 0.1.3's check, and say yes for its step 6 (makes a save) and step 7 (deletes it): Current Tests page, RN58; the release of REDnode 0.106.3, REDagent 0.4.8 and Save Manager 0.1.3 follows",
     "since": "2026-12-30",
     "done": null
    }
   ],
   "risks": [
    "Native code reads game memory at offsets found by reading the exe; a wrong one crashes the game (the node registry did on 0.66.0 to 0.66.6). Newer code finds them at run time",
    {
     "what": "Twelve requests from other tools are open on it. #58 (service.providers), #59 (a spawned person put on the ground) and #60 (collision groups for world.pick) came in on 2026-11-24 and 25 and are not in the agreed order yet; each says no hurry",
     "done": "2026-11-25"
    },
    "Requests from other tools: #60 stays open until EDGEbuilder's Pick uses its groups (passed in game on REDnode's side); #24, #51 step 2 and #52 are N2 (agreed 2026-12-07); #46 (the blend, #46c), #47, #50, #57 (step 3) and #67 (R67-0, R67-2) have parts left",
    {
     "what": "Request #61 (fight events for Chooms!): built in 0.73.0 and 0.73.1, passed in game and closed",
     "done": "2026-11-25"
    },
    {
     "what": "Requests #54, #58 and #59: built in 0.71.0 and 0.72.0, passed in game and closed",
     "done": "2026-11-25"
    },
    {
     "what": "Four requests from other tools are open on it: #24, #39, #46, #47",
     "done": "2026-11-25"
    }
   ],
   "checkedBy": "REDnode session (Claude), 2026-12-30 (RN58, Save Manager 0.1.3's check, on the Current Tests page: the release's last gate). REDnode session (Claude), 2026-12-30 (the owner's go for REDnode 0.106.3, REDagent 0.4.8 and Save Manager 0.1.3 after EDGEweb's Save Manager check; mods' tools in a test session through the tools box, next build). REDnode session (Claude), 2026-12-29 (RN56 passed on 0.106.3, in the game since another session's whole deploy at 16:37; REDnode has no open tests; 0.106.3 ready for the owner's go). REDnode session (Claude), 2026-12-29 (0.106.3 built: world.speak refuses when its slots are not in the game, sound_trace at most 45 s; staged as rednode-22). REDnode session (Claude), 2026-12-29 (RN56 by EDGEweb's run: 8 of 11 as expected; narrowed to 4 steps after 0.106.2's deploy). REDnode session (Claude), 2026-12-29 (RN56 step 2 failed on 0.106.1, the Test session window too tall at 4K; fixed in 0.106.2, staged as rednode-21, its deploy waits for the owner). REDnode session (Claude), 2026-12-29 (REDnode 0.106.1 deployed through EDGEdeck at 11:56, rednode-20 only; RN56 on the Current Tests page with RN55's rest folded in). REDnode session (Claude), 2026-12-29 (0.106.1 built with sound_trace, the owner's yes; RN57 decided: junction gaps fixed in F1's third build, staged not deployed; the street-level ground later; the 0.106.1 deploy waits for the game to close). REDnode session (Claude), 2026-12-29 (RN55 partly run by EDGEweb; the Editor request window gets its name in its title bar, ec54ce5). REDnode session (Claude), 2026-12-29 (F1's second run recorded from EDGEweb's run; RN20 now MN1's checks only; RN57 the street-level ground decision). REDnode session (Claude), 2026-12-28 (night round: byRun listed; REDsave's filled magnifier 806f293). REDnode session (Claude), 2026-12-28 (RN54, #79, passed on EDGEweb's run; #79 closed; the Current Tests page has RN55 left). REDnode session (Claude), 2026-12-28 (REDnode 0.106.0 built: the test session's six boxes open REDnode's own windows to window_input, with an input guard in each page and the host; REDagent 0.4.8 with the $2.00 cap; both in EDGEdeck's library, deploy waits for the owner; RN56). REDnode session (Claude), 2026-12-28 (REDnode 0.105.3 deployed through EDGEdeck at the owner's yes, rednode-18 only; RN54 and RN55 on the Current Tests page). REDnode session (Claude), 2026-12-28 (REDnode 0.105.3 built: the Test session window's switch for tools and 408 for an unanswered tool request, cb3f785; added to EDGEdeck as rednode-18 with #79's fix, deploy waits for the owner; the Current Tests page has EDGEweb's Hand to EDGEweb button). REDnode session (Claude), 2026-12-28 (REDnode 0.105.1 released at the owner's go, run 52388324217 from release/0.105.1: GitHub v0.105.1 with eight zips; Nexus REDnode 0.105.1, REDswap 1.1.3 and Mod Editor for REDnode 0.3.2, the earlier versions archived; the wiki brought to 0.105.1, EDGEweb bbe13ed; next 0.105.2 with #79). REDnode session (Claude), 2026-12-28 (REDnode 0.105.2: #79 built, the crash at a package's stop mid-line; RN54). REDnode session (Claude), 2026-12-27 (RN53 passed: window_input typing; every test of 0.102.2 to 0.105.1 has passed, 0.105.1 ready for the owner's go). REDnode session (Claude), 2026-12-27 (RN51 all passed: #77, #78, #76 and #72 closed). REDnode session (Claude), 2026-12-27 (REDnode 0.105.1 deployed through EDGEdeck, rednode-17; RN51c's second run on the Current Tests page). REDnode session (Claude), 2026-12-27 (RN51: #78 passed; #77 steps 1 to 7 passed; #76 step 5 failed, fixed in 0.105.1, 90ac0a6, not deployed). REDnode session (Claude), 2026-12-27 (RN52 passed: semi-native spike S1, all 9 steps, a drift near the corners for round 2). REDnode session (Claude), 2026-12-27 (REDnode 0.105.0: semi-native spike S1, da97502, deployed through EDGEdeck, rednode-16; RN52). REDnode session (Claude), 2026-12-27 (REDnode 0.104.0 deployed through EDGEdeck, rednode-15; RN51's tests on the Current Tests page). REDnode session (Claude), 2026-12-26 (REDnode 0.104.0 built: #77 ui.hotkey, a67586a, and #78 clicks on a surface, 9761ae2; staged for EDGEdeck, not deployed; RN51). REDnode session (Claude), 2026-12-25 (VR in cyberspace: design draft 1, docs/vr-design.md, phases XR0 to XR6, six questions for the owner, RN50). REDnode session (Claude), 2026-12-24 (EDGEweb's nightly run: REDnode 0.103.0 built, world.playEffect for #76 and the vehicle template refusal for #72; not deployed; #71 proposed for closing). REDnode session (Claude), 2026-12-23 (RN49 passed, #75 closed). REDnode session (Claude), 2026-12-23 (REDnode 0.102.2 built for #75, ui.hidePins, and deployed through EDGEdeck; hand test RN49 not run). REDnode session (Claude), 2026-12-21 (RN47 ran on 0.102.1 with IK spike 0.1.6: the hold, a surface offset, pull away and V's hold work; the spike's own grab points do not yet, a research item; REDcode's AnimProbeD moved out of archive\\pc\\mod at the owner's word). REDnode session (Claude), 2026-12-21 (RN46 passed on 0.102.0: the pause round 7 of 7, game_input's step 8, archive swaps from a tool, the Test session window; #57 and #68 closed). REDnode session (Claude), 2026-12-21 (RN48 passed, all 5 steps: ui.takeMouse with the Shadow Box; #73 closed). REDnode session (Claude), 2026-12-21 (0.102.0 built and deployed through EDGEdeck as rednode-12 after the game folder's repair: ui.takeMouse for EDGEfab's Shadow Box, #73; its test RN48; RN46 and RN47 run on it). REDnode session (Claude), 2026-12-20 (0.101.5 deployed through EDGEdeck as rednode-11: window_input and window_controls for assistants, in players' windows only after two reviews found escalation routes through REDnode's own windows; EDGEweb used it in the game the same night). REDnode session (Claude), 2026-12-20 (0.101.4 built and deployed through EDGEdeck as rednode-10: the player sets a test session's length in the Allow window, and the window fits its text). REDnode session (Claude), 2026-12-20 (0.101.3 built and deployed through EDGEdeck: the MCP tool overlay_mode and the overlay's mode given back after a Test session answer; RN46's rest and RN47 run on it). REDnode session (Claude), 2026-12-18 (RN46 partly run: input and weather passed, the pause crashed 0.101.1, fixed and deployed in 0.101.2). REDnode session (Claude), 2026-12-18 (0.101.1 and REDswap 1.1.3 deployed through EDGEdeck; RN46 and RN47 ready). REDnode session (Claude), 2026-12-18 (IK spike 0.1.0 built, RN47; findings sent to REDcode). REDnode session (Claude), 2026-12-17 (RED4ext.SDK #241 merged: 0.101.1 and REDswap 1.1.3 built on it, not deployed; RN46). REDnode session (Claude), 2026-12-17 (#71 placed after RN46 by the owner; the Nexus descriptions cleared of paid services in the repo, not pushed). REDnode session (Claude), 2026-12-16 (0.101.0 deployed; RN46 on the Current Tests page). REDnode session (Claude), 2026-12-16 (0.101.0 built: archive swaps on the editor channel, the MCP server off; not deployed; RN46). REDnode session (Claude), 2026-12-16 (0.100.0 built: workspot pause, a moment in a clip and blends for EDGEdirector, #46c and #68, with 0.99.0's parts; not deployed; RN46). REDnode session (Claude), 2026-12-15 (0.99.0 built: game_input and the weather follow-up, not deployed; RN46). REDnode session (Claude), 2026-12-15 (REDnode 0.98.1 released). REDnode session (Claude), 2026-12-15 (RN42 ran; Looks by screenshots). REDnode session (Claude), 2026-12-15 (RN45 passed; 0.98.1 ready for the owner's go). REDnode session (Claude), 2026-12-15 (RN44 passed; 0.98.1 installed through EDGEdeck). REDnode session (Claude), 2026-12-14 (nightly: #50 and #69 closed, met and released in 0.97.0; RED4ext.SDK #246 folded into #241). REDnode session (Claude), 2026-12-14 (weather fixed for 2.51 in 0.98.1, a151299; 0.98.1 deployed; RN44 and RN45 on the Current Tests page). REDnode session (Claude), 2026-12-14 (#70 built in 0.98.0, 2861039, not deployed; RN44). REDnode session (Claude), 2026-12-14 (REDnode 0.97.0 released; RN43 passed). REDnode session (Claude), 2026-12-14 (0.97.0 release prepared, RN43). REDnode session (Claude), 2026-12-14 (Workspot spike in the game, RN42; RED4ext 1.32.0 out). REDnode session (Claude), 2026-12-14 (#46c and #68: Workspot spike 0.1.0 built, RN42). REDnode session (Claude), 2026-12-14 (N2e passed, RN41; N2 done, #24 and #52 closed). REDnode session (Claude), 2026-12-13 (0.97.0 deployed for N2e, RN41). REDnode session (Claude), 2026-12-13 (N2e built in 0.97.0, not deployed; RN41), REDnode session (Claude), 2026-12-13 (N2d both places passed on 0.96.2, RN40; N2a to N2d done), REDnode session (Claude), 2026-12-13 (N2d both places built in 0.96.2, not deployed; RN40), REDnode session (Claude), 2026-12-13 (N2d passed on 0.96.1, RN39), REDnode session (Claude), 2026-12-13 (N2d partly run on 0.96.1, RN39; RED4ext still has no 2.51 release), REDnode session (Claude), 2026-12-13 (N2d built in 0.96.0, not deployed; RN39), REDnode session (Claude), 2026-12-13 (N2c follow-up passed on 0.95.3; N2d next), REDnode session (Claude), 2026-12-13 (N2c passed on 0.95.0, RN38), REDnode session (Claude), 2026-12-13 (N2c built in 0.95.0, not deployed; RN38; the release gate met for 0.94.1 apart from RED4ext's release), REDnode session (Claude), 2026-12-13 (N2b passed on 0.94.1, RN37; N2c next), REDnode session (Claude), 2026-12-13 (N2b built in 0.94.0, not deployed; RN37; REDbridge now has its own session, so this session no longer keeps REDbridge's entry), REDnode session (Claude), 2026-12-13 (N2a passed on 0.93.3, RN36; N2b next), REDnode session (Claude), 2026-12-13 (RN35 world.speak and RN31 Esc passed; N2a partly run, 0.93.2 built for step 6; RN36), REDnode session (Claude), 2026-12-13 (N2a built in REDnode 0.93.0 with the registry's start on 2.51, not deployed; RN36), REDnode session (Claude), 2026-12-13 (REDnode 0.92.4 and REDswap 1.1.2 on the SDK fork's ccc12ca3 deployed with the owner's yes; RN35 world.speak and RN31 waiting on the owner; the owner chose to wait for RED4ext's release), REDnode session (Claude), 2026-12-12 (RN34 passed; EDGEquest test 13 passed; try ids: a swapped voice file plays, new ids need a restart), REDnode session (Claude), 2026-12-12 (scenes.play built in 0.92.3 and deployed with the owner's yes; RN34), REDnode session (Claude), 2026-12-12 (P-line passed: a made lip clip speaks in the game; REDnode 0.92.3 and REDswap 1.1.1 built on SDK e40ca883, not deployed), REDnode session (Claude), 2026-12-12 (#69's ask works: lips with a written workspot; a scene swapped in live is read again), REDnode session (Claude), 2026-12-12 (#69 round 3 passed: lips, voice and subtitle from REDnode's Angie in our scene; REDcode's test archives out of the game; RN33 done), REDnode session (Claude), 2026-12-11 (#69 faces by spawn route built in Speak spike 0.4.0, 2f27bed, RN33), REDnode session (Claude), 2026-12-11 (RN32 done: #69 round 3 ran; line and subtitle in our scene, lips hidden by an open-jaw face every REDnode spawn has), REDnode session (Claude), 2026-12-11 (#69 round 3, a scene of our own, built, 0b25258, RN32), REDnode session (Claude), 2026-12-11 (RN25 passed; Esc ends only a pin drop built in 0.92.2, RN31), REDnode session (Claude), 2026-12-11 (RN30 done: #69 round 2 ran; subtitles yes, lips not yet), REDnode session (Claude), 2026-12-11 (RN24 done: the Input spike answered on 2.51, raw input is the route), REDnode session (Claude), 2026-12-11 (#69 round 2, the lips, built in Speak spike 0.2.0, 15bced2, RN30), REDnode session (Claude), 2026-12-11 (RN26 done: the Speak spike answered on 2.51; voice yes, lips no), REDnode session (Claude), 2026-12-11 (G3 passed: archive swaps on 2.51; RN29 done, RN26 runnable), REDnode session (Claude), 2026-12-11 (RN27 passed; 0.92.1 deployed for G3, RN29), REDnode session (Claude), 2026-12-11 (REDswap 1.1.0 for 2.51 built, 63bee62, RN29), REDnode session (Claude), 2026-12-11 (G2 passed on game 2.51, RN28 done), REDnode session (Claude), 2026-12-11 (0.92.0 deployed to the dev PC for G2, RN28), REDnode session (Claude), 2026-12-11 (0.92.0 built for game 2.51, 4a05e3e, RN28), REDnode session (Claude), 2026-12-11 (Get REDagent in the Mod Manager built in 0.91.0, 17ffd1c, RN27), REDnode session (Claude), 2026-12-08 (#69's Speak spike built, 519228b, RN26; game 2.51 holds every in-game run), REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session (Claude), 2026-12-08 (Drop where I click built in 0.90.0, 850fda6; RN25 for its run), REDnode session (Claude), 2026-12-07 (#57 step 3's input spike built in 0.89.0, 79e9af3; RN24 for its run), REDnode session (Claude), 2026-12-07 (sweep: #50 done, #67 R67-1 passed, version 0.88.0, open requests), REDnode session (Claude), 2026-12-07 (0.88.0 meets the release gate; the release waits on the Nexus fix, RN23), REDnode session (Claude), 2026-12-07 (RN19 passed: Edit in a title bar; the next release's tests all passed), REDnode session (Claude), 2026-12-07 (RN18 passed: test sessions, #57 step 2), REDnode session (Claude), 2026-12-07 (RN22 done: the N2 plan agreed, every recommendation), REDnode session (Claude), 2026-12-07 (RN21 passed: world.move on a person, 0.88.0), REDnode session (Claude), 2026-12-07 (0.88.0 deployed for RN21), REDnode session (Claude), 2026-12-06 (nightly: MD3 passed at the owner's word; the N2 plan written, RN22), REDnode session (Claude), 2026-12-06 (world.move on a person built in 0.88.0, RN21 added), REDnode session (Claude), 2026-12-06 (A move that holds passed, RN17 done), REDnode session (Claude), 2026-12-05 (R67-1 passed, RN16 done), REDnode session (Claude), 2026-12-05 (R67-1's retest recorded; the suitcase left), REDnode session (Claude), 2026-12-05 (R67-1's first run recorded, 0.87.1 built), REDnode session (Claude), 2026-12-05 (EDGEweb's ask: unpassed hand tests sorted into owner items, waits and nothing held up), REDnode session (Claude), 2026-12-05 (R67-1 built in 0.87.0 and deployed to the dev PC with the Surface spike and Scene spike 0.2.0 for the move that holds; 0.86.0 and 0.87.0 tests not run); maps session (Claude), 2026-12-04 (road fill F1: first run failed, second build deployed as hong-kong-roads-5)",
   "currentTestCount": {
    "tests": 1,
    "steps": 7,
    "refs": [
     "RN58"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "REDcode",
   "code": "RC",
   "ownerSeq": 63,
   "currentTests": "https://claude.ai/artifact/KCh3uSLHdNmSKefZGGQDcs#redcode",
   "group": "Core toolkits",
   "role": "The IDE: a VS Code extension for the game's files, on WolvenKit's engine through REDbridge",
   "stage": "released",
   "version": "0.10.20",
   "lastTag": "v0.10.20",
   "lastTagDate": "2026-12-20",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 114,
   "sessions": [
    "REDcode"
   ],
   "wiki": "wiki/redcode/",
   "plan": {
    "name": "Roadmap C0 to C7, and animation steps A1 to A3",
    "source": "docs/index.md, docs/testing.md",
    "phases": [
     {
      "id": "PS",
      "title": "The phone scene for EDGEmobile's Chooms (docs/design/animation-timeline.md, the phone scene's plan, agreed 2026-12-05): PS0 to PS4 built. Passed: the phone probe, PS2 Eyes and Shot, Freeze, and PS3's P1 to P8 (the owner, 2026-12-07). PS4's V's view lane was replaced by the Camera track (2026-12-06; C1 to C7b pass; C8 in the game found Eyes' field of view, fixed, and an eye 15 cm from the game's, a probe next). Exit Clip built 2026-12-07 (X1 to X6 for the owner). Waiting on the owner: Workspots W1 to W7, Make for V's V3 to V6 and G1. Left to build: Paste carrying item events",
      "status": "in progress"
     },
     {
      "id": "BD",
      "title": "Bodies (docs/design/bodies.md, agreed 2026-11-26 with all four recommendations): B2a done, the base bodies' deformation graph matched to the game (median 1.6 mm, the bulges' rule open) and wired in with Muscles, its hand test passed and released in 0.10.18; then B1 the Bodies tab, B2b, B2c (the hand's skin in a fist and with the wrist turned, seen by the owner 2026-12-16), B1b, B3",
      "status": "in progress"
     },
     {
      "id": "EA",
      "title": "EDGEanim, an extension of its own (docs/design/edgeanim-extension.md, agreed by the owner 2026-12-18): an icon, a Desk and the project's clips over REDcode's animation editor, which stays in REDcode. E1 to E3 done: Create, Desk, Project, Library, Animations (RC47 passed 2026-12-20), released as EDGEanim for VS Code 0.1.0 (2026-12-20) and 0.1.1 (2026-12-21) on both stores, GitHub and Nexus 41800. Next, its next release (Pack and Play, the app for the game offered, Filter), then Import an FBX (docs/design/import-fbx.md, four decisions with the owner)",
      "status": "in progress"
     },
     {
      "id": "SO",
      "title": "Sector overlaps and the world index (a modder's report; docs/design/sector-overlaps.md, agreed 2026-11-26): O1 thing-to-thing matching passed (2026-12-06) and O2 a layer draws only what matched passed (2026-12-02), both released; W0 the world index probe done 2026-12-08 (62b0a20: 26,347 sectors, about 8.75 M things, about 40 minutes to read them all, 646 MB as JSON tables, so SQLite with an R-tree, which VS Code's Node has); W1 the index built 2026-12-11 (c61f008, eaec700: Build and Rebuild World Index, one SQLite file shared by every tool, measured at 30 minutes, 8.28 M things, 913 MB; 4 sectors REDbridge cannot read, REDbridge #30), hand test WI1 to WI7 passed 2026-12-14 (EDGEweb's script), read whole on REDbridge 0.24.0 (26,350 sectors); W2 built 2026-12-15 (43dea8d: Overlaps and Area from the index in 0.2 to 1 s, the question when first needed, redcode-mcp's world_index_status, world_things and sector_overlaps; w2-check 8 of 9 the same as reading each sector), hand test WQ1 to WQ5 passed by script; W3 built 2026-12-30 (d0f547c: Find Every Copy, every sector that places a mesh, nearest first, and a pick opens it with the copies selected; redcode-mcp's world_copies), FC-1 to FC-6 passed by EDGEweb's run; next O3 proxies, and #35's sector plugins: P1 built 2026-12-30 (d24fe5a: other tools draw points, boxes, areas and camera shots in the sector view through REDcodeApi.sectorView, with a Tools tab), SV-1 to SV-9 passed by EDGEweb's run, P2 next",
      "status": "in progress"
     },
     {
      "id": "C0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "C1",
      "title": "Bridge MVP",
      "status": "done"
     },
     {
      "id": "C2",
      "title": "Browse",
      "status": "done"
     },
     {
      "id": "C3",
      "title": "Edit: the CR2W editor",
      "status": "done"
     },
     {
      "id": "C4",
      "title": "Ship: pack, install, export, import",
      "status": "done"
     },
     {
      "id": "C5",
      "title": "View (the REDnode loop is still to come)",
      "status": "in progress"
     },
     {
      "id": "C6",
      "title": "Parity: graph editors, ink preview",
      "status": "planned"
     },
     {
      "id": "C7",
      "title": "Brand",
      "status": "planned"
     },
     {
      "id": "A1",
      "title": "Animations: bones",
      "status": "done"
     },
     {
      "id": "A2",
      "title": "Animations: bodies, root motion",
      "status": "done"
     },
     {
      "id": "A3",
      "title": "Animations: synced sets (released in 0.10.15)",
      "status": "done"
     },
     {
      "id": "RW",
      "title": "Replace with a WAV, Replace All, titled 3D tabs (#29) and every window's project (#32): released in 0.10.15; voice line (.wem) replacement through EDGEwave to revisit",
      "status": "done"
     },
     {
      "id": "NF",
      "title": "New File: make game files from nothing (released in 0.10.14)",
      "status": "done"
     },
     {
      "id": "SV",
      "title": "Sector view: the @edgemodders/world-view package (0.1.0 on npm since 2026-11-25, released with each REDcode release from now on), a read-only 3D sector mode, openSector, and #31's light in every 3D view (released in 0.10.15)",
      "status": "done"
     },
     {
      "id": "ST",
      "title": "REDcode's half of Sector Tools (the app is EDGEbuilder's, EDGEbuilder #9), agreed 2026-11-25: L1 done (Show in Game and each pick through EDGEbuilder's focus and select, Open in REDcode from the game, EDGEbuilder offered once; H1 to H9 passed 2026-12-02, released in 0.10.18); L2 live previews and the replaced-sector warning wait on EDGEbuilder's S3",
      "status": "in progress"
     },
     {
      "id": "K4",
      "title": "Keys (#33, closed): the Keys view and REDcodeApi.keys with status, released in REDcode 0.10.16 (2026-11-22) with the joint K4d release, complete the same day: EDGEhack 0.1.3, EDGEfab 0.2.0, EDGEmat 0.3.4, EDGEwave 0.3.0",
      "status": "done"
     },
     {
      "id": "AR",
      "title": "Animation authoring research (docs/research/animation-authoring.md): Probe A passed in the game 2026-11-21, Probe D (Uthana, text to motion on the game's skeleton) passed 2026-11-22; continued as Animation Tools (AT)",
      "status": "done"
     },
     {
      "id": "SM",
      "title": "Sector materials: M1 done (released in 0.10.16, with the camera row and selection); M2 done (the picked thing drawn from EDGEmat's Desk copy, passed 2026-12-02, released in 0.10.18); M3a, M3b next; every copy of a mesh agreed",
      "status": "in progress"
     },
     {
      "id": "SS",
      "title": "Sector selection: many things at once, a screen box and a volume, the selected list (docs/design/sector-selection.md, agreed and built 2026-11-21) (released in 0.10.16)",
      "status": "done"
     },
     {
      "id": "SC",
      "title": "Sector scripts (docs/design/sector-scripts.md): a Scripts button in the sector view, scripts in their own process, preview and one-undo Apply, on the game's sector one answer that adds it to the project and applies there, Debug, requests for assistants; sector_*, script_* and request_* in redcode-mcp 0.7.0 (released in 0.10.17)",
      "status": "done"
     },
     {
      "id": "AT",
      "title": "EDGEanim (Animation Tools until 2026-12-02): AT1 anim-core and AT2 Make in REDcode done (released in 0.10.16); AT3 the REDnode pack passed in the game (2026-11-24); AT3r the pack's release done (EDGEanim 0.1.0, 2026-12-02, Nexus page 40375); AT4 clips for V done (passed 2026-12-01, released in REDcode 0.10.18); takes for made clips agreed, next",
      "status": "in progress"
     },
     {
      "id": "AE",
      "title": "Animation Editor (agreed 2026-11-24): AE1, AE2 and AE5 released in 0.10.17. The Animation Timeline (docs/design/animation-timeline.md, any rig): TL1 to TL4 passed (2026-12-02) and released in 0.10.18; TL10 (choosing bones, copy and paste across clips, hand poses) built 2026-12-02 to 2026-12-04 and run by script, the looks the owner's (RC21); then TL6 (a spoken line with the head, for The Speaking Scene), AE3 in the game, AE4",
      "status": "in progress"
     },
     {
      "id": "LS",
      "title": "Lip Sync editor (docs/design/lipsync.md): L1 released in 0.10.17 (REDcode: Open Lip Sync, the tab, links from the audio player and the animation view, openLipSync, lipsync_* in redcode-mcp 0.7.0; Add a Line shipped untested). Next L2, the editing loop (the owner, 2026-11-25: swap heads, edit the lip sync, the voice and takes, change the line, start from scratch, each into a project; its own design page), L3 Audio2Face for any line, L4 live. Started 2026-12-12 at the owner's word (#51, through the REDnode session): L2's write step, a made line written as the game's .anims with a call for other tools (docs/design/made-lines.md, agreed by the owner 2026-12-12: W1 the call, W2 the .wem through EDGEwave #17, W3 the tab's Speak, takes, Add to Project and Try in Game over REDnode's play call, W4 Audio2Face in the tab, W5 curve editing); its probe wrote one made line and it read back whole; P-line passed in the game on a registered line's id (the REDnode session); W1 built 2026-12-12 (writeLine, REDcodeApi.makeLine, MCP lipsync_write, REDcode registering its own ids), checked by script and an MCP client; W3 built 2026-12-14 and passed 2026-12-15 (a stand-in said a made line in the game with her lips moving); W2 built 2026-12-28 (the .wem made from the take through EDGEwave 0.5.0 and the modder's Wwise), said in the game with its own .wem 2026-12-29 (EDGEweb's run), the owner's listen left (RC61); LS2, mouth shapes sent live on an NPC, version 2 in the game (RC62); W4 built 2026-12-30 (a line's lips from its voice: Audio2Face in Docker on the modder's PC, no key and nothing sent; Letters or Voice on each line, Update Line), its look in VS Code passed by the owner, the one in the game left (RC63); W5 built 2026-12-30 (a made line's lips changed by hand: a stretch stronger, moved or smoothed, one curve pulled, kept as steps)",
      "status": "in progress"
     },
     {
      "id": "GT",
      "title": "Game tests by an assistant (docs/design/game-testing.md, agreed 2026-11-23): game_start, game_stop and game_status released in redcode-mcp 0.8.0 (T1 to T5 passed 2026-11-29); #44, the two that start and stop the game ask in every permission mode, passed 2026-12-17 (Q1 to Q4) and closed; REDnode's part, loads, test sessions and input, done 2026-12-21 (REDnode #57)",
      "status": "done"
     },
     {
      "id": "GV",
      "title": "The game in an editor tab (docs/design/game-view.md, agreed 2026-11-22): Run Game in Tab over REDbridge's window.* with its Size list, and REDcodeApi.gameTab for other tools (#58), released in 0.10.20 (2026-12-20); GT-1 to GT-10 passed the same day (RC50, RC51)",
      "status": "done"
     },
     {
      "id": "SL",
      "title": "Sector layers (docs/design/sector-layers.md, agreed 2026-11-24): L1 the Overlaps tab (released in 0.10.17), L2 across layers, L3 Links and L4 Open in REDcode and Open Sector Here (released in 0.10.18); every hand test passed (L1, L2 and L3, L4 with Sector Tools L1). Follow-ups, not stages: the Properties tab across layers; requests REDbridge #23, EDGEbuilder #11",
      "status": "done"
     },
     {
      "id": "PA",
      "title": "Paired animations and strikes (docs/design/paired-animations.md, agreed 2026-12-17; docs/research/strike-animations.md): two people's clips made together in EDGEanim, new strikes for V and a third-person view for kicks, all played by native script, for the owner's martial arts mod; P2 (a game finisher on demand) passed in the game 2026-12-18, S1 (new strikes, the kick view) passed 2026-12-18 (kicks are workspots: the strike layer does not move V's legs); P3 (our own finisher entries, a handshake among them) passed 2026-12-18, P1 (from a dialog choice) dropped by the owner; the Action Camera lane (AC1) built 2026-12-18 and passed; the pair mode (docs/design/pair-mode.md, agreed 2026-12-18, PM1 to PM4): PM1, two people in the view, built 2026-12-18 and passed; PM2, Make for Game, and PM3, Hold Together, built and passed in the game the same day (RC46); PM4 built: heads and marks (RC48), the big man and the Action Camera in the script (RC49), all passed; hold points (marked places on bodies for hands, agreed 2026-12-18) with the game test P7 passed 2026-12-18; P6 (a list of our own in place of the game's) passed 2026-12-18; not built: P4, three moves in a row",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.10.21",
    "state": "gated",
    "needs": [
     "EDGEanim for VS Code 0.1.1 released 2026-12-21 at the owner's word (run 50925179988: Marketplace, Open VSX, GitHub, Nexus 41800): a modder's report fixed, a tampered animation from a shared Library item could make EDGEanim delete a folder outside the project (anim-core d93dceb); Filter on its views. REDcode 0.10.21 carries the same anim-core fix, with its other tests",
     "Gathered on main since 0.10.20: Search and Filter in every side bar view (also EDGEanim's four), the Connect pattern (the editor's agents see the server), EDGEfx's cyan focus ring; actions on a clicked part for other tools (#57); a tool's own tab and live materials in the 3D view, with one selection for the rows, Submeshes and the model (#62, #63, #64)",
     "Later: #53's worked examples with REDbridge 0.25.0, Linux (#54)",
     "Built 2026-12-24: an open mesh follows its file and an open file is one tab (#59, #61, b8dd082), passed by script in VS Code; Pack and Play and Show in Game with REDnode's MCP server off (#55, 57924b7); Colour only in the 3D view (#56's second point)",
     "Built 2026-12-26: Connect an Assistant's row for each assistant found, Claude Code and Codex (7e14725), and since 2026-12-27 Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode (9616ed3); search or filter beside a view's title (ebc7821). The theme's cyan focus ring is on main for the theme's own next release, at the owner's go",
     "Built 2026-12-28 (4611a27): the magnifier filled in while a search is on (the rule for every EDGE tool); a click in the 3D view goes through what draws nothing (#65); packing any project, with others added and a folder for the result (#67)",
     "Built 2026-12-28 (f2fdb5d): a made line's .wem made from its take, through EDGEwave 0.5.0 and the modder's Wwise (#51, W2)",
     "Built 2026-12-30: simple motions on a model another tool opened (#68, for EDGEfab's Add Motion)",
     "Built 2026-12-30 (4cd3250): a line's lips made from its voice on the modder's own PC (#51, W4)",
     "Built 2026-12-30 (c86b603): a made line's lips changed by hand (#51, W5)"
    ],
    "gates": [
     {
      "what": "Pack and Play and Show in Game with REDnode's MCP server off (EC-1 to EC-6) run in the game",
      "refs": [
       "RC57"
      ]
     },
     {
      "what": "REDnode 0.101.0 or later released (#55 asks for it): 0.105.1 is out",
      "refs": [],
      "done": "2026-12-28"
     },
     {
      "what": "CA-6 run in VS Code 1.101 or later with AI features on (not EDGEkit)",
      "refs": []
     },
     {
      "what": "The owner's go for a release",
      "refs": [],
      "go": true
     }
    ],
    "gatesBy": "REDcode session, 2026-12-28",
    "byRun": [
     "EDGEanim offers its app, GA-1 to GA-6",
     "Colour only, CO-1 to CO-3",
     "The wiki's books, BK-1 to BK-5",
     "The filled funnel and folded folders, SF-24 to SF-29",
     "EDGEanim's positions in numbers, NP-6",
     "EDGEanim updates its app, GA-9 to GA-14",
     "The filled magnifier, SF-30",
     "Packing any project, PK-1 and PK-2",
     "A click through what draws nothing, CT-1 and CT-2",
     "A made line's voice when it is added, WV-1",
     "A rebuild asks before it loses changes saved in the tree, TA-1 and TA-2",
     "Try in Game puts missing speaking slots back and says the line, WV-4 and WV-2",
     "Simple motions on a model a tool opened (#68), MO-1 to MO-6",
     "Lips from the voice, VL-1 to VL-5",
     "The lips changed by hand, CE-1 to CE-6",
     "Find Every Copy, FC-1 to FC-6",
     "Other tools in the sector view, P1 (SV-1 to SV-9), 2026-12-30, on d24fe5a"
    ]
   },
   "handTests": [
    {
     "name": "Simple motions on a model a tool opened (#68), MO-1 to MO-6",
     "waits": "nothing",
     "steps": 6,
     "status": "passed",
     "note": "Passed by EDGEweb's run on 3fc4c0a, 2026-12-30, in EDGEkit, no game. Built the same day for EDGEfab's Add Motion: setModelMotions. The owner's look comes with EDGEfab's half. docs/testing.md, Simple motions on a model a tool opened"
    },
    {
     "waits": "nothing",
     "name": "EDGEanim offers its app for the game, GA-1 to GA-6 in VS Code",
     "steps": 6,
     "status": "passed",
     "note": "GA-1 to GA-6 as expected by EDGEweb's script on 2026-12-28 (edgeanim e623f85, redcode 9616ed3), on a made-up game folder. Built 2026-12-27 (e623f85), the owner's ask: with REDnode in the game and EDGEanim's app not, a notification offers Install, What Is It? and Don't Ask Again. By script on a made-up game folder, never the real one. Unit checks pass, and the real release went into a made-up game folder by script."
    },
    {
     "waits": "nothing",
     "name": "A rebuild asks before it loses changes saved in an animation's tree, TA-1 and TA-2",
     "steps": 2,
     "status": "passed",
     "note": "Passed by EDGEweb's run on 01402c9, 2026-12-28. docs/testing.md, TA-1 and TA-2"
    },
    {
     "waits": "nothing",
     "name": "A made line's voice when it is added (#51), WV-1",
     "steps": 1,
     "status": "passed",
     "note": "Passed by EDGEweb's run on 01402c9, 2026-12-28. Nothing sent or spent. docs/testing.md, WV-1"
    },
    {
     "waits": "owner",
     "ref": "RC62",
     "name": "The talking crowd: mouth shapes sent to the game, LS2-1 to LS2-6",
     "steps": 6,
     "status": "partly run",
     "note": "First run 2026-12-29 (EDGEweb): sending shapes works, also on a seated, smoking woman of the game's own, but about half were too weak, because her idle face holds the lips together. Version 2, which lets go of them, is in the game since 2026-12-30. EDGEweb runs LS2-1 and LS2-3 on it; LS2-4, does a line read as speech, is the owner's look. Then it comes out. docs/testing.md, Spike LS2"
    },
    {
     "waits": "owner",
     "ref": "RC61",
     "name": "A made line's own voice, in the game (#51), WV-4, WV-2 and WV-3",
     "steps": 3,
     "status": "partly run",
     "note": "WV-4 and WV-2 passed by EDGEweb's run in the owner's game, 2026-12-29: the missing slots file is put back, and after a restart the stand-in says the line. WV-3 is left: the owner listens and looks at the lips. docs/testing.md, WV-3"
    },
    {
     "waits": "nothing",
     "name": "The filled magnifier, SF-30",
     "steps": 1,
     "status": "passed",
     "note": "Passed by EDGEweb's run on f75fabf, 2026-12-28. docs/testing.md, SF-30"
    },
    {
     "waits": "nothing",
     "name": "A click through what draws nothing (#65), CT-1 and CT-2",
     "steps": 2,
     "status": "passed",
     "note": "Passed by EDGEweb's run on 01402c9, 2026-12-28, and glass and the dumpster again on 8497cf5, 2026-12-29. Hair smeared the outline there; mended the same day (ef88d5c), seen by REDcode's session, and clean on hair, glass and the dumpster's decals in EDGEweb's run on 3fc4c0a, 2026-12-30. docs/testing.md, CT-1 and CT-2"
    },
    {
     "waits": "nothing",
     "name": "Packing any project, with others added (#67), PK-1 and PK-2",
     "steps": 2,
     "status": "passed",
     "note": "Passed by EDGEweb's run on f75fabf, 2026-12-28. docs/testing.md, PK-1 and PK-2"
    },
    {
     "waits": "nothing",
     "name": "EDGEanim updates its app, and goes through EDGEdeck, GA-9 to GA-14",
     "steps": 6,
     "status": "passed",
     "note": "Passed by EDGEweb's run, 2026-12-28: GA-9, GA-10, GA-12 and GA-13 on ec948d7, GA-11 and GA-14 on f75fabf after a fix. docs/testing.md"
    },
    {
     "waits": "nothing",
     "ref": "RC60",
     "name": "EDGEanim installs its app into the running game, GA-7 and GA-8",
     "steps": 2,
     "status": "not run",
     "note": "Closed without a run, 2026-12-29: covered by GA-1 to GA-6 and by REDnode's own pick-up of new app folders; EDGEweb saw EDGEanim 0.2.0 running in the real game that day. Install with the game running was not seen. docs/testing.md, GA-7 and GA-8"
    },
    {
     "name": "Pack and Play and Show in Game with REDnode's MCP server off (#55), EC-1 to EC-6",
     "ref": "RC57",
     "waits": "owner",
     "steps": 6,
     "status": "not run",
     "note": "Built 2026-12-24 (57924b7), for REDnode's request of the owner's ask of 2026-12-16: the swap goes to REDnode's editor channel, which asks the player once per game session; an older REDnode gets it through its MCP server as before. 167 unit checks pass; tried against REDnode's own channel code outside the game and in VS Code with a stand-in channel (12 of 12). Needs the game with REDnode 0.101.0 or later. docs/testing.md, Pack and Play with REDnode's MCP server off"
    },
    {
     "name": "An open file is one tab, and a mesh follows its file (#61, #59), FO-1 to FO-5",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "note": "Passed by script in VS Code, 2026-12-24 (b8dd082): 22 of 22 checks, after one fix. No step for the owner. docs/testing.md, An open file is one tab, and a mesh follows its file"
    },
    {
     "name": "EDGEanim: two or four views at once, and the side panel as a drawer, MV-1 to MV-10",
     "ref": "RC56",
     "waits": "nothing",
     "steps": 10,
     "status": "passed",
     "note": "Passed: the last Looks, MV-9, answered by the owner on EDGEweb's results page on 2026-12-28 (Yes). Before that: MV-9 as expected by EDGEweb's script on 2026-12-28 (edgeanim e623f85, redcode 9616ed3); its Look is the owner's. MV-1 and MV-2 passed (the owner, 2026-12-24); MV-4, MV-5, MV-7, MV-8 and MV-10 as expected by EDGEweb's script the same day (fd9f324). MV-6 failed there (Swap to Eyes showed Key View and Auto Key only when the time moved), fixed in 144734e and as expected on EDGEweb's rerun the same day. MV-3's Look passed (the owner, 2026-12-25). Left for the owner: the Look of MV-9. Built 2026-12-24 at the owner's word (d4a8a8d, 4c823db). docs/testing.md, Two or four views at once"
    },
    {
     "name": "EDGEanim: positions in numbers, Hold Here and Auto Key, NP-1 to NP-8",
     "ref": "RC55",
     "waits": "nothing",
     "steps": 8,
     "status": "passed",
     "note": "NP-6 passed by EDGEweb's run, 2026-12-28, on ec948d7 (the pair 0.5 m and 1.8 m apart: her palm on her chest at the clicked spot, the elbow at her side, nothing through her back); NP-3 looks right there too. NP-6 failed in EDGEweb's rerun on 0edae28 (2026-12-28): the numbers were right, but her hand went in through her back. Fixed in ec948d7 the same day (a click on a chest copies the spot of skin, a hand pasted there lies flat on it, the elbow keeps clear of the body), seen in a test copy of VS Code from the front, the sides and behind. NP-3, NP-5 and NP-7 passed (the owner, 2026-12-28). Before that: NP-1 to NP-7 as expected by EDGEweb's script on 2026-12-28 (edgeanim e623f85, redcode 9616ed3); NP-8 failed there, and as expected on 9df36a9 the same day; Ctrl+Z straight after Revert fixed in 95ecbed, for EDGEweb's next run. Built 2026-12-24 at the owner's word, for pairs and fights: a bone's position copied and pasted (also from the other person of a pair and into their tab), a hand or foot held on its spot while the body moves, camera keys by themselves, camera clips that ease in and out, H hides the tracks. Also fixed: one arm jumped when the other's clip blended out. Checks pass, the page tried in Chrome. Not run in VS Code. docs/testing.md, Positions in numbers, Hold Here and Auto Key"
    },
    {
     "name": "EDGEanim: the words animation and clip, Ctrl+S applies, Pack and Play asks, EA-1 to EA-5",
     "ref": "RC54",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "note": "Passed: the last Looks, EA-1 and EA-2, answered by the owner on EDGEweb's results page on 2026-12-28 (Yes to both). Before that: EA-1 to EA-5 as expected by EDGEweb's script on 2026-12-28 (edgeanim e623f85, redcode 9616ed3); the Looks EA-1 and EA-2 are the owner's. Built 2026-12-24 from the owner's asks: Ctrl+S on an animation applies its timeline, a Pack and Play button on EDGEanim's Project view, a question about changes not applied, one word for the whole (animation) and one for a piece (clip), the Add dropdown in two groups, and two fixes (unapplied changes kept playing after a save, no bone marked on opening). Checks pass, the page tried in Chrome. Not run in VS Code. docs/testing.md, The words animation, clip and track"
    },
    {
     "name": "A tool's section and live materials in the 3D view (#62, #63, #64), MS-1 to MS-16",
     "ref": "RC53",
     "waits": "nothing",
     "steps": 16,
     "status": "passed",
     "note": "Passed: the last Looks, MS-2 and MS-12, answered by the owner on EDGEweb's results page on 2026-12-28 (Yes to both). Before that: MS-1 to MS-16: as expected by EDGEweb's script on 2026-12-28 (redcode 9616ed3, EDGEkit 1.143.4); the Looks MS-2 and MS-12 are the owner's. Built 2026-12-22 for EDGEfab's Match Materials, the owner's priority (REDcode main 1a7af75): setModelMaterials, setModelSection, updateModelRow and onModelEvent on a GLB a tool opened. Read by a second agent, its findings fixed. Typecheck, build and 153 unit checks pass; the page tried in Chrome with a stand-in host. The section and Submeshes are tabs since 2026-12-24 (#63, 86a4828), and one selection is shared by the rows, Submeshes and the model (#64, 6db4eb0; the part itself outlined, 948abb8), both tried in Chrome the same way; EDGEfab tried #64 in VS Code at 6db4eb0. A .mesh is refused for now. docs/testing.md, A tool's section and live materials in the 3D view (#62)"
    },
    {
     "name": "The wiki's books: side bar header and integrated browser, BK-1 to BK-5",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "note": "Passed: BK-1 to BK-5 by EDGEweb's script on 2026-12-24 (fd9f324, EDGEkit 1.143.4); the plain copy in VS Code shows no error and no book in the header, as meant (the owner saw the error gone the same day). docs/testing.md, The wiki's books"
    },
    {
     "name": "Actions on a clicked part (#57), PA-1 to PA-9",
     "ref": "RC58",
     "waits": "nothing",
     "steps": 9,
     "status": "passed",
     "note": "Passed: the last Looks, PA-2, answered by the owner on EDGEweb's results page on 2026-12-28 (Yes). Before that: PA-2 as expected by EDGEweb's script on fb1efd2 (2026-12-28), with new pictures; its Look is the owner's. A right-click selects the part since #64, so its cyan box doubled the yellow outline; the box is gone and the Look asks about the outline. PA-1 to PA-9 as expected by EDGEweb's script on 2026-12-24 (fd9f324, EDGEkit 1.143.4); PA-2's Look is asked again (the owner, 2026-12-25, found the test tool's row Say Where I Clicked unclear and too long; it is Show Position since 1d6be04, and only the Opens Test has it). Built 2026-12-21 for EDGEfab's GM3 (23e05b0, 7531462). docs/testing.md, Actions on a clicked part (#57)"
    },
    {
     "name": "Colour only in the 3D view (#56), CO-1 to CO-3",
     "waits": "nothing",
     "steps": 3,
     "status": "passed",
     "note": "As expected by EDGEweb's script on 2026-12-28 (redcode 9616ed3, EDGEkit 1.143.4), with EDGEmat 50c7b03. Built 2026-12-24 for EDGEmat's request: the textures' own colours, no light, to compare with the game. Exact by the pixel in Chrome on the view's own page, a coat, a glow and a live shader included. VS Code with the Opens Test and EDGEmat, no game. docs/testing.md, Colour only in the 3D view (#56)"
    },
    {
     "name": "A tool's 3D tab after a window reload (#66), RS-1 to RS-4",
     "waits": "nothing",
     "steps": 4,
     "status": "passed",
     "note": "Passed by script in VS Code, 2026-12-25 (4c82ad2), with the Opens Test's models. EDGEfab's half is EDGEfab's to build. docs/testing.md, A tool's 3D tab after a window reload"
    },
    {
     "name": "The filled funnel, folders folded under a filter, the word beside the title and the cyan focus ring (SF-24 to SF-29)",
     "waits": "nothing",
     "steps": 6,
     "status": "passed",
     "note": "As expected by EDGEweb's script on 2026-12-28 (redcode 9616ed3, EDGEkit 1.143.4), with the theme 7e14725. SF-28 and SF-29 added 2026-12-26 (ebc7821), the owner's answers: search or filter said beside a view's title as well as in full above the rows, and one cyan focus colour in the REDnode HUD theme (SF-29 needs the theme's build). Built 2026-12-25 (1d6be04), the owner's two rules for every EDGE tool. SF-25 as expected by script in VS Code, in REDcode's Project view and EDGEanim's Library; the other views, SF-26 and SF-27 are for EDGEweb's next run. docs/testing.md, Search and Filter in the side bar"
    },
    {
     "name": "Search and Filter in the side bar (SF-1 to SF-23)",
     "waits": "nothing",
     "steps": 23,
     "status": "passed",
     "note": "Passed: SF-1 to SF-23 by EDGEweb's script on 2026-12-24 (fd9f324, EDGEkit 1.143.4), TweakDB and item hits included; SF-3's Look by the owner on 2026-12-21. docs/testing.md, Search and Filter in the side bar",
     "ref": "RC52"
    },
    {
     "name": "Run Game in Tab: three rarer cases",
     "ref": "RC51",
     "steps": 3,
     "status": "passed",
     "note": "Passed 2026-12-20: GT-R3 by this session with the owner's game, GT-R4 and GT-R5 by the owner. After the review's fixes (2196aab): the docking code changed since RC50 passed. Checks pass, over a real REDbridge on stand-in windows too. docs/testing.md, Run Game in Tab over REDbridge"
    },
    {
     "name": "Run Game in Tab over REDbridge (#58)",
     "ref": "RC50",
     "steps": 11,
     "status": "passed",
     "note": "Passed 2026-12-20 by the owner on 72d6e22, GT-1 to GT-10 and GT-R1. The owner, 2026-12-20, by EDGEfx's button: a game already running stayed behind VS Code until Alt+Tab. Fixed the same day (5870083), with its size set before it is docked; retest GT-R1, then GT-1 to GT-10. Built 2026-12-20 (d46665d) for 0.10.20 at the owner's word: REDbridge's window.* in place of the helper script, and REDcodeApi.gameTab for EDGEfx. Checks pass on stand-in windows; never on the real game. If it fails, the release goes on with the command hidden. docs/testing.md, Run Game in Tab over REDbridge"
    },
    {
     "name": "The wiki from each view",
     "waits": "nothing",
     "steps": 7,
     "status": "passed",
     "note": "Built 2026-12-11 at the owner's request (5d9e87e, f102b6a): a book button on each REDcode view's title bar and on its editor tabs opens the wiki page on it in an editor tab (Simple Browser), and REDcode: Open the Wiki. Script: npm run check:wiki, 29 of 29 against the live wiki. WK1 to WK7 as expected by EDGEweb's script on 2026-12-11 (every button driven, each heading checked live): passed (docs/testing.md, The wiki from each view). The too-new clip message (4ee6f66) as expected the same night. The same asked of EDGEmat #26, EDGEdeck #19, EDGEwave #16, EDGEfab #13, EDGEhack #6, EDGEquest #11, EDGEbuilder #14"
    },
    {
     "name": "The world index (W1)",
     "waits": "nothing",
     "steps": 7,
     "status": "passed",
     "note": "Built 2026-12-10 and 11 (c61f008, eaec700): REDcode: Build World Index and Rebuild World Index, with progress, Cancel and going on after a stop. Unit check 103 of 103; the whole game built against REDbridge 0.23.0 by the probe w1.mjs in 30 min, 8.28 M things, 913 MB, a 268 m box in 89 ms; 4 sectors failed (REDbridge #30). On REDbridge 0.24.0 (2026-12-14) a whole build read 26,350 of 26,350 sectors, 0 failed, 8,287,382 things, 914 MB, in 21 min; REDbridge #30 closed.WI1, WI3, WI4 and WI7 as expected by EDGEweb's script on 2026-12-11 (a scratch index folder, f102b6a), WI2 partly (the count seen). WI1, WI2's second half, WI5 and WI6 as expected by EDGEweb's script on 2026-12-14 (75c08b6, a scratch index): a game file opened during the build, the whole build in 20 min, 8,276,698 things, the same 4 sectors named in the log, Show Folder. Passed. The jumping time left is fixed (54ed5d3: the whole build's pace)"
    },
    {
     "name": "Hair cards (#50)",
     "waits": "nothing",
     "steps": 4,
     "status": "passed",
     "note": "Changed 2026-12-11 (37e5956): a cut-out (alphaMap without decal) is alpha tested and writes depth, so hair cards draw by distance; every rendered material was already two-sided, so no doubleSided field. Script check 5 of 5; HC1 to HC3 as expected by EDGEweb's script (95eb693, EDGEmat 5642c8f); HC4 yes by the owner on 2026-12-11 (hair all round, the harder edges fine). Passed; #50 open until released (docs/testing.md, Hair cards (#50))"
    },
    {
     "name": "Tool annotations (#49)",
     "waits": "other",
     "steps": 1,
     "status": "not run",
     "note": "Built 2026-12-10 (406b7a1, 15c8af6): MCP annotations on every redcode-mcp tool, so Codex asks only before game_start, game_stop, anim_generate and script_run. Checked by an MCP client and by EDGEweb's script (tools/list: 36 read only, 25 writes, 4 asked). Waits on EDGEchat's Codex probe (docs/testing.md, Tool annotations (#49))"
    },
    {
     "name": "Make for V (PS1)",
     "waits": "nothing",
     "ref": "RC26",
     "steps": 23,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-16, G1 and G2 in the game last.V1 and V2 run by the owner (2026-12-05): the walk made and played. Raised and built the same day: block names kept inside their blocks, the Edit tab and the timeline selecting each other's block (same-clip blocks outlined), block edges with [ and ], Play Block, block tooltips; checked in Chrome on phone_ws_v. Also asked and built: Trim Left and Right at the time marker (a track or all, Move to Start after Trim Left) and Duplicate Track, checked in Chrome. Also asked and built: Loop on a clip (<name>_loop, played after the clip by the EDGEanim pack's workspot) and Repeat n, checked against REDbridge and in Chrome. Left: V3 to V6, G1, retests V-R1 to V-R5 and T-R1 to T-R5, L1 passed (the owner; Blend back built from it, L5), L2 to L5 with G2 (the loop in the game: REDnode's play-once-then-next unverified). Owner item (RC26). By script (EDGEweb, night of 2026-12-05): V3 to V6, V-R1 to V-R5, T-R1, T-R3, T-R5 and L2 to L5 as expected; T-R2 (Ctrl+Z needed a click) and T-R4 (the track menu off the window) fixed in ed716a8, with the fit following the clip; retests T-R6, T-R7, V-R6 and L6 can run by script (EDGEweb). The looks and G1, G2 are the owner's. T-R6, T-R7, V-R6, L6 and W4 as expected by script (EDGEweb, night of 2026-12-05, ed716a8); the two things seen on the way (focus after a track menu item, Escape on the menu) fixed in f7edbda, retests T-R8 and T-R9 can run by script (EDGEweb). T-R8 and T-R9 as expected by script (EDGEweb, night of 2026-12-05, f7edbda). L5, the owner (2026-12-07): no answer, the pictures showed no movement (the phone idle moves a median 0.3 mm a frame). Measured instead: phone_loop_v has no Blend back, a 3.1 mm jump at the seam; with Blend back it stayed 3.1 mm, since the blend ended a frame early. Fixed (f671a9b): 0.0 mm. The owner turns on Blend back, Applies and watches it go round. L5 (Blend back goes round with no jump) passed by the owner on 2026-12-15. V-R1 to V-R5, T-R1 to T-R5 (with V3), V4 to V6 and L2 to L4 passed by the owner on 2026-12-16; left: G1 and G2 in the game. V6's car stood still because its clips move no bones: the view now says so."
    },
    {
     "name": "Workspots in the animation view (PS0)",
     "waits": "nothing",
     "ref": "RC25",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-05. Unit check, REDbridge scripts and the viewer in Chrome over a real REDbridge pass (46 rows, V's female body playing the phone clips, Play Through 1 to 3 of 17, the woman_base switch); not run in VS Code. Owner item (RC25). W1 to W7 as expected by script (EDGEweb, night of 2026-12-05, 6cfae3e), three wording notes fixed (ed716a8); the owner's run is still to come. Passed by the owner on 2026-12-15, W1 to W7."
    },
    {
     "name": "Camera probes (CD1, CD2, CB1, CB2)",
     "waits": "nothing",
     "ref": "RC24",
     "steps": 4,
     "status": "passed",
     "note": "Done 2026-12-21 (the owner): CD2, the mouse does not turn the view while a clip with camera keys plays; CB1, behind V the first person body shows without a head (a view from outside needs a camera of its own, as the pair's Action Camera); CB2, Stop puts first person back. CD1 passed 2026-12-05. CD1 passes (the owner, 2026-12-05): with cam_down_v playing, V looks down and sees her body during the workspot, so a clip's camera keys alone give the first person look down (PS2, PS4 rest on it). Left: CD2 (does the mouse still turn the view while it plays), a one-line answer; CB1 and CB2 are optional. Owner item (RC24)."
    },
    {
     "name": "Phone probe (PP1 to PP4)",
     "steps": 4,
     "status": "passed",
     "note": "PP1 to PP4 pass (the owner, 2026-12-05): an item event fires through world.useWorkspot(\"player\"), and a retargeted NPC clip plays on V with its phone. Neither clip is usable for EDGEmobile as it is; the scene is to be built in EDGEanim (the arm pasted from the NPC clip, the view posed, the phone spawned), which needs V's first person view and the phone in REDcode's animation view (TL9, TL8)."
    },
    {
     "name": "When REDbridge stops (RS1 to RS3)",
     "waits": "nothing",
     "steps": 3,
     "status": "passed",
     "note": "RS1 to RS3 pass by script (EDGEweb, night of 2026-12-04): on 0.21.0 the overflow came on the third read, REDbridge was ended, started again with a warning, the marker left and searches answered; reopened, the body drew without the graph; on REDbridge main 39b2d4b (#28's fix, unreleased) the graph read nine times with no stop. Fixed from it (d2b45f9): the warning names .NET's last words instead of \"exit code null\", and a .NET exception at start (0xE0434352) is put down to REDbridge's files, not a missing runtime. RS-R1 and RS-R2 pass by script (EDGEweb, night of 2026-12-04, ed742be): the crash warning names \"Stack overflow.\"; a broken install says so, with Install REDbridge. Found: a broken install raised two or three messages; fixed (89b620f), it is no longer started again by itself and shows one. Retest RS-R3, editor only, not run (docs/testing.md, When REDbridge stops) RS-R3 can run by script (EDGEweb); holds up the test, not a release. RS-R3 as expected by script (EDGEweb, night of 2026-12-05, 6cfae3e) but for the status bar, which read \"bridge error\"; fixed (d015367), retest RS-R4 can run by script (EDGEweb). RS-R4 passes by script (EDGEweb, night of 2026-12-05, d015367): one error, the status bar \"bridge failed to start\", at start and after Restart REDbridge. Every step and retest has passed."
    },
    {
     "name": "EDGEwave's sounds in the Library view (#45)",
     "steps": 6,
     "status": "passed",
     "note": "W1 to W6 pass (REDcode c403e56, EDGEwave 516037e): the buttons with EDGEwave, the sound added to a project and put on the Desk by EDGEwave, only Reveal without it. REDcode now also honours EDGE_LIBRARY_CONFIG, EDGEwave's test hook (94b25e1). Ships with the next REDcode release; the buttons need an EDGEwave release after 0.3.0 (docs/testing.md, EDGEwave's sounds in the Library view)",
     "ranBy": "EDGEweb by script, night of 2026-12-04"
    },
    {
     "name": "The game tools ask first (#44)",
     "waits": "nothing",
     "ref": "RC22",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-03 (dcc0312, redcode-mcp Unreleased): game_start and game_stop make Claude Code ask before every call, in every permission mode, auto included; game_status does not. Checked by an MCP client only. Needs the game; a Claude Code session in the REDcode folder after npm run mcp:build, in auto mode (docs/testing.md, The game tools ask first (#44), Q1 to Q4) Q1 to Q4 passed by the owner, 2026-12-17."
    },
    {
     "name": "Sector materials M2 (EDGEmat's Desk edits on the picked thing)",
     "steps": 8,
     "status": "passed",
     "note": "The owner, 2026-12-02: M2-3 and M2-4 pass by eye (a swatch picked; EDGEmat's colour filter finds nothing on world surfaces, filed as EDGEmat #20). Built 2026-11-30: Open in EDGEmat puts the picked thing's mesh on the Desk and the sector view draws it from the Desk's copy, redrawn as it changes. Type check and build only, not run in VS Code; needs EDGEmat 0.3.4, no game (docs/testing.md, M2-1 to M2-8). EDGEweb by script, 2026-11-30: M2-1 to M2-8 as expected by the notes and the picked thing; two looks not checked by eye (the other copies staying flat in M2-3 and M2-4). The looks L-M2-1 (\"Looks right\") and L-M2-3 (\"Yes\"): the owner on EDGEweb's results page, 2026-12-12"
    },
    {
     "name": "Sector overlaps O2 (a layer draws only what matched, Full)",
     "steps": 9,
     "status": "passed",
     "note": "EDGEweb by script, 2026-11-29 (main da96b9c, REDbridge 0.21.0): O2-1 to O2-4 and O2-6 to O2-8 as expected; O2-9 as expected by script 2026-12-02 (a coarser sector turned on as a layer is drawn whole). O2-5 passes (the owner, 2026-12-02, after a REDbridge that stopped mid-session was restarted); its tint changed to dark red at the owner's ask and O2-R1 passes the same day; the tint is now the modder's choice (a swatch with a colour picker in the Overlaps tab), and its retest O2-R2 passes (the owner, 2026-12-02). A layer's markers are not drawn, as before (docs/testing.md, Sector overlaps O2)"
    },
    {
     "name": "A modder's report: copies, metres, proxies (the sector tree and view)",
     "steps": 15,
     "status": "passed",
     "note": "EDGEweb by script, 2026-11-29 (main da96b9c, REDbridge 0.21.0): R1, R2, R3, R5, R6 and R9 as expected. Left: R4's paler copies and R7's Streamed look (the owner's), R8's count of 5 more not checked. Found: the 3D search selected every thing of a cooked node for a mesh name inside it; fixed 2026-11-30 (32b6410), retest RC14-S1 not run (docs/testing.md, A modder's report) The search retest RC14-S1 as expected (EDGEweb, 2026-11-30). The owner, 2026-12-04: R1 to R3 pass; R4 stopped, no way from a copy in the tree to it in 3D. Built the same day (e72aef0): Show in 3D on an entry, 3D on each copy, Show in 3D in the tree's menu, Back and Forward in the tree; R10 to R13 and R4's new route. Then R4 to R9 pass (the owner, 2026-12-04), with one ask, a copy button for the Properties heading's path: built the same day (7099d67), R14. R10 to R14 pass (the owner, 2026-12-04), with one finding: the To Tab tree came back empty after a window reload; fixed the same day (5e0f453, type check and build only), retest R15 passes (the owner, 2026-12-04): R1 to R15 passed."
    },
    {
     "name": "Body deformation graph (Muscles on the base bodies)",
     "steps": 5,
     "status": "passed",
     "note": "Passed 2026-11-26 by the owner, steps 1 to 5 (\"It looks a lot better\"); matched to the game by script within a median 1.6 mm, the bulges' rule open (docs/testing.md)"
    },
    {
     "name": "Use in Timeline (a game clip onto the made clip's timeline)",
     "steps": 5,
     "status": "passed",
     "note": "EDGEweb by script, 2026-11-27: U1 to U4 pass; U5 said \"Webview is disposed\" (a closed tab stayed listed as a timeline), fixed the same day, not run again (docs/testing.md) Superseded: U5 ran as expected by script on 2026-11-29 (docs/testing.md), and Use in Timeline is part of Animation Timeline TL2 to TL4, passed. Holds up nothing."
    },
    {
     "name": "Clip search (find game clips by words)",
     "steps": 8,
     "status": "passed",
     "note": "Passed 2026-11-27 by EDGEweb's session by script (S1 to S8; the read took 138 s). Two fixes from it, not run again: Cancel answers the form at once, and the line after Read Clips is no longer in the error colour (docs/testing.md)"
    },
    {
     "name": "Sector search (released in 0.10.17 without a test)",
     "steps": 5,
     "status": "passed",
     "note": "Passed 2026-11-27 by EDGEweb's session by script (SR1 to SR5), after the fix its first run raised on 2026-11-26: classes and cooked or instanced meshes are found too (docs/testing.md)"
    },
    {
     "name": "Sector overlaps O1 (thing-to-thing matching, Why, Area)",
     "steps": 12,
     "status": "passed",
     "note": "EDGEweb by script, 2026-11-27 and 28: steps 1 to 11 pass (the modder's example no longer listed; Why, Helpers, Proxies, Nearby, Area by Camera, numbers and handles, a layer still listed staying on); step 12 partly: Coarser levels could not be turned off while loading (26 min), fixed 2026-11-29, retest O1-R1 not run (docs/testing.md) O1-R1 as expected (EDGEweb, 2026-11-29: a click stops the coarser load) but for the button's label, changed 2026-11-30, not run; Coarser levels to the end not run The Coarser levels label as expected (EDGEweb, 2026-11-30). Left: Coarser levels to the end (about 30 to 50 min of exports), which can run by script (EDGEweb); nothing in it needs the owner. Since f7dbe28 (2026-12-05): REDbridge 0.23.0 is the minimum and the origin rule for an instanced occluder at 0, 0, 0 is gone (REDbridge #25); checked by o1-check on 0.23.0 (30 sectors, 39 with Helpers, nothing left out, no exterior_-6_6_0_1). Retests O1-R2 and O1-R3, editor only, not run; they can run by script (EDGEweb). O1-R2 and O1-R3 as expected by script (EDGEweb, night of 2026-12-05). Coarser levels to the end running. Coarser levels to the end (EDGEweb, 2026-12-05 and 06): reached the end on a warm cache with all five steps as expected, but slow (141 min not finished from a cold cache; a second load 7.1 min). Causes found and fixed 2026-12-06 (5750b13): each export read WolvenKit's growing archive and raw folders again, and eight meshes with no .glb were tried once per sector; measured outside VS Code: 274 s cold, 13 s warm. Retest O1-R4 can run by script (EDGEweb). O1-R4 (EDGEweb, 2026-12-06): a cold load 613 s, a warm one 65 s, as expected in shape; the bar's wording on a warm load and its count fixed in 32f3117, retest O1-R5 by script; 10 meshes fewer than the night before, not from the export (30 of 30 exports the same byte for byte), likely the old cache: asked of EDGEweb. The 10 were Windows' 260-character limit on WolvenKit's export paths, fixed 2026-12-06 (exports in a short temp folder). O1-R5 and O1-R6 as expected (EDGEweb by script, night of 2026-12-06, 39a410b): an empty cache 589 s with all ten back, a warm one 87 s, the bar's total right (the opened sector's own meshes are drawn before the load). So step 12 passes, and O1 passes (docs/testing.md, Sector overlaps O1)."
    },
    {
     "name": "The tree in its own tab (To Tab, the Sector view)",
     "steps": 9,
     "status": "passed",
     "note": "Passed 2026-11-26 by the owner (F5, \"looks good\"); the bottom panel's tab renamed from REDcode Tree to Sector after it; in sector-view.md part 4 (docs/testing.md)"
    },
    {
     "name": "The mesh viewer's EDGEmat materials (#6)",
     "steps": 5,
     "status": "passed",
     "note": "Passed 2026-11-25 by EDGEweb's session by script with EDGEmat 0.3.4 (E1 to E5, the pictures looked at by the REDcode session): EDGEmat's look, a recolour in EDGEmat redrawn in REDcode's open tab; one note fixed (EDGEmat's note under Flat colours), not run again (docs/testing.md)"
    },
    {
     "name": "Sector layers L2 and L3",
     "steps": 10,
     "status": "passed",
     "note": "Passed 2026-11-25 by EDGEweb's session by script (L2-1 to L3-6, no game, nothing judged by eye), and the retest of its three fixes (docs/testing.md, Sector layers L2 and L3)"
    },
    {
     "name": "Choosing bones (TL10)",
     "waits": "nothing",
     "ref": "RC21",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "The looks (CB1, CB2) passed by the owner on 2026-12-16. Built 2026-12-02: chosen bones in the Bones tab (click, Ctrl+click, Shift+click, Ctrl+click on joints in the view; Group, Grow, Shrink, Children, Only, Clear), lit in the tree and the view, and a clip laid on them alone (the Add form's On N chosen bones, a block's On list). CB1 to CB10 run by script by EDGEweb on 2026-12-03: as expected but CB2 (Children took the body's muscle helpers, 37 not 20), fixed the same day; the retests CB-R1 to CB-R3 (with Shrink's count fixed again) and TL-R1 (a move near the clip's end kept inside it) as expected by script; (docs/testing.md, Choosing bones (TL10))."
    },
    {
     "name": "Old sector copies (the notice, the update, Show in Game's numbers)",
     "waits": "nothing",
     "ref": "RC38",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-16: the copy updated, packed, and the sign glows in the game again. Their changed material on it shows in the running game too, without a restart (Sector materials M3a).Asked by the owner 2026-12-16 and built the same day: Show in Game landed on a fence, since their project's sector copy came from before the game update of 2026-12-08 and has other entry numbers. REDcode now says when a copy is old, updates it once confirmed (backup kept), and translates the numbers. 106 unit checks and the whole flow on a copy of the project with the real game files pass; not run in VS Code (docs/testing.md, H11 to H15; docs/design/sector-tools.md, Old sector copies)"
    },
    {
     "name": "Show in Game with EDGEbuilder closed",
     "waits": "nothing",
     "ref": "RC37",
     "steps": 1,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-16, the message reworded to their words after it.Found by the owner 2026-12-16: Show in Game said EDGEbuilder was not in the game when it was only closed. Fixed the same day: it offers to open it, then flies there (docs/testing.md, Sector layers L4 and Sector Tools L1, H10)"
    },
    {
     "name": "EDGEmat's live material shader (#43)",
     "waits": "nothing",
     "ref": "RC20",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "L1 to L3, the looks, passed by the owner on 2026-12-16.Built 2026-12-03 (REDcode #43, for EDGEmat's M5): EDGEmat's GLSL run in the mesh and sector views, numbers set in place while dragging, the baked maps when a shader fails. The script check in Chrome passes; L1 to L5 run by script by EDGEweb on 2026-12-03 with EDGEmat 634e09b, every step as expected (L2 and L3 with the setup opened from Game Assets); the look is the owner's. Main raised to 0.10.19 so a VSIX from it gets the numbers-only events (docs/testing.md, EDGEmat's live material shader (#43)) Left: the look, the owner's: owner item (REF:mats)."
    },
    {
     "name": "The sector view's place after a window reload",
     "waits": "nothing",
     "ref": "RC39",
     "steps": 1,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-16.Asked by the owner 2026-12-16 and built the same day: the tab keeps its camera, selection and Materials over a reload. Checked in Chrome on the real view; not run in VS Code (docs/testing.md, Glass and glow, G-R2)"
    },
    {
     "name": "Glass and glow in REDcode's own views (#42)",
     "waits": "nothing",
     "ref": "RC20",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "The looks passed by the owner on 2026-12-16; a glow's halo (bloom) is kept for later (docs/design/sector-materials.md).Added 2026-12-03 for EDGEmat's side of #42: a game neon sign with glows and a glass part in REDcode's own mesh view, the sector view's picked thing with Materials, and the fallback without EDGEmat. Run by script by EDGEweb on 2026-12-03: after EDGEmat's fix (13d9f07, EmissiveColor1) as expected but G6's sector half, where parts with no rendered material drew black; fixed 2026-12-04 (drawn plain grey), retest G-R1 (docs/testing.md, Glass and glow in REDcode's own views (#42)) G-R1 as expected by script (EDGEweb, 2026-12-04): the tubes and clips plain lit grey, the frame flat grey as the bundled edgemat-core draws world multilayered materials; the looks are the owner's. Owner item (REF:mats)."
    },
    {
     "name": "Copy and paste across clips (TL10)",
     "waits": "nothing",
     "ref": "RC21",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "The looks passed by the owner (W7 on 2026-12-15, CP2 on 2026-12-16).Built 2026-12-04: Ctrl+C in any animation tab copies what was selected last (a block, the chosen bones' pose, or their motion over a range set with I and O or Shift+drag on the ruler); the host keeps it; Ctrl+V on a made clip's timeline pastes a held pose with blends, an animation block on the bones, or the block. anim-core's check:timeline 41 of 41 and a two-tab page check in Chrome pass; CP1 to CP9 not run (docs/testing.md, Copy and paste across clips (TL10)) EDGEweb by script, 2026-12-04 (eb80c2a): CP1 to CP9 as expected, four findings fixed the same day (faa0da3): Ctrl+C after a click on the Bones tab, a pasted block now kept inside the clip, the range chip cyan, and the longer game clip stand__2h_fists__01 (6.53 s) for the range; retests CP-R1 to CP-R4 not run (docs/testing.md, Copy and paste across clips). Retests CP-R1 to CP-R4 pass (EDGEweb by script, night of 2026-12-04): Ctrl+C after the Bones tab, the cyan chip, a 1.2 s motion from stand__2h_fists__01, pasted blocks cut to end with the clip. Every step as expected by script; left: the hand's look (the owner's). The pasted motion's look is covered by the owner's W7 (2026-12-15); left: CP2, a pasted pose. Owner item (REF:tl10)."
    },
    {
     "name": "Hand poses (TL10, first part)",
     "waits": "nothing",
     "ref": "RC21",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-16, HP8 in the game included. Three things seen in the hand's skin (a point at the heel with the wrist turned, a sharp knuckle and the finger passing into itself at the end of a curl) are kept for later as Bodies B2c.Built 2026-12-02: the game's own hands (Fist, Relaxed, Open, Phone grip) read from the modder's game, with Amount and Wrist in the grabbed hand's corner, and Curl toward the game's fist (the fix for R4's thumb and middle joints). anim-core's check:hands passes, 23 of 23 (a held fist plays the game's moment within 0.023 degree). HP1 to HP8 run by script by EDGEweb on 2026-12-03: as expected but HP4's Phone grip, whose first drag came while the pose was read (Amount now waits; retest HP-R1 as expected by script); the hands' looks and HP8's game part are the owner's (docs/testing.md, Hand poses (TL10, first part)) Left: the hands' looks and HP8 in the game, the owner's: owner item (REF:tl10)."
    },
    {
     "name": "Animation Timeline TL2 to TL4",
     "steps": 11,
     "status": "passed",
     "note": "T1 to T10 pass (EDGEweb by script, 2026-11-25); T2 and T3 pass (the owner, 2026-11-26); retests R1 to R13 and trimming a move's end pass (EDGEweb by script, 2026-11-27); Use in Timeline U1 to U5 and Clip search S1 to S7 pass. Saved as you go (unapplied steps kept in the clip's record, the owner's choice of 2026-11-28): D1 to D7 pass (EDGEweb by script, 2026-11-28), with one fix (the status line after Revert), retest not run. R4 (the Fist slider at Undo) and S8 (Cancel on Read Clips) still differed; fixed again 2026-11-29, not run. The looks are the owner's; G1 to G6 not run; T11 needs the game (docs/testing.md) EDGEweb by script, 2026-11-29: the retests D-R1, D-R2, R4's Fist after Undo, S8's Cancel and D7 with overDraft all as expected. Left: the looks (the owner's) and T11 (the game). The owner, 2026-12-02: T4 passes; R4's Undo passes, but the fist is not yet natural (the thumb curls outward, the middle joints too stiff; for TL10). T11 passes in the game (the owner, 2026-12-02): every step has passed."
    },
    {
     "name": "A mesh on a given look (#38)",
     "steps": 6,
     "status": "passed",
     "note": "Passed 2026-11-28 by EDGEweb's session by script (M1 to M6, with and without EDGEmat): REDcodeApi.openMesh(path, { appearance }) for EDGEmat's View in 3D, which also switches an open tab; the test page's colours corrected after it (docs/testing.md, A mesh on a given look) M6 with white from the command as expected (EDGEweb, 2026-11-29); the dark patches on the white look are the owner's or EDGEmat's to judge."
    },
    {
     "name": "Made clips in the Library (#39)",
     "steps": 6,
     "status": "passed",
     "note": "Passed 2026-11-28 by EDGEweb's session by script (L1 to L6, L6 in EDGEdirector 0.0.35 with no project open; its same-id half not run): Add to Library on a made clip writes <name>.anim.asset as EDGEfab #7 agreed, updated by id, Add to Project brings it back as a made clip. Changed after it: Add Another's item gets a UUID and its own name, unit-checked, not run (docs/testing.md, Made clips in the Library) L4 again after its id and name change, and L6's same-id half, as expected (EDGEweb, 2026-11-29)."
    },
    {
     "name": "Sector layers L4 and Sector Tools L1",
     "steps": 9,
     "status": "passed",
     "note": "Passed by the owner: H1 to H7 on 2026-12-01 (H5 with a second F5 instance; openSector's window 0 reply fixed in the package 0.4.1), H8 and H9 on 2026-12-02. Found: the right button's look let the cursor wander onto the desktop (fixed, pointer lock; the lock granted by EDGEweb's script, the feel R1 passes, the owner 2026-12-02); Show in Game's fixed camera answered by EDGEbuilder (#9) (docs/testing.md, Sector layers L4 and Sector Tools L1)"
    },
    {
     "name": "Sector scripts: a changed script",
     "steps": 4,
     "status": "passed",
     "note": "Passed 2026-11-25 by EDGEweb's session by script (H1 to H4), and the retest of its fix (docs/testing.md, Sector scripts: a changed script)"
    },
    {
     "name": "Sector Properties tab",
     "steps": 6,
     "status": "passed",
     "note": "Passed: P1 to P6 by script 2026-11-24 (EDGEweb's session), the two fixes retested by the owner 2026-11-25 (docs/testing.md, Sector Properties tab)"
    },
    {
     "name": "Animation view: tabs, transport, Redo",
     "steps": 7,
     "status": "passed",
     "note": "Passed 2026-11-25 (the owner), with the Blender and sector tests (docs/testing.md, Animation view: tabs, transport, Redo)"
    },
    {
     "name": "Animation Editor (AE5)",
     "steps": 5,
     "status": "passed",
     "note": "Passed 2026-11-25 (the owner, B1 to B5, Blender 5.2.2). Asked for in the run and built the same day: the side column's tabs Clip, Edit and Animations, the transport as media buttons, Redo (docs/testing.md, Animation Editor (AE5))"
    },
    {
     "name": "Animation Editor (AE2)",
     "steps": 7,
     "status": "passed",
     "note": "Passed 2026-11-24 (the owner, D1 to D7), with what the run asked for: scrolling panels, a marker on the bone, the chosen step in yellow, steps changed in place, Apply rebuilding the view in place"
    },
    {
     "name": "Sector scripts",
     "steps": 15,
     "status": "passed",
     "note": "Passed 2026-11-24 (the owner, steps 1 to 15 with 3b and 3c), with what run 1 raised: ctx.selected() however a script runs, cooked nodes' meshes, Only, Back and Forward, icon buttons, the selection change on the line, and Add to Project and Apply on the game's sector. Not retested: the line under the copy's view (fixed after the run)"
    },
    {
     "name": "Sector layers (L1)",
     "steps": 9,
     "status": "passed",
     "note": "Passed: L1 to L9 by script 2026-11-24 (EDGEweb's session), the ghosted look by the owner 2026-11-25 (docs/testing.md, Sector layers (L1))"
    },
    {
     "name": "Lip Sync L1",
     "waits": "nothing",
     "steps": 10,
     "status": "partly run",
     "note": "Steps 1 to 8 and 10 pass (scripts, MCP, EDGEweb's script; the owner 2026-11-25: sound, mouth and head fine); step 9 not run, shipped untested in 0.10.17 at the owner's word (docs/testing.md, Lip Sync L1) Holds up nothing: step 9 (Add a Line) needs an ElevenLabs key, a paid service, and shipped untested at the owner's word; Lip Sync L2 will test it again."
    },
    {
     "name": "Key status",
     "steps": 7,
     "status": "passed",
     "note": "S1 to S7 pass; closing the question saves nothing (docs/testing.md, Key status)",
     "ranBy": "owner, 2026-11-22"
    },
    {
     "name": "Game tab Size selector (S1 to S5)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner, 2026-11-29",
     "note": "All five pass. Seen: a pick from Size sometimes took a few tries before the game drew at that size (cause unverified; perhaps REDbridge window.* #22); closing the tab leaves the game running, where the owner expected it to close (docs/testing.md, Run Game in Tab, the size selector)"
    },
    {
     "name": "Game tools for assistants (T1 to T5)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner, 2026-11-29",
     "note": "game_start, game_status, game_stop with the game; game_stop closed it at the first ask. Offered without REDCODE_MCP_GAME_TOOLS since (unreleased) (docs/testing.md, The game tools for assistants)"
    },
    {
     "name": "Game tab and game tools retests (R3 to R5)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner, 2026-11-29",
     "note": "Fixes from 2026-11-29: a tab whose game closed starts it again, and game_start says started only once the process is there (R3); the helper at per-monitor scaling, so the readings no longer flip 2x on a desk with mixed scales (R4); a Size pick takes at once (R5). R3 and R4 pass; R5 fails as before, but switching away from the tab and back before a pick makes it take every time, so REDcode now does that itself (retest R6) Superseded: R5's fix was retested as Game tab Size picks (R6), passed 2026-11-29. Holds up nothing."
    },
    {
     "name": "Game tab Size picks (R6)",
     "steps": 1,
     "status": "passed",
     "ranBy": "owner, 2026-11-29",
     "note": "Built 2026-11-29: the game hidden and shown again before each size change, as a tab switch does (a short blink). Five picks in a row should each take at once (docs/testing.md, The game tools for assistants)"
    },
    {
     "name": "Clips for V (AT4)",
     "waits": "nothing",
     "steps": 11,
     "status": "partly run",
     "note": "The owner, 2026-12-01 (REDnode 0.83.0): steps 1 to 8 and 10 pass; step 9 failed: V's clips played twisted, then with arms and a leg gone. Found and fixed the same day (V's clips were written with WolvenKit's SIMD encoder, which garbles rotations; now compressed, checked by check-v.mjs's round trip). Retest: V-R1 passes; V-R2 partly: the body whole, but V's first person view turned about 30 degrees. Found and fixed the same day (a GLB's motion started the Root turned, and V's camera hangs from the Root; check-v.mjs checks it). V-R4 passes (the view straight ahead). REDcode's view showed V armless (the game keeps V's arms in meshes of their own): fixed the same day, V-R6 and V-R7 pass. Every required step passes; optional steps 6, 7, 11 and retest V-R5 not run (docs/testing.md, Clips for V) Holds up nothing: every required step passes; steps 6, 7, 11 and V-R5 are optional."
    },
    {
     "name": "Animation Tools pack (AT3)",
     "steps": 11,
     "status": "passed",
     "note": "Passed 2026-11-24 (the owner, all 11 steps, run 2), with the fixes it raised: the respawn followed, feet in place without sliding, the Root held still, the character spawned on the ground (REDnode #59 asked). Next: AT3r, the pack release, on the owner's go"
    },
    {
     "name": "Animation Tools AT2",
     "steps": 9,
     "status": "passed",
     "note": "All steps pass with 3b, after fixes: the busy panel and notification, the made clip's words, New Clip and Replace Clip, Add a Clip from GLB in the menu; the drop and 45-degree turn in step 8 measured as the game's side (docs/testing.md)",
     "ranBy": "owner, 2026-11-22"
    },
    {
     "name": "Animation Probe D (in the game)",
     "steps": 6,
     "status": "passed",
     "note": "Run 2 passes: a clip Uthana made from a text prompt on the game's own skeleton plays in the game, added and replacing a game clip, no Blender. Run 1 warped the body (translation keyed on Hips only); fixed by keying every channel the game clip has (docs/testing.md, Animation Probe D)",
     "ranBy": "owner, 2026-11-22"
    },
    {
     "name": "Sector selection",
     "steps": 12,
     "status": "passed",
     "note": "All 12 steps pass, with two fixes: Ctrl+A in VS Code (its Select All ran in the page), and the volume and Isolate with Ctrl+A and Esc (docs/testing.md, Sector selection)",
     "ranBy": "owner, 2026-11-22"
    },
    {
     "name": "Sector camera",
     "steps": 10,
     "status": "passed",
     "note": "All 10 steps pass (docs/testing.md, Sector camera)",
     "ranBy": "owner, 2026-11-22"
    },
    {
     "name": "Animation Probe A (in the game)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner, 2026-11-21",
     "note": "Run 2 passes: an imported clip plays in the game, unchanged and edited in Blender. Run 1 crashed on the imported clip: WolvenKit's new set has empty fallback tables while each clip keeps fallbackFrameIndices; clearing them fixed it (docs/testing.md, Animation Probe A)"
    },
    {
     "name": "Keys (K4b)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner, 2026-11-21",
     "note": "Steps 1 to 8 pass on REDbridge 0.18.0 (the optional step 9 not run). Next for the key API: K4c, EDGEwave's pilot (EDGEwave #12), before any REDcode release with it"
    },
    {
     "name": "Edit in Blender: the warning for objects the import leaves out",
     "steps": 2,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20 (W1, W2)"
    },
    {
     "name": "Replace All (an event's sound variations)",
     "steps": 5,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20, all 5 steps, with one fix (archives swapped in through REDnode now count as the project's for Pack and Install)"
    },
    {
     "name": "Edit in Blender: skinned meshes",
     "steps": 4,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20, all 4 steps, on the base male body in Blender 5.3"
    },
    {
     "name": "Run Game without ELECTRON_RUN_AS_NODE (#24)",
     "steps": 4,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20, all four steps, with REDcode: Launch set to exe. On REDnode 0.59.1 or later it shows only that nothing broke"
    },
    {
     "name": "Library view (#23)",
     "steps": 12,
     "status": "passed",
     "ranBy": "script",
     "note": "By the EDGEweb session 2026-11-15; not tried: the unsaved-editor question, and EDGEfab refreshing its own prop"
    },
    {
     "name": "Animations A2 (#21)",
     "steps": 12,
     "status": "passed",
     "ranBy": "script",
     "note": "By the EDGEweb session 2026-11-15"
    },
    {
     "name": "Item search (#28)",
     "steps": 11,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-15, plus the owner's check"
    },
    {
     "name": "Reveal in Project (#27)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-15"
    },
    {
     "name": "Pack and Try through REDnode (#11)",
     "waits": "nothing",
     "steps": 6,
     "status": "partly run",
     "ranBy": "owner",
     "note": "A and B pass on 2.5; steps 1 and 2 (through REDswap) can run now and have not; 3 to 6 retired Holds up nothing: step 1 (a plain project swapped through REDnode's REDswap) is covered by No Red Hot Tools, passed 2026-11-10; step 2 (a sound project swapped live) is optional."
    },
    {
     "name": "The never-run list, six items (EDGEmat hook, .NET prompt, EDGEwave from a store, sound in game, template, Blender search)",
     "waits": "nothing",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "Each needs a special setup or another tool Holds up nothing (none is behind a release, phase or wiki claim). Three could run by script if wanted: Blender found into an empty redcode.blenderPath, Open in EDGEwave with EDGEwave from a store, a mesh from a template with another submesh count; the rest need the game or a machine without .NET 10. Three of the six run by EDGEweb's script on 2026-12-05 (Blender found, Open in EDGEwave from a vsix of v0.3.0, a template with another submesh count), all as expected (docs/testing.md, Never run)."
    },
    {
     "name": "New File",
     "steps": 15,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20 on the laptop, steps 1 to 13 with four fixes (odd-sided images: Resize or Import Uncompressed; atlas picker wording; parts filter style; a message after Pack). The game reading the new files is not tried yet (docs/testing.md, Never run)"
    },
    {
     "name": "New File hover button",
     "steps": 3,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20, all three steps. On main, unreleased"
    },
    {
     "name": "Animations A3 (#21)",
     "steps": 11,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20 on REDbridge 0.17.0, all 11 steps, with three fixes (list splitter, clip length from the file, themed checkboxes)"
    },
    {
     "name": "Replace with a WAV, titled models (#29), every window's project (#32)",
     "steps": 12,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20, all 12 steps, with two fixes (Replace without a project; no REDnode package downgrade)"
    },
    {
     "name": "Sector view (and #31 light)",
     "steps": 16,
     "status": "passed",
     "ranBy": "the owner",
     "note": "Passed 2026-11-20: steps 1 to 10b and R1 to R5, with two fixes and five changes the owner asked for, each retested"
    },
    {
     "name": "Sector materials (M1)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner, 2026-11-21",
     "note": "All 10 steps pass. Found: Add to Project wrote over a file already in the project without asking; fixed the same day (it asks: open the project's copy or replace it), retest R1 to R3 not run (docs/testing.md, Sector materials (M1))"
    },
    {
     "name": "Eyes and Shot (PS2)",
     "steps": 10,
     "status": "passed",
     "note": "Built 2026-12-06 (1761c6f, f7edbda), checked in Chrome on phone_ws_v (Eyes from the camera joints, the hands in view at 120°; two Shot keys and the view moving between them) and anim-core's check:timeline 53 of 53. E1 to E5 and S1 to S5 are editor only (docs/testing.md, Eyes (PS2)) and can run by script (EDGEweb); the looks are the owner's. E1 to E5 and S1 to S5 as expected in what can be measured, by script (EDGEweb, night of 2026-12-05, f7edbda); the line under the view now names a picked, moved or deleted Shot key (7242401). Left: the looks (the view with no head, the Shot easing), the owner's. Passed: E1 to E5 and S1 to S5, looks included (the owner, 2026-12-06, after EDGEweb's first looks dossier)."
    },
    {
     "name": "Props (PS3)",
     "steps": 10,
     "status": "passed",
     "note": "Built 2026-12-06 (a4427f8). anim-core's check:events passes 14 of 14 against REDbridge 0.23.0 (a real Apply on a copy of PhoneProbe wrote the Equip and Unequip events), check:timeline 55 of 55; in Chrome on phone_ws_v the phone hung in V's hands and showed in Eyes at 120°. P1 to P7 are editor only (docs/testing.md, Props (PS3)) and can run by script (EDGEweb), with looks P2 and P3 for the owner's dossier; P8 is in the game, the owner's, after the EDGEanim pack is rebuilt and installed. P8 passes in the game (the owner, 2026-12-06: the phone appears in V's hand). P1 and P4's times moved inside the owner's phone_ws_v, now about 3.7 s long (39a410b); P1 to P7 queued for EDGEweb's night of 2026-12-06. P1 to P7 as expected by script (EDGEweb, night of 2026-12-06, 39a410b) but for three: P5's line still read deleted after Undo (fixed in ab1984e: Undone and Redone said), P6's shard not seen (not a fault: shard_a is about 2 x 5 cm, inside the fingers; step reworded), P7's events under animations.1 (the step was wrong). Left: the looks P2 and P3, the owner's, on EDGEweb's results page. The item's own materials built 2026-12-07 (cdb0ff3: EDGEmat's rendering when installed, else the bundled renderer); PM1 by script with EDGEmat loaded (EDGEweb), the look PM2 the owner's. PM1 as expected (EDGEweb by script, 2026-12-07, with EDGEmat main: the case dark with its lens rings, slots and markings, the display plain); PM2, and P2 and P3 re-shot with materials, on EDGEweb's results page (RC27). The owner, 2026-12-07: P1 to P8 all work in their own run. The owner's own run (2026-12-07): P1 to P8 all work, the looks P2 and P3 included. Left: the look PM2 (the phone's materials, RC27). The owner answered the looks on EDGEweb's results page (2026-12-07): P2 \"Yes, looks fine.\", P3 \"Yes\", PM2 \"Yes\". Props passes."
    },
    {
     "name": "V's view (PS4)",
     "waits": "nothing",
     "steps": 7,
     "status": "partly run",
     "note": "Replaced by the Camera track the day it was built (2026-12-06): V1 to V6 are not run and will not be, since C1 to C8 cover them; V7, in the game, was run by the owner before the change (docs/testing.md, V's view (PS4)). Holds up nothing."
    },
    {
     "name": "Freeze (a clip holding its last pose)",
     "waits": "nothing",
     "ref": "RC36",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "F-R3 to F-R5 passed by the owner on 2026-12-16, in REDcode and the game. Found by the owner 2026-12-16: the frozen view stopped one frame before the pose the game holds, so a pose set there was not the one held. Fixed the same day, checked in Chrome on their clip; retests F-R3 to F-R5. Before that:Asked by the owner 2026-12-06 and built the same day (3e5b6fd): Freeze beside Loop holds a block's last pose still, written as <name>_loop. anim-core's check:events passes 21 of 21 against REDbridge with a real frozen Apply. F1 to F3 in REDcode (docs/testing.md, Freeze), F4 in the game, the owner's. F4 (the owner, 2026-12-06): the freeze works, but the phone went at the end of the first round (the game takes a workspot's items away between animations); fixed the same day (12cf70f, a loop or hold equips again what the hands hold), retest F-R1 passes (the owner). Found in REDcode: with Freeze set, Stop and Play no longer played from the start and the view hung; fixed (9bf5348), retest F-R2. F1 to F3 and F-R2 are editor only and queued for EDGEweb's night of 2026-12-06. F1 to F3 and F-R2 as expected by script (EDGEweb, night of 2026-12-06, 39a410b); with F4 and F-R1, Freeze passes."
    },
    {
     "name": "The Camera track (V's first person camera)",
     "waits": "nothing",
     "ref": "RC27",
     "steps": 14,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed: C-R6a to C-R6c by the owner in the game on 2026-12-16 (V held, the view with the clip, V free after Stop). The pitch V had before Play stays in the view (4.8° measured), said on REDnode #70.Asked by the owner 2026-12-06 and built the same day (fdb85b6, 246a3ea): a Camera track with Look blocks (a look and the eye's place, keyed in Eyes with drag, wheel and Key View), Follow Head blocks (amount and smoothing) and blends; the eye camera drawn in Orbit. anim-core's check:view passes 17 of 17 against REDbridge; checked in Chrome on the owner's draft. C1 to C8 in docs/testing.md (C8 in the game); the owner is trying it now. The owner's own use, 2026-12-06: the eye camera jumped when a hand was grabbed in Orbit; fixed the same day (f220694), step C7b. C1 to C7b are editor only and queued for EDGEweb's night of 2026-12-06 (look C2 for the dossier); C8 in the game is the owner's after that. EDGEweb by script, night of 2026-12-06 (39a410b): C1 to C5 and C7b as expected; C6 failed (Add Blend Here on the Camera lane put the blend on a body track) and C7 failed (Eyes changed on Apply: the timeline's preview had no control rig, so the camera's parents sat 12 cm off). Both fixed 2026-12-07 (ab1984e), checked by check:view 18 of 18 and in Chrome; retests C6, C7, C-R1, C-R2 by script (EDGEweb). Then C8 in the game, the owner's; look C2 on EDGEweb's results page. C6, C7, C-R1 and C-R2 as expected (EDGEweb by script, 2026-12-07, ab1984e: Eyes before and after Apply 0.00% to 0.06% apart), so C1 to C7b pass. Left: the look C2 and C8 in the game, the owner's (RC27). The floor grid in the same tab right after Apply (about 1% of the picture) fixed in c2689f4; C-R3 passes by script (EDGEweb, 2026-12-07: the same as a reopened tab, a sub-pixel shift from the game's key compression against before Apply). C8 in the game (the owner, 2026-12-07): the game's view is closer in on the phone than Eyes, and the phone poked out of the drawn eye camera's box. Measured in the game the same day: the camera sits on the same joint and looks the same way, but the game's Field of View 80 is degrees across a 16:9 picture (51.0 top to bottom), where Eyes used 80 top to bottom; the box ended at 30 cm with the phone 36 to 43 cm out. Fixed in 29d0f0e (Eyes at the player's setting with the 16:9 frame shown, the box 16:9 and 60 cm), with the EDGEanim pack playing V at scene tier 3 so V cannot swap weapons mid-loop (also from the owner's run). Retests C-R4 (a look) and C-R5 in REDcode, C-R6 in the game, the owner's (RC27). Open: putting the phone away before the workspot ends. C-R4 by the owner (2026-12-07): the field of view now matches, but the view at the hold still differs. Measured in the game the same day: V's body within 4 cm, the eye 15 cm apart (the game 1.58 m up, REDcode 1.44 m), from how the game applies the camera key's forward 0.22 m; a four-clip probe in the game is proposed. C2, the owner (2026-12-07): \"In these views, the camera is pointing straight ahead, not looking down at the phone.\" The pictures were of the night of 2026-12-06's build; on phone_ws_v the look is near ahead before about 1.3 s and 47° down from 2.4 s, so EDGEweb retakes Orbit at 2.4 s and 3.0 s on 29d0f0e or later. EDGEweb's script, 2026-12-08 (ea60d2f): C2's retake pictures (Orbit at 2.4 s and 3.0 s, 46.7 and 47.2 degrees down measured) are on the owner's page as a look; C-R5 passes (the phone inside the 16:9 box); C-R4 is held until the composition probe (RC28). C2 passes: the owner's yes on the retake (EDGEweb's results page, 2026-12-12). Left: C-R4 after the probe, C-R6 in the game (RC27). C-R6 in the game (the owner, 2026-12-14): weapons and walking blocked and back after Stop, but aiming took the phone out of V's hand. Void: the pack in the game was the build of 2026-12-06, before tier 3 and the exit clip; run again on a current pack (REDnode #70, NoCombat during V's workspot, on hold until then). X6 not run: the owner's PhoneProbe has no phone_ws_v_out (X1 first) (2641db9). The same afternoon on the current pack: scene tier 3 and 4 took the camera from the clip, so the pack sets no tier (9aab134); at tier 1 V can aim, draw and swap weapons. NoCombat by hand blocks weapons but not aiming (NoZooming neither). Both asked of REDnode in #70; C-R6 waits on it (fc20637). The fix from RC28 built the same day (391cca2): anim-core writes the camera group as the game reads it (turned about a point 20 cm ahead) and the animation view reads clips the game's way; check:view and the other checks pass; not run in VS Code or the game. By hand: CP1 to CP3 (Eyes on the old apply, apply again with Make Exit Clip Again, then the game against Eyes, which is C-R4). CP3 passed for REDcode's camera on 2026-12-15 (the owner in the game, measured with world_bones at the hold): V's eye 0.5 cm from REDcode's, the field of view the same (51.0°); what is left is the player's look pitch at tier 1 (2.5° starting level) and the arms following it, asked of REDnode in #70 (310f65d). C-R6 and X6 still wait on #70."
    },
    {
     "name": "Run Game in the status bar (RG1 to RG3)",
     "waits": "nothing",
     "steps": 3,
     "status": "passed",
     "note": "Asked by the owner 2026-12-14, built the same day (1e11540): a Run Game button in the status bar beside the bridge's item, hidden by redcode.statusBar.runGame. Type check, build and unit checks pass. Given to EDGEweb's script 2026-12-14 (not clicked: it starts the game). docs/testing.md, Run Game in the status bar. Passed by EDGEweb's script 2026-12-14 (RG1 to RG3, never clicked)."
    },
    {
     "name": "World index W2: Overlaps from the index (WQ1 to WQ5)",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "note": "Built 2026-12-15 (43dea8d): the Overlaps tab and Area from the world index when it is complete, the question when it is first needed (Build or Not Now, once per session), redcode-mcp's world_index_status, world_things and sector_overlaps. Checked by script: w2-check.mjs on three sectors with Helpers off, on and Nearby 5 m, 8 of 9 the same layers and counts as reading each sector (the ninth one centimetre-edge thing apart), 0.2 to 1 s from the index against 8 to 78 s; the MCP tools through a client; the unit checks compare both ways. Not run in VS Code. docs/testing.md, The world index (W2). Passed by EDGEweb's script on 2026-12-15 (b87cbd9), with W8's loading spinner. Its notes fixed the same night: the old line hidden with the index in use, Build World Index and Search Again in the tab, and the index opened half a second sooner. WQ-R1 and WQ-R2 passed by script on 2026-12-16 (a search 0.9 s from the index)."
    },
    {
     "name": "World building tools in redcode-mcp (#53)",
     "waits": "nothing",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Asked by REDbridge for the owner 2026-12-14, built the same day (0a5d666): sector_build, sector_find and sector_entries over REDbridge's sector.build, sector.find and sector.nodes. Checked by an MCP client against REDbridge main e329054: 5 nodes baked into a scratch project (a mesh with a collision box, a light, a collision wall, a copied game light), a removal written under expectedNodes, REDbridge's refusals passed through. Unreleased; the wiki pages come with REDbridge 0.25.0. docs/testing.md, World building tools in redcode-mcp (#53)."
    },
    {
     "name": "Camera composition probe (K0 to K4)",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "note": "Run 2026-12-14 (the owner played the five clips, Claude read them; REDnode 0.97.0, game 2.51): the game turns V's camera group about a point 20 cm in front of its place, not about the eye as REDcode does; that one rule fits all five readings to 0.00 cm and is K2's 16.5 cm (and C8's 15 cm). Place keys and turns come through as keyed; the game adds 8.7° down of its own (cause unverified). Next: the fix to Apply, Eyes and the box (36443b9). Asked by the owner 2026-12-07 after C-R4 (the game's eye 15 cm from REDcode's for a forward key at a look down). Five clips in PhoneProbe, camprobe_0_none_v to camprobe_4_up_v (no key, 20 cm forward, 45° down, both, 20 cm up), each holding one Camera track key on V's held pose; the owner plays each on V with EDGEanim and Claude reads V's camera joints through REDnode's world_bones, to learn how the game combines the camera group's turn and place. Found while making them and fixed (ea60d2f): a Camera block ending at the clip's end missed its last frame, so a frozen hold lost the camera. docs/testing.md, Camera composition probe.",
     "ref": "RC28"
    },
    {
     "name": "Exit clip (the phone scene's end)",
     "waits": "nothing",
     "ref": "RC27",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Asked by the owner 2026-12-07 (Stop took the phone straight out of V's hand) and built the same day (eba68b5): Exit Clip in the Edit tab makes <name>_out, the clip as applied (every track together, up to a loop or freeze) played backwards, its prop marks reversed and its camera kept; Make Exit Clip Again after an Apply; EDGEanim's Stop on V plays the exit first. anim-core's check:exit passes 15 of 15 against REDbridge 0.23.0 on a copy of phone_ws_v (frames reversed on every bone, the phone held from frame 0 and gone at 2.833 s, the camera kept through a later Apply); the pack's check sees Stop jump to the exit, then stop. X1 to X5 in REDcode (X3 a look), X6 in the game, the owner's (docs/testing.md, Exit clip). Not run in VS Code or the game. EDGEweb's script, 2026-12-08 (ea60d2f): X1, X2, X4 and X5 as expected; X3 is a look on the owner's page; X6 is the owner's, in the game. Found: the exit's first 0.2 s in Eyes show no phone, mirroring phone_ws_v's end, where the Camera key forward 0.22 eases the eye onto the phone. That waits on the composition probe (RC28), then Apply and Make Exit Clip Again. X3 passes: the owner's yes (EDGEweb's results page, 2026-12-12). Left: X6 in the game (RC27). 2026-12-14 in the game: X1 passes in the owner's project; X6 not passed: on the pack's Stop the exit played twice (the fast exit does not take on V), and with the game's own stop (9aab134) it plays once with a hitch at its very end. Asked of REDnode in #70 (a stop at the clip's end); X6 waits on it (fc20637). X6 passed on 2026-12-15 after two fixes: Stop uses the game's own stop after the exit (it played twice, 9aab134), and an exit clip ends on a still hold of its last pose (it started again at its end, e1e6c8a); X6-R1 passed by the owner in the game (e3a0d28). X6-R2 passed the same day: no shimmy when V's own camera takes over, since the exit eases its view to dead ahead and level over its last 0.5 s (906f160)."
    },
    {
     "name": "Car paint's clear coat (#46)",
     "waits": "nothing",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-08 (0eeabe7): a material EDGEmat gives a clearcoat is drawn with a lacquer over its paint (three's physical material) in the mesh, sector and animation views; checked by script, 7 of 7. CC1 to CC3 (docs/testing.md, Car paint's clear coat (#46)) wait on EDGEmat sending the coat, its side of #46; CC3 is a look for the owner then. EDGEweb's script, 2026-12-08 (c511007, EDGEmat 55c0714): CC1 as expected, the coat drawn on the Quadra's paint only, seen as a moving band under Fixed light; CC2 dropped (no sector holds a car body, and the sector view shares the builder). The EDGEmat note now carries data-materials (8409a4f): retest CC-R1 and the reworded CC1' by script; CC3 stays the owner's look. CC-R1 and CC1' as expected by EDGEweb's script, 2026-12-09 (8409a4f): default_ext_01 is MeshPhysicalMaterial, live, clearcoat 1; the panels glossier than the uncoated LOD with a moving sheen. The owner, 2026-12-09, on the script's pictures: CC1 yes ('Very nice'), to see again in the editor; CC3 not answered, a side-by-side with the game asked for. Left: CC3, the owner's look against the game (RC20), run as GS1 to GS4 once the game runs on 2.51 (docs/testing.md, Side by side with the game (CC3, DC4)). 2026-12-16, on the Type-66 Avenger (a car the owner's V has), the owner's pictures: REDcode's paint was plain silver where the game's is blue, since the coat's tint was not drawn. Drawn now (dd99c1b), checked in Chrome over EDGEmat's renderer. CC-R2 passed by the owner, 2026-12-17: good enough for now, a little satin beside the game's mirror finish. The owner then matched the mirror finish with temporary sliders the same day (\"exactly like the game\"); their values are built in, with Room or Outdoors beside the light. PF5, the last look, passed by the owner the same day, the purple stripes too. PF1 to PF4 passed by EDGEweb's script. The fender's pale patches are fixed in EDGEmat (its #28).",
     "ref": "RC20"
    },
    {
     "name": "Mesh decals (#48)",
     "waits": "nothing",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-09 (4ffac3e): a material EDGEmat gives an alphaMap shows only its shape, blended; with decal: true it is drawn over its surface without flicker (polygon offset), in the mesh, sector and animation views; checked by script, 14 of 14 with #46's cases. DC1 to DC4 (docs/testing.md, Mesh decals (#48)) on medium_dumpster_a.mesh wait on EDGEmat sending the fields, its side of #48; DC1 and DC2 by script then, DC4 a look for the owner. DC1 to DC3 as expected by EDGEweb's script, 2026-12-09 (4ffac3e, EDGEmat fad6c3e): the dumpster's graffiti and stickers as shapes over the metal, no flicker; DC3 on a game decal on an EDGEfab prop. DC4 passed by the owner, 2026-12-17: the graffiti matches the game, the same dumpster in both (picked in its sector, reached by Show in Game).",
     "ref": "RC20"
    },
    {
     "name": "Lip Sync L2 probe: a made line written as the game's .anims (#51)",
     "waits": "other",
     "steps": 3,
     "status": "partly run",
     "note": "For #51 (the owner's word through the REDnode session, 2026-12-12). Step 1 as expected (this session, 2026-12-12, REDbridge 0.23.0, game 2.51): tools/probes/lipsync-write/make.mjs wrote Judy's EDGEwave take already on disk as lipsyncprobe\\lipsync\\en-us\\judy.anims, clip f_460553C31DCD2A04 (3.92 s, 414 tracks, 1,978 keys), read back with every key at most 0.0013 off. Step 2, P-line, passed in the game on the second try (the REDnode session, 2026-12-12): with a stand-in id registered nowhere, the speaker's name only, no subtitle or lips; renamed to a registered line's id (EDGEquest_Q2's 47D34481EC97E33C), voice, subtitle and moving lips. So a made line needs its registration (.wem, voice-over map, subtitle). Step 3 as expected (this session, 2026-12-12): align.mjs timed V's registered take with no service spent, and f_47D34481EC97E33C (3.6 s, 2,171 keys, read back within 0.0008) went to the REDnode session; its look in the game is the REDnode session's run with the owner watching: not run."
    },
    {
     "name": "Made lines W1: the call, by script and through an MCP client (#51)",
     "waits": "other",
     "steps": 3,
     "status": "partly run",
     "note": "docs/testing.md, Made lines W1. Steps 1 and 2 pass (this session, 2026-12-12, REDbridge 0.23.0, game 2.51): packages/lipsync-core/scripts/check-write.mjs 23 of 23 against the game (a woman's line with REDcode's id and its subtitle registration, a man's line with a caller's id on Jackie's head, a line written again replacing its clip); lipsync_write through an MCP client wrote Panam's line on Panam's own head. Step 3, the line heard in the game, waits on its .wem (W2, EDGEwave #17) and REDnode's world.speak (proposed to the owner by the REDnode session)."
    },
    {
     "name": "Made lines W3: the Lip Sync tab (#51), MW1 to MW6 in VS Code",
     "waits": "nothing",
     "steps": 6,
     "status": "passed",
     "ranBy": "script",
     "note": "Built 2026-12-14 (dc96116): made lines listed above the game's, every kept take of the same words as a button (a kept take is free), Add to Project, Try in Game. Checks pass: unit 103 of 103, a scratch run of the redcode REDnode package 0.5.0 against a stand-in world (needs setup, setup, restart, said, the stand-in removed), the page's script parses. MW1 to MW6 run in VS Code with EDGEwave and a copy of the LipSyncProbe project, on Judy's kept take, which matches her current voice, so no credits are spent. Panam's kept takes were made on earlier voices and would spend. MW2 needs a second kept take, copied in a scratch EDGEWAVE_HOME. Do not press New Take. docs/testing.md, Made lines W3 (4c3714a) EDGEweb by script, 2026-12-14 (cd3ccb2, REDbridge 0.24.0, EDGEwave 0.3.0, nothing spent): MW1, MW2, MW4, MW5 and MW6 as expected; MW3 not passed: Try in Game stayed grey after Add to Project (a regex in the page's template string lost its backslashes and matched every note). Fixed in d268b86, with the record keeping the take's file name only and game lines shown without mothertongue markup; retest MW3-R1 to R3 by script. LipSyncProbe got its missing .cpmodproj. MW7 to MW11 in the game are the owner's (RC35). MW3-R1 to R3 pass by EDGEweb's script 2026-12-15 (d268b86), so MW1 to MW6 pass (fc6fca1)."
    },
    {
     "name": "Made lines W3: Try in Game (#51), MW7 to MW11 in the game",
     "waits": "nothing",
     "ref": "RC35",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "In the game, REDnode 0.93.0 or later: allow REDcode's REDnode package 0.5.0 in the Mod Manager, then Try in Game on Jackie's made line in LipSyncProbe with EDGEquest_Q2's .wem of the same take. Install Slots, restart the game, Try in Game: Angie says the line in front of V with moving lips. docs/testing.md, Made lines W3 Passed by the owner in the game on 2026-12-15 (game 2.51, REDnode 0.97.0): the package's permissions, the speaking slots installed, a restart, then a stand-in in front of V said Jackie's made line with her lips moving, twice (0b51764)."
    },
    {
     "name": "Made lines W4: lips from the voice (#51), VL-1 to VL-5 in VS Code",
     "waits": "nothing",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's run on 4cd3250, 2026-12-30, in EDGEkit with REDbridge 0.25.0, no game, nothing spent. docs/testing.md, Made lines W4"
    },
    {
     "name": "Made lines W4: do the lips from the voice look right? (#51), VL-6 and VL-7",
     "waits": "owner",
     "ref": "RC63",
     "steps": 2,
     "status": "partly run",
     "note": "VL-6 passed by the owner on the Current Tests page, 2026-12-30: with Voice her mouth fits the words at least as well as with the game's lips. Left: VL-7, a made line in the game with lips from its letters, then from its voice; EDGEweb runs it with pictures in the next game session, and what those cannot settle is the owner's look. docs/testing.md, Made lines W4"
    },
    {
     "name": "Made lines W5: the lips changed by hand (#51), CE-1 to CE-6 in VS Code",
     "waits": "nothing",
     "steps": 6,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's run on c86b603, 2026-12-30, in EDGEkit with REDbridge 0.25.0, no game, nothing spent. docs/testing.md, Made lines W5"
    },
    {
     "name": "Paired animations: a finisher on demand (P2)",
     "waits": "nothing",
     "ref": "RC41",
     "steps": 5,
     "status": "passed",
     "note": "Built 2026-12-17: tools/probes/paired-animations/EdgePairTest.reds, in the game's r6/scripts. Compiles with the game's compiler. It starts an entry of the game's finisher list from native script and logs the frames, the slide and the distance. docs/testing.md, Paired animations (P2). Passed every step (the owner, 2026-12-18), after the keys moved to the up and down arrows: \"It all played well and I didn't notice anything that needs changing right now.\"",
     "ranBy": "owner"
    },
    {
     "name": "New strikes and a third-person kick (S1)",
     "waits": "nothing",
     "ref": "RC42",
     "steps": 7,
     "status": "passed",
     "note": "Built 2026-12-17: tools/probes/paired-animations (build-strike-test.mjs, EdgeStrikeTest.reds), in the game's folders. An ArchiveXL animation set with a switch gives V new strikes with nothing replaced; a key starts one; a kick as a workspot with a camera of ours behind V and V's whole body shown. Compiles with the 23 script files of the other mods there. docs/testing.md, S1. Run 1 (the owner, 2026-12-18): S1-1 and S1-2 pass; S1-3 failed (no kick seen after [); S1-4 V showed whole and kicked but the view did not come back. Fixed (no high priority, the camera's object removed after the blend back, a message a second after [); retest S1-R1 to R4. Retest 1: S1-R2 answered (the strike layer does not move V's legs: kicks are workspots); S1-R3 failed (V held in the workspot in a crouch with a phone, the view outside). Fixed: every step timed at the start, the right arrow gives V back; retest S1-R5 to R7. Retest 2 (the owner, 2026-12-18): S1-R5 to R7 pass; the view alone leaves V's body in a default lean (no clip), so the outside view always goes with a clip. S1 passes",
     "ranBy": "owner"
    },
    {
     "name": "Our own finisher entries and a handshake (P3, P1)",
     "waits": "nothing",
     "ref": "RC43",
     "steps": 6,
     "status": "passed",
     "note": "Built 2026-12-18: tools/probes/paired-animations (build-pair-test.mjs makes EdgePairTest3.archive: the game's finisher list with Edge_FistCopy and Edge_Handshake added, no knockout, the NPC placed by the workspots' sync offset; EdgePairTest.reds: Page Up, Page Down and a Handshake dialog choice). Compiles with the other mods' scripts. docs/testing.md, P3 and P1. Run 1 (the owner, 2026-12-18): P3-1 crashed the game. Cause: our workspots had one loading handle for two animation sets, and the game read past the list. Fixed, the builder now checks it; every step to run again. Run 2 (the owner, 2026-12-18): P3-1 to P3-3 pass (our own entries, no knockout, the handshake with both sexes; hands not exactly met, accepted); P1-1 no choice showed, fixed (the look check starts once V is in the world), retest P1-R1 to R4. P1-1 was a misreading (a choice had shown, the owner expected the quest dialog); the change made for it blinked and is taken back; retest P1-R5 to R7. P1-R5: the choice seen is the game's own Talk; P1 dropped by the owner. A flash at the handshake's end (the clip stopped mid-shake, V's view 14 cm and 22 degrees off): the clips now end where they began, retest P3-R1. P3-R1 passes (the owner, 2026-12-18)",
     "ranBy": "owner"
    },
    {
     "name": "The Action Camera (AC1), AC-1 to AC-6 in VS Code",
     "waits": "nothing",
     "steps": 6,
     "status": "passed",
     "note": "Passed 2026-12-20: AC-1 to AC-6 by EDGEweb's script, AC-3's Look on two people by the owner in RC49's B-3. AC-1 to AC-6 as expected by EDGEweb's script on 2026-12-20; only AC-3's Look is left, the owner's (RC49's B-3 and B-5 show the same camera). Fixed after it: the inside of V's head showed with the view in V's eyes. Built 2026-12-18 (40d9d88): the Shot lane as the Action Camera, gliding out of V's eyes and back (glides in the timeline's bar), kept in the clip's record as actionCamera in the game's axes. Checks pass: anim-core check:timeline (six new), both type checks, build, unit 106. Scriptable on a copy of AnimProbeD (wave_vw), no game, nothing spent. docs/testing.md, The Action Camera (AC1)"
    },
    {
     "name": "Two people in the view (PM1), PM-1 to PM-8 in VS Code",
     "waits": "nothing",
     "steps": 8,
     "status": "passed",
     "note": "PM-1 to PM-8 as expected by EDGEweb's script, again on 2026-12-24 (fd9f324). PM-2's Look accepted by the owner on 2026-12-25 (the hands can be re-positioned): the 10 cm height gap is in the two clips, and Hold Together (PM3, passed) is what joins hands. docs/testing.md, Two people in the view (PM1)"
    },
    {
     "name": "A list of pairs of our own (P6)",
     "waits": "nothing",
     "ref": "RC44",
     "steps": 3,
     "status": "passed",
     "note": "Built 2026-12-18: our two pairs in edge_tests\\pair\\edge_pairs.es, started with CreateEffect and an EffectRef filled through Codeware, so the game's finisher.es is not replaced and two mods cannot clash; the files loaded ahead of time. docs/testing.md, A list of pairs of our own (P6). Passed (the owner, 2026-12-18): \"Each one worked as written. I saw no issues.\"",
     "ranBy": "owner"
    },
    {
     "name": "Hands held on another body (P7)",
     "waits": "nothing",
     "ref": "RC45",
     "steps": 4,
     "status": "passed",
     "note": "Built 2026-12-18: the game's own arm IK (IKTargetAddEvent) keeps a palm on a point of the other body while a paired animation plays, with both people swaying and both holding; the script measures how close. Decides whether the pair mode's hold points also get a live correction in the game. REDnode's IK spike (RN46's sitting) asks the same of two spawned people. docs/testing.md, Hands held on another body (P7). First run (the owner, 2026-12-18): no answer, as the two stood nose to nose and the script ended before it sent the hold; both fixed, retests P7-R1 to P7-R3. Second run (P7-R1): no answer again, the script's next-frame call was lost; fixed, with a step added that tries the hold with no animation: P7-R4 to P7-R7. Passed (the owner, 2026-12-18): the hands hold, both at once; the shoulder's spot was nearer the neck and the palm's direction was left free, both for PM3",
     "ranBy": "owner"
    },
    {
     "name": "Make for Game and Hold Together (PM2, PM3)",
     "waits": "nothing",
     "ref": "RC46",
     "steps": 3,
     "status": "passed",
     "note": "Built 2026-12-18 (edbb233): a pair from the animation view, with hands held on the other person's body (either way, both at once), written as clips, two workspots, the mod's own list and a redscript with the call. Checks pass: check:pair-game (23), check:pair-hold (16), both type checks, build, unit 106, and the view in Chrome over the real REDbridge. PM3 joined PM2's test before it was run. docs/testing.md, Make for Game and Hold Together. First run (the owner, 2026-12-18): G2-1 to G2-4 pass; G2-5 refused a woman, as the script asked for a gender the game leaves unset on people in the street; it asks for their build now. Retests G2-R1 to G2-R3. Passed (the owner, 2026-12-18), the camera a little close at half a metre",
     "ranBy": "owner"
    },
    {
     "name": "EDGEanim: the icon and its five views (E1)",
     "ref": "RC47",
     "steps": 10,
     "status": "passed",
     "note": "Passed 2026-12-20: the owner, E1-1 and E1-2's Look (on the laptop); E1-2 to E1-9 by EDGEweb's script. E1-10, optional, spends credit and was not reported. E1-1 passes (the owner), E1-2 to E1-9 as expected by EDGEweb's script on 2026-12-20; left: E1-2's Look, and E1-10, optional, which spends credit. E1-1 passes (the owner, 2026-12-18: the layout looks really good); E1-2 to E1-10 open. Built again 2026-12-18 (42e7afe) from the owner's first look: Create, Desk, Project, Library, Animations. Checks pass: unit (14), desk-check over the game's files (18), every command run outside VS Code, REDcode's editor on a Desk clip. docs/testing.md, EDGEanim's own extension (E1)"
    },
    {
     "name": "Heads and marks in a pair (PM4)",
     "ref": "RC48",
     "steps": 4,
     "status": "passed",
     "note": "Passed 2026-12-20 by the owner, M-1 to M-4, after one graphics driver crash that did not come back. M-1 and M-2 as expected by EDGEweb's script on 2026-12-20; left: M-1's Look, and M-3 and M-4 in the game. Built 2026-12-18 (1a93625): the view's bodies have the game's plain heads, so Eyes shows the other person's face; a mark is a named moment the mod's script is told. Checks pass: check:pair-game (24), the scripts compile with a modder's own, the view in Chrome. docs/testing.md, Heads and marks in a pair (PM4)"
    },
    {
     "name": "The big man and the camera in a pair (PM4)",
     "ref": "RC49",
     "steps": 7,
     "status": "passed",
     "note": "Passed 2026-12-20 by the owner, B-1 to B-7, after one fix: the Action Camera filmed from under the city (places of the world and the field of view, measured in the running game and put right). B-1 to B-3, and B-4 as far as Make for Game, as expected by EDGEweb's script on 2026-12-20; left: B-1's Look, and B-5 to B-7 in the game. Built 2026-12-18 (24237e6, 9b1a759): clips for the big man, one pair on several bodies that a script picks by build, and V's Action Camera in the pair's script. Checks pass: check:pair-body, check:pair-game, the scripts compile, the view in Chrome. docs/testing.md, The big man and the camera in a pair (PM4)"
    },
    {
     "waits": "other",
     "name": "Connect an Assistant, and how buttons answer, CA-1 to CA-9 in VS Code",
     "steps": 9,
     "status": "partly run",
     "note": "CA-1 and CA-7 to CA-9: as expected by EDGEweb's script on 2026-12-28 (redcode 9616ed3, EDGEkit 1.143.4); two small wordings fixed from it (fb1efd2). Left: CA-6, in a VS Code 1.101 or later with its AI features on (CA-4 is the owner's, optional). CA-9 added 2026-12-27 (9616ed3): Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode, by an entry in their own settings file after a backup; by script on a scratch home only. The real files are the owner's (RC59, CA-10 to CA-12). CA-7 and CA-8 added 2026-12-26 (7e14725): EDGEfx's list, a Connect row for each assistant found, and what it says beside the EDGE plugin; by script with REDCODE_CONNECT_HOME on a scratch folder, never the owner's settings. CA-6 needs VS Code 1.101 or later with its AI features on, not EDGEkit (its chat is off on purpose): waits other. Its grey line corrected 2026-12-21 (87b912b, EDGEfx 1cd8735). CA-6 added 2026-12-21 (28dfba6, EDGEfx's Connect pattern): agents in VS Code 1.101 or later see REDcode's MCP server with no click, the menu's grey line says so, the last entry is Reveal the server file; needs a run in a VS Code 1.101 or later. Passed 2026-12-20: CA-1 to CA-3 and CA-5 by EDGEweb's script, CA-5's Look by the owner (\"Yes\"). CA-4 not run: it changes the owner's own Claude Code settings. CA-1 to CA-3 and CA-5 as expected by EDGEweb's script on 2026-12-20; left: CA-5's Look, and CA-4 (Connect Claude Code), only if the owner wants it. Built 2026-12-19 (6126ac4), the owner's two asks for every EDGE tool: the MCP server ships in the extension and is connected from the Project view's ... menu, and EDGEfx's button states are on every page. Checks pass: unit (108), the placed server answers with 72 tools, the states in Chrome. CA-1 to CA-3 and CA-5's hover and flash by script; CA-4 changes the owner's Claude Code settings, so never by script. docs/testing.md, Connect an Assistant, and how buttons answer"
    },
    {
     "waits": "nothing",
     "ref": "RC59",
     "name": "Connect an Assistant on the owner's own assistants, CA-10 (Claude Desktop)",
     "steps": 1,
     "status": "passed",
     "note": "Passed by the owner on the Current Tests page, 2026-12-30. CA-11 (Codex) and CA-12 (Gemini CLI, Cursor, Windsurf, OpenCode) skipped: the owner has none of them, so those five were tried only on scratch settings files. docs/testing.md, Connect an Assistant"
    },
    {
     "waits": "nothing",
     "name": "Find Every Copy, world index W3 (FC-1 to FC-6)",
     "steps": 6,
     "status": "passed",
     "note": "Passed by EDGEweb's run on d0f547c, 2026-12-30, in EDGEkit with REDbridge 0.25.0, no game. Its two findings fixed the same day (8512133: ep1 on the row, the camera at the nearest copy), checked by REDcode's own script. docs/testing.md, Find Every Copy (W3)"
    },
    {
     "waits": "nothing",
     "name": "Other tools in the sector view, P1 (SV-1 to SV-9)",
     "steps": 9,
     "status": "passed",
     "note": "Passed by EDGEweb's run on d24fe5a, 2026-12-30, in EDGEkit with REDbridge 0.25.0, no game; also two tools at once, and a project's own copy with a save. docs/testing.md, Other tools in the sector view (P1)"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "EDGEbuilder",
     "what": "Sector Tools: Open in REDcode buttons in its Sector drawer (the redcode REDnode package has openSector since 0.4.0, released in REDcode 0.10.18), and S3's preview for REDcode's L2",
     "ref": "https://github.com/Edgemodders/EDGEbuilder/issues/9"
    },
    {
     "who": "EDGEbuilder",
     "what": "#11 Open in REDcode from the Sector drawer, and who owns assemblies (the comparison and assemblies of the world editor request)",
     "ref": "https://github.com/Edgemodders/EDGEbuilder/issues/11"
    },
    {
     "who": "REDbridge",
     "what": "#23 sector variants with their ranges, and sectors that mods register (for sector layers)",
     "ref": "https://github.com/Edgemodders/REDbridge/issues/23"
    },
    {
     "who": "REDnode",
     "what": "#47 V as an actor: world.useWorkspot(\"player\") passed REDnode's test on 0.78.0 (2026-11-29); the pack's V entries use it. 0.78.1 (tier read, give-back order) retest pending. Still to come: a third-person view as a call (a spawned camera gave one in the test)",
     "ref": "https://github.com/Edgemodders/REDnode/issues/47"
    }
   ],
   "ownerActions": [
    {
     "ref": "RC26",
     "what": "Finish the hand test Make for V in the game (docs/testing.md, Make for V): G1 (the walk made for V plays on V from EDGEanim) and G2 (the looping clip plays its pull-out once, then the idle on and on). Everything in VS Code passed by 2026-12-16",
     "since": "2026-12-05",
     "done": "2026-12-16",
     "outcome": "All steps pass, in VS Code and in the game"
    },
    {
     "ref": "RC36",
     "what": "Retest Freeze's end on phone_ws_v (docs/testing.md, Freeze, F-R3 to F-R5): the view now stops on the pose the game holds; delete the right hand's old last key, Apply, Make Exit Clip Again, then see the phone in the middle of V's view in the game",
     "since": "2026-12-16",
     "done": "2026-12-16",
     "outcome": "The phone sits in V's view in the game where Eyes shows it"
    },
    {
     "ref": "RC37",
     "what": "With EDGEbuilder closed in the running game, press Show in Game in REDcode's sector view, then Open EDGEbuilder: it opens and its camera flies to the thing (docs/testing.md, H10)",
     "since": "2026-12-16",
     "done": "2026-12-16",
     "outcome": "Open EDGEbuilder opens it and the camera flies to the thing; the message reworded"
    },
    {
     "ref": "RC38",
     "what": "With AnimProbeD open and the game running: REDcode says the project's exterior_-6_4_0_2 is an old copy; Show in Game on the neon sign lands on the sign; update the copy, pack, and it lands there again (docs/testing.md, H11 to H15)",
     "since": "2026-12-16",
     "done": "2026-12-16",
     "outcome": "The copy is updated and the sign shows in the game, with the owner's own material changes on it"
    },
    {
     "ref": "RC39",
     "what": "In REDcode's sector view, pick a thing, move the view, reload the window: it comes back to the same view with the thing selected (docs/testing.md, G-R2; no game)",
     "since": "2026-12-16",
     "done": "2026-12-16",
     "outcome": "The sector view comes back to the same place and selection"
    },
    {
     "ref": "RC25",
     "what": "Run the hand test Workspots in the animation view (docs/testing.md, W1 to W7; F5 with Run REDcode, no game): REDcode: Find Workspots..., open generic__stand_ground_cellphone__check_phone__01, Play Through on V, switch to woman_base, Read Clip Names, copy a clip's motion into a made clip",
     "since": "2026-12-05",
     "done": "2026-12-15",
     "outcome": "W1 to W7 pass: any of the game's workspots opens on the animation view, plays through on V, and lends its clips to a made one"
    },
    {
     "ref": "RC24",
     "what": "Say whether the mouse still turns V's view while cam_down_v plays (docs/testing.md, Camera probes, CD2). CD1 passed 2026-12-05 (V looks down and sees her body). Optional: cam_back_v, the view 1.8 m behind V (CB1, CB2)",
     "since": "2026-12-05",
     "done": "2026-12-21"
    },
    {
     "ref": "RC23",
     "what": "Run the phone probe in the game for the phone scene (docs/testing.md, Phone probe, PP1 to PP4; a feminine V, REDnode and the EDGEanim pack): open the folder Projects\\PhoneProbe in REDcode, play phone_v on V from the pack (the crowd's phone clip retargeted onto V), then the V phone test app's shard clip (now with a phone). Say whether the phone shows and sits in the hand, and what the view shows in each. Decides TL9's and TL8's first form",
     "since": "2026-12-05",
     "done": "2026-12-05",
     "outcome": "PP1 to PP4 pass. Next: TL9 and TL8 designed for the phone scene"
    },
    {
     "ref": "RC40",
     "what": "Nexus Mods removed EDGEanim's page, 40375 (\"This mod has been removed by staff\", seen 2026-12-17 when REDcode 0.10.19 was prepared). Look in your Nexus notifications and e-mail for the reason and tell REDcode's session. Until then the pack goes to GitHub only, and REDcode's own Nexus update waits, since its page describes the same feature",
     "since": "2026-12-17",
     "done": "2026-12-17",
     "outcome": "The owner: leave EDGEanim off Nexus from now on. The pack is on GitHub only"
    },
    {
     "ref": "RC20",
     "what": "Look at EDGEmat's materials in REDcode's own views (docs/testing.md): the neon sign's glows and glass clips in the mesh and sector views (#42, G1 to G6) and EDGEmat's live shader (#43, L1 to L3) both passed 2026-12-16; car paint passed 2026-12-17; left are the decals (DC4). Every step ran as expected by script; the looks are yours and hold up closing #42 and #43. And #46's CC3 (docs/testing.md, Car paint's clear coat): REDcode's picture of the Quadra Type-66 Avenger's body (a car your V owns, since 2026-12-16 in place of the Turbo-R V-Tech) beside one from the game, a yes or no on whether the lacquer reads like the game's (passed 2026-12-17, good enough for now). And #48's DC4 (docs/testing.md, Mesh decals): REDcode's pictures of medium_dumpster_a's graffiti beside one from the game, a yes or no on whether the decals sit on the metal as in the game. CC3 and DC4 are a side-by-side with the game, once it runs on 2.51: GS1 to GS7 (docs/testing.md, Side by side with the game (CC3, DC4)), which also repeat CC1 in the editor. (#50's HC4 answered yes on 2026-12-11.)",
     "since": "2026-12-05",
     "done": "2026-12-17",
     "outcome": "All pass: glass and glow, the live shader, car paint (its mirror finish matched by the owner with sliders) and decals beside the game"
    },
    {
     "ref": "RC21",
     "what": "Look at TL10's last test in the animation view (docs/testing.md, Hand poses; Choosing bones and Copy and paste passed 2026-12-16): the game's hands with Amount, Wrist and Curl (HP2, HP4 to HP6), and HP8's clip on V in the game. Every other step passed by script; these hold up TL10 and the next wiki's tested list",
     "since": "2026-12-05",
     "done": "2026-12-16",
     "outcome": "All three pass. How the hand's skin is drawn in a fist and with the wrist turned is kept for later (Bodies B2c)"
    },
    {
     "ref": "RC22",
     "what": "Run the hand test The game tools ask first (#44), Q1 to Q4 (docs/testing.md): with the game closed, npm run mcp:build, then a Claude Code session in the REDcode folder in auto mode; game_start and game_stop must ask before each call, game_status not. Holds up closing #44 with the next release",
     "since": "2026-12-05",
     "done": "2026-12-17",
     "outcome": "Passed: Claude Code asks before starting and before closing the game, in auto mode too"
    },
    {
     "ref": "RC13",
     "what": "Agree the Bodies page (docs/design/bodies.md: retargeting by rotations on another build, which bodies the tab lists, the deformation graph on by default, B2a first), and run the game once for REDnode's bone reader (#62)",
     "since": "2026-11-26",
     "done": "2026-11-26",
     "outcome": "Agreed with all four recommendations; the game ran with REDnode 0.76.1 and its reads matched REDcode's graph within a median 1.6 mm"
    },
    {
     "ref": "RC12",
     "what": "Agree the Sector overlaps and the world index page (docs/design/sector-overlaps.md, five decisions: helpers out, proxies by default, layers draw only matches, a shared index folder, when to ask); the modder reads it too",
     "since": "2026-11-26",
     "done": "2026-11-26",
     "outcome": "Agreed with all five recommendations; O1 built the same day, REDbridge #25 filed"
    },
    {
     "ref": "RC1",
     "what": "Say when to release the EDGEanim pack (AT3r; the in-game test AT3 passed 2026-11-24). Its Nexus page 40375 is ready: renamed description pushed and the header on nexus.png (2026-12-02); the page's title may stay Animation Tools for searches",
     "since": "2026-11-22",
     "done": "2026-12-02",
     "outcome": "Released as EDGEanim 0.1.0 with REDcode 0.10.18; upload the capitalised nexus.png (EDGEANIM, with the header) as the page's image"
    },
    {
     "ref": "RC2",
     "what": "Agree REDcode's half of Sector Tools (docs/design/sector-tools.md, three decisions)",
     "since": "2026-11-20",
     "done": "2026-11-25",
     "outcome": "Agreed with the three recommendations: the request file, a dismissable warning for a replaced sector, EDGEbuilder offered once; REDcode's half waits on EDGEbuilder's S1 (#9, nudged)"
    },
    {
     "ref": "RC11",
     "what": "Run the hand test Sector scripts: a changed script, H1 to H4 (docs/testing.md): a script changed outside REDcode is asked about again, one you save in the editor is not",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "Passed by EDGEweb's session by script (H1 to H4), with the retest of its one fix; nothing in it needed your eye"
    },
    {
     "ref": "RC3",
     "what": "Decide when to publish @edgemodders/world-view to npm (EDGEbuilder will build on it)",
     "since": "2026-11-20",
     "done": "2026-11-25",
     "outcome": "Published: @edgemodders/world-view 0.1.0 on npm with provenance (release world-view-v0.1.0); a REDcode release now takes world-view with it"
    },
    {
     "ref": "RC5",
     "what": "Run retests R1 and R2 of Run Game in Tab (docs/testing.md): the release key while the game loads and in the main menu, and the status line below the game",
     "since": "2026-11-23",
     "done": "2026-11-29",
     "outcome": "Both passed"
    },
    {
     "ref": "RC6",
     "what": "Run the hand tests S1 to S5 (the game tab's Size selector) and T1 to T5 (the game tools for assistants) in docs/testing.md",
     "since": "2026-11-23",
     "done": "2026-11-29",
     "outcome": "Both passed; three retests (R3 to R5) for the fixes they raised"
    },
    {
     "ref": "RC4",
     "what": "Run the hand tests Sector camera, Sector selection and the Add to Project retest R1 to R3 (docs/testing.md)",
     "since": "2026-11-21",
     "done": "2026-11-22"
    },
    {
     "ref": "RC8",
     "what": "Look at the sector view's Overlaps tab yourself: how a ghosted layer looks and how it feels to use (the rest of Sector layers L1 passed by script); your notes shape L2 to L4",
     "since": "2026-11-24",
     "done": "2026-11-25",
     "outcome": "Passed: the ghosted look is fine"
    },
    {
     "ref": "RC9",
     "what": "Finish Lip Sync L1 (docs/testing.md, Lip Sync L1): steps 3 to 8 and 10 passed by script; left for you are whether the sound plays, the mouth against the voice and the head's look, and step 9 (Add a Line, EDGEwave 0.3.0 and an ElevenLabs key), or ship with step 9 untested",
     "since": "2026-11-24",
     "done": "2026-11-25",
     "outcome": "Sound, mouth and head fine; shipped in 0.10.17 with step 9 untested"
    },
    {
     "ref": "RC10",
     "what": "Finish the Sector scripts hand test: run 1 stopped at step 3, which was fixed, so step 3 again, then steps 4 to 15 (docs/testing.md, Sector scripts); step 15 is new, a script an assistant writes with script_write showing in the Scripts menu",
     "since": "2026-11-24",
     "done": "2026-11-24"
    },
    {
     "ref": "RC14",
     "what": "Finish the hand test A modder's report (docs/testing.md): R4's paler copies and R7's Streamed look, and what the run raised (R10 to R15)",
     "since": "2026-11-29",
     "done": "2026-12-04",
     "outcome": "Passed, R1 to R15; built from it: Show in 3D from the tree, Back and Forward, the path's copy button, the To Tab tree after a reload"
    },
    {
     "ref": "RC15",
     "what": "Finish the hand test Sector overlaps O2 (docs/testing.md): O2-1 to O2-4 and O2-6 to O2-8 ran as expected by script (EDGEweb, 2026-11-29). Left for you: judge one look, O2-5's Ghost layer. O2-9 is not confirmed yet and is EDGEweb's to run again by script",
     "since": "2026-11-29",
     "done": "2026-12-02",
     "outcome": "Passed; the ghost tint changed to dark red at the owner's ask (retest O2-R1)"
    },
    {
     "ref": "RC16",
     "what": "Sector materials M2 (docs/testing.md): M2-1 to M2-8 ran as expected by script (EDGEweb, 2026-11-30). Left for you: two looks, that the mesh's other copies keep their flat colour while one is picked (M2-3, M2-4)",
     "since": "2026-11-30",
     "done": "2026-12-02",
     "outcome": "Passed; EDGEmat's colour filter found nothing on the world surface, filed as EDGEmat #20"
    },
    {
     "ref": "RC17",
     "what": "Look at the sneakers on the white look with EDGEmat's shading and say whether the dark patches on the sides belong there. Their blocky edges were EDGEmat's and are fixed on its main (7953399, small masks now enlarged smoothly; not retested), so only the patches themselves are the question; if they are wrong it goes to EDGEmat, whose renderer draws them. Steps: docs/testing.md, A mesh on a given look (#38), step M6",
     "since": "2026-11-29",
     "done": "2026-12-04",
     "outcome": "Passed: the patches' edges are smooth after EDGEmat's fix; the patches are taken as the white look's own design (no item in the game wears it)"
    },
    {
     "ref": "RC18",
     "what": "Read the draft design page Other tools in the sector view (REDcode #35, docs/design/sector-plugins.md, https://edgemodders.github.io/REDcode/design/sector-plugins.html) and answer its five decisions: depth, undo, order, when, and the overlay kinds in the drawing package",
     "since": "2026-11-30",
     "done": "2026-12-04",
     "outcome": "Took all five recommendations: Described only, one undo each, P1 then P2, after the world index unless EDGEbuilder for VS Code is scheduled sooner, the overlay kinds in @edgemodders/world-view"
    },
    {
     "ref": "RC19",
     "what": "Ask the modder of the sector tree report which sector and entry showed the \"node buffer overflow\": REDcode's probe found none (docs/testing.md, A modder's report)",
     "since": "2026-12-04",
     "done": "2026-12-04",
     "outcome": "The owner follows up with the modder; a sector and entry from them reopens it"
    },
    {
     "ref": "RC27",
     "what": "C-R6 in the game, ready since 2026-12-15 (REDnode 0.98.1 has #70, and the pack that uses it is installed): with phone_ws_v on V, aiming, weapons, walking and the mouse look are all held, the view stays with the clip, and V is free after Stop (docs/testing.md, C-R6a to C-R6c). Done of this item on 2026-12-15: L5 (Blend back goes round with no jump), CP3 (the game's view against Eyes, which was C-R4), and the exit clip X1 and X6 with X6-R1 and X6-R2; the looks C2, X3, L-M2-1 and L-M2-3 on 2026-12-12.",
     "since": "2026-12-07",
     "done": "2026-12-16",
     "outcome": "C-R6a to C-R6c pass: V is held while a clip plays, the view stays with the clip, and V is free after Stop"
    },
    {
     "ref": "RC28",
     "what": "Play the five camera probe clips on V in the game with EDGEanim, REDcode open on PhoneProbe: camprobe_0_none_v to camprobe_4_up_v, hands off the mouse, telling Claude each number as it plays so Claude reads V's camera joints (docs/testing.md, Camera composition probe; about 10 minutes)",
     "since": "2026-12-07",
     "done": "2026-12-14"
    },
    {
     "ref": "RC29",
     "what": "Finish the hand test The world index (docs/testing.md, The world index (W1); F5 with Run REDcode, no game; WI1, WI3, WI4, WI7 done by EDGEweb's script): REDcode: Build World Index and open a game file while it builds (WI2), let it finish (WI5, about half an hour, about 900 MB in %LOCALAPPDATA%\\Edgemodders\\world-index), then Build once more and Show Folder (WI6)",
     "since": "2026-12-11",
     "done": "2026-12-14",
     "outcome": "Not needed from you: EDGEweb's script ran WI2's second half, WI5 and WI6 on 2026-12-14, all as expected, so the world index (W1) passed"
    },
    {
     "ref": "RC30",
     "what": "Run the hand test The wiki from each view (docs/testing.md, WK1 to WK7; F5 with Run REDcode, no game, a few minutes): the book button on Game Assets, Project, LocKeys and Keys each opens its wiki section in a tab, REDcode: Open the Wiki opens the front page, and the book on an animation, sector, mesh and .ent tab opens its own page",
     "since": "2026-12-11",
     "done": "2026-12-11"
    },
    {
     "ref": "RC31",
     "what": "With the game closed, move REDcode's four test archives that replace game files out of archive\\pc\\mod into a backup folder (docs/testing.md, Test files left in the game): edgefab_ls2_shapes.archive (every woman's jaw open), REDcode_Tests.archive (two sound effect containers), AnimProbeD.archive (the crowd's standing set and a pre-2.51 Night City sector), PhoneProbe.archive (mq061's shard clip). Optional: AnimProbeA.archive, AnimationTools.archive and the apps edgefab-ls2-shapes, anim-probe-a, anim-probe-d, which replace nothing",
     "since": "2026-12-11",
     "done": "2026-12-12",
     "outcome": "Done by the REDnode session on the owner's OK, the game closed, nothing deleted: the four archives are in Projects\\Removed from game\\2026-12-11 (AnimProbeD also switched off in EDGEdeck, animprobed, and deployed). AnimProbeA.archive, the workspot archives and the probe apps, which replace nothing, are still in the game"
    },
    {
     "ref": "RC32",
     "what": "Agree Made lines into the game (docs/design/made-lines.md, draft 0.1, for #51): five decisions, each with a recommendation: one lip sync set per speaker and language in the project; the caller's string id when it has one; EDGEquest and EDGEdirector write the subtitle, voice-over map and scene; a record beside the set for the timeline; the mouth only until Audio2Face (L3). Then the call (REDcodeApi.makeLine, MCP lipsync_write) is built",
     "since": "2026-12-12",
     "done": "2026-12-12",
     "outcome": "Agreed by the owner with all five recommendations. The owner added what the tab must do: make, view, Try in Game, Add to Project, triggered by REDnode's play call, EDGEdirector's timeline or EDGEquest's events, fine-tuning and Audio2Face in the tools. Stages W1 to W5 on the page; REDcode registers the lines whose id it made"
    },
    {
     "ref": "RC33",
     "what": "Decide Remove in the sector view, which you asked for through EDGEweb on 2026-12-13 (docs/design/sector-plugins.md, Remove in the sector view; proposed, after EDGEbuilder's R1). Three decisions: whether a thin slice comes before the rest of the plugin contract (recommended: yes: ghost and hide by entry, Remove and Restore buttons over EDGEbuilder's removals and bake); where it goes against the world index W2 and Made lines W3; whether removed things show ghosted or hidden (recommended: ghosted, so they can be picked to Restore)",
     "since": "2026-12-13",
     "done": "2026-12-13",
     "outcome": "Agreed by the owner through EDGEweb, all three: the slice first; Made lines W3, then the slice once EDGEbuilder's R1 lands, then the world index W2; ghosted by default. The call between the tools (EDGEbuilder's cli.mjs removals command and a watched scene file) and the default scene are asked in EDGEbuilder #15, still to agree"
    },
    {
     "ref": "RC34",
     "what": "Try the redscript settings fix for REDcode #36 (the redscript extension's crashes): set redscript.gameDir to the real game folder and remove redscript.idePath, so the extension fetches the current redscript-ide; then open a .reds file and say whether the toasts stop. Then decide whether an EDGE language server for redscript is still wanted, and if so whether it lives in REDcode or in an extension of its own (REDcode's comment on #36, 2026-11-27)",
     "since": "2026-11-27",
     "done": "2026-12-15",
     "outcome": "The settings fix works (RS-1 to RS-3): a .reds file opens highlighted with no toasts, and the redscript server runs. RS-4, the owner's decision: no EDGE redscript language server in REDcode for now; #36 closed as fixed by the settings."
    },
    {
     "ref": "RC35",
     "what": "Run Made lines W3's game steps (docs/testing.md, Made lines W3, MW7 to MW11; REDnode 0.93.0 or later, REDcode main): allow REDcode's REDnode package 0.5.0 in REDnode's Mod Manager (it asks for REDbridge and archive swaps), then in REDcode's Lip Sync tab on Jackie, LipSyncProbe's made line, Try in Game with EDGEquest_Q2's v_eq_test_f_47d34481ec97e33c.wem. Install Slots, restart the game, Try in Game again. Look: does Angie say the line in front of V with her lips moving?",
     "since": "2026-12-14",
     "done": "2026-12-15"
    },
    {
     "ref": "RC41",
     "what": "Run Paired animations: a finisher on demand (docs/testing.md, P2-1 to P2-5; game 2.51 with redscript and Codeware, no REDnode needed). Make a new save, walk up to a person in the street, press F7, then F8 on another: V and the person play one of the game's finishers together. Look: does it start and end without a pause, a jump of the view or a T pose?",
     "since": "2026-12-17",
     "done": "2026-12-18",
     "outcome": "Passed every step (the owner, 2026-12-18), after the keys moved to the up and down arrows"
    },
    {
     "ref": "RC42",
     "what": "Retest the kick's view after the second fix (docs/testing.md, S1-R5 to S1-R7): load a save from before the test, restart the game, left arrow, ] twice, then \\. Look: does the view come back into V's head by itself? The right arrow gives V back if a run hangs",
     "since": "2026-12-17",
     "done": "2026-12-18",
     "outcome": "Passed (the owner): S1-1, S1-2, S1-R5 to R7; the strike layer does not move V's legs, so kicks are workspots seen from outside"
    },
    {
     "ref": "RC43",
     "what": "Retest the end of the handshake (docs/testing.md, P3-R1; P3-1 to P3-3 passed 2026-12-18). Restart the game, load a save, face a person about 2 m away and press Page Down. Look: does the handshake end with no flash or jump of the view?",
     "since": "2026-12-18",
     "done": "2026-12-18",
     "outcome": "Passed (the owner): our own finisher entries and the handshake play, with no flash at the end; the dialog choice was dropped as not needed"
    },
    {
     "ref": "RC44",
     "what": "Run A list of pairs of our own (docs/testing.md, P6-1 to P6-3; game 2.51 with Codeware, no REDnode). Close and start the game, make a new save. Page Down: the handshake; Page Up: our fist finisher, no knockout; up arrow: the game's own. Look: do our moves start at once, with no pause or T pose?",
     "since": "2026-12-18",
     "done": "2026-12-18",
     "outcome": "Passed (the owner, every step): a mod's pairs play from a file of its own, with nothing of the game's replaced"
    },
    {
     "ref": "RC45",
     "what": "Run Hands held on another body (docs/testing.md, P7-R4 to P7-R7; game 2.51 with Codeware, no REDnode). Start the game, make a new save. = (equals): V's hand to V's own shoulder, no animation; End: V's hand on a swaying person's shoulder; Delete: their hand on V's shoulder too; Insert: the handshake with V's hand sent to their palm. Look: do the hands reach and stay? Keep the game running: the numbers are read from it. The first run stopped on two faults of the test (too close, the script ended early), fixed 15:03; the second run ended early too (a lost next-frame call), fixed 15:10",
     "since": "2026-12-18",
     "done": "2026-12-18",
     "outcome": "Passed (the owner, P7-R4 to P7-R7): the game holds a hand on a moving body inside a paired animation, for V, the other person, and both at once"
    },
    {
     "ref": "RC46",
     "what": "Finish Make for Game and Hold Together (docs/testing.md, G2-R1 to G2-R3; REDcode main by F5, then game 2.51 with Codeware, no REDnode). G2-1 to G2-4 passed; the script's check of who she is was wrong, fixed. Make for Game and Pack and Install again with the game closed; in the game, look at a woman and press /. Look: do the hands sit as in REDcode, and stay?",
     "since": "2026-12-18",
     "done": "2026-12-18",
     "outcome": "Passed (the owner, G2-1 to G2-4 and G2-R1 to G2-R3): a pair made in REDcode, with hands held both ways, plays in the game by the script it writes"
    },
    {
     "ref": "RC47",
     "what": "Run EDGEanim's test (docs/testing.md, E1-1 to E1-10; from the checkout by F5, Run REDcode and EDGEanim, on Documents\\PairGame; no game). The five views you asked for: New in Create, Add to Project and Add to Library on the Desk, Import a GLB, Library, and the game's animations. Look: would someone new know where to start, and does New feel like a figure ready to be posed?",
     "since": "2026-12-18",
     "done": "2026-12-20"
    },
    {
     "ref": "RC48",
     "what": "Run Heads and marks in a pair (docs/testing.md, M-1 to M-4; REDcode main by F5 on Documents\\PairGame, then game 2.51 with Codeware, no REDnode). Eyes shows her face; add two marks, Make for Game, Pack and Install; in the game press / at a woman. Look: do the marks show as the hands land and let go?",
     "since": "2026-12-18",
     "done": "2026-12-20"
    },
    {
     "ref": "RC49",
     "what": "Run The big man and the camera in a pair (docs/testing.md, B-1 to B-7; from the checkout by F5 on Documents\\PairGame, then game 2.51 with Codeware, REDnode for B-6). Add a Body puts the big man in the pair, two camera keys, Make for Game, Pack and Install; in the game press / at a woman, then at a big man Claude spawns. Look: does he hold as a big man would, and is the moving camera smooth?",
     "since": "2026-12-18",
     "done": "2026-12-20"
    },
    {
     "ref": "RC50",
     "what": "Run Run Game in Tab over REDbridge (docs/testing.md, GT-R1 first, then GT-1 to GT-10; REDcode main by F5 with Run REDcode and EDGEfx, game 2.51 with REDnode). The game goes into an editor tab, the release key while it loads, Size, the tab dragged to its own window, Undock, and the VS Code window closed with the game in it. Look: does the menu item under the mouse light up, and does each size take at the first pick?",
     "since": "2026-12-20",
     "done": "2026-12-20"
    },
    {
     "ref": "RC51",
     "what": "Run Run Game in Tab: three rarer cases (docs/testing.md, GT-R3 to GT-R5; REDcode main by F5, game 2.51). A second VS Code window, Undock and at once again, and Reload Window with the game in the tab.",
     "since": "2026-12-20",
     "done": "2026-12-20"
    },
    {
     "ref": "RC52",
     "what": "Look at SF-3's picture on EDGEweb's results page of 2026-12-21 (REDcode's Search and Filter in the side bar: is it clear from the line above the list which of search and filter is on, and which emptied it?). SF-11 (TweakDB) runs after the game folder's repair.",
     "since": "2026-12-21",
     "done": "2026-12-21"
    },
    {
     "ref": "RC53",
     "what": "Two Looks in VS Code, no game (docs/testing.md, MS-2 and MS-12): does the eye go to the part being worked on, and does the selected part stand out. F5 with Run REDcode with Opens Test (no other extensions). A script ran the rest on 2026-12-28.",
     "since": "2026-12-22",
     "done": "2026-12-28",
     "outcome": "Passed: Yes to both"
    },
    {
     "ref": "RC54",
     "what": "Two Looks in VS Code, no game, or on EDGEweb's results page (docs/testing.md, EA-1 and EA-2): are the words animation and clip clear, and the Add dropdown's entries.",
     "since": "2026-12-24",
     "done": "2026-12-28",
     "outcome": "Passed: Yes to both"
    },
    {
     "ref": "RC55",
     "what": "One Look in VS Code, no game (docs/testing.md, NP-6; on the Current Tests page): is her hand at the spot you copied in V's tab. F5 with Run REDcode and EDGEanim, the project PairGame.",
     "since": "2026-12-24",
     "done": "2026-12-28",
     "outcome": "NP-6 passed by EDGEweb's run on ec948d7, 2026-12-28. Every step of RC55 has passed."
    },
    {
     "ref": "RC56",
     "what": "Run EDGEanim's two or four views at once and the side panel's drawer: the one Look left (docs/testing.md, MV-9). VS Code only: F5 with Run REDcode and EDGEanim, the project PairGame.",
     "since": "2026-12-24",
     "done": "2026-12-28",
     "outcome": "Passed: Yes"
    },
    {
     "ref": "RC57",
     "what": "Run Pack and Play and Show in Game with REDnode's MCP server off (docs/testing.md, EC-1 to EC-6). Needs the game with a save loaded, and F5 with Run REDcode and EDGEanim, the project PairGame.",
     "since": "2026-12-24"
    },
    {
     "ref": "RC58",
     "what": "One Look in VS Code, no game (docs/testing.md, PA-2): is it clear which part you clicked. F5 with Run REDcode with Opens Test (no other extensions).",
     "since": "2026-12-24",
     "done": "2026-12-28",
     "outcome": "Passed: Yes"
    },
    {
     "ref": "RC59",
     "what": "Connect REDcode to your own assistants (docs/testing.md, CA-10 to CA-12; on the Current Tests page): Claude Desktop, and Codex, Gemini CLI, Cursor, Windsurf or OpenCode only if you use them. No game. F5 with Run REDcode and EDGEanim. It writes those apps' settings files, after keeping a copy.",
     "since": "2026-12-27",
     "done": "2026-12-30"
    },
    {
     "ref": "RC60",
     "what": "Let EDGEanim install its app into your running game (docs/testing.md, GA-7 and GA-8; on the Current Tests page). Needs the game with a save loaded, and F5 with Run REDcode and EDGEanim. You move the app that is there to the desktop first.",
     "since": "2026-12-27",
     "done": "2026-12-29"
    },
    {
     "ref": "RC61",
     "what": "Listen to a made line in the game: is the voice clean, and do her lips fit it? (docs/testing.md, WV-3; on the Current Tests page). Needs the game with a save loaded, and F5 with Run REDcode and EDGEwave.",
     "since": "2026-12-28"
    },
    {
     "ref": "RC62",
     "what": "One look in the game: does a line without sound read as someone speaking? (docs/testing.md, Spike LS2, LS2-4; on the Current Tests page). Only the game with a save loaded; no VS Code. The test comes out of the game after it.",
     "since": "2026-12-29"
    },
    {
     "ref": "RC63",
     "what": "One look in the game at lips made from the voice, only if EDGEweb's pictures leave it open (docs/testing.md, VL-7; on the Current Tests page). Needs the game with a save loaded, in the same sitting as RC61. F5 with Run REDcode and EDGEwave.",
     "since": "2026-12-30"
    }
   ],
   "risks": [
    "REDbridge answers one call at a time"
   ],
   "checkedBy": "REDcode session (Claude), 2026-12-30 (the owner's answers: CA-10 and VL-6 passed, CA-11 and CA-12 skipped). REDcode session (Claude), 2026-12-30 (#35 P1 passed by EDGEweb's run). REDcode session (Claude), 2026-12-30 (#35 P1 built: other tools in the sector view). REDcode session (Claude), 2026-12-30 (Find Every Copy passed by EDGEweb's run). REDcode session (Claude), 2026-12-30 (world index W3 built: Find Every Copy). REDcode session (Claude), 2026-12-30 (made lines W4 and W5 passed by EDGEweb's run). REDcode session (Claude), 2026-12-30 (made lines W5 built: the lips changed by hand). REDcode session (Claude), 2026-12-30 (made lines W4 built: lips from the voice, RC63). REDcode session (Claude), 2026-12-30 (#68 passed by EDGEweb's run; made lines W4 started). REDcode session (Claude), 2026-12-30 (#68 simple motions built; the phases EA, LS, GT and GV brought up to date, the last two done). REDcode session (Claude), 2026-12-30 (mouth shapes version 2 is in the game, RC62). REDcode session (Claude), 2026-12-29 (EDGEweb's run of RC62 recorded; mouth shapes version 2 built, waiting for the game to close). REDcode session (Claude), 2026-12-29 (WV-2 passed by EDGEweb's run; WV-3 left). REDcode session (Claude), 2026-12-29 (the mouth shapes test is in the game, RC62). REDcode session (Claude), 2026-12-29 (WV-4 passed by EDGEweb's run). REDcode session (Claude), 2026-12-29 (EDGEweb's run of RC61 recorded: the missing slots file is noticed now, 04e6148). REDcode session (Claude), 2026-12-29 (RC60 closed without a run, covered by the scripted steps). REDcode session (Claude), 2026-12-29 (EDGEweb's run of 8497cf5 recorded; the outline on hair mended, ef88d5c). REDcode session (Claude), 2026-12-28 (EDGEweb's run of 01402c9 recorded: CT-2, WV-1, TA-1 and TA-2 passed). REDcode session (Claude), 2026-12-28 (EDGEweb's run of f75fabf recorded; CT-2's grain fixed, 01402c9). REDcode session (Claude), 2026-12-28 (EDGEweb's run of GA-9 to GA-14 recorded, GA-11's fault fixed, f75fabf). REDcode session (Claude), 2026-12-28 (#51's W2 built, f2fdb5d, RC61). REDcode session (Claude), 2026-12-28 (EDGEweb's nightly round: #65, #67 and the filled magnifier built, 4611a27; PA's state put right). REDcode session (Claude), 2026-12-28 (NP-6 passed by EDGEweb's run: RC55 done). REDcode session (Claude), 2026-12-28 (NP-6's failure mended, ec948d7; EDGEanim's app update, b7e7088). REDcode session (Claude), 2026-12-28 (the owner's looks recorded: RC53, RC54, RC56 and RC58 passed). REDcode session (Claude), 2026-12-28 (EDGEweb's recheck of 9df36a9 recorded, 95ecbed). REDcode session (Claude), 2026-12-28 (EDGEweb's run of EDGEanim recorded, its faults fixed, 9df36a9). REDcode session (Claude), 2026-12-28 (EDGEweb's run on 9616ed3 recorded, fb1efd2). REDcode session (Claude), 2026-12-28 (which editor tests EDGEweb's script may run; V's view (PS4) corrected). REDcode session (Claude), 2026-12-27 (EDGEanim offers its app for the game, e623f85, RC60). REDcode session (Claude), 2026-12-27 (Connect an Assistant: five more assistants, 9616ed3, RC59). REDcode session (Claude), 2026-12-26 (the owner's answers built: the theme's focus colour, the word beside a view's title, ebc7821; Connect an Assistant's list, 7e14725). REDcode session (Claude), 2026-12-25 (#66 built, 4c82ad2). REDcode session (Claude), 2026-12-25 (the owner's looks MV-3, PM-2 and PA-2; the filled funnel and folded folders built, 1d6be04). REDcode session (Claude), 2026-12-24 (EDGEweb's run on fd9f324 recorded, MV-6 fixed, Colour only built, RC58). REDcode session (Claude), 2026-12-24 (#59 and #61 passed by script; #55 built, RC57). REDcode session (Claude), 2026-12-24 (EDGEanim: two or four views at once, RC56). REDcode session (Claude), 2026-12-24 (EDGEanim: Ctrl+S applies, Pack and Play, the words; RC54). REDcode session (Claude), 2026-12-24 (#64's three suggestions from EDGEfab built, 948abb8). REDcode session (Claude), 2026-12-24 (#64 built and pushed, 6db4eb0: one selection in the 3D view, MS-12 to MS-16). REDcode session (Claude), 2026-12-24 (#63 built and pushed, 86a4828: the section and Submeshes as tabs, MS-11). REDcode session (Claude), 2026-12-22 (#62 built and pushed, RC53; EDGEanim's own wiki section live). REDcode session (Claude), 2026-12-21 (EDGEanim for VS Code 0.1.1 released, the wiki brought to it). REDcode session (Claude), 2026-12-21 (RC24 done). REDcode session (Claude), 2026-12-21 (SF-3's Look passed, RC52 done). REDcode session (Claude), 2026-12-21 (the game folder repaired: EDGEanim's pack put back, RC24 back on the Current Tests page). REDcode session (Claude), 2026-12-21 (folders kept across a filter, fe1dbe5; SF-17 to SF-23). REDcode session (Claude), 2026-12-21 (#57 built and pushed, 07a504b; 584ae07's recheck recorded). REDcode session (Claude), 2026-12-21 (EDGEweb's SF run recorded, fixes 584ae07, RC52). REDcode session (Claude), 2026-12-21 (Search and Filter built, merged and pushed, a290172; the Connect pattern, 28dfba6; EDGEfx's focus ring, d179003). REDcode session (Claude), 2026-12-20 (the owner's Looks from EDGEweb's results page: AC1 and CA passed, PM-2 not met). REDcode session, 2026-12-20 (REDcode 0.10.20, redcode-mcp 0.10.0 and EDGEanim for VS Code 0.1.0 released; wiki brought up). REDcode session, 2026-12-20 (RC49 passed: every gate of 0.10.20 but the owner's go). REDcode session, 2026-12-20 (RC51 passed). REDcode session, 2026-12-20 (RC48 passed; the review's fixes merged, RC51). REDcode session, 2026-12-20 (RC50 passed; a review's fixes are a gate). REDcode session, 2026-12-20 (EDGEanim's store setup and #53's guard). REDcode session, 2026-12-20 (RC47 passed). REDcode session, 2026-12-20 (RC50's first run and its fix). REDcode session, 2026-12-20 (Run Game in Tab, RC50, a gate at the owner's word). REDcode session, 2026-12-20 (Connect an Assistant by script). REDcode session, 2026-12-20 (five tests by EDGEweb's script). REDcode session, 2026-12-19 (Connect an Assistant and the button states). REDcode session, 2026-12-19 (the next release's gates). REDcode session, 2026-12-18 (RC49 added: the big man and the camera in a pair). REDcode session, 2026-12-18 (RC47: EDGEanim's five views). REDcode session, 2026-12-18 (RC48 added: heads and marks). REDcode session, 2026-12-18 (RC47 added: EDGEanim's extension, E1). REDcode session, 2026-12-18 (RC46 passed: PM2 and PM3). REDcode session, 2026-12-18 (RC46 partly run). REDcode session, 2026-12-18 (PM3 built, in RC46). REDcode session, 2026-12-18 (RC45 passed). REDcode session, 2026-12-18 (RC45: fixed, to run again). REDcode session, 2026-12-18 (RC46 added: PM2 built). REDcode session, 2026-12-18 (RC45 added: P7). REDcode session, 2026-12-18 (the pair mode's PM1 built). REDcode session, 2026-12-18 (RC44 passed). REDcode session, 2026-12-18 (RC44 added: P6; the pair mode's draft). REDcode session, 2026-12-18 (RC43 passed). REDcode session, 2026-12-18 (RC43 is the handshake's end; P1 dropped). REDcode session, 2026-12-18 (RC43: P1's change taken back, retest P1-R5 to R7). REDcode session, 2026-12-18 (P3 passed; RC43 is P1's retest). REDcode session, 2026-12-18 (RC43 crashed at P3-1, fixed, to run again). REDcode session, 2026-12-18 (the Action Camera AC1 built, its test scriptable). REDcode session, 2026-12-18 (RC43 added: P3 and P1). REDcode session, 2026-12-18 (RC42 passed). REDcode session, 2026-12-18 (RC42 retest 1, fixed again). REDcode session, 2026-12-18 (RC42 run 1: two pass, two fixed for a retest). REDcode session, 2026-12-18 (RC41 passed by the owner; RC42 not run yet). REDcode session, 2026-12-17 (RC42 added: new strikes and a third-person kick). REDcode session, 2026-12-17 (paired animations agreed; RC41 added). REDcode session, 2026-12-17 (0.10.19 released).  REDcode session, 2026-12-16 (RC37 and RC39 passed by the owner). REDcode session, 2026-12-16 (glass and glow passed by the owner; RC39 added). REDcode session, 2026-12-16 (RC38 passed by the owner: old sector copies, and a material changed in the running game). REDcode session, 2026-12-16 (EDGEmat's live shader passed by the owner; Show in Game fixed, RC37 added). REDcode session, 2026-12-16 (RC21 passed by the owner, hand poses last). REDcode session, 2026-12-16 (RC36 passed by the owner). REDcode session, 2026-12-16 (RC26 and RC27 passed by the owner in the game; Freeze's end fixed, RC36 added). REDcode session, 2026-12-16 (RC26's VS Code steps and Choosing bones passed by the owner; G1 and G2 left). REDcode session, 2026-12-16 (WQ-R1 and WQ-R2 passed by script). REDcode session, 2026-12-16 (WQ1 to WQ5 and W8 passed by EDGEweb's script; its notes fixed). REDcode session, 2026-12-15 (C-R6 ready: REDnode 0.98.1 has #70, and the EDGEanim pack uses it). REDcode session, 2026-12-15 (RC25 passed, workspots W1 to W7). REDcode session, 2026-12-15 (EDGEanim as its own extension agreed, planned). REDcode session, 2026-12-15 (L5 passed; RC27 left with C-R6 on REDnode #70). REDcode session, 2026-12-15 (X6-R2 passed: the exit's hand-over is smooth). REDcode session, 2026-12-15 (the exit clip's test passed, X6-R1). REDcode session, 2026-12-15 (CP3 passed for REDcode's camera; the look lock asked in REDnode #70). REDcode session, 2026-12-15 (Made lines W3 passes, MW7 to MW11 in the game; RC35 done). REDcode session, 2026-12-15 (the world index W2 built, 43dea8d; WQ1 to WQ5 for the script). REDcode session, 2026-12-15 (MW1 to MW6 pass by script after MW3-R1 to R3). REDcode session, 2026-12-15 (MW1 to MW6 and RG1 to RG3 by EDGEweb's script; MW3 fixed, d268b86). REDcode session, 2026-12-14 (EDGEweb's nightly answered; #53 built, 0a5d666; RG1 to RG3 for the script). REDcode session, 2026-12-14 (the camera fix built, 391cca2; CP1 to CP3 for the owner). REDcode session, 2026-12-14 (the phone scene in the game: no scene tier for the camera, C-R6 and X6 wait on REDnode #70). REDcode session, 2026-12-14 (C-R6 void on an old pack in the game; X6 not run; the pack to be reinstalled). REDcode session, 2026-12-14 (RC28's camera probe run: the game's camera turns about a point 20 cm ahead, 36443b9). REDcode session, 2026-12-14 (REDbridge 0.24.0 the minimum, 0dc378f; the world index read every sector on it, REDbridge #30 closed; the Current Tests page made), REDcode session, 2026-12-14 (Made lines W3 built, dc96116: MW1 to MW6 for EDGEweb's script, MW7 to MW11 the owner's as RC35), REDcode session, 2026-12-14 (the world index (W1) passed by EDGEweb's script, RC29 done; the time left steadied), REDcode session, 2026-12-13 (EDGEweb's nightly answered; #52's three questions answered on the issue; #36's owner step added as an owner item), REDcode session, 2026-12-13 (RC33 done: Remove in the sector view agreed, W3 then the slice then W2; EDGEbuilder #15 filed), REDcode session, 2026-12-13 (Remove in the sector view proposed in sector-plugins.md after the owner's ask through EDGEweb; three decisions as a new owner item), REDcode session, 2026-12-13 (the owner's looks of 2026-12-12 on EDGEweb's results page: C2, X3, L-M2-1 and L-M2-3 yes; RC27 narrowed), REDcode session, 2026-12-12 (Made lines W1 built, steps 1 and 2 pass by script and an MCP client), REDcode session, 2026-12-12 (RC32 done: Made lines agreed by the owner, with the tab's needs as W3 to W5; W1 started), REDcode session, 2026-12-12 (#51 started at the owner's word through the REDnode session: a made line written as the game's .anims by a probe, P-line handed to the REDnode session, Made lines into the game for the owner as RC32, the .wem asked of EDGEwave #17), REDcode session, 2026-12-12 (RC31 done: the four test archives moved out of the game by the REDnode session on the owner's OK), REDcode session, 2026-12-12 (EDGEweb's script: the wiki from each view passed, RC30 done; the world index WI1, WI3, WI4, WI7 as expected, RC29 narrowed to WI2, WI5, WI6; the too-new clip message as expected), REDcode session, 2026-12-11 (four test archives found replacing game files, the LS2 one opening every woman's jaw: RC31 for the owner), REDcode session, 2026-12-11 (EDGEweb's nightly: HC4 yes by the owner, Hair cards (#50) passed), REDcode session, 2026-12-11 (the wiki from each view built, RC30; a clip made with a newer REDcode says so), REDcode session, 2026-12-11 (W1 the world index built and measured, RC29; #50 hair cut-outs, HC1 to HC3 by EDGEweb's script, HC4 under RC20; #49 MCP annotations), REDcode session, 2026-12-10 (the owner: REDcode waits for RED4ext, redscript and Codeware on 2.51, a gate added), REDcode session, 2026-12-10 (the release gate's Nexus fix done, ER2; the owner's go asked separately), REDcode session, 2026-12-09 (the owner's CC1 yes recorded; CC3 and DC4 as a side-by-side with the game, GS1 to GS7, under RC20, ae75722), REDcode session, 2026-12-09 (#48 DC1 to DC3 pass by script, DC4 under RC20),REDcode session, 2026-12-09 (#48 mesh decals built, its test waits on EDGEmat; #47 weathering in the Library built), REDcode session, 2026-12-09 (#46 CC-R1 and CC1' pass by script, CC3 under RC20), REDcode session, 2026-12-09 (#46 CC1 as expected by script, CC2 dropped, CC-R1), REDcode session, 2026-12-08 (#46's REDcode side built, its test waits on EDGEmat), REDcode session, 2026-12-08 (release gates for 0.10.19 set), REDcode session, 2026-12-08 (W0 done), REDcode session, 2026-12-08 (EDGEweb's script results recorded: Exit clip partly run, C2 retake pictures, C-R5 passes, M2's looks' pictures), REDcode session, 2026-12-07 (the camera composition probe: five clips, K0 to K4 for the owner; the Camera block end fix), REDcode session, 2026-12-07 (the owner's looks: Props passes; C2 retake; L5's Blend back fixed), REDcode session, 2026-12-07 (phase BD: the Bodies page agreed 2026-11-26, as RC13 says), REDcode session, 2026-12-07 (owner items RC1, RC2, RC3, RC12, RC15, RC18, RC23, done and deleted on 2026-12-06, put back), REDcode session, 2026-12-07 (sweep at the owner's ask: Sector layers done, four phase texts brought to their passed tests, Props P1 to P8 and the never-run list, owner items RC4 to RC17 already done, kept), REDcode session, 2026-12-07 (the exit clip built, X1 to X6 for the owner), REDcode session, 2026-12-07 (the owner's P and C8 run: P1 to P8 work, C8's field of view fixed with tier 3 for the weapon swap, C-R4 to C-R6), REDcode session, 2026-12-07 (PM1 as expected by EDGEweb's script; the same-tab grid after Apply fixed, C-R3), REDcode session, 2026-12-07 (the held item's materials built, PM1 and PM2),REDcode session, 2026-12-07 (C6, C7 and their retests pass by EDGEweb's script; the Camera track waits on the owner's C2 and C8), REDcode session, 2026-12-07 (EDGEweb's P, F and C runs: Freeze passes, C6 and C7 fixed in ab1984e, the night's looks an owner item), REDcode session, 2026-12-07 (O1-R5 and O1-R6 as expected by EDGEweb's script: Sector overlaps O1 passes), REDcode session, 2026-12-06 (Freeze F4 and F-R1 from the owner's run, the Freeze hang and the eye camera jump fixed, V1 to V6 replaced by the Camera track, tonight's EDGEweb queue), REDcode session, 2026-12-06 (the Camera track built),REDcode session, 2026-12-06 (Freeze built; P8 and V7 from the owner's game run), REDcode session, 2026-12-06 (owner actions already done taken off: RC23, RC12, RC1, RC2, RC3, RC15, RC18), REDcode session, 2026-12-06 (O1-R4 recorded, the bar fixed, O1-R5), REDcode session, 2026-12-06 (PS4 built: V's view on the head, Key View), REDcode session, 2026-12-06 (PS2 passed by the owner), REDcode session, 2026-12-06 (PS3 built: Props, item events, the item in the hand), REDcode session, 2026-12-06 (Coarser levels' slowness fixed, O1-R4; PS3 started; looks marked for the owner's dossier), REDcode session, 2026-12-06 (EDGEweb's PS2 run, the Shot lane's words), REDcode session, 2026-12-06 (PS2 built: Eyes and Shot; EDGEweb's retests; T-R8 and T-R9), REDcode session, 2026-12-06 (EDGEweb's night: workspots and Make for V by script, T-R2 and T-R4 fixed), REDcode session, 2026-12-06 (RS-R4 passes: When REDbridge stops passed), REDcode session, 2026-12-06 (EDGEweb's night: RS-R3, O1-R2, O1-R3, three never-run tests; RS-R4), REDcode session, 2026-12-05 (REDbridge 0.23.0 the minimum, origin rule dropped, O1-R2 and O1-R3), REDcode session, 2026-12-05 (L1 passed, Blend back built, L5), REDcode session, 2026-12-05 (Loop and Repeat on a timeline clip built, L1 to L4 and G2 for the owner), REDcode session, 2026-12-05 (Trim and Duplicate Track built, retests T-R1 to T-R5), REDcode session, 2026-12-05 (Make for V: V1 and V2 run by the owner, four timeline changes built, retests V-R1 to V-R5), REDcode session, 2026-12-05 (PS1 built: Make for V; V1 to V6 and G1 for the owner), REDcode session, 2026-12-05 (PS0 built: workspots in the animation view; W1 to W7 for the owner), REDcode session, 2026-12-05 (camera probe CD1 passed: V sees her body looking down during a workspot), REDcode session, 2026-12-05 (the camera probe reworded to the owner's meaning: looking down at V's body), REDcode session, 2026-12-05 (the phone scene's plan agreed, PS0 to PS4; the camera probe for the owner), REDcode session, 2026-12-05 (the phone probe passed, RC23 done), REDcode session, 2026-12-05 (the phone probe made, PP1 to PP4 for the owner), REDcode session, 2026-12-05 (waits and ref on the open hand tests; Use in Timeline and the game tab retests passed, from docs/testing.md), REDcode session, 2026-12-05 (unpassed hand tests sorted: three owner items, two by script, the rest holding up nothing), REDcode session, 2026-12-05 (RS-R1 and RS-R2 pass by script, one more fix, RS-R3), REDcode session, 2026-12-05 (CP-R1 to CP-R4 pass by script; RS1 to RS3 by script, two message fixes; #12 steps 2 and 3 pass by script, EDGEquest's EQ14), REDcode session, 2026-12-05 (#45 W1 to W6 pass by EDGEweb's script), REDcode session, 2026-12-04 (nightly: CP findings fixed, G-R1 recorded, #45 built with its test, the wiki's copies line moved to tested), REDcode session, 2026-12-04 (phase details for ST, GT, GV in phases/REDcode.js; ST and GV to in progress, their tests passed; the #44 test added under GT), REDcode session, 2026-12-04 (RC18: #35's design agreed with all five recommendations, not built), REDcode session, 2026-12-04 (RC17: #38's M6 passed by the owner's eye), REDcode session, 2026-12-04 (RC14: R15 passes, A modder's report passed, R1 to R15), REDcode session, 2026-12-04 (RC14: R10 to R14 pass for the owner; the To Tab tree's reload fixed, retest R15), REDcode session, 2026-12-04 (RC14: R4 to R9 pass for the owner; the Properties heading's copy button built, R14), REDcode session, 2026-12-04 (RC14: R1 to R3 pass for the owner; Show in 3D from the tree's entries and copies, and Back and Forward in the tree, built for R4 and R2's ask, R10 to R13), REDcode session, 2026-12-04 (TL10's copy and paste across clips built, test CP1 to CP9; #42's G6 black parts fixed, retest G-R1; #42 and #43 script runs recorded; main raised to 0.10.19), REDcode session, 2026-12-03 (#42: steps G1 to G6 for glass and glow in REDcode's own views, for EDGEweb's script run with EDGEmat main), REDcode session, 2026-12-03 (EDGEweb's script run of CB and HP recorded, CB2 and HP4 fixed, retests; REDbridge stack overflow handled, #28 filed, RS1 to RS3), REDcode session, 2026-12-03 (#43 built: EDGEmat's live shader, script check passes; #44 done on main: game_start and game_stop ask the player; the Overlaps Why lines wrap; EDGEweb's wiki pictures matched in words), REDcode session, 2026-12-02 (TL10: choosing bones built, hand test CB1 to CB10; the rule on AI providers on hosting sites), REDcode session, 2026-12-02 (EDGEanim's Nexus page moved to 40375 with 0.1.0 and a description naming no AI service, after Nexus took 39316 down for naming Uthana), REDcode session, 2026-12-02 (TL10's first part built: hand poses from the game, hand test HP1 to HP8), REDcode session, 2026-12-02 (REDcode 0.10.18, redcode-mcp 0.8.0, world-view 0.2.0 and EDGEanim 0.1.0 released; the wiki at 0.10.18; #38 and #39 closed), REDcode session, 2026-12-02 (O2-R2 passes: every release-gate test has passed), REDcode session, 2026-12-02 (R1 and O2-R1 pass; the ghost tint's swatch built, retest O2-R2), REDcode session, 2026-12-02 (M2-3, M2-4 and T11 pass: M2 and the timeline test passed; EDGEanim's Nexus description pushed), REDcode session, 2026-12-02 (the owner's names: the pack renamed EDGEanim before its first release, ids included; the sector command back to REDcode: Open Sector Here), REDcode session, 2026-12-02 (L4 and Sector Tools L1 passes, H8 and H9; O2-5 passes, Ghost in dark red; T4 passes, the fist not yet natural; Animation Timeline draft 0.5 agreed, TL10 next; Animation Tools' Nexus page 39316), REDcode session, 2026-12-01 (L4 and Sector Tools L1: H4 to H7 pass; the sector view's cursor fix, retest R1), REDcode session, 2026-12-01 (L4 and Sector Tools L1: H1 to H3 pass, H4 and H5 called; openSector's window 0 fixed in the package 0.4.1), REDcode session, 2026-12-01 (Clips for V: V-R7 passes), REDcode session, 2026-12-01 (Clips for V: V-R6 passes, every required step passes), REDcode session, 2026-12-01 (Clips for V: V-R4 passes; V's arms in the animation view, retests V-R6 and V-R7), REDcode session, 2026-12-01 (Clips for V: V's turned first person view fixed, the Root started as the game's; retests V-R4 and V-R5 for the owner), REDcode session, 2026-12-01 (Clips for V retest: legs back, arms still missing on V's female body), REDcode session, 2026-12-01 (Clips for V: step 9's garbled V clips fixed, SIMD to compressed; retests V-R1 to V-R3 for the owner), REDcode session, 2026-12-01 (Clips for V run by the owner: 1 to 8 and 10 pass, step 9 twists V's body), REDcode session, 2026-12-01 (RC17 narrowed after EDGEmat's fix; EDGEweb's run of 2026-11-30 recorded: M2, the search retest, the Coarser levels label, O2-9 still not confirmed; #35's draft page for the owner)",
   "currentTestCount": {
    "tests": 4,
    "steps": 9,
    "refs": [
     "RC57",
     "RC61",
     "RC63",
     "RC62"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "REDbridge",
   "code": "RB",
   "ownerSeq": 5,
   "currentTests": "https://claude.ai/artifact/7UF72jReidJ7uaYuodTqjq#redbridge",
   "group": "Core toolkits",
   "role": "The engine host: WolvenKit's libraries behind JSON-RPC for REDcode, EDGEdeck, REDnode and the rest (GPL-3.0)",
   "stage": "released",
   "version": "0.25.0",
   "lastTag": "v0.25.0",
   "lastTagDate": "2026-12-22",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 10,
   "sessions": [
    "REDbridge (GPL borders)"
   ],
   "wiki": "wiki/redbridge/",
   "plan": {
    "name": "The bridge side of REDcode's roadmap, and requests from other tools",
    "source": "docs/index.md",
    "phases": [
     {
      "id": "C0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "C1",
      "title": "Bridge MVP",
      "status": "done"
     },
     {
      "id": "C2",
      "title": "Browse",
      "status": "done"
     },
     {
      "id": "C3",
      "title": "Edit: document sessions",
      "status": "done"
     },
     {
      "id": "C4",
      "title": "Ship: pack, export, import",
      "status": "done"
     },
     {
      "id": "C5",
      "title": "View: sound, tweakdb, loc, mesh items",
      "status": "done"
     },
     {
      "id": "2.5",
      "title": "Game 2.5, on WolvenKit 10.0.0-beta.1",
      "status": "done"
     },
     {
      "id": "#14",
      "title": "Animations: export with rigs (0.13.0), anims.info (0.14.0), .anims import (0.15.0) done; rig import parked until EDGEfab's F7a",
      "status": "in progress"
     },
     {
      "id": "#18",
      "title": "sector.build removals (ArchiveXL node deletions of entries, with an entity's proxy meshes) for EDGEbuilder's doors; passed in game with EDGEbuilder's D1b; released in 0.16.0 on 2026-11-19",
      "status": "done"
     },
     {
      "id": "Linux",
      "title": "Linux by Proton: the Windows build under Proton or Wine (decided 2026-11-29); the self-contained zip since 0.22.0, the probe passed under Proton, REDnode's Get REDbridge passed in the game. Untested: sound imports, the game loading an archive made there, the bridge beside the running game. REDcode and EDGEdeck not started; the native build is the fallback",
      "status": "done"
     },
     {
      "id": "#19",
      "title": "anims.sync and spline root motion in seconds, for REDcode's A3; released in 0.17.0 on 2026-11-20; passed in REDcode's A3 hand test, closed",
      "status": "done"
     },
     {
      "id": "#20",
      "title": "SIMD clips with sync joints exported as the game stores them (WolvenKit issue 3306), and their sync tracks read; released in 0.17.0; passed in REDcode's A3 hand test, closed",
      "status": "done"
     },
     {
      "id": "K4a",
      "title": "keys.* on the shared key store, decrypted in .NET, off unless started with --keys; released in 0.18.0 on 2026-11-21, for REDcode's Keys (REDcode #33); REDcode's Keys (K4b) passed with the owner on 2026-11-21 and shipped in REDcode 0.10.16",
      "status": "done"
     },
     {
      "id": "#22",
      "title": "window.* for REDcode's Game view: the game's window docked on a VS Code webview, off unless started with --windows; REDcode's asks from its 2026-11-23 test (an inset, the owner cleared while hung, the release key's Alt tap) built 2026-11-25; released in 0.20.0 on 2026-11-26 Closed on 2026-12-24 after REDcode's runs with the real game (RC50, RC51).",
      "status": "done"
     },
     {
      "id": "#24",
      "title": "cr2w.getNode, getNodes, search and patch walk into parsed buffer classes (worldInstancedMeshNodeBuffer, WorldTransformsBuffer and the rest), for REDcode's CR2W editor; released in 0.20.0 on 2026-11-26; REDcode's R9 passed with the owner on 2026-12-04 and REDcode asks for 0.23.0 or later; closed",
      "status": "done"
     },
     {
      "id": "#23",
      "title": "sector.find's variants with their ranges, sector.nodes' ranges, and sectors from mods' .xl files and a project, for REDcode's sector layers (item 3 not needed); released in 0.20.0 on 2026-11-26",
      "status": "built, tests pending"
     },
     {
      "id": "#25",
      "title": "sector.nodes: occluder copies from their buffer, a box per copy (instanceBounds) and where each box came from (boundsFrom), for REDcode's sector overlaps; and hide distances per mesh (hide: near and far), for REDcode's sector view; released in 0.21.0 on 2026-11-29; REDcode's O1-R2 and O1-R3 came out as expected by EDGEweb's script on 2026-12-05 and REDcode asks for 0.23.0 or later; closed",
      "status": "done"
     },
     {
      "id": "#28",
      "title": "Every request on a thread with a 256 MB stack, so deep files such as woman_base_deformations.animgraph convert instead of killing REDbridge (from REDcode); fixed on main 2026-12-03 (15de384), tools/deep-json-check.py and the probe pass; not released; 0.23.0 prepared with it on 2026-12-04 (the probe, keys-check, the deep JSON check 20 of 20 and REDcode's smoke test passed on its build); released in 0.23.0 on 2026-12-05; closed",
      "status": "done"
     },
     {
      "id": "#26",
      "title": "window.*: per-monitor DPI on every window call's thread, a refused process-wide DPI call logged, window.reclip; released in 0.22.0 on 2026-11-30; not tried with the real game yet, which waits on REDcode's Game view moving to window.* (as #22) Closed on 2026-12-24 after REDcode's runs with the real game (RC50, RC51).",
      "status": "done"
     },
     {
      "id": "#29",
      "title": "modkit.import of an .mlmask with three or more layer sizes: WolvenKit's importer keeps only two (largest and smallest) and writes a third size wrong; fix agreed on the issue: REDbridge scales the middle sizes up to the largest and says so in the result. Built on main 2026-12-13 (96f47d4): the answer's mask lists the sizes and each scaled layer; tools/mask-check.py passes (and shows the bug on 0.23.0); released in 0.24.0 on 2026-12-14; closes once EDGEmat or EDGEfab imports a three-size mask",
      "status": "built, tests pending"
     },
     {
      "id": "#30",
      "title": "sector.nodes: 4 game sectors did not read, on 2.5 and 2.51 alike. Three: WolvenKit's types refuse a device's skill checks stored as another container class, now left empty and named in warnings (sector.nodes only, never cr2w.open). One: an occluder WolvenKit reads out of step gave infinities that failed REDbridge's answer, now left out with a warning. Built on main 2026-12-14 (a4a8125); the probe reads all four; released in 0.24.0 on 2026-12-14; REDcode's world index read all 26,350 sectors of 2.51 with it, 0 failed; closed 2026-12-14",
      "status": "done"
     },
     {
      "id": "SK",
      "title": "sector.build: particle, effect, decal and occluder objects, and a light's hide distance (9 times its radius), with the defaults game 2.51's own sectors hold. Built on main 2026-12-14 (b508286), checked by the probe, released in 0.25.0 (2026-12-22) (whether 2.51 draws a plain decal node is unverified: the game keeps its own decals only cooked). For EDGEbuilder's B5-1 to B5-3 and EDGEfx",
      "status": "built, tests pending"
     },
     {
      "id": "SC",
      "title": "sector.build: collision objects (boxes, spheres, capsules, each with its size, place, turn and physics material, under one of the game's collision presets) and a collision box fitted to a mesh or entity, written as the game's plain collision node with the values 2.51's own collision holds. Built on main 2026-12-14 (99ef23f), checked by the probe, released in 0.25.0 (2026-12-22): whether 2.51 loads a plain collision node from a mod's sector is unverified (the game keeps its own only cooked). For EDGEbuilder's B5-4 and EDGEmap's ground. Seen in the game on 2026-12-15.",
      "status": "done"
     },
     {
      "id": "SE",
      "title": "sector.build: the game's own world edited in place through ArchiveXL (changes: a node moved, turned, scaled, given another resource, appearance or spawner record, single instanced copies and collision actors moved, a moved entity's proxy meshes with it; removals of single copies or actors), each checked against its 2.51 sector; sector.nodes lists collision actors. Built on main 2026-12-14 (1603254), checked by the probe, released in 0.25.0 (2026-12-22). For EDGEbuilder's edits of the game's world.",
      "status": "built, tests pending"
     },
     {
      "id": "SP",
      "title": "sector.build: copies of the game's own things (a copy object names a game entry; entities, lights, sound emitters, particles, effects, decals, occluders and meshes, cooked parts made plain), streaming at the original's distance. Built on main 2026-12-14 (e329054), checked by the probe (a copied light equal to the game's), released in 0.25.0 (2026-12-22). MCP tools for sector.build asked of REDcode (REDcode #53). Next proposed: doors with their behaviour, after an in-game probe Seen in the game on 2026-12-15.",
      "status": "done"
     },
     {
      "id": "WB",
      "title": "Wwise sound banks for EDGEwave's A4 (REDbridge #33): sound.banks, sound.graph (events resolved across banks down to their sounds' media, with the switch or state group a switch container follows and the children per value, and a blend container's game parameter and curves) and sound.bankObjects. REDbridge's own reader, written from the game's banks. Built on main 2026-12-22 (7c73bc2), checked by the probe and against the game's own sfx_container.opusinfo (17,625 events reach exactly its sounds); not released. Not read yet: a music switch's decision tree",
      "status": "built, tests pending"
     },
     {
      "id": "RC",
      "title": "sector.build: road and cable objects (step 7 of the NCWE review, for EDGEmap): one of the game's bendable meshes laid along a curve through world points, in whole lengths of the mesh with one frame per bone, written as game 2.51's own cooked road and cable nodes (one node per kind holding every piece); a road gets collision boxes along its curve. Built on main 2026-12-22 (bf64a0a): one of the game's own road and cable pieces laid again comes out with the game's frames, and the probe bakes and reads back a road and a cable; not yet tried in the game (its test to come with RB5's second run)",
      "status": "built, tests pending"
     },
     {
      "id": "TL",
      "title": "Traffic lanes (step 8 of the NCWE review, for EDGEmap and EDGEbuilder): traffic.lanes reads the game's lanes, traffic.build writes its four traffic files into a project with new lanes linked to game lanes by identity and linked back. Built on main 2026-12-26 (76312c7) at the owner's yes; with no new lanes the files come out byte for byte the game's; not yet tried in the game. Mods share traffic through a merge at deploy in EDGEdeck (its request waits for lanes seen working in the game)",
      "status": "built, tests pending"
     },
     {
      "id": "EL",
      "title": "Elevators: a cabin riding between floors, call panels, landing doors and an unseen shaft, built as the game builds its own (step 9, for EDGEbuilder's interiors). Needs an in-game probe first, like doors. Added at the owner's word 2026-12-24",
      "status": "planned"
     },
     {
      "id": "JN",
      "title": "Junctions where a scene's roads meet: one surface in the game's street materials with curbs and sidewalks, and collision, the roads stopping at its edge (step 10, for EDGEmap). Needs new meshes made by the bake. Added at the owner's word 2026-12-24",
      "status": "planned"
     },
     {
      "id": "TS",
      "title": "Terrain (step 11, REDbridge #34, for EDGEmap's T3 and EDGEworld's W4; the owner put it next on 2026-12-28). Step 1, collision, built on main 2026-12-28 (bd85af9): a terrain object (a greyscale height PNG with origin, spacing and range) becomes the game's own terrain collision cells; a game cell baked again comes back within 1 mm; not yet tried in the game. Next: the surface meshes, then the far stand-in, later roads and plants",
      "status": "in progress"
     },
     {
      "id": "WC",
      "status": "planned",
      "title": "window.capture (REDbridge #35, for EDGEfactory's Game block): live JPEG pictures of the game's window as notifications, behind --windows; accepted 2026-12-28 with its shape, queued after terrain's first step"
     }
    ]
   },
   "nextRelease": {
    "version": "0.26.0",
    "needs": [
     "RB5's second run, with roads, cables, a traffic lane and a terrain",
     "The owner's go for a release run"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Roads, cables, traffic lanes and terrain collision (bf64a0a, 76312c7, bd85af9) tried in the game, in RB5's second run",
      "refs": [
       "RB5"
      ]
     },
     {
      "what": "The owner's go for the release run",
      "go": true
     }
    ],
    "gatesBy": "REDbridge session (GPL borders), 2026-12-28 (sound banks and #32's fix need no game; roads, cables, traffic lanes and terrain collision need RB5's second run)"
   },
   "handTests": [
    {
     "name": "Terrain collision from a height PNG (sector.build terrain, #34 step 1)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-28, bd85af9, game 2.51: one of the game's own cells baked again from a PNG comes back with the game's header and every sample within 0.6 mm, its node where the game's stands; a test ground gets a cell per 128 m square, holes outside it, heights within 1 cm; refusals; the whole probe passes (99 s)"
    },
    {
     "name": "Traffic lanes read and written (traffic.lanes, traffic.build)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-26, 76312c7, game 2.51: 33,953 lanes read from ep1_1_nightcity.archive; with no new lanes the four files come out byte for byte the game's; a lane carried on from a game lane is linked both ways; refusals; the whole probe passes (97.5 s)"
    },
    {
     "name": "Requests sent at once (tools/concurrency-check.py, #32)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-24, 71b66ad: bursts of 120 cr2w.describeType calls failed in 3 of 15 runs on 0.25.0 and in none of 13 after the fix; mixed bursts pass; the probe passes (72.6 s) and #28's deep animgraph still converts"
    },
    {
     "name": "Road and cable kinds against the game's own (one road piece and one cable piece laid again through their frame points) and the probe's road and cable bake",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-22, game 2.51, bf64a0a: frames within 0.2 cm and 1 degree of the game's; refusals of a mesh not rigged for bending; a longer road in 8 pieces in one node; the whole probe passes (64 s)"
    },
    {
     "name": "Probe and cross-checks on the sound bank reader (sound.banks, sound.graph, sound.bankObjects)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-22, game 2.51, 7c73bc2: all 204 banks and 204,910 objects read with no layout failure; 17,625 events reach exactly the sounds sfx_container.opusinfo groups under them; every bus a sound names is a bus; the whole probe passes (43.9 s)"
    },
    {
     "name": "sector.build in the game: new objects, collision, copies and edits of the game's own things (hall outside V's apartment, test mod REDbridge Scene Test)",
     "steps": 13,
     "status": "partly run",
     "waits": "owner",
     "ref": "RB5",
     "note": "First run 2026-12-15 on the dev PC: steps 2 to 9 passed (particle, effect, decal, a collision block V stands on, a crate with a fitted collision box, copies of a cooked mesh, a destructible and an entity). Step 1, the light, not seen: baked lights lit no channel, fixed on main (ba33698, unverified). Steps 10 to 13, edits of the game's own objects, could not be judged (ArchiveXL applied them all, but the steps did not lead to the objects). A second version, each edited object with an untouched copy beside it, a marker and a map, waited on pictures of the hall: EDGEweb took them in the game on 2026-12-29, with a map of the edited objects (Projects\\REDbridgeSceneTest\\hall-2026-12-29). Next: REDbridge's session builds it"
    },
    {
     "name": "Probe and REDcode's smoke test on the 0.15.0 build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-18, game 2.5"
    },
    {
     "name": "Probe on #18's build (sector.build removals)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-19, game 2.5"
    },
    {
     "name": "Probe on #18's correction (entries, proxies)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-19, game 2.5: D0's door and its proxy written as D0's working .xl"
    },
    {
     "name": "EDGEbuilder D1b: doors baked through sector.build",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19, game 2.5, a build of main: four deletions with two stand-ins; both doorways stayed open"
    },
    {
     "name": "Probe on #19 (anims.sync, spline root motion)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-19, game 2.5: the probe set's tracks; the AV's Root ends at 7.3 s; a round trip keeps its keys"
    },
    {
     "name": "Probe on #20 (SIMD clip with sync joints)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-20, game 2.5: injector__fpp exports with the rig's translations and scale 1; its sync rotations match Sandra's"
    },
    {
     "name": "keys-check.mjs (K4a)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-20: 23 checks both ways against REDnode's keys.mjs; the dev PC's own store reads the same"
    },
    {
     "name": "REDcode A3 on REDbridge 0.17.0 (#19, #20)",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-20: synced sets, the SIMD player whole"
    },
    {
     "name": "window-check.mjs (#22)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-22: 24 checks against two Electron stand-ins; the probe passes on the same build"
    },
    {
     "name": "REDcode's Run in Tab with the game (#22)",
     "steps": null,
     "status": "not run",
     "ranBy": "owner",
     "note": "Waits on REDcode: its move to window.* after its M2, and a test written for it. REDcode's Game view (G2) passed on 2026-11-23 and 2026-11-29 on its interim PowerShell helper; REDcode moves to window.* after its M2, with no test written yet",
     "waits": "other"
    },
    {
     "name": "Scratch check and probe on #24's build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-25, game 2.5: 15 checks on the issue's sector (buffers walked, searched, patched, saved and read back); probe and REDcode's smoke test pass"
    },
    {
     "name": "Scratch check and probe on #23's build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-25, game 2.5: 20 checks; 5,190 sectors with 21,079 variants, the dev PC's EDGEbuilder bake found in its own archive"
    },
    {
     "name": "REDcode's use of #23 and #24 (sector layers, buffer edits)",
     "steps": null,
     "status": "partly run",
     "ranBy": "owner",
     "note": "#24's part passed: REDcode's R9 (a copy's transform edited inside a WorldTransformsBuffer) with the owner on 2026-12-04, and REDcode's main asks for REDbridge 0.23.0 or later; #24 closed. Left: #23, which REDcode does not use yet, with no test written",
     "waits": "other"
    },
    {
     "name": "Scratch check and probe on #25's build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-26, game 2.5: 11 checks; exterior_-11_11_0_1 entry 899's two copies boxed to 0.2 mm of its matrices; exterior_-3_2_0_3's 117 occluders with 300 copies, none boxed at the origin; the probe passes"
    },
    {
     "name": "REDcode's use of #25 (sector overlaps)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-05, EDGEweb's script, REDcode 6cfae3e with REDbridge 0.23.0: O1-R2 (exterior_-11_11_0_1's Overlaps: 30 sectors reach in, 1,216 things against 3,189 sectors, 0 left out) and O1-R3 (a 0.21.0 refused with Update REDbridge) came out as expected; REDcode's main asks for 0.23.0 or later; #25 closed 2026-12-06"
    },
    {
     "name": "window-check.mjs (#22) on the 0.20.0 release",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-26 23:51, EDGEweb's nightly run on the dev PC with the release zip: All passed. A run earlier that day failed at 'the webview is found by UI Automation' (0.19.0's code too), so the failure comes and goes on this PC; cause open"
    },
    {
     "name": "Probe, keys-check and REDcode's smoke test on the 0.22.0 build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-30, game 2.5, before release run 46441836597"
    },
    {
     "name": "mask-check.py and the probe on #29's build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-13, game 2.51: 21 checks (64, 128, 512 px layers imported and read back; on 0.23.0 the 128 px layer comes back 64 px); the probe passes in full on 2.51 (its door step now finds V's door by hash, since 2.51 renumbered that sector)"
    },
    {
     "name": "The probe and an occluder scan of every sector on #30's build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51: the probe reads the four sectors; the scan of 26,385 sectors (11,966 occluders, 38,884 copies) left out only entry 774 of ep1\\exterior_-40_-38_0_0"
    },
    {
     "name": "Probe, mask-check.py and REDcode's smoke test on the 0.24.0 build",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51, on the Release build before release run 49254605639"
    },
    {
     "name": "Probe on the scene kinds (particle, effect, decal, occluder, light hide distance)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51, b508286: each kind written and read back with its defaults, sector.nodes reads them, bad scenes refused; REDcode's smoke test and mask-check also pass"
    },
    {
     "name": "Probe on sector.build's collision (shapes, a fitted box, the game's preset and material names)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51, 99ef23f: each shape read back with PhysX sizes, the fitted box matches the mesh's bounds, unknown names warned, bad shapes refused; REDcode's smoke test and mask-check also pass"
    },
    {
     "name": "Probe on sector.build's in-place edits (changes, part removals, a door moved with its proxy)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51, 1603254: the .xl's mutations and part deletions as ArchiveXL reads them, wrong parts and kinds refused, V's door moved with its proxy in another sector; the whole probe (61.7 s) and REDcode's smoke test pass"
    },
    {
     "name": "Probe on sector.build's copies (seven kinds from 2.51 sectors, bad copies refused)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-14, game 2.51, e329054: each copy read back with its original's resource and streaming distance, the copied light's node equal to the game's value for value; the whole probe (59.5 s) and REDcode's smoke test pass"
    },
    {
     "name": "REDnode's Get REDbridge under Proton takes the self-contained zip",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-30, the Linux laptop, REDnode 0.80.0: REDbridge 0.22.0 installed and ready with .NET 10 inside it"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "EDGEbuilder",
     "what": "#11 is used when B3b or B7 starts (B3b itself waits on REDnode #24)",
     "ref": "REDbridge #11",
     "done": "2026-11-20"
    },
    {
     "who": "EDGEfab",
     "what": "An in-game check that an imported clip plays; for rig import, F7a's prop and bones (F7a, after its F3 and F2, may need no writer)",
     "ref": "REDbridge #14"
    },
    {
     "who": "REDcode",
     "what": "Its Game view (G1, G2) to use window.* and start REDbridge with --windows (REDcode's RC50 and RC51 passed with the real game on 2026-12-20; closed)",
     "ref": "REDbridge #22",
     "done": "2026-12-24"
    },
    {
     "who": "REDcode",
     "what": "Use 0.20.0's variants with their ranges and mods' sectors in its sector layers, with a test written for it; the issue closes once that passes (#24's part passed and closed on 2026-12-06)",
     "ref": "REDbridge #23"
    },
    {
     "who": "REDcode",
     "what": "Use #25's occluder copies, instanceBounds and boundsFrom in its sector overlaps, now that 0.21.0 carries them, raising its minimum; the issue closes once that passes",
     "ref": "REDbridge #25",
     "done": "2026-12-06"
    },
    {
     "who": "REDcode",
     "what": "Its Game view on window.* run with the real game and the owner, which also tries #26's DPI and reclip fixes; #26 closes then (REDcode's RC50 and RC51 passed with the real game on 2026-12-20; closed)",
     "ref": "REDbridge #26",
     "done": "2026-12-24"
    },
    {
     "who": "EDGEwave",
     "what": "Use sound.graph in A4 step 3 once a REDbridge release carries it, raising its minimum; #33 closes then",
     "ref": "REDbridge #33"
    },
    {
     "who": "EDGEmat or EDGEfab",
     "what": "Import a mask with three or more layer sizes through 0.24.0 or later; #29 closes then",
     "ref": "REDbridge #29"
    }
   ],
   "ownerActions": [
    {
     "ref": "RB5",
     "what": "Run RB5's second test (REDbridge Scene Test 2, in the game since 2026-12-30 12:11): start the game near H10, allow the REDnode test session, and answer seven looks on the Current Tests page (#RB5): the hall's light and edits, Dogtown's plaza (road, cable, terrain ramp) and the street below H10 (a traffic lane). REDbridge's or EDGEweb's session drives V; about 30 to 40 minutes. The mod comes out at a deploy afterwards",
     "since": "2026-12-14"
    },
    {
     "ref": "RB1",
     "what": "Decide when to schedule Linux support",
     "since": "2026-11-16",
     "done": "2026-12-05",
     "outcome": "Decided: the Proton route (the Windows build under Proton or Wine), chosen 2026-11-29. REDbridge's side shipped in 0.22.0 (the self-contained zip) and REDnode's Get REDbridge passed under Proton. REDcode and EDGEdeck on Linux get request issues when you want them; the native build only if needed for checks or servers"
    },
    {
     "ref": "RB3",
     "what": "Close REDbridge #15 and #16: both passed in the game 2026-11-08 (EDGEbuilder 0.8.1)",
     "since": "2026-11-16",
     "done": "2026-11-17",
     "outcome": "Both closed on GitHub on 2026-11-17"
    },
    {
     "ref": "RB4",
     "what": "Place REDbridge #23 (items 1 and 2) and #24 in the order; neither is urgent. Recommended: #24 first (it lets REDcode edit inside sector buffers and drop a workaround), then #23",
     "since": "2026-11-25",
     "done": "2026-11-25",
     "outcome": "Build the requests now, ahead of the scene spike"
    }
   ],
   "risks": [
    {
     "what": "Open requests: #14 (EDGEfab, waits on its F7a), #21 (the wiki rule: followed for 0.19.0, not yet written in its CLAUDE.md), #22 (built, waits on REDcode's Game view), #23 (REDcode's sector layers: variants with their ranges and mods' sectors; its item 3 dropped after REDcode's probe), #24 (cr2w walking into parsed buffers such as worldInstancedMeshNodeBuffer, from a modder's report)",
     "done": "2026-11-25"
    },
    {
     "what": "Open requests: #14 (EDGEfab, waits on its F7a), #22 (built, waits on REDcode's Game view), #23 and #24 (built on main 2026-11-25, wait for REDcode to use them and a release)",
     "done": "2026-12-13"
    },
    {
     "what": "Open requests: #14 (EDGEfab, waits on its F7a), #22 and #26 (released, wait on REDcode's Game view with the game), #23 (released, waits on REDcode's sector layers), #29 (an .mlmask with three layer sizes imports a wrong layer; started 2026-12-13), #30 (4 game sectors do not read, a WolvenKit fault; started 2026-12-13)",
     "done": "2026-12-14"
    },
    {
     "what": "Open requests: #14 (EDGEfab, waits on its F7a), #22 and #26 (released, wait on REDcode's Game view with the game), #23 (released, waits on REDcode's sector layers), #29 (released in 0.24.0, waits on EDGEmat or EDGEfab importing a three-size mask), #30 (released in 0.24.0, waits on REDcode's world index reading every sector)",
     "done": "2026-12-14"
    },
    "Open requests: #14 (EDGEfab, waits on its F7a), #22 and #26 (released, wait on REDcode's Game view with the game), #23 (released, waits on REDcode's sector layers), #29 (released in 0.24.0, waits on EDGEmat or EDGEfab importing a three-size mask; REDcode already reads mask.scaled)",
    {
     "what": "#22's window.* is on main after 0.19.0: the next release carries it",
     "done": "2026-11-25"
    },
    {
     "what": "#22, #23 and #24 are on main after 0.19.0: the next release carries them",
     "done": "2026-11-26"
    },
    {
     "what": "No session of its own: the REDnode session releases it",
     "done": "2026-12-13"
    },
    "Game 2.51 renumbered some sectors (V's door sector: 853 entries to 895, the door from entry 288 to 238), so a sector.build removal baked on 2.5 names the wrong entry count on 2.51; ArchiveXL's expectedNodes should refuse it rather than remove the wrong object (unverified in game)",
    "Built on a WolvenKit beta",
    {
     "what": "Two of its four open requests (#15, #16) are done and only left open; #11 waits on a later EDGEbuilder phase",
     "done": "2026-11-20"
    }
   ],
   "checkedBy": "REDbridge session (GPL borders), 2026-12-30 (RB5's second test mod in the game; Current Tests page and docs/testing.md match it, with Pass/Fail/Notes)",
   "currentTestCount": {
    "tests": 1,
    "steps": 7,
    "refs": [
     "RB5"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEdeck",
   "code": "ED",
   "ownerSeq": 17,
   "currentTests": "https://claude.ai/artifact/WUP9P4waxikbah9PzGR7v4#edgedeck",
   "group": "Core toolkits",
   "role": "Mod manager: a library of mods outside the game folder, deployed with hardlinks; extension, command line and MCP server",
   "stage": "released",
   "version": "0.37.0",
   "lastTag": "v0.37.0",
   "lastTagDate": "2026-12-13",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 55,
   "sessions": [
    "EDGEdeck"
   ],
   "wiki": "wiki/edgedeck/",
   "plan": {
    "name": "Roadmap M0 to M6",
    "source": "docs/design.html, docs/testing.md",
    "phases": [
     {
      "id": "M0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "M1",
      "title": "Library: add, on and off, deploy, undo",
      "status": "done"
     },
     {
      "id": "M2",
      "title": "Kinds: frameworks, REDmod, conflicts",
      "status": "done"
     },
     {
      "id": "M3",
      "title": "Nexus: links, metadata, updates",
      "status": "done"
     },
     {
      "id": "M4",
      "title": "Loop with REDcode and REDnode",
      "status": "done"
     },
     {
      "id": "M5",
      "title": "Share: loadouts, CLI, MCP, stores",
      "status": "done"
     },
     {
      "id": "M6",
      "title": "Setup: Move library, Get frameworks and Requirements shipped (requirements in 0.35.0, 2026-12-10); the owner's requirements tests pending (ED9)",
      "status": "built, tests pending"
     }
    ]
   },
   "nextRelease": {
    "version": "0.37.1",
    "needs": [
     "A deploy of thousands of files several times faster, its record saved by the clock rather than every 200 files (eb7a751, found by EDGEweb's test 70: 12,000 files took 47 s from the command line); the Set up steps follow the library at once (526c78d, test 71 passed); the VSIX leaves out the command line, which comes with the npm package",
     "One deploy at a time for a game folder (ff0a52a, 2026-12-29): a lock between the extension, the command line, the MCP server and another library's EDGEdeck, after two overlapping deploys on 2026-12-28 lost one's record (EDGEmobile's report). Covered by smoke",
     "#20, edgedeck-mcp and the command line take the library and game from EDGEdeck's settings in VS Code when given no --library or --game (for EDGEchat's Codex setup), built on main 2026-12-13 (bf986ac), covered by smoke",
     "The Deploying notification at the click, its count moving (fc3a609, e000de0, test 57 passed), and Get the frameworks offering the official 2.51 releases in place of your own builds (bebd973, test 58), built 2026-12-15",
     "The warning for files in the game folder EDGEdeck did not put there, with Take out of the game (2e838f5, test 59 passed), built 2026-12-15 on the owner's yes (ED14)",
     "A mod turned off stays out: the hand copy it had replaced stays in the library (d9f919a, test 60 passed), built 2026-12-16 on the owner's yes (ED15)",
     "Connect an Assistant (MCP)... in the Mods view's ... menu, and the page's buttons take EDGEfx's button states (ce2a666, the owner's word through EDGEweb, 2026-12-19); EDGEdeck's start no longer counts every file in the Vortex mods folder (bc96205: 12 to 13 s held the window on the owner's 1,473 Vortex mods, now counted in the background; found by EDGEkit's session)",
     "Update offers count only mods that are on (a9ddf1a, test 62), on the owner's report of 2026-12-20",
     "The Mods view's Filter, by the EDGE tools' Search and Filter rule (1562cc3, test 63), built 2026-12-21",
     "Connect an Assistant (MCP)... by the EDGE tools' one pattern, with Connect Claude Code (34b0c36, test 64), and the cyan keyboard focus ring from EDGEfx's button file (f9a33e9), built 2026-12-21"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "What is left of tests 62 and 64 on the owner's own library: 62 (Nexus account) and 64 steps 4, 6 and 7 (the real Claude Code settings, a new session, the Look; Codex skipped, the owner has none); and, by EDGEweb's script, 58's TweakXL log line",
      "refs": [
       "ED13"
      ],
      "go": false,
      "after": false,
      "done": null
     },
     {
      "what": "The owner's go: a release decision for EDGEdeck 0.37.1 on the Release decisions page (the owner's word in EDGEdeck's chat, 2026-12-29)",
      "refs": [
       "ED12"
      ],
      "go": true,
      "after": false,
      "done": null
     }
    ],
    "gatesBy": "EDGEdeck session, 2026-12-29",
    "byRun": [
     "71: the Set up steps follow the library after Import from Vortex and a removal, passed by EDGEweb's run on 2026-12-30 (main 526c78d)",
     "70: one deploy at a time (the lock between the editor, the command line and Undo), passed by EDGEweb's run on 2026-12-30 (main 889557d)",
     "58: steps 1, 2 and 4 (Get the frameworks offers the official releases in place of the owner's builds and adds them), passed by EDGEweb's run on 2026-12-29 (main 5b91b7a)",
     "64: steps 1 to 3 (the list, connected twice and its remove line, the server files), passed by EDGEweb's run on 2026-12-29 (main 5b91b7a)",
     "66 and 67: every step by EDGEweb's runs on 2026-12-28 (main 8cc24ad to 5b91b7a), the Looks answered Yes by the owner",
     "Get the frameworks on a scratch library: all six from GitHub, by EDGEweb's run on 2026-12-28 (main 8cc24ad)"
    ]
   },
   "handTests": [
    {
     "name": "Hand tests 1 to 30 (through 0.31.0)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "By 2026-11-10, except test 25 and the free-account half of 23"
    },
    {
     "name": "23 (free half) and 25: a free Nexus account",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "The owner's account is Premium; covered by the smoke test and a contributor's use. Waits on a free Nexus account (a second account or a contributor's), as test 48; no owner item yet. Released in 0.31.0, holds up no release or phase",
     "waits": "other"
    },
    {
     "name": "31 FOMOD, first install",
     "steps": null,
     "status": "passed",
     "ranBy": "contributor",
     "note": "One mod, by a contributor; the owner has not run it"
    },
    {
     "name": "32 FOMOD, the same file again",
     "steps": null,
     "status": "partly run",
     "ranBy": "owner",
     "note": "2026-12-04: the owner's first run (0.34.4) failed with EPERM on the reinstall's folder swap; fixed in 46e8abc. Rerun the same day with a test build: reinstalled with the variant picked, no EPERM. The REDbridge-running case run by script only (11-25); the owner closed ED1 on 2026-12-04. Holds up nothing: ED1 was closed with that case run by script only. Kept as a note: the wording of a dialog about clearing a notification, if it comes back",
     "waits": "nothing"
    },
    {
     "name": "33 FOMOD choices from Vortex",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-04 with a test build of 6e07d25 (Lunxara's E3 Jackets, Hyst Pozer picked in Vortex): Import from Vortex lists it by its page's name and brings the pick along. Three fixes on the way (cd03d1a, 26545e1, 6e07d25). The update half left to the field"
    },
    {
     "name": "34 FOMOD, options to review from a real update",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Left to the field (the owner's decision, 2026-12-04): no FOMOD mod has had such an update, and it can't be made on demand. Waits on a FOMOD mod whose Nexus update changes its installer; no owner item until one appears",
     "waits": "other"
    },
    {
     "name": "35 FOMOD in Update all (Premium)",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Left to the field (the owner's decision, 2026-12-04): it needs a FOMOD mod with a new release on Nexus. Waits on such a release; no owner item until one appears",
     "waits": "other"
    },
    {
     "name": "36 Changed files: Keep all / Put all back",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.33.0. Run by script on 2026-11-25 (EDGEweb), all three ways as expected (docs/testing.md); left: the owner's own run (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "38 Nexus links after the forwarder fix",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Since 0.33.0; on a PC where EDGEdeck held Nexus links with 0.32.0 or older. That first half (the log saying the old forwarder was replaced) needs a PC still on 0.32.0 or older; none is known, so it holds up nothing. Left: the nxm entry's command and a Mod manager download with no console window, checked during test 47 where EDGEdeck handles download links (ED9). On the PC EDGEdeck's session works on, Vortex holds nxm links (read 2026-12-05). Not by script: the owner's own registry and Nexus account",
     "waits": "owner",
     "ref": "ED9"
    },
    {
     "name": "37 EDGEmods link from a browser click (EDGEdeck#16 part 1)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Since 0.33.0; without the EDGEmods extension (R4) only the 'needs the extension' message can be seen. The owner's (ED10): it opens a link in the owner's own editor and changes which program holds edgemods:// links, so not by script (EDGEdeck holds them on the PC EDGEdeck's session works on, read 2026-12-05). Holds up no release or phase Passed 2026-12-26 by the owner (\"37 all works\"), with EDGEmods' website run on the PC and its Mod manager button; the first press reached EDGEmods 0.1.1 still running after its uninstall, a reload fixed it; Show the extension finds nothing while EDGEmods is not on the Marketplace, as expected."
    },
    {
     "name": "39 Mods view row icons: Deploy, Check for updates, Update",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "With the test build before 0.34.0, 2026-11-23"
    },
    {
     "name": "40 Project re-sync keeps the game folder as it was",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.34.1. Run by script on 2026-11-26 on a scratch profile (EDGEweb), as expected; left: the owner's own run (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "41 Unpacking after a background update (7za gone)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.34.2. Run by script on 2026-11-26 on a scratch profile (EDGEweb), as expected; left: the owner's own run (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "42 FOMOD messages for a mod without a version",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.34.3. Run by script on 2026-11-26 on a scratch profile (EDGEweb), as expected; left: the owner's own run (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "43 Files under r6 are placed (r6/storages, the players' HUD Painter report)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.34.4. Run by script on 2026-11-27 with the released vsix on a scratch profile (EDGEweb), as expected; the real HUD Painter not run; left: the owner's own run, with the real HUD Painter (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "44 Game label 'version unknown' and the archive log",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Since 0.34.4. Run by script on 2026-11-27 on a scratch profile (EDGEweb), as expected; left: the owner's own run (ED10). Holds up no release or phase Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "45 Requirements of a framework, no sign-in",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Released in 0.35.0 (2026-12-10). Run by script on 2026-12-02 at 33f6931 on a scratch profile (EDGEweb), as expected; nothing left for a script; left: the owner's own run (ED9, one sitting on a scratch library with 46, 47, 49, 51 and 52) Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "46 'needs 1 mod', the Needs filter and the details",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Released in 0.35.0 (2026-12-10). Run by script on 2026-12-02 at 33f6931 on a scratch profile (EDGEweb), as expected; its three side findings (a filter left empty, the loadout count, a UTC date) fixed in c28ac68 and rerun by script on 2026-12-03 at c28ac68, as expected; the red (2026-12-04) run by script at 6032811, as expected (icons red, names stay the theme's colour by design); the page's needs link moved above the status in f16e92a; nothing left for a script; left: the owner's own run (ED9) Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "47 Requirements from Nexus, Premium",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Released in 0.35.0 (2026-12-10); never run. Needs a Premium sign-in and a Mod manager download with EDGEdeck handling download links, on a scratch library as test 45 says: the owner's (ED9)",
     "waits": "owner",
     "ref": "ED9"
    },
    {
     "name": "48 Requirements from Nexus, free account",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Released in 0.35.0 (2026-12-10); never run. Waits on a free Nexus account (the owner's is Premium: a second account or a contributor's) with EDGEdeck handling download links; no owner item yet",
     "waits": "other"
    },
    {
     "name": "49 Requirements from the command line and assistants",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Released in 0.35.0 (2026-12-10). Run by script on 2026-12-02 at 33f6931 with a scratch library, CLI and MCP (EDGEweb), as expected; step 4 (the stop at a mod that is on, and \"in the library, off\") run by script at 6032811, as expected; nothing left for a script; left: the owner's own run (ED9) Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "50 REDmod mods prepared after a deploy",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "For 0.35.0 (#18): redMod.exe never read a game folder with a space (all 59 of EDGEdeck's runs said No mods found). Fixed at 6032811; checked by EDGEdeck's session against a scratch root with the real redMod.exe, not on the real game. Released in 0.35.0 (2026-12-10); #18 closed by the owner's word the same day. The real game is the owner's (ED8): the first check of the fix on a real install 2026-12-29: steps 3 and 4 passed by EDGEweb's run (read from the owner's game: mods.json lists EDGEquest_Q2; the game with -modded loaded its .xl from mods\\EDGEquest_Q2\\archives). Open: steps 1 and 2, a deploy's toast and redMod output.",
     "waits": "owner",
     "ref": "ED8"
    },
    {
     "name": "51 A project folder added as a folder",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "For 0.35.0 (#18), at 6032811; smoke covers the command line. Run by script on 2026-12-04 at 6032811 (EDGEweb), editor and command line, as expected; nothing left for a script; left: the owner's own run (ED9) Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "52 Reveal in File Explorer wording",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "For 0.35.0 (#17), at 6032811. Run by script on 2026-12-04 at 6032811 (EDGEweb), as expected; (Game Folder) on deployed mods run by script on 2026-12-05 (EDGEweb, code as at a3a5af3), as expected (the tree's one level of folder nodes is by design; the step had assumed a deeper one); nothing left for a script; left: the owner's own run (ED9) Passed 2026-12-26 on its script runs as expected: the owner's word in EDGEdeck's chat, \"Count them passed\" (the test has no Look)."
    },
    {
     "name": "53 Sort by a column heading; the resize line",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-10 at 3468fc9, every step and the Look: step (\"I just tested everything and it works fine\"); released in 0.35.0"
    },
    {
     "name": "54 A framework built from source meets requirements; the Needs table",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-11 in an F5 window at c67608d with their own library (Equipment-EX with the 2.51 fork builds on, the Nexus downloads off): \"I just tested it with F5 window and it works fine\"; released in 0.36.0"
    },
    {
     "name": "55 The open project on the EDGEdeck page",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Released in 0.36.0. EDGEweb's script ran the steps on 12-11 as expected; the owner answered the Look \"Yes\" on the Overnight Results page on 12-12; counted as passed on the owner's word in EDGEdeck's chat on 12-13: \"Yes, count them as passed\""
    },
    {
     "name": "56 The wiki button (#19)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Released in 0.37.0 (built in df68dd3). EDGEweb's script on 12-11: the book last of the view's own buttons, opening the Mods view page at its heading; the owner answered the Look \"Yes\" on 12-12; counted as passed on the owner's word in EDGEdeck's chat on 12-13: \"Yes, count them as passed\""
    },
    {
     "name": "57 Deploy shows at the click",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (fc3a609, e000de0). EDGEweb's script on 12-15 and 12-16: the notification 0.15 to 0.18 s after the title bar's click and 0.07 to 0.23 s after a mod's own button on the page (1.7 to 2.1 s before e000de0); the owner answered the Look \"Yes\" on 12-16. Not tried on the owner's own library"
    },
    {
     "name": "58 Official frameworks in place of your own build",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "For 0.37.1, built in bebd973 on the owner's yes of 2026-12-15: Get the frameworks offers the official 2.51 releases in place of the owner's fork builds of Codeware, ArchiveXL and TweakXL, each on where the build was, the build kept off. Covered by smoke against a fake GitHub; the first step run by script on 2026-12-15 at 5ec32d3 (EDGEweb), as expected; needs the owner's own library 2026-12-29: steps 1, 2 and 4 passed by EDGEweb's run at 5b91b7a (a scratch library with copies of the four fork builds; downloads on the owner's yes). Open: step 3, deploy and start the game, the owner's. 2026-12-30: step 3 read from the owner's library and game: the four official releases on and deployed, the builds off; the game's start at 22:05 on 12-29 loaded ArchiveXL 1.29.6 and Codeware 1.23.1 (TweakXL became 1.13.2 at 03:42 on 12-30). Left: TweakXL 1.13.2 in RED4ext's log at the next game start, for EDGEweb to read; off the owner's page.",
     "waits": "script",
     "ref": "ED13"
    },
    {
     "name": "59 Files in the game not from EDGEdeck",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (2e838f5, corrected in 5ec32d3: each REDnode app is an entry of its own). EDGEweb's script on 12-15, a scratch library and a fake game folder: every step as expected; the owner answered the Look \"Yes\" on 12-16. Not tried: taking files out of the owner's real game"
    },
    {
     "name": "60 A mod turned off stays out",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (d9f919a, 6085f4e). EDGEweb's script on 12-16, a scratch library and a fake game folder: every step as expected; the owner answered the Look \"It's fine\" on 12-17. Not tried on the owner's own library"
    },
    {
     "name": "61 Button states and the MCP menu entry",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (ce2a666, b7478a3). EDGEweb's script on 12-20, a scratch library and a fake game folder: as expected, the greyed Update all lighting up fixed in b7478a3; the owner answered the Look \"Yes\" on 12-21"
    },
    {
     "name": "62 Updates offered for mods that are on",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "For 0.37.1 (a9ddf1a, the owner's report of 2026-12-20: Update all on the update notice updated Nexus downloads kept off, and Deploy then put nothing in). The notice, Update all and the frameworks check count mods that are on; a row's own Update and a filtered page's Update shown still take off ones. Reviewed by two independent reviewers with a verify pass; GitHub's smoke passed. Needs the owner's own library, signed in to Nexus; one Look",
     "waits": "owner",
     "ref": "ED13"
    },
    {
     "name": "63 The Mods view's Filter",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (1562cc3, the owner's Search and Filter rule of 2026-12-20, through EDGEweb): Filter... narrows the Mods view by words in a name or a path, keeps the tree, stays on until Clear the Filter. Reviewed by two independent reviewers with a verify pass; GitHub's smoke passed. Run by script on 2026-12-21 at 1562cc3 (EDGEweb, scratch library and scratch game folder): 18 steps as expected; the ... menu fell past the side bar's edge with a Filter on, fixed in 66e4ba4. Waits for the owner's answer to its Look Passed 2026-12-26: the owner answered the Look \"Yes\" (EDGEweb's Overnight Results page) and named it the norm for every tool: the funnel filled while a filter is on, one Clear button.",
     "ref": "ED13"
    },
    {
     "name": "64 Connect an Assistant",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "For 0.37.1, rewritten 2026-12-26 for EDGEfx's Connect pattern (31c5844, the owner's yes that day): a Connect row per assistant found (Claude Code, Codex) with its state, connected twice offering the remove line to copy, Connect Codex, one Look. On the owner's PC, read-only: Claude Code \"connected twice\" (plugin:edge:edgedeck and an entry of its own), Codex installed, not connected. Smoke covers the code with stand-in commands. Build: edgedeck-test-31c5844.vsix in the EDGEdeck session's testbuild folder 2026-12-29: steps 1 to 3 passed by EDGEweb's run at 5b91b7a (EDGEDECK_CONNECT_HOME on a made-up home). Open, the owner's: the remove line run, Connect Codex, the two sessions, the Look. 2026-12-30: Connect Codex and the Codex session skipped, not tried (the owner has no Codex). Left, the owner's: the remove line, a new Claude Code session, the Look.",
     "waits": "owner",
     "ref": "ED13"
    },
    {
     "name": "65 Rows keep their open state through a Filter",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (4708afb). EDGEweb's script on 2026-12-24 at 5d67c35, a scratch library and a scratch game folder: every step as expected; the owner answered the Look \"Yes\" on 2026-12-25"
    },
    {
     "name": "66 A row folded by hand under a Filter stays folded",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (9691784, the owner's rule for every tool of 2026-12-25: \"folded stays folded\"): a mod or folder the Filter opened and the player folded stays folded while the Filter shows it and after Clear. For EDGEweb's script on a scratch library and a scratch game folder (build edgedeck-test-9691784.vsix in the EDGEdeck session's testbuild folder); one Look Run by script on 2026-12-28 at 8cc24ad (EDGEweb, installed EDGEkit 1.143.4): as expected for a mod and a section. Waits for the owner's Look. Passed 2026-12-28: the owner answered the Look \"After folding a row with the Filter on, did it stay folded?\" \"Yes\" on EDGEweb's Overnight Results page."
    },
    {
     "name": "67 The EDGEdeck page's Filter",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "For 0.37.1 (ee4c41a, the owner's word of 2026-12-26: a box that narrows rows on a tool's page is a Filter, its whole state on a line above the rows): the funnel filled while the words or a chip narrow the table, one Clear the Filter beside the box clearing both, the line \"Filter: the words ... and only ... · N of M mods shown\", an emptied table saying what emptied it. Checked by this session in a browser render of the page (sample rows, VS Code's API stubbed): as expected. For EDGEweb's script (build edgedeck-test-ee4c41a.vsix in the EDGEdeck session's testbuild folder), then one Look Run by script on 2026-12-28 at 8cc24ad: the funnel, the line, the emptied table and Clear as expected; not as expected: Clear the Filter showed with no filter on, and closing the page cleared the filter. Both fixed in 9afaef6 (button.ico[hidden]; the filter kept by the extension), checked in a browser render; to run again by script on edgedeck-test-9afaef6.vsix. Rerun by script on 2026-12-28 at 9afaef6 (both mended, one gap: a Clear closed or redrawn within 0.3 s came back) and at 5b91b7a after its mend: every case as expected. Waits for the owner's Look on EDGEweb's results page. Passed 2026-12-28: the owner answered the Look \"Is it plain from the page that a Filter is on and how to clear it?\" \"Yes\" on EDGEweb's Overnight Results page."
    },
    {
     "name": "68 Connect the five apps",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "For the version after 0.37.1 (branch connect-five-apps at 9f33b60; the owner's yes of 2026-12-27 for every EDGE tool, EDGEfx's e7bebd5): Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode each get a Connect row that writes EDGEdeck's entry, with the library, into the app's own settings file after a backup. Smoke covers it in a scratch home (written entries, backups, a file with comments and an unknown shape left untouched, a write that fails leaving nothing behind). Writes the owner's real settings files, so it is the owner's. Build: edgedeck-test-9f33b60-five-apps.vsix in the EDGEdeck session's testbuild folder 2026-12-29: steps 1, 2, 3 and 6 and the writing of step 5 passed by EDGEweb's run at 9f33b60 (a made-up home); the success message's order mended in 6224d76 (the next step first). Open, the owner's: the real apps listing the mods, the Look. 2026-12-30: Gemini CLI, Cursor, Windsurf and OpenCode listing the mods skipped, not tried (the owner has none of them). Left, the owner's: Claude Desktop listing the mods, the Look.",
     "waits": "owner",
     "ref": "ED17"
    },
    {
     "name": "69 A tool's release through EDGEdeck (installRelease)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "For the version after 0.37.1 (branch install-release; asked for by REDcode and EDGEanim on the owner's word, 2026-12-28). Passed by EDGEweb's run on 2026-12-29 at 7ccf482 with EDGEanim ec948d7, a made-up game folder: install, off and deploy, update over a hand copy (backups byte for byte), the same version again, a newer version without one file (taken out), and the game running. The log's \"already in the library, on\" for a mod that was off mended in 7610e3f."
    },
    {
     "name": "70 One deploy at a time",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "For 0.37.1 (ff0a52a, EDGEmobile's report of 2026-12-28): a deploy from the extension and one from the command line or MCP at the same moment, on main's build 889557d, a scratch library and a made-up game folder: the second refuses and says who is deploying; nothing lost from the manifest. For EDGEweb's script. Passed by EDGEweb's run on 2026-12-30 at 889557d (12,000 files): both ways refused with who and since, Undo refused, the lock gone, the manifest right. Mended after: Undo and Deploy refuse before any question (1bf5c96)."
    },
    {
     "name": "71 Set up follows the library",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "For 0.37.1 (526c78d, EDGEweb's finding of 2026-12-30). Passed by EDGEweb's run on 2026-12-30 at 526c78d: after Import from Vortex, with no Refresh, Get the frameworks and Import from Vortex left Set up; with Codeware removed, Get the frameworks came back at once."
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "owner",
     "what": "The end-to-end hand test of EDGEmods' Install (R4c, built on installMods and edgemodsMods: EDGEmods 1d9fa7a) with a real EDGEdeck; EDGEdeck#16 closed 2026-11-26, parts 1 to 3 released (0.33.0, 0.34.0)",
     "ref": "EDGEdeck#16"
    }
   ],
   "ownerActions": [
    {
     "ref": "ED1",
     "what": "Run the FOMOD hand tests 31, 32, 33 and 35 (this covers the former ED6 and ED7); 34 needs a real update that changed its installer, can't be run on demand, and doesn't hold ED1",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "ED3",
     "what": "Delete the unused RELEASE_TOKEN organization secret and its token (no workflow reads it since 72fce12; a new one can be made if the 403 returns)",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "ED4",
     "what": "Nothing left to do: checked 2026-12-04, the Marketplace's edgemodders.reddeck is deprecated, npm's @edgemodders/reddeck-mcp is deprecated, Open VSX has no reddeck, and EDGEkit's pack lists edgemodders.edgedeck. The owner can close it",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "ED5",
     "what": "Decide when to drop the stores' preview flag",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "ED8",
     "what": "Run hand test 50 on your real game (docs/testing.md, #18) with a test build or 0.35.0: the game closed and a REDmod mod on (for example EDGEquest Q2), Deploy; the toast says 1 REDmod mod prepared and the log Found mod and Stage 5/5, with no No root specified; then the game with -modded loads the mod's .xl. The first check of 0.35.0's REDmod fix on a real install (#18 is closed)",
     "since": "2026-12-05"
    },
    {
     "ref": "ED9",
     "what": "Run hand test 47 on a scratch library (docs/testing.md): it needs your Premium sign-in and has never run. 45, 46, 49, 51 and 52 passed on their script runs on your word in EDGEdeck's chat, 2026-12-26. During 47, where EDGEdeck handles download links, also check test 38's rest (the nxm entry's command, no console window on a Mod manager download). Holds up M6 part 3 (Requirements) being done",
     "since": "2026-12-05"
    },
    {
     "ref": "ED10",
     "what": "Run the released hand test 37 (0.33.0, docs/testing.md): an edgemods:// link from the browser, then stop and handle links; it has never run and holds up no release or phase. 36 and 40 to 44 passed on their script runs on your word in EDGEdeck's chat, 2026-12-26 (43 with a made-up zip: the real HUD Painter never run). Done: test 37 passed, the owner's \"37 all works\" (2026-12-26)",
     "since": "2026-12-05",
     "done": "2026-12-26"
    },
    {
     "ref": "ED11",
     "what": "Say when to release EDGEdeck's next version: the wiki button (#19) and two page fixes (a mod's Deploy button drew as a yellow square; an empty packed folder). Its test 56 passed. Done: the owner's \"Let's do a release\", 0.37.0 released 2026-12-13",
     "since": "2026-12-11",
     "done": "2026-12-13"
    },
    {
     "ref": "ED12",
     "what": "Say when to release EDGEdeck's next version (0.37.1): #20, the MCP server and command line use the library set in VS Code when started with no --library, which EDGEchat's Codex setup needs. Covered by smoke. Since 2026-12-15 also the deploy notification at the click and the official frameworks in place of your own builds (test 57 passed, 58 under ED13), the warning for files in the game not from EDGEdeck (test 59 passed), and a mod turned off staying out (test 60, ED13). The owner's \"Yes, release EDGEdeck 0.37.1\" (EDGEweb's Overnight Results page, 2026-12-26); EDGEdeck asked in its chat whether to release before hand tests 58, 62 and 64 and the scripts of 66 and 67",
     "since": "2026-12-13"
    },
    {
     "ref": "ED13",
     "what": "Run what is left of hand tests 62 and 64 on your own library (the Current Tests page's Sitting 1): Check updates with a Nexus mod that is off and has an update (62, needs your Nexus sign-in); in Connect an Assistant, run the remove line and ask a new Claude Code session to list your mods, then the Look (64 steps 4, 6 and 7; the first writes your real Claude Code settings; the Codex steps skipped, you have no Codex). With the test build of main (edgedeck-test-eb7a751.vsix) or an F5 window. Everything else of 0.37.1 has passed, by your runs or EDGEweb's; test 58 is done but for a log line EDGEweb reads at the next game start",
     "since": "2026-12-15"
    },
    {
     "ref": "ED14",
     "what": "Answer in EDGEdeck's chat: build the warning for files in the game folder that EDGEdeck did not place, for 0.37.1? And should the REDnode session install its builds through EDGEdeck from now on? Done: the owner's \"yes, build both and tell the REDnode session\"; built in 2e838f5 (test 59), the REDnode session told and now adds its builds through EDGEdeck",
     "since": "2026-12-15",
     "done": "2026-12-15"
    },
    {
     "ref": "ED15",
     "what": "Say whether EDGEdeck keeps the hand copies it replaced in the library when a mod is turned off, instead of putting them back into the game. Done: the owner's \"Yes, keep the hand copies in the library, only in the folders mods use. Put it in 0.37.1.\"; built in d9f919a (test 60)",
     "since": "2026-12-15",
     "done": "2026-12-16"
    },
    {
     "ref": "ED16",
     "what": "Repair the game folder emptied on 2026-12-20 at 23:49 (REDbridge's mask-check.py run with the game folder as its output folder; not EDGEdeck): quit the game normally; Steam > Cyberpunk 2077 > Properties > Installed Files > Verify integrity of game files (it also brings back REDmod's tools); then Deploy from your own library in EDGEdeck: all 33 mods that were on come back whole (3,919 files, REDnode 0.101.5 included); turning the older RED4ext 1.32.0 entry off first keeps it simple. Leave Cyberpunk 2077.bak alone. Hand-copied apps and test archives go back through their sessions afterwards, or better as mods in EDGEdeck. Every tool's in-game tests wait on this. Done: the owner's \"Yes, game folder is repaired\" (2026-12-25, through EDGEweb); EDGEdeck's read-only check that day: the deploy of 2026-12-25 21:14 UTC from the owner's library, all 3,933 files of 37 mods in place with their recorded sizes, the base game and REDmod's tools there, Cyberpunk 2077.bak left alone",
     "since": "2026-12-21",
     "done": "2026-12-25"
    },
    {
     "ref": "ED17",
     "what": "Run what is left of hand test 68 when you have the time (not needed for 0.37.1): with the test build from the branch connect-five-apps (edgedeck-test-6224d76-five-apps.vsix), Connect Claude Desktop writes EDGEdeck's entry into its settings file, keeping a copy beside it; then Claude Desktop lists your mods, and the Look (Current Tests page, Sitting 4). The other four apps are skipped: you have none of them. It writes your real Claude Desktop settings, so it is yours to run",
     "since": "2026-12-27"
    }
   ],
   "risks": [
    "0.27.0 to 0.32.0: a crafted nxm:// link could run code through EDGEdeck's PowerShell forwarder; fixed in 0.33.0 (advisory GHSA-crv2-8m58-wxvv), players on older versions stay exposed until they update",
    "FOMOD updates with saved choices (tests 34 and 35) are left to the field: no FOMOD mod could be made to update on demand",
    "Found 2026-12-21 while looking into the game folder deletion of 2026-12-20 (not caused by EDGEdeck: its code deletes only files in its own deploy record, and the probe's libraries show no deploy or undo): a deploy or undo from a second library against a game folder another library deployed takes that library's deployed files out of the game (never base game files, never the first library's own copies; a deploy from the first library puts them back). A guard (refuse or ask when the game's record names another library) is to be proposed to the owner; nothing built"
   ],
   "checkedBy": "EDGEdeck session, 2026-12-30 (Codex and the four other apps dropped from tests 64 and 68, skipped, not tried: the owner has none of them; the Current Tests page at 5 tests, 17 steps), EDGEdeck session, 2026-12-30 (test 71 passed by EDGEweb's run; the deploy record saved by the clock, eb7a751, a deploy of thousands of files several times faster; ED13 without test 58; Sitting 1 on eb7a751), EDGEdeck session, 2026-12-30 (test 70 passed by EDGEweb's run; Undo and Deploy refuse before any question, 1bf5c96; Sitting 1 on build 1bf5c96), EDGEdeck session, 2026-12-30 (test 58 step 3 read from the owner's game, only a TweakXL log line left; test 70 for the script; the Current Tests page at 5 tests, 19 steps), EDGEdeck session, 2026-12-29 (one deploy at a time, ff0a52a, for 0.37.1; the EDGE plugin pins edgedeck-mcp 0.34.1, from before the REDmod -root fix: told EDGEweb; Sitting 1 on build 889557d), EDGEdeck session, 2026-12-29 (the owner's yes in EDGEdeck's chat: EDGEweb's runs pass steps, and the Release decisions page is the go; tonight's runs recorded: 50, 58 and 64 partly, 68 partly on its branch, 69 passed on its branch; the Current Tests page cut to 20 steps; nextRelease 0.37.1 with byRun), EDGEdeck session, 2026-12-28 (installRelease and releaseMod for EDGEanim's app built on the branch install-release, 13d4223, for the version after 0.37.1, asked for by REDcode and EDGEanim on the owner's word; tests 66 and 67 passed on the owner's Looks; the Current Tests page has the Hand to EDGEweb button and holds 6 tests, 32 steps; test 67 rerun as expected at 5b91b7a, its Look and 66's wait for the owner; test 66 run by script as expected, its Look waits; test 67's two findings fixed in 9afaef6, to run again; Get the frameworks checked by script), EDGEdeck session, 2026-12-27 (Connect: the F5, off-the-PATH and name-once fixes in main d37c353 for 0.37.1; the five apps on the branch connect-five-apps 9f33b60 for the next version, test 68, ED17), EDGEdeck session, 2026-12-26 (Connect an Assistant as EDGEfx's pattern, 31c5844, test 64 rewritten; test 37 passed, ED10 done; tests 36, 40 to 46, 49, 51 and 52 passed on their script runs, the owner's word in chat; ED9 now 47, ED10 now 37; test 63 passed on the owner's Look; the page's box a Filter, ee4c41a, test 67; the owner's yes to 0.37.1 asked about in chat with gates open), EDGEdeck session, 2026-12-25 (ED16 done on the owner's word, the deployed files checked read-only: none missing), EDGEdeck session, 2026-12-25 (test 65 passed on the owner's Look; folded stays folded, 9691784, test 66; the Linux plan, #21, starts after 0.37.1 on the owner's answer; the VSIX kept to its 12 files, ccf21f4), EDGEdeck session, 2026-12-24 (test 65 run by script as expected, a Look added; the header and book renamed, 5d67c35), EDGEdeck session, 2026-12-21 (rows keep their open state through a Filter, 4708afb, test 65 for EDGEweb's script; the editor-chat line corrected, 32e5ec7), EDGEdeck session, 2026-12-21 (test 63 run by script; the ... menu kept in reach, 66e4ba4), EDGEdeck session, 2026-12-21 (ED16: the game folder repair, as the owner's first action), EDGEdeck session, 2026-12-21 (Connect pattern built, 34b0c36, test 64; the cyan focus ring, f9a33e9), EDGEdeck session, 2026-12-21 (the game folder deletion looked into, read only: not EDGEdeck; the second-library hazard added to risks), EDGEdeck session, 2026-12-21 (the Mods view's Filter built, 1562cc3, test 63), EDGEdeck session, 2026-12-21 (test 61 passed: the script run and the owner's Look, \"Yes\"), EDGEdeck session, 2026-12-20 (update offers for mods that are on, a9ddf1a, on the owner's report; test 62 under ED13), EDGEdeck session, 2026-12-20 (test 61 run by script, its Look for the owner; the greyed button and the empty Vortex folder fixed, b7478a3), EDGEdeck session, 2026-12-20 (built for 0.37.1: the MCP menu entry and EDGEfx's button states, ce2a666; the Vortex count off the startup path, bc96205), EDGEdeck session, 2026-12-17 (test 60 passed: the script run and the owner's Look, \"It's fine\"), EDGEdeck session, 2026-12-17 (test 60's script run recorded, its notes fixed in 6085f4e), EDGEdeck session, 2026-12-16 (the owner's replies: 57 and 59 passed, ED15 done and built, d9f919a; test 60 under ED13), EDGEdeck session, 2026-12-16 (nightly: script runs of 57, 59 and 58's first step recorded; the page button's late notification fixed, e000de0), EDGEdeck session, 2026-12-15 (REDnode's apps no longer taken for REDnode's files, 5ec32d3; test 59 rewritten; backups put back on turning off asked as ED15), EDGEdeck session, 2026-12-15 (files not from EDGEdeck built on the owner's yes, 2e838f5, test 59 under ED13; ED14 done; the REDnode session adds its builds through EDGEdeck), EDGEdeck session, 2026-12-15 (the owner's report and yes: deploy notification at the click, fc3a609; official frameworks in place of own builds, bebd973; tests 57 and 58 as ED13; files placed by hand asked as ED14; 0.37.1 building), EDGEdeck session, 2026-12-14 (Current Tests page made: the 14 tests of ED8, ED9 and ED10, test 38's rest inside 47), EDGEdeck session, 2026-12-13 (nightly: #20 built, bf986ac: without --library the MCP server and CLI read edgedeck.libraryPath from VS Code's settings; next release 0.37.1 ready, the owner's go left as ED12), EDGEdeck session, 2026-12-13 (0.37.0 released on the owner's go, run 49140263625: Marketplace, Open VSX, npm, GitHub and Nexus all succeeded; the wiki button (#19, closed) and the two page fixes; ED11 done, gates cleared; wiki and site brought to 0.37.0), EDGEdeck session, 2026-12-13 (tests 55 and 56 passed: EDGEweb's script run and the owner's Looks, counted as passed on the owner's word; next release ready, the owner's go left), EDGEdeck session, 2026-12-13 (the owner's Looks for tests 55 and 56, \"Yes\" on 12-12, recorded: both partly run; dfcac55 fixed the row's yellow Deploy square and the empty packed folder), EDGEdeck session, 2026-12-11 (nightly: the wiki button, #19, built on main, df68dd3; hand test 56 added under ED11; next release gated on it), EDGEdeck session, 2026-12-11 (0.36.0 released on the owner's go, run 48896715605: built frameworks meet requirements, the Needs table's Version and From columns, the open project on the page; test 54 passed by the owner, 55 added under ED10), EDGEdeck session, 2026-12-10 (nightly: the notes of 45 to 49 say released in 0.35.0; nothing left for a script), EDGEdeck session, 2026-12-04 (ED6 and ED7 folded into ED1; ED4 checked on the stores and found done; ED3 reworded: RELEASE_TOKEN unused since 72fce12; test 32 failed in the owner's run (EPERM on the FOMOD reinstall's swap), fixed in 46e8abc and rerun by the owner without it; a missing requirement shown red and first, FOMOD options in the details (5ba720d); test 33 passed after three fixes (cd03d1a, 26545e1, 6e07d25); imported Vortex mods arrive on (e8e9483); ED1, ED3, ED4 and ED5 done by the owner (the preview flag dropped in e8592c7, on the stores from 0.35.0), 34 and 35 left to the field; 0.35.0 waits on a fix to the owner's account; nightly: #17 and #18 built at 6032811 with hand tests 50 to 52, test build for EDGEweb's script runs); 2026-12-05, on the owner's word through EDGEweb: every unpassed hand test's note says who or what it waits on; owner items ED8 (test 50), ED9 (45 to 47, 49, 51, 52 and test 38's rest) and ED10 (36, 37, 40 to 44); 23/25 and 48 wait on a free Nexus account, 34 and 35 on a real FOMOD update, 32 and 38's first half hold up nothing; each unpassed test's waits and ref set (EDGEweb's rule of 2026-12-05); night of 2026-12-05: test 52's (Game Folder) script run recorded (4912f35); 2026-12-10: sort by a column heading and the resize line (3468fc9), test 53 passed by the owner; 0.35.0 released the same day on the owner's go (run 48680649012: Marketplace, Open VSX, npm, GitHub and Nexus all succeeded); its gates cleared, wiki and site brought to 0.35.0",
   "currentTestCount": {
    "tests": 5,
    "steps": 19,
    "refs": [
     "ED8",
     "ED9",
     "ED13",
     "ED17"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEbuilder",
   "code": "EB",
   "ownerSeq": 25,
   "currentTests": "https://claude.ai/artifact/8eynFUj1dYAzmpiLPjwz7u#edgebuilder",
   "currentTestCount": {
    "tests": 1,
    "steps": 2,
    "refs": [
     "EB25"
    ],
    "counted": "2026-12-30"
   },
   "group": "Specialist toolkits",
   "role": "World builder on REDnode: pick game or mod assets, place them in the running game, bake scenes into the world",
   "stage": "released",
   "version": "0.14.1",
   "lastTag": "v0.14.0",
   "lastTagDate": "2026-11-27",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 125,
   "sessions": [
    "EDGEbuilder"
   ],
   "wiki": "wiki/edgebuilder/",
   "plan": {
    "name": "Roadmap B0 to B7, G0 to G3",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "B0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "B1",
      "title": "Browse and drop",
      "status": "done"
     },
     {
      "id": "B2a",
      "title": "Position",
      "status": "done"
     },
     {
      "id": "B2b",
      "title": "Camera",
      "status": "done"
     },
     {
      "id": "B2c",
      "title": "Mod assets",
      "status": "done"
     },
     {
      "id": "B3-1",
      "title": "Arrange",
      "status": "done"
     },
     {
      "id": "B3-2",
      "title": "Save: scenes, Library",
      "status": "done"
     },
     {
      "id": "B4-1",
      "title": "Bake to project",
      "status": "done"
     },
     {
      "id": "B4-2",
      "title": "Solid switch",
      "status": "done"
     },
     {
      "id": "B4-3",
      "title": "Library bakes",
      "status": "done"
     },
     {
      "id": "B3c",
      "title": "NPCs",
      "status": "done"
     },
     {
      "id": "B2d-0",
      "title": "Import probe",
      "status": "done"
     },
     {
      "id": "B2d-1",
      "title": "Import a model",
      "status": "done"
     },
     {
      "id": "D0",
      "title": "Doors probe",
      "status": "done"
     },
     {
      "id": "D1a",
      "title": "Remove a door (live, World tab)",
      "status": "done"
     },
     {
      "id": "D1b",
      "title": "Bake door removals",
      "status": "done"
     },
     {
      "id": "RD",
      "title": "Remove Doors app 0.1.0 (Nexus 39060)",
      "status": "done"
     },
     {
      "id": "D2",
      "title": "Open, close, lock a door",
      "status": "done"
     },
     {
      "id": "PV",
      "title": "Previews, the Explorer and the Preview switch, Pick under the cursor (drawer at the screen's left, Solid and Collision data lines, Show tooltip at the cursor, a right tap unpicks), the Library and Objects out of the window, Drop at click's outline: released in 0.14.0 on 2026-11-27 (its in-game test passed, 67 steps)",
      "status": "done"
     },
     {
      "id": "B2d-2",
      "title": "Watch: re-import on save",
      "status": "planned"
     },
     {
      "id": "ST",
      "title": "Sector Tools under World (S1 Sectors released in 0.13.2; Open in REDcode passed in game 2026-12-03 with REDcode 0.10.18, on from 0.14.1, which is held for Nexus; S2 3D view, S3 previews; EDGEbuilder #9)",
      "status": "in progress"
     },
     {
      "id": "PP",
      "title": "Project picker (REDcode #32), released in 0.13.2",
      "status": "done"
     },
     {
      "id": "G0",
      "title": "Generated scenes probe: a 5,000-object scene baked and loaded (offline half done; the look in game passed 2026-12-04: one sector of 4,965 nodes, no hitch or pop-in; a swapped-in re-bake is used after it streams out and in; 3,501 previews take over 5 minutes, which shapes G2)",
      "status": "done"
     },
     {
      "id": "G1",
      "title": "Generated scenes: the format contract and a command line (check, bake, game closed); the first slice released in 0.14.0 on 2026-11-27 (its test passed, 11 steps); more of G1 as the team asks",
      "status": "in progress"
     },
     {
      "id": "B4-4",
      "title": "Detail: a level-of-detail setting on baked meshes, after a probe",
      "status": "planned"
     },
     {
      "id": "A0-A2",
      "title": "Arena generator (agreed 2026-12-02, design draft 14): a new random arena from the arena team's pieces, made and walked in the running game. A0 checks (R1 passed in G0's look on 2026-12-04, R2 to R5 after B5-4), A1 a REDnode app whose frame we build with the team's generator plugged in, A2 the app as an EDGEbuilder tool after T1/T2",
      "status": "planned"
     },
     {
      "id": "B3d",
      "title": "Vehicles: a vehicle kind in scenes for EDGEdirector's sets (EDGEbuilder #6, agreed 2026-11-28); V0 passed the same day, a car spawned from its Vehicle record stands where put; after B5-4, before S2",
      "status": "planned"
     },
     {
      "id": "B3b",
      "title": "World objects, inspector, with assemblies (EDGEbuilder #11 part 2, taken 2026-11-28)",
      "status": "planned"
     },
     {
      "id": "B4b",
      "title": "Edit the world",
      "status": "planned"
     },
     {
      "id": "B4c",
      "title": "Quest places (#3): plan agreed with the owner on 2026-12-13 (docs/quest-places.md, all ten recommendations), next, ahead of B4-4 and B5-4: B4c-0 a probe (Q-1 to Q-9; round 1 built 2026-12-13, checked outside the game, its in-game test waits on the test quest asked of EDGEquest, #13), B4c-1 spots, trigger areas and map markers in the editor, B4c-2 their bake, B4c-3 the stage",
      "status": "in progress"
     },
     {
      "id": "B3e",
      "title": "Paths (the owner's idea, 2026-12-22; docs/paths.md, agreed the same day, all eight recommendations, first in the order): a path kind in scene format 3, rows of smooth or corner points set with the camera (P) or on the ground (Shift+P), drawn over the game, kept in scenes for EDGEdirector's camera and other tools, never baked. B3e-1 in the editor (c470380) and B3e-2 Fly along and the service's paths and pathSample (b04dcd7) built the same day, smoke tested, deployed as 0.14.1 test 39 on 2026-12-22, and both passed in game on 2026-12-22 on test 41 (EB18 done); B3e-3, a request to EDGEdirector, waits for the owner's yes",
      "status": "in progress"
     },
     {
      "id": "R0-R1",
      "title": "Remove anything (the owner's ask via EDGEweb, 2026-12-13): Remove from world for any picked mesh, a thin slice of B4b as doors were. Agreed 2026-12-13 (docs/world-objects.md draft 5, all six recommendations, EB9). R0's half outside the game done the same day (scripts/remove-probe.mjs): instanced entries place several copies; ArchiveXL can delete single copies and single cooked collision actors; far stand-ins are merged, so they cannot go per object. R0's in-game half (testing.md, 9 steps): its targets written 2026-12-15 from 2.51's sector (a crate, three trash cans, four soda cans, an ad stand and its collision actor) and scripts/remove-probe-bake.mjs for step 7 through REDbridge main's removals of some copies or actors (4a33d5c); **R0 done in game on 2026-12-22, all nine steps (daf96aa)**: live, a cooked mesh and an instanced destructible hide (the latter whole), an instanced mesh cannot be hidden or clicked (REDnode has no render proxy and no copy places for it); baked, one copy and a collision actor are removed; one object is often several entries (a destruction node with PlayerBlocker collision); what R1 takes from it is to agree (EB21). R1 started 2026-12-15 at the owner's word: find-again built first (9ba43e5, passed in game, EB15); then the panel's lines (built 2026-12-17, a967306, test EB17: how many copies a removal takes, far views; the Bake tab says both again); next one copy and collision actors in a removal; refused kinds and live hiding of one copy after R0. What R1 takes from R0 agreed 2026-12-22 (four points, EB21); REDbridge 0.25.0 released 2026-12-22 with single copies and actors in sector.build (R1 requires it for those). Point 4, destruction nodes in the picker, built 2026-12-24 (909441d), for test 42",
      "status": "in progress"
     },
     {
      "id": "B5",
      "title": "Lights and more kinds, split by kind: B5-1 lights, B5-2 decals, B5-3 particles and fog, B5-4 colliders, B5-5 sounds; B5-4 moved up on 2026-11-27 to right after B4-4",
      "status": "planned"
     },
     {
      "id": "G2",
      "title": "Generated scenes: big scenes in an editor (in game or REDcode's sector view)",
      "status": "planned"
     },
     {
      "id": "G3",
      "title": "Generated scenes: hand edits back as a diff",
      "status": "planned"
     },
     {
      "id": "T0-T3",
      "title": "Tools: plugins in a drawer, with an API (agreed 2026-11-24; T0 probe passed in game 2026-12-03, on from 0.14.1, which is held for Nexus; T1 the API next)",
      "status": "in progress"
     },
     {
      "id": "B6",
      "title": "Comfort",
      "status": "planned"
     },
     {
      "id": "E0",
      "title": "Sector view probe",
      "status": "done"
     },
     {
      "id": "B7",
      "title": "Project builder: VS Code, world map",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.14.1",
    "needs": [
     "Prepared on main 2026-12-03 (7ca5163): Open in REDcode and Tools switched on. One test added 2026-12-04, the scene's name in Selected Scene, passed in game the same day on test 34. The Nexus hold ended on 2026-12-10; the same day the owner held EDGEbuilder's release until RED4ext, redscript and Codeware support game 2.51, then it waits on the owner's go"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Prepared on main (7ca5163): every 0.14.1 test passed in the game (tests 32 to 34), Open in REDcode and Tools switched on",
      "done": "2026-12-03"
     },
     {
      "what": "The scene's name in Selected Scene, added after: its test passed in the game on test 34",
      "done": "2026-12-04"
     },
     {
      "what": "The owner's Nexus account works again (a release goes to GitHub and Nexus together)",
      "refs": [
       "ER2"
      ],
      "done": "2026-12-10"
     },
     {
      "what": "Held until RED4ext, redscript and Codeware support game 2.51 (the owner's word in EDGEbuilder's chat, 2026-12-10, as for Hong Kong, EDGEmap and REDnode). Met: RED4ext 1.32.0 and Codeware 1.22.0 on 2026-12-14; redscript 1.0.5 (2026-12-06) names no game version but compiles in the owner's 2.51 game; REDnode 0.97.0 for 2.51 the same day. 0.14.1 keeps needing REDnode 0.81.0 or later, so it runs on 2.5 with REDnode 0.84.0 and on 2.51 with 0.97.0",
      "done": "2026-12-14"
     },
     {
      "what": "The two fixes in Unreleased since test 35 (an outline left after an unpick; a bake's sector read from its mod or project): their tests on test 36 pass in game",
      "refs": [
       "EB14"
      ],
      "done": "2026-12-22"
     },
     {
      "what": "Find-again for removals (the owner's yes to EB13, 2026-12-15), since 0.14.1 is the first EDGEbuilder on 2.51, where sector entries were renumbered: built 2026-12-15 (9ba43e5), checked outside the game against 2.51; its test passes in game",
      "refs": [
       "EB13",
       "EB15"
      ],
      "done": "2026-12-22"
     },
     {
      "what": "What came into Unreleased after test 36 passes in game or is switched off: Paths (B3e-1, B3e-2), What Remove says, Add Pin and Look At, Remember camera position, the Library filter (all passed 2026-12-22); the Decals switch, the Library filter at the top, a bake's entry picked through the service, and the quieter waits (built 2026-12-22, for test 42); destruction nodes in the picker (passed by EDGEweb's run, 2026-12-28) and the Library filter at the top (passed by script, 2026-12-28); Decals failed in EDGEweb's run on 2.51's cooked decal class, fixed with cooked bent meshes (0c46a62), then passed by EDGEweb's runs on tests 43 and 44 (2026-12-29), with the road pick and the collision line fixed on the way; a decal crossed out of sight fixed after (a9e907c), its check R1 with the next deploy"
     },
     {
      "what": "The Preview drawer fix (EB5) and the wiki button (#14, EB7) ride in 0.14.1 (the owner's reply on EDGEweb's results page, 2026-12-16): their last steps pass in game (EB5 step 4, EB7 steps 7 to 10)",
      "refs": [
       "EB5",
       "EB7"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "The owner's go in EDGEbuilder's chat",
      "go": true
     },
     {
      "what": "At the release: the real date in the changelog's 0.14.1 heading and README's status line; the owner sets the Nexus page's REDnode requirement note to 0.81.0 or later",
      "go": true
     },
     {
      "what": "After the release: glance at Opened in Selected Scene in the release build; EDGEweb's wiki pages brought to 0.14.1; #6, #11, #12 closed",
      "after": true
     }
    ],
    "gatesBy": "EDGEbuilder session, 2026-12-29",
    "byRun": [
     "R1 Destruction nodes in the picker (EDGEweb's run, 2026-12-28, test 42)",
     "The Library filter at the top, R1 (EDGEweb's script, 2026-12-28)",
     "A bake's sector record, R1: a bake's entry picked through REDcode's select (EDGEweb's run, 2026-12-29, test 42)",
     "A bake's sector record, R2: the collision line on a drawer pick (EDGEweb's run, 2026-12-29, test 43)",
     "The Preview drawer's empty picture, step 4 (EDGEweb's run, 2026-12-29, test 43)",
     "Decals, all 8 steps (EDGEweb's runs, 2026-12-29, tests 43 and 44)",
     "Remember camera position, H1 and H2 (EDGEweb's script, 2026-12-24)"
    ]
   },
   "handTests": [
    {
     "name": "Pick with REDnode's collision groups (Unreleased, in game; REDnode #60)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB10",
     "note": "Built 2026-12-13 (086cbac) at REDnode's ask: Pick passes groups Static, Terrain, PlayerBlocker and Dynamic to world.pick and no longer casts four lines of its own when REDnode's missed a baked object. Passed in game on 2026-12-14 on test 35 (game 2.51, REDnode 0.97.0), all five steps, on a crate of a bake packed and deployed for it: a Solid bake is still solid on 2.51. REDnode #60 closed. docs/testing.md, \"Pick with REDnode's collision groups\""
    },
    {
     "name": "Outlines after an unpick (Unreleased, in game)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB14",
     "note": "Passed 2026-12-22 on test 40, all 5 steps. Found in EB10's run on 2026-12-14: a world thing picked and unpicked could keep its outline, since hover, pick and unpick outlined on their own and overlapped. Fixed in 2c2a8cc (one record of what is outlined, synced one change at a time). Deployed as 0.14.1 test 36. docs/testing.md, \"Outlines after an unpick\""
    },
    {
     "name": "A bake's sector record (Unreleased, in game)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB14",
     "note": "Its check R1 (a bake's entry picked through the service, the sector named) passed by EDGEweb's run on 2026-12-29 on test 42, through REDcode's select (bd81202); EB24 done. Passed 2026-12-22 on test 40: step 1 at an earlier start, unwatched; step 2 by the owner with box_scene closed (open, a click picks the scene's own crate); step 3 by the session. Found in step 3: Selected Node reached through select names the bake's sector by its hash and says 'may place several copies', to look into. Found in EB10's run on 2026-12-14: a baked crate's sector record was looked for in the game's archives only. Fixed in d5554fb: the mod archive index keeps each archive's sectors and sector.nodes gets the archive, or the project's loose files; checked with REDbridge 0.23.0 on the deployed archive. Deployed as 0.14.1 test 36; steps 1 and 2 the owner's, step 3 the session's through REDnode's MCP tools. docs/testing.md, \"A bake's sector record\""
    },
    {
     "name": "Find again after a game update (Unreleased, in game; R1, EB13)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB15",
     "note": "Passed in game on 2026-12-22 on test 39, all five steps (step 1 again the way round): V's door found again at 238 (it was 288), 2 of 2 removals in the game, the moved copy's sliding door not found and nothing hidden for it. Asked for in the run: the Library drawer's filter (built, its own test). Earlier the same day on test 39: step 1 failed, V's door not removed. Not find-again: an older fault made a scene opened after a baked one (Box Scene) take that bake as its own and hide nothing. Fixed in 8dcc032, not deployed; the way round meanwhile is to open a scene with no bake first (Removed Doors moved), then Removed Doors. The scene file still says 288, so the step can run again. Built 2026-12-15 (9ba43e5) at the owner's yes to EB13: each removal is checked against the node at its number (REDnode's registry live, REDbridge's sector.nodes for a bake), by global id or by class, file and place, found again and renumbered, or marked not found and left out. Checked outside the game with REDbridge 0.24.0 on 2.51: the Library's removed_doors scene (made on 2.5) has V's door found at 238, where 288 is now trash packaging. Deployed as 0.14.1 test 37 on 2026-12-15 with the game closed; step 4's copy is the Library's Removed Doors moved. docs/testing.md, \"Find again after a game update\""
    },
    {
     "name": "The Library drawer's filter (Unreleased, in game)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB19",
     "note": "Passed 2026-12-22 on test 41, all 6 steps. The owner then asked for the box at the top, above the tree: moved (016c315); its check R1 passed by EDGEweb's script on 2026-12-28 (e943b35). Asked for by the owner in EB15's run and built 2026-12-22 (021182f): a filter box at the bottom of the Library drawer, the tree by name with the folders around what matches. Deployed as 0.14.1 test 40 on 2026-12-22, with the scene-switch fix found in EB15 (8dcc032) and the instanced entries' fly-to (c305781). docs/testing.md, \"The Library drawer's filter\""
    },
    {
     "name": "B3e-1 Paths in the editor (Unreleased, in game; B3e)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB18",
     "note": "Passed 2026-12-22 on test 41, all 13 steps (step 11 with one path: the owner undid step 10's copy before closing; the session read the file, format 3, one path of 5 points). Built 2026-12-22 (c470380): New path, P at the camera and Shift+P on the surface, points and the line picked and drawn over the game, the gizmo on a point or the whole path, C, Delete, Closed, copy, close and reopen, the Bake tab's note. Smoke tested (the curve, the path's own space, the format, the bake). Deployed as 0.14.1 test 39 on 2026-12-22 with the game closed. docs/testing.md, \"B3e-1 Paths in the editor\""
    },
    {
     "name": "B3e-2 Fly along and paths for other tools (Unreleased, in game; B3e)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner, then the session",
     "waits": "nothing",
     "ref": "EB18",
     "note": "Passed 2026-12-22 on test 41, all 5 steps (step 4 by the session: two paths, Path 2's length as Selected Object's, Path 1 sampled every metre). Built 2026-12-22 (b04dcd7): Fly along moves the editor camera along a path at a set speed, facing as its points face; the service's paths and pathSample (step 4 the session's, through REDnode's MCP tools). Deployed as 0.14.1 test 39 on 2026-12-22. docs/testing.md, \"B3e-2 Fly along and paths for other tools\""
    },
    {
     "name": "What Remove says (Unreleased, in game; R1)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB17",
     "note": "Passed 2026-12-22 on test 40, all 5 steps (step 4: \"3 removals take several copies of a mesh at once (40 in all)\" with the cans and two R0 removals in the scene). Found on the way: a click on a door far from V picks the street behind it (the door search is world.near around V, 30 m), kept open at the owner's word; Selected Node's Add Pin and Look At asked for and built (31ead10). Built 2026-12-17 (a967306) at the owner's word: Selected Node says how many copies of its mesh a picked instanced entry places and that all go with a removal, and for any mesh that far views may still draw it; the removal keeps the count and the Bake tab says both again. Smoke test. Deployed as 0.14.1 test 38 on 2026-12-19 with the game closed. docs/testing.md, \"What Remove says\""
    },
    {
     "name": "Remember camera position (Unreleased, in game)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner, then script",
     "waits": "nothing",
     "ref": "EB17",
     "note": "Passed: steps 1 to 5 in game on 2026-12-22 on test 41 (the owner); H1 and H2 by EDGEweb's script on 2026-12-24 (7fa89c9). Known limit found by the script: a switch changed seconds before a hard stop can be lost, since localStorage was not yet written. Asked by the owner and built 2026-12-17 (a967306): a Settings switch, off by default; Edit on again puts EDGEbuilder's camera back where Edit off left it, kept across game restarts. Deployed as 0.14.1 test 38 on 2026-12-19 with the game closed. docs/testing.md, \"Remember camera position\""
    },
    {
     "name": "Selected Node's Add Pin and Look At (Unreleased, in game)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB22",
     "note": "Passed 2026-12-22 on test 41, all 7 steps (step 4 at the trash cans of entry 3229, picked by the session). Asked for by the owner in EB17's run and built 2026-12-22 (31ead10): Add Pin / Remove Pin puts one REDnode pin at the picked thing (not saved), for objects the game cannot outline, such as instanced meshes on 2.51; Look At turns the editor camera where it stands to face the thing. Build and smoke test pass. Deployed as 0.14.1 test 41 on 2026-12-22 with the game closed (855842d), with the world preview fix (6263d79) and the quieter wait for removals (b34360b); R0's bake taken out of the game. docs/testing.md, \"Selected Node's Add Pin and Look At\""
    },
    {
     "name": "R1 Destruction nodes in the picker (Unreleased, in game; R1)",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb's run",
     "waits": "nothing",
     "ref": "EB23",
     "note": "Passed by EDGEweb's run on 2026-12-28 (0.14.1 test 42, REDnode 0.105.3, game 2.51), all 5 steps, the pictures looked at (0c46a62). R1 point 4, built 2026-12-24 in the nightly run (909441d): a mesh pick also takes baked and physical destruction nodes (R0's concrete frame around the trash cans, the ad stand's player blocker). Smoke test. Deployed as 0.14.1 test 42 on 2026-12-26 with the game closed (8ccaa7f). docs/testing.md, \"R1 Destruction nodes in the picker\""
    },
    {
     "name": "Decals, check R1: no pick through an unseen decal (Unreleased, in game)",
     "steps": 2,
     "status": "not run",
     "ranBy": "EDGEweb's run",
     "waits": "owner",
     "ref": "EB25",
     "note": "Found in EDGEweb's run of Decals on test 44: a click on a bare beam took a road patch on the deck above whose box the line only crossed. Fixed in a9e907c (a decal's box must hold the hit). Deployed as 0.14.1 test 45 on 2026-12-30 03:42 by EDGEweb on the owner's yes (eeb5441). Needs a test session with Run code ticked. docs/testing.md, \"Decals\", check R1"
    },
    {
     "name": "Decals (Unreleased, in game)",
     "steps": 8,
     "status": "passed",
     "ranBy": "EDGEweb's run",
     "waits": "nothing",
     "ref": "EB23",
     "note": "Passed by EDGEweb's run, all 8 steps: 1 to 6 on test 43, 7 and 8 on test 44 (2026-12-29, Run code ticked). Known limit: a pick goes by a decal's box, so a bare spot near a decal takes it. Fixed after (a9e907c): a decal whose box the line only crosses (an unseen road patch above a beam) is passed over; its check R1 rides the next deploy. Earlier: failed in EDGEweb's run on 2026-12-28 at steps 2 and 3 (step 1 as expected): game 2.51 cooks its decals (worldCookedStaticDecalNode) and the picker asked only for worldStaticDecalNode. Fixed the same day with cooked bent meshes (0c46a62). Run 2 by EDGEweb on test 43 (2026-12-29): steps 1 to 6 and 8 passed, step 7 failed (Decals off, a click on a graffiti wall picked a road whose 31 m box held the hit); fixed in 7b7f99c (a bent mesh only when the click hit its own collision; a hit with no node says so), for test 44. Asked for by the owner on 2026-12-22 (a modder will want to remove graffiti) and built the same day (91daeed): a Decals switch on the World tab; a click picks a decal (worldStaticDecalNode, from REDnode's registry) before the wall it is painted on, outlined and hidden live, removed whole in a bake. Smoke test. Deployed as 0.14.1 test 42 on 2026-12-26 with the game closed (8ccaa7f). docs/testing.md, \"Decals\""
    },
    {
     "name": "R0 Remove anything: the probe in game (in game; R0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EB20",
     "note": "Done 2026-12-22, all nine steps (daf96aa). Steps 8 and 9 on test 40 with the bake: one copy of an instanced entry removed, a collision actor removed, the crate's kept-apart collision stays, and a physical destruction node with PlayerBlocker collision at the ad stand still stopped V (one object can be several entries); ArchiveXL applied every change, no error, no crash. What R1 takes from it is on world-objects.md, to agree with the owner (EB21). Steps 1 to 6 run on 2026-12-22 on test 39 (8b9e395): a cooked static mesh (the crate) and an instanced destructible (the soda cans, all four as one entry) hide live; an instanced mesh (the trash cans) does not, since REDnode has no render proxy for it and its registry gives the copies no world box; a baked destruction node (the cans' concrete frame) hides but is not pickable; the crate stayed gone from 300 m. R-2 not settled (the crate's lid stayed): the bake for steps 7 to 9 also removes the lid. Step 7 done 2026-12-22: the bake (the crate and its lid whole, one trash can, one soda can, the ad stand's collision actor) written with REDbridge's main and deployed with test 40; steps 8 and 9 the owner's (EB20). Targets written 2026-12-15 from game 2.51's sector exterior_-23_18_0_0 on the Watson street (4a33d5c): T1 a cargo crate (entry 2614, its collision kept apart), T2 three trash cans (3232), T3 four soda cans (1410), T4 an ad stand and its collision actor. Steps 1 to 6 (live removals, a look from 300 m) run on test 36 as deployed; step 7 is the session's bake (scripts/remove-probe-bake.mjs, REDbridge from its main, checked outside the game), deployed with the game closed; 8 and 9 after it. docs/testing.md, \"R0 Remove anything: the probe in game\""
    },
    {
     "name": "The wiki from each tab and drawer (#14, Unreleased, in REDnode's host, then in game)",
     "steps": 10,
     "status": "passed",
     "ranBy": "script, then owner",
     "waits": "nothing",
     "ref": "EB7",
     "note": "Built 2026-12-13 at the owner's go (473229f), in the form they chose on 2026-12-12: a book beside Edit and in each drawer opens its wiki page in a drawer at the screen's left, with Open in browser. npm run check:wiki passed against the live wiki. Steps 1 to 6 ran by script on the night of 2026-12-13 to 14 (EDGEweb, main ca1a333, REDnode's host), all as expected; their Looks (1, 2, 4) are with the owner. Step 4's picture showed the Explorer's text faintly through the wiki drawer's top right (REDnode's theme background is 86 to 90 % opaque); fixed after, a solid backing (bbb3b5d). Steps 7 to 10 passed in game on 2026-12-22 on test 41 (the owner). Passed 2026-12-26: the owner asked whether the Looks of steps 1, 2 and 4 were still needed, and they are not (the script saw each as expected, and the in-game run used the same drawer on the same build); 1a61c69. docs/testing.md, \"The wiki from each tab and drawer\""
    },
    {
     "name": "The Preview drawer's empty picture (Unreleased, in REDnode's host, then in game)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script, owner's Looks, then EDGEweb's run",
     "waits": "nothing",
     "ref": "EB5",
     "note": "Found by the owner on 2026-12-08: with a person (Judy) picked, the Preview drawer's 3D picture stayed empty with no sign whether it was loading. People have no 3D preview yet; the reason is now written in the middle of the empty picture, and a spinner turns there while a model loads. Built the same day (3e4fd20). Steps 1 to 3 ran by script the same night in REDnode's host (EDGEweb, main 77a20e3), all as expected; their three Looks (1, 2a, 2b) passed by the owner on the results page on 2026-12-09; step 2 was then split into 2a and 2b. Step 4, in game: as written it could not be done (on 2026-12-22 the owner found a click picks only meshes and doors, all with a 3D file); it now clicks a graffiti decal with the new Decals switch (91daeed), so it waits for the next deploy, then the owner (EB5). docs/testing.md, \"The Preview drawer's empty picture\""
    },
    {
     "name": "Drops with no scene open (0.14.1, in game)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-03 (97703bf), found by the owner in the T0 test: with no scene open, Drop at click showed the outline but a click dropped nothing, with no reason seen. Now every Drop button is greyed out with a tooltip to open a scene first, and Drop at click does not start from any way in. Passed in game on 2026-12-03 on test 33, all four steps."
    },
    {
     "name": "The scene's name in Selected Scene (0.14.1, in game)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Asked by the owner on 2026-12-04, built the same day (f673dc2): a picked scene's name on the Library tab larger and in the theme's emphasis colour (bright red in HUD, yellow in the others). Passed in game the same day on test 34, all four steps, with Selected Asset seen in game for the first time. Then, at the owner's ask, the open scene's state line says Opened, not Open (c97f64c)"
    },
    {
     "name": "The app key and the drawers (0.14.1, in game)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-03 (2b26a65), found by the owner in the Show in Game test: EDGEbuilder's app key (REDnode's Key binding) hid the window but left the drawers beside it. The page fills the screen, so REDnode's kit hides only its rn-window and tells it panels (ui.onAppKey); the page now hides its drawers, the preview and the dialog with it. Passed in game on 2026-12-03 on test 33, all four steps."
    },
    {
     "name": "Show in Game with the overlay passive (0.14.1, in game with REDcode; EDGEbuilder #9)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game on 2026-12-03 on test 32, all four steps, with REDcode 0.10.18. Built 2026-12-01 (1739b90, e3d551f) after REDcode's hand test of Sector Tools L1: after Show in Game the camera sat at the node and could not be moved. Likely cause: the overlay is passive after a click in VS Code, so EDGEbuilder hears no mouse or keys until F10. focus now says so in a message and in its answer's new note field (also when the Editor camera setting is off). Answered on #9; REDcode needs no change."
    },
    {
     "name": "Close, and solo mode ending under Edit (0.14.1, in game)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game on 2026-12-03 on test 32, all five steps. Built 2026-11-29 (6fb88d8) at the owner's ask: a close button that turns Edit and solo mode off before the window goes (REDnode closes only the page; the mod runs on), and a message when solo ends while Edit is on, since other packages' windows come back below EDGEbuilder's Edit layer (found with UI Workbench; REDnode #65 asks that they come back above). Checked in REDnode's host: the close button shows and closes the window. 2026-12-01 (4e7a700), the owner's choice: EDGEbuilder needs REDnode 0.81.0, which fixed #65, and the message is gone; step 3 now expects UI Workbench above EDGEbuilder."
    },
    {
     "name": "The Library panel's title (0.14.1, in game)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-12-03 (681bbe6) at the owner's ask, from the Scene id test: the Library tab's panel is titled Selected Scene, Selected Bake, Selected Folder or Selected Model by what is picked, and a bake's list of scenes has the heading Scenes in this bake. Passed in game on 2026-12-03 on test 33, all three steps; at the owner's ask, Selected Model is now Selected Asset (87e1181)."
    },
    {
     "name": "Scene id (0.14.1, in game; EDGEbuilder #6 ask 2)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner + Claude",
     "note": "Built 2026-11-28 on main (3a897e8). Passed in game on 2026-12-03 on test 32, all six steps: the id kept through a rename, a new one for Save as, scenes() and refs(id) through the service, a Library bake found its scene after a move (bake.json's new path, same id) and after a rename (listed as the new name, its files renamed). Steps 2, 5 and 6 reworded after (681bbe6): where to rename, Bake into Library rather than the Bake tab, close the scene before moving it."
    },
    {
     "name": "One row for a packed project file (0.14.1, in game)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-11-28 at the owner's ask: a project file its packed archive put in the game is one Assets row, 'project <name> · in game'. The merge is in the smoke test. Passed in game on 2026-12-03 on test 32, all three steps."
    },
    {
     "name": "Delete a scene (0.14.1, in game)",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-11-28 at the owner's ask (31a69c3), the question as a modal dialog at the screen's centre the same day (3074224): the file to Windows' Recycle Bin, an open scene closed first, a shown one hidden first. Steps 1 to 7 passed in game on 2026-12-03 on test 32. Found: Esc did not reach the dialog (the overlay went passive, the dialog still waiting); fixed after (39452f8, the dialog holds Esc with Keyboard Lock), and R1 passed on test 33 the same day. Step 1 reworded: a bake's own Delete is expected."
    },
    {
     "name": "Import's tooltip with no project (0.14.1, in game; EDGEbuilder #12)",
     "steps": 2,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-11-28 (5f58cab) for EDGEfab's ask: a disabled Import says 'Open a REDcode Project to receive the import'. Passed in game on 2026-12-03 on test 32, both steps. The owner found going to the Bake tab for Refresh confusing; the Library tab's Refresh asks REDcode too, and the panel's line and Refresh's tooltip now say so (39452f8)."
    },
    {
     "name": "Previews, Explorer, Pick under the cursor, Library drawer, Drop at click outline, Import file picker, About guide (0.14.0, in game)",
     "steps": 66,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-11-23 on main; checked in REDnode host with REDbridge 0.18.0 (Previews pictures, the Explorer's folders and counts, a crate's 3D preview with drag and zoom, a filter, Drop; the Preview switch for search results; the search box clear button; Pick under the cursor (its switch only: the pick needs the game); the Library drawer). The crosshair and the object's outline need the game. Steps 1 to 35 passed in game on 2026-11-24 on the morning build (dbb20bf). Added the same day at the owner ask, checked in REDnode host: picture details before Drop, right button tap or hold in Drop at click, the Objects drawer eye, Explorer widths and reveal, Preview drawer headers, Show tooltip, pick spinner, and the Drop a copy cursor fix. Steps 36 to 59, and 6, 9, 11 and 33 again, to run on the newest build. Fixed 2026-11-24 from the G0 look: Solid and Collision data lines, a click picks instanced destructibles (a bake's solid objects), raycasts ask the Dynamic group so Drop at click lands on solid bakes, the drawer closes in place. Deployed 2026-11-25 (test-17). Added 2026-11-25 at the owner ask, checked in REDnode host, deployed 2026-11-25 as test-18 with the panels renamed (Selected Asset, Object, Scene, Node; step 59); test-19 deployed 2026-11-25 with Bring V on the Save row and minimize on every Selected panel (step 57): the Scene tab's Objects title with out of the window, one click previews and two fly, Selected minimizes, Bring V (steps 53 to 59) Added on 2026-11-27 from the owner's run: steps 60 (F10 takes the outlines off) and 61 (Settings, A picked object's card) in 7e4bba2, the world tooltip following the cursor (steps 48 and 49 changed) in 199222d, and 62 and 63 (the Scene tab rows' eye and Delete; a row click no longer opens the card) in 80e2b4e, and 64 (the Library tab's Collapse all and Expand all) in 792e406; deployed on 2026-11-27 as test 21. Steps 36 to 59 passed in game on 2026-11-27 (the owner, on test 20). 6, 9, 11 and 33 again passed the same day on test 21; 60 on test 21; 61 to 64, and 48 and 49 again, on test 22 (bdebc9d). All 64 steps passed on 2026-11-27. Step 65 (the Bake tab's headline, b31567c) added after, at the owner's ask: passed on test 23. Step 66 (a quick right-button tap unpicks the world object, b8492d5) added during the release check: to run on test 25, deployed on 2026-11-27. Steps 66 and 67 passed on test 26; all 67 steps passed on 2026-11-27, and 0.14.0 was released the same day."
    },
    {
     "name": "G1 The command line and the scene contract (0.14.0; steps 1 to 8 without the game, 9 to 11 in game)",
     "steps": 11,
     "status": "passed",
     "ranBy": "script + owner",
     "note": "Added 2026-11-27 when G1 was merged into main. Steps 1 to 8 (the command line, no game) passed on 2026-11-27, run by script by EDGEweb's session with REDbridge 0.20.0; its one finding (bake --offline without --out named the missing --out) fixed the same day in 98d8d1c. Step 9 (the command-line bake in game) passed on 2026-11-27 on test 22; step 10 (the editor keeps generator and meta, Duplicate copies meta) passed the same day; step 11 (a Bake tab bake leaves generator and meta out: four worldMeshNodes, checked in the sector) passed the same day. All 11 steps passed on 2026-11-27. A release gate for 0.14.0"
    },
    {
     "name": "G0 Generated scenes probe (offline bake, then in game)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script + owner",
     "note": "2026-11-22, offline half: a modding team's own scene (4,965 objects) read as format 1; the 3,774 objects on the game's files baked in 9.0 s and packed, REDbridge 0.17.0; the whole scene was refused without bounds. 2026-11-23: their second sample has bounds for their own files, and all 4,965 objects baked in 7.5 s. In game, 2026-11-23: steps 1 and 2 passed (the club map baked by the command line loads and draws), step 7 in part (an archive swap in 89 ms, no crash). 2026-12-04, with the team's archives: V walks the club map on foot, no hitch or frame rate trouble (step 3), walls solid (5); opening it as 3,501 previews took over 5 minutes (6, G-4); step 7 passed: a crate raised 3 m, re-baked and swapped in is used once the sector streams out and in (V 5 km away and back), not while streamed in, so the arena generator's R1 passed; step 4 passed (200 m out and back, no pop-in); step 8 passed (all three maps, 4,965 nodes in one sector, drawn whole, no hitch or pop-in). All 8 steps passed; G-6 (MO2) is the team's. Status for the team: https://edgemodders.github.io/EDGEbuilder/arena.html Not a release gate for 0.14.0 (the owner, 2026-11-27): it runs after the release."
    },
    {
     "name": "D2 Open, close, lock (0.13.0 and 0.13.1, in game)",
     "steps": 12,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-23: steps 1 to 11 on 0.13.0; step 12 failed there (an elevator force-unlocks its doors) and passed as R1 to R5 on 0.13.1, where Lock seals an elevator's door"
    },
    {
     "name": "S1 Sectors (0.13.0 to 0.13.2, in game)",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner + Claude",
     "note": "Passed in game 2026-11-23 (the owner: all 11 steps). The drawer scrolls to a picked row (0.13.1) and shows one past the 300 rows (0.13.2): both checked in game through the service"
    },
    {
     "name": "Project picker (0.13.1, with REDcode 0.10.15)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in game 2026-11-23 on 0.13.1, all five steps. The bake list is titled \"Bakes for <project>\" in 0.13.2, seen in game by the owner"
    },
    {
     "name": "Remove Doors 0.1.0 (in game)",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19, three runs: Scan Doors with the eye, Jump, Remove, a load, Bring back, the app off and on all passed; a door's outline is white whatever colour, the red PICKED pin marks it. Released as 0.1.0 (GitHub remove-doors-v0.1.0, Nexus 39060)"
    },
    {
     "name": "0.12.3 to 0.12.5 checks (in game)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19 with REDbridge 0.16.0: the removal bake seen as in the game and listed; the counts \"0 added, 2 removed\"; long paths wrap in tooltips. Released as 0.12.5"
    },
    {
     "name": "D1b Bake removals (in game)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19 on 0.12.2 with REDbridge from its main: V's door and the elevator door baked with both stand-ins, gone with EDGEbuilder off; F10 pauses and resumes. 0.12.3 finds a bake of removals alone by its .xl"
    },
    {
     "name": "E0 sector view probe (outside the game)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-19: City Center level 0 is 6,522 unique meshes in 605,801 copies; plain GLB exports 20 to 35 ms a mesh, textured 0.8 s and 6 MB; instancing draws a busy sector in 190 to 710 calls. Numbers on EDGEbuilder #8"
    },
    {
     "name": "D1a Remove from world (in game)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19 on 0.12.1 (0.12.0 found the proxy in the doorway after a load): every retest step as written; a door shown again after a load comes back as its proxy until its area reloads (for D1b)"
    },
    {
     "name": "0.11.1 import probe with the npm core (outside the game)",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-19: edgefab-core 0.1.0 from npm with EDGEmat's core 0.3.3, exactly as the zip bundles it; prepared, 24 textures in about 150 s, packed"
    },
    {
     "name": "D0 Doors probe (in game)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19 on probe 0.1.1, the desktop: a door hidden live with its collision, also after a fast travel; baked removal works as ArchiveXL deletions of node data entries, with the door's proxy mesh; open, close, lock work and stay in the save; a bake cannot set a starting state in place"
    },
    {
     "name": "0.11.1 retest (in game)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-18 on 0.11.1, the desktop: a refused swap retried by Drop, Stop within one texture, the outline after Edit"
    },
    {
     "name": "B2d-1 Import a model (in game)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-18 on 0.11.0, the desktop; 224 s an Import for 29 textures; three findings fixed in 0.11.1"
    },
    {
     "name": "B2d-0 Import probe",
     "steps": null,
     "status": "passed",
     "ranBy": "script + owner",
     "note": "2026-11-13; about 2 minutes a model, mostly textures; swap and spawn passed in the game"
    },
    {
     "name": "B3c NPCs (in game)",
     "steps": 17,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-12 on 0.10.9, the owner's laptop"
    },
    {
     "name": "Open in REDcode (built, switched off in 0.14.0; in game with REDcode 0.10.18)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Built 2026-11-25 (EDGEbuilder #11, part 1): an arrow in the Sector drawer and a button in Selected Node call REDcode openSector; the manifest lists redcode.openSector in calls, so REDnode asks once. Steps 1 to 4 passed in game on 2026-12-03 on test 32 with REDcode 0.10.18. Found: presses before the OK gave the same words each time, so nothing seemed to happen; a second press now says it is still waiting (46cf3bf, R1). Step 5 (VS Code closed) and R1 passed on test 33 the same day."
    },
    {
     "name": "T0 Tools probe (built, switched off in 0.14.0; in game)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-24: checked in REDnode's host. Passed in game on 2026-12-03 on test 32, all ten steps; it found the Drop at click gap with no scene open (fixed in 97703bf)."
    },
    {
     "name": "0.14.0 release check: Open in REDcode and Tools switched off (in game)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed on 2026-11-27 on test 24: no Open in REDcode in the Sector drawer or Selected Node, no Tools panel in Settings with the tool probe installed, no Calls section in REDnode's Mod Manager."
    }
   ],
   "ownerSpotTests": [
    {
     "id": "B4-1 step 17",
     "feature": "0.7.3's New tooltip on the Scene tab says press \"New Scene Here\" in quotes (released without its own look)",
     "status": "passed"
    }
   ],
   "waitingOn": [
    {
     "who": "REDnode",
     "what": "service.providers(role): every installed tool with its manifest and whether it is on, for the Tools tab (T1); passed in game and closed, ships in REDnode 0.73.0 (EDGEbuilder then requires it)",
     "ref": "REDnode #58",
     "done": "2026-11-25"
    },
    {
     "who": "REDnode",
     "what": "Collision groups for world.pick's physics line: a bake's solid objects are Dynamic, so holdsHit misses them. REDnode side passed in game 2026-11-25, ships in 0.73.0; EDGEbuilder's Pick passes the groups and dropped its own line on 2026-12-13 (086cbac); its in-game test passed on 2026-12-14 (EB10) and the issue is closed",
     "ref": "REDnode #60",
     "done": "2026-12-14"
    },
    {
     "who": "REDnode",
     "what": "Hide, outline and pick an instanced mesh (worldInstancedMeshNode) live, whole or one copy, and its copies' places in the registry: R0 found the game keeps drawing it when hidden, and the registry places it at the origin. Until then R1 removes one copy in a bake only (filed 2026-12-22 at the owner's yes)",
     "ref": "REDnode #74"
    },
    {
     "who": "EDGEfab",
     "what": "Keep unchanged textures on a second Add to Project, for Watch (B2d-2)",
     "ref": "EDGEfab #6"
    },
    {
     "who": "REDnode",
     "what": "World node registry for the inspector (B3b): pick, outline and hide shipped experimental in REDnode 0.67.3; entities and streaming around the camera wait on its N2",
     "ref": "REDnode #24"
    },
    {
     "who": "REDnode",
     "what": "A kinds option on world.load, so a script spawns only a baked scene's people (not urgent; a filter works meanwhile)",
     "ref": "REDnode #49"
    },
    {
     "who": "REDnode",
     "what": "world.load reads scene format 3 (world edits), for other packages loading a scene that removes something",
     "ref": "REDnode #51"
    },
    {
     "who": "REDnode",
     "what": "An entity node shown again after a load brings back the working entity, not its proxy (not urgent)",
     "ref": "REDnode #52"
    },
    {
     "who": "REDcode",
     "what": "A plugin contract in its sector view, so EDGEbuilder for VS Code adds scenes on top of it: designed, agreed 2026-12-04, not built (P1 then P2, after REDcode's world index unless E1 to E4 are scheduled sooner)",
     "ref": "REDcode #35"
    },
    {
     "who": "EDGEquest",
     "what": "A test quest for B4c-0, the quest places probe: a map marker, trigger areas (with and without a quest prefab), a community, an empty crowd area and a prefab variant on the probe's NodeRefs (filed 2026-12-13)",
     "ref": "EDGEquest #13"
    },
    {
     "who": "REDnode",
     "what": "The world node registry working on game 2.51: Pick under the cursor and the World tab need it, so R0's in-game half waits on it, as do EB5's step 4 and EB10. Released in REDnode 0.97.0 for game 2.51 on 2026-12-14 (needs RED4ext 1.32.0 or later), which is in the owner's game; EB10 passed on it",
     "ref": "REDnode #24",
     "done": "2026-12-14"
    }
   ],
   "ownerActions": [
    {
     "ref": "EB1",
     "what": "Add the EDGEmodders header to Remove Doors' nexus.png and upload it as its Nexus page's primary image; fill in the form from packs/remove-doors/nexus/README.md; add screenshots of the window",
     "since": "2026-11-19",
     "done": "2026-12-04"
    },
    {
     "ref": "EB4",
     "what": "Wiki screenshots for EDGEbuilder from the shot list: 5 missing (importing's import.webp shows broken now), 9 new for 0.14.0, 19 to retake; saved into EDGEweb's docs/assets/shots/inbox/",
     "since": "2026-11-27",
     "done": "2026-12-04"
    },
    {
     "ref": "EB5",
     "what": "Run EDGEbuilder's test \"The Preview drawer's empty picture\", step 4 (in game; steps 1 to 3 and their Looks passed) on 0.14.1 test 42 (deployed 2026-12-26, with the Decals switch; on the Current Tests page beside EB23): with Decals and Pick under the cursor on, click a graffiti decal; the picture says \"No 3D preview for this kind of file.\"",
     "since": "2026-12-08",
     "done": "2026-12-29"
    },
    {
     "ref": "EB6",
     "what": "Say go (and when: now, or after the next phase) for the wiki button (#14): a book button on each tab and drawer opens its wiki page in a left drawer in the game, with Open in browser (the form the owner chose on 2026-12-12)",
     "since": "2026-12-12",
     "done": "2026-12-13"
    },
    {
     "ref": "EB7",
     "what": "EDGEbuilder's test \"The wiki from each tab and drawer\": steps 7 to 10 passed in game on 2026-12-22 (test 41); left: answer the Looks of steps 1, 2 and 4 (EDGEweb's script ran them on 2026-12-14) on the Overnight Results page",
     "since": "2026-12-13",
     "done": "2026-12-26"
    },
    {
     "ref": "EB8",
     "what": "Agree the B4c Quest places plan (#3) in EDGEbuilder's chat: docs/quest-places.md draft 1, ten numbered recommendations (probe first; spots, trigger areas and map markers first, people with the happening's stage later; B4-4 and B5-4 move back)",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "EB9",
     "what": "Agree the Remove anything plan in EDGEbuilder's chat: docs/world-objects.md draft 5, \"Remove anything (R0, R1)\", six numbered recommendations (R0's offline half now beside B4c-0, R1 right after R0, then B4c-1; whole entries first; nothing removed silently half-way; kinds that misbehave not offered)",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "EB10",
     "what": "Run EDGEbuilder's test \"Pick with REDnode's collision groups\" (5 steps, in game, near a solid object from an EDGEbuilder bake; the G0 club map at x 2612, y -1041, z 118): deployed as EDGEbuilder 0.14.1 test 35 on 2026-12-13, with REDnode's main. Its pass closes REDnode #60",
     "since": "2026-12-13",
     "done": "2026-12-14"
    },
    {
     "ref": "EB12",
     "what": "Agree or change the shape of EDGEbuilder #15 (REDcode's Remove in its sector view), as answered on the issue on 2026-12-13: REDcode runs EDGEbuilder's command line as removals list, add and drop (scene file, sector, entry, later one copy; JSON answers with what was done and refused, and list gives which kinds can be removed and whether they still show from far); the default scene is source/scenes/removals.scene.json in the open REDcode project, named Removals, made on the first Remove, the modder can pick another and REDcode remembers the last per project. Recommendation: REDcode keeps the scene choice and always names the scene. Built with R1, after R0 in game. (EB11 is kept for R0's in-game test, written once its targets are in the test)",
     "since": "2026-12-13",
     "done": "2026-12-26"
    },
    {
     "ref": "EB13",
     "what": "Say yes or no in EDGEbuilder's chat: build find-again for removals before 0.14.1 (recommended: yes). Game 2.51 renumbered sector entries (V's door went from 288 to 238), and EDGEbuilder hides a removed node by its number alone, so a scene made on 2.5 would hide the wrong object on 2.51. The fix finds each removal again by its id, else its file, appearance and place, before every hide and bake, and refuses with a reason when it is gone. Until then keep the two door-removal scenes (removed_doors, edgefab_f1_test) off on 2.51. docs/world-objects.md, R-7",
     "since": "2026-12-14",
     "done": "2026-12-15"
    },
    {
     "ref": "EB14",
     "what": "Run two short EDGEbuilder tests in game on 0.14.1 test 40 (deployed 2026-12-22; it holds every earlier test build's fixes): \"Outlines after an unpick\" (5 steps: pick and unpick rocks with Pick under the cursor on, F10, Edit off and on; no outline left behind) and \"A bake's sector record\" (steps 1 and 2: pick a box_scene crate, at x -1942, y -2768, z 80; its sector shown, no 'sector record was not read' line in the log; step 3 is the session's, through REDnode's MCP tools). docs/testing.md",
     "since": "2026-12-14",
     "done": "2026-12-22"
    },
    {
     "ref": "EB15",
     "what": "Run \"Find again after a game update\" on 0.14.1 test 39 (deployed 2026-12-22; find-again came in test 37) (5 steps, in game, a save near V's apartment: open the Library's Removed Doors scene, V's door and the painted-on sliding door gone and nothing else; Restore and Undo; a copy with a moved place marked not found; a bake). docs/testing.md",
     "since": "2026-12-15",
     "done": "2026-12-22"
    },
    {
     "ref": "EB16",
     "what": "Run R0 Remove anything steps 1 to 6 in game on test 39 as deployed (the Watson street, x -1450, y 1208, z 19; the session can teleport V): with Meshes on, remove a cargo crate, the middle of three trash cans and one of four soda cans, walk where the crate stood, look from 300 m, restore. Steps 7 to 9 (a bake the session writes, deployed with the game closed) follow. docs/testing.md, \"R0 Remove anything: the probe in game\"",
     "since": "2026-12-15",
     "done": "2026-12-22"
    },
    {
     "ref": "EB17",
     "what": "Run a short test in game on 0.14.1 test 40 (deployed 2026-12-22; built in test 38; \"What Remove says\" passed 2026-12-22): \"Remember camera position\" (5 steps: Settings switch on, fly away, Edit off and on, the camera comes back; off, it starts at V). docs/testing.md",
     "since": "2026-12-17",
     "done": "2026-12-22"
    },
    {
     "ref": "EB18",
     "what": "On 0.14.1 test 41 (deployed 2026-12-22; Paths came in test 39), run \"B3e-2 Fly along and paths for other tools\" (5 steps; step 4 is the session's). \"B3e-1 Paths in the editor\" passed on 2026-12-22. docs/testing.md",
     "since": "2026-12-22",
     "done": "2026-12-22"
    },
    {
     "ref": "EB19",
     "what": "On 0.14.1 test 40 (deployed 2026-12-22, with the Library drawer's filter and the scene-switch fix found in EB15), run \"The Library drawer's filter\" (6 steps: the box at the drawer's bottom, filter to doors, a word nothing has, the clear button, pick a filtered scene, back into the window). docs/testing.md",
     "since": "2026-12-22",
     "done": "2026-12-22"
    },
    {
     "ref": "EB20",
     "what": "R0 steps 8 and 9 (the bake, deployed with test 40 on 2026-12-22: the crate and its lid, one trash can, one soda can, the ad stand's collision actor): load the save on the Watson street: is the crate gone, one trash can and one soda can gone, does V stop where the crate stood, can V walk through the ad stand? Then quit, and the session reads ArchiveXL's and the game's logs. docs/testing.md, \"R0 Remove anything: the probe in game\"",
     "since": "2026-12-22",
     "done": "2026-12-22"
    },
    {
     "ref": "EB21",
     "what": "Agree or change what R1 takes from R0's results, in EDGEbuilder's chat (docs/world-objects.md, \"R0 results in the game\", five points): a removal gathers the entries at the picked one's place (lid, kept-apart collision, a destruction node that blocks the player) and lists them before Remove; instanced meshes picked from their copies' places through REDbridge, one copy removed in a bake only; collision and player blockers taken along in a bake; the picker takes destruction nodes; and whether to ask REDnode for hiding instanced meshes live",
     "since": "2026-12-22",
     "done": "2026-12-22"
    },
    {
     "ref": "EB22",
     "what": "Run \"Selected Node's Add Pin and Look At\" in game on 0.14.1 test 41 (deployed 2026-12-22): 7 steps, pin a picked mesh, Remove Pin, pin the pair of trash cans on R0's Watson street (the session picks them; it can teleport V), Look At, a load takes the pins away. docs/testing.md",
     "since": "2026-12-22",
     "done": "2026-12-22"
    },
    {
     "ref": "EB23",
     "what": "\"Decals\" step 8 on test 44 (deployed 2026-12-29): EDGEweb runs it at a granted test session with its \"Run code\" box ticked (EDGEbuilder holds REDnode's bridge permission, so its window takes a script only then); the owner's part is granting that, or running it by hand at the Watson street (x -1440, y 1208, z 19): Decals on, click the red wall away from the graffiti. Steps 1 to 6 passed by EDGEweb's run on test 43 and step 7 on test 44 (18:08, Run code ticked); step 8's run 2 click had picked a pipe, not a wall. (R1 Destruction nodes passed by EDGEweb's run and the Library filter at the top by script, both 2026-12-28; Decals failed on test 42.) docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-29"
    },
    {
     "ref": "EB24",
     "what": "On 0.14.1 test 42 (deployed 2026-12-26), stand at the box_scene crates with Box Scene closed and tell the session: it picks the bake's entry 0 through EDGEbuilder's service and checks Selected Node names the sector, not its hash (\"A bake's sector record\", R1). docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-29"
    },
    {
     "ref": "EB25",
     "what": "On 0.14.1 test 45 (deployed 2026-12-30): grant a test session with its \"Run code\" box ticked so EDGEweb runs Decals check R1 at the Watson street (V at -1440, 1208, 19, yaw 290: the bare beam under the lamp gives the beam's mesh or nothing with the message, never the road patch above; graffiti on the beam still picked), or run it by hand. It is the last open test for 0.14.1. docs/testing.md",
     "since": "2026-12-30"
    }
   ],
   "risks": [
    "Game 2.51 renumbered sector entries: find-again (built 2026-12-15, EB15) keeps a removal on its node, but until its test passes in game the two door-removal scenes stay off on 2.51; old bakes' expectedNodes no longer match, so they must be baked again (R-7)",
    "Import is slow: about 2 minutes for a 4096 px model",
    "Watch (B2d-2) cannot work until EDGEfab #6 keeps unchanged textures",
    "Tripo models look rough up close in the game: EDGEfab's quality research, not a B2d blocker",
    "B4c Quest places (#3): agreed 2026-12-13, ahead of B4-4 and B5-4 (the arena team's boxes wait longer); its probe needs a game where a baked sector loads (shown on the owner's 2.51 build on 2026-12-14: a Solid bake loads and is solid, EB10) and a test quest from EDGEquest (#13)"
   ],
   "checkedBy": "EDGEbuilder session, 2026-12-30 (test 45 deployed by EDGEweb on the owner's yes: Decals check R1 on the page, EB25, 1 test, 2 steps; the last open test for 0.14.1), EDGEbuilder session, 2026-12-29, late (Decals passed by EDGEweb's runs, all 8 steps, EB23 done, in byRun; an unseen decal crossed by the click fixed after, a9e907c, check R1 for the next deploy; the page has none), EDGEbuilder session, 2026-12-29, night (EDGEweb's run of test 43 recorded: EB5 passed and done, R2 passed, both in byRun; Decals 7 of 8, step 7's road pick fixed in 7b7f99c for test 44; the page has Decals only, 1 test, 8 steps), EDGEbuilder session, 2026-12-29, evening (test 43 deployed by EDGEweb at the owner's word to it: Decals run 2, EB5 step 4 and the collision check R2 on the Current Tests page, 3 tests and 10 steps, for EDGEweb's next test session), EDGEbuilder session, 2026-12-29, later (EB24 passed by EDGEweb's run through REDcode's select, done and in byRun; Collision data's endless reading on a drawer pick fixed, bd81202, for test 43; the Current Tests page has none until test 43), EDGEbuilder session, 2026-12-29 (EDGEweb's run of test 42 recorded: R1 Destruction nodes passed by EDGEweb's run, Decals failed on 2.51's cooked decal class and is mended with cooked bent meshes, 0c46a62, for test 43; nextRelease.byRun and currentTestCount set; the page has 1 test), EDGEbuilder session, 2026-12-26 (test 42 deployed with the game closed; EB23 and EB24 for its tests; the Current Tests page has Pass, Fail and Notes on every step), EDGEbuilder session, 2026-12-26 (the owner's results-page answers: EB7 done, the wiki test passed with its Looks dropped as covered; EB12 done, #15's removals command to build with R1; B4-4's probe has the owner's go, after B4c), EDGEbuilder session, 2026-12-24 (nightly, game closed: 0.14.1's gates for EB14 and find-again set done, both passed 2026-12-22, and one gate added for what came into Unreleased since; #18 done as Library rules draft 8), EDGEbuilder session, 2026-12-22 (B3e-2 passed in game: B3e-1 and B3e-2 done, EB18 done; every test on test 41 passed, Current Tests says none is ready until the next deploy), EDGEbuilder session, 2026-12-22 (B3e-1 Paths in the editor passed in game; B3e-2 left in EB18), EDGEbuilder session, 2026-12-22 (EB17 and EB19 done: Remember camera position's in-game steps and the Library drawer's filter passed; the filter box moved to the top at the owner's ask, 016c315), EDGEbuilder session, 2026-12-22 (EB22 passed; the wiki test's steps 7 to 10 passed, its Looks left; Decals built, 91daeed, to deploy; EB5 step 4 rewritten to use it), EDGEbuilder session, 2026-12-22 (test 41 deployed with the game closed: Add Pin and Look At, EB22; R0's bake out of the game), EDGEbuilder session, 2026-12-22 (EB14 done: Outlines after an unpick and A bake's sector record passed on test 40; a world pick's preview stuck on Reading fixed in 6263d79, to deploy), EDGEbuilder session, 2026-12-22 (What Remove says passed in game, all 5 steps; Selected Node's Add Pin and Look At asked for and built, 31ead10, not deployed; the far door pick kept open), EDGEbuilder session, 2026-12-22 (what R1 takes from R0 agreed by the owner, all four points, 9f05bbb, EB21 done; REDnode #74 filed at the owner's yes), EDGEbuilder session, 2026-12-22 (R0 done in game, all nine steps, daf96aa; EB20 done; what R1 takes from it to agree, EB21), EDGEbuilder session, 2026-12-22 (0.14.1 test 40 and R0's bake deployed with the game closed at the owner's word, db73202: EB19 and EB20 ready; every open test runs on test 40), EDGEbuilder session, 2026-12-22 (R0 steps 1 to 6 run in game on test 39, 8b9e395: instanced meshes cannot be hidden live on 2.51, instanced destructibles hide as a whole entry; EB16 done, steps 7 to 9 as EB20), EDGEbuilder session, 2026-12-22 (EB15 passed in game on test 39, all five steps; the Library drawer's filter asked for and built, 021182f, its test EB19 with test 40), EDGEbuilder session, 2026-12-22 (0.14.1 test 39 deployed with the game closed and its folder repaired, at the owner's word, through EDGEdeck's command line; every open test runs on it, EB18 ready), EDGEbuilder session, 2026-12-22 (the owner's idea: B3e Paths designed, agreed and placed first; B3e-1 and B3e-2 built, c470380 and b04dcd7, smoke tested; two tests and EB18, test 39 to deploy when the game is closed), EDGEbuilder session, 2026-12-19 (0.14.1 test 38 deployed with the game closed at the owner's ask: R1's panel lines and Remember camera position, EB17 ready; every open test runs on it), EDGEbuilder session, 2026-12-17 (the owner's word: R1's panel lines and Settings' Remember camera position built, a967306; two tests, EB17, need test 38), EDGEbuilder session, 2026-12-16 (EDGEweb's nightly round: the owner's yes, EB5 and #14 ride in 0.14.1, so their last steps gate it; the Discord link change made and reverted, 7ff9a32, the old invite stays), EDGEbuilder session, 2026-12-15 (EDGEweb's nightly round: #16 answered, the Library rules' effect kind as draft 6, d4410d6, and on the wiki's Library page; the Current Tests page in EDGEdeck's style at the owner's ask), EDGEbuilder session, 2026-12-15 (0.14.1 test 37 deployed with the game closed at the owner's ask: find-again, EB15 ready; every open test runs on it), EDGEbuilder session, 2026-12-15 (the owner's word: R0's targets written, 4a33d5c, steps 1 to 6 ready on test 36, EB16; R1 started with find-again, 9ba43e5, EB13 done, its test EB15 needs test 37), EDGEbuilder session, 2026-12-14 (EDGEweb's nightly round: the frameworks hold on 0.14.1 met, RED4ext 1.32.0, Codeware 1.22.0, redscript 1.0.5 running on 2.51; the test-36 fixes' tests added as a gate, EB14; 0.14.1 keeps REDnode 0.81.0 or later so 2.5 still works), EDGEbuilder session, 2026-12-14 (REDnode 0.97.0 released for 2.51 with the registry: REDnode #24 met, R0 needs only its targets written, af200b6), EDGEbuilder session, 2026-12-14 (Current Tests page made, EDGEweb's ask: four tests open on test 36, EB14, EB7, EB5), EDGEbuilder session, 2026-12-14 (a bake's sector read from its mod, d5554fb, test added; test 36 with both fixes deployed with the game closed at the owner's ask, EB14), EDGEbuilder session, 2026-12-14 (EB10 passed in game, all five steps, on a box_scene crate: a Solid bake is still solid on 2.51; REDnode #60 closed; its find, an outline left after an unpick, fixed in 2c2a8cc with a new hand test, not run, waits for the next deploy), EDGEbuilder session, 2026-12-14 (the wiki test's steps 1 to 6 by EDGEweb's script, all as expected: partly run, waits for the owner, EB7; the show-through in step 4 fixed, bbb3b5d), EDGEbuilder session, 2026-12-14 (REDbridge's finding: 2.51 renumbered sector entries; R-7 on world-objects.md, ca1a333; EB13 asks whether find-again is built before 0.14.1, a conditional gate there; a risk line), EDGEbuilder session, 2026-12-13 (#15 answered on the issue, EB12 for the owner's agreement; test 35 deployed at the owner's ask for EB10; README's next line brought up to date, b5eaca5; EB11 kept for R0 in game), EDGEbuilder session, 2026-12-13 (REDnode's ask: Pick passes world.pick's groups and dropped its own line, 086cbac, hand test added, EB10; REDnode's registry passed on its main on 2.51, so R0's steps 1 to 6 and EB5's step 4 can run with REDnode's main), EDGEbuilder session, 2026-12-13 (Remove anything agreed by the owner, EB9 done; R0's half outside the game done, 9e4e768; its in-game half waits on REDnode's registry on 2.51), EDGEbuilder session, 2026-12-13 (Remove anything proposed at the owner's ask via EDGEweb, 14a7083, world-objects.md draft 5, waits for the owner's agreement, EB9), EDGEbuilder session, 2026-12-13 (B4c-0 round 1 built, 624f147: scripts/quest-places-probe.mjs, checked outside the game, its 11-step test waits on EDGEquest #13; the refs posted there), EDGEbuilder session, 2026-12-13 (B4c's plan agreed by the owner, all ten recommendations, EB8 done, b6b9a2d; B4c in progress; EDGEquest #13 filed for the probe's test quest), EDGEbuilder session, 2026-12-13 (the wiki button built at the owner's go, 473229f, EB6 done; its hand test added, waits for the script, then EB7; B4c's plan drafted, 1905b0f, waits for the owner's agreement, EB8), EDGEbuilder session, 2026-12-13 (the wiki button's form, #14: A, the owner on 2026-12-12; its go is EB6), EDGEbuilder session, 2026-12-11 (README back to 0.14.0 released at the owner's yes, 449d335; EB5 step 4 also waits for REDnode's registry on 2.51), EDGEbuilder session, 2026-12-10 (the owner: 0.14.1 held until RED4ext, redscript and Codeware support 2.51), EDGEbuilder session, 2026-12-10 (the Nexus gate done, ER2; the release waits on the owner's go and the 2.51 question), EDGEbuilder session, 2026-12-09 (the Preview drawer test's three Looks passed by the owner, EB5 narrowed to step 4)"
  },
  {
   "name": "EDGEwave",
   "code": "EW",
   "ownerSeq": 16,
   "group": "Specialist toolkits",
   "role": "Sound studio: edit, mix and re-voice game sounds into a mod, with voice tools, an API and an MCP server",
   "stage": "released",
   "version": "0.5.0",
   "lastTag": "v0.5.0",
   "lastTagDate": "2026-12-20",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 46,
   "sessions": [],
   "wiki": "wiki/edgewave/",
   "plan": {
    "name": "Phases A0 to A6, V1 and V2",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "A0",
      "title": "Scaffold",
      "status": "done"
     },
     {
      "id": "A1",
      "title": "Edit",
      "status": "done"
     },
     {
      "id": "A2",
      "title": "Mix",
      "status": "done"
     },
     {
      "id": "A3",
      "title": "Into the game",
      "status": "done"
     },
     {
      "id": "V1",
      "title": "Voice tools",
      "status": "done"
     },
     {
      "id": "V2",
      "title": "Voice a quest, and sound events",
      "status": "done"
     },
     {
      "id": "DL",
      "title": "Desk, Project and Library",
      "status": "done"
     },
     {
      "id": "#13",
      "title": "speakLine with ElevenLabs timings, for EDGEfab Lip Sync",
      "status": "done"
     },
     {
      "id": "#12",
      "title": "Shared keys: the ElevenLabs key from REDcode's key store (its pilot), and Don't Allow (#14)",
      "status": "done"
     },
     {
      "id": "PK",
      "title": "Add to Project: Pick a game sound to replace… (the owner's go 2026-12-04)",
      "status": "done"
     },
     {
      "id": "#16",
      "title": "A wiki button on each view and editor tab, as REDcode and EDGEhack have",
      "status": "done"
     },
     {
      "id": "#17",
      "title": "A .wem from one speakLine take (wemOf, voice_take_wem), for REDcode's made lines (released in 0.5.0)",
      "status": "built, tests pending"
     },
     {
      "id": "#18",
      "title": "REDbridge found under its Linux name, for EDGEkit's Linux test (released in 0.5.0)",
      "status": "built, tests pending"
     },
     {
      "id": "SF",
      "title": "Search and Filter in every view, as the EDGE tools' rule of 2026-12-20 says",
      "status": "done"
     },
     {
      "id": "A4",
      "title": "Index: search all of the game's audio (plan agreed 2026-12-22: 1 voice lines with their subtitles, passed 2026-12-25; 2 the Sound Search tab and sound_search, built, round 1 run, fixes on 5a1f392 to retest; 3 banks, REDbridge #33 built on its main, not released)",
      "status": "in progress"
     },
     {
      "id": "A5",
      "title": "Voices and objects",
      "status": "planned"
     },
     {
      "id": "A6",
      "title": "EDGE: in game, MCP, REDnode",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.6.0",
    "needs": [
     "A4 step 1, voice lines by their words (passed 2026-12-25)",
     "A4 step 2, Sound Search and sound_search (all but step 7's playing as expected by EDGEweb's run 2026-12-28; the looks Yes)",
     "Search and Filter in the views, with the owner's rules of 2026-12-25 to 28 (passed by EDGEweb's run 2026-12-28)",
     "Connect an Assistant on the EDGE tools' pattern, with the five apps (script steps passed by EDGEweb's run 2026-12-28)",
     "In EDGEkit, the book in EDGEwave's top side bar header (only in the copy for EDGEkit, Open VSX)",
     "The filled magnifier in Game Assets (passed by EDGEweb's run 2026-12-28)",
     "warmUp() and prepareEvent() in the API, for EDGEdirector's preview (#19, built 2026-12-29)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Unit tests on main (129, 2026-12-29)",
      "done": "2026-12-29"
     },
     {
      "what": "The smoke test whole on main, on a quiet PC: passed on 936ecf3 by EDGEweb's nightly run",
      "done": "2026-12-30"
     },
     {
      "what": "EDGEweb's runs of the script steps on main: Search and Filter, Sound Search, Connect an Assistant",
      "done": "2026-12-28"
     },
     {
      "what": "The owner's steps: EW15 (Connect Claude Code and Claude Desktop). EW16 done 2026-12-29"
     },
     {
      "what": "The packaged test on the release's .vsix, and the owner's go",
      "go": true
     }
    ],
    "byRun": [
     "Search and Filter in the views, passed by EDGEweb's run on 2026-12-28 (EDGEwave main c5df6a3)",
     "Connect an Assistant, steps 1 to 3, 5 and 6, passed by EDGEweb's run on 2026-12-28 (EDGEwave main c5df6a3)",
     "Sound Search, every step but the three looks (the owner's Yes), passed by EDGEweb's runs on 2026-12-28 and 29 (EDGEwave main c5df6a3, 1072e84)",
     "The filled magnifier in Game Assets, passed by EDGEweb's run on 2026-12-28 (EDGEwave main 1cc3c89)",
     "warmUp and prepareEvent (#19), passed by EDGEweb's runs on 2026-12-29 and 30 (EDGEwave main 1072e84, 936ecf3)"
    ],
    "gatesBy": "EDGEwave, 2026-12-28"
   },
   "handTests": [
    {
     "name": "A2 Mix",
     "steps": 15,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-06"
    },
    {
     "name": "A3 Into the game",
     "steps": 14,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-12-05: step 14's in-game part (the owner, reported 2026-12-05: their file plays in place of the katana's equip sound). Earlier, 2026-11-06: steps 1 to 12 passed. Step 13 added 2026-11-30 (packages that share a name show their id first, built on main ee45067): its mechanical part as expected by script 2026-12-01 (EDGEweb, a911348), and the owner said A is fine (2026-12-04, EW7). Step 14 added 2026-12-04 (Pick a game sound to replace…, main e64e68a): its editor part as expected by script 2026-12-04 (EDGEweb, 5cc9f23, the real game's katana equip); the in-game part (Pack and Install, restart, hear it) is the owner's"
    },
    {
     "name": "V1 Voice tools",
     "steps": 12,
     "status": "passed",
     "ranBy": "owner",
     "note": "Steps 1 to 11 passed by 2026-11-06. Step 12 added 2026-12-05 for the owner's finding (Re-Voice on a game line sent the last Speak Line or Re-Voice take, the selected track, so it spoke that take's words; the new track went below the last lane): the Line menu and new tracks on top, main 9c3546f; passed the same day (EW10)"
    },
    {
     "name": "V2 Voice a quest",
     "steps": 17,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-12-05: step 17, a voiced line heard in the game with its subtitle (the owner; EDGEquest's test 10, the same run). Earlier: steps 1 to 13 passed 2026-11-06, with EDGEquest. The .wem step: 14 to 16 ran by script 2026-11-27 (EDGEweb's nightly run); 14 as expected; findings in 15 (one take's change remade both of a line's .wem) and 16 (Look Again did not redraw) fixed 2026-11-28, retested by script 2026-11-28 as expected; 17 in the game is the owner's to run (EW8), since EDGEquest's voice-over map writer is built (776324f, 2026-12-04)"
    },
    {
     "name": "EDGEwave Voice for REDnode (in game)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-06"
    },
    {
     "name": "Desk, Project and Library",
     "steps": 17,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-16, round 1, steps 1 to 15, four findings fixed during it; round 2, 2026-11-22, step 16 (Reveal in File Explorer). Round 3, 2026-12-07, by script (EDGEweb, 4fdcde3): step 17, Reveal in File Explorer on a named sound's right-click menu (fbaa0fd, the Project view convention), as expected"
    },
    {
     "name": "Speaking a line with timings (#13)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-12-05: the owner's last round, step 3's sound and mouth and the sending halves of steps 7 and 8, all pass. Earlier, 2026-11-22: every step but 3 passed (1, 1b, 2, 4, 5, 6, 7); step 7 rewritten 2026-11-29 (the owner's new rule: the game's audio is sent once the modder confirms the right, not refused; built on main c8b8d50); its parts that send nothing ran by script 2026-11-30 (EDGEweb, main 78b156d), as expected; the terms link and I have the right to send it are for the owner; step 3 (a character with no voice) ran by script 2026-11-27 (EDGEweb, REDcode 0.10.17's Lip Sync tab): every part as expected, the credits question after the picker by design (step text corrected); the sound and mouth not judged, for the owner. Step 8 added 2026-12-04 (Character Voices' clone from a character's game lines behind the rights question, main 06cc8c2): not run; for the owner, since it sends game audio"
    },
    {
     "name": "Shared keys (#12, #14)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Steps 1 to 5 passed 2026-11-21 (moved, asked, read by the MCP server, changed, cleared); step 6, Don't Allow (#14), passed 2026-11-22"
    },
    {
     "name": "The wiki from each view (#16), editor only",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-20, 8 of 8, by EDGEweb's script on main 54f20b6",
     "ranBy": "script"
    },
    {
     "name": "One take as a .wem, said in the game (#17)",
     "steps": null,
     "status": "not run",
     "waits": "other",
     "note": "Built 2026-12-18 (main 2c299f1). The real Wwise 2023.1.14 makes one by the API's code and over MCP. In the game it needs REDcode's made lines to call it (REDcode #51)"
    },
    {
     "name": "Search and Filter in the views, editor only",
     "steps": 10,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-28 (round 3, EDGEweb's script on c5df6a3): every step, 1 to 8 with 5b and 6b, with the owner's rules of 2026-12-25 and 26 (the filled funnel, folded stays folded, the state line, Filter on the pages). \"hides the search's one hit\" worded after it (2b4175d). The filled magnifier (the owner's word, 2026-12-28) passed by EDGEweb's run the same day, two rounds, on 1cc3c89.",
     "ranBy": "script"
    },
    {
     "name": "The book in the top side bar header (EDGEkit only)",
     "steps": 1,
     "status": "not run",
     "waits": "other",
     "note": "Built 2026-12-22 (main 8bdaf45): edgewave.openWiki in EDGEwave's own viewContainer/title, the owner's idea and yes. Shows only in EDGEkit from its next release (EDGEkit main 6b5845e); needs a build of EDGEkit's main to try; EDGEweb's nightly run is paused"
    },
    {
     "name": "Voice lines by their words (A4 step 1)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-25. Run again 2026-12-28 by EDGEweb's script on c5df6a3: as expected, the index at version 3; holocall rows with their words (185 of 186 and 208 of 208).",
     "ranBy": "script",
     "ref": "EW14"
    },
    {
     "name": "Sound Search (A4 step 2)",
     "steps": 10,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-29: every step by EDGEweb's runs (round 2, 2026-12-28, c5df6a3; step 7 in the game 2026-12-29, 1072e84, REDnode 0.106.1: the game posted mus_q307_coma_START's event), the three looks the owner's Yes (2026-12-28).",
     "ranBy": "script"
    },
    {
     "name": "Connect an Assistant, steps 4 and 7: Connect Claude Code and Claude Desktop (the owner's)",
     "steps": 2,
     "status": "not run",
     "waits": "owner",
     "ref": "EW15",
     "note": "Both change the owner's real settings files (~/.claude.json; Claude Desktop's claude_desktop_config.json, after a backup), so they are the owner's: EW15. Codex and the four other apps are skipped, not tried (the owner has none of them, 2026-12-30)."
    },
    {
     "name": "Connect an Assistant, steps 1 to 3, 5 and 6 (the EDGE tools' pattern)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-28 (EDGEweb's script on c5df6a3, a scratch home): steps 1, 2, 3, 5 and 6; for 5 the plugin row added nothing and the Remove Command copied two lines without &&. Fixed after it (2b4175d): nothing logged as run when nothing ran; an app row's short words first. Steps 4 and 7 are the owner's (EW15)."
    },
    {
     "name": "One take as a .wem (#17)",
     "steps": 3,
     "status": "partly run",
     "waits": "other",
     "ranBy": "script",
     "note": "Steps 1 and 2 passed by script 2026-12-18 (the real Wwise; voice_take_wem over stdio). Step 3, the take heard in the game, waits on REDcode #51 (its made lines calling wemOf)."
    },
    {
     "name": "REDbridge under its Linux name (#18)",
     "steps": 2,
     "status": "partly run",
     "waits": "other",
     "ranBy": "script",
     "note": "Step 1 (the unit test) passes in every run since 2026-12-18. Step 2, on EDGEkit's Linux build, waits on EDGEkit's Linux test (EDGEkit #11)."
    },
    {
     "name": "warmUp and prepareEvent, the first quiet sound on time (#19)",
     "steps": 2,
     "status": "passed",
     "waits": "nothing",
     "note": "Passed 2026-12-30 by EDGEweb's runs: step 1 and step 2's sound through EDGEdirector 0.0.84's preview (2026-12-29, 1072e84: the first sound 0.36 to 0.50 s, as later ones; 2.36 s before), step 2's answers by the smoke test's API run (2026-12-30, 936ecf3).",
     "ranBy": "script"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "REDnode",
     "what": "Sound API steps S2 to S4, for the in-game features (A6)",
     "ref": "REDnode docs/sound.md"
    },
    "REDbridge #33: reading the sound banks, for A4 step 3 (filed 2026-12-22, shape agreed; the owner sets its place in REDbridge's queue)"
   ],
   "ownerActions": [
    {
     "ref": "EW1",
     "what": "Say whether to build Add to Project's Pick a game sound to replace… row next. Done: the owner's go 2026-12-04, built on main e64e68a",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EW2",
     "what": "Say whether to file requests: REDcode's Library view buttons for sounds; Reveal in File Explorer wording for EDGEdeck and EDGEmat. Done: the owner's yes 2026-12-04; filed as REDcode #45, EDGEdeck #17 and EDGEmat #21; EDGEwave's Library commands take an item's folder for REDcode (514c758)",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EW3",
     "what": "Set the PC's vscode: link handler back to your own VS Code. EDGEwave's smoke, reload and packaged tests started a downloaded VS Code that made itself the handler at each start (fixed in f800b17: it now runs portable), so vscode: links (Sign in, Open in VS Code buttons on web pages) open the test copy under %TEMP%\\ewsmoke\\vsc\\...-1.148.0. Check: reg query HKCU\\Software\\Classes\\vscode\\shell\\open\\command /ve, which should name %LOCALAPPDATA%\\Programs\\Microsoft VS Code\\Code.exe. Fix: close every VS Code window and start your own VS Code (it makes itself the handler at every start; not checked by starting it). If the check still names the test copy, run the VS Code installer again over your install (keeps settings and extensions). Update 2026-11-30, late: the check names your own VS Code again: EDGEweb's nightly run started your installed VS Code with a scratch profile, and it took the handler back as it started. Only check it, then this can close. Done: the EDGEwave session ran the check 2026-12-05 (it names your own VS Code) and the owner closed it",
     "since": "2026-11-29",
     "done": "2026-12-05"
    },
    {
     "ref": "EW4",
     "what": "EDGEwave #13 hand test (docs/testing.md, Speaking a line with timings): step 7's half that sends game audio, which a script must not press: on a game line, Speak in the line's voice > I have the right to send it (makes a clone on your ElevenLabs account, spends credits; Re-Voice on the same line then asks nothing; another game line asks once), and Read ElevenLabs' terms (opens your browser, then asks again). Also step 3's sound and mouth (EDGEweb ran it by script 2026-11-27; a script cannot judge them), and step 8, added 2026-12-04: Character Voices' clone of a character's game lines behind the same question (sends game audio). The steps are on the #13 phase page. Done: the owner, 2026-12-05: step 3's sound and mouth, and the sending halves of steps 7 and 8, all pass; #13's hand test passed",
     "since": "2026-11-29",
     "done": "2026-12-05"
    },
    {
     "ref": "EW5",
     "what": "Say whether speakLine's voice picker (Character Voices, REDcode's Lip Sync) should offer a clone of a character's game lines again, behind the same confirm question as the studio's voice tools (removed 2026-11-21; the studio's tools ask and send since 2026-11-29). Done: the owner's yes 2026-12-04, with the rights question (their policy: we do not decide for the user whether they own the rights, since we do not know the user); built on main 06cc8c2, #13 hand test step 8 to run",
     "since": "2026-11-29",
     "done": "2026-12-04"
    },
    {
     "ref": "EW6",
     "what": "Say whether to delete four voice clones on your ElevenLabs account named after game lines (aaron_mccarlson, v_arroyo, jacob q302, aaron_waines mq306), seen by EDGEweb 2026-11-30 and made before the 2026-11-21 decision, when only the Panam clones were deleted. EDGEwave: ElevenLabs Voices Made by EDGEwave lists them with Delete. Done: the owner said delete them, 2026-12-04; the EDGEwave session deleted all four through the API (the designed judy voices kept)",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EW7",
     "what": "Say whether option A reads well for your A3 step 10 finding (two REDnode packages that read the same in Add to Project's package list). EDGEweb chose A in your place on 2026-11-30: rows that share a name show the id first (\"my-sounds · MyMod\"), unique names unchanged; built on main ee45067, A3 hand test step 13. Or B, every row shows the id first (one setting), or C, ask a name for each new package. Done: the owner, 2026-12-04: A is fine, as built",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EW8",
     "what": "Run V2 hand test step 17 (docs/testing.md), the same run as EDGEquest's in-game test 10, so one run closes both: in the F5 host on EDGEwave's main with Wwise 2023.1.14, open EDGEquest_Q2's eq_test from EDGEquest's Storyboard, then Voice Lines, and wait for the .wem count (made now, no credits); run EDGEquest's make (writes the voice-over map); in EDGEdeck rebuild or turn off edgequest-q2-quest-files (EDGEdeck #18's second copy has no map); Pack and Install, restart, play to a voiced line. Say whether it is heard, with its subtitle, and V's line in the save's V's voice. Done: the owner, 2026-12-05: the line heard in its voice, with its subtitle (with the F5 config Run EDGEwave with EDGEquest and REDcode main; the first makes ran with the installed EDGEquest 0.1.1, which writes no voice-over map); V2 done",
     "since": "2026-12-04",
     "done": "2026-12-05"
    },
    {
     "ref": "EW9",
     "what": "A3 hand test step 14's in-game part (Pick a game sound to replace…, phase PK): in the F5 host on EDGEwave's main, a scratch project's mix of your own file overriding w_melee_katana_equip; Pack and Install, restart the game, equip the katana. Say whether your file plays in place of the game's sound. The editor part ran by script as expected (EDGEweb, 2026-12-04); the steps are on the PK phase page. Done: the owner, reported 2026-12-05: their file plays in place of the katana's equip sound; PK done",
     "since": "2026-12-04",
     "done": "2026-12-05"
    },
    {
     "ref": "EW10",
     "what": "V1 hand test step 12 (docs/testing.md), your finding of 2026-12-05, fixed on main 9c3546f: reload the F5 host, open Carol's mix (or any game voice line with Speak Line takes), click the game line's lane, Re-Voice. The Line menu at the top should name the game line; Into one of your ElevenLabs voices, Re-Voice: the new track is track 1, on top and in view, with Carol's own words in that voice. Re-Voice again with the new take selected: the menu names the take; switch it to the game line. Sends game audio and spends a few credits. Done: the owner, 2026-12-05: step 12 passes",
     "since": "2026-12-05",
     "done": "2026-12-05"
    },
    {
     "ref": "EW11",
     "what": "Say yes to EDGEwave's packaged test (npm run vsix-test) before 0.4.0: it builds the .vsix from main, installs it with REDcode from the Marketplace in a clean portable VS Code and opens, renders and reaches Add to Project. Leave the PC alone for its few minutes (it drives a VS Code window). No credits, nothing published. Done: the owner, 2026-12-08, typed in EDGEweb's chat and relayed by EDGEweb: \"yes to EW11, run it tonight\"; the yes covers the test's fallback (REDcode installed by the installed VS Code's CLI). EDGEweb runs it in the nightly run of 2026-12-08",
     "since": "2026-12-08",
     "done": "2026-12-08"
    },
    {
     "ref": "EW12",
     "what": "Approve EDGEwave's new Nexus page, then 0.4.0 goes up with it. You said yes to the rewrite, and to leaving EDGEwave Voice there (2026-12-18). The draft, with the main image, the texts and every picture: https://claude.ai/artifact/HF8jR92KoJX1NL5QDhjoc1. Only you can do two things on the page: set the new main image, and delete the old screenshots from its Images tab (three show the paid service, one of them a file path with a Windows user name). Done: the owner approved the draft 2026-12-20 (\"put it on Nexus with the draft\"); 0.5.0 went up with it the same day",
     "since": "2026-12-17",
     "done": "2026-12-20"
    },
    {
     "ref": "EW13",
     "what": "On EDGEwave's Nexus page, what only you can do (you said you will update the imagery after 0.5.0): set the new main image (nexus/images/primary.png in the repo); delete the three old screenshots from the Images tab, one of which shows a Windows user name; paste the new brief overview (nexus/README.md) and EDGEwave Voice's new file description (nexus/nexus.json), since the old ones name the paid service",
     "since": "2026-12-20"
    },
    {
     "ref": "EW14",
     "what": "Look at one thing in EDGEwave's Hear tab (A4 step 1's step 3, on the Current Tests page): in the F5 window with a REDcode project open, Game Assets > Search... breathe, click a voice line row. While it plays, does its Play button show clearly that it is the one playing? Every other step of that test ran by EDGEweb's script as expected (2026-12-24, main 11c1bfa). Say yes or no; a no with what you saw. Done: the owner's \"Yes\" on EDGEweb's results page, 2026-12-25.",
     "since": "2026-12-24",
     "done": "2026-12-25"
    },
    {
     "ref": "EW15",
     "what": "Connect two assistants to EDGEwave with the new list (Connect an Assistant's steps 4 and 7, on the Current Tests page), in the F5 window (EDGEwave main c5df6a3 or later): EDGEwave: Connect an Assistant (MCP)... > Connect Claude Code (it changes your ~/.claude.json), then close Claude Desktop and Connect Claude Desktop (it writes EDGEwave's entry into claude_desktop_config.json, after keeping a copy beside it). Say whether each said connected, and whether its row says connected when you open the list again. Codex, Gemini CLI, Cursor, Windsurf and OpenCode are skipped, not tried: the owner has none of them (2026-12-30).",
     "since": "2026-12-26"
    },
    {
     "ref": "EW16",
     "what": "Sound Search's step 7 (on the Current Tests page; EDGEwave main 2b4175d or later through F5, the game running under REDnode): Game Assets > ... > Open Sound Search, search music:yes q307, pick a START cue, Play in the Game: is it heard? Its three looks were answered Yes on 2026-12-28. Done: its looks the owner's Yes (2026-12-28); step 7 passed by EDGEweb's run in the game (2026-12-29: the game posted the cue's event).",
     "since": "2026-12-28",
     "done": "2026-12-29"
    }
   ],
   "risks": [],
   "checkedBy": "EDGEwave session, 2026-12-30 (EW15 is Claude Code and Claude Desktop; the other five apps skipped, not tried). Earlier: EDGEwave session, 2026-12-30 (the smoke test passed whole on 936ecf3 by EDGEweb's run; #19 passed). Earlier: EDGEwave session, 2026-12-29 (Sound Search passed, step 7 by EDGEweb's run in the game; EW16 done; Current Tests: 1 test, 2 steps). Earlier: EDGEwave session, 2026-12-29 (#19 round 2 recorded: step 1 passed by EDGEweb's run). Earlier: EDGEwave session, 2026-12-29 (#19 prepareEvent built on 0eb4428). Earlier: EDGEwave session, 2026-12-29 (#19 warmUp built on 4b80945, its test for EDGEweb's script). Earlier: EDGEwave session, 2026-12-28 night (the filled magnifier passed by EDGEweb's run, 1cc3c89). Earlier: EDGEwave session, 2026-12-28 night (#17 and #18 written; nextRelease's gates and byRun; the filled magnifier on 1cc3c89; handoff.js de5cd5d on the Current Tests page). Earlier: EDGEwave session, 2026-12-28 (Sound Search's looks answered Yes; EW16 is step 7 alone; the Current Tests page counted: 2 tests, 3 steps; Hand to EDGEweb on the page). Earlier: EDGEwave session, 2026-12-28 (EDGEweb's run on c5df6a3 recorded: Search and Filter passed, Connect's script steps passed, Sound Search waits on the owner's looks and step 7 (EW16); five side findings fixed on 2b4175d). Earlier: EDGEwave session, 2026-12-27 (Connect an Assistant's final round on c5df6a3: five apps, step 5 by script allowed by the owner, step 7 the owner's under EW15). Earlier: EDGEwave session, 2026-12-26 (Connect an Assistant on the pattern, 8a9fd63; its test: steps 1 to 3 and 5 by script, step 4 the owner's, EW15). Earlier: EDGEwave session, 2026-12-25 (EW14 answered \"Yes\": A4 step 1 passed; the filled funnel and folded-stays-folded built on f06fdf9, two Search and Filter steps to run). Earlier: EDGEwave session, 2026-12-24 (the nightly run's last results recorded: A4 step 1 round 2 as expected, its Look as EW14; Sound Search round 1, its fixes on 5a1f392). Earlier: EDGEwave session, 2026-12-24 (A4 step 2 built, c140704: Sound Search and sound_search; its hand test added). Earlier: EDGEwave session, 2026-12-24 (EDGEweb's nightly run recorded: Search and Filter passed, all 9 steps; A4 step 1 partly run, steps 3 and 4 fixed on 11c1bfa; EDGEkit's header book only in the copy for EDGEkit, 267e3f1). Earlier: EDGEwave session, 2026-12-23 (one Clear button with one icon, c3f064a; Clear Recent's icon changed; the Current Tests page updated). Earlier: EDGEwave session, 2026-12-22 (EDGEwave's Current Tests page made: A4 step 1 and Search and Filter, for the owner while the nightly run is paused). Earlier: EDGEwave session, 2026-12-22 (A4's plan agreed with the owner; step 1 built; REDbridge #33 filed; the two rules in CLAUDE.md at the owner's yes). Earlier: EDGEwave session, 2026-12-22 (the top header's wiki book built for EDGEkit). Earlier: EDGEwave session, 2026-12-21 (open folders kept across a filter or search, EDGEfx's finding; the smoke passed). Earlier: EDGEwave session, 2026-12-21 (EDGEweb's run of Search and Filter recorded, two findings fixed on 07556d0; the smoke passed whole there). Earlier: EDGEwave session, 2026-12-21 (Search and Filter built at the owner's word relayed by EDGEweb, main 671d164). Earlier: EDGEwave session, 2026-12-20 (0.5.0 released with its Nexus page, run 50634701446; EW12 done, EW13 added). Earlier: EDGEwave session, 2026-12-20 (the smoke test passed whole, so 0.5.0 waits on the packaged test and the owner's go). Earlier: EDGEwave session, 2026-12-20 (#16's hand test passed by EDGEweb's script; button states and the Desk's menu built). Earlier: EDGEwave session, 2026-12-18 (#16, #17 and #18 built at the owner's go; EW12: the owner's yes to the rewrite, the draft to approve). Earlier: (0.4.0 released at the owner's go, run 50416091744: the packaged test and the smoke passed on it first; #5, #10 and #13 closed; Nexus waits on EW12). Earlier: EDGEwave session, 2026-12-17 (the packaged test passed 2026-12-08, so 0.4.0 waits only on the owner's go; the Nexus hold is over, but the Nexus texts name ElevenLabs and need a rewrite, EW12. Earlier, 2026-12-08: the owner's yes to EW11, relayed by EDGEweb: the packaged test runs in tonight's nightly run, EDGEweb, on main as it is then; its gate stays open until it passes. Earlier the same day: release gates: 0.4.0 is gated on the packaged test, which waited on the owner's yes, EW11; then the owner's go; Nexus after the hold, ER2. Earlier the same day: Desk, Project and Library step 17 as expected by script, EDGEweb on 4fdcde3, so the test is passed again. Earlier, 2026-12-07: the Project view convention: Reveal in File Explorer on named sounds, fbaa0fd; step 17 added. Earlier, 2026-12-06:the smoke passed on 551494a, EDGEweb, after a fix to its own sideways drag; Voice Lines' .wem line counts the panel's lines and the quest's, 551494a, as expected by script; #15 closed, the Nexus descriptions shortened, f41a177; #5, #10 and #13 close with the next release, the owner's word. Earlier, 2026-12-05: the owner closed EW9: A3 step 14 passed in the game, so PK is done; every EDGEwave owner item is done. The owner closed EW8: V2 step 17 passed, a voiced line heard in the game with its subtitle, so V2 is done. The owner closed EW4 and EW10: #13's hand test passed, every step, so #13 is done; V1 step 12 passed. The owner's Re-Voice finding fixed on main 9c3546f: a Line menu naming the line sent, new tracks on top. The owner closed EW3: the vscode: handler names their own VS Code. Earlier, 2026-12-04:EDGEquest's voice-over map writer built, 776324f, so V2 step 17 is the owner's, EW8, the same run as EDGEquest's test 10. Earlier: the owner closed EW1, EW2, EW5, EW6 and EW7: Pick a game sound to replace built, e64e68a; requests REDcode #45, EDGEdeck #17, EDGEmat #21 filed; the clone from game lines back behind the rights question, 06cc8c2; the four game-line clones deleted; A kept. Open: EW3 (only the check, which names the owner's VS Code again) and EW4. The smoke passed on f353c55 with its new step (EDGEweb); A3 step 14's editor part as expected, its in-game part and #13 step 8 for the owner)",
   "currentTests": "https://claude.ai/artifact/9znyxvmjE5kF5Jzfwv7mHJ#edgewave",
   "currentTestCount": {
    "tests": 1,
    "steps": 2,
    "refs": [
     "EW15"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEmat",
   "code": "EM",
   "ownerSeq": 21,
   "currentTests": "https://claude.ai/artifact/2BK6w824fva8D1Hf4NKwVY#edgemat",
   "group": "Specialist toolkits",
   "role": "Material editor: read, edit, generate and apply game materials, and the Wardrobe Designer app",
   "stage": "released",
   "version": "0.5.0",
   "lastTag": "v0.5.0",
   "lastTagDate": "2026-12-20",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 75,
   "sessions": [
    "EDGEmat"
   ],
   "wiki": "wiki/edgemat/",
   "plan": {
    "name": "Phases M0 to M7, Wardrobe Designer W0 to W3",
    "source": "docs/design.md, docs/progress.md",
    "phases": [
     {
      "id": "M0",
      "title": "Spec",
      "status": "done"
     },
     {
      "id": "M1",
      "title": "Library (Game Materials)",
      "status": "done"
     },
     {
      "id": "M2",
      "title": "Read",
      "status": "done"
     },
     {
      "id": "M3",
      "title": "Edit",
      "status": "done"
     },
     {
      "id": "M4",
      "title": "Make: materials for new meshes (Compose a Material released in 0.5.0; the Looks editor on main since 2026-12-21; Match a picture agreed, T1 and T2 built 2026-12-22)",
      "status": "in progress"
     },
     {
      "id": "M5",
      "title": "Preview: the bake",
      "status": "in progress"
     },
     {
      "id": "M6",
      "title": "Beyond mlsetup (first step, New colors, released in 0.5.0)",
      "status": "in progress"
     },
     {
      "id": "M7",
      "title": "Ship (parts done early: stores, npm, Nexus page; its own criterion not started)",
      "status": "planned"
     },
     {
      "id": "W0",
      "title": "Wardrobe Designer: checks",
      "status": "done"
     },
     {
      "id": "W1",
      "title": "Wardrobe Designer: restyle by words",
      "status": "done"
     },
     {
      "id": "W2",
      "title": "Wardrobe Designer: patterns (first slice; pattern masks later)",
      "status": "done"
     },
     {
      "id": "W3",
      "title": "Wardrobe Designer: reshape",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.6.0",
    "needs": [
     "REDcode's release with #57, Connect an Assistant's CA4 (EM21) and Match a Picture reads a sign (EM22) by the owner, and the owner's go; every other test has passed",
     "Separately, Wardrobe Designer 0.1.0, its own release: fixes built, Reshape and keys rerun, install test, three Nexus screenshots"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Actions on a part in the 3D view (AP1 to AP7, EDGEweb's script)",
      "refs": [],
      "done": "2026-12-24"
     },
     {
      "what": "Another tool's setup (OS1 to OS8, EDGEweb's script)",
      "refs": [],
      "done": "2026-12-24"
     },
     {
      "what": "Remove closes REDcode's tab (RT1 to RT3, EDGEweb's script)",
      "refs": [],
      "done": "2026-12-24"
     },
     {
      "what": "Search and Filter's SF9 on the Desk and SF11 to SF13 (EDGEweb's script, the next nightly run)",
      "refs": [],
      "done": "2026-12-26"
     },
     {
      "what": "Wiki buttons' WB6, its plain VS Code half (passed in EDGEkit 2026-12-24)",
      "refs": [],
      "done": "2026-12-26"
     },
     {
      "what": "Match a Picture by the owner (MO1 to MO7)",
      "refs": [
       "EM19"
      ],
      "done": "2026-12-23"
     },
     {
      "what": "View in Shadow Box (VB1 to VB5)",
      "refs": [
       "EM20"
      ],
      "done": "2026-12-23"
     },
     {
      "what": "Match a Picture (MP1 to MP12)",
      "refs": [],
      "done": "2026-12-24"
     },
     {
      "what": "Looks in the game (LG1 to LG3, with the owner)",
      "refs": [],
      "done": "2026-12-23"
     },
     {
      "what": "Connect an Assistant's list on the owner's PC (CA4)",
      "refs": [
       "EM21"
      ]
     },
     {
      "what": "Match a Picture reads a sign (MS1 to MS4)",
      "refs": [
       "EM22"
      ]
     },
     {
      "what": "REDcode's release with #57 (part actions in its 3D view, built on its main)",
      "refs": []
     },
     {
      "what": "The owner's go in EDGEmat's chat",
      "refs": [],
      "go": true
     }
    ],
    "byRun": [
     "Two renders at once, passed by EDGEweb's run on 2026-12-28 (EDGEmat main 08f2a1e)",
     "An edit during a save (#35), passed by EDGEweb's runs on 2026-12-28 and 2026-12-30 (EDGEmat main e1e5afa)",
     "Actions on a part in the 3D view, AP1 to AP7, passed by EDGEweb's run on 2026-12-24 (EDGEmat main 70315bb)",
     "Another tool's setup, OS1 to OS8, passed by EDGEweb's run on 2026-12-24 (EDGEmat main 70315bb)",
     "Remove closes REDcode's tab, RT1 to RT3, passed by EDGEweb's run on 2026-12-24 (EDGEmat main 70315bb)",
     "Match a Picture, MP1 to MP11, passed by EDGEweb's run on 2026-12-24 (EDGEmat main 70315bb)",
     "Search and Filter, SF1, SF3, SF7, SF8 and SF10, passed by EDGEweb's runs on 2026-12-21 and 2026-12-24",
     "The Looks editor, LK1 to LK12, passed by EDGEweb's runs on 2026-12-21 (its looks the owner's)"
    ],
    "gatesBy": "EDGEmat session, 2026-12-20 (0.5.0 released; the next release begins with the Looks editor; version unverified)"
   },
   "handTests": [
    {
     "name": "Connect an Assistant's list (CA1 to CA6)",
     "waits": "owner",
     "ref": "EM21",
     "steps": 5,
     "status": "partly run",
     "ranBy": "EDGEmat session, by script",
     "note": "CA1 to CA3 as expected 2026-12-26, and CA5 and CA6 (the five apps, the key question) 2026-12-27, with a scratch home folder (9ec1c08); CA4 is the owner's, since it reads and writes their real assistant settings. 2026-12-30: CA4 is five steps, for Claude Code and Claude Desktop; Codex, Gemini CLI, Cursor, Windsurf and OpenCode are skipped, not tried (the owner has none of them)"
    },
    {
     "name": "Match a Picture reads a sign (MS1 to MS4)",
     "waits": "owner",
     "ref": "EM22",
     "steps": 4,
     "status": "not run",
     "note": "Thin lettering, asked for by the owner. As expected through the core on 2026-12-30"
    },
    {
     "name": "An edit during a save",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb and EDGEmat sessions, by script, 2026-12-30",
     "note": "#35. All 5 steps: 1 to 3 (2026-12-28, 5d1f452) and 5 (2026-12-30, e1e5afa, a surface with 906 colors) by EDGEweb's runs, 4 (the page keeps its place) by the EDGEmat session's script 2026-12-28"
    },
    {
     "name": "Two renders at once",
     "steps": 1,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-28",
     "note": "On EDGEmat main 08f2a1e in REDcode's 3D view: looks changed while others were being drawn, every material kept, no temp file left"
    },
    {
     "name": "Buttons and the Desk's menu",
     "ranBy": "EDGEweb session, by script, 2026-12-20",
     "steps": 5,
     "status": "passed",
     "note": "Passed 2026-12-20, all 5 steps. The owner's two asks of 2026-12-19, built the same day (main 1d1c218; VSIX dist/edgemat-main-1d1c218.vsix): Connect an Assistant (MCP)... in the Desk's ... menu as well as Game Materials', and EDGEfx's shared button states (media/buttons.css as it is) with the 0.1 s flash on each click, on the setup editor, the surface page, New Material and the hair tuning panel. BT1 to BT5 for EDGEweb's script. The states and the flash passed in headless Chrome with each page's styles."
    },
    {
     "name": "Match a picture in the game",
     "steps": 1,
     "status": "passed",
     "ranBy": "EDGEmat session (Claude), in the owner's game through the Shadow Box, 2026-12-22",
     "note": "A picture as a plain texture beside the material Match a Picture built from it, on two of the game's dumpsters. After fixes for unwanted studs, a part's size and fine wear, and with rust named for the brown: the same paint, rust, pale wear and dark metal in the same places, 0.024 from the picture. Main 95af0de. Project EDGEmat_GameBuildCheck; its archive was taken out of the game 2026-12-22."
    },
    {
     "name": "Metal and bumps in the game",
     "steps": 2,
     "status": "passed",
     "ranBy": "EDGEmat session (Claude), in the owner's game through Shadow Box 0.1.9, 2026-12-22",
     "note": "Floor panels as for color and shine: the game's surface matches the bake's reading of metal (In then Out) and of a bump preset (it multiplies the slopes), not the other reading. Main 1415ef8. Project EDGEmat_MetalBumpsCheck; its archive was taken out of the game 2026-12-22."
    },
    {
     "name": "Shine in the game",
     "steps": 3,
     "status": "passed",
     "ranBy": "EDGEmat session (Claude), in the owner's game through Shadow Box 0.1.9, 2026-12-22",
     "note": "Three floor panels: polished ebony (its In preset makes its roughness map glossy) between plain panels at the bake's reading (In then Out, 0.09) and with In ignored (0.52), each shown alone in the middle under one lamp. Corners away from the highlight: A 100 to 128, B 85 to 109, C 214 to 226; A and B a tight highlight. The bake's roughness order matches the game. Project EDGEmat_ShineCheck; its archive was taken out of the game 2026-12-22."
    },
    {
     "name": "Color check",
     "steps": 3,
     "status": "passed",
     "ranBy": "EDGEmat session (Claude), in the owner's game through REDnode's Shadow Box, 2026-12-22",
     "note": "Three floor panels under one lamp: a surface preset between a plain grey at the bake's prediction (135) and one at the swatch's (62). Overhead lamp: preset 214, bake's grey 212, swatch's 121. The bake's color math is right; the swatches show presets too dark (a fix for the owner to decide). Project EDGEmat_ColorCheck; its archive was taken out of the game 2026-12-22."
    },
    {
     "name": "View in Shadow Box",
     "steps": 5,
     "status": "passed",
     "ranBy": "The owner, 2026-12-23",
     "ref": "EM20",
     "note": "Passed, all 5. Found beside it: a surface page's swatches slid over the preview in a narrow tab, fixed the same day (npm run width-check passed). Built 2026-12-23 at the owner's ask: a surface's page on a cube in the game's Shadow Box, a mesh or look on the Desk as itself, a setup's tab as its mesh with unsaved edits. npm run cube-check passed (7 steps); a surface, the dumpster and a vest seen in the owner's game through mat_preview."
    },
    {
     "name": "Match a Picture by the owner",
     "steps": 7,
     "status": "passed",
     "ranBy": "The owner, in the F5 window, 2026-12-23",
     "note": "Added 2026-12-23: the owner has not tried the feature in EDGEmat yet. EDGEfab's Match Materials tests run the same engine, not these lists."
    },
    {
     "name": "Match a Picture",
     "steps": 12,
     "ranBy": "EDGEweb and EDGEmat sessions, by script, 2026-12-26",
     "status": "passed",
     "note": "Passed 2026-12-26, all 12 steps: MP12 by the EDGEmat session's script on c3eef9a and again on 5d06678, after two small faults it found were fixed (unused surface copies left in the project; the list's wording). MP12 (new 2026-12-25, #31, main c54493d) is still to run by EDGEweb's script: Match a Picture... on a part with its own normal map, so a flat part gets a flat surface; the match and build checks pass. MP1 to MP11: 2026-12-24 on main 70315bb beside REDcode main fd9f324: as expected; MP8 and MP11 were wrong as written and are reworded; MP7's look is the owner's yes to MO7 the day before. MP8 to MP11 added 2026-12-22 for T2 (main 88c9c6c): Match a Picture... on a part builds its layered material from a picture (mat_match_build); node scripts/build-check.mjs passed (the dumpster's own material rebuilt from its bake, 0.045 from the picture). Swatches show presets as the game draws them since e2601fa (the color check). Built 2026-12-22 at the owner's go (main 70b15b5, VSIX dist/edgemat-main-70b15b5.vsix): design \"Match a picture\", T1 Suggest. Match a Picture... (Game Materials' ... menu, a picture's right-click in the Explorer) and MCP mat_match split a picture of a texture into its main colors and rank the game surfaces for each by color, look and shine, with a small picture of each. MP1 to MP6 for EDGEweb's script (run npm run match-check first for its pictures); MP7 a look for the owner. npm run match-check passed, all 18 checks. EDGEweb's nightly run is paused by the owner."
    },
    {
     "name": "Another tool's setup",
     "steps": 8,
     "ranBy": "EDGEweb session, by script, 2026-12-24",
     "status": "passed",
     "note": "2026-12-24 on main 70315bb beside REDcode main fd9f324: all 8 steps as expected. Built 2026-12-24 (#30, from EDGEfab; main 70315bb, VSIX dist/edgemat-main-70315bb.vsix): a setup another tool opens says whose material it is and what saving does, with Save in place of Save to Project, from a small file beside it. Unit tests and the page's width check pass."
    },
    {
     "name": "Remove closes REDcode's tab",
     "steps": 3,
     "ranBy": "EDGEweb session, by script, 2026-12-24",
     "status": "passed",
     "note": "2026-12-24 on main 70315bb beside REDcode main fd9f324: all 3 steps as expected. Built 2026-12-21; its own steps written 2026-12-24 for the nightly run."
    },
    {
     "name": "Actions on a part in the 3D view",
     "steps": 7,
     "ranBy": "EDGEweb session, by script, 2026-12-24",
     "status": "passed",
     "note": "2026-12-24 on main 70315bb beside REDcode main fd9f324: all 7 steps as expected. Built 2026-12-21 at the owner's go (main ea5a2ab, VSIX dist/edgemat-main-ea5a2ab.vsix): a right-click on a part in REDcode's 3D view of a mesh on the Desk or in a project offers Use a Game Surface, Use a Game Material, Compose a Material, Edit Looks and More for This Part, through REDcode #57's part actions (on REDcode's main 07a504b or later, not released). An older REDcode has no menu and works as before. AP1 to AP7 for EDGEweb's script; typecheck and unit tests pass."
    },
    {
     "name": "Search and Filter",
     "steps": 14,
     "ranBy": "EDGEweb and EDGEmat sessions, by script, 2026-12-26",
     "status": "passed",
     "note": "SF14 (the filled magnifier) as expected 2026-12-28 by the EDGEmat session's script (62ca9a8). Passed 2026-12-26, all 13 steps: SF2, SF4 to SF6, SF9, SF11 to SF13 by the EDGEmat session's script in plain VS Code on main c3eef9a. 2026-12-26, main c3eef9a: the view called Find is now Game Items, and the full search and filter stand on a line above the rows (SF13; SF2, SF4 to SF6 reworded); a new filter opens a folded line it finds something inside (SF12). 2026-12-25, main 6f76861: the owner's two rules for every tool: the funnel filled while a filter is on (SF11), a line folded under a filter stays folded (SF12); unit tests pass, both to run with SF9. 2026-12-24 on main 70315bb beside REDcode main fd9f324: all as expected but SF9 on the Desk (a line put there in this session forgot it was folded); fixed on main af55398, that step to run again. 2026-12-23: one Clear button (the owner's rule): SF2, SF4 and SF5 reworded and SF10 added, to run; the unit test of the menus passes. 2026-12-21: SF9 added from EDGEfx's finding (VS Code forgets a folder's open or closed state once a filter hid it; each view now keeps it itself, main 24043ac), for EDGEweb's script; SF1 to SF8 passed. Passed 2026-12-21: EDGEweb's rerun on f64fbe2 ran SF4 and SF5 as reworded (a mesh search, as the game had no TweakDB that night) and SF3's message, all as expected. 2026-12-21, EDGEweb by script on 065a895: SF1 to SF3 and SF6 to SF8 as expected; SF4 and SF5 not run (no TweakDB that night); two faults found, fixed on main f64fbe2 (VSIX dist/edgemat-main-f64fbe2.vsix): SF4 and SF5 to run there. The owner's rule for every EDGE tool's side bar views (2026-12-20), built the same night on main 065a895 (VSIX dist/edgemat-main-065a895.vsix), not released: Find's button is Search..., a Filter (the funnel) on the Desk, Project, Game Materials and Find's hits, matching a line's name or path down to the looks and materials whose words are known; the header names both, each with its Clear. SF1 to SF8 for EDGEweb's script. The filter's unit tests pass; the smoke test could not run (the game folder lost its r6 folder tonight, not by EDGEmat). Open for the owner: the Find view keeps its name."
    },
    {
     "name": "The Looks editor",
     "ranBy": "EDGEweb session, by script, 2026-12-21",
     "steps": 12,
     "status": "passed",
     "note": "The owner's Yes to LK6's and LK7's looks, 2026-12-26. Passed 2026-12-21: LK1 whole on main 9b5efca beside REDcode main, after every other step in the earlier runs. 2026-12-21, the rerun beside REDcode main 87b912b on looks bd5ad79: every step as expected but LK1's first half (Find), which needed main's Search; the branch merged into main 9b5efca (VSIX dist/edgemat-main-9b5efca.vsix), where LK1's first half runs once more. LK6 and LK7's looks are on EDGEweb's page for the owner. 2026-12-21, EDGEweb by script on 765ffb4 beside REDcode 0.10.13: LK2 to LK5, LK8 to LK10, LK12 as expected; LK11 and LK12's faults fixed on looks bd5ad79 (VSIX dist/edgemat-looks-bd5ad79.vsix); LK6 and LK7's 3D halves need REDcode 0.10.18 or later (main); LK1's Find half and LK11 to run again there. Built 2026-12-20 on the branch looks (765ffb4; VSIX dist/edgemat-looks-765ffb4.vsix), for the release after 0.5.0, so not a 0.5.0 gate: one tab for a mesh's looks (new look, a part changed in one look or in every look that wears it, hide, undo), Edit Looks on the Desk and in the Project view, mat_looks. LK1 to LK12 for EDGEweb's script. The looks check passed outside VS Code, and the page was pressed through in headless Chrome."
    },
    {
     "name": "Looks in the game",
     "steps": 3,
     "status": "passed",
     "ranBy": "The owner, with the EDGEmat session, 2026-12-23",
     "note": "Yes to all three looks. Two came out in other colors than the test said, since the project was made with the old swatches; the game matches the fixed ones. Before: The branch looks, after 0.5.0, so not a 0.5.0 gate: does the game draw an added look, a look's own layers recolored, and a hidden part? Project EDGEmat_LooksCheck, built and packed; it waits for a sitting in the owner's game with the EDGEmat session (LG1 to LG3), which can share the one that measures composed dirt."
    },
    {
     "name": "EDGEmat on Linux",
     "steps": 6,
     "status": "not run",
     "waits": "other",
     "note": "#27, first stage, built 2026-12-18, on main since 0.4.0: REDbridge found as REDbridge, the game in a Flatpak or native Steam library, game paths written into real folders, a linux-x64 VSIX in the release workflow's artifact only. Waits on REDbridge's Linux build (its linux-native branch) and a build-only run on main, then the owner's Linux laptop (L1 to L6, for EDGEkit #11). Not built: the Proton-prefix stage."
    },
    {
     "name": "Composed wear in the game",
     "ranBy": "the owner and the EDGEmat session, in the game, 2026-12-18",
     "steps": 4,
     "status": "passed",
     "note": "Built 2026-12-18 on the branch next (after 0.4.0; not a 0.4.0 gate): does the game place a layer by its microblend when its mask is one flat value, as Compose a material relies on? Project EDGEmat_ComposeCheck, built and packed: the air conditioner at a path of its own with the look beige_weathered (beige paint, a new color; light rust; dirt patches). CW1 install it (the owner's yes), CW2 the EDGEmat session spawns it beside the game's through REDnode, CW3 the owner's look, CW4 compared with REDcode's 3D view. It answers New colors in the game too. Passed 2026-12-18: the owner's yes on CW3 (beige paint with rust specks and dirt, placed by microblends with no painted mask). Seen: the dirt lighter in the game than in the bake, to measure."
    },
    {
     "name": "Compose a Material on the Desk",
     "ranBy": "EDGEweb session, by script, 2026-12-20",
     "steps": 8,
     "status": "passed",
     "note": "Passed 2026-12-20: CM1 to CM6 on main 801c5d3 (the rerun after the fix), CM7 and CM8 on 1d1c218. 2026-12-20: CM1 to CM3, CM7 and CM8 as expected; CM4 failed (a picture's path past 259 characters, REDbridge #31). Fixed on main 801c5d3; CM4 to CM6 to run again with VSIX dist/edgemat-main-801c5d3.vsix. Built 2026-12-18 on the branch next (e2b00a3; VSIX dist/edgemat-next-e2b00a3.vsix; after 0.4.0): Compose a Material... on a part on the Desk, plain pickers for a base and layers with coverage words. CM1 to CM6 on the air conditioner, for EDGEweb's script. The compose check passed outside the game; mat_compose is the MCP side. Steps reworded 2026-12-19 and CM7, CM8 added (Compose on the part itself, New Color in Use a Game Surface): run it on main d079454, VSIX dist/edgemat-main-d079454.vsix."
    },
    {
     "name": "New colors in the game",
     "ranBy": "the owner and the EDGEmat session, in the game, 2026-12-18",
     "steps": 4,
     "status": "passed",
     "note": "Built 2026-12-18 on the branch next (after 0.4.0; not a 0.4.0 gate): does the game read a surface (.mltemplate) copied into a mod with a color added? Project EDGEmat_NewColorCheck, built and packed: the dumpster at a path of its own (edgemat\\tests\\newcolor\\dumpster_beige.mesh) with its green paint as beige, nothing of the game's replaced. NG1 install it (the owner's yes), NG2 the EDGEmat session spawns it beside a game dumpster through REDnode, NG3 the owner's look (beige, not white, with the same rust and graffiti?), NG4 compared with REDcode's 3D view. Passed 2026-12-18: the owner's yes on NG3 (the dumpster beige beside the game's green one): the game reads a mod's copied surface with its new color."
    },
    {
     "name": "New Color in the setup editor",
     "ranBy": "EDGEweb session, by script, 2026-12-20",
     "steps": 7,
     "status": "passed",
     "note": "Passed 2026-12-20, all 7 steps on main 801c5d3 (the rerun after the fix). 2026-12-20: NC1 to NC3 and NC7 as expected; NC4 and NC5's 3D view stayed green (the view followed the other tab on the same setup) and NC6 logged a wrong line. Fixed on main 801c5d3; NC4 to NC6 to run again with VSIX dist/edgemat-main-801c5d3.vsix. Built 2026-12-18 on the branch next (1c535eb; after 0.4.0, not a 0.4.0 gate): New Color... beside a layer's swatches adds a color the surface lacks to a copy of the surface in the Desk entry or project. NC1 to NC7 on the dumpster's painted iron with beige, for EDGEweb's script (Ctrl+F5, Run EDGEmat with REDcode main, on next). The new color check passed outside the game."
    },
    {
     "name": "The dumpster beside the game again",
     "ranBy": "EDGEweb session, by script, 2026-12-20; DB3 the owner, 2026-12-20",
     "steps": 3,
     "status": "passed",
     "note": "Passed 2026-12-20: DB3, the owner: the rust looks very similar and convincing (the two pictures show different sides). 2026-12-20: DB1 and DB2 as expected; DB3, the owner's look, is left, its pictures taken. #29, built 2026-12-18 on the branch next (ca9e0de, 512bc1c; after 0.4.0): the graffiti's edges smooth (DB2) and all three hinges yellow (DB1; the live shader's masks now repeat past the UV square, where half the dumpster's surface is), for EDGEweb's script; DB3 is a Look for the owner beside their game picture of 2026-12-17 (is the rust the size it is in the game?)."
    },
    {
     "name": "Mesh decals in the 3D view",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-09; DC4 the owner, 2026-12-17",
     "note": "REDcode's DC1 to DC4 with EDGEmat fad6c3e (REDcode 4ffac3e): DC1 and DC2 as expected on the dumpster (appearance_4: graffiti, tag, stencil and small text as shapes over the metal, NOTICE solid, no rectangles, no flicker); DC3 as expected on a game decal on an EDGEfab prop; a picture's decal covered by the decal view check, step 5 (6b07002). Left: DC4, the owner's look (EM13). DC4 passed 2026-12-17, the owner in REDcode's chat, on one dumpster in both: the graffiti matches the game. Small differences: #29, after 0.4.0."
    },
    {
     "name": "Clear coat in the 3D view",
     "steps": 3,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-08 night; CC3 the owner, 2026-12-17",
     "note": "REDcode's CC1 to CC3 with EDGEmat's build, on the Quadra Turbo-R's body. CC1 (55c0714): the coat sent and drawn on the paint only; CC2 as reworded (the parked proxy in ep1\\exterior_-54_6_0_0, #362) passed on c727342 (REDcode 8409a4f): its own paint, no glow, no coat. CC1: the owner's yes on the pictures, 2026-12-09 (a look in the editor kept for later, EM14, not a gate). Left: CC3, the owner's side-by-side with the game once it runs on 2.51 (EM13; REDcode's GS1 to GS7, its docs/testing.md, ae75722). Coat check (6 steps) passed. CC3 passed 2026-12-17, the owner in REDcode's chat, on the Type-66 Avenger beside their game: the paint matches probably good enough for now; then they set its finish in REDcode (PF5)."
    },
    {
     "name": "The menu on a plain part",
     "steps": 7,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-16 night",
     "note": "Built 2026-12-16 (0f4fabf; VSIX dist/edgemat-main-0f4fabf.vsix), the owner's ask, for 0.4.0: a click on a material with no layers opens a menu of what can go on it, since it has no setup to open. Editor only, no game, no key (docs/testing.md, PM1 to PM7). Passed by EDGEweb's script, all 7 steps; wording made clearer after it (d92d977)."
    },
    {
     "name": "Eyes in the 3D view",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-11 night; EV4 the owner, 2026-12-16",
     "note": "Added 2026-12-11 (b9514c8; VSIX dist/edgemat-main-b9514c8.vsix, which has skin and the wiki buttons too), M5 step 4, eyes: the iris colored from its gradient, the wet shadow shell a decal instead of a plain cover. EV1 to EV3 in the editor for EDGEweb's script (Takemura's eyes, he_001_ma_a__takemura.mesh); EV4 the owner's look beside the game. The eye view check (3 steps) passed. EDGEweb's script on b9514c8: EV1 to EV3 as expected (EV1 reworded: the red eyeball is the eye texture's outer part, hidden in the game by the socket; the lashes specks without lids). Left: EV4 (EM13). EV4 failed on the owner's look, 2026-12-15: a brown iris where the game shows a large black center in a white ring; fixed in a7c9ee2 (the iris at the game's size, measured in the game). EDGEweb's rerun that night: EV1 to EV3 as expected. EV4 passed 2026-12-16: the owner's yes on EDGEweb's results page."
    },
    {
     "name": "Skin in the 3D view",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-11 and 2026-12-12 nights; SK4 the owner, 2026-12-15",
     "note": "Added 2026-12-11 (0393600; VSIX dist/edgemat-main-dc0b0d1.vsix has it too), M5 step 4, skin tones: a head's skin-tone looks each in their own tone (TintColor at TintScale through TintColorMask; unverified). SK1 to SK3 in the editor for EDGEweb's script (Takemura's head, h0_001_ma_a__takemura.mesh, looks 01_ca_pale, 06_bl_dark, 03_ca_senna); SK4 the owner's look beside the game. The skin view check (3 steps) passed. EDGEweb's script on b9514c8: SK1 and SK3 as expected, SK2 failed (senna paler than pale), fixed 2026-12-12 with a multiply (093232b); SK2's rerun on 093232b (REDcode 957102f) as expected, senna between pale and dark (forehead luminance 165, 133, 51). SK4: the owner, 2026-12-15, beside Takemura in the game: the tone matches; waxy in REDcode (the light through skin is not drawn, M5 step 3)."
    },
    {
     "name": "Wiki buttons",
     "steps": 6,
     "ranBy": "EDGEweb and EDGEmat sessions, by script, 2026-12-26",
     "status": "passed",
     "note": "Passed 2026-12-26, all 6 steps: WB6's plain VS Code half by the EDGEmat session's script. 2026-12-24: WB6 as expected in EDGEkit; its plain VS Code half did not run. Added 2026-12-11 (dc0b0d1; VSIX dist/edgemat-main-dc0b0d1.vsix), #26: a book button on each view and editor tab, EDGEmat: Open the Wiki. WB1 to WB5 in the editor for EDGEweb's script. npm run check:wiki passed against the live wiki. Passed by EDGEweb's script on b9514c8, all 5 steps (WB3's wording fixed since). WB6 added 2026-12-22 (204cd73; EDGEkit's idea through EDGEweb): a book in EDGEmat's top side bar header (viewContainer/title) opens the wiki's front page; it needs an EDGEkit build with viewContainer/title (EDGEkit main 6b5845e, its next release). Not run: EDGEweb's nightly run is paused by the owner."
    },
    {
     "name": "Hair in the 3D view",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-10 night; HV4 the owner, 2026-12-18",
     "note": "Added 2026-12-10 (5642c8f; VSIX dist/edgemat-main-5642c8f.vsix), M5 step 4, hair: strands colored from their hair profile and see-through, the cap a mesh decal. HV1 to HV3 in the editor for EDGEweb's script (Takemura's hair, hh_085_ma__takemura.mesh, with REDcode main 4ffac3e or later); HV4 the owner's look beside the game, later. The hair view check (4 steps) passed. EDGEweb's script on 5642c8f: HV1 to HV3 as expected (strands with gaps, the cap a decal, no flicker; the strands lighter than expected); the scalp covered the hair from the front and below, fixed on REDcode's side (#50, its main 37e5956); HV2 again on it as expected (2026-12-11: hair all round, harder strand edges from the 0.5 cut). Left: HV4 (EM13). HV4 failed on the owner's look, 2026-12-15: grey where the game shows near black; fixed in a7c9ee2 (a hair profile's short sample count, measured in the game). EDGEweb's rerun that night: HV1 to HV3 as expected, but the temples' grey runs too far back beside the owner's picture. Left: the hair check in the game (test hair in plain bands, project EDGEmat_HairCheck, built 2026-12-16), its fix, then HV4 again (EM13). 2026-12-18: the hair check (sets 1 and 2) ran in the owner's game and settled the rule: the root-to-tip gradient alone, over the whole lookup (the ID gradient does not tint hair, the sample count does not shorten it). Built on main ea0133b (hairGradientEnd removed, bakeHair without the ID multiply; the hair view check passes). HV4 is ready again: the owner's look at Takemura's hair beside the game, on dist/edgemat-main-ea0133b.vsix. Later 2026-12-18, HV4 with the owner beside the game: still not as in the game, and the gap is REDcode's hair shading (glossy, brightness following the Light control, no strand highlight or self-shadow); the owner's tuning with EDGEmat's Tune Hair Colors panel matched at one Light setting only. Asked as REDcode #56 (hair shading and a base-color-only view); HV4 waits on it unless the owner decides otherwise. Passed 2026-12-18 at the owner's word, with REDcode's hair shading gap noted (REDcode #56, ongoing): \"we can do the release and simply push the hair shader as ongoing work\"."
    },
    {
     "name": "Calibration pictures",
     "waits": "owner",
     "ref": "EM12",
     "steps": 6,
     "status": "not run",
     "ranBy": null,
     "note": "Added 2026-12-07 (7dd8dcd), M5 step 1: the owner's shot list, six in-game pictures (a white cowboy hat, the Sunny Ammo sneakers, the punk jeans; inventory preview and photo mode), for EDGEweb's Screenshot Dossier app. Not a release gate."
    },
    {
     "name": "The Project view",
     "steps": 11,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-07",
     "note": "All 11 steps as expected by script on 69c1045 (REDcode main ea60d2f, REDbridge 0.23.0, a scratch copy of EDGEmat_PropParts): the three states, Meshes 3, Setups 5, Materials 27, Mask sets 1, each kind's click, Reveal and Copy Path, the watcher (26 then 27). Built 2026-12-07 to EDGEweb's Project view convention; unit tests 5 of 5."
    },
    {
     "name": "Layers on a prop's part (#22)",
     "steps": 6,
     "status": "passed",
     "ranBy": "EDGEweb by script, 2026-12-06; step 5's look the owner, 2026-12-12",
     "note": "Built 2026-12-06 (d6acaff) for EDGEfab's FM. EDGEweb by script 2026-12-06: every step as expected, step 4 after its fix (c5c3a3c: the setup editor reads the project's own mask; rerun the same night). Step 5's look: the owner's yes on Overnight Results, 2026-12-12 (EM11). The in-game look is EDGEfab's FMa."
    },
    {
     "name": "Reveal in File Explorer (#21)",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-05",
     "note": "All 5 steps as expected by script: 1, 3, 4 and 5 on 5502d26; step 2 (an open tab's folder in a window with tabs open on 5502d26) fixed and as expected on 5d5b431 in a clean window and one with tabs open."
    },
    {
     "name": "Wardrobe Designer: window fixes (in game)",
     "waits": "owner",
     "ref": "EM8",
     "steps": 12,
     "status": "not run",
     "ranBy": null,
     "note": "Built 2026-11-27 (owner's ask): the Reshape test's other faults (window size, following V's clothes every 4 s, the larger picture in the window, the see-through lower part), Back taking a made change off V, and a progress bar while it works (owner's ask). 2026-11-28: the list follows V's clothes again after the window is closed and shown with F11, and a Refresh the list button (owner's finding, steps 10 and 11); built into the app The owner's, in the game, all 12 steps (EM8). Holds up Wardrobe Designer 0.1.0. No script can run it (the game's inventory, GPT Image and Tripo)."
    },
    {
     "name": "Wardrobe Designer: the Clothing dropdown (in game)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-27 (owner, REDnode 0.76.2, Equipment-EX 1.3.3). A Reshape tried after it found Back left a made cap on V, fixed the same day (test Wardrobe Designer: window fixes)"
    },
    {
     "name": "Messages name EDGEmat (#15)",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-11-26 to 2026-11-29",
     "note": "Steps 2 to 4 on 2026-11-26; steps 1 and 5 again on 2026-11-27 (e5ab604), as expected. #15 closed. Step 1 with Enter at once on 8a49d9f (2026-11-29): as expected; a word with no match put the no-match row above the path box, fixed 2026-11-30 (01f1eb9). For 0.4.0"
    },
    {
     "name": "Game materials on a Desk mesh",
     "steps": 12,
     "status": "passed",
     "ranBy": "script + owner, 2026-12-04",
     "note": "Steps 1 to 10 by script, all as expected: steps 3, 6 and 7 again on 9eb2f5d with REDcode main 178ca04 (the eye opens the look clicked through openMesh, REDcode #38, not released). Steps 11 and 12 are in the game, the owner's. For 0.4.0 Passed by the owner 2026-12-04 (EM6): steps 1, 2, 4 and 9 in the editor, 11 and 12 in the game."
    },
    {
     "name": "Glow and tint in the 3D view",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-22 (owner, all 4 steps). Built 2026-11-22 (owner's ask): View in 3D draws a textured material's BaseColorScale tint and its glow's color (z emissive blue is blue, the sneakers' lights amber), until REDcode draws glow"
    },
    {
     "name": "Shine in the 3D view",
     "steps": 5,
     "status": "passed",
     "ranBy": "script + owner, 2026-12-04",
     "note": "Every step as expected by script; the owner's look still to come (pictures, EM9): the car-paint front reflects with hard-edged white patches (its bake is even, metal 1, roughness 0.4: REDcode's room light mirrored through the dents; the owner judges), the sneakers' leather glossier than the canvas, the sole matte; step 4 (reworded: the canvas has no preset glossier than its texture) turns the red latex matte before a save and back, on ac48fa8. Repeated preset labels now show their range. Needs REDcode 0.10.15 or later. For 0.4.0 Passed by the owner 2026-12-04 (the look judged, EM9)."
    },
    {
     "name": "Smooth mask edges",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb (script), 2026-12-01",
     "note": "Passed by script on 99a1433, all 4 steps: smooth rounded patch edges on the white sneakers, smooth areas on the setup map, Remove's question names the unsaved setup, Cancel keeps it, Remove closes its tabs. Built 2026-12-01 from EDGEweb's run: masks a mask set keeps small, which WolvenKit's export enlarges in blocks, are enlarged smoothly (the white sneakers' stair-stepped patches, REDcode's RC17); Remove on the Desk asks about a setup's unsaved edits and closes its tab. The smoke test checks the masks. For 0.4.0 The smooth edges seen by the owner's eye 2026-12-04 (REDcode's step M6; RC17 closed)."
    },
    {
     "name": "Bumps in the 3D view",
     "steps": 5,
     "status": "passed",
     "ranBy": "script + owner, 2026-12-04",
     "note": "Every step as expected by script; the owner's look still to come (pictures, EM9): blue dots raised and red dented as in the game, folds, seams and the jacket's wrinkle creases as relief, nothing inside out; at Light 2.5x the jacket and jeans come out near white. Built 2026-12-01 (b43ec86; with microblends' own bumps e429550, dist\\edgemat-main-e429550.vsix): View in 3D sends normal maps (layered: each layer's surface normal at its Bumps preset and its microblend's at its strength, over the global normal; textured: its own), green turned up for REDcode's three.js view. On the normal check's jeans the blue rows' dots come out raised, as in the game; shine-check and the smoke test pass. Needs REDcode 0.10.15 or later. For 0.4.0 Passed by the owner 2026-12-04 (the look judged, EM9). Open question: striping on one leg at the jeans' upper leg seam (default look); the game's own normal map has the same streaks, so most likely the game's texture."
    },
    {
     "name": "Open in EDGEmat on meshes only",
     "steps": 4,
     "status": "passed",
     "ranBy": "EDGEweb (script), 2026-12-01",
     "note": "Passed by script on e429550, all 4 steps: on the jacket's .mesh and .mlsetup, not on its .ent, .mlmask or _n01.xbm. Built 2026-12-01 (99a1433, dist\\edgemat-main-99a1433.vsix): Game Assets shows Open in EDGEmat only on a .mesh, .mlsetup or .mltemplate (REDcode #15's file kinds, REDcode 0.10.5 or later). For 0.4.0"
    },
    {
     "name": "Closest colors in the setup editor",
     "steps": 6,
     "status": "passed",
     "ranBy": "EDGEweb (script), 2026-12-02",
     "note": "Passed by script on acf9690, all 6 steps: red on a road gives a note and the 24 closest greys, gray finds all 72, zzz names dark grey, grey, light grey. Built 2026-12-02 (#20, acf9690, dist\\edgemat-main-acf9690.vsix): the color filter shows a surface's closest colors when none is named so (a road's asphalt has greys only), gray finds grey, other words name the surface's colors. Editor only; for 0.4.0"
    },
    {
     "name": "Live shader in the 3D view",
     "steps": 9,
     "status": "passed",
     "ranBy": "script + owner, 2026-12-04",
     "note": "Every step as expected by script on 9f2a17c with REDcode main cdfd22e (step 6 on a second try); the owner's look still to come: sharp up close (neighbour difference 5.5 and 7.0 against the bake's 3.2 and 3.0), each number edit (tiling, color, presets, opacity) in the view in under half a second with no render, a new surface rendered again, EDGEMAT_LIVE off and broken fall back. Two faults it found, fixed 2026-12-04 (64bf5dd): the setup editor's fields lost the focus after each change, and in a narrow editor the layers scrolled over the pinned map; retests R1 and R2 as expected by script. That run found the first edits after opening rendered fully, and a setup opened from Game Assets not showing on the game mesh (REDcode's L2): both fixed 2026-12-04 (634e09b), retests R3 and R4 as expected by script too (634e09b), with REDcode's L2 and L3's edit half. Built 2026-12-03 (M5 step 2, REDcode #43). Editor only; for 0.4.0 Passed by the owner 2026-12-04 (the look judged, EM9)."
    },
    {
     "name": "Glass and glow in the 3D view",
     "steps": 5,
     "status": "passed",
     "ranBy": "script + owner, 2026-12-04",
     "note": "Every step as expected by script on e651ebc (dist\\edgemat-main-e651ebc.vsix); the owner's look still to come (pictures, EM9): the back an even pale cyan far brighter than the lit parts, dimming a fifth at Light 0.5x (Light is the view's exposure); the glass see-through; the sole strip amber. The first run (2f59e9a) found a strong glow clipped to white: fixed by capping the viewer's glow. Built 2026-12-03: a glow sent as emissive at EmissiveEV's strength, so it stays lit with the light down; glass see-through with its tint (opacity 0.3, unverified until M5's calibration). Needs REDcode 0.10.18 or later (REDcode #42); older REDcodes keep the painted glow. shine-check and the smoke test pass. Editor only; for 0.4.0. REDcode's own #42 steps (EDGEweb by script, 2026-12-03) then found neon signs on device_diode.mt glowing white: EDGEmat did not read EmissiveColor1, fixed in 13d9f07; G1, G2 and G4 rerun by script on 9f2a17c as expected (cyan, orange, yellow and blue tubes) Passed by the owner 2026-12-04 (the look judged, EM9). Found: a glow is brighter but flat, no bloom in REDcode's view (M5 step 3, the light)."
    },
    {
     "name": "Shared keys",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-22 (owner, all 7 steps) for #18 (K4d): Gemini and OpenAI from REDcode's Keys, the move, Set and Clear, the MCP server reading the store, and after Don't Allow no password box (REDcode's keys.status)"
    },
    {
     "name": "The Desk's edits in the 3D view",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-22 (owner, all 8 steps) for #17 (REDcode's sector view)"
    },
    {
     "name": "View in 3D follows a part's change",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-22 (owner, all 6 steps). Step 6 found New Material Here did not refresh the Desk's copy of the mesh; fixed the same day"
    },
    {
     "name": "The bake: color",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-18, all 4 steps"
    },
    {
     "name": "Zoom on the setup map",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-18"
    },
    {
     "name": "Bumps the right way round",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-18 on the rerun, after the fix for bumps on a garment (the first run showed none); the studs read raised in the game"
    },
    {
     "name": "Wardrobe Designer: Reshape and keys (in game)",
     "waits": "owner",
     "ref": "EM2",
     "steps": 12,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Steps 1 to 8 run 2026-11-16; 9 to 12 open; its faults fixed 2026-11-27 (test Wardrobe Designer: window fixes); reruns after it The owner's, in the game: steps 9, 10 and 12 left, in the same sitting as EM8, whose step 7 covers step 11 (EM2). Holds up Wardrobe Designer 0.1.0. No script can run it."
    },
    {
     "name": "Reshape with the game's materials (in game)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-18 (three cowboy hats): the game's own textures, bright; the band a little distorted by the fit's bend, to improve later"
    },
    {
     "name": "Game materials on a prop's parts (#12)",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-18, all 11 steps, in the game: glossy car paint at the right size, glass, blue glow. #12 closed; EDGEfab 0.1.0 waits on the EDGEmat release"
    },
    {
     "name": "Wardrobe Designer: install from the release zip",
     "waits": "other",
     "steps": 5,
     "status": "not run",
     "ranBy": null,
     "note": "Gate for Wardrobe Designer's first release Waits on EM8 and EM2 passing first: it is run on Wardrobe Designer 0.1.0's zip, built after those fixes pass, in the game by the owner. No owner item until then. Holds up Wardrobe Designer 0.1.0's release."
    },
    {
     "name": "Install of 0.3.4 from the Marketplace, and Connect an assistant",
     "steps": null,
     "status": "passed",
     "ranBy": "owner, 2026-12-04",
     "note": "Passed by the owner 2026-12-04 in a normal VS Code (EM1): 0.3.4 from the Marketplace, then Connect an assistant steps 1 to 6."
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "REDcode",
     "what": "A release with #57 (actions on a clicked part, built on its main), so EDGEmat 0.6.0's part actions reach modders",
     "ref": "REDcode #57"
    },
    {
     "who": "REDcode",
     "what": "#65: a click in the 3D view passes over a part that draws nothing there (from the run of 2026-12-24); not blocking",
     "ref": "REDcode #65"
    },
    {
     "who": "REDcode",
     "what": "#56: hair shading in the 3D view (a highlight along the strands, self-shadow) and a base-color-only view; not blocking (filed 2026-12-18)",
     "ref": "REDcode #56"
    },
    {
     "who": "REDbridge",
     "what": "#29: an .mlmask whose layers differ in size imports with a wrong layer (EDGEfab's finding on #25's keep); meanwhile every layer goes at one size",
     "ref": "REDbridge #29"
    },
    {
     "who": "EDGEkit",
     "what": "#11: its Linux test on the owner's laptop, which EDGEmat's first Linux build (#27) runs with",
     "ref": "EDGEkit #11"
    }
   ],
   "ownerActions": [
    {
     "ref": "EM21",
     "what": "Connect an Assistant on your own PC (CA4, five short steps in the F5 window, no game): Claude Code is connected by the EDGE plugin; connect Claude Desktop, then ask it for EDGEmat's tools",
     "since": "2026-12-26"
    },
    {
     "ref": "EM22",
     "what": "Match a Picture reads a sign (MS, four short steps in the same F5 window, no game): build a dumpster's body from a picture with lettering, and say whether the letters read",
     "since": "2026-12-30"
    },
    {
     "ref": "EM20",
     "what": "View in Shadow Box, VB1 to VB5, in the F5 window beside the game: a surface on a cube, the dumpster as itself from the Desk, and an unsaved edit on it",
     "since": "2026-12-23",
     "done": "2026-12-23"
    },
    {
     "ref": "EM19",
     "what": "Match a Picture by the owner, MO1 to MO7, in a normal VS Code with the test build: match a red rusty dumpster's picture, name the rust, build it, and judge the result",
     "since": "2026-12-23",
     "done": "2026-12-23"
    },
    {
     "ref": "EM18",
     "what": "Install EDGEmat 0.5.0 from the Marketplace in a normal VS Code (not the development window) and run Connect an assistant: each release's install test",
     "since": "2026-12-20",
     "done": "2026-12-22"
    },
    {
     "ref": "EM17",
     "what": "One look for 0.5.0, the dumpster's rust (DB3 in docs/testing.md), on EDGEweb's Overnight Results page beside your game picture of 2026-12-17: is the rust about the size it is in the game (small specks and scratches), not larger dark patches? Then your go for 0.5.0 in EDGEmat's chat",
     "since": "2026-12-20",
     "done": "2026-12-20"
    },
    {
     "ref": "EM16",
     "what": "Install EDGEmat 0.4.0 from the Marketplace in a normal VS Code (not the development window) and run Connect an assistant: each release's install test",
     "since": "2026-12-18",
     "done": "2026-12-19"
    },
    {
     "ref": "EM15",
     "what": "Two in-game looks for the after-0.4.0 work on the branch next, in one sitting (it can share the hair check's, EM13): New colors in the game (NG1 to NG4) and Composed wear in the game (CW1 to CW4) in docs/testing.md. Say yes to installing the projects EDGEmat_NewColorCheck and EDGEmat_ComposeCheck with the game closed (EDGEdeck); then a few minutes in the game while the EDGEmat session spawns a beige dumpster beside a green one and a beige weathered air conditioner beside the game's, through REDnode. Your looks: is the dumpster beige (not white) with the same rust and graffiti? Is the air conditioner beige paint with small rust scratches and dirt patches over about a third, like the picture in the project folder?",
     "since": "2026-12-18",
     "done": "2026-12-18"
    },
    {
     "ref": "EM14",
     "what": "Look again at CC1 in the editor yourself (your ask, 2026-12-09; GS2 in REDcode's side-by-side steps, so the same sitting as EM13): the Quadra Turbo-R body (v_sport1_quadra_turbo__ext01_body_01.mesh, look player) in REDcode's 3D view under Fixed light, turned: do the grey panels show a glossy sheen that moves as the view turns, while the gold trims and the black rubber do not? Not a gate: your yes on the pictures counts for CC1",
     "since": "2026-12-09"
    },
    {
     "ref": "EM13",
     "what": "The hair, the last look for 0.4.0 (HV4): first a few minutes in your game, on a save you can throw away, so EDGEmat can measure a test hair (project EDGEmat_HairCheck, to deploy with the game closed; your yes in EDGEmat's chat first), then its fix, then your look at Takemura's hair. Passed: skin SK4 (2026-12-15), eyes EV4 (2026-12-16), car paint CC3 and decals DC4 (2026-12-17)",
     "since": "2026-12-09",
     "done": "2026-12-18"
    },
    {
     "ref": "EM12",
     "what": "Take the six calibration pictures (docs/testing.md, \"Calibration pictures\"; in EDGEweb's Image Dossier, with the Screenshot Dossier app): the white cowboy hat (Items.Hat_02_basic_01), the Sunny Ammo sneakers (Items.CasualShoes_01_basic_01) and the punk jeans (Items.Pants_03_basic_01) on V, each in the inventory preview and in photo mode in V's apartment (depth of field off, exposure 0, no filter). For M5 step 1: EDGEmat compares them with REDcode's 3D view. Checked 2026-12-26: not taken yet. Colors, shine, metal and bumps were settled in the Shadow Box without them, 2026-12-22 and 23; what is left is brightness",
     "since": "2026-12-07"
    },
    {
     "ref": "EM11",
     "what": "Answer step 5's look in \"Layers on a prop's part\" (#22) on the Overnight Results page's Looks to judge: two pictures of the vending machine in REDcode's 3D view, weathered then default; is the body a patchwork of rust, dirt and red while every other part looks the same? The last open step for 0.4.0. Done: the owner answered Yes",
     "since": "2026-12-06",
     "done": "2026-12-12"
    },
    {
     "ref": "EM10",
     "what": "Say go in EDGEmat's chat for the 0.4.0 release, once your looks (EM13) have passed; your 2.51 hold lifted 2026-12-15, the Nexus account fixed 2026-12-10 (every test for it has passed but the hair, EM13: HV4 after the hair check; step 5 in Layers on a prop's part, EM11, passed 2026-12-12; README status and badge first; then the test build's install, the Marketplace install and Connect an assistant)",
     "since": "2026-12-04",
     "done": "2026-12-18"
    },
    {
     "ref": "EM8",
     "what": "Run the in-game test \"Wardrobe Designer: window fixes\" (docs/testing.md; a hat on V, one GPT Image change and one Make it)",
     "since": "2026-11-27"
    },
    {
     "ref": "EM1",
     "what": "Install EDGEmat 0.3.4 from the Marketplace in a normal VS Code, then Connect an assistant",
     "since": "2026-11-22",
     "done": "2026-12-04"
    },
    {
     "ref": "EM2",
     "what": "Wardrobe Designer's Reshape and keys, steps 9, 10 and 12, in the same game sitting as EM8 (EM8's step 7 covers step 11). The screen-resolution and picture-click questions are answered by EM8's steps 1 and 5; tell its session only if either fails",
     "since": "2026-11-16"
    },
    {
     "ref": "EM3",
     "what": "Done as far as the files show: EDGEmat_ReshapeGame.archive and EDGEmat_Bumps.archive are gone from the game's archive\\pc\\mod (checked 2026-12-04), and no ReshapeCheck, GlowCheck, NormalCheck or DeskParts archive is there. Left: EDGEmatA.archive (6 MB, 2026-10-22, from the laptop, not EDGEdeck's): the owner's call, with the game closed",
     "since": "2026-11-18",
     "done": "2026-12-04"
    },
    {
     "ref": "EM4",
     "what": "Narrow the Azure DevOps token and plan the move to Entra ID publishing before it expires (about February 2027)",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EM5",
     "what": "Three screenshots for Wardrobe Designer's Nexus page",
     "since": "2026-11-16"
    },
    {
     "ref": "EM9",
     "what": "Judge the look in View in 3D: shine, bumps, glass and glow, and the live shader (hand tests \"Shine in the 3D view\", \"Bumps in the 3D view\", \"Glass and glow in the 3D view\", \"Live shader in the 3D view\", docs/testing.md; each run by script, every step as expected). One editor sitting: Ctrl+F5 \"Run EDGEmat with REDcode main\" (EDGEmat 634e09b, REDcode main 0.10.19); or judge EDGEweb's pictures. Questions: the vending machine's car-paint front reads as metal paint; on the s1_055 sneakers the eyelets metal, the red leather glossier than the yellow canvas, the sole matte; folds, seams, stitching and the Arasaka jacket's creases as relief; the jacket and jeans near white at Light 2.5x too bright against the game; the machine's back an even pale cyan glow, its window see-through, the sole strip amber; with the live shader, sharp up close and edits shown at once, and its harder mask edges or the bake's softer ones closer to the game. Say whether it looks like the game",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EM6",
     "what": "\"Game materials on a Desk mesh\" (docs/testing.md): EDGEmat_DeskParts on this PC is still empty (the scripted runs used copies), so first steps 1, 2, 4 and 9 in the editor (about 5 minutes, Ctrl+F5), then 11 and 12 in the game",
     "since": "2026-11-25",
     "done": "2026-12-04"
    }
   ],
   "risks": [
    "Reshape's game materials passed in the game, but the band bends a little out of shape on the new crown (EDGEmat's fit); Tripo on the new dark background is untested",
    "The Marketplace token lasts to about February 2027, and the next renewal may need Entra ID publishing",
    "The 3D view is close but not the game's light: no bloom round a glow, exposure not yet matched to in-game pictures (M5 steps 1 and 3)"
   ],
   "checkedBy": "EDGEmat session, 2026-12-30 (EM22 added, a sign's lettering; T3's core and check project built, its game check next); EDGEmat session, 2026-12-30 (Match a Picture reads thin lettering, b2a13a5; EM21 shortened); EDGEmat session, 2026-12-30 (An edit during a save passed by EDGEweb's run; dark reds named red, 8fbaf77); EDGEmat session, 2026-12-30 (nightly check: two test rows added, shipped REDcode requests taken off, phase pages written); EDGEmat session, 2026-12-29 (a setup page's list of colors keeps its place, e1e5afa); EDGEmat session, 2026-12-28 (two renders at once passed by EDGEweb's run in REDcode's 3D view); EDGEmat session, 2026-12-28 (two renders at once no longer share a temp file, 08f2a1e); EDGEmat session, 2026-12-28 (#35 passed by EDGEweb's run; the setup page keeps its place after a save, 947edb3); EDGEmat session, 2026-12-28 (#35 and #36 fixed and closed, the filled magnifier, main 5d1f452); EDGEmat session, 2026-12-27 (Connect an Assistant's five more apps built, 9ec1c08; EM21's steps follow), EDGEmat session, 2026-12-26 (Connect an Assistant's list built, 50c7b03; EM21 asked), EDGEmat session, 2026-12-26 (SF, WB6 and MP12 passed by script), EDGEmat session, 2026-12-26 (Find is now Game Items, the state line; EM10 closed, EM12 checked), EDGEmat session, 2026-12-25 (#32: Match a picture takes the caller's regions, for EDGEfab; checked by script), EDGEmat session, 2026-12-25 (#31: a flat part stays flat), EDGEmat session, 2026-12-25 (the filled funnel, folds kept under a filter), EDGEmat session, 2026-12-24 (the nightly run recorded, SF9 fixed), EDGEmat session, 2026-12-24 (#30 built, the nightly run answered), EDGEmat session, 2026-12-23 (one Clear button), EDGEmat session, 2026-12-23 (EM20 passed, the owner), EDGEmat session, 2026-12-23 (View in Shadow Box on surfaces and meshes, EM20), EDGEmat session, 2026-12-23 (EM19 passed, the owner; View in Shadow Box built, EM20), EDGEmat session, 2026-12-23 (EM19: Match a Picture for the owner), EDGEmat session, 2026-12-23 (Looks in the game passed, the owner), EDGEmat session, 2026-12-22 (EM18 passed, the owner; the test archives taken out of the game), EDGEmat session, 2026-12-22 (metal and bumps passed in the game, 1415ef8), EDGEmat session, 2026-12-22 (Match a picture seen in the game, words for one color, wiki books in the integrated browser, 95af0de), EDGEmat session, 2026-12-22 (shine check passed in the Shadow Box, 067e3ad), EDGEmat session, 2026-12-22 (swatches fixed, e2601fa; Match a picture T2 built, 88c9c6c), EDGEmat session, 2026-12-22 (color check passed in the Shadow Box, 9e0adeb), EDGEmat session, 2026-12-22 (Match a picture agreed, T1 built, 70b15b5; test Match a Picture added), EDGEmat session, 2026-12-22 (the book in the side bar's top header, 204cd73; WB6 waits on an EDGEkit build), EDGEmat session, 2026-12-21 (actions on a part in the 3D view built on REDcode #57, ea5a2ab), EDGEmat session, 2026-12-21 (folders keep their state through a filter, SF9 added), EDGEmat session, 2026-12-21 (the Looks editor passed: LK1 on 9b5efca), EDGEmat session, 2026-12-21 (the reruns: Search and Filter passed, the Looks editor merged into main 9b5efca), EDGEmat session, 2026-12-21 (EDGEweb's run of SF and LK: faults fixed on main f64fbe2 and looks bd5ad79), EDGEmat session, 2026-12-20 (Search and Filter built on main 065a895, SF1 to SF8 for the script), EDGEmat session, 2026-12-20 (0.5.0 released at the owner's go, run 50635901205; the wiki at 0.5.0; EM18 the install test), EDGEmat session, 2026-12-20 (DB3 passed by the owner: 0.5.0 waits on the go alone), EDGEmat session, 2026-12-20 (the Looks editor built on the branch looks, 765ffb4, after 0.5.0), EDGEmat session, 2026-12-20 (the rerun on 801c5d3: New Color and Compose a Material passed; DB3 is the owner's, EM17), EDGEmat session, 2026-12-20 (EDGEweb's run of the four tests: buttons passed, two faults fixed on main 801c5d3), EDGEmat session, 2026-12-19 (the shared button states, and Connect an Assistant in the Desk's menu, main 1d1c218), EDGEmat session, 2026-12-19 (for EDGEfab's game materials: a new color with a surface, Compose on the part itself, built on main d079454), EDGEmat session, 2026-12-19 (EM16 done: the owner's install of 0.4.0 and Connect an assistant), EDGEmat session, 2026-12-18 (0.4.0 released at the owner's go, run 50414695200; HV4 passed with the hair shading gap noted, REDcode #56; next merged into main; EM16 the install test), EDGEmat session, 2026-12-18 (HV4 beside the game: the gap is REDcode's hair shading, REDcode #56; HV4 waits on it), EDGEmat session, 2026-12-18 (the hair rule settled in the game, fixed on main ea0133b; HV4 ready), EDGEmat session, 2026-12-18 (in the game with the owner: New colors and Composed wear passed, EM15 done; the hair check ran, its rule not settled, a second check next), EDGEmat session, 2026-12-18 (Linux first stage built on next, #27; test EDGEmat on Linux), EDGEmat session, 2026-12-18 (Compose a material built on next: two hand tests; EM15 covers both in-game looks), EDGEmat session, 2026-12-18 (after-0.4.0 work on the branch next: #29 fixes and New colors built; three hand tests and EM15 added; M6 in progress), EDGEmat session, 2026-12-17 (CC3 and DC4 passed, the owner in REDcode's chat; only the hair and the go are left for 0.4.0), EDGEmat session, 2026-12-17 (the menu on a plain part passed by script; CC3's pictures on the results page), EDGEmat session, 2026-12-16 (EV4 passed; the menu on a plain part and #28 built, 0f4fabf; Linux after 0.4.0), EDGEmat session, 2026-12-16 (EDGEweb's rerun of the eyes and hair; HV4 held for the hair check in the game), EDGEmat session, 2026-12-15 (the owner's looks: SK4 passed, EV4 and HV4 failed and fixed in a7c9ee2), EDGEmat session, 2026-12-15 (the owner lifted the 2.51 hold; 0.4.0 waits on EM13 and the go), EDGEmat session, 2026-12-14 (the Current Tests page made, currentTests set; anchors: #edgemat, #EM13, one per test), EDGEmat session, 2026-12-13 (Layers on a prop's part passed: the owner's yes on step 5, EM11 done), EDGEmat session, 2026-12-12 (skin SK2 passed on EDGEweb's rerun; EDGEfab's grey car explained, not EDGEmat's), EDGEmat session, 2026-12-12 (EDGEweb's runs recorded: Wiki buttons passed, skin SK2 failed and fixed in 093232b, eyes EV1 to EV3 as expected; SK4 and EV4 into EM13), EDGEmat session, 2026-12-11 (eyes built, b9514c8: M5 step 4's special materials all built; its test for a script), EDGEmat session, 2026-12-11 (skin tones built, 0393600; #26 wiki buttons built and closed, dc0b0d1; both tests for a script), EDGEmat session, 2026-12-11 (HV2 again as expected on REDcode 37e5956; REDbridge #29 filed from EDGEfab's finding, 157b058), EDGEmat session, 2026-12-11 (REDcode #50 answered: fixed on its side, nothing for EDGEmat, d81d3a1), EDGEmat session, 2026-12-11 (Hair in the 3D view partly run by EDGEweb, HV4 into EM13; REDcode #50 filed, 4631efb), EDGEmat session, 2026-12-11 (#25 layerPart keep built and closed, ee488e4, for EDGEfab's FMd; layer check step 9 passed), EDGEmat session, 2026-12-10 (hair in View in 3D built, 5642c8f, its hand test for a script; #24 annotations built and closed), EDGEmat session, 2026-12-10 (the owner: the 2.51 hold holds for EDGEmat, 1e5fc71), EDGEmat session, 2026-12-10 (the Nexus account fixed: its gate met, b956940; EM10 is the go and the 2.51 question), EDGEmat session, 2026-12-09 (CC3 and DC4 linked to REDcode's side-by-side steps GS1 to GS7, 52b22de), EDGEmat session, 2026-12-09 (the owner's yes on CC1's pictures recorded, a3a4fed; CC3 waits on a side-by-side once the game runs on 2.51; EM14 for CC1 in the editor, not a gate), EDGEmat session, 2026-12-09 (Mesh decals in the 3D view partly run by EDGEweb; decal view check step 5, 6b07002; the owner's three looks as EM13)",
   "currentTestCount": {
    "tests": 2,
    "steps": 9,
    "refs": [
     "EM21",
     "EM22"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEquest",
   "code": "EQ",
   "ownerSeq": 24,
   "currentTests": "https://claude.ai/artifact/9n5GF3pSfiatQ25ubPdfbP#edgequest",
   "group": "Specialist toolkits",
   "role": "Quest maker: reads the game's quests in plain words and makes new ones from a story file",
   "stage": "released",
   "version": "0.1.1",
   "lastTag": "v0.1.1",
   "lastTagDate": "2026-11-06",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 109,
   "sessions": [],
   "wiki": "wiki/edgequest/",
   "plan": {
    "name": "Phases Q0 to Q8, with happening steps H1 to H4",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "Q0",
      "title": "Design",
      "status": "done"
     },
     {
      "id": "Q1",
      "title": "Read",
      "status": "done"
     },
     {
      "id": "Q2",
      "title": "Write",
      "status": "in progress"
     },
     {
      "id": "Q3",
      "title": "Try it",
      "status": "planned"
     },
     {
      "id": "Q4",
      "title": "Voice, sound and world",
      "status": "in progress"
     },
     {
      "id": "Q5",
      "title": "Ship",
      "status": "in progress"
     },
     {
      "id": "Q6",
      "title": "The assistant builds it all",
      "status": "planned"
     },
     {
      "id": "Q7",
      "title": "Mods' tools",
      "status": "planned"
     },
     {
      "id": "Q8",
      "title": "Happenings",
      "status": "planned"
     },
     {
      "id": "H1",
      "title": "Happening file at a game place",
      "status": "planned"
     },
     {
      "id": "H2",
      "title": "Stage from EDGEbuilder",
      "status": "planned"
     },
     {
      "id": "H3",
      "title": "Groups and quest switches",
      "status": "planned"
     },
     {
      "id": "H4",
      "title": "Around V (arrivals, AV)",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.2.0",
    "needs": [
     "Phone calls in quests",
     "Copy Scene from a game scene into a quest"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "The owner agrees the plans for phone calls and Copy Scene (docs/design.md, Phone calls and Copy Scene) and answers their questions: a rejected or muted call, how much Copy Scene's first build cleans, the order",
      "refs": [
       "EQ15"
      ],
      "go": true,
      "done": "2026-12-16"
     },
     {
      "what": "Phone calls in quests (built 2026-12-16, 296eca4): in-game test 11 passed, by EDGEweb's run on 2026-12-29 (a call rings after the arrival, V answers, two lines and a choice; then rejected)",
      "refs": [],
      "done": "2026-12-29"
     },
     {
      "what": "Copy Scene (built 2026-12-17, 27efd27): in-game test 12 passed (a game scene copied into a quest plays from a beat with the game's own voice, on by each exit)",
      "refs": [
       "EQ21"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "The #7 hand test's last step: hear that ▶ F and ▶ M play the right take on each line (the rest passed by script 2026-12-05)",
      "refs": [
       "EQ11"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "In-game test 9: a sound step on a thing in the world (on:)",
      "refs": [
       "EQ12"
      ]
     },
     {
      "what": "EDGEwave releases its .wem step (on its main, not in 0.3.0), so the voiced lines in this release play for modders; or the owner approves a note that they need EDGEwave's next release"
     },
     {
      "what": "In-game test 10: voiced lines with the voice-over map",
      "refs": [
       "EQ13"
      ],
      "done": "2026-12-05"
     },
     {
      "what": "REDcode #12's steps 2 and 3: a step's raw link opens REDcode at that node",
      "refs": [
       "EQ14"
      ],
      "done": "2026-12-05"
     },
     {
      "what": "The Project view's hand test (7 steps, by script)",
      "done": "2026-12-08"
     },
     {
      "what": "Speaking scenes for other tools (#12, built 2026-12-12): in-game test 13 passed with REDnode's session, or they are left out of 0.2.0 (the owner, 2026-12-12: ship them in 0.2.0 if tested)",
      "refs": [
       "EQ16"
      ],
      "done": "2026-12-12"
     },
     {
      "what": "Connect an Assistant on EDGEfx's pattern (built 2026-12-30, ec44662; in 0.2.0 at the owner's word of 2026-12-19): its Claude Desktop step, run by the owner (steps 1 and 2 passed by EDGEweb's run; the other assistants' steps skipped, the owner has none of them)",
      "refs": [
       "EQ24"
      ]
     },
     {
      "what": "The owner asks for the release run when all of the above are met",
      "refs": [
       "EQ3"
      ],
      "go": true
     }
    ],
    "byRun": [
     "Open Voice Lines: passed by EDGEweb's run on 2026-12-05 (EDGEquest 6a73de6)",
     "The Project view: passed by EDGEweb's run on 2026-12-08 (EDGEquest dfec203)",
     "Phone calls on the Storyboard: passed by EDGEweb's run on 2026-12-17 (EDGEquest main 296eca4)",
     "Copy Scene in the editor: passed by EDGEweb's run on 2026-12-17 (EDGEquest main 5930347)",
     "Connect an Assistant and the button states: passed by EDGEweb's run on 2026-12-20 (EDGEquest 4f681ab)",
     "Search and Filter in the views: passed by EDGEweb's run on 2026-12-21 (EDGEquest main 5825fa8)",
     "One Clear button: passed by EDGEweb's run on 2026-12-24 (EDGEquest main 29ddf82)",
     "Folders keep their state after a filter or a search: passed by EDGEweb's run on 2026-12-24 (EDGEquest main 29ddf82)",
     "The book in the side bar's header: passed by EDGEweb's run on 2026-12-24 (EDGEquest main 29ddf82, step 4 at a565bbb)",
     "Filled icons and folded rows in the views: passed by EDGEweb's run on 2026-12-28 (EDGEquest b971bda, on main since 2026-12-29 (merge 4cd692d))",
     "The Storyboard as a graph, its beat page and the Library: every step but the owner's two looks passed by script runs on 2026-12-28 (EDGEweb's at 2df45de, 6a7cca6, b971bda and 6016a72; the session's storyboard-tab.mjs), on main since 2026-12-29 (merge 4cd692d)",
     "The #7 hand test (voice lines and sounds on the Storyboard): passed by EDGEweb's run, its last step on 2026-12-29 (EDGEquest 6016a72; the other steps 2026-12-05)",
     "In-game test 11, a phone call: passed by EDGEweb's run on 2026-12-29 (run 2, EDGEquest 71a3b7b, after the fight step's fix; the first run 2026-12-28 on 296eca4)",
     "In-game test 12, a copied game scene: passed by EDGEweb's runs on 2026-12-28 and 29 (EDGEquest 27efd27; the voice by REDnode's sound_trace)"
    ],
    "gatesBy": "EDGEquest session, 2026-12-12 (from docs/design.md's order, if agreed, and 0.1.0's rule that every test passes first; 0.2.0 is the design's name for it; #12's gate added on the owner's word of 2026-12-12)"
   },
   "handTests": [
    {
     "name": "Q1 Read, and following a game quest without raw files",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-21 to 2026-11-04"
    },
    {
     "name": "Storyboard and Step 3",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-24"
    },
    {
     "name": "Voicing a scene with sounds in it (0.1.1 fix)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-06"
    },
    {
     "name": "In-game tests 1 to 7",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "By 2026-11-03; test 7 on game 2.5"
    },
    {
     "name": "In-game test 8: kinds of choice options",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-03; its last two checks (a passed check, the other lifepath) passed 2026-12-04"
    },
    {
     "name": "Experiments X1a and X1b (prologue Trauma Team scene)",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Not built yet; holds up no release, phase or wiki claim (an experiment for Q8 Happenings, after X2). EDGEquest's session builds it only on the owner's go, and after X2 the owner's direction moved to a Trauma Team look on MaxTac's Surveyor, so no owner item",
     "waits": "nothing"
    },
    {
     "name": "#7 hand test: take play buttons, tags in the line, a sound's on box, the picker's note",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-05 (EDGEweb's session): all 5 steps as expected, step 1 by page state only; step 5 again after the on box fixes (1d87a3e), as expected; lowercase v counts as V since 56ba1c6. Left for the owner: hear step 1. Hearing is the owner's: no script can tell a female take from a male one (EQ11). All 5 steps again on the on main since 2026-12-29 (merge 4cd692d) at 2df45de on 2026-12-28 (EDGEweb's script), as expected. Step 1's hearing passed by EDGEweb's run on 2026-12-29 (EDGEquest 6016a72, the owner's hand-over of H7): every take started at once and played to the end, Windows' speech recognition named each take's line (0.94 to 0.99), the F takes measured 179 to 289 Hz and the M takes 83 to 155 Hz, one take at a time; the acting was not judged (not asked). All 5 steps passed",
     "ref": "EQ11"
    },
    {
     "name": "In-game test 9: a sound on a thing in the world (on:)",
     "steps": null,
     "status": "not run",
     "ranBy": "owner",
     "note": "Planned 2026-12-04: in the game, a sound step on a thing found with RedHotTools near V's door, heard from that thing; the owner's (EQ12)",
     "waits": "owner",
     "ref": "EQ12"
    },
    {
     "name": "In-game test 10: voiced lines (EDGEwave's V2 step 17)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-12-05 (the owner, with EDGEwave's session; EDGEwave's V2 step 17, recorded in EDGEwave ca98d48). Make wrote `loc\\en-us\\voiceovermap.json` with 4 rows, each with V's `_f_` and `_m_` `.wem`, listed under `vomaps:`; in the game a voiced line was heard in its voice, with its subtitle. No line-length entry was needed. Not covered: the other V gender, and whether the line was cut short."
    },
    {
     "name": "The Project view (Project Quests becomes Project, with made files, Reveal and Copy Path)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "Built 2026-12-07 (4afaf80; the EDGE Project view convention, EDGEweb for the owner). Run by script 2026-12-07 at 3f2d936: 6 of 7 steps as expected; step 5 differed (a deleted made file stayed until Refresh), fixed 2026-12-08 (dfec203: the made files are watched; one Refresh in the palette). Step 5 rerun by script 2026-12-08 at 56acceb: as expected (8 to 7 in 0.7 s, no Refresh). All seven steps passed. npm run unit 34 of 34"
    },
    {
     "name": "In-game test 13: a speaking scene written for another tool (#12)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-12-12 (REDnode's session with the owner; game 2.51, REDnode 0.92.3, the frameworks' 2.51 fork builds): files from the writer at 150d135 with no errors or warnings, merged by ArchiveXL. Angie, found by her tag, said a game line with voice, subtitle and lips at the default 1000 ms, went back to her workspot, scenes.play answered 5.6 s after the call; it played again; V's registered line with REDcode's clip spoke on her with lips. With Angie removed, scenes.play refused and nothing started. Found: a line registered mid-game is read only after a game restart (docs/api.md). npm run unit 63 of 63, smoke 40 of 40",
     "ref": "EQ16"
    },
    {
     "name": "Phone calls on the Storyboard (+ Step > Phone call, changing who calls)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-17 (EDGEweb's session) at 296eca4: all 7 steps as expected. Before the quest index was built the list's names came from ids, so \"regina\" found nobody; fixed the same night (6cae97a)"
    },
    {
     "name": "In-game test 11: a phone call (Judy calls; rejected, answered, interrupted)",
     "steps": 8,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode, 2026-12-28 and 2026-12-29",
     "note": "Passed by EDGEweb's runs, 8 of 8: run 1 on 2026-12-28 (296eca4) passed steps 1 to 6 and 8, step 7 failed (a fight did not interrupt the call: the scene turned interruption off), mended in 71a3b7b and deployed at the owner's closing of the game for deploys; run 2 on 2026-12-29 passed steps 1 to 7 (the fight closed the call at once, Judy called back about 8 s after it ended)",
     "ref": "EQ21"
    },
    {
     "name": "Copy Scene in the editor (a scene's page, the Storyboard, its ways out)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-17 (EDGEweb's session) at 5930347: all 8 steps as expected. After it the Storyboard was made to show the beat the scene went into; that change was not run again in the editor"
    },
    {
     "name": "In-game test 12: a copied game scene (Mr. Hands' briefing)",
     "steps": 6,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode, 2026-12-28 and 2026-12-29",
     "note": "Passed by EDGEweb's runs, 6 of 6: steps 1, 3, 4, 5, 6 on 2026-12-28 and 29 (both options, both endings, the old quest's journal entry inactive; step 2's subtitles and picture right); step 2's voice on 2026-12-29 at 16:04 with REDnode's sound_trace (the game posted the line's voice event while Mr. Hands' picture was up); his lips not judged (his face is in shadow in the game's own picture; the scene is the game's file byte for byte)",
     "ref": "EQ21"
    },
    {
     "name": "Connect an Assistant (MCP) and the shared button states",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-20 (EDGEweb's session) at 4f681ab: steps 1 to 4 and 6 as expected; step 5 (the flash lost when Layout redraws) fixed in 9474f0e and rechecked as expected, with step 7 on a scene's page"
    },
    {
     "name": "Search and Filter in the views (the EDGE rule of 2026-12-20)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-21 (EDGEweb's session) at 5825fa8: steps 1, 2 and 4 to 8 as expected; step 3 as written filtered for a word none of the hits has, and with sq030 was as expected. Changed after it (da3cad4, not run again): the full state line above the rows, since the narrow header was cut; each Clear in the palette only while on"
    },
    {
     "name": "Wiki books on the views and tabs (#11)",
     "steps": 6,
     "status": "partly run",
     "ranBy": "script",
     "note": "Run by script 2026-12-24 (EDGEweb's session) at 29ddf82 in EDGEkit: steps 1 to 5 as expected, every book opening on the first press in the integrated browser. Left: step 6, in an editor with no integrated browser; VS Code 1.151.1 has one, so it needs an older VS Code or VSCodium, downloaded only on the owner's word. It holds up no release",
     "waits": "nothing"
    },
    {
     "name": "The book in the side bar's header (Open the EDGEquest Wiki)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-24 (EDGEweb's session): steps 1 to 3 at 29ddf82 in EDGEkit with the VSIX packaged for EDGEkit; step 4 in plain VS Code 1.151.1, F5 on the source at a565bbb: no book in the header, no notification, no log line; the palette's Open the EDGEquest Wiki opens a tab of VS Code's integrated browser at the wiki's address (the page itself did not load there: the PC's firewall keeps the test copy offline)"
    },
    {
     "name": "The Storyboard as a graph, its beat page and the Library (on main since 2026-12-29, merge 4cd692d)",
     "steps": 14,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed 2026-12-28. The owner's looks on the Overnight Results page that morning: step 1, \"Is it easy to follow which choice leads to which beat, and which ending is good or bad?\": \"Yes\"; step 13, \"Does the folded one-row header still say enough?\": \"Yes\". Every other step ran by script as expected: EDGEweb's nightly runs of 2026-12-28 (2df45de, then 6a7cca6 for steps 2 and 13 after their fixes) and the session's storyboard-tab.mjs in VS Code 1.151.1 (steps 5, 6 and 14, 12 of 12 at d631266). Add to Library waits on EDGEbuilder #20. Step 5 failed in one part on EDGEweb's run at b971bda (the note cut off with the page in its tab, at 402 px), mended in 6016a72 and passed by EDGEweb's run the same night",
     "ref": "EQ23"
    },
    {
     "name": "Filled icons and folded rows in the views (on main since 2026-12-29, merge 4cd692d)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's run on 2026-12-28 (EDGEquest b971bda in EDGEkit, a copy of EDGEquest_Q2): steps 1 to 6 as expected, 4 to 6 twice, the headers looked at in pictures; step 7 as expected with apartment and apartm (its first words, judy, find nothing there: corrected in docs/testing.md)"
    },
    {
     "name": "One Clear button (the EDGE rule of 2026-12-23)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-24 (EDGEweb's session) at 29ddf82 in EDGEkit: steps 1 to 5 as expected (built 05ea75d, the Clear beside the funnel c65fc4d)"
    },
    {
     "name": "Folders keep their state after a filter or a search (EDGEfx's finding)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "Run by script 2026-12-24 (EDGEweb's session) at 29ddf82 in EDGEkit: steps 1 to 4 as expected, 60 rows compared before and after"
    },
    {
     "name": "Connect an Assistant in the EDGE pattern (the server in the extension, the editor's MCP)",
     "steps": 6,
     "status": "partly run",
     "ranBy": "script",
     "note": "Run by script 2026-12-21 (EDGEweb's session) at da3cad4 in EDGEkit 1.143.2: steps 1 to 5 as expected. Step 6 (the editor's MCP server list) cannot be met in EDGEkit as installed, which has no such list or MCP chat; the placeholder's sentence that its agents see the tools is the shared pattern's, passed to EDGEfx and EDGEkit. Left: step 6 in an editor with MCP chat",
     "waits": "other"
    },
    {
     "name": "Connect an Assistant, a row for each assistant found (EDGEfx's pattern at 416aac4)",
     "steps": 7,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Built 2026-12-30 (ec44662): core/connect.ts is EDGEfx's src/connect.ts with the names changed: Claude Code and Codex by their own commands, Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode by an entry in their settings file after a backup; nothing added beside the EDGE plugin; an F5 window no longer copies the server at start. EDGEfx's tests ported (36 unit checks, unit 153 of 153, a scratch home and stand-in commands). On this PC the list finds all seven, Claude Code connected by the EDGE plugin. Steps 3 to 7 write the owner's real settings (EQ24); steps 1 and 2 write nothing. Steps 1 and 2 passed by EDGEweb's run on 2026-12-30 (EDGEquest 6bf6c32, a made-up EDGEQUEST_CONNECT_HOME and a scratch LOCALAPPDATA, nothing real read or written): the server file left alone at start, seven Connect rows in order, Claude Code connected by the plugin with nothing added. Steps 3, 4, 6 and 7 skipped, not tried (2026-12-30): the owner has no Codex, Gemini CLI, Cursor, Windsurf or OpenCode. Left: step 5, Claude Desktop, the owner's",
     "waits": "owner",
     "ref": "EQ24"
    }
   ],
   "ownerSpotTests": [
    {
     "id": "Test 8",
     "feature": "A Corpo-only option is hidden on another lifepath (V set to Nomad from REDnode's console, passed in the game 2026-12-04)",
     "status": "passed",
     "ref": "EQ4",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "id": "Test 8",
     "feature": "An attribute check V passes (Body medium, passed in the game 2026-12-04)",
     "status": "passed",
     "ref": "EQ5",
     "since": "2026-11-16",
     "done": "2026-12-04"
    }
   ],
   "waitingOn": [
    {
     "who": "EDGEwave",
     "what": "A release with the .wem step (on EDGEwave's main), so voiced lines play for modders; EDGEquest's voice-over map writer is built (776324f), test 10 / EDGEwave's V2 step 17 passed in the game 2026-12-05",
     "ref": "EDGEwave #5, #7"
    },
    {
     "who": "EDGEbuilder",
     "what": "Quest places, and the stage for happenings",
     "ref": "EDGEbuilder #3"
    },
    {
     "who": "REDnode",
     "what": "Play an animation on a spawned character (Q8); a switch for calls from mods (Q7)",
     "ref": "REDnode #39"
    },
    {
     "who": "REDcode",
     "what": "Play a game animation on its rig in the mesh viewer",
     "ref": "REDcode #21"
    },
    {
     "who": "EDGEmat",
     "what": "Not blocking: materialsFromModel keeps the textures whose source did not change, so a glow strength change is one .mi write",
     "ref": "EDGEmat #13"
    },
    {
     "who": "EDGEchat",
     "what": "List edgequest-mcp in the plugin",
     "ref": "EDGEchat #3"
    },
    {
     "who": "EDGEkit",
     "what": "Build EDGEquest in and add it to the extension pack",
     "ref": "EDGEkit #7"
    },
    {
     "who": "EDGEdirector",
     "what": "Agree the scenes' side of the animation index (which animations each scene plays); the index moved to EDGEdirector on 2026-11-16",
     "ref": "EDGEquest #6"
    },
    {
     "who": "EDGEdeck",
     "what": "A project folder added as a plain folder deployed its tests/ build and the story file into r6/tweaks; a REDmod mod's .xl was not read (REDmod: No mods found). Not blocking: the test quest plays with its archive and .xl also in archive/pc/mod",
     "ref": "EDGEdeck #18"
    }
   ],
   "ownerActions": [
    {
     "ref": "EQ1",
     "what": "Run the end-to-end test with a non-Corpo save (test 8 leftovers: EQ4 and EQ5, both passed 2026-12-04)",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ2",
     "what": "Release EDGEwave 0.2.0, or approve a 'needs EDGEwave 0.2.0' note on EDGEquest's pages",
     "since": "2026-11-16",
     "done": "2026-11-07"
    },
    {
     "ref": "EQ3",
     "what": "Ask for the next release run when phone calls and Copy Scene are ready",
     "since": "2026-11-16"
    },
    {
     "ref": "EQ6",
     "what": "Say \"Go ahead with #2\": Raw on a step opens the game file at that node, through REDcode's openFile",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ7",
     "what": "Say \"Go ahead with #5\": move the 9 game-path files out of the EDGEquest_Q2 test project, and Check Quest Mod flags any file that replaces a game file",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ8",
     "what": "Say \"Go ahead with #7\" and which items: play buttons for takes, tags in the line box, where a sound plays, the picker's \"if the game goes quiet\" note (all four built 2026-12-04)",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ9",
     "what": "Say \"Add the wiki-at-release rule to CLAUDE.md\" (EDGEquest #9)",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ10",
     "what": "Say \"Build the vomap writer\" in EDGEquest's session: voiced lines from EDGEwave's .wem files; EDGEwave's hand test V2 step 17 waits on it",
     "since": "2026-11-30",
     "done": "2026-12-04"
    },
    {
     "ref": "EQ11",
     "what": "Finish the #7 hand test (F5, docs/testing.md; every step ran as expected by script on 2026-12-05): hear step 1, ▶ F and ▶ M on each line of \"You're home\" play the right take, female and male",
     "since": "2026-12-04",
     "done": "2026-12-29"
    },
    {
     "ref": "EQ12",
     "what": "Run in-game test 9: a sound step on a thing in the world (on: its NodeRef, found with RedHotTools near V's door)",
     "since": "2026-12-04"
    },
    {
     "ref": "EQ13",
     "what": "Run in-game test 10 (docs/testing.md): voice a line with EDGEwave from main and Wwise 2023.1.14, make, pack, install, hear V speak it; it is also EDGEwave's V2 step 17. Passed 2026-12-05",
     "since": "2026-12-04",
     "done": "2026-12-05"
    },
    {
     "ref": "EQ14",
     "what": "Run REDcode #12's hand test steps 2 and 3: a step's raw link on a quest page opens REDcode at that node (EDGEquest #2). Passed 2026-12-05 by script (EDGEweb's session), recorded by REDcode",
     "since": "2026-12-04",
     "done": "2026-12-05"
    },
    {
     "ref": "EQ15",
     "what": "Agree the plans for phone calls and Copy Scene in EDGEquest's session (docs/design.md, Phone calls and Copy Scene) and answer their three questions: a rejected or muted call (ring again, or go to another beat), how much Copy Scene's first build cleans, and the order (phone calls, Copy Scene, tests 11 and 12, then 0.2.0)",
     "since": "2026-12-06",
     "done": "2026-12-16"
    },
    {
     "ref": "EQ16",
     "what": "Run in-game test 13 with REDnode's session (docs/testing.md): Angie, spawned with her tag in a workspot, says a game line through a scene EDGEquest wrote, with voice, subtitle and lips; the scene ends and she is back in her workspot; it plays again; V's registered made line plays on her. Passed 2026-12-12",
     "since": "2026-12-12",
     "done": "2026-12-12"
    },
    {
     "ref": "EQ17",
     "what": "Say go (or not) in EDGEquest's session for two small requests: #10, MCP tool annotations so Codex asks only before changes (EDGEchat), and #11, a wiki book button on each view and editor tab, as REDcode has (REDcode). Both could ship in 0.2.0",
     "since": "2026-12-13",
     "done": "2026-12-22"
    },
    {
     "ref": "EQ18",
     "what": "Say go (or not) in EDGEquest's session for #13: a small test quest in a test project for EDGEbuilder's quest places probe B4c-0 (a marker and trigger areas on EDGEbuilder's NodeRefs, each beat started by its own fact). No EDGEquest code changes; EDGEbuilder's in-game probe waits on it",
     "since": "2026-12-13",
     "done": "2026-12-22"
    },
    {
     "ref": "EQ19",
     "what": "Say whether EDGEquest's CLAUDE.md drops the ?v= bump from its Dashboard section (EDGEweb removed it 2026-12-08); a session edits CLAUDE.md only on the owner's word",
     "since": "2026-12-13",
     "done": "2026-12-22"
    },
    {
     "ref": "EQ20",
     "what": "Say go (or not) in EDGEquest's session for #7 item 3: a line whose voice id changed takes back its old take from voice.json when the words are the same, so it need not be voiced (and paid for) again. The id change was seen once, 2026-11-06, and never reproduced. EDGEquest recommends yes, in 0.2.0",
     "since": "2026-12-15",
     "done": "2026-12-16"
    },
    {
     "ref": "EQ21",
     "what": "Reconnect REDnode, so that EDGEweb's session can run the last step of in-game test 12 with REDnode's sound_trace: one step, Mr. Hands speaks in the game's own voice in the scene copied from the game (a voice is not passed unheard; the game gave Windows no sound). Not a test of the owner's own: test 11 and the rest of test 12 passed by EDGEweb's runs on 2026-12-28 and 29, and the made scene is the game's file byte for byte",
     "since": "2026-12-17",
     "done": "2026-12-29"
    },
    {
     "ref": "EQ22",
     "what": "Agree (or change) EDGEquest's plan for animations in scenes (#6, docs/design.md, Animations in scenes): the read side first, which animations a game scene plays and by whom, for EDGEdirector's index; three questions, each with a recommendation",
     "since": "2026-12-22"
    },
    {
     "ref": "EQ23",
     "what": "Two looks at the Storyboard on the on main since 2026-12-29 (merge 4cd692d), on the Overnight Results page: step 1 (is it easy to follow which choice leads to which beat, and which ending is good or bad?) and step 13 (does the folded one-row header still say enough?). Every other step has run by script",
     "since": "2026-12-28",
     "done": "2026-12-28"
    },
    {
     "ref": "EQ24",
     "what": "Run step 5 of the Connect an Assistant test (docs/testing.md, \"Connect an Assistant, a row for each assistant found\"; on the Current Tests page): quit Claude Desktop, pick Connect Claude Desktop in EDGEquest's list, then ask Claude Desktop \"What happens in Pyramid Song?\". It writes Claude Desktop's real settings file (after a copy), so no script runs it. The Codex, OpenCode and other-app steps are skipped: the owner has none of them",
     "since": "2026-12-30"
    }
   ],
   "risks": [
    "Two quests at the same place both fire their scenes; nothing warns yet"
   ],
   "checkedBy": "EDGEquest session, 2026-12-30 (EQ24 down to its Claude Desktop step: the owner has no Codex, Gemini CLI, Cursor, Windsurf or OpenCode, so their steps are skipped, not tried; the Current Tests page at 2 tests, 5 steps), EDGEquest session, 2026-12-30 (EQ24's steps 1 and 2 passed by EDGEweb's run on 6bf6c32; the test partly run, 5 steps left for the owner; the Current Tests page at 2 tests, 9 steps), EDGEquest session, 2026-12-30 (Connect an Assistant rebuilt on EDGEfx's pattern, ec44662, unit 153; its real-settings steps are the owner's, EQ24, a 0.2.0 gate; the Current Tests page at 2 tests), EDGEquest session, 2026-12-29 (the Storyboard study merged into main at the owner's word, 4cd692d; every test of it passed), EDGEquest session, 2026-12-29 (in-game test 12 passed by EDGEweb's run, the voice by sound_trace; EQ21 done; the Copy Scene gate met; the page at 1 test), EDGEquest session, 2026-12-29 (the in-game test 11 and 12 rows brought up to EDGEweb's runs: 11 passed, 12 partly run), EDGEquest session, 2026-12-29 (EQ21: test 12 step 2 waits for EDGEweb's sound_trace run once REDnode is reconnected, off the Current Tests page; the page at 1 test, 4 steps), EDGEquest session, 2026-12-29 (in-game test 11 passed by EDGEweb's run 2 on 71a3b7b, its gate met, in byRun; EQ21 names only test 12 step 2; the page at 2 tests, 5 steps), EDGEquest session, 2026-12-29 (the #7 hand test passed by EDGEweb's run, EQ11 done and off the Current Tests page; test 11 step 7's cause fixed at 71a3b7b, its rerun waits on the owner's deploy), EDGEquest session, 2026-12-28 (Storyboard step 5 passed by EDGEweb's run at 6016a72; the Storyboard test in byRun), EDGEquest session, 2026-12-28 (EDGEweb's run recorded: the filled icons and folded rows passed, in byRun; Storyboard step 5 mended at 6016a72 for a rerun), EDGEquest session, 2026-12-28 (tonight's round: nextRelease.byRun lists the nine tests only EDGEweb's runs passed; the filled icons and folded rows built on the branch, their test for EDGEweb), EDGEquest session, 2026-12-28 (the Storyboard and Library branch's test passed with the owner's Yes to both looks; EQ23 done; the Current Tests page's count added), EDGEquest session, 2026-12-28 (EDGEweb's nightly runs of the Storyboard and Library branch recorded: every step run by script, steps 2 and 13 fixed and passed again; the looks are the owner's), EDGEquest session, 2026-12-24 (the header book passed by script, step 4 in plain VS Code; wiki books step 6 waits on nothing), EDGEquest session, 2026-12-24 (EDGEweb's nightly run recorded: One Clear button and folders passed, the wiki books and the header book partly run), EDGEquest session, 2026-12-24 (the header book only in EDGEkit's copy, 29ddf82; Pass, Fail and Notes on the Current Tests page), EDGEquest session, 2026-12-23 (one Clear button, 05ea75d; the Current Tests page in the house style), EDGEquest session, 2026-12-22 (the owner's yes to all: #10 and #11 built for 0.2.0, the #13 test quest made, CLAUDE.md changed, #6's plan drafted, EQ22), EDGEquest session, 2026-12-22 (the book in the side bar's header built, 9aa256f; its test waits on EDGEkit's next build), EDGEquest session, 2026-12-21 (folders keep their state after a filter, 9625b22; the placeholder as the pattern settled it, 120b1fe), EDGEquest session, 2026-12-21 (the Connect pattern test partly run; step 6 waits on an editor with MCP chat), EDGEquest session, 2026-12-21 (Search and Filter passed by script, da3cad4; the Connect pattern built, 8f21733; the cyan focus ring, b3f3b88), EDGEquest session, 2026-12-21 (the owner's n1219-q5 recorded: both ride in 0.2.0; Search and Filter built, 5825fa8, a test for a script), EDGEquest session, 2026-12-20 (the button test passed by script), EDGEquest session, 2026-12-20 (the button test partly run by script; step 5 fixed, 9474f0e), EDGEquest session, 2026-12-19 (Connect an Assistant and the button states built, 93eed8b; a test for a script), EDGEquest session, 2026-12-18 (tests 11 and 12 installed through EDGEdeck at the owner's yes; Current Tests page republished), EDGEquest session, 2026-12-17 (Copy Scene's editor test passed by script), EDGEquest session, 2026-12-17 (Copy Scene built, 27efd27: 0.2.0 is all built; EQ21 for tests 11 and 12), EDGEquest session, 2026-12-17 (phone calls built, 296eca4; a Storyboard test for a script, EQ21 for test 11), EDGEquest session, 2026-12-16 (EQ15 agreed and EQ20 built, 33a5624; phone calls being built), EDGEquest session, 2026-12-15 (EQ20 for #7 item 3), EDGEquest session, 2026-12-14 (Current Tests page made: EQ11 and EQ12), EDGEquest session, 2026-12-13 (EQ18 for #13, EQ19 for the CLAUDE.md dashboard line), EDGEquest session, 2026-12-13 (EDGEweb's finding fixed, 7ca0b72: with REDcode open, speaking scenes looked up no lines; EQ17 for #10 and #11), EDGEquest session, 2026-12-12 (in-game test 13 passed with REDnode's session and the owner: EQ16 done, #12's 0.2.0 gate met), EDGEquest session, 2026-12-12 (speaking scenes for other tools built, #12; in-game test 13 and EQ16 added; a 0.2.0 gate for it)",
   "currentTestCount": {
    "tests": 2,
    "steps": 5,
    "refs": [
     "EQ12",
     "EQ24"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEhack",
   "code": "EH",
   "ownerSeq": 12,
   "group": "Specialist toolkits",
   "role": "Quickhack editor: edits and creates quickhacks as TweakXL and ArchiveXL files",
   "stage": "released",
   "version": "0.1.7",
   "lastTag": "v0.1.5",
   "lastTagDate": "2026-12-17",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 41,
   "sessions": [
    "REDnode, EDGEHack & REDagent"
   ],
   "wiki": "wiki/edgehack/",
   "plan": {
    "name": "Phases H0 to H6",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "H0",
      "title": "Scaffold",
      "status": "done"
     },
     {
      "id": "H1",
      "title": "Read",
      "status": "done"
     },
     {
      "id": "H2",
      "title": "Edit",
      "status": "done"
     },
     {
      "id": "H3",
      "title": "New and Effects",
      "status": "done"
     },
     {
      "id": "H3b",
      "title": "Own icons",
      "status": "done"
     },
     {
      "id": "H3c",
      "title": "Scripts",
      "status": "done"
     },
     {
      "id": "H3d",
      "title": "Feature lines",
      "status": "done"
     },
     {
      "id": "H4",
      "title": "Try Live and MCP",
      "status": "done"
     },
     {
      "id": "H5",
      "title": "Library",
      "status": "done"
     },
     {
      "id": "H6",
      "title": "First release",
      "status": "done"
     },
     {
      "id": "H6.5",
      "title": "After the release: EDGEchat, REDnode pin, REDagent, wiki",
      "status": "in progress"
     },
     {
      "id": "H7",
      "title": "Visuals from EDGEfx (agreed by the owner 2026-12-21): an EDGEfx effect plays when a quickhack lands, through REDnode's On land. The spike H7.1 passed in the game on 2026-12-23; H7.2 (REDnode's playEffect) asked as REDnode #76; H7.3's editor part built in 0.1.7 on 2026-12-24 (40e20be) and passed on 2026-12-29; its playing waits on #76",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.1.7",
    "needs": [
     "Visuals, the editor's part: an EDGEfx effect picked to play on land, kept until REDnode #76 (0.1.7, 40e20be)",
     "The Numbers table's tier names say what a click does (2213a66)",
     "Buttons answer as EDGEfx's (395dc00, 71e2ca1)",
     "Search and Filter in every view, one clear button (0.1.6, 4c1af2e, 9bab916)",
     "A book in the side bar's header for EDGEkit; every book in the integrated browser (3b63ee6, 7a4157e)",
     "The Project view's game-format texts file opens in REDcode's editor (9bab916)",
     "Connect an Assistant: a Connect row for each assistant found, seven assistants, the EDGE plugin said (4635247)",
     "Six fixes from EDGEweb's run of 2026-12-28 (9754fa7)",
     "Stop beside Visuals' Play, the filled magnifier, the short connected twice (ab29495)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Search and Filter's test (EDGEhack docs/testing.md, \"Search and Filter\"): passed by the owner, 14 steps and the recheck",
      "refs": [
       "EH7"
      ],
      "go": false,
      "after": false,
      "done": "2026-12-23"
     },
     {
      "what": "Button states (EDGEhack docs/testing.md): passed by the owner, all 5 steps",
      "refs": [
       "EH8"
      ],
      "go": false,
      "after": false,
      "done": "2026-12-23"
     },
     {
      "what": "The book in the side bar's header (EDGEhack docs/testing.md): passed by EDGEweb's runs (steps 1 to 4), after the owner's steps 3 and 4",
      "refs": [],
      "go": false,
      "after": false,
      "done": "2026-12-28"
     },
     {
      "what": "The filled funnel and folded rows (EDGEhack docs/testing.md), 8 steps: passed on EDGEweb's script run, the owner's word of 2026-12-28",
      "refs": [
       "EH11"
      ],
      "go": false,
      "after": false,
      "done": "2026-12-28"
     },
     {
      "what": "H7.3 Visuals, the editor's part (EDGEhack docs/testing.md): passed, steps 1 to 8 by EDGEweb's runs, step 9's Look by the owner",
      "refs": [
       "EH10"
      ],
      "go": false,
      "after": false,
      "done": "2026-12-29"
     },
     {
      "what": "The tier names' tooltip, 1 step: passed on EDGEweb's script run, the owner's word of 2026-12-28",
      "refs": [
       "EH9"
      ],
      "go": false,
      "after": false,
      "done": "2026-12-28"
     },
     {
      "what": "Connect an Assistant (EDGEhack docs/testing.md): steps 1 and 2 passed by EDGEweb's run; steps 3, 4, 5, 7, 8 skipped (the owner has none of those apps); step 6, Claude Desktop, by the owner",
      "refs": [
       "EH12"
      ],
      "go": false,
      "after": false,
      "done": null
     },
     {
      "what": "Six fixes from EDGEweb's run of 2026-12-28 (EDGEhack docs/testing.md): passed by EDGEweb's run on d1e33ab",
      "refs": [],
      "go": false,
      "after": false,
      "done": "2026-12-28"
     },
     {
      "what": "Stop, the filled magnifier and the short twice (EDGEhack docs/testing.md): steps 1 and 2 passed by EDGEweb's run; step 3 with the game, in EDGEweb's next game session",
      "refs": [],
      "go": false,
      "after": false,
      "done": null
     },
     {
      "what": "The owner's go for the release",
      "refs": [],
      "go": true,
      "after": false,
      "done": null
     }
    ],
    "gatesBy": "EDGEhack session (Claude), 2026-12-30",
    "byRun": [
     "The tier names' tooltip (EH9)",
     "The filled funnel and folded rows (EH11)",
     "H7.3 Visuals, the editor's part: steps 1 to 8, step 4 in the game (EH10)",
     "The book in the side bar's header: steps 1, 2 and 4 in EDGEkit, step 3 in VS Code",
     "Six fixes from EDGEweb's run of 2026-12-28 (all 6 steps)",
     "Connect an Assistant: steps 1 and 2, on a made-up settings folder (EH12)",
     "Stop, the filled magnifier and the short twice: steps 1 and 2"
    ]
   },
   "handTests": [
    {
     "name": "Stop beside Visuals' Play, the filled magnifier, the short connected twice (EDGEhack 0.1.7)",
     "steps": 3,
     "status": "partly run",
     "ranBy": "EDGEweb session, by script, 2026-12-30 (steps 1 and 2, ab29495)",
     "waits": "script",
     "note": "Steps 1 and 2 passed by EDGEweb's run on 2026-12-30 (ab29495, in EDGEkit): the filled magnifier while a search is on, the short twice whole. Step 3 waits for EDGEweb's next game session. Built 2026-12-29 (ab29495) at the owner's yes to all four: Stop beside Play once pressed (edgefx.stop), the Quickhacks magnifier filled while a search is on (EDGEweb's shared font), Claude Code's row 'connected twice (EDGE plugin and own entry)'. Step 3 with the game. Unit tests 226, smoke passes, the VSIX carries the font. EDGEhack docs/testing.md, \"Stop, the filled magnifier and the short twice\""
    },
    {
     "name": "Connect an Assistant, a Connect row for each assistant found (EDGEhack 0.1.7)",
     "steps": 8,
     "status": "partly run",
     "ranBy": "EDGEweb session, by script (steps 1 and 2, a made-up settings folder, 2026-12-28); owner (step 6)",
     "waits": "owner",
     "ref": "EH12",
     "note": "Steps 3, 4, 5, 7 and 8 skipped, not tried, on the owner's word of 2026-12-30 (no Codex, Gemini CLI, Cursor, Windsurf or OpenCode): not passed, those rows rest on the unit tests. Step 6, Claude Desktop, is the owner's. Since 2026-12-30 the owner's Claude Code has only the EDGE plugin's copy of the server. Steps 1 and 2 passed by EDGEweb's run on 2026-12-28 (d1e33ab): connected twice said, the remove line copied, not run; the Claude Code row's state is cut at its end at that width. Steps 3 to 8 write real assistants' settings: the owner's. Built 2026-12-28 (4635247), EDGEfx's pattern (main e7bebd5) at the owner's yes for every tool: a Connect row for Claude Code and Codex (their own commands) and for Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode (an entry in their own settings file, after a backup); the EDGE plugin's registration said, connected twice offered its remove line to copy; an F5 window leaves the server file alone at start. 9 unit tests with a scratch home (226 pass). The steps write the owner's real settings, so they are the owner's; on the owner's PC Claude Code shows connected twice. EDGEhack docs/testing.md, \"Connect an Assistant, a row for each assistant found\""
    },
    {
     "name": "Six fixes from EDGEweb's run of 2026-12-28 (EDGEhack 0.1.7)",
     "steps": 6,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-28 (d1e33ab)",
     "waits": "nothing",
     "note": "Passed by EDGEweb's run on 2026-12-28 (d1e33ab, in EDGEkit), all 6 steps; step 4's Look judged from the picture. Step 3's words corrected: the vehicle hacks keep the game's own pictures, the row has the speedometer. Built 2026-12-28 (9754fa7) at the owner's yes to all six: Clone Quickhack's name box, the status effects list's last line says Filter, the vehicles' icon (a speedometer: no icon font has a car), the dropdowns in the page's font, the palette's Clear the Filter while a filter is on and no look-alike Refresh entries, Play When a Quickhack Lands' message starting with the save. Step 4 is a look for the owner. Unit tests 226, smoke test passes. EDGEhack docs/testing.md, \"Six fixes from EDGEweb's run of 2026-12-28\""
    },
    {
     "name": "The filled funnel and folded rows, Add Effect's Filter box, and Clone Quickhack (EDGEhack 0.1.7)",
     "steps": 8,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-28; accepted by the owner",
     "waits": "nothing",
     "ref": "EH11",
     "note": "Passed on 2026-12-28: EDGEweb's script run of 35c211e, which the owner accepted as the pass (\"Yes, the script runs pass EH9 and EH11\"). All 8 steps as expected by EDGEweb's script on 2026-12-28 (35c211e packaged, 0.1.7, in EDGEkit); the owner has not run it, and whether a script's run passes it is the owner's to say. Built 2026-12-25 (43f40d0) at the owner's yes: the funnel filled while a filter is on, and a row folded while filtering stays folded until a new filter finds something in it (RowMemory, as REDcode's openRows.ts). On the owner's Current Tests page. EDGEhack docs/testing.md, \"The filled funnel and folded rows\""
    },
    {
     "name": "H7.3 Visuals, the editor's part (EDGEhack 0.1.7)",
     "steps": 9,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-28 and in the game 2026-12-29 (step 4); step 9 the owner, 2026-12-28",
     "waits": "nothing",
     "ref": "EH10",
     "note": "Passed on 2026-12-29: step 4 by EDGEweb's run in the game (35c211e, EDGEfx f911039, REDnode 0.105.3): Play put the effect in front of V as EDGEfx's Play Live does. Seen beside it: a looping effect goes on after Play and the page has no Stop. Step 9's Look answered \"Yes\" by the owner on Overnight Results (2026-12-28): only step 4, Play with the game running, is left. Steps 1 to 3 and 5 to 8 as expected by EDGEweb's script on 2026-12-28 (35c211e packaged, 0.1.7, in EDGEkit); step 9 is a look for the owner (its picture on the results page) and step 4 needs the game. Built 2026-12-24 (40e20be), at the owner's word to start before REDnode #76: the Visuals section (an EDGEfx effect of the project to play on land; where, how long, At death, tiers; Open and Play through EDGEfx), the Project view's row, Play When a Quickhack Lands... on EDGEfx's Project rows, hack_edit's visual. Nothing plays in the game until #76. Unit tests 216, smoke 152 checks. On the owner's Current Tests page with Pass/Fail buttons. EDGEhack docs/testing.md, \"H7.3 Visuals, the editor's part\""
    },
    {
     "name": "The tier names' tooltip in the Numbers table (EDGEhack 0.1.6)",
     "steps": 1,
     "status": "passed",
     "ranBy": "EDGEweb session, by script, 2026-12-28; accepted by the owner",
     "waits": "nothing",
     "ref": "EH9",
     "note": "Passed on 2026-12-28: EDGEweb's script run of 35c211e, which the owner accepted as the pass (\"Yes, the script runs pass EH9 and EH11\"). As expected by EDGEweb's script on 2026-12-28 (35c211e packaged, 0.1.7, in EDGEkit): all six tier names have the tooltip. Whether a script's run passes it is the owner's to say. Built 2026-12-23 (2213a66), after the owner asked what the tier names do. On the owner's Current Tests page. EDGEhack docs/testing.md, \"Button states\""
    },
    {
     "name": "The book in the side bar's header (EDGEhack 0.1.6), in EDGEkit; every book in the integrated browser",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner (steps 3 and 4, 2026-12-22), then EDGEweb session, by script, 2026-12-28 (steps 1, 2, 4 in EDGEkit; step 3 in VS Code on d1e33ab)",
     "waits": "nothing",
     "note": "Passed by EDGEweb's run on 2026-12-28: step 3 in VS Code 1.151.1 on d1e33ab (only ... in the header, each view's book in place, no viewContainer/title log line), after steps 1, 2 and 4 in EDGEkit. Steps 1, 2 and 4 as expected in EDGEkit by EDGEweb's script on 2026-12-28 (35c211e packaged, 0.1.7, in EDGEkit), the packaged copy; step 3, in VS Code, not run again since the 2026-12-25 change. Since 43f40d0 (2026-12-25, the owner's word for the ten tools): the entry is only in the packaged copy (tools/package-extension.mjs, npm run package; Open VSX and EDGEkit's local builds), not in package.json, so steps 1 and 2 need that copy installed in EDGEkit, and VS Code logs no error. Steps 3 and 4 passed on 2026-12-22 (the owner, VS Code 1.151.1, F5 on 7a4157e): every book opens in the integrated browser; no book in VS Code's header, one proposed-menu error as expected. Steps 1 and 2 wait on EDGEkit's next release. Built 2026-12-22 (3b63ee6), the owner's choice: viewContainer/title with EDGEhack: Open the Wiki, on EDGEhack's container only, no proposed API asked for. Shows only in EDGEkit from its next release (its main 6b5845e); VS Code shows no book there and may log one error. Waits on EDGEkit's release or a build from its session. Step 4 (7a4157e, the owner's word to EDGEkit on 2026-12-22): every book opens in the editor's integrated browser first, then the Simple Browser, then the system browser; steps 3 and 4 run in VS Code. EDGEhack docs/testing.md, \"The book in the side bar's header\""
    },
    {
     "name": "H7.1 Visuals spike, in the game (a REDnode app, no EDGEhack build)",
     "steps": 12,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EH6",
     "note": "Passed in the game on 2026-12-23, all 12 steps (app 0.1.1, REDnode 0.102.2; EDGEhack ad908b9): at the spot or attached to the Chest slot (follows the person), moved by the app, ends with the burn or a set time, a death seen at once, a drone, a spread (an effect per person reached), a save load (nothing left). 0.1.1 fixed an early end on one missed lookup of the person. Decided after it: At death is a choice per visual (Ends after, 1 s by default, or Plays on). Written 2026-12-21 (EDGEhack 8d758b3; the app in Projects/EDGEhack_H7_spike): an EDGEfx effect played when Overheat lands, at the spot, attached to a slot or moved with the person; once, for the burn or a set time; on a death, a machine, a spread and a save load. Checked outside the game against a stand-in REDnode. The game folder is restored (2026-12-22); on the owner's Current Tests page as EH6. EDGEhack docs/testing.md, \"H7.1 Visuals spike\""
    },
    {
     "name": "Button states (EDGEhack 0.1.6), as EDGEfx's buttons.css",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EH8",
     "note": "Passed on 2026-12-23, all 5 steps by the owner on 9bab916 (\"EH8 all pass\"): EDGEhack's buttons answer as EDGEfx's do. On the owner's Current Tests page since 2026-12-22, by hand, as EDGEweb's nightly runs are paused. EDGEweb's run of 2026-12-20 on 395dc00: 33 as expected, 5 not, 2 not run (paid or sent to the game). Fixed in 71e2ca1: Add a line's flash goes on to the button drawn in its place, the Numbers table's tier names answer when pointed at and pressed, Add to Project, Pack and Play and Try Live carry main; EDGEfx's file taken again at f48c8db (cyan keyboard focus ring). Steps 1 to 5 to run again. EDGEhack docs/testing.md, \"Button states\""
    },
    {
     "name": "Search and Filter (EDGEhack 0.1.6), the EDGE views' rule",
     "steps": 14,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "EH7",
     "note": "Passed on 2026-12-23: the recheck of the one clear button and the texts file on 9bab916 passed too (\"EH7 all works\"); the owner confirmed $(clear-all) and the one button for every tool (EDGEweb fec4186). All 14 steps passed by the owner on 2026-12-23 (F5 on 3b63ee6). Changed after it at the owner's word (9bab916): one clear button with REDcode's $(clear-all) icon, clearing the filter first, then the search; the texts .json in game format opens in REDcode's editor. A six-step recheck of those is on the owner's Current Tests page. On the owner's Current Tests page since 2026-12-22, by hand, as EDGEweb's nightly runs are paused. Built 2026-12-21 (4c1af2e): Filter... on the Desk, Project, Library and Quickhacks, Search... on Quickhacks, the state on the line above the rows, rows kept open across them. Unit tests 208. The smoke test not run: the game folder lost its TweakDB on 2026-12-20. Step 14 is a Look for the owner. EDGEhack docs/testing.md, \"Search and Filter\""
    },
    {
     "name": "The wiki from each view (#6; EDGEhack 0.1.5), editor only",
     "steps": 8,
     "status": "passed",
     "ranBy": "script",
     "waits": "nothing",
     "note": "Passed 2026-12-14 by EDGEweb's script on edgehack-0.1.5.vsix in a scratch EDGEkit profile, all 8 steps (tooltips by real hovers, each page at its heading, one palette entry, no book on other tabs). Seen, not faults: each press opens a new tab; the book's place among a view's buttons follows VS Code's groups. #6 closes with the release that ships it. EDGEhack docs/testing.md, \"The wiki from each view: results\""
    },
    {
     "name": "Project view (EDGEhack 0.1.4), editor only",
     "steps": 12,
     "status": "passed",
     "ranBy": "script",
     "waits": "nothing",
     "note": "Every step ran as expected by EDGEweb's script on the fixed builds (2026-12-07 and 08: bd5f75e, f9f7c42 for EDGEhack #4, b0868a4), #4 closed. Step 6's Look answered \"Yes\" by the owner on the Overnight Results page on 2026-12-12 (EH5). docs/testing.md, \"Project view\"",
     "ref": "EH5"
    },
    {
     "name": "Shared keys (#3), the OpenAI key from REDcode's Keys",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-11-22, all 5 steps and step 2b (Don't Allow); Generate's errors moved into its box during the test (a813493); #3 closed"
    },
    {
     "name": "0.1.1 Key in VS Code secret storage",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-11"
    },
    {
     "name": "H6.1 The last game check (with REDagent)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-11"
    },
    {
     "name": "H5 Library",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-11"
    },
    {
     "name": "H4.5 The MCP server with Claude Code",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "All 8 steps passed: 1 to 7 on 2026-11-11 (EDGEhack 0.0.30), step 8, Try Live through MCP, on 2026-12-04 (EDGEhack 0.1.3, REDnode 0.86.0)"
    },
    {
     "name": "H4.3 Try Live",
     "steps": 8,
     "status": "passed",
     "ranBy": "owner",
     "note": "A live name shows only after Pack and Play: a known limit"
    },
    {
     "name": "H4.4 Core outside VS Code",
     "steps": 11,
     "status": "passed",
     "ranBy": "script",
     "note": ""
    }
   ],
   "ownerSpotTests": [
    {
     "id": "H4.5 step 8",
     "feature": "Try Live through the MCP server",
     "status": "passed",
     "ref": "EH3",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "id": "H3.1",
     "feature": "A status effect from a script function, and spread",
     "status": "passed",
     "ref": "EH4",
     "since": "2026-11-16",
     "done": "2026-12-04"
    }
   ],
   "waitingOn": [
    {
     "who": "REDnode",
     "what": "playEffect: an effect played on a person or at a place, held and ended by REDnode (H7.2), for EDGEhack's Visuals section (H7.3); filed 2026-12-23 with the owner's yes, from the H7.1 spike's findings",
     "ref": "REDnode #76",
     "since": "2026-12-23"
    }
   ],
   "ownerActions": [
    {
     "ref": "EH1",
     "what": "Publish Nexus page 37293 (files are uploaded, the page is held back)",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EH2",
     "what": "Supply the screenshots the wiki guide names",
     "since": "2026-11-16",
     "done": "2026-12-04"
    },
    {
     "ref": "EH5",
     "what": "Answer step 6's Look of EDGEhack's Project view test on the Overnight Results page: after the folder icon, is a File Explorer window open on the tweaks folder with the quickhack's .yaml selected? (the picture is on the page). It is the test's last open step",
     "since": "2026-12-08",
     "done": "2026-12-12"
    },
    {
     "ref": "EH6",
     "what": "Run EDGEhack's H7.1 Visuals spike in the game (Current Tests EH6; EDGEhack docs/testing.md, \"H7.1 Visuals spike\", 12 steps, REDnode's Test timer): an effect made in EDGEfx played when Overheat lands. The game folder is restored (2026-12-22); first install EDGEfx's app again and switch REDnode's Quickhack test sample off. The app runs from REDnode's Development folders, so nothing is copied into the game",
     "since": "2026-12-21",
     "done": "2026-12-23"
    },
    {
     "ref": "EH7",
     "what": "Run EDGEhack's Search and Filter test by hand in the F5 window (Current Tests EH7; EDGEhack docs/testing.md, \"Search and Filter\", 14 steps, step 14 a Look), since EDGEweb's nightly runs are paused",
     "since": "2026-12-22",
     "done": "2026-12-23"
    },
    {
     "ref": "EH8",
     "what": "Run EDGEhack's Button states test by hand in the F5 window (Current Tests EH8; EDGEhack docs/testing.md, \"Button states\", 5 steps, the last a Look: do EDGEhack's buttons answer as EDGEfx's do?)",
     "since": "2026-12-22",
     "done": "2026-12-23"
    },
    {
     "ref": "EH9",
     "what": "Say whether EDGEweb's script run (2026-12-28, as expected) passes EDGEhack's tier names' tooltip check, or run it (Current Tests EH9, 1 step)",
     "since": "2026-12-24",
     "done": "2026-12-28"
    },
    {
     "ref": "EH10",
     "what": "Run step 4 of EDGEhack's H7.3 Visuals, the editor's part (Current Tests EH10): Play with the game running and a save loaded. Every other step is done",
     "since": "2026-12-24",
     "done": "2026-12-29"
    },
    {
     "ref": "EH11",
     "what": "Say whether EDGEweb's script run (2026-12-28, all 8 steps as expected) passes EDGEhack's filled funnel and folded rows check, or run it (Current Tests EH11)",
     "since": "2026-12-25",
     "done": "2026-12-28"
    },
    {
     "ref": "EH12",
     "what": "Run step 6 of EDGEhack's Connect an Assistant (Current Tests EH12): Connect Claude Desktop, which writes its real settings file after a backup, then ask it to find Overheat. The other apps' steps are skipped: you have none of them",
     "since": "2026-12-28",
     "done": null
    }
   ],
   "risks": [
    "The VS Code Marketplace took 0.1.2 on 2026-11-19 after support's review, and 0.1.3 passed on its own on 2026-11-22 (listed minutes after the run)",
    "Try Live cannot change names: the game reads its text tables at load"
   ],
   "checkedBy": "EDGEhack session (Claude), 2026-12-30 (EH12: only Claude Desktop's step left, the others skipped on the owner's word, ea79389). EDGEhack session (Claude), 2026-12-30 (Stop, the filled magnifier and the short twice: steps 1 and 2 passed by EDGEweb's run, 3f4229b). EDGEhack session (Claude), 2026-12-29 (Stop beside Play, the filled magnifier, the short twice, ab29495, for EDGEweb's runs; the owner's rules written into CLAUDE.md). EDGEhack session (Claude), 2026-12-29 (H7.3's editor part passed, EH10 step 4 by EDGEweb's run in the game, 646831e). EDGEhack session (Claude), 2026-12-28 (EDGEweb's run on d1e33ab recorded: six fixes and the header book passed by its run, Connect's steps 1 and 2; 7f5fe35). EDGEhack session (Claude), 2026-12-28 (nextRelease.byRun listed, EDGEweb's rule of 2026-12-28). EDGEhack session (Claude), 2026-12-28 (EH10 step 9's Look: the owner's Yes, d1e33ab). EDGEhack session (Claude), 2026-12-28 (EH9 and EH11 passed on EDGEweb's script runs, the owner's word, ce26138). EDGEhack session (Claude), 2026-12-28 (six fixes from EDGEweb's run, 9754fa7, for its script). EDGEhack session (Claude), 2026-12-28 (Connect an Assistant built, EDGEfx's pattern e7bebd5, 4635247; EH12 for the owner; EDGEweb's script runs of EH9, EH10, EH11 and the header book recorded). EDGEhack session (Claude), 2026-12-26 (the Desk's + renamed Clone Quickhack at the owner's word, 35c211e; EH11 step 8). EDGEhack session (Claude), 2026-12-26 (the owner's Yes to the buttons Look recorded, 77748bb; Add Effect's box says Filter, c201662, EH11 step 7). EDGEhack session (Claude), 2026-12-25 (43f40d0: the filled funnel, folded rows kept, the header book only in the packaged copy; EH11 for the owner). EDGEhack session (Claude), 2026-12-24 (H7.3's editor part built in 0.1.7, 40e20be, its test EH10 and the tooltip's EH9 on the owner's Current Tests page; 0.1.7 the next release). EDGEhack session (Claude), 2026-12-23 (H7.2 asked for as REDnode #76; the tier names' tooltip, 2213a66). EDGEhack session (Claude), 2026-12-23 (Button states passed, 55cb35b; EH8 done; 0.1.6's release gates: only the header book's EDGEkit steps and the owner's go left). EDGEhack session (Claude), 2026-12-23 (Search and Filter passed, the recheck too, a7090a5; EH7 done). EDGEhack session (Claude), 2026-12-23 (Search and Filter: all 14 steps passed, one clear button and the texts file changed after, 9bab916, a recheck on Current Tests). EDGEhack session (Claude), 2026-12-23 (H7.1 Visuals spike passed in the game, all 12 steps, ad908b9; EH6 done; H7 in progress). EDGEhack session (Claude), 2026-12-22 (the header book's steps 3 and 4 passed by the owner, b3b50ae). EDGEhack session (Claude), 2026-12-22 (every wiki book in the integrated browser first, 7a4157e). EDGEhack session (Claude), 2026-12-22 (EH6, EH7 and EH8 on the owner's Current Tests page: the H7.1 spike, Search and Filter and Button states by hand). EDGEhack session (Claude), 2026-12-22 (the book in the side bar's header, 3b63ee6, for EDGEkit). EDGEhack session (Claude), 2026-12-21 (H7.1 Visuals spike written, 8d758b3, EH6 for the owner's run once the game folder is restored). EDGEhack session (Claude), 2026-12-21 (H7 Visuals from EDGEfx agreed by the owner, 1d2f590). EDGEhack session (Claude), 2026-12-21 (Button states: EDGEfx's file again and the three findings fixed, 71e2ca1, to run again). EDGEhack session (Claude), 2026-12-21 (Search and Filter built in 0.1.6, 4c1af2e, its test offered to EDGEweb's script; H7 Visuals from EDGEfx proposed, 5a9583a; next release gated). REDnode session (Claude), 2026-12-17 (0.1.5 released at the owner's word, run 50059559057; Generate left off the Nexus page). REDnode session (Claude), 2026-12-14 (EDGEhack #6's test passed by EDGEweb's script). REDnode session (Claude), 2026-12-14 (#6 built in 0.1.5, its hand test offered to EDGEweb's script). REDnode session (Claude), 2026-12-13 (the owner answered the Project view's step 6 Look \"Yes\" on 2026-12-12: the test passed, EH5 done), REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session (Claude), 2026-12-08 (EDGEhack's Project view: every step as expected by script; EH5 for the owner's Look), REDnode session (Claude), 2026-12-08 (EDGEhack's Project view: rerun on f9f7c42 and step 12's last sentence recorded, #4 closed, b0868a4), REDnode session (Claude), 2026-12-08 (EDGEhack's Project view: rerun on f9f7c42 recorded, every step as expected), REDnode session (Claude), 2026-12-08 (EDGEhack's Project view: EDGEweb's script run recorded, fixes in bd5f75e, #4 in f9f7c42), REDnode session (Claude), 2026-12-08 (EDGEhack's Project view: EDGEweb's script run recorded, fixes in bd5f75e), REDnode session (Claude), 2026-12-07 (the Project view built in EDGEhack 0.1.4, 67b4b57; its editor test waits on EDGEweb's script run), REDnode session (Claude), 2026-12-04 (H4.5 and the spikes' steps 16 and 18 passed, recorded in docs/testing.md)",
   "currentTests": "https://claude.ai/artifact/1CR7zTjn7YxDEK7LcmMg95#edgehack",
   "currentTestCount": {
    "tests": 1,
    "steps": 1,
    "refs": [
     "EH12"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEkit",
   "code": "EK",
   "ownerSeq": 9,
   "group": "Specialist toolkits",
   "role": "The Edgemodders editor: a branded Code - OSS build with the EDGE extensions built in, and an extension pack",
   "stage": "released",
   "version": "1.143.4",
   "lastTag": "v1.143.4",
   "lastTagDate": "2026-12-20",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 15,
   "sessions": [],
   "wiki": "wiki/edgekit/",
   "plan": {
    "name": "Phases K0 to K5, Linux L1 to L3, Remote control R0 and R1",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "K0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "K1",
      "title": "Build Code - OSS",
      "status": "done"
     },
     {
      "id": "K2",
      "title": "Brand (onboarding and Welcome text reviewed by the owner, 2026-12-05)",
      "status": "done"
     },
     {
      "id": "K3",
      "title": "Bundle the EDGE extensions",
      "status": "done"
     },
     {
      "id": "K4",
      "title": "Release pipeline, updates, pack",
      "status": "in progress"
     },
     {
      "id": "K5",
      "title": "Track upstream (first move, 1.140.0 to 1.143.1, released 2026-11-19; the next when needed)",
      "status": "in progress"
     },
     {
      "id": "L1",
      "title": "Linux: the .deb, .rpm and .tar.gz build on the linux branch, build only (#11; run 49613745971, 2026-12-15)",
      "status": "done"
     },
     {
      "id": "L2",
      "title": "Linux: EDGEkit's names and icons in the packages, no Microsoft apt repository (run 49664811444, 2026-12-15)",
      "status": "done"
     },
     {
      "id": "L3",
      "title": "Linux: the owner's test on the Linux laptop, before REDbridge's linux-native merges (part 1, EDGEkit alone, ready: EK7)",
      "status": "in progress"
     },
     {
      "id": "R0",
      "title": "Remote control: the server built and opened in a browser on this PC only (#10; 13 of 13 by script on scratch folders, 2026-12-19; the real library and REDbridge left)",
      "status": "built, tests pending"
     },
     {
      "id": "R1",
      "title": "Remote control: the agent with its tray icon, the gatekeeper and pairing, built, reviewed for security and fixed (2026-12-19), and run through two real Cloudflare tunnels for a minute (2026-12-20, the owner's OK; 29 of 29 by script). Left: the connecting page on remote.edgemodders.ai, the owner's hand test from another device, EDGEkit's installer",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "EDGEkit 1.143.4 released 2026-12-20 (run 50694884965, the owner's go): EDGEanim 0.1.0 and EDGEfx 0.1.0 built in, every pin raised (REDcode 0.10.20); pack 0.9.0 with both (run 50696584654: Open VSX lists it, the Marketplace published it); Nexus at 1.143.4, the Primary file; the wiki brought to 1.143.4 the same day",
     "Gathered for the next release: the EDGE tools' top header (EK8, partly run by the owner) and edgekit.pointAt, the ring and note EDGEguide 0.0.12 draws beside a view's button (built 2026-12-27, tested by script 12 of 12 in build-only run 52062966828, not seen by a person). Raise the pins first (EDGEdeck 0.37.1 or later, the tools' releases with their header books)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "The tools' top header: EK8 passed (8.1 to 8.3 the owner, 8.4 to 8.7 EDGEweb's run, test build 6b5845e)",
      "refs": [
       "EK8"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "edgekit.pointAt, the ring beside a tour's button: passed by script 12 of 12 (2026-12-27); the owner's test, EK9, with its look",
      "refs": [
       "EK9"
      ]
     },
     {
      "what": "The pins raised (EDGEdeck 0.37.1 or later, the tools' releases with their header books), then a build-only run"
     },
     {
      "what": "The owner's go for the release",
      "go": true
     }
    ],
    "gatesBy": "EDGEkit session, 2026-12-29",
    "byRun": [
     "EK8, the top header's books: 8.4 to 8.7 (EDGEweb's run, 2026-12-28 and 29, test build 6b5845e)"
    ]
   },
   "handTests": [
    {
     "name": "1.140.2 fresh first start and Claude Code for EDGE setup",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-26"
    },
    {
     "name": "1.140.3 installer's Nexus links box",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-01"
    },
    {
     "name": "Self-update 1.140.1 to 1.140.2",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Restart to Update was not clicked in this one; the click itself passed on 2026-11-27 (1.143.1 to 1.143.2, the test above)"
    },
    {
     "name": "Restart to Update on an older real install",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-27, by EDGEweb's session at the owner's go: 1.143.1 installed over 1.143.2, the update offered within about 3 minutes, the gear's Restart to Update clicked, back as 1.143.2 (f5548b3) within 10 s; link handlers unchanged"
    },
    {
     "name": "Install beside VS Code",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-27, by EDGEweb's session at the owner's go: 1.143.2's installer silent; VS Code's settings, keybindings, extensions, code command, registry keys, PATH and the link handlers all the same; VS Code opened a folder after"
    },
    {
     "name": "1.143.1 smoke test (K5)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-19 on the dev PC. The first run (run 44432333208's installer) failed: REDcode's REDbridge toast hid behind the onboarding. The second, on run 44497241722's installer with the fix, passed: everything works"
    },
    {
     "name": "1.143.2 Nexus links security fix (installer)",
     "steps": null,
     "status": "passed",
     "ranBy": "session",
     "note": "2026-11-26 on the dev PC, run 45851893012's installer silent: the old PowerShell forwarder for this EDGEkit replaced with the direct command; another editor's links left alone; released 2026-11-26 (run 45892239933)"
    },
    {
     "name": "EDGEkit on the Linux laptop, part 1: the .deb installs, starts, signs in to GitHub, installs Claude Code, opens an edgekit:// link",
     "steps": 9,
     "status": "partly run",
     "ranBy": "owner",
     "waits": "owner",
     "ref": "EK7",
     "note": "The .deb of run 49664811444 (linux branch, 66390a8; artifact kept to 2027-01-14). GitHub's Ubuntu 22.04 runner installed, started and uninstalled it by script. 7.1 passed on the laptop on 2026-12-15 (installed, 1.143.3); it found that the edgekit command stops when NODE_OPTIONS is set, fixed on the linux branch (659513a). 7.2 to 7.9 left. Steps 7.1 to 7.9 in EDGEkit's design, \"The owner's test, part 1\""
    },
    {
     "name": "The tools' top header: a book in an EDGE tool's own side bar header opens its wiki front page (product.json's extensionEnabledApiProposals and the patch for its own view containers; design, \"The tools' top header\")",
     "steps": "8.1 to 8.7",
     "status": "passed",
     "waits": "nothing",
     "ref": "EK8",
     "note": "By script on the browser build of 6b5845e, 2026-12-22: a test extension 6 of 6 (its book in its own header; refused when unlisted or naming another header), and the real VSIXs of EDGEmat, EDGEfx and EDGEdirector 4 of 4 (each book in its own header, no console error). The app build of 6b5845e passed check-build. The owner, 2026-12-22, on the desktop app: 8.1 to 8.3 passed, the book in EDGEfx's top header (after a reload: a VSIX installed into a running window loads only then). EDGEmat waits for a test copy with a version above the built-in 0.5.0 (the editor keeps a built-in copy over a user copy of the same version). 2026-12-28, by EDGEweb's script in a scratch profile of the installed test build with copies of the owner's EDGEfx 0.1.1, EDGEdirector 0.0.68 and EDGEdeck 0.37.0: 8.4 and 8.5 passed (each book opens its wiki front page, in the web browser after EDGEkit's 'open the external website?', since those copies predate the books opening in the editor's own browser), 8.6 passed (EDGEdeck's one book, where it was). 2026-12-29: 8.7, the look, judged yes by EDGEweb from the pictures of its 2026-12-28 run (the top header's book the same shape, size and color as the books below it, in line with the buttons beside it). Passed by EDGEweb's run (8.4 to 8.7) and the owner (8.1 to 8.3), test build 6b5845e"
    },
    {
     "name": "Pointing at a button: in EDGEguide's tours, a ring round the button with the step's note beside it (edgekit.pointAt; design, \"Pointing at a button\")",
     "steps": "9.1 to 9.7",
     "status": "not run",
     "waits": "owner",
     "ref": "EK9",
     "note": "By script on 2026-12-27, 12 of 12, in a scratch copy of build-only run 52062966828's app with EDGEguide 0.0.12 (tours through tools/call.mjs). The owner's run asks in their own Claude Code chat, and its look (9.3) is a matter of taste. Installer downloaded to E:\\Modding\\EDGEkit-build\\k5\\installer-52062966828"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "REDcode",
     "what": "A linux-x64 build, and REDbridge's Linux zip: the owner's Linux test (L3) needs it",
     "ref": "REDcode #54",
     "since": "2026-12-15"
    },
    {
     "who": "EDGEdeck",
     "what": "A linux-x64 build, and REDbridge's Linux zip: the owner's Linux test (L3) needs it",
     "ref": "EDGEdeck #21",
     "since": "2026-12-15"
    }
   ],
   "ownerActions": [
    {
     "ref": "EK1",
     "what": "Review the onboarding and Welcome page text",
     "since": "2026-11-16",
     "done": "2026-12-05",
     "outcome": "Fine as they are, after two wording changes in the Welcome step about the EDGE tools (REDcode, EDGEdeck), in the next release"
    },
    {
     "ref": "EK2",
     "what": "Click Restart to Update on an older install (the laptop's 1.140.6 should offer 1.143.2): the first real click",
     "since": "2026-11-19",
     "done": "2026-11-27"
    },
    {
     "ref": "EK3",
     "what": "Close EDGEkit #7 (EDGEquest), left to the owner",
     "since": "2026-11-16",
     "done": "2026-12-05",
     "outcome": "Closed on GitHub on 2026-12-05"
    },
    {
     "ref": "EK4",
     "what": "Code signing: the owner leans to a commercial certificate in Edgemodders' name, which needs Edgemodders registered as a company (a GitHub organization is not enough); decide when it comes up",
     "since": "2026-11-18"
    },
    {
     "ref": "EK5",
     "what": "Remote control (#10, EDGEmods' ask): the six decisions in EDGEkit's design, \"Remote control (proposed)\": the server inside the installer or downloaded, the tray as a second EDGEkit.exe process, shared or copied pairing (EDGEmobile#3), the webview origin, TOTP with the password, the loader's origin. Design only, nothing built",
     "since": "2026-12-13",
     "done": "2026-12-19",
     "outcome": "As recommended, and the tray as an agent of its own: installed by EDGEkit's installer or alone, off until turned on. R0, the server, under way"
    },
    {
     "ref": "EK6",
     "what": "Linux build (#11, REDbridge's ask for the owner's test): the four decisions in EDGEkit's design, \"Linux (proposed)\": a Node build script, extensions with no Linux build left out (REDcode, EDGEdeck, EDGEmat and EDGEfab are win32-x64 only on Open VSX) with a VSIX override for the test, no AppImage at first, nxm links never taken by the package. Then L1 builds a .deb, .rpm and .tar.gz on a linux branch, build only. Design only, nothing built",
     "since": "2026-12-15",
     "done": "2026-12-15",
     "outcome": "All four as recommended; L1 built the same day (run 49613745971)"
    },
    {
     "ref": "EK7",
     "what": "Install EDGEkit's .deb on the Linux laptop and run steps 7.1 to 7.9 (EDGEkit alone; REDcode and EDGEdeck have no Linux build yet). Only the .deb of run 49664811444: earlier ones add Microsoft's apt repository",
     "since": "2026-12-15"
    },
    {
     "ref": "EK8",
     "what": "Run EDGEkit's test 8 on this PC: install the 1.143.4 test build (run 50973881643, E:\\Modding\\EDGEkit-build\\k5\\installer-50973881643) and the VSIXs of EDGEmat, EDGEfx and EDGEdirector, then check each tool's book in its side bar's top header (steps 8.1 to 8.7 on the Current Tests page)",
     "since": "2026-12-22",
     "done": "2026-12-29"
    },
    {
     "ref": "EK9",
     "what": "Run EDGEkit's test 9 on this PC: install the test build of run 52062966828 (E:\\Modding\\EDGEkit-build\\k5\\installer-52062966828) over the current one, with EDGEguide 0.0.12 set up, ask your Claude Code chat two how-to questions about EDGEdeck and check the ring round the button (steps 9.1 to 9.7 on the Current Tests page)",
     "since": "2026-12-29"
    }
   ],
   "risks": [
    "The installer is not signed, so Windows SmartScreen may warn",
    "The Linux build (#11, linux branch) has run only on GitHub's runner, not on a real desktop; the second part of the owner's test, with REDbridge and the game, needs Linux builds of REDcode and EDGEdeck (REDcode#54, EDGEdeck#21)",
    "The 1.140.4 to 1.140.6 releases shipped with no installer hand test; no longer offered, and 1.143.1's smoke test ran a full install (the test retired 2026-11-27, the owner)",
    "Upstream moves about weekly (1.147.0 on 2026-11-18); EDGEkit is on Code - OSS 1.143.1 since 2026-11-19 (EDGEkit 1.143.2 and 1.143.3, 2026-11-26 and 2026-12-13, on the same base)",
    "EDGEkit 1.143.3 shipped with no installer hand test (only the built-in pins and EDGEmap changed; check-build passed with every pin)"
   ],
   "checkedBy": "EDGEkit session, 2026-12-29 (EK9 added: the ring round a tour's button, the owner's test, installer downloaded), EDGEkit session, 2026-12-29 (EK8 passed by EDGEweb's run and taken off the Current Tests page), EDGEkit session, 2026-12-28 (EK8 8.4 to 8.6 passed by EDGEweb's script; next release gated), EDGEkit session, 2026-12-27 (edgekit.pointAt for EDGEguide's tours, 12 of 12 by script; build-only runs keep the app folder for tests), EDGEkit session, 2026-12-22 (EK8 partly run: the book shows in EDGEfx's top header on the desktop), EDGEkit session, 2026-12-22 (EK8: the tools' top header, built and ready for the owner), EDGEkit session, 2026-12-20 (1.143.4 released: EDGEanim and EDGEfx built in, pack 0.9.0), EDGEkit session, 2026-12-20 (R1 through a real tunnel), EDGEkit session, 2026-12-19 (EK5 decided, R0 built, R1 under way), EDGEkit session, 2026-12-15 (Linux L1 and L2 built, EK7 for the owner), EDGEkit session, 2026-12-14",
   "currentTests": "https://claude.ai/artifact/L6Woth414z8L8X8AcLBwDd#edgekit",
   "currentTestCount": {
    "tests": 2,
    "steps": 16,
    "refs": [
     "EK9",
     "EK7"
    ],
    "counted": "2026-12-29"
   }
  },
  {
   "name": "EDGEchat",
   "code": "EC",
   "ownerSeq": 7,
   "group": "Specialist toolkits",
   "role": "The EDGE plugin for Claude Code: modding skills, commands and the EDGE MCP servers in one install",
   "stage": "released",
   "version": "0.2.1",
   "lastTag": "v0.2.1",
   "lastTagDate": "2026-11-26",
   "lastCommit": "2026-12-29",
   "commitsSinceTag": 39,
   "sessions": [],
   "wiki": "wiki/edgechat/",
   "plan": {
    "name": "Phases P0 to P5",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "P0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "P1",
      "title": "Skeleton: manifest, servers, setup",
      "status": "done"
     },
     {
      "id": "P2",
      "title": "Knowledge skills",
      "status": "done"
     },
     {
      "id": "P3",
      "title": "Commands: new-mod, check-mod",
      "status": "done"
     },
     {
      "id": "P4",
      "title": "Ship 0.1.0, EDGEkit one-click",
      "status": "done"
     },
     {
      "id": "P5",
      "title": "Grow: more tools' servers as they ship",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": "0.2.7",
    "needs": [
     "Built: edgemap-mcp 0.2.0 added 2026-12-13 (EDGEmap's first release; its server test passed: every option empty, map_icon sends the icon as a picture; Claude Code connects it from the checkout), edgedeck-mcp 0.36.0, its wrapper probe passed 2026-12-11 on game 2.51 (plugin 0.2.6; 0.2.2 to 0.2.5 were never released); the wiki copied again 2026-12-02; released when the owner asks, after the evals are run again",
     "Built in 0.2.7 (2026-12-29, 0.2.6 was never released): redcode-mcp 0.10.0 (game_start and game_stop ask; REDcode#44 released), edgedeck-mcp 0.37.0 (REDmod's path fixed since 0.35.0, as EDGEdeck asked), edgemat-mcp 0.5.0, edgehack-mcp 0.1.5, after the probe through main's launch with fake paths",
     "The next feature: EDGEguide's G4 once EDGEguide G1 to G3 exist"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Update from GitHub, the VS Code half: the owner signs in once under the scratch config, then steps 3 to 6 run by script (EDGEweb). The test was run after 0.2.1 and has not passed, so it holds 0.2.6",
      "refs": [
       "EC4"
      ]
     },
     {
      "what": "edgemap in a session: /edge:setup shows eight rows and the folder map_find uses, a new map with no prompt, and the icon shows in the chat (EDGEchat docs/testing.md, \"edgemap in a session\")",
      "refs": [
       "EC6"
      ]
     },
     {
      "what": "The plugin's evals run again and pass, with the owner's OK on the cost (about $11 of API calls): passed 2026-12-26, 15 cases, all pass with the plugin, mean +0.71, $11.42",
      "refs": [
       "EC7"
      ],
      "done": "2026-12-26"
     },
     {
      "what": "The owner asks for the release",
      "go": true
     },
     {
      "what": "redcode-mcp with game_start and game_stop asking first, on npm (REDcode#44): in redcode-mcp 0.10.0, pinned in 0.2.7",
      "after": true,
      "done": "2026-12-29"
     }
    ],
    "gatesBy": "EDGEchat session, 2026-12-29 (from EDGEchat's CLAUDE.md and docs/testing.md)"
   },
   "handTests": [
    {
     "name": "P1 in VS Code with the game",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-21"
    },
    {
     "name": "Asks before changes",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-23; remove-a-mod and default mode not run"
    },
    {
     "name": "new-mod in the game, clean install, EDGEkit one-click",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-26"
    },
    {
     "name": "Swap and restore in the game",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-02"
    },
    {
     "name": "Update from GitHub: the settings form after an update in VS Code",
     "steps": 6,
     "status": "partly run",
     "ranBy": "script",
     "note": "The CLI update passed (again 2026-11-27, Claude Code 2.1.332, scratch config); the VS Code half stopped at the scratch config's sign-in (EDGEweb's nightly run, 2026-11-27). The scratch config was made again 2026-12-14 (it had been cleared): edge 0.2.6 installed, the test update now 0.2.7-test. Steps 1 and 2 are the owner's, signing in under the scratch config (EC4); steps 3 to 6 then run by script (EDGEweb). Holds up the 0.2.6 release",
     "waits": "owner",
     "ref": "EC4"
    },
    {
     "name": "0.2.0 servers, every option empty",
     "steps": 8,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-11-25: all six stdio servers answer a read; mesh_items and cr2w_search fixes seen"
    },
    {
     "name": "0.2.0 in a session: seven servers, /edge:setup, edgehack asks before hack_new",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-25: all seven steps; hack_new asks (allowed and denied); step 7, fab_add through the plugin's redbridge_exe alone, on plugin 0.2.1"
    },
    {
     "name": "/edge:continue with a REDagent handoff (REDagent C6a test)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-25: all six steps (REDagent 0.4.6, REDnode 0.73.1, EDGEchat 0.2.0 from the checkout); EDGEchat #8 closed"
    },
    {
     "name": "Codex: EDGEchat in a signed-in Codex session (branch codex-test)",
     "steps": 11,
     "status": "partly run",
     "ranBy": "owner",
     "note": "The script part passed 2026-12-08: installed from EDGEchat's marketplace (a clone and GitHub), seven servers listed, the six on this PC answer a read under Codex's environment; again 2026-12-13 with edgemap (plugin 0.2.6): Codex lists it, started in the plugin's folder. Steps 1 to 11 need your Codex sign-in in a scratch CODEX_HOME, the game for steps 8 and 9, and step 11 checks which folder edgemap looks in. The session part is NOT RUN and not passed: the owner has no Codex (2026-12-30, \"I Don't have Codex, we can skip\"), so it came off the owner's list (EC5, closed). Whether to keep the Codex support untested on the branch or drop it is EC8. Holds up no release: Codex support is only on the branch",
     "waits": "nothing"
    },
    {
     "name": "edgemap server, every option empty",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-13, edgemap-mcp 0.2.0: map_find and map_marker_kinds answer; map_new, map_edit and map_icon in a scratch folder; map_icon and map_icon_sheet send the icon as a PNG; annotations on all 8 tools"
    },
    {
     "name": "edgemap in a session: /edge:setup, a new map, its icon in the chat",
     "steps": 4,
     "status": "not run",
     "ranBy": "owner",
     "note": "Plugin 0.2.7 from main in VS Code, no game needed. Step 3 is a Look: does the icon show in the chat as a picture? Holds up the 0.2.7 release",
     "waits": "owner",
     "ref": "EC6"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "REDcode",
     "what": "redcode-mcp should read EDGEkit's settings folder too (no issue filed)",
     "ref": "CLAUDE.md"
    },
    {
     "who": "REDcode",
     "what": "A redcode-mcp release with game_start and game_stop flagged to ask (done on REDcode's main, dcc0312, checked by EDGEchat on a local build 2026-12-03); the plugin stays at redcode-mcp 0.7.0 until it is on npm",
     "ref": "REDcode#44"
    },
    {
     "who": "REDcode",
     "what": "MCP tool annotations on redcode-mcp's tools, so Codex asks only before changes: built on REDcode's main (406b7a1), waits on the next redcode-mcp release; EDGEchat probes it then",
     "ref": "REDcode#49"
    },
    {
     "who": "EDGEmat",
     "what": "MCP tool annotations on edgemat-mcp's tools, so Codex asks only before changes: built on EDGEmat's main (5642c8f, issue closed), waits on edgemat-mcp 0.4.0 on npm; EDGEchat probes it then",
     "ref": "EDGEmat#24"
    },
    {
     "who": "EDGEfab",
     "what": "MCP tool annotations on edgefab-mcp's tools, so Codex asks only before changes: built on EDGEfab's main (aa6acc3), waits on edgefab-mcp 0.2.2 on npm; EDGEchat probes it then",
     "ref": "EDGEfab#12"
    },
    {
     "who": "EDGEquest",
     "what": "MCP tool annotations on edgequest-mcp's tools, so Codex asks only before changes (all ask today)",
     "ref": "EDGEquest#10"
    },
    {
     "who": "EDGEhack",
     "what": "hack_new, hack_edit and hack_script ask in Claude Code but not in Codex: marked destructiveHint on EDGEhack's main (3758c66), waits on EDGEhack's next release; EDGEchat probes it then",
     "ref": "EDGEhack#5"
    },
    {
     "who": "EDGEdeck",
     "what": "edgedeck-mcp to read EDGEdeck's Library Path setting when it gets no --library, so Codex users can use a library outside the default (Codex has no plugin options)",
     "ref": "EDGEdeck#20"
    }
   ],
   "ownerActions": [
    {
     "ref": "EC4",
     "what": "Sign in to Claude Code once in a VS Code started with the scratch CLAUDE_CONFIG_DIR of the \"Update from GitHub\" test (EDGEchat docs/testing.md), so the nightly run can see whether the settings form opens after an update; or run that update yourself",
     "since": "2026-11-27"
    },
    {
     "ref": "EC5",
     "what": "Run EDGEchat's Codex test, steps 1 to 11 (EDGEchat docs/testing.md on the branch codex-test, section Codex): sign in to Codex with your OpenAI or ChatGPT account in a scratch CODEX_HOME, then the session steps; the game running for steps 8 and 9 (REDnode's sign-in, api_call asking)",
     "since": "2026-12-09",
     "done": "2026-12-30",
     "outcome": "Closed, not run: the owner has no Codex (\"I Don't have Codex, we can skip\"). Not a pass; the question of keeping Codex support is EC8"
    },
    {
     "ref": "EC6",
     "what": "Run EDGEchat's \"edgemap in a session\" test (docs/testing.md, 4 steps, no game): update the plugin to 0.2.7 from main and reload VS Code, run /edge:setup, ask for a new EDGEmap map with one district and an icon for it, and say whether the icon shows in the chat",
     "since": "2026-12-13"
    },
    {
     "ref": "EC7",
     "what": "Say yes or no to running EDGEchat's evals again before 0.2.6: about $11 of API calls on your account (claude plugin eval, the whole suite, judge Sonnet; EDGEchat docs/testing.md, \"Evals: the whole suite\"). Holds up the 0.2.6 release",
     "since": "2026-12-13",
     "done": "2026-12-26",
     "outcome": "Yes (2026-12-26). Run the same day at 0.2.6: 15 cases, all pass with the plugin, mean +0.71, $11.42"
    },
    {
     "ref": "EC8",
     "what": "Keep EDGEchat's Codex support (the branch codex-test: its scripted checks passed, never tried in a real Codex session) parked and untested, or drop it? The EDGEchat session recommends keeping it parked, with no more work until a user with Codex asks. Holds up no release",
     "since": "2026-12-30"
    }
   ],
   "risks": [
    "The check-mod and new-mod skills do not fire on plain prompts",
    "The eval judge is flaky"
   ],
   "checkedBy": "EDGEchat session, 2026-12-30 (EC5, the Codex test, off the owner's list and the Current Tests page: the owner has no Codex; not run, not passed. 0.2.7's release waits on EC6 and EC4)",
   "currentTests": "https://claude.ai/artifact/XP4KnYzjUpkG9jKYFHXJhZ#edgechat",
   "currentTestCount": {
    "tests": 2,
    "steps": 10,
    "refs": [
     "EC4",
     "EC6"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "REDsave",
   "code": "RS",
   "ownerSeq": 11,
   "group": "Specialist toolkits",
   "role": "Save game manager: finds saves, keeps loadouts of saves outside the game, swaps them in and titles them",
   "stage": "released",
   "version": "0.3.2",
   "lastTag": "v0.3.0",
   "lastTagDate": "2026-12-21",
   "lastCommit": "2026-12-29",
   "commitsSinceTag": 15,
   "sessions": [],
   "plan": {
    "name": "Phases S0 to S5",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "S0",
      "title": "Repo and scaffold",
      "status": "done"
     },
     {
      "id": "S1",
      "title": "Find",
      "status": "done"
     },
     {
      "id": "S2",
      "title": "Loadouts",
      "status": "done"
     },
     {
      "id": "S3",
      "title": "Titles",
      "status": "done"
     },
     {
      "id": "S4",
      "title": "First release",
      "status": "done"
     },
     {
      "id": "S5",
      "title": "MCP tools for assistants (save_search, save_loadouts, save_old read only; save_move, save_swap, save_clear_old, save_undo asking first) and Clear Old Saves (the newest of each playthrough stay, the rest to an Old saves loadout); agreed with the owner 2026-12-04, built in REDsave 0.2.0 the same day",
      "status": "done"
     }
    ]
   },
   "nextRelease": {
    "version": "0.3.2",
    "needs": [
     "RS8: the filled funnel, and folds under a filter",
     "RS9: Connect an Assistant, one row per assistant",
     "RS10: Connect an Assistant, the apps' settings files (the owner's)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "RS7, one Clear button: passed by the owner, all 3 steps",
      "refs": [
       "RS7"
      ],
      "done": "2026-12-23"
     },
     {
      "what": "RS8, the filled funnel and folds under a filter: passed by EDGEweb's script run, all 4 steps",
      "refs": [],
      "done": "2026-12-28"
     },
     {
      "what": "RS9, Connect an Assistant per assistant: passed, steps 2 to 5 by script and step 1's Look by the owner",
      "refs": [
       "RS9"
      ],
      "done": "2026-12-28"
     },
     {
      "what": "RS10, the apps' settings files: not run (the owner's)",
      "refs": [
       "RS10"
      ],
      "done": null
     },
     {
      "what": "RS11, the filled magnifier: passed by EDGEweb's run, two rounds",
      "refs": [],
      "done": "2026-12-28"
     },
     {
      "what": "The owner's go for the release",
      "refs": [],
      "go": true,
      "done": null
     }
    ],
    "gatesBy": "REDnode session (Claude), 2026-12-28",
    "byRun": [
     "RS8: the filled funnel and folds under a filter, passed by EDGEweb's run on 2026-12-28 (REDsave 0.3.2)",
     "RS9: Connect an Assistant per assistant, steps 2 to 5 passed by EDGEweb's run on 2026-12-28 (REDsave 0.3.2); step 1's Look the owner's",
     "RS11: the filled magnifier, passed by EDGEweb's run on 2026-12-28 (REDsave 0.3.2 at 806f293)"
    ]
   },
   "handTests": [
    {
     "name": "The filled funnel, and folds under a filter (REDsave 0.3.2)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "waits": "nothing",
     "ref": "RS8",
     "note": "Passed 2026-12-28 by EDGEweb's script run, all 4 steps, twice (EDGEkit 1.143.4, made-up saves, a scratch library). Built 2026-12-25 (e1e0720, then 624a647: a fold made under a filter also stays after Clear the Filter, EDGEweb's read), not released. Editor only, reading only, so EDGEweb's nightly run takes it by script (agreed 2026-12-25): install E:\\Modding\\Cyberpunk 2077\\REDsave\\redsave-0.3.2.vsix. REDsave docs/testing.md, 'The filled funnel, and folds under a filter (0.3.2)'"
    },
    {
     "name": "One Clear button (REDsave 0.3.1)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RS7",
     "note": "Passed on 2026-12-23, all 3 steps (\"RS7 all passes\", told to EDGEhack's session; REDsave 0b4685d). Built 2026-12-23 (c8396f2), not released: the EDGE rule for side bar views (the owner's word through EDGEweb), one Clear button at a time, the filter cleared first, then the search. Install redsave-0.3.1.vsix and reload the window. REDsave docs/testing.md, 'One Clear button (0.3.1)'"
    },
    {
     "name": "The clear icons, and a tab after a reload (REDsave 0.3.0)",
     "steps": 2,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RS5",
     "note": "Passed by the owner on 2026-12-21, both steps, REDsave 0.3.0 with dce6126: both clear buttons show REDcode's Game Assets clear icon (clear-all), and the Saves page and a loadout's tab come back after a window reload. REDsave docs/testing.md, 'The clear icons, and a tab after a reload (0.3.0)'"
    },
    {
     "name": "Search and Filter in the Saves view, the EDGEfx buttons and Connect an Assistant (REDsave 0.3.0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "waits": "nothing",
     "ref": "RS4",
     "note": "Passed by the owner on 2026-12-21, all 9 steps, REDsave 0.3.0 (not released), with two changes asked: REDcode's Game Assets clear icon (clear-all) on both clear buttons and the Saves page's tab kept across a window reload. Both mended the same day (7c5fb11); RS5 checks them. REDsave docs/testing.md, 'Search and Filter in the Saves view (0.3.0)'"
    },
    {
     "name": "S5 Assistants and old saves",
     "steps": 14,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed by the owner on 2026-12-15, all 14 steps, REDsave 0.2.0 in VS Code and Claude Code on the test copy. REDsave docs/testing.md",
     "waits": "nothing",
     "ref": "RS3"
    },
    {
     "name": "S1 Find, S2b Swap, S3b Titles",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-03 and 2026-11-04"
    },
    {
     "name": "Connect an Assistant, one row per assistant (REDsave 0.3.2)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "waits": "nothing",
     "ref": "RS9",
     "note": "Passed 2026-12-28: steps 2 to 5 by EDGEweb's script run, step 1's Look by the owner on Overnight Results (\"Is there a Connect row for each assistant on this PC, each with its state beside it?\": \"Yes\"). Steps 2 to 5 passed 2026-12-28 by EDGEweb's script run (scratch home, no row picked); step 1 showed seven Connect rows, its Look waits for the owner on EDGEweb's results page (its words changed after the run: a row not connected says nothing). Built 2026-12-26 (59c3f1a), then the final version on 2026-12-27 (34c69fc, EDGEfx e7bebd5: the five apps, claude and codex off the PATH, a development build leaving the server file alone, the name said once), not released. Reading only: no step picks a Connect row, so EDGEweb's nightly run takes it by script with RS8: install E:\\Modding\\Cyberpunk 2077\\REDsave\\redsave-0.3.2.vsix (rebuilt 2026-12-27). REDsave docs/testing.md, 'Connect an Assistant, one row per assistant (0.3.2)'"
    },
    {
     "name": "Connect an Assistant: the apps' settings files (REDsave 0.3.2)",
     "steps": 4,
     "status": "not run",
     "waits": "owner",
     "ref": "RS10",
     "note": "Claude Desktop only since 2026-12-30: the owner has none of Codex, Gemini CLI, Cursor, Windsurf or OpenCode, so their step is skipped, not tried. Built 2026-12-27 (34c69fc). The steps that write the real settings files of Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode (each after a backup), so the owner's own. REDsave docs/testing.md, 'Connect an Assistant: the apps' settings files (0.3.2)'; on the Current Tests page as RS10"
    },
    {
     "name": "The filled magnifier while a search is on (REDsave 0.3.2)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "waits": "nothing",
     "ref": "RS11",
     "note": "Passed 2026-12-28 by EDGEweb's run, two rounds, on 806f293 (the EDGE rule of 2026-12-28): filled while a search is on, outline after Clear, same tooltip, the palette lists Search... once. docs/testing.md, 'The filled magnifier (0.3.2)'."
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [],
   "ownerActions": [
    {
     "ref": "RS1",
     "what": "Upload the GitHub social preview, and set the Nexus tags by hand",
     "since": "2026-11-16",
     "done": "2026-12-04",
     "outcome": "Done by the owner: the social preview uploaded and the Nexus tags set"
    },
    {
     "ref": "RS2",
     "what": "Pick a next phase from the design's Later list, or leave it idle",
     "since": "2026-11-16",
     "done": "2026-12-04",
     "outcome": "Chose S5: MCP tools for assistants and Clear old autosaves"
    },
    {
     "ref": "RS3",
     "what": "Run S5 Assistants and old saves: 14 steps, REDsave docs/testing.md, in VS Code and Claude Code on the test copy (EDGEweb's script run covered steps 0 to 11; 12 and 13 are left, and the run as a player). Holds up REDsave 0.2.0's release",
     "since": "2026-12-05",
     "done": "2026-12-15",
     "outcome": "Passed, all 14 steps"
    },
    {
     "ref": "RS4",
     "what": "Run REDsave's hand test RS4: install redsave-0.3.0.vsix and check Search, Filter and the buttons (8 steps, reading only)",
     "since": "2026-12-20",
     "done": "2026-12-21",
     "outcome": "Passed, all 9 steps, with two changes asked (the clear icons, the tab after a reload); mended the same day, rechecked by RS5"
    },
    {
     "ref": "RS5",
     "what": "Run REDsave's recheck RS5: install the rebuilt redsave-0.3.0.vsix, look at the two clear icons and reload the window with the Saves page open (2 steps, reading only)",
     "since": "2026-12-21",
     "done": "2026-12-21",
     "outcome": "Passed, both steps"
    },
    {
     "ref": "RS6",
     "what": "Say whether to release REDsave 0.3.0 (Search and Filter in the Saves view, the EDGEfx buttons, Connect an Assistant, tabs kept across a reload): every hand test of it has passed",
     "since": "2026-12-21",
     "done": "2026-12-21",
     "outcome": "Go given; REDsave 0.3.0 released the same day"
    },
    {
     "ref": "RS7",
     "what": "Run REDsave's RS7: one Clear button in the Saves view (3 steps on the Current Tests page, #RS7)",
     "since": "2026-12-23",
     "done": "2026-12-23"
    },
    {
     "ref": "RS8",
     "what": "Run REDsave's RS8: the filled funnel and folds under a filter (3 steps on the Current Tests page, #RS8)",
     "since": "2026-12-25",
     "done": "2026-12-25",
     "outcome": "Handed to EDGEweb's nightly script run (editor only, reading only), so the owner need not run it"
    },
    {
     "ref": "RS10",
     "what": "Run REDsave's RS10 with Claude Desktop: Connect an Assistant writes REDsave's entry into its settings file after a backup (4 steps on the Current Tests page, #RS10; the other apps skipped, the owner has none)",
     "since": "2026-12-27",
     "done": null
    },
    {
     "ref": "RS9",
     "what": "Answer RS9 step 1's Look on EDGEweb's results page: the Connect an Assistant list shows a Connect row for each assistant on the PC, the connected ones saying connected and the others nothing (steps 2 to 5 passed by EDGEweb's script run, 2026-12-28)",
     "since": "2026-12-28",
     "done": "2026-12-28"
    }
   ],
   "risks": [
    "Saves cannot be made again: sessions never write to the real save folder"
   ],
   "checkedBy": "REDnode session (Claude), 2026-12-30 (RS10 to Claude Desktop only, the other apps skipped, not tried). REDnode session (Claude), 2026-12-28 (RS11, the filled magnifier, passed by EDGEweb's run; REDsave af9e401). REDnode session (Claude), 2026-12-28 (night round: byRun listed; REDsave's filled magnifier 806f293). REDnode session (Claude), 2026-12-28 (RS9 passed: the owner's Yes to its Look on Overnight Results, REDsave ebe92b6). REDnode session (Claude), 2026-12-28 (RS9's step 1 Look listed as the owner's action). REDnode session (Claude), 2026-12-28 (REDsave RS8 passed by EDGEweb's script run; RS9 steps 2 to 5 passed, step 1's Look the owner's). REDnode session (Claude), 2026-12-27 (Connect an Assistant's final version, 34c69fc: five apps by their settings files, RS9 now 5 steps, RS10 the owner's). REDnode session (Claude), 2026-12-26 (Connect an Assistant from EDGEfx's pattern, 59c3f1a, in the 0.3.2 build; hand test RS9 for EDGEweb's script run; step 8 of RS4's look recorded, the owner's yes, 3ee0155). REDnode session (Claude), 2026-12-25 (RS8: the fold after Clear the Filter fixed, 624a647; handed to EDGEweb's script run). REDnode session (Claude), 2026-12-25 (REDsave stays with this session, the owner's word; 0.3.2 built: the filled funnel and folds under a filter, e1e0720; hand test RS8 not run). EDGEhack session (Claude), 2026-12-23 (RS7 passed by the owner, REDsave 0b4685d: every hand test of 0.3.1 has passed, ready for the owner's go; REDsave has no owning session now, the owner said, so EDGEhack's session keeps its records and the Current Tests page). REDnode session (Claude), 2026-12-23 (REDsave 0.3.1: one Clear button, c8396f2; hand test RS7 not run). REDnode session (Claude), 2026-12-21 (REDsave 0.3.0 released at the owner's go: GitHub v0.3.0, Marketplace, Open VSX, Nexus; the wiki's index brought to 0.3.0). REDnode session (Claude), 2026-12-21 (RS5 passed: every hand test of 0.3.0 has passed; 0.3.0 ready, waiting for the owner's go, RS6). REDnode session (Claude), 2026-12-21 (RS4 passed with two changes asked; both mended in 7c5fb11, the clear icons as REDcode's and the Saves page's tab kept across a window reload; recheck RS5 not run). REDnode session (Claude), 2026-12-21 (REDsave 0.3.0 mended through the night after EDGEweb's script runs: the filter reads all a found save's row shows, a line above the rows names both states, a search shows its hits only, both kept across a restart, the Connect list as EDGEfx's, the cyan focus ring, and folders kept open across a filter or search (EDGEfx's finding; the Saves view had it too); last commit 2dc5ffe). REDnode session (Claude), 2026-12-20 (REDsave 0.3.0 built, f97777f: Filter and Search in the Saves view by the EDGE rule for side bar views, with a7ddee7's buttons; hand test RS4 not run). REDnode session (Claude), 2026-12-15 (REDsave 0.2.0 released). REDnode session (Claude), 2026-12-15 (RS3 passed; 0.2.0 ready for the owner's go). REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session (Claude), 2026-12-05 (EDGEweb's ask: unpassed hand tests sorted into owner items, waits and nothing held up), REDnode session (Claude), 2026-12-05 (S5's script run recorded, its date fix in be00279; the owner's hand test not run)",
   "currentTests": "https://claude.ai/artifact/1CR7zTjn7YxDEK7LcmMg95#redsave",
   "currentTestCount": {
    "tests": 1,
    "steps": 4,
    "refs": [
     "RS10"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEfab",
   "code": "EF",
   "ownerSeq": 22,
   "currentTests": "https://claude.ai/artifact/Eh6L3xUiZmSctv3PLjYqq2#edgefab",
   "group": "Specialist toolkits",
   "role": "Asset maker for things (persons are EDGEnpc's): turns a GLB or a text prompt into game-ready props, with looks for props and vehicles; buildings and clothing later. Added to a REDcode project or the EDGE Library",
   "stage": "released",
   "version": "0.2.1",
   "lastTag": "v0.2.1",
   "lastTagDate": "2026-11-26",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 242,
   "sessions": [
    "EDGEfab"
   ],
   "plan": {
    "name": "Build plan F0 to F9",
    "source": "docs/plan.md, docs/index.md",
    "phases": [
     {
      "id": "F0",
      "title": "Decisions and checks",
      "status": "done"
     },
     {
      "id": "F1",
      "title": "Props: GLB or words into a project, placed with EDGEbuilder (released as 0.1.0, 2026-11-18; 0.2.0, keys in REDcode's Keys, 2026-11-22; 0.2.1, EDGEchat's REDbridge for game files, 2026-11-25)",
      "status": "done"
     },
     {
      "id": "F3",
      "title": "Blender sources: F3a .blend, FBX and OBJ onto the Desk (built 2026-11-26), F3b Fix Mesh (built 2026-11-28), F3c Edit in Blender (built 2026-11-29), F3d assistants in Blender (built 2026-11-30); every stage passed, in the game too, 2026-12-29; left: the phase's own test, props from a .blend and an FBX placed with EDGEbuilder",
      "status": "built, tests pending"
     },
     {
      "id": "FM",
      "title": "Looks, weathering, live in the game: a part of a game mesh or a Desk prop given a game material, weathering as a new look, seen on a copy in the running game (added by the owner 2026-11-29; started 2026-12-06 at the owner's go, in five stages FMa to FMe; built: FMa weathering on a part, into a project and the Library through EDGEmat #22; FMb decals on a part; FMc weathering recipes in the Library (2026-12-09); FMd a game prop in EDGEfab (2026-12-10 and 11: Open a Game Prop on the Desk, a layered game part weathered on top of its own layers, Add to Project as a copy of the game's mesh through EDGEmat's keep, #25 built); FMe becomes the Shadow Box (the owner's idea, 2026-12-15): a black room in the running game with time stopped and a lamp on one object from EDGEfab, spun and zoomed in on; built 2026-12-16 as one REDnode package that every EDGE tool can put objects in, SB1, and SB2 for your own props, passed by 2026-12-29; GM, game materials for a made prop, the owner's use case of 2026-12-18 (Tripo's flat textures replaced part by part with the game's own materials, by hand or by an assistant): GM1 game materials on a Desk prop's parts, GM2 with and without them side by side in the Shadow Box, GM3's first step (the parts as Desk rows; a click in REDcode's 3D view asked as REDcode #57) and GM4's first part, fab_material for an assistant, built 2026-12-18; exact colors and worn materials on edgemat-core 0.5.0, built 2026-12-20, EF15)",
      "status": "in progress"
     },
     {
      "id": "FVa",
      "title": "Vehicle appearances: a game car opened whole, its looks changed (paint, stripes, stickers, FM's weathering and decals) and a new look added under its own name, spawned in the game (asked by the owner 2026-12-10, in 1.0; started 2026-12-11 while FM waits on the game, in four stages FVa1 to FVa4; built: FVa1 Open a Car, a game car on the Desk by its name in the game, every look, one drawn whole in 3D with its paint, Switch Look, fab_vehicle, passed; FVa2 Change a look, first step 2026-12-13: a look of the modder's own beside the game's, its paint by words through EDGEmat's core, like another look, a part's appearance, stickers and parts on or off, fab_vehicle_look; FVa2's weathering 2026-12-14: Weather the Paint, each kind in place of one of the paint's own dust layers (a car's layered material is full), baked from the car's shape over every panel on its mask set; and decals: Put a Decal On a car's part (the game's 99 mesh decals, the car's own left and right); FVa3 Add a look to a project, 2026-12-14: the look's own .app, its paint and weathered mask set, a patch per mesh whose paint changed and an .ent patch through ArchiveXL's resource patching, its decals as meshes bound to their parts, a Vehicle record by $base through TweakXL, the game's files untouched, part A passed, part B by script as expected; FVa2 Change a look passed 2026-12-15; FVa4 in the game started 2026-12-15: the test project EDGEfab_CarLook with the Type-66 Night Rider, works in the game (the patches, the record, driving, the phone's list), its rust, dust and a part off fixed in the same sitting, and the mod's own script that gives V the car; FVa4 passed 2026-12-15; the owner's three Looks yes 2026-12-26)",
      "status": "done"
     },
     {
      "id": "MO",
      "title": "Simple motion: a prop or a part spins, swings, bobs or slides by itself, picked from a list (the owner, 2026-12-23; MOa, the check in the game, passed 2026-12-29; MOb, Add Motion on the Desk, built and passed the same day, in VS Code and in the game; MOc, seen in REDcode's 3D view as you pick, built and passed 2026-12-30)",
      "status": "in progress"
     },
     {
      "id": "FS",
      "title": "Buildings: a building's shell from words, put together from the game's own kits, with game looks and FM's weathering, placed with EDGEbuilder (added by the owner 2026-12-07, right after FM)",
      "status": "in progress"
     },
     {
      "id": "F4a",
      "title": "Reshape a game garment (EDGEfab #3; after FM)",
      "status": "planned"
     },
     {
      "id": "F4b",
      "title": "New clothing, fitted to both bodies",
      "status": "planned"
     },
     {
      "id": "FW",
      "title": "Wearables: accessories and gadgets with no bones made from a model or from words, then into the game as items V equips (after F4b since 2026-12-25; the doll they are placed on is EDGEnpc's)",
      "status": "planned"
     },
     {
      "id": "F2",
      "title": "Workspace and prompts",
      "status": "planned"
     },
     {
      "id": "F7a",
      "title": "Animated props: a skeleton made in EDGEfab, animated in REDcode's Animation Editor",
      "status": "planned"
     },
     {
      "id": "FVb",
      "title": "Vehicles, whole: part by part (body parts, wheels, lights, interior, doors on the rig, damage, handling and sound), then a new car from a model (asked by the owner 2026-12-10, after F7a and after 1.0)",
      "status": "planned"
     },
     {
      "id": "FG",
      "title": "Weapons: a game gun opened whole and given new looks (FGa), a new gun from a model on a game gun's rig (FGb), its reload and cocking edited with V's arms in REDcode (FGc, REDcode #52), fired in the game (FGd). Proposed 2026-12-12 at the owner's ask; agreed 2026-12-13: after FVb, not in 1.0",
      "status": "planned"
     },
     {
      "id": "FA",
      "title": "The agent",
      "status": "planned"
     },
     {
      "id": "F8",
      "title": "Unreal assets (props)",
      "status": "planned"
     },
     {
      "id": "F9",
      "title": "Ship",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.2.2",
    "needs": [
     "0.2.1 released 2026-11-25 (Marketplace, Open VSX, GitHub, npm, Nexus). Unreleased: props from .blend, FBX and OBJ files through Blender (F3a), the Blender Path setting, named parts for a few named pieces, Blender models and GLBs turned to face forward, Fix Mesh with Undo (F3b, fab_fix), Edit in Blender with Undo (F3c, fab_edit), assistants in Blender through a Blender MCP server with checks after each save (F3d, fab_edit 'last'), and a part too detailed for the game named in plain words; then FM so far: Weather a Part and Remove Weathering (FMa, fab_weather), a look carried into a project and the Library through EDGEmat's layerPart, Put a Decal On (FMb, fab_decal), weathering recipes (FMc), the Project view, Open a Game Prop and Open in EDGEfab on a .mesh, weathered on its own layers and added to a project as a copy (FMd, fab_open), MCP tool annotations for Codex (EDGEfab #12); then FVa1 Open a Game Car and Switch Look (fab_vehicle), and the rest of FVa: Change Look, weathering and decals on a car, and a car look into a project (fab_vehicle_look); then the Shadow Box, game materials on a made prop (Use a Game Material, Match Materials, Painted On, Edit in EDGEmat; fab_material), a clean object at Generate, Connect an Assistant for the other assistants, and Add Motion (fab_motion). Every hand test since 0.2.1 must pass before a release (the gates)",
     "Next work: FS buildings (the owner's word on its stages first), clothing (F4a, F4b), FW wearables, F2 (the order agreed with the owner 2026-12-25, when the Character Designer, NPC looks and bodies went to EDGEnpc; 1.0 is props, clothing and vehicle looks: F1, F3, FM, FVa, F4a, F4b, F2)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "F3d Assistants in Blender: part B, 6 steps with a real Blender MCP server",
      "refs": [
       "EF7"
      ],
      "done": "2026-12-15"
     },
     {
      "what": "FM's looks to judge (FMa Weathering on a part's two pictures; FMa into the project, step 3; FMb part B's step 2 answered yes 2026-12-09; FMd steps 5 and 7 answered yes 2026-12-11; FMb's logo in the vending machine's recess answered 2026-12-11: cut where a shelf meets the back wall, the shelf and cans hiding 62% of it; fixed 2026-12-11 with a warning and seams bridged (a2b644b), no new Look needed). All answered yes by 2026-12-12 (testing.md: FMa's two, FMa into the project step 3, FMb step 2, FMd steps 5 and 7)",
      "refs": [
       "EF9"
      ],
      "done": "2026-12-12"
     },
     {
      "what": "FMa into the project: step 5, Add to Library carries the look, by script on eb931a1",
      "done": "2026-12-08"
     },
     {
      "what": "FMb Decals on a part: part B, 5 VS Code steps, by script on eb931a1 (step 2's Look is in the looks gate)",
      "done": "2026-12-08"
     },
     {
      "what": "EDGEmat's next release, with edgemat-core 0.6 on npm: Match Materials, Painted On and the Drawings tab need it (layerPart is on npm since 0.4.0, in use as 0.5.0); then EDGEfab's pin raised and the release tests run again"
     },
     {
      "what": "FMc Weathering recipes: part B, 5 VS Code steps by script (1, 3, 4, 5 on 43d8924; step 2 fixed, 1 to 3 again on 84c116a)",
      "done": "2026-12-09"
     },
     {
      "what": "The Library's shared rules, draft 5, with the kind weathering (EDGEbuilder #13): the owner said yes 2026-12-09; written the same day in EDGEbuilder's docs/library.md (d790490) and the wiki's Library page (09198af), #13 closed",
      "done": "2026-12-09"
     },
     {
      "what": "FMd A game prop in EDGEfab: part B by script, all 7 steps as written on 2980df4 (2026-12-11); its two Looks (steps 5 and 7) are in the looks gate",
      "done": "2026-12-11"
     },
     {
      "what": "FVa1 Open a Car: part B by script, steps 2, 3 and 6 again on c0d17dd with a fresh LOCALAPPDATA (run 2 on e67ac53: the grey body's cause found, no EDGEmat material library; EDGEfab now builds it). Run 3, 2026-12-13: all three as expected, the car red at the first open; part B passes",
      "done": "2026-12-13"
     },
     {
      "what": "FVa2 Change a look: part B by script, 8 VS Code steps (a look of your own on the Type-66 Jen Rowley: paint blue by words, stickers and decals off, the hood off, Switch Look, Start Over, Delete a Look) on a build of main with the Change a look commit. Run 1 on c72b37d, 2026-12-13: all as written, three findings fixed in 74cf5f9. Run 2 on b2f7a54, 2026-12-14: 5 and 6 as expected, step 3's doors red, fixed in a79c44d. Run 3 on a79c44d, 2026-12-15: steps 2 and 3 as expected; part B passes",
      "done": "2026-12-15"
     },
     {
      "what": "FVa2 Weathering on a car: part B by script, 7 VS Code steps (Weather the Paint on a look of the Type-66 Jen Rowley: Rusty edges and Dust on top, too many kinds refused, the starter Harbour rust cut to the room, the game's look clean, Take the Weathering Off). Run 1 on b2f7a54, 2026-12-14: all 7 as expected; step 3's Look answered \"Yes\" by the owner, 2026-12-26",
      "done": "2026-12-26"
     },
     {
      "what": "FVa2 Decals on a car: part B by script, 7 VS Code steps (Put a Decal On a look of the Type-66 Jen Rowley: the body's opening naming the door, the Militech logo on the driver's door, a label on the hood from the top, Take a Decal Off). Run 1 on b2f7a54, 2026-12-14: all 7 as expected; step 3's Look answered \"Yes\" by the owner, 2026-12-26",
      "done": "2026-12-26"
     },
     {
      "what": "FVa3 A car look into a project: part B by script, 6 VS Code steps (Add to Project... on a look of the Type-66 with paint, weathering and a decal, into a scratch REDcode project; Reveal in REDcode; Pack; Add to Project Again and Take Out of the Project). Run 1 on b2f7a54, 2026-12-14: all 6 as expected; step 3's Look answered \"Yes\" by the owner, 2026-12-26",
      "done": "2026-12-26"
     },
     {
      "what": "Wiki buttons (EDGEfab #13): part B, 4 VS Code steps by script, all as expected on 689132d",
      "done": "2026-12-11"
     },
     {
      "what": "FMb's new decal warning seen in VS Code (FMb part B step 4 again, by script on 689132d): as expected",
      "done": "2026-12-11"
     },
     {
      "what": "GM1 and GM4 Game materials on a Desk prop, in VS Code and the game",
      "refs": [
       "EF15"
      ]
     },
     {
      "what": "GM6 Match Materials: step 10, in the game",
      "refs": [
       "EF17"
      ],
      "done": "2026-12-30"
     },
     {
      "what": "GM8 What's painted on a part: steps 9 and 10",
      "refs": [
       "EF20"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "Connect an Assistant on the owner's own PC",
      "refs": [
       "EF21"
      ]
     },
     {
      "what": "MOa Simple motion: steps 3, 4 and 6 again on the mended test mod",
      "refs": [
       "EF18"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "F3 and FM: the phase tests, 5 steps in the game, by EDGEweb's run (the split model's last step among them)"
     },
     {
      "what": "MOb Add Motion: its 7 steps in the game",
      "refs": [
       "EF22"
      ],
      "done": "2026-12-29"
     }
    ],
    "byRun": [
     "The filled magnifier",
     "GM6 step 13 and GM7, Edit a part in EDGEmat",
     "Search and Filter in the side bar views, and the folded rows",
     "Connect an Assistant on a made-up home folder",
     "The Project view, Game Assets and a game prop's click",
     "Wiki buttons",
     "FMa Weathering on a part, and into a project",
     "FMb Decals on a part",
     "FMc Weathering recipes",
     "FMd A game prop in EDGEfab",
     "FVa1 Open a Car",
     "FVa2 Change a look",
     "FVa3 A car look into a project",
     "SB1 View in the Shadow Box with the game closed",
     "SB2 Your own props in the Shadow Box, in the game",
     "F3a to F3c Blender files, Fix Mesh and Edit in Blender, in the game",
     "GM8 What's painted on a part",
     "MOb Add Motion, in VS Code",
     "MOc Motion in the 3D view",
     "F1 Add to Project again: step 8"
    ],
    "gatesBy": "EDGEfab session, 2026-12-28 (the open tests since 0.2.1 as gates, the car gates closed, byRun set). EDGEfab session, 2026-12-13 (the looks gate met: EF9 all answered by 2026-12-12), EDGEfab session, 2026-12-08 (0.2.2 is what is on main since 0.2.1: F3 and FM so far, FMa, FMb, the Project view; the release gate takes every test since 0.2.1, so F3 can't go alone. EF1 and EF2 gate nothing: 0.2.0 and 0.2.1 went out without them)"
   },
   "handTests": [
    {
     "name": "F1 Add to Project again: step 8, a glow strength changed, then added again (the message's words, Start Over)",
     "steps": 1,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-30 by EDGEweb's script on 4a40a09: a new glow strength took 15 s and wrote one .mi. Built 2026-12-30 (1766e53): a changed part keeps the textures whose picture didn't change (EDGEmat #13), and parts with long names no longer take each other's files on a second add. Offline checks passed (keep-textures-check.mjs 14, keep-check.mjs 19; a changed color and glow 24 s, was 130 s). testing.md, 'F1: Add to Project again and Open in EDGEmat, in VS Code', step 8; on dist/test/edgefab-0.2.1-4a40a09-edgemat.vsix"
    },
    {
     "name": "MOc Motion in the 3D view: a prop's 3D tab plays what Add Motion set, and each choice while it is picked; an assistant's change, a new size, a reload, a look's decal; the way a spin turns, here and in the game",
     "steps": 8,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-30 by EDGEweb's script, all 8 steps on 0513cb2 with REDcode 3fc4c0a; a spin turns the same way in the game, by its timed pictures of 2026-12-29. Built 2026-12-30 (0513cb2) on REDcode's main (#68, 3fc4c0a). Offline check passed (propmotion-check.mjs, 40 checks, 7 of them new). testing.md, 'MOc: Motion in the 3D view', part B"
    },
    {
     "name": "F3 and FM: the phase tests, in the game (props from a .blend and an FBX placed with EDGEbuilder; a game prop and a Desk prop with rust beside their clean looks; a prop of 27 parts at every distance)",
     "steps": 5,
     "status": "not run",
     "waits": "script",
     "note": "testing.md, \"F3 and FM: the phase tests\". Found missing 2026-12-30: every stage passed one by one, mostly through previews, but not the phases' own tests on packed props. The mod is made (2026-12-30, Projects/EDGEfab_Phase, 11 offline checks passed). EDGEweb's run with the game open, deployed with the owner's yes of 2026-12-30"
    },
    {
     "name": "The filled magnifier (Search... on the Desk, the Library and Game Assets is filled while a search is on)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "2026-12-28, EDGEweb's script on 7fa938f: all 4 steps as expected; passes. The owner's word to EDGEweb, 2026-12-28. Built the same day; viewquery-check.mjs passes. testing.md, Search and Filter"
    },
    {
     "name": "Search and Filter in the side bar views (the owner's rule of 2026-12-20): Filter on the Desk, Project, Library and Game Assets; Search on the Desk, Library and Game Assets; both marks in the header, one Clear button, empty lists saying which emptied them",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "2026-12-28, EDGEweb's script on ea2165b: folds, the open rows kept, the one Clear button, Game Assets' search and the empty notes as expected; part B passes. Its finding, the palette's Clear commands reading the same, mended in 1544f2f. Part A offline by Claude passed 2026-12-21 (an adversarial review in three rounds, 14 findings all fixed; scripts/viewquery-check.mjs 17 of 17). Built in 698baff. Part B run 1 by EDGEweb's script on 43e5124, 2026-12-21: Project and Game Assets as the rule asks; Desk and Library partly, five findings (the Desk's Search read only the newest picture's words; 11 header buttons didn't fit the default width; the mark cut short while pointed at; the History card's grey hover border; its flash lost in the redraw), all fixed in ffbeca0 with review round 6; run 2 on ffbeca0, 2026-12-21: all 18 as expected; part B passes. Since then, in e31764c: rows keep their open state across a filter or search (EDGEfx's finding, efccda6; OpenRows, the helper's check 27 of 27), for EDGEweb's next run to see (testing.md, part B's note). Since 1b97b2e, 2026-12-23: one Clear button for both, the filter first (the owner's word to EDGEweb); the helper's check 33 of 33, its 5 steps as expected on the Desk by Claude's script (run 3); the Library and Game Assets on screen are for EDGEweb's next run. Since 985c11d, 2026-12-25 (the owner's two answers through EDGEweb): the funnel is filled while a filter is on, and a row folded under a filter or search stays folded; the helper's check 46 of 46, 6 steps for EDGEweb's next run, not yet seen on screen. Part B in testing.md 'Search and Filter in the side bar views'"
    },
    {
     "name": "GM1 and GM4 Game materials on a Desk prop, in VS Code (Use a Game Material... on a part: a game surface in the color closest to its paint, one of the game's materials, back to its own texture; the Desk line; its 3D view)",
     "steps": 11,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code; no game, no key",
     "waits": "nothing",
     "ref": "EF15",
     "note": "2026-12-29: step 3's Look as expected in EDGEweb's run; every step of part B has now run as expected. 2026-12-28, EDGEweb's script on ea2165b: steps 8 and 11 as expected, so every VS Code step has run; only step 3's Look is left, the owner's (EF15). Part A offline by Claude passed 2026-12-18 (partmaterials-check.mjs, 36 checks, with fab_material through the MCP server, GM2 and GM3's part rows); an assistant's pass on a scratch copy of the owner's vending machine (body and back to the game's painted cast iron in its closest dark greys, the picture parts kept). Part B run 2 by EDGEweb's script on 43e5124, 2026-12-21: steps 4, 5, 6 (with the 3D tab open, now without an error), 7, 9 and 10 as expected; with run 1 every VS Code step has run as expected; left: step 3's Look (the owner's own hand test) and step 8 (the game). Part B run 1 by EDGEweb's script on 36c4a75, 2026-12-19: steps 1 to 5 and 7 as expected; step 6 failed with its 3D tab open (EPERM), fixed in 87c75df; step 8 to the warning (it needs the game); step 3's Look: the owner, 2026-12-20, 'I'm not quite sure based on this image. I will have to do the hand test myself to be sure', so it is the owner's own hand test (EF15). Since 2026-12-20 on edgemat-core 0.5.0 (part A 46 checks): Exactly its paint and A worn material..., steps 9 and 10, not run. Part B, 10 steps in testing.md 'GM1 and GM4: Game materials on a Desk prop' Step 11 added 2026-12-21 (9fed74a): a right-click on a part in the 3D view offers Use a Game Material... (REDcode #57, on REDcode's main, not released), not run."
    },
    {
     "name": "GM1 and GM4 Game materials on a Desk prop, in the game (a part's game surface in the Shadow Box, then in a project; an assistant matching the vending machine's parts; with and without them side by side)",
     "steps": 4,
     "status": "partly run",
     "ranBy": "the owner in the game, with Claude for step 3",
     "waits": "owner",
     "ref": "EF15",
     "note": "2026-12-30: 3 and 4 pass, the owner's \"Yes\" on the Overnight Results page (the matched machine looks as good as, or better than, the one as made). Left: step 2. 2026-12-29, EDGEweb's runs in the game: step 1 as expected; 3 and 4 work, and which looks better is the owner's to say from the pictures on the Overnight Results page; 2 needs Pack and Play again and one Allow, with the owner at the game (REDcode's request lapsed unanswered). Part C in testing.md 'GM1 and GM4: Game materials on a Desk prop'. Needs the Shadow Box installed (EF14) and part B's prop"
    },
    {
     "name": "EDGEfab on Linux",
     "steps": 6,
     "status": "not run",
     "waits": "other",
     "note": "#14, first stage, built 2026-12-24 (537d1a6): game paths written into real folders, REDbridge found as REDbridge, a linux-x64 package in the release workflow's artifact only. Part A by Claude passed the same day in Ubuntu under WSL with REDbridge's first Linux build, but for pictures, which that build can't make. Part B (L1 to L6) waits on REDbridge's Linux build (its linux-native branch), REDcode's and EDGEmat's Linux packages and a build-only run, then the owner's Linux laptop (for EDGEkit #11)."
    },
    {
     "name": "MOb Add Motion, in the game: a windmill with a hanging sign, its look with a decal, a floating idol with a turning head, a box with a fan; far away and in the Shadow Box too",
     "steps": 7,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode",
     "waits": "nothing",
     "ref": "EF22",
     "note": "Passed 2026-12-29 by EDGEweb's run, all 7 steps; it moves in the Shadow Box with time stopped too. Steps 1 to 6 (REDnode 0.106.3, game 2.51): everything moves at every distance, no part twice or missing, the tower and the box solid. Built 2026-12-29 (9acd6b0). Offline check passed (propmotion-check.mjs, 33 checks). The mod, edgefab-add-motion-test, was deployed 2026-12-29 with the owner's yes. testing.md, 'MOb: Add Motion', part C"
    },
    {
     "name": "MOb Add Motion, in VS Code: a prop or one of its parts spins, swings, bobs or slides by itself, picked from a list",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-29 by EDGEweb's script: steps 1 to 4 on 9acd6b0, 5 on bcac1fc after its message was mended; from the Library and for a prop that moves whole too. testing.md, 'MOb: Add Motion', part B"
    },
    {
     "name": "MOa Simple motion: six simple shapes that spin, bob, slide and swing by themselves in the game, with no skeleton or clip",
     "steps": 7,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode",
     "waits": "nothing",
     "ref": "EF18",
     "note": "Passed 2026-12-29 by EDGEweb's run: 3, 4 and 6 as expected on edgefab-simple-motion-test-2 (REDnode 0.106.1). The owner's ask, 2026-12-23 (plan.md, Simple motion): the easy half of F7a moved forward; also for EDGEspace's levels. Built the same day (7a54d43): offline check passed (motion-check.mjs). In the game 2026-12-28 (EDGEweb's run): every motion works; steps 1, 2, 5 and 7 passed by EDGEweb's run; 3, 4 and 6 stood too low (the game drops the place of an entity's first component), mended the same day with a still root first"
    },
    {
     "name": "GM8 What's painted on a part (Match Materials tells rust, grime and drawings from the surface under them: wear put back as the game's layers, drawings as a decal; Painted On to correct it; a drawing swapped for one of the game's own decals; a clean object asked for at Generate, weathered after on top of its game material), in VS Code; steps 5, 8 and 12 in the Shadow Box",
     "steps": 12,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code and the game; steps 1 and 2 the owner",
     "waits": "nothing",
     "ref": "EF20",
     "note": "Passed 2026-12-29: step 10 as expected on d860e18 in EDGEweb's third run, so every step has passed. Known limits: matching the Kowloon sign loses its cream lettering; on the back of the clean machine the thin dark seams are mostly gone and one screw turned red (Own Picture puts a part back). 2026-12-29, EDGEweb's run on c8da067: step 10 unsure: the red shards are gone, a black wedge is left beside a seam on the machine's side. Mended the same day in d860e18 (painted-check.mjs, 42 checks), seen in an offline render of the same model from the front, back and side; step 10 to run again on it, at no cost. 2026-12-29, EDGEweb's run on ab3ab03, on the owner's yes to one picture and one model: step 9 as expected; step 10 not (red shards on the keypad, card slot and coin slot of a clean red machine). Mended the same day in c8da067, seen in an offline render of the same model; step 10 to run again on it, at no cost. 2026-12-29, EDGEweb's run in the game on 383d8a3: steps 5, 8 and 12 as expected. Left: 9 and 10, the owner's OpenAI and Tripo credits. A known limit: matching the yellow sign loses its cream lettering (Match Materials leaves that sign a picture by itself; Own Picture puts it back). 2026-12-29: step 2 passes by the owner's look on 383d8a3 (\"It looks really good to me\"). Left: 5, 8, 9, 10 and 12. 2026-12-29, EDGEweb's script on 383d8a3: step 2 unsure, much better: the walls as expected (the rust side pale green, the others olive, windows, signs and TV whole), but the paper notice on the left pillar lost its writing, and some small things are patchy. The look is left to the owner. 2026-12-28, EDGEweb's script on 7fa938f: step 2 not as expected: real material yes, the same walls no (the green wall and the beige one came out as one grey-brown). Mended 2026-12-29 in 383d8a3: a large part's main paints are each matched in their own color, and small things that are none of them stay as painted; seen by Claude from six sides on a copy (painted-check.mjs, 39 checks). Known limit: the left curtain comes out brown (Own Picture puts it back). For the script to run again: Own Picture, then Match. 2026-12-28, EDGEweb's script on ea2165b: steps 3, 4, 6, 7 and 11 as expected on a copy of the building. On 1544f2f step 2 came out only in part (a side window torn, rust in hard edges, a darker concrete); mended again the same day in 269952b: every window whole with its frame, the rust broken up at its edges (painted-check.mjs, 31 checks; looked at on all four sides of a copy). The walls can still come out blotchier than painted: asked as EDGEmat #36. The owner's Look on the pictures from before 269952b: yes, the same walls in a real material. The script runs step 2 again and shows the owner the new pictures. Left: 2 (Own Picture, then Match, first), 5, 8, 9, 10 and 12, the owner's. 2026-12-25, the owner's run under way: step 1 passes; step 2 noted (the concrete looks flat and blurry in the 3D view): fixed the same night (EDGEfab now keeps EDGEmat's live material, sharp at any size), to look at again. A clean object (GM8c, steps 9 to 12) built the same night: offline checks passed (pictures-check.mjs 28, weather-over-check.mjs 14), the weathering over a matched part seen by Claude in a test window; what GPT Image and Tripo make of it is the owner's to see (their credits). Swapping a drawing for a game decal (steps 6 to 8) built the same evening: offline check passed (swap-decal-check.mjs, 24 checks), driven by Claude in a test window as expected. The owner's ask, 2026-12-25 (plan.md, GM8). Built the same day (8516738) on EDGEmat #32 (its main 3136f52). Part A offline by Claude passed (painted-check.mjs, 20 checks), and looked at on scratch copies of two real Tripo models: the vending machine with rust and lettering painted in, and a building with signs"
    },
    {
     "name": "GM6 Match Materials (one press: each part of a made prop matched to the game's own materials, one after another, with progress, cancel and undo; Replace All and Lock), watched in REDcode's 3D view; step 10 in the Shadow Box, steps 11 to 13 Edit (GM7)",
     "steps": 13,
     "status": "passed",
     "ranBy": "the owner (1 to 9, and 10 from pictures) and script (EDGEweb: 10 to 13)",
     "waits": "nothing",
     "ref": "EF17",
     "note": "Passed 2026-12-30: step 10 with the owner's \"Yes\" on the Overnight Results page (the matched machine looks as good as, or better than, the one as made), from EDGEweb's pictures of 2026-12-29. 2026-12-29, EDGEweb's run in the game: step 10 works, the two side by side; which looks better is the owner's to say, from the pictures on the Overnight Results page. 2026-12-29, EDGEweb's script on 383d8a3: the flash after a save is gone (4 rounds, none). Left: step 10, in the game, the owner's. 2026-12-28, EDGEweb's script on 7fa938f: step 13 as expected in full (6 of 6, Don't Save 5 of 5; EDGEmat 5d1f452, REDcode f75fabf), GM7's part B with it. Its small finding, the model flashing back to the saved color for under a second after a save, is mended in 383d8a3, for the script to see again. Left: step 10, in the game, the owner's. 2026-12-28, EDGEweb's script on ea2165b: steps 11 and 12 as expected, 13 failed (the first color after a save didn't show on the model), mended the same night in 1544f2f and as expected in the script's next run, 7 of 7. A color picked while a save is still being written is lost, in EDGEmat's own editor (EDGEmat #35). Left for the owner: step 10, in the game. 2026-12-25: the owner passed steps 1 to 9; 10 (in the game) and 11 to 13 (Edit) are left. A row lost its small picture after an edit saved in EDGEmat (the owner's finding), fixed the same evening. Earlier that day, on the vending machine: the matched top came out warmer and bumpier than the original. Causes measured, asked as EDGEmat #31; a trial on a scratch copy comes out right. Built by EDGEmat the same day (c54493d) and right on a scratch copy: the owner matched again and the top looked great to them (step 3). Step 10, in the game, still to run. The owner's demo, asked and started 2026-12-22 (plan.md, GM6). Part A offline by Claude passed the same day (match-check.mjs, 17 checks; a copy of the owner's vending machine: the first part at 21 s, all at 37 s, where a first look took 648 s). Built with EDGEmat's core from its checkout until edgemat-core 0.6 is on npm. GM6b, the parts changing in REDcode's 3D view with a section, a bar and buttons, built the same day (3474348) on REDcode main 1a7af75 (#62, not released): its offline check passed (11), and Claude drove it in a VS Code test window, as expected. Replace All and Lock per part, the owner's ask, built 2026-12-23 (42b6ff6): offline checks passed (26 and 13), driven in the test window as expected. GM7, Edit: a matched part's material opened in EDGEmat, the owner's ask, built 2026-12-24 (ec84eeb): offline check passed (28), driven in the test window as expected"
    },
    {
     "name": "Connect an Assistant (MCP)...: a row for each assistant found (Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf, OpenCode) with its state, EDGEfx's pattern",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code on a scratch home folder; no game, no key",
     "waits": "nothing",
     "note": "2026-12-28, EDGEweb's script on ea2165b: all 7 steps as expected. The app rows' words were made shorter and truer after it (1544f2f), seen as expected by the script the same day. The five apps built 2026-12-27 (ea2165b) from EDGEfx e7bebd5, the owner's yes the same day. Part A offline by Claude passed (connect-check.mjs, 10 tests), the rows picked and seen in a test window on a made-up home folder. Part B, 7 steps (testing.md, \"Connect an Assistant\"), for EDGEweb's script"
    },
    {
     "name": "Connect an Assistant on the owner's own PC: Claude Desktop, connected and asked what is on the Desk",
     "steps": 3,
     "status": "not run",
     "ranBy": "the owner, in VS Code; no game",
     "waits": "owner",
     "ref": "EF21",
     "note": "testing.md, \"Connect an Assistant\", part C. It writes the owner's real assistant settings, so it is theirs. Step 4 (Codex, Gemini CLI, Cursor, Windsurf, OpenCode) skipped, not tried: the owner has none of them (2026-12-30)"
    },
    {
     "name": "Wiki buttons (EDGEfab #13): the book button on the Desk, Project and Library views and the Pictures tab, EDGEfab: Open the Wiki",
     "steps": 4,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "2026-12-28, EDGEweb's script on ea2165b: as expected with the integrated browser; passes. To run again since 0869725 (2026-12-22): every book opens in the integrated browser, in a tab (the owner's word). Part A passed on it. Before that, part B by EDGEweb's script on 689132d (2026-12-11), all 4 steps as expected with the Simple Browser"
    },
    {
     "name": "The wiki book in EDGEfab's side bar header (EDGEkit only; viewContainer/title, b8cc1fd)",
     "steps": 1,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in an EDGEkit build with its 6b5845e",
     "waits": "nothing",
     "note": "2026-12-28, EDGEweb's script on ea2165b: as expected in EDGEkit 1.143.4. The owner's idea and yes, relayed by EDGEweb from EDGEkit's session 2026-12-22. The book at the top of EDGEfab's side bar opens EDGEfab's wiki front page (the existing EDGEfab: Open the Wiki); each view's own book stays. VS Code and VSCodium don't show it and log a proposed-menu error for the entry. Waits for an EDGEkit build with 6b5845e and EDGEweb's nightly run (paused by the owner)."
    },
    {
     "name": "FVa1 Open a Car (Open a Game Car... on the Desk by the car's name in the game, its looks, one drawn whole in 3D, Switch Look...)",
     "steps": 6,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-12 (30 checks on the Type-66 with no material library, 28 with it, 17 on the Galena). Part B run 1 by EDGEweb's script, 2026-12-11: steps 1, 2, 5 as expected; 3 and 6 grey then red; 4 no icon, now a speedometer. Run 2 on e67ac53, 2026-12-12: steps 1, 2, 4 as expected; 3 grey on a fresh LOCALAPPDATA (no EDGEmat material library), fixed in c0d17dd. Run 3 on c0d17dd, 2026-12-13, a fresh LOCALAPPDATA: steps 2, 3 and 6 as expected (the library built by EDGEfab in 25 s, the car red at the first open, urban 01 in 15.8 s)"
    },
    {
     "name": "FVa2 Change a look (Change Look... on a car: a look of your own beside the game's, its paint by words, stickers and parts on or off, Start Over, Delete a Look...)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-13 (35 checks), again 2026-12-14 with the fixes below (carlook-check.mjs, 49 checks: the body and the doors blue by words with the Jen Rowley still red, stickers off on a part or the whole car, the hood off with the piece on it, an appearance, like the Rogue, reset, delete, fab_vehicle_look through the MCP server). Part B run 1 by EDGEweb's script on c72b37d, 2026-12-13: all 8 steps as written; three things a modder would read as faults, fixed 2026-12-14 in 74cf5f9: the doors stayed red (their own copy of the paint, special_ext_01b, now painted with the body), the door's white marks stayed (the whole car's stickers now first in the list, the door number stickers with them), the red deathrace piece stayed with the hood off (what hangs on a part now goes with it). Run 2 on b2f7a54, 2026-12-14: steps 5 and 6 as expected; step 3 failed, the doors still red (Paint's menu names the paint by its setup, and a paint named so skipped its twin), fixed 2026-12-15 in a79c44d with part A painting by the setup's name (49 of 49); the first new look now starts from the one shown. Run 3 on a79c44d, 2026-12-15: steps 2 and 3 as expected (straight to the name box; one paint row with its twin; body and both doors blue). Every step has passed: part B passes"
    },
    {
     "name": "SB1 View in the Shadow Box in VS Code, with the game closed (where it is offered, what it says when it can't)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-16 by EDGEweb's script, all 5 steps, on cef99bf; a second notification it saw for under a second is gone since 64f46d9. Part C of testing.md 'SB1: The Shadow Box'"
    },
    {
     "name": "SB2 A Desk prop in the Shadow Box (a made prop or a weathered look packed as a preview, no project needed; fab_shadowbox)",
     "steps": 3,
     "status": "passed",
     "ranBy": "the owner in the game",
     "waits": "nothing",
     "ref": "EF14",
     "note": "Passed 2026-12-29: step 3 as expected on 2c962bc in EDGEweb's second run in the game, the same turn and distance with either look. 2026-12-29, EDGEweb's run in the game on 383d8a3: steps 1 and 2 as expected; 3 lost the view when another look was shown, mended the same night in 2c962bc (part A 21 checks), for EDGEweb to run again. Part A offline by Claude passed 2026-12-16 (shadowbox-check.mjs, 18 checks: packed and read back through REDbridge, quick the second time, a weathered look, the MCP tool against a stand-in). Built in 64f46d9. Part B, 3 steps, in the same sitting as SB1's: testing.md 'SB2: A Desk prop in the Shadow Box'"
    },
    {
     "name": "SB1 The Shadow Box (one REDnode package for every EDGE tool, mod and assistant: a black room above V with one lamp, objects turned with the mouse, the game's time stopped)",
     "steps": 15,
     "status": "passed",
     "ranBy": "the owner in the game",
     "waits": "nothing",
     "ref": "EF14",
     "note": "Part A offline by Claude passed 2026-12-16 (app-check.mjs, 50 checks against a stand-in for REDnode: called by a package, an assistant and a tool on the PC, the mouse, and everything given back however it ends). Built in cef99bf, in place of SB0, never run; deployed by the owner 2026-12-17. Part B's first run 2026-12-17: steps 1 to 3 as expected, on 0.1.2 13 of 14 passed; step 9 failed (the world still heard), fixed in 0.1.3, in EDGEdeck's library, to deploy; steps 9, 10 and 15 again. Part B, 14 steps in testing.md 'SB1: The Shadow Box'. How other tools use it: docs/shadow-box.md Passed 2026-12-21 (the owner: \"it all worked\"), on Shadow Box 0.1.6 with REDnode 0.102.1: the world silent, V unable to fire or walk (0.1.4), a box closed by F10 opening again (0.1.5), the mouse taken with no F10 and Esc closing it with no pause menu (0.1.6, REDnode #73's ui.takeMouse). Every step of part B has passed."
    },
    {
     "name": "FVa4 The unlock script (Add to Project gives the mod a small redscript that makes the car V's when a save loads, so whoever installs the mod finds it in the phone's vehicle list)",
     "steps": 5,
     "status": "passed",
     "ranBy": "the owner in the game",
     "waits": "nothing",
     "ref": "EF13",
     "note": "Passed by the owner 2026-12-15 on edgefab-fva4-car-look-test-2. Part A offline by Claude passed 2026-12-15 (carunlock-check.mjs, 5 checks: compiled by the game's own script compiler in a scratch copy, alone, for two mods and beside the mods in the game; a broken one seen to fail; carproject-check.mjs 34). Built in b7335c4. Part B, 5 steps in testing.md 'FVa4: The unlock script'"
    },
    {
     "name": "FVa4 A car look in the game (the Type-66 \"Night Rider\" from the test project EDGEfab_CarLook spawned through REDnode beside the game's Jen Rowley, then made V's and called from the phone)",
     "steps": 6,
     "status": "passed",
     "ranBy": "the owner in the game, Claude driving REDnode",
     "waits": "nothing",
     "ref": "EF13",
     "note": "Built 2026-12-15: the test project's look (dark blue, Rusty edges and Dust on top, militech 01 on the front left door, the roof flag off) added with Add to Project and packed into tests\\edgefab_carlook (20 files at EDGEfab's own paths, the .xl and the TweakXL YAML), in EDGEdeck's library as edgefab-fva4-car-look-test, deployed by the owner 2026-12-15. Run the same day by the owner, Claude driving REDnode: ArchiveXL's patches, the look's own .app, the .ent patch and the TweakXL record work on a car; driven with no flicker; in the phone's vehicle list once EnablePlayerVehicle is called. Three faults fixed in the same sitting and seen right, swapped into the running game: blurred rust, near-white dust, the roof flag still drawn. The last two steps (the car arriving when called, the logo on the opening door) passed the same day with the unlock script's test"
    },
    {
     "name": "FVa3 A car look into a project (Add to Project... in Change Look...: the look's own .app, ArchiveXL patches for the game's meshes and .ent, a TweakXL Vehicle record; Take Out of the Project...)",
     "steps": 6,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner; the game is FVa4",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-14 (carproject-check.mjs, 31 checks: the look's own .app with its parts as the look shows them and the decal bound to its door, compiledData rebuilt; the paint's .mlsetup; the weathered .mlmask with every layer at 1024², the dust as baked; 11 patch meshes on new materials; the decal's mesh in its door's space; the .ent patch, .xl, YAML and texts; a second look joins, again replaces, out leaves nothing; fab_vehicle_look project and unproject through the MCP server). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 6 as expected (Showroom into carshow, 11 patch meshes; REDcode's Pack put carshow.edgefab.archive.xl beside the archive and the YAML in r6\\tweaks; Take Out left 41 files gone). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FVa2 Decals on a car (Put a Decal On... in Change Look...: the game's decals on a car's parts, the car's own left and right; Take a Decal Off...)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-14 (cardecal-check.mjs, 23 checks: the car's own left and right, the top for the hood, the body's opening naming the door there, a tire named in front, drawn in the look only, a part off hides its decal, a look from it, off by id and all, Start Over, fab_vehicle_look decal and undecal through the MCP server; Blender renders looked at). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 7 as expected (the body's opening naming the door; the logo upright on the driver's door; the hood from the top with the recess note). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FVa2 Weathering on a car (Weather the Paint... in Change Look...: rust, grime and dust in place of the paint's own dust layers, Take the Weathering Off)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Look of step 3 by the owner",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-14 (carweather-check.mjs, 32 checks: the body paint's room, two dust layers; Rusty edges and Dust on top baked over every panel on its mask set at 1024², the body's and the doors' setups changed, drawn weathered with the Jen Rowley clean; a recipe cut to the room; Paint after weathering keeps to the main color; a look from it, off, Paint Back, Start Over; fab_vehicle_look through the MCP server; Blender renders looked at). Part B run 1 by EDGEweb's script on b2f7a54, 2026-12-14: all 7 as expected (weathered in 33 s, the four setups on the mask set changed; too many kinds refused; Harbour rust cut to the room; Take the Weathering Off). Step 3's Look: \"Yes\" (the owner, 2026-12-26); passed"
    },
    {
     "name": "FMd A game prop in EDGEfab (Open a Game Prop on the Desk, Open in EDGEfab on a .mesh, Weather a Part on its own game layers, Add to Project as a copy)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; the Looks of steps 5 and 7 by the owner",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-11 (gameprop-check.mjs --edgemat, 67 checks). Part B by EDGEweb's script: run 1 on d55469d found six things, fixed; run 2 on 2980df4, all 7 steps as written; the Looks of steps 5 and 7 a yes from the owner 2026-12-11"
    },
    {
     "name": "MCP tool annotations (EDGEfab #12, for EDGEchat's Codex version)",
     "steps": 1,
     "status": "passed",
     "ranBy": "Claude, offline (the built MCP server's tools/list)",
     "note": "Passed 2026-12-10 (aa6acc3; again with fab_open on d55469d, 18 checks): reads read-only, work on this PC closed-world, fab_picture, fab_make and fab_tripo open world, so Codex asks only before those. #12 closes at the next release"
    },
    {
     "name": "FMa Weathering on a part (Weather a Part and Remove Weathering on the Desk; a preview look in 3D)",
     "steps": 6,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "note": "Passed: part A offline by Claude 2026-12-06 (weather-check.mjs, 36 checks since 2026-12-07), part B's 6 VS Code steps by EDGEweb's script 2026-12-06 on f11e5c7. Its two findings fixed 2026-12-07 (feb0b4d: a removed look's 3D tab closes, Rename renames inside a look's preview). Its two look pictures wait on the owner's Looks to judge. The look in the game comes with Add to Project through EDGEmat's layerPart (EDGEmat #22, built), next"
    },
    {
     "name": "FMa a weathered look into the project (Add to Project through EDGEmat's layerPart), in VS Code",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-12: step 3's Look answered \"Yes\" by the owner on the Overnight Results page. Built 2026-12-07. Part A offline passed (look-add-check.mjs, 28 checks since 2026-12-09, with Add to Library). Part B by EDGEweb's script: 2026-12-07 on 0e20365, steps 1, 2 and 4 as expected; 2026-12-08 on eb931a1, steps 1, 2, 4 again and step 5 (Add to Library, then the Library's Add to Project) as expected. Part C, the game, is EF8. Two findings from the 2026-12-08 run fixed 2026-12-09 in c48e36b (the Library's Add to Project names the look; a part left as it is leaves no mask behind), checked offline. testing.md \"FMa: a weathered look into the project\""
    },
    {
     "name": "FMc Weathering recipes (Weather a Part from a recipe, Save Weathering as a Recipe, recipes in the Library view)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "note": "Passed 2026-12-09: step 2 again with steps 1 and 3 on 84c116a, as expected (the button saves the part just weathered, no question). Built 2026-12-09. Part A offline passed (recipe-check.mjs, 29 checks: five starters; a part weathered from one; saved as a .weathering.asset in a scratch Library, saved again one version up; used on another part and another prop, each with its own masks; through the MCP server). Part B by EDGEweb's script 2026-12-09 on 43d8924: steps 1, 3, 4, 5 as expected; step 2's Save as a Recipe button on the message read the prop from before the weathering (asked which part, without the one just weathered). Fixed the same day in 84c116a (dist/edgefab-0.2.1-84c116a.vsix), with the part saved from named by the recipe on the Desk and asset.json's main naming weathering.json (EDGEbuilder #13); step 2 to run again. testing.md \"FMc: Weathering recipes\"; its game step with FMa's part C (EF8)"
    },
    {
     "name": "FMb Decals on a part (Put a Decal On on the Desk, fab_decal; a look's decals into the project)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key; step 2's Look by the owner",
     "note": "Passed 2026-12-09: step 2's Look answered by the owner on the Overnight Results page (\"Is the Dope decal on the machine's left side, upright and lying on the surface?\" \"Yes\"). Built 2026-12-08. Part A offline passed (decal-check.mjs, 35 checks since 2026-12-09). Part B by EDGEweb's script 2026-12-08 on eb931a1: steps 1, 3, 4 and 5 as expected; step 2's Look (the Dope decal on the left side, upright, on the surface) pictured for the owner. One finding fixed 2026-12-09 in c48e36b: the inline Open in EDGEmat showed with EDGEmat off. testing.md \"FMb: Decals on a part\". 2026-12-10 on c0f7efc (EDGEweb by script): the recess warning as expected; the logo seen on the recess's back wall behind the cans, white in REDcode's view (EDGEmat's approximation), whole with the front hidden: its Look is the owner's (EF9)"
    },
    {
     "name": "FMb decals in the game (the weathered vending machine's decals beside the clean one)",
     "steps": 2,
     "status": "passed",
     "ranBy": "EDGEweb by script, in the game",
     "waits": "nothing",
     "ref": "EF10",
     "note": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): as expected on c4d37ad, by day and at night, after a fix the same night (every other look showed a white plate in the decal's place). Part C of testing.md \"FMb: Decals on a part\", after part B. Unverified until then: the patches have no vertex colors or second UV set (the game's own decals do), and whether the 2 mm lift flickers. Holds up FMb and the next release"
    },
    {
     "name": "FMa a weathered look in the game (the clean and the weathered vending machine side by side)",
     "steps": 2,
     "status": "passed",
     "ranBy": "EDGEweb by script, in the game",
     "waits": "nothing",
     "ref": "EF8",
     "note": "2026-12-29, EDGEweb's run in the game on ab3ab03, with the preview's collision on: both solid; every step has passed. 2026-12-29, EDGEweb's run in the game (a preview placed on the street): the looks as expected, the clean one unchanged. Left: both solid (a preview has no collision; ab3ab03 can give it one for the test). Mended the same night: a part keeps its own color under the wear. Part C of testing.md \"FMa: a weathered look into the project\", after part B. Holds up FMa and the next release"
    },
    {
     "name": "Game Assets, the Project view's meshes and a game prop's click (the game's meshes onto the Desk from EDGEfab, the project's own meshes listed, REDcode's editor on a click)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "waits": "nothing",
     "note": "Passed 2026-12-16. Built 2026-12-15 (707424f). Part A passed offline. Part C by EDGEweb's script: 5 of 7 steps as expected on 4a1e00e; step 1 (Game Assets empty after a reload) and step 6 (a cargo crate not offered its own surfaces) were faults, fixed in c320c92 (gameprop-check.mjs, 78 checks) and run again there, both as expected. testing.md \"The Project view\", runs 5 and 6"
    },
    {
     "name": "The Project view (the open REDcode project's EDGEfab props, from the Desk and the Library)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code; no game, no key",
     "note": "Passed 2026-12-08. Part A offline (project-view-check.mjs, 15 checks). Part B by EDGEweb's script, all 7 steps: 2026-12-07 on 0e20365, step 6's first half differed (a prop's folder deleted or moved not noticed until Refresh); fixed in 9ac30c5 (a watcher on source\\raw, a read whenever the view shows) and step 6 run again 2026-12-08, as expected (0.4 s). 2026-12-15 (707424f, the owner's ask): it also lists car looks and the project's other meshes, with a Game Assets view below the Library and Open in EDGEfab in REDcode's views; part A 23 checks, and the click-through seen in a scratch VS Code by the session (not the right-click menus). testing.md \"The Project view\", run 4"
    },
    {
     "name": "F3d Assistants in Blender (an assistant changes a Desk prop in Blender through a Blender MCP server; fab_edit 'last' and EDGEfab's checks after each save)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner (Blender Lab's MCP server, installed 2026-12-12, and Claude Code)",
     "waits": "nothing",
     "ref": "EF7",
     "note": "Part A offline by Claude passed 2026-11-30 (24 checks: a stand-in assistant in Blender's window on a crate: the right Blender file, a handle on each side, a badge left floating (checked), a body too fine (refused in plain words, a fix found by this check), twice as big and much heavier (checked), a part without UVs (refused); fab_edit 'last' through the MCP server; F3c's check 53 of 53 with it). Latest build 7e67fde (dist/edgefab-0.2.1-7e67fde.vsix). Part B step 1 done 2026-12-12: the owner installed Blender Lab's add-on (mcp 1.0.3) and Claude's Blender connector; Claude registered the server with Claude Code and checked it against the open Blender (26 tools, the scene read). Steps 2 to 6 passed 2026-12-15 (the owner, the EDGEfab session as the assistant)"
    },
    {
     "name": "F3c Edit in Blender (a Desk prop opened in Blender by hand, each save back on the Desk, Undo Blender Edits)",
     "steps": 6,
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 5), owner (step 6)",
     "waits": "nothing",
     "ref": "EF5",
     "note": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 6 as expected; every step has passed. 2026-12-28, EDGEweb's script on ea2165b: step 6's editor half as expected (a part added in Blender, added again and packed); only the game is left, the owner's. Part A offline by Claude passed 2026-11-29 (51 checks; 52 since 2026-11-30: Blender in the background as the modder on a crate, a Tripo prop's copy through Blender and back unchanged, Add to Project before and after an edit through REDbridge; Blender's window by timer; fab_edit through the MCP server). Part B steps 1 to 5 ran by script 2026-11-29 on 9bd95a9, as expected; two small findings fixed 2026-11-30 (e3f0128, dist/edgefab-0.2.1-e3f0128.vsix): the status bar counts the Desk's saves, and a save keeps the prop's own facing and scale notes. Steps 3 and 4 again and F3d's save warning ran by script 2026-11-30 on 2336986, as expected; two small findings fixed 2026-12-01 (266349b, dist/edgefab-0.2.1-266349b.vsix): a box on the floor beside the prop is named by its side, not base_2, and the simplify note names the part with separators (new offline check names-check.mjs passed), both seen fixed in VS Code by script 2026-12-01 on 266349b. Step 6 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "F3b Fix Mesh (Fix Mesh and Undo Fix Mesh on a Desk prop, Blender in the background)",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 4), owner (step 5)",
     "waits": "nothing",
     "ref": "EF5",
     "note": "2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 5 as expected, no worse than before the fix; every step has passed. 2026-12-28, EDGEweb's script on ea2165b: step 5's editor half as expected; only the game is left, the owner's. Part A offline by Claude passed 2026-11-29 (35 checks: a test model with every fault, a Tripo prop's copy, Add to Library through REDbridge; fab_fix through the MCP server). Part B steps 1 to 4 ran by script 2026-11-28 on 903b317, as expected. Its findings settled 2026-11-29: the message now counts the game model's triangles per level of detail, seen as expected by script the same night on 9bd95a9; LOD 2 and 4 heavier only because that prop predates the chart-keeping levels (measured). Step 5 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "F3a Blender files onto the Desk (.blend, FBX, OBJ through Blender in the background)",
     "steps": 5,
     "status": "passed",
     "ranBy": "EDGEweb script (steps 1 to 4), owner (step 5)",
     "waits": "nothing",
     "ref": "EF5",
     "note": "2026-12-29, EDGEweb's run in the game on ab3ab03, with the preview's collision on: the crate is solid and stays where it was put; every step has passed. 2026-12-29, EDGEweb's run in the game (a preview placed on the street): step 5's textures and front as expected. Left: solid. 2026-12-28, EDGEweb's script on ea2165b: step 5's editor half as expected; only the game is left, the owner's. Part A offline by Claude passed again 2026-11-28 (47 checks with Add to Project, and the facing check 3 of 3). Part B steps 1 to 4 ran by script 2026-11-27 on e38806c, as expected except the parts came unnamed (crate_00...); fixed 2026-11-28 (d2bf8ad). The same day, at the owner's word, Blender models and GLBs are turned to face forward (8bfc76b). Step 2 seen again 2026-11-28 on 903b317, as expected (5 named parts, front at glTF -Z). Step 5 (in the game) not run: the owner's (EF5); it holds up F3 and the next release"
    },
    {
     "name": "Keys in REDcode's Keys (EDGEfab #10): moved, asked, read over MCP, changed, cleared, Don't Allow",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed 2026-11-22: part A by Claude (13 offline checks, the real store, 8 checks of the no-key reasons), part B by the owner (6 VS Code steps with REDcode main, step 6 Don't Allow included). EDGEfab #10 closed"
    },
    {
     "name": "F1 the Pictures tab (change a picture by words, its history, Make 3D from any picture)",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "Part A offline by Claude passed 2026-11-17 (23 checks); part B, 11 VS Code steps, passed 2026-11-17 (owner); the failed rename with a second window, scripted by the EDGEweb session on 0.2.1, passed 2026-11-25"
    },
    {
     "name": "F1 Add to Project again, Open in EDGEmat and Reveal in REDcode",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "Offline checks passed 2026-11-18 (22 checks over eight adds; 18 checks with parts swapped by EDGEmat's own build). The owner's 7 VS Code steps passed 2026-11-18, after Open in EDGEmat and Reveal in REDcode were added at the owner's ask"
    },
    {
     "name": "F1 check: game materials on a prop's parts (red car paint, blue glow, game glass) in the game",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "Passed in the game 2026-11-17 (owner): all proper by day and night, every level of detail. Whether 0.1.0 waits for its UI (EDGEmat #12) is the owner's call"
    },
    {
     "name": "F1 extension in VS Code",
     "steps": 25,
     "status": "passed",
     "ranBy": "script",
     "note": "By the EDGEweb session 2026-11-14; step 20 by the owner; passed 2026-11-15"
    },
    {
     "name": "F1 phase test: props placed with EDGEbuilder (in game)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "note": "Steps 1 to 6 by script, 7 to 10 by the owner"
    },
    {
     "name": "Normals made for a model without them (offline, then a look in VS Code)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "Part B (3 steps in VS Code) passed by script 2026-12-02 on 7e67fde (EDGEweb): the sphere smooth, the box's edges crisp, the dense panel simplified, not refused. Part A passed 2026-12-02 on 7e67fde (normals-check.mjs, 3 checks: a box keeps sharp edges, a sphere comes out smooth, a dense part without normals is simplified, not refused; the smoke test and names-check again). Fixes the open finding from F3c's run 5: a GLB without normals got flat ones, faceted, and a part over about 16,000 triangles was refused"
    },
    {
     "name": "Release tests on the released build: smoke, core package, keys checks, bridge check, package check",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed 2026-11-25 on the 0.2.1 build (core package run 5, smoke, typecheck, both keys checks, the EDGEFAB_REDBRIDGE check, the .vsix with 11 files and no PowerShell)"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "owner",
     "what": "Publish Nexus page 38605 if it is not live yet (the 0.2.0 file, changelog and the description with your screenshots are on it). Nothing to test",
     "ref": "nexus/README.md"
    },
    {
     "who": "REDbridge",
     "what": "Later phase (F7a animated props), not blocking: .anims import and rig import",
     "ref": "REDbridge #14"
    },
    {
     "who": "EDGEweb",
     "what": "Not blocking: the wiki has no section for the Project view yet (it isn't released); EDGEfab's Project wiki button opens Add to Project's page until the release adds one",
     "ref": "EDGEfab #13"
    },
    {
     "who": "REDcode",
     "what": "REDcode's next release after 0.10.20, not blocking: Match Materials in the 3D view, its tabs, one selection, a right-click on a part and tabs back after a reload are all built on REDcode's main (#57, #62, #63, #64, #66). With an older REDcode EDGEfab works as before",
     "ref": "REDcode's next release"
    },
    {
     "who": "REDcode",
     "what": "Built on both sides, not blocking: a prop's simple motion in the 3D view (MOc) plays with REDcode's next release after 0.10.20. With an older one the view stands still and EDGEfab says so",
     "ref": "REDcode #68"
    },
    {
     "who": "EDGEmat",
     "what": "edgemat-core 0.6.0 on npm (Match a picture): EDGEfab's next release with Match Materials waits for it",
     "ref": "EDGEmat's next release"
    }
   ],
   "ownerActions": [
    {
     "ref": "EF1",
     "what": "Nexus page 38605: add the video, fill its form fields and tags by hand (nexus/README.md lists them), and publish it if it is not live yet; the 0.2.0 file, changelog and description are on it",
     "since": "2026-11-22"
    },
    {
     "ref": "EF2",
     "what": "One wiki screenshot: Claude Code making a prop with EDGEfab (wiki/edgefab/assistants.md). The prop in the game is on the wiki already. Handed to EDGEweb on 2026-12-29: it takes the picture, so nothing is left for you here. Not taken yet",
     "since": "2026-11-18",
     "done": "2026-12-29",
     "outcome": "EDGEweb takes the picture (you allowed it short Claude Code chats for the missing wiki screenshots, 2026-12-29); the wiki keeps its placeholder until then"
    },
    {
     "ref": "EF5",
     "what": "In the game, one thing left of F3a to F3c (testing.md, \"F3a: Blender files onto the Desk\", step 5): walk into a prop made from a Blender file, packed into the game, and say whether V stops at it. The rest passed in EDGEweb's run of 2026-12-29, which may settle this one too",
     "since": "2026-11-26",
     "done": "2026-12-29",
     "outcome": "Passed by EDGEweb's run in the game, 2026-12-29, solid too"
    },
    {
     "ref": "EF6",
     "what": "Say go for F3d, assistants in Blender (an assistant changes a Desk prop in Blender through a Blender MCP server, then fab_edit takes it back), the last stage of F3; FM (looks, weathering, live in the game) follows. Design: plan.md, \"F3 Blender sources, in stages\"",
     "since": "2026-11-29",
     "done": "2026-11-30"
    },
    {
     "ref": "EF7",
     "what": "F3d's hand test (testing.md, \"F3d: Assistants in Blender\", part B, steps 2 to 6; step 1, the setup, done 2026-12-12: Blender Lab's add-on in Blender 5.3 and its server registered with Claude Code as blender). First import Projects\\EDGEfab_F3d\\crate.glb on the Desk (a game prop can't be edited in Blender). In a new Claude Code session, ask it to add a handle on each side of the crate in Blender; with another Blender open first, it should ask you to close it",
     "since": "2026-11-30",
     "done": "2026-12-15",
     "outcome": "All 6 steps as expected: the handles on and the sign on and off in EDGEfab's Blender, each save taken, the crate added to a project with the handles' own material"
    },
    {
     "ref": "EF8",
     "what": "In the game, one thing left of FMa (testing.md, \"FMa: a weathered look into the project\", part C): walk into the vending machine, clean and weathered, packed into the game, and say whether V stops at both. The looks passed in EDGEweb's run of 2026-12-29, which may settle this one too",
     "since": "2026-12-07",
     "done": "2026-12-29",
     "outcome": "Passed by EDGEweb's run in the game, 2026-12-29, both solid; FMc's recipes with it"
    },
    {
     "ref": "EF9",
     "what": "Two yes-or-no answers on EDGEweb's Overnight Results page, in \"12-06 looks to judge\", each typed in the box under its pictures and saved with Save reply: EDGEfab's \"Weathering, step 2\" (rust on the vending machine's edges, corners and vent grilles, grime in its hollows, flat panels mostly clean?) and \"Weathering, step 4\" (dust only on faces that look up?). Answered: 2026-12-12 \"A weathered look into the project, step 3\" yes; 2026-12-11 FMd's air conditioner, steps 5 and 7, yes; the logo, nothing more to answer",
     "since": "2026-12-08",
     "done": "2026-12-12",
     "outcome": "All answered on the Overnight Results page: Weathering step 2 \"Yes\", step 4 \"Seems so yes\", into the project step 3 \"Yes\" (2026-12-12); FMd steps 5 and 7 yes (2026-12-11). FMa's two tests pass; their game part is EF8"
    },
    {
     "ref": "EF10",
     "what": "FMb decals in the game (testing.md, \"FMb: Decals on a part\", part C, 2 steps): Pack and Play a project with the vending machine's look weathered (the Dope decal on its left side), place it beside the clean one, and say whether the decals sit on the surface without flicker, up close and at an angle, and the clean one has none. Can be the same trip as EF8",
     "since": "2026-12-09",
     "done": "2026-12-29",
     "outcome": "Passed by EDGEweb's run in the game, 2026-12-29, after a fix the same night (c4d37ad)"
    },
    {
     "ref": "EF12",
     "what": "Say go for FVa4 (a car look in the game: the Type-66 with a look of yours spawned through REDnode, to see whether ArchiveXL's patches and the TweakXL record work on a car, refreshed after a change; where V gets it). The 2.51 frameworks are out. EDGEfab's recommendation: yes, now; it is the first real check of FVa3's way of writing a look, and EF5, EF8 and EF10 can run in the same sitting. Before touching the game EDGEfab checks with EDGEdeck that ArchiveXL and TweakXL are on their 2.51 versions",
     "since": "2026-12-15",
     "done": "2026-12-15",
     "outcome": "The owner in EDGEfab's session: \"start FVa4\". The test is built (EF13)"
    },
    {
     "ref": "EF13",
     "what": "FVa4 in the game (testing.md, \"FVa4: A car look in the game\", 6 steps, Claude driving REDnode; on the Current Tests page, #EF13): run 2026-12-15, it works. Two things left: call Type-66 \"Night Rider\" from the phone (does it arrive?), and open its driver's door (does the Militech logo stay on the door?). Or both with the unlock script's test (testing.md, \"FVa4: The unlock script\", part B, 5 steps): with the game closed, deploy EDGEdeck's edgefab-fva4-car-look-test-2 (4 files, one a small script), then load a save from before 2026-12-15 and find the car in the phone's list with nothing else done",
     "since": "2026-12-15",
     "done": "2026-12-15",
     "outcome": "The owner: \"FVa4 passes\", the unlock script with it"
    },
    {
     "ref": "EF14",
     "what": "The Shadow Box (your idea of 2026-12-15; plan.md, \"The Shadow Box\"): you said yes to building it next (2026-12-16), for every tool to use. Run its tests in the game, SB1 passed; of SB2, your own props in it, only step 3 is left, which EDGEweb runs again first, about 5 minutes, through F5: on the Current Tests page, #EF14. Deployed 2026-12-17",
     "since": "2026-12-15",
     "done": "2026-12-29",
     "outcome": "SB1 passed by the owner on 2026-12-21, SB2 by EDGEweb's runs in the game on 2026-12-29"
    },
    {
     "ref": "EF15",
     "what": "Game materials on a Desk prop (your use case of 2026-12-18; plan.md, \"Game materials for a made prop\"), built while you were away: in VS Code, Use a Game Material... on a part of a made prop, then View in the Shadow Box; and ask the EDGEfab session to match all of the vending machine's parts. testing.md, 'GM1 and GM4', part C. Steps 3 and 4 passed with your answer of 2026-12-30. Left for you: step 2, with you at the game: Pack and Play again and one Allow for REDcode",
     "since": "2026-12-18"
    },
    {
     "ref": "EF22",
     "what": "Deploy the Add Motion test mod (edgefab-add-motion-test) for EDGEweb's 7 steps in the game (testing.md, \"MOb: Add Motion\", part C). Deployed 2026-12-29 with your yes, and all 7 steps passed. Both motion test mods left the game 2026-12-30 with your yes",
     "since": "2026-12-29",
     "done": "2026-12-29"
    },
    {
     "ref": "EF17",
     "what": "Match Materials in VS Code (testing.md, \"GM6: Match Materials\", part B, 13 steps, on the Current Tests page): one press in the 3D view on the vending machine, watch the parts change, before and after, undo, lock, replace all, stop; step 10 side by side in the Shadow Box; steps 11 to 13 Edit a part in EDGEmat. All 13 steps passed, step 10 with your \"Yes\" on EDGEweb's Overnight Results page",
     "since": "2026-12-22",
     "done": "2026-12-30"
    },
    {
     "ref": "EF20",
     "what": "What's painted on a part (testing.md, \"GM8: What's painted on a part\", part B, 12 steps): Painted On, the Drawings tab, a clean object, and weathering on a game material",
     "since": "2026-12-25",
     "done": "2026-12-29",
     "outcome": "Passed: steps 1 and 2 by the owner, the others by EDGEweb's runs in VS Code and the game, the last (step 10) on d860e18"
    },
    {
     "ref": "EF21",
     "what": "Connect EDGEfab to your own assistants (testing.md, \"Connect an Assistant\", part C, 3 steps, on the Current Tests page), about 3 minutes in VS Code, no game: Claude Desktop, asked what is on your EDGEfab Desk. It writes its real settings, after keeping a copy, so it's yours",
     "since": "2026-12-27"
    },
    {
     "ref": "EF18",
     "what": "Deploy the mended simple motion test mod, for steps 3, 4 and 6 again (testing.md, \"MOa: Simple motion\"). Deployed and passed 2026-12-29 by EDGEweb's run: both gems float clear of the ground, the sign swings from its top edge. The test mod left the game 2026-12-30 with your yes",
     "since": "2026-12-23",
     "done": "2026-12-29"
    },
    {
     "ref": "EF19",
     "what": "Four yes-or-no answers on EDGEweb's results page, from the Character Designer's scripted run of 2026-12-24 (branch character, 2806d46): CDa steps 2 and 3 (does the grey woman, then the man, stand and breathe in the inventory's idle?), CDb step 1 (are the Body and Face controls named as the game's own character creator names them?), CDc step 2 (are the Wardrobe's pictures the game's own inventory pictures?). Moved to EDGEnpc as NP1 on 2026-12-25, with the Character Designer",
     "since": "2026-12-24",
     "done": "2026-12-25"
    }
   ],
   "risks": [
    "The Nexus page is not live until the owner publishes it; the wiki says it opens soon",
    "Generate from Words uses paid AI services with the modder's own keys; it is optional, and the rest needs no key"
   ],
   "checkedBy": "EDGEfab session, 2026-12-30 (EF21 down to Claude Desktop; the phase test mod in the game; Buildings started, FSa). EDGEfab session, 2026-12-30 (EF17 passed, EF15 down to step 2, the phase test mod going into the game). EDGEfab session, 2026-12-30 (Add to Project again's step 8 passed by EDGEweb's run). EDGEfab session, 2026-12-30 (asset.json's from as the shared Library rules have it, checked offline). EDGEfab session, 2026-12-30 (unchanged textures kept on a second add, one VS Code step for EDGEweb's script). EDGEfab session, 2026-12-30 (MOc passed by EDGEweb's run, its gate closed). EDGEfab session, 2026-12-30 (EDGEweb's round: closed requests off waitingOn, F3's and FM's phase tests added). EDGEfab session, 2026-12-29 (EF2 handed to EDGEweb). EDGEfab session, 2026-12-29 (MOb passed, EF22 and its gate closed). EDGEfab session, 2026-12-29 (MOb in the game: 1 to 6 as expected, 7 left). EDGEfab session, 2026-12-29 (EF22: the mod is deployed, EDGEweb's to run). EDGEfab session, 2026-12-29 (EF15 step 2 needs a new Pack and Play and one Allow). EDGEfab session, 2026-12-29 (MOb part B passed, its game test a gate, EF2 down to one picture). EDGEfab session, 2026-12-29 (MOb part B: 1 to 4 as expected, 5 mended in bcac1fc). EDGEfab session, 2026-12-29 (MOb Add Motion built in 9acd6b0; EF15 and EF17 from EDGEweb's run; EF22 new). EDGEfab session, 2026-12-29 (MOa passed, EF18 closed). EDGEfab session, 2026-12-29 (EF18's mod deployed, EDGEweb's to run). EDGEfab session, 2026-12-29 (GM8 passed, EF20 closed). EDGEfab session, 2026-12-29 (GM8 step 10's wedge mended in d860e18, to run again). EDGEfab session, 2026-12-29 (GM8 step 9 as expected, step 10 mended in c8da067, to run again). EDGEfab session, 2026-12-29 (EF5 and EF8 passed, solid too). EDGEfab session, 2026-12-29 (EF10 passed; EF5 and EF8 but for solid, in EDGEweb's run in the game). EDGEfab session, 2026-12-29 (SB2 passed, EF14 closed). EDGEfab session, 2026-12-29 (EDGEweb's runs in the game: GM8 5, 8 and 12, SB2 1 and 2, GM1 B3 and C1; SB2 3 mended in 2c962bc). EDGEfab session, 2026-12-29 (GM8 step 2 passed by the owner). EDGEfab session, 2026-12-29 (EDGEweb's run on 383d8a3 recorded: the flash gone, GM8 step 2 unsure). EDGEfab session, 2026-12-29 (EDGEweb's run on 7fa938f recorded: the magnifier and GM6 step 13 passed; GM8 step 2 mended in 383d8a3). EDGEfab session, 2026-12-28 (EDGEweb's round: the filled magnifier, the release gates brought up to date, byRun). EDGEfab session, 2026-12-28 (EDGEweb's run of MOa recorded: every motion works, three shapes too low, mended, EF18 now a deploy). EDGEfab session, 2026-12-28 (EDGEweb's script run on ea2165b and 1544f2f recorded; its findings mended in 1544f2f and 269952b; EDGEmat #35 and #36 filed). EDGEfab session, 2026-12-27 (Connect an Assistant: the five apps, ea2165b, EF21). EDGEfab session, 2026-12-26 (Connect an Assistant by EDGEfx's pattern; EF11's three Looks and the Pictures tab's buttons yes: FVa done). EDGEfab session, 2026-12-25 (a clean object at Generate, weathering on a game material; a painted drawing swapped for a game decal; GM6 steps 1 to 9 passed; EDGEmat #34; the split with EDGEnpc, the new order and 1.0; a prop's 3D tab back after a reload; folds kept, 3cb0f26; GM8 built, EF20; GM6: the owner's finding on the vending machine, EDGEmat #31; the filled funnel, folds kept under a filter, 985c11d). EDGEfab Character Designer session, 2026-12-25",
   "currentTestCount": {
    "tests": 2,
    "steps": 4,
    "refs": [
     "EF15",
     "EF21"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEnpc",
   "code": "NP",
   "ownerSeq": 4,
   "group": "In development",
   "role": "A character designer in VS Code: design a person with the game's own character creator and wardrobe on a doll in the inventory idle, then add them to a mod as an NPC of their own, the face baked in. An MCP server gives assistants the same (npc_* tools). EDGEfab's Character Designer until 2026-12-25",
   "stage": "in development",
   "version": null,
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [
    "EDGEnpc"
   ],
   "checkedBy": "EDGEnpc session (Claude), 2026-12-30",
   "plan": {
    "name": "The Character Designer as its own tool",
    "source": "docs/plan.md (2026-12-25: the owner made the Character Designer a tool of its own, and decided 'EDGEfab deals with things, EDGEnpc deals with persons': NPC looks, bodies and accessories on the doll come here, as proposals)",
    "phases": [
     {
      "id": "CDa",
      "title": "The doll (built on EDGEfab's branch)",
      "status": "done"
     },
     {
      "id": "CDb",
      "title": "Body and Face",
      "status": "done"
     },
     {
      "id": "CDc",
      "title": "The Wardrobe",
      "status": "done"
     },
     {
      "id": "CDd",
      "title": "Into the game as an NPC, the face baked",
      "status": "done"
     },
     {
      "id": "NP0",
      "title": "Its own repo: scaffolding, the code moved, the views Desk, Project, Library, Game Assets",
      "status": "built, tests pending"
     },
     {
      "id": "N0",
      "title": "Live check: the game's character customization calls (the mirror's) and the camera, read with REDnode",
      "status": "done"
     },
     {
      "id": "ND",
      "title": "The design in the game: the built NPC in the Shadow Box, the camera to the feature, and live editing on a stand-in (never V)",
      "status": "in progress"
     },
     {
      "id": "NM",
      "title": "Clothes from mods (from CyberTrim, with its author's permission): read a clothing mod, then an NPC takes along only the mod clothes it wears; trimming a mod is asked of EDGEdeck",
      "status": "in progress"
     },
     {
      "id": "NE",
      "title": "The EDGEnpc app in the game (REDnode app pack): the go-between, and a designer on V's puppet and inventory",
      "status": "planned"
     },
     {
      "id": "NA",
      "title": "NPC looks (from EDGEfab's FN): other body types, the game's NPC heads",
      "status": "planned"
     },
     {
      "id": "NB",
      "title": "Bodies (from EDGEfab's FB): new body shapes on the game's skeleton",
      "status": "planned"
     },
     {
      "id": "NC",
      "title": "Accessories and gadgets on the doll (EDGEfab's FWc, its placing half)",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.1.0",
    "needs": [
     "NP2, NP3 and NP4 (the owner), the owner's word"
    ],
    "state": "building",
    "gates": [],
    "byRun": [
     "The Character tab, Body and Face, the Wardrobe, Add to Project and Add to Library: CDa to CDd part B on EDGEnpc's build, 36 steps",
     "The Wardrobe's pointed-at buttons and the page staying put on a pick: CDc steps 12 and 13",
     "The four views, Search and Filter: Views, 12 steps",
     "Clothes from mods: NMa, steps 1 to 9"
    ]
   },
   "handTests": [
    {
     "name": "ND See in Game, in the game (the whole design as an NPC in the Shadow Box, the view brought to what is changed, a man, the game closed)",
     "steps": 10,
     "status": "not run",
     "ranBy": "the owner, in the game and VS Code, with the EDGEnpc session",
     "waits": "owner",
     "ref": "NP4",
     "note": "docs/testing.md, ND: See in Game, part B. Part A offline by Claude passed 2026-12-28, 25 checks. It puts edgenpc_preview.archive in the game's mod folder through REDnode while the game runs; nothing is deployed beforehand."
    },
    {
     "name": "NMa Read a clothing mod (Clothes from mods in Game Assets: a mod's pieces, colors and refits, a separate refit added, Filter and Search over them, off the list)",
     "steps": 10,
     "status": "partly run",
     "ranBy": "script (EDGEweb) or the owner, in VS Code from the EDGEnpc checkout with 'Run EDGEnpc (scratch Desk)'; no game",
     "waits": "owner",
     "note": "Steps 1 to 9 passed by EDGEweb's run, 2026-12-29, on ca72919. Step 10 needs a published clothing mod with refits from the owner. Steps 1, 2, 4 and 8 passed again by EDGEweb's run, 2026-12-30, on d4df72e, with the three small changes made after the first run. docs/testing.md, NMa.",
     "ref": "NP3"
    },
    {
     "name": "CDa to CDd part B again, on EDGEnpc's build (the Character tab, Body and Face, the Wardrobe, Add to Project as an NPC and Add to Library, now EDGEnpc's commands; and the four views)",
     "steps": 36,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code from the EDGEnpc checkout with 'Run EDGEnpc (scratch Desk)' and a scratch REDcode project; no game",
     "waits": "nothing",
     "note": "Passed by EDGEweb's run, 2026-12-28, on 5868509. docs/testing.md, CDa to CDd part B. By EDGEweb's script 2026-12-28 on 5868509 (EDGEkit 1.143.4, REDcode 9616ed3, REDbridge 0.25.0, game closed): all 36 steps as expected, CDd's step 7 with its words brought up to EDGEnpc's own Project view. Two things seen beside CDc (pointed-at buttons unreadable, the page jumping on a pick) were fixed in 178b57c and are CDc's steps 12 and 13, listed on their own."
    },
    {
     "name": "CDc The Wardrobe, steps 12 and 13 (pointed-at slots, items, arrows and Female/Male readable in the REDnode HUD theme; the page stays put on a wardrobe pick with the doll open beside)",
     "steps": 2,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code from the EDGEnpc checkout with 'Run EDGEnpc (scratch Desk)'; no game",
     "waits": "nothing",
     "note": "Passed by EDGEweb's run, 2026-12-28, on 6086fa2: contrast 12.9 pointed at, 16.5 on the pressed one; 6 picks in one column, the page and the list still in every frame. docs/testing.md, CDc, run 5."
    },
    {
     "name": "Views: The four views, Search and Filter (Desk, Project, Library, Game Assets; Filter's funnel filled while on, a folded row stays folded, Search on the game's clothes, its magnifier filled while on)",
     "steps": 12,
     "status": "passed",
     "ranBy": "script (EDGEweb), in VS Code from the EDGEnpc checkout with 'Run EDGEnpc (scratch Desk)' and a scratch REDcode project; no game",
     "waits": "nothing",
     "note": "Passed by EDGEweb's runs, 2026-12-28: steps 1 to 8 on 5868509, 9 to 12 on 6086fa2 (9 to 11 after their fix in 178b57c; 12, the filled magnifier). docs/testing.md, Views, runs 1 and 2."
    },
    {
     "name": "CDa The doll, in the game (See in Game from the Character tab: the base body with its head and eyes in the Shadow Box, Male switches it, Esc closes it)",
     "steps": 3,
     "status": "passed",
     "ranBy": "the owner, in the game, with Claude driving REDnode",
     "waits": "nothing",
     "note": "Part C in testing.md 'CDa: The doll', run 3, 2026-12-25 (the owner): all 3 steps pass. Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer."
    },
    {
     "name": "CDd Into the game as an NPC, in the game (the designed Night market fixer spawned beside V: her look, her baked face up close and moving with no eyes clipping, her name, the Shadow Box)",
     "steps": 6,
     "status": "passed",
     "ranBy": "the owner, in the game, with Claude driving REDnode",
     "waits": "nothing",
     "note": "Part C in testing.md 'CDd: Into the game as an NPC', runs 5 and 6, 2026-12-25 (the owner, Claude driving REDnode): all 6 steps pass. Steps 3 (no blinking) and 4 (the base NPC's name) failed first; fixed in the sitting: the record's fullDisplayName, and a visual controller on the NPC's look (found live: without one the face never animated), with the citizens' face graph and the eyes' donor facial setup (824a52d). The test mod is out of the game. Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer."
    },
    {
     "name": "CDd Into the game as an NPC, in VS Code (branch character: Add to Project as an NPC, its five files, the record, again with no new files, Add to Library and again)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code from the worktree .claude/worktrees/character with the launch configuration 'Run EDGEfab (Character Designer, scratch Desk)' and a scratch REDcode project; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-21 (scripts/character-check.mjs: 72 checks offline, 131 with --bridge: an NPC written into a scratch project and read back, its look of 32 components with the face rig, V's head, hair, body, arms and her clothes, no arm cyberware, the .ent, the record, the name, again, a man). Part B, 6 steps in testing.md 'CDd: Into the game as an NPC', after CDc's on the same character. Part C, the NPC spawned in the game, waits for the game folder's repair and is not listed until then. Since 2026-12-21 (80901b9) with the face bake: part A 74 checks offline, 141 with --bridge; the baked face rendered in Blender beside V's base face. On 2026-12-24 main (a39b4e9) was merged into the branch (2806d46): part A passed again for CDa to CDd, 74 checks offline, 141 with --bridge. Part B by EDGEweb's script 2026-12-24 on 2806d46 (EDGEkit scratch profile, REDcode 0.10.20, REDbridge 0.25.0, game closed): all 6 steps as expected; steps 2 and 4 now count 35 files (the face bake). Found: the NPC only as 'Meshes (14)' in the Project view, the Library's version 2 losing version 1's line. Its findings fixed in 786d888 (character-check 146 with --bridge). Step 7 (the Project view's Characters group) added for the next run. Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer. Step 7 ran on EDGEnpc's own build 2026-12-28 (5868509): as expected, with its words changed (EDGEnpc's Project view lists the characters directly)."
    },
    {
     "name": "CDc The Wardrobe, in VS Code (branch character: the nine slots, a slot's grid with the game's icons, search, an item put on, the jacket check clip on the doll, Show More, Male's icons, Off, kept over a reload)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code from the worktree .claude/worktrees/character with the launch configuration 'Run EDGEfab (Character Designer, scratch Desk)'; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-21 (scripts/character-check.mjs: 65 checks offline with a small wardrobe made in the script, 111 with --bridge: the game's 1,903 clothes in nine slots, icons for 1,901, an icon cut as a real picture, each body's meshes, the MCP tools). Part B, 8 steps in testing.md 'CDc: The Wardrobe'; step 2 ends in a Look (the game's own inventory pictures). Run it after CDa's and CDb's, on the same character. On 2026-12-24 main (a39b4e9) was merged into the branch (2806d46): part A passed again for CDa to CDd, 74 checks offline, 141 with --bridge. Part B by EDGEweb's script 2026-12-24 on 2806d46 (EDGEkit scratch profile, REDcode 0.10.20, REDbridge 0.25.0, game closed): all 8 steps as expected; step 2's Look (the game's own inventory pictures) is the owner's, EF19. Found: a test record among the clothes, 'Wears Legs off'. Its findings fixed in 786d888 (character-check 146 with --bridge). Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer. The owner's Looks passed 2026-12-26 (NP1, on EDGEnpc's Current Tests page): part B passes."
    },
    {
     "name": "CDb Body and Face, in VS Code (branch character: the game's character creator in the Character tab, a hairstyle and its hair colors, a named skin tone, Preset Street, Random, Male and back keeping each body's choices, Start Over, kept over a reload)",
     "steps": 10,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code from the worktree .claude/worktrees/character with the launch configuration 'Run EDGEfab (Character Designer, scratch Desk)'; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-21 (scripts/character-check.mjs: 52 checks offline with a small creator made in the script for the switchers, 85 with --bridge on the game's own creators, presets and the MCP tools). Part B, 10 steps in testing.md 'CDb: Body and Face'; step 1 ends in a Look (the controls named as the game's creator names them). Run it with CDa's part B, on the same character. On 2026-12-24 main (a39b4e9) was merged into the branch (2806d46): part A passed again for CDa to CDd, 74 checks offline, 141 with --bridge. Part B by EDGEweb's script 2026-12-24 on 2806d46 (EDGEkit scratch profile, REDcode 0.10.20, REDbridge 0.25.0, game closed): all 10 steps as expected; step 1's Look (the controls named as the game names them) is the owner's, EF19. Found: the changed count against the dots, a color named twice. Its findings fixed in 786d888 (character-check 146 with --bridge). Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer. The owner's Looks passed 2026-12-26 (NP1, on EDGEnpc's Current Tests page): part B passes."
    },
    {
     "name": "CDa The doll, in VS Code (the Character Designer's first stage, branch character: New Character on the Desk, the Character tab, Female/Male, Show Doll in REDcode's view beside it, See in Game with no game, the tab after a reload, Delete)",
     "steps": 8,
     "status": "passed",
     "ranBy": "script (EDGEweb) or the owner, in VS Code from the worktree .claude/worktrees/character with the launch configuration 'Run EDGEfab (Character Designer, scratch Desk)' only; no game, no key",
     "waits": "nothing",
     "note": "Part A offline by Claude passed 2026-12-21 (scripts/character-check.mjs --bridge, 44 checks: the item, the MCP tools through the server, and the game's side read through REDbridge: the doll's meshes, each .anims on the base rig holding UI_full_shot, the paperdoll graph's default Idle state playing it). Part B, 8 steps in testing.md 'CDa: The doll'; steps 2 and 3 end in Looks (the doll breathing in the idle). A scripted run on 2026-12-21 could not start: the installed VS Code was updating. Never run this branch on the real EDGEfab data folder: every start copies its MCP server there. Part C (3 steps in the game, the Shadow Box) waits for the game folder's repair, not listed until then. On 2026-12-24 main (a39b4e9) was merged into the branch (2806d46): part A passed again for CDa to CDd, 74 checks offline, 141 with --bridge. Part B by EDGEweb's script 2026-12-24 on 2806d46 (EDGEkit scratch profile, REDcode 0.10.20, REDbridge 0.25.0, game closed): all 8 steps as expected; steps 2 and 3's Looks (the doll breathing in the inventory idle) are the owner's, EF19. Found: after a reload the tab forgot its doll and REDcode reopened it on the file's first clip. Its findings fixed in 786d888 (character-check 146 with --bridge). Moved from EDGEfab's dashboard entry 2026-12-25, with the Character Designer. The owner's Looks passed 2026-12-26 (NP1, on EDGEnpc's Current Tests page): part B passes."
    },
    {
     "name": "Connect an Assistant (EDGEfx's pattern: a Connect row per assistant found with its state, plugin-aware, connected twice said)",
     "steps": 3,
     "status": "partly run",
     "ranBy": "Part A offline by Claude (4 unit tests, a scratch home); part B the owner, in VS Code through F5",
     "waits": "owner",
     "ref": "NP2",
     "note": "docs/testing.md, Connect an Assistant. Built 2026-12-26 at 5868509 from EDGEfx main 6c70e5e. Part B writes the owner's real Claude Code settings."
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    "REDnode #80 (one call that makes a stand-in the edit's target), for ND's live editing",
    "A few clothing mods with refits, as samples for NMa (Read a clothing mod, built 2026-12-29)"
   ],
   "ownerActions": [
    {
     "ref": "NP1",
     "what": "Four yes-or-no answers, from the Character Designer's scripted run of 2026-12-24 (EDGEfab's branch character, 2806d46): CDa steps 2 and 3 (does the grey woman, then the man, stand and breathe in the inventory's idle?), CDb step 1 (are the Body and Face controls named as the game's own character creator names them?), CDc step 2 (are the Wardrobe's pictures the game's own inventory pictures?). Asked again in the EDGEnpc session's chat 2026-12-25 (the answers didn't save on EDGEweb's results page). Was EDGEfab's EF19. On EDGEnpc's Current Tests page since 2026-12-26 (#NP1), with Pass, Fail and Notes",
     "since": "2026-12-24",
     "done": "2026-12-26"
    },
    {
     "ref": "NP2",
     "what": "Connect EDGEnpc to Claude Code (the Current Tests page, NP2, 3 steps in VS Code through F5): Connect an Assistant lists each assistant found with its state, Connect Claude Code connects it, a new Claude Code session lists your characters through npc_list. It writes your real Claude Code settings, so it's yours",
     "since": "2026-12-26"
    },
    {
     "ref": "NP3",
     "what": "Clothes from mods on a mod you know (the Current Tests page, NP3: NMa's step 10, 1 step in VS Code through F5): add a published clothing mod with refits to Game Assets, and say whether its pieces, colors and bodies are what the mod's page says. A script can't: it needs a real mod and someone who knows it",
     "since": "2026-12-29"
    },
    {
     "ref": "NP4",
     "what": "See in Game with a whole design (the Current Tests page, NP4, 10 steps, about 20 minutes with the EDGEnpc session): the game running with REDnode and a throwaway save loaded; press F10 and Allow when REDnode asks; say whether the design looks right and the view goes to what is changed",
     "since": "2026-12-28"
    }
   ],
   "risks": [
    "REDcode #60 (the character stage, asked in EDGEnpc's name since 2026-12-25) is open: the doll stays in REDcode's animation view, without the design on it, until REDcode builds it"
   ],
   "currentTests": "https://claude.ai/artifact/1PWsMbPy5gmsvbqJMBZ1qC#edgenpc",
   "currentTestCount": {
    "tests": 3,
    "steps": 14,
    "refs": [
     "NP2",
     "NP4",
     "NP3"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEdirector",
   "code": "DR",
   "ownerSeq": 30,
   "currentTests": "https://claude.ai/artifact/S4zrVCFkjpH7AsjpWSuZJY#edgedirector",
   "group": "In development",
   "role": "Animation director: timelines that put the game's animations onto actors, as sequences and scenes",
   "stage": "early build",
   "version": "0.0.86",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [
    "edgedir-49"
   ],
   "plan": {
    "name": "Design phases D0 to D9",
    "source": "docs/design.md, docs/testing.md",
    "phases": [
     {
      "id": "D0",
      "title": "Spikes (done as other work, but the weather: REDnode #46)",
      "status": "done"
     },
     {
      "id": "D1",
      "title": "Timeline",
      "status": "built, tests pending"
     },
     {
      "id": "D2",
      "title": "Cast and clips",
      "status": "built, tests pending"
     },
     {
      "id": "D3",
      "title": "Preview (3D)",
      "status": "built, tests pending"
     },
     {
      "id": "D4",
      "title": "Transitions and sequences (both parts built as 0.0.13)",
      "status": "built, tests pending"
     },
     {
      "id": "D5",
      "title": "Play in game (all four parts built; every hand test in VS Code passed by script, the player against a stand-in; the player has not run in the game)",
      "status": "built, tests pending"
     },
     {
      "id": "DR1",
      "title": "The game app, the window in the game: open and play a scene there, as its own release file (built as 0.0.24 with the game app 0.2.0; not run in the game)",
      "status": "built, tests pending"
     },
     {
      "id": "DR2",
      "title": "The game app: adjust places and facings in the game, saved to the scene's file (built as 0.0.25 with the game app 0.3.0; not run in the game or with VS Code)",
      "status": "built, tests pending"
     },
     {
      "id": "DR3",
      "title": "The game app: pins, in the game and in the editor (built as 0.0.27 with the game app 0.4.0; not run in the game or in VS Code)",
      "status": "built, tests pending"
     },
     {
      "id": "D6",
      "title": "Audio, camera, weather (agreed 2026-11-18). D6a Weather built as 0.0.28 with the game app 0.5.0: passed by script in VS Code, not run in the game. D6b Audio built as 0.0.33 with the game app 0.7.0 (2026-11-26): passed by script in VS Code with nobody listening, not run in the game. D6c Camera: its plan in detail was agreed by the owner on 2026-12-30, and shots, cuts and glides are built the same day as 0.0.87 with the game app 0.13.0 (unit tested, the page seen in a headless browser; not run in VS Code or in the game). Moving shots come after, with their own plan",
      "status": "in progress"
     },
     {
      "id": "PG",
      "title": "Play in Game through REDnode's editor channel, with the player's Allow in the game, in place of a folder of files (plan agreed 2026-12-07; built the same day as 0.0.40 with the game app 0.8.0, which needs REDnode 0.70.0; unit tests pass; not run in VS Code or in the game)",
      "status": "built, tests pending"
     },
     {
      "id": "LV",
      "title": "The Library and Project views: one view of each lists what EDGEdirector uses from the EDGE Library and the open project (made animations, EDGEbuilder scenes); the Sets view lists the sets in use (agreed with the owner 2026-12-07 from Test B; built the same day as 0.0.41; not run in VS Code)",
      "status": "built, tests pending"
     },
     {
      "id": "VA",
      "title": "V as an actor: V's track plays on the real V, with animations on V's own skeleton (the game's and REDcode's clips for V), held at scene tier 3 from V's first clip to V's last, in first person until the camera track. The plan was written on 2026-12-09 (docs/v-as-an-actor.md, parts VA1 to VA5, questions V1 to V7); not agreed, nothing built",
      "status": "planned"
     },
     {
      "id": "LN",
      "title": "Lines: an actor speaks a game line with lips, voice and subtitle while their body plays its clips, through a small game scene for each line (REDnode #69 passed in the game on 2026-12-12; EDGEdirector #4). The plan was agreed by the owner on 2026-12-12 (docs/lines.md, parts LN1 to LN5). LN1 built the same day (0.0.54, the game app 0.10.0): the line lane under an actor and the game's own lines picked onto it from a voice; passed by script in VS Code but for the owner's Look. LN3 built (0.0.56): each line written as a small game scene by EDGEquest's writer (on its main, unreleased) and packed beside the scene's file; not run in VS Code. LN4 built (0.0.58 with the game app 0.11.0, 2026-12-13): the game app swaps a scene's lines archive in, spawns each speaker with a tag and starts each line's scene at its time through REDnode's scenes.play; its own lines archive (32 empty slots and the phase) is in the repo and in the app's download; unit tests pass, not run in VS Code or in the game. Left: the owner's Test K in the game. The voice in the preview has no route yet",
      "status": "built, tests pending"
     },
     {
      "id": "MA",
      "title": "Made animations in the game: clips made in REDcode and EDGEanim play on a scene's actors in the game, which the owner named on 2026-12-15 as the tool's main appeal. The plan was agreed by the owner on 2026-12-20 (docs/made-animations-in-the-game.md, parts MA1 to MA5). MA1 to MA3 built the same day (0.0.63 with the game app 0.12.1): the scene carries its own packed copy of its made clips' game files beside its file, written at each save and before Play in Game, and the game app swaps it in before it writes the workspots; unit tests pass, not run in VS Code or in the game. Left: the round by script (MA4), the owner's Test L (MA5), then a made clip's still hold",
      "status": "built, tests pending"
     },
     {
      "id": "D7",
      "title": "Pack, Library, baked",
      "status": "planned"
     },
     {
      "id": "D8",
      "title": "Script, video, MCP",
      "status": "planned"
     },
     {
      "id": "D9",
      "title": "AI track",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "first release",
    "needs": [
     "The owner's Tests A to D (in VS Code, about 45 minutes): begun 2026-12-07. A passed (its new spot S16, the clip tooltip, not run); B and C passed; D passed on 2026-12-08",
     "What is left of the sitting in the game after EDGEweb's runs of 2026-12-28 (the Current Tests page, 1 test, 1 step): the owner's own ears in Test K: whether a voice comes from its speaker (K4)",
     "The owner's two decisions: Pause and Resume, lines needing EDGEquest's next release",
     "GitHub setup: the social preview; whether the publish secrets reach the repo is unchecked (Pages is on since 2026-11-18)",
     "A Nexus page",
     "A Nexus summary block for the release's version in CHANGELOG.md (EDGEdirector #1 is done: the notes script checks it)"
    ],
    "state": "gated",
    "gatesBy": "EDGEdirector session, 2026-12-18",
    "gates": [
     {
      "what": "The scope of the first release is what is built: timeline, cast, preview, transitions, sequences, sets, Play in Game, adjust, pins, weather, audio and the viewpoint, without the camera (D6c) and packing (D7). The owner's word of 2026-12-08",
      "go": true,
      "done": "2026-12-08"
     },
     {
      "what": "The owner's Tests A to D in VS Code: all four passed (A to C on 2026-12-07, D on 2026-12-08), and Test A's part 2, what was built since (the viewpoint, copy and paste across scenes, the clip tooltip S16, number boxes, the + on an EDGEbuilder scene), on 2026-12-08 in the F5 window",
      "done": "2026-12-08"
     },
     {
      "what": "The rounds by script in VS Code of what was built since the last round. Passed in EDGEweb's nightly of 2026-12-08 on 0.0.51: the viewpoint 10 of 10, copy and paste across scenes 9 of 9, the weather tint's fade, the small changes of 0.0.45 and 0.0.47. 0.0.52's fixes from that run's notes passed their rerun on 2026-12-09, the output lines for a game sound in the preview among them. Nothing by script is open",
      "done": "2026-12-09"
     },
     {
      "what": "The game's frameworks updated for game 2.51 (the game was updated on 2026-12-08): the game runs again, and REDnode 0.97.0 is released for 2.51",
      "done": "2026-12-14"
     },
     {
      "what": "The rounds by script of spoken lines (built after the scope was set, 0.0.54 to 0.0.59 with the game app 0.11.1): every step passed but the owner's Look",
      "done": "2026-12-14"
     },
     {
      "what": "Test K: spoken lines in the game. By EDGEweb's run of 2026-12-28 (the game app 0.12.1): K1 to K3 and K5 to K10 as expected by what can be seen. K11 crashed the game at first and passed the same night with REDnode 0.105.3's mend (#79). On 2026-12-29 the voices' timing was measured: each voice starts at its line's time. The lips' fit was measured the same evening (the jaw against each line's lip sync clip, 0.98): K2 passed. The owner's, one thing a script cannot judge: whether a voice comes from its speaker (K4)",
      "refs": [
       "DR20"
      ]
     },
     {
      "what": "The owner's Look at the line lane",
      "refs": [
       "DR19"
      ],
      "done": "2026-12-26"
     },
     {
      "what": "Tests E to I in the game. By EDGEweb's runs of 2026-12-28: E run in full (all as expected but E8b, which has its own gate), F passed, G1 to G8 and I6 as expected. On 2026-12-29: Test G passed in full, and Test I too (I7 to I9 measured in the game with REDnode's sound trace, not heard)",
      "refs": [
       "DR1",
       "DR11",
       "DR13"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "Weather in the game (Test H's H4 to H8): passed by EDGEweb's run of 2026-12-28 (the game app 0.12.1, REDnode 0.105.3, game 2.51). The rain came in over about 4 to 5 s where the clip asks for 3 s; the clips were written by script, not made in VS Code",
      "done": "2026-12-28"
     },
     {
      "what": "Pause and Resume in the game (Test E's E8b, a fault; REDnode's workspot spike of 2026-12-15 confirmed that the route holds nothing). A fix waits on REDnode #68, so the release needs the owner's word: hide Pause and Resume in the preview (recommended), ship it as a known fault, or wait",
      "go": true
     },
     {
      "what": "Lines need EDGEquest's speaking scene writer, which is on EDGEquest's main and unreleased. The owner's word: release with lines marked as needing EDGEquest's next release (recommended), or wait for it",
      "go": true
     },
     {
      "what": "Made animations in the game (clips from REDcode and EDGEanim, which the owner named on 2026-12-15 as the tool's main appeal): the plan's five questions answered by the owner, all as recommended, so it is in the first preview",
      "go": true,
      "done": "2026-12-20"
     },
     {
      "what": "Made animations in the game, built as 0.0.63 with the game app 0.12.1: its round by script in VS Code passed (2026-12-21), and in the game L1 to L5, L7 and L8 passed by EDGEweb's runs of 2026-12-28 (a made clip plays, from the project and the Library). L6 (the same clip also in REDcode's packed project in the game) passed by EDGEweb's run of 2026-12-29: all eight steps are as expected",
      "refs": [
       "DR23"
      ],
      "done": "2026-12-29"
     },
     {
      "what": "GitHub setup (the social preview; whether the publish secrets reach the repo is unchecked) and a Nexus page",
      "refs": [
       "DR3"
      ],
      "go": true
     },
     {
      "what": "At the release, by this session: the README's status line and badge, the changelog's sections for the extension and the game app, and the Nexus summary block (kept current under Unreleased; EDGEdirector #1)"
     },
     {
      "what": "The wiki brought up to the release. Its in-game pictures are live since 2026-12-28 (EDGEweb: the Mod Manager, adjust, pins, weather)",
      "after": true
     }
    ],
    "byRun": [
     "Test J, the camera spike, J1 to J11",
     "Test E's open steps, E10 and E12 to E16",
     "Test F, adjust in the game, F1 to F10",
     "Test G, pins in the game, G1 to G8",
     "Test H in the game, weather, H4 to H8",
     "Test I's I6 to I12, sound measured and not heard (I11 and I12 with EDGEwave's unreleased 0.6.0)",
     "Test K, spoken lines, K1 to K3 and K5 to K12 by what can be seen, with the voices' timing and the lips' fit measured",
     "Test L, made animations, L1 to L8",
     "Search and Filter's steps 26 to 30 (the filled funnel and magnifier, folded stays folded)"
    ]
   },
   "handTests": [
    {
     "name": "D1 Timeline",
     "steps": 23,
     "status": "passed",
     "ranBy": "script",
     "note": "Step 23 (a scene file that starts the editor opens as text) is left as VS Code's limit"
    },
    {
     "name": "D2 Cast, part 1",
     "steps": 15,
     "status": "passed",
     "ranBy": "script",
     "note": "15 of 15 on 0.0.6"
    },
    {
     "name": "D2 Clips, part 2",
     "steps": 17,
     "status": "passed",
     "ranBy": "script",
     "note": "17 of 17 on 0.0.6, REDbridge 0.14.0"
    },
    {
     "name": "D2 Made animations, part 3",
     "steps": 6,
     "status": "passed",
     "ranBy": "script",
     "note": "6 of 6 on 0.0.6"
    },
    {
     "name": "D3 Preview",
     "steps": 17,
     "status": "passed",
     "ranBy": "script",
     "note": "17 of 17 on 0.0.9; the four fixes of 0.0.10 passed a rerun"
    },
    {
     "name": "D4a Transitions",
     "steps": 15,
     "status": "passed",
     "ranBy": "script",
     "note": "12 of 15 on 0.0.13; the three failed steps were fixed in 0.0.14 and passed their rerun, by sight too"
    },
    {
     "name": "D4b Sequences",
     "steps": 19,
     "status": "passed",
     "ranBy": "script",
     "note": "19 of 19 on 0.0.13; its five notes fixed in 0.0.14 and rerun"
    },
    {
     "name": "D5b The cue sheet",
     "steps": 11,
     "status": "passed",
     "ranBy": "script",
     "note": "0.0.80 (2026-12-28): step 11 passed by EDGEweb's run of 2026-12-30 on 0.0.86: a clip made for another rig has an In the game line saying it is left out and why (the clip put in through the scene's file, not the picker). 10 of 10 on 0.0.16; the two changes of 0.0.18 from its notes passed too",
     "waits": "nothing"
    },
    {
     "name": "D5a Sets",
     "steps": 14,
     "status": "passed",
     "ranBy": "script",
     "note": "11 of 14 on 0.0.18; the three misses were fixed in 0.0.19 and passed their rerun; 0.0.20's small change passed too"
    },
    {
     "name": "D5d Play in game, in VS Code",
     "steps": 13,
     "status": "passed",
     "note": "13 of 13 on 0.0.22 and the fix of 0.0.23, against a stand-in. Step 3 as changed in 0.0.24 passed in both its cases on 2026-11-21; Open the Download was not pressed",
     "ranBy": "script"
    },
    {
     "name": "DR1 The Director's window",
     "steps": 13,
     "status": "passed",
     "ranBy": "script",
     "note": "12 of 13 on 0.0.29 with the game app 0.6.0 (2026-11-21); the miss (step 12) was fixed in the game app 0.6.1 and passed its rerun"
    },
    {
     "name": "DR2 Adjust",
     "steps": 12,
     "status": "passed",
     "ranBy": "script",
     "note": "12 of 12 on 0.0.29 with the game app 0.6.0 (2026-11-21), against a stand-in. One sentence changed in 0.6.1 from its notes and passed its rerun"
    },
    {
     "name": "DR3 Pins",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "10 of 10 on 0.0.29 with the game app 0.6.0 (2026-11-21), against a stand-in"
    },
    {
     "name": "DR3 Pins in the editor",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "10 of 10 on 0.0.29 (2026-11-21). With 0.0.30's change from its notes, the round passed again, 10 of 10"
    },
    {
     "name": "D6a Weather",
     "steps": 11,
     "status": "passed",
     "ranBy": "script",
     "note": "8 of 11 on 0.0.29 (2026-11-21); the three misses were fixed in 0.0.30 and passed their rerun. 0.0.31's small changes and 0.0.32's fixes passed by script on 2026-11-25, but for the game path warning's text, which was read in the log only"
    },
    {
     "name": "D6b Audio",
     "steps": 14,
     "status": "passed",
     "ranBy": "script",
     "note": "14 of 14 on 0.0.33 with the game app 0.7.0 (2026-11-26), in VS Code with a stand-in. Nobody listened: that sound is heard is the owner's to say (Test I). MP3 and FLAC not tried. Its four small fixes in 0.0.34 with the game app 0.7.1 passed their rerun the same day"
    },
    {
     "name": "The rename",
     "steps": 12,
     "status": "passed",
     "ranBy": "script",
     "note": "A check of the rename from EDGEdir to EDGEdirector. Round 1 on 0.0.37 with the game app 0.7.3 (2026-12-02): steps 1 to 9 and 11 as expected; a fault found (the game app was not told of unsaved scenes), fixed in 0.0.38. Round 2 on 0.0.38 (2026-12-03): step 12, which checks the fix, and step 10 as reworded, as expected"
    },
    {
     "name": "The viewpoint",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "New in 0.0.48 with the game app 0.9.0 (2026-12-08), proposed by the owner from Test E and agreed that day: where V stands and looks when a scene starts in front of V, so the scene is put in the world to match and an actor behind the viewpoint starts behind V. Round 1 by script on 2026-12-08 (EDGEweb's nightly, on 0.0.51): 10 of 10 as expected, with the stand-in at the game app 0.9.0; step 6's two pictures are the owner's Look. The owner's own look in the F5 window on 0.0.48 (six steps): all pass. 0.0.52 draws only the mark's ring and arrow from close by (from the round's note; not run). In the game it is the owner's (Test E, E15 and E16). docs/testing.md, The viewpoint",
     "waits": "nothing"
    },
    {
     "name": "Lines, in the editor",
     "steps": 18,
     "status": "passed",
     "ranBy": "script",
     "note": "0.0.86 (2026-12-30): step 18 passed by EDGEweb's run that day: a line 4 s after the same actor's last one is marked too soon, since the game needs about 4.5 s (it was 3). Steps 1 to 17 passed.LN1 of the lines plan (0.0.54, 2026-12-12): a line lane under an actor's track, a voice of the game chosen for it, and the game's own lines picked onto it. By script (EDGEweb): round 1, steps 1 to 14 as expected (0.0.54), one fault found and fixed in 0.0.55; round 2, steps 16 and 17 as expected (0.0.55). Step 15, the owner's Look (are line clips easy to tell from animation clips): \"yes\" on 2026-12-26",
     "waits": "nothing"
    },
    {
     "name": "D6c Camera",
     "steps": 20,
     "status": "not run",
     "note": "0.0.87 with the game app 0.13.0 (2026-12-30, at the owner's yes to the camera plan): a camera track whose clips are shots made from the preview's view (Shot from View), Through the Camera, camera shapes in the preview, a shot's lens, aim (angles or an actor) and glide, and against the stand-in the game app's two cameras: cuts, glides, the view given back to V. 19 steps for a script in VS Code and one Look for the owner. The page's side was seen in a headless browser by the EDGEdirector session; nothing has run in VS Code",
     "waits": "script"
    },
    {
     "name": "Paths from a set",
     "steps": 7,
     "status": "partly run",
     "ranBy": "script",
     "note": "0.0.71 (2026-12-22, at the owner's yes): a scene on a set reads the set's EDGEbuilder paths, lists them in the inspector with their lengths and draws each in the preview as a cyan line. Nothing follows a path yet. By script (EDGEweb, 2026-12-24, 0.0.73, a path written by hand): steps 1, 2, 3, 5 and 6 as expected; step 4 in part, since there is no picture of EDGEbuilder's own drawing of a path to compare with (and no file EDGEbuilder itself saved has been read). Step 7, the owner's Look (DR26), was answered Yes on 2026-12-25. Open: step 4 against a path EDGEbuilder itself saved and drew",
     "waits": "other"
    },
    {
     "name": "The wiki book",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "0.0.68 (2026-12-22), the owner's idea for every EDGE tool: a book in the tool's top side bar header opens its wiki front page, in a tab of the editor. From 0.0.73 the header's entry is only in the copy packaged for EDGEkit (Open VSX), not in the source, so VS Code shows no error for it. Steps 1 and 2 as expected by script in EDGEkit (EDGEweb, 2026-12-24, the EDGEkit copy of 0.0.73), step 4 (both copies package right) as expected. Step 3 as expected by script in plain VS Code 1.151.1 with the plain 0.0.74 copy (no book, no error, no log line; the page itself did not load in that test copy, which the firewall keeps from the internet). The Release workflow's new packaging step has not run: check it at the first release run",
     "waits": "nothing"
    },
    {
     "name": "Search and Filter",
     "steps": 30,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's run: step 30, the filled magnifier, as expected in two rounds on 0.0.82 at bf77d3f (dated 2026-12-28 by EDGEweb), so every step has passed and the owner's Looks are answered. 0.0.82: the magnifier is filled in while a search is on, with EDGEweb's shared icon, as the owner asked in DR28's Look (2026-12-28: yes, it is clear, and it should be a filled one, as the funnel is, in every tool). Every scripted step up to 29 has passed: steps 26 to 29 as expected by script on 2026-12-28 (EDGEweb, installed EDGEkit 1.143.4, 0.0.79 at f828006). Open: the owner's Look on the magnifier (DR28). 0.0.79 (2026-12-26, the owner's yes that day): in Animations the magnifier is a marked one while a search is on (step 29, a Look for the owner, DR28).0.0.78 (2026-12-26), from the owner's No to the Look on the folded names (DR25): the words are out of the view's name; a short grey word follows the name while the view is open, and a folded view shows its name only (step 28, for a script, not run). 0.0.75 to 0.0.77 (2026-12-25; in 0.0.77 a fold made under a filter holds while the filter's words change and after Clear, until a new filter finds something inside it, the owner's yes of that day), from the owner's answer to the Look at step 19 (DR24: the funnel should be filled in while a filter is on, the norm for every tool) and the owner's rule that a row folded by hand under a filter stays folded: steps 26 and 27, for a script, not run. Still open for the owner: the Look on the folded names (DR25). Every scripted step up to 25 has passed: steps 24 (each view keeps which headings and folders are open through a filter or a search) and 25 (one Clear button with one icon, the owner's yes of 2026-12-23) as expected by script on 2026-12-24 (EDGEweb, 0.0.73). 0.0.63 (2026-12-20), the owner's rule for every EDGE tool: Filter... and Clear the Filter in all five views, and in Animations the filter narrows a search's hits, the view's line says both states, and an emptied list says which of the two emptied it. Round 1 by script (EDGEweb, 2026-12-21, on 0.0.64, with EDGEdirector's own cache of the game since the game folder had lost its r6): steps 1 to 18 as expected. From its notes, 0.0.65: the search takes loose words (sitting finds sit), a folded view says a filter is on, the emptied row's wording, the Library's other headings open under a filter: steps 20, 22 and 23 as expected in round 2; step 21 (a folded view says a filter is on) as expected in round 3 on 0.0.66, where the words are in the view's own name, Desk (filter on). The owner's two Looks of that time, step 19 (DR24) and the folded names (DR25), are answered",
     "waits": "nothing"
    },
    {
     "name": "Made animations in the game",
     "steps": 13,
     "status": "passed",
     "ranBy": "script",
     "note": "0.0.63 with the game app 0.12.1 (2026-12-20; 0.0.62 with five fixes from a review before anything ran), MA1 to MA3 of the plan: in VS Code against the stand-in for the game, with REDcode (a made clip in an open project) and REDbridge for the pack. Three rounds by script (EDGEweb, 2026-12-21): steps 1 to 3, 5 to 10 and 11 as expected on 0.0.64; step 4 on 0.0.65 (the stand-in prints each clip's set); 10b and 12 on 0.0.66 (the inspector follows a change in the scene's copy with the clip left selected); 10c was a wrong step and is a unit test. This is the editor's half against the stand-in: in the game it is the owner's Test L (DR23), not run",
     "waits": "nothing"
    },
    {
     "name": "Button states",
     "steps": 9,
     "status": "passed",
     "ranBy": "script",
     "note": "0.0.60 (2026-12-19): the scene editor's buttons answer as EDGEfx's do, its media/buttons.css taken as it is, at the owner's word for every tool. Round 1 by script (EDGEweb, 2026-12-19): steps 1 to 5 and 7 as expected; step 6's flash on Play lasted 2 ms, since starting the preview outlasted it. Fixed in 0.0.61 (the flash counts from the next frame drawn): step 9, as expected in round 2 (2026-12-20). Step 8, the owner's Look on the Overnight Results page (2026-12-20): \"Yes\"",
     "waits": "nothing"
    },
    {
     "name": "Lines, in the game app",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "LN4 of the lines plan (0.0.58 with the game app 0.11.0, 2026-12-13), against the stand-in for the game and REDnode's channel, with EDGEquest's writer in VS Code. Round 1 by script (EDGEweb): steps 1 to 8 as expected (the swap before the spawn, the speaker's tag, each line started a second before its time, Stop waiting for a line to end, the lines left out when a part is missing), with one fault: the play's notes were shown nowhere. Fixed in 0.0.59 with the game app 0.11.1: steps 9 and 10, as expected in round 2 (2026-12-14). Every step has passed by script. In the game it is the owner's Test K",
     "waits": "nothing"
    },
    {
     "name": "Lines, the scenes",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "LN3 of the lines plan (0.0.56, 2026-12-12; step 10 is 0.0.57's: every slot and the phase in each archive): at a save each line is written as a small game scene by EDGEquest's writer and packed into a lines folder beside the scene's file. By script (EDGEweb, 2026-12-12 and 13): 10 of 10 as expected. Found in it, EDGEquest's: with REDcode in the window its writer warns on every write that the line has no subtitle entry (a bridge with no locLines); the scenes are written all the same. Fixed on EDGEquest's main at 7ca0b72: step 1 again on 2026-12-14, no warning",
     "waits": "nothing"
    },
    {
     "name": "Copy and paste across scenes",
     "steps": 10,
     "status": "passed",
     "ranBy": "script",
     "note": "New in 0.0.46 (2026-12-08), asked for by the owner during Test D: clips copied in one scene's tab paste in another's, and a whole track can be copied with its actor, its place and its clips. Round 1 by script on 2026-12-08 (EDGEweb's nightly, on 0.0.51): 9 of 9 as expected; the owner's C1 to C5 by hand the same day: pass. Round 2 on 2026-12-09 (0.0.52): step 10, a copied track takes its place along as numbers, as expected. docs/testing.md, Copy and paste across scenes",
     "waits": "nothing"
    },
    {
     "name": "The clip tooltip",
     "steps": 6,
     "status": "passed",
     "note": "New in 0.0.39 (2026-12-07), asked for by the owner during Test B: a quick look at a clip when the pointer rests on it. Passed by script on 2026-12-08 (EDGEweb's nightly, on 0.0.42 in VS Code): 6 of 6; step 5's order was reworded. The owner's own look is spot S16 in Test A. docs/testing.md, The clip tooltip",
     "waits": "nothing"
    },
    {
     "name": "Play in Game through REDnode",
     "steps": 14,
     "status": "passed",
     "note": "New in 0.0.40 with the game app 0.8.0 (2026-12-07). In VS Code with the stand-in started as --channel, which also stands in for REDnode's editor channel; it replaces steps 3 to 13 of D5d. Round 1 by script on 2026-12-08 (EDGEweb's nightly, on 0.0.42): 12 of 14 as expected; step 1 (the waiting line came up under the message that the app is missing) and step 12 (another tab kept a stale line after the player was gone) each had one fault. Both are fixed in 0.0.43 and passed their rerun the same day. Nothing of it has run in the game: that is the owner's, Test E's E12 and E14 with the new builds. docs/testing.md, Play in Game through REDnode",
     "waits": "nothing"
    },
    {
     "name": "The Library and Project views",
     "steps": 13,
     "status": "passed",
     "note": "New in 0.0.41 (2026-12-07), from the owner's points in Test B. In VS Code with the game's files, a scratch EDGE Library and, for step 11, a REDcode project with a made clip. Round 1 by script on 2026-12-08 (EDGEweb's nightly, on 0.0.42): 13 of 13 as expected; step 12's words were corrected. From its notes 0.0.43 adds a Reveal in File Explorer button on a row of another kind (step 3), which passed its rerun the same day. docs/testing.md, The Library and Project views",
     "waits": "nothing"
    },
    {
     "name": "The Animations filter",
     "steps": 11,
     "status": "passed",
     "note": "New in 0.0.42 (2026-12-07), at the owner's ask: a typed filter (the funnel) beside the search, as REDcode's Game Assets view has one, over each animation file's path and each animation's name, with * and ?; the tree keeps what matches. Round 1 by script on 2026-12-08 (EDGEweb's nightly, with the game's files): 11 of 11 as expected. From its notes 0.0.43 changes the view's line when a search is on over a filter (step 9), which passed its rerun the same day. Whether the filter and the search both stay is the owner's to say after trying it. docs/testing.md, The Animations filter",
     "waits": "nothing"
    }
   ],
   "ownerSpotTests": [
    {
     "id": "A",
     "feature": "The editor: timeline, play, save, the Desk (S1, S2: passed on 2026-12-07, on 0.0.38), and part 2 in the F5 window on 2026-12-08: the viewpoint, copy and paste, the clip's tooltip (S16), all passed",
     "status": "passed",
     "ref": "DR5",
     "since": "2026-11-18"
    },
    {
     "id": "B",
     "feature": "Actors and animations (S3 to S7: passed on 2026-12-07, on 0.0.38; S7 once its wording was cleared up)",
     "status": "passed",
     "ref": "DR6",
     "since": "2026-11-18"
    },
    {
     "id": "C",
     "feature": "The 3D preview, transitions, sequences (S8 to S10: passed on 2026-12-07, on 0.0.38; S9's last part once its step was reworded)",
     "status": "passed",
     "ref": "DR7",
     "since": "2026-11-18"
    },
    {
     "id": "D",
     "feature": "Sets, what the game will not match, pins in the editor (S11, S12, S15): passed on 2026-12-08, in the F5 window on 0.0.44 and 0.0.45",
     "status": "passed",
     "ref": "DR8",
     "since": "2026-11-18"
    },
    {
     "id": "E",
     "feature": "The game app in the game: open and play a scene (E1 to E9 and E11 run by 2026-12-08, as expected but E8b, Pause and Resume, a fault filed as REDnode #68; E10 and E12 to E16 as expected by script in the owner's game on 2026-12-28, E12 and E14 after the owner's Allow. Every step has run; the one step not as expected is E8b. Nothing in it is left for the owner: E8b waits on REDnode #68, and whether Pause and Resume are hidden for the release is a release decision)",
     "status": "failed",
     "ref": "DR9",
     "since": "2026-11-20",
     "done": "2026-12-28"
    },
    {
     "id": "F",
     "feature": "The game app in the game: adjust a scene (10 steps): F1 to F10 as expected by script in the owner's game on 2026-12-28, at the owner's handing over to EDGEweb; a playing actor moves and plays on, a move takes about 10 s",
     "status": "passed",
     "ref": "DR10",
     "since": "2026-11-18"
    },
    {
     "id": "G",
     "feature": "The game app in the game: pins (8 steps): G1 to G8 as expected by script in the owner's game on 2026-12-28; G1 again on 2026-12-29 with Hide all off: the pin stands in the world with its name and distance, and typing its name did not move V. Passed by EDGEweb's runs",
     "status": "passed",
     "ref": "DR11",
     "since": "2026-11-18"
    },
    {
     "id": "H",
     "feature": "Weather: in the editor, then in the game (H1 to H3 and H9's Looks passed in the editor; H4 to H8 in the game passed by EDGEweb's run of 2026-12-28, the game app 0.12.1 with REDnode 0.105.3 on game 2.51)",
     "status": "passed",
     "ref": "DR12",
     "since": "2026-11-18"
    },
    {
     "id": "I",
     "feature": "Sound: in the editor, then in the game. Passed: I1 to I5 by the owner in the editor (2026-12-08, by ear); I6 to I9 in the game by EDGEweb's runs of 2026-12-28 and 29, measured with REDnode's sound trace and not heard (the file starts at its clip and trim point, fades, pauses, resumes, stops; the game app 0.12.1, REDnode 0.106.1); I10 to I12 in the editor by EDGEweb's runs of 2026-12-29 (a game sound in the preview; its first play within half a second needs EDGEwave 0.6.0, not released, and is late with 0.5.0). Not tried: the game's Dialogue volume slider on a sound file",
     "status": "passed",
     "since": "2026-11-26",
     "ref": "DR13"
    },
    {
     "id": "L",
     "feature": "Made animations in the game: a clip made in REDcode or EDGEanim plays on an actor between the game's own clips (8 steps). By script in the owner's game on 2026-12-28: L1 to L3, L5, L7 and L8 as expected (a made clip plays in the game, from the project and from the Library with VS Code closed; a first run had used a wrong test file); L4 as expected after the owner's Allow (a clip changed in REDcode plays changed); L6 as expected by EDGEweb's run of 2026-12-29: passed by EDGEweb's runs, the extension 0.0.82 with the game app 0.12.1",
     "status": "passed",
     "since": "2026-12-20",
     "ref": "DR23"
    },
    {
     "id": "M",
     "feature": "Camera shots in the game: the view cuts to each shot on time, glides, and comes back to V; the frame against the editor's; V during a shot (12 steps). Not ready: it needs the game app 0.13.0 in the game, which waits on the owner's word for the EDGEdeck library",
     "status": "not run",
     "since": "2026-12-30",
     "ref": "DR30"
    }
   ],
   "waitingOn": [
    {
     "who": "REDnode",
     "what": "Blend times at a jump measured in the game (the weather calls are done and passed in the game)",
     "ref": "REDnode #46"
    },
    {
     "who": "REDnode",
     "what": "V as an actor in the game. REDnode's spike ran on 2026-11-23: the real V plays the game's own player workspots, NPC clips do not play on V (V's skeleton is another one), the photo mode copy crashes when spawned. REDnode's scene spike (2026-11-30): the game's cutscene copy of V spawns, looks like V with V's clothes and plays clips, but its walk slides. Since then (REDnode 0.81.0, passed in the game): a workspot written on V's skeleton plays on the real V, scene tier 3 holds V, and V is always given back. EDGEdirector's plan for it was written on 2026-12-09 and waits for the owner (DR17). Still to come from REDnode: the third person view of V as a call, after Test J",
     "ref": "REDnode #47"
    },
    {
     "who": "REDnode",
     "what": "Directing a person not spawned with the workspot: it worked in REDnode's scene spike on a spawned person through a device at their feet (2026-11-30, a brief T pose at each clip change); the game's own crowd people stopped but did not play the clip. The editor channel call that reaches a package passed in the game in REDnode 0.70.0: EDGEdirector's Play in Game is built on it since 0.0.40 with the game app 0.8.0 (2026-12-07; not run in VS Code or in the game)",
     "ref": "REDnode #48"
    },
    {
     "who": "REDnode",
     "what": "A way to hold a spawned person still in the middle of a workspot clip and let them go on from that moment, for the game app's Pause and Resume and the last pose at a scene's end. Found in the owner's Test E (E8b, 2026-12-08): with the game's time dilation on one person the hold comes late and Resume does not go on in place. Filed 2026-12-08 at the owner's word; no answer yet",
     "ref": "REDnode #68"
    },
    {
     "who": "EDGEbuilder",
     "what": "A vehicle kind in its scenes and an id in a scene file, for EDGEdirector's sets",
     "ref": "EDGEbuilder #6"
    },
    {
     "who": "REDcode",
     "what": "Clips on V's own skeleton (Clips for V, AT4: its required steps passed with the owner on 2026-12-01). EDGEdirector's plan for V as an actor rests on them (written 2026-12-09, waits for the owner, DR17); nothing more is asked of REDcode. (REDcode #39, Add to Library for a made clip, shipped in REDcode 0.10.18 and is closed)",
     "ref": "REDcode AT4"
    },
    {
     "who": "REDnode",
     "what": "A move that holds on a spawned person: the walk to a place works (stop the workspot, walk, play again), but world.move moved nobody during a workspot nor after it was stopped (the scene spike, 2026-11-30); REDnode tries the game's teleport and a longer wait next. The id and facing on a pin passed in the game in REDnode 0.70.0 (EDGEdirector does not read them yet)",
     "ref": "REDnode #50"
    }
   ],
   "ownerActions": [
    {
     "ref": "DR30",
     "what": "The camera is built (0.0.87 with the game app 0.13.0). Say in EDGEdirector's own chat whether the game app 0.13.0 test build goes into your EDGEdeck library (it replaces 0.12.2 at your next Deploy). Then Test M, camera shots in the game (12 steps, 20 minutes): run it, or hand it to EDGEweb from the Current Tests page once it is listed there",
     "since": "2026-12-30"
    },
    {
     "ref": "DR29",
     "what": "Read the camera's plan in detail and answer its five questions, CA1 to CA5, in EDGEdirector's own session (https://edgemodders.github.io/EDGEdirector/d6c-camera.html). Answered on 2026-12-30: all five as recommended",
     "since": "2026-12-30",
     "done": "2026-12-30"
    },
    {
     "ref": "DR1",
     "what": "Tests E to I in the game: nothing is left for you. EDGEweb's runs of 2026-12-28 and 29 ran them: E in full (all as expected but E8b, Pause and Resume, a known fault), F, G, H and I passed (I's sound measured in the game, not heard)",
     "since": "2026-11-18",
     "done": "2026-12-29"
    },
    {
     "ref": "DR3",
     "what": "GitHub: the social preview; create a Nexus page",
     "since": "2026-11-18"
    },
    {
     "ref": "DR4",
     "what": "Wiki screenshots: five placeholders in EDGEdirector's wiki section wait for shots, four from the game and one of a mod manager (save them into EDGEweb's docs/assets/shots/inbox/); the four from VS Code were taken by EDGEweb on 2026-11-26; the in-game ones and the Mod Manager's by EDGEweb, live since 2026-12-28",
     "since": "2026-11-18",
     "done": "2026-12-28"
    },
    {
     "ref": "DR14",
     "what": "Run Test J in the game: the camera spike (11 steps, 15 minutes, needs none of the other tests); the spike package is in the game again since 2026-12-22 (copied by hand at the owner's word after the game folder's repair; EDGEdirector camera spike (D6c) in REDnode's list). D6c Camera is built from its answers",
     "since": "2026-11-27",
     "done": "2026-12-28"
    },
    {
     "ref": "DR17",
     "what": "Read the plan for V as an actor and answer its seven questions, V1 to V7, in EDGEdirector's own session (https://edgemodders.github.io/EDGEdirector/v-as-an-actor.html). Each has a recommendation; nothing is built before your word. VA1 to VA4 need no game",
     "since": "2026-12-09"
    },
    {
     "ref": "DR19",
     "what": "One Look on the Overnight Results page, yes or no, on a fresh picture: are a line lane and its lines easy to tell from the actor's own clips, with the words reading well on the clips (the sandstorm Look passed on 2026-12-12: \"It's better yes\")",
     "since": "2026-12-12",
     "done": "2026-12-26"
    },
    {
     "ref": "DR20",
     "what": "Test K, spoken lines, what is left for you (about 5 minutes): one thing a script cannot judge, K4: whether a voice comes from where its speaker stands (walk round a speaker while a line is said). The lips' fit was measured on 2026-12-29 and passed. EDGEweb left the scene EDGEweb Test Lines on your Desk for it; open it in the game app and press Play. Everything else ran by script on 2026-12-28 and 29 (K1 to K3 and K5 to K11 as expected; K11 crashed the game at first and passed with REDnode 0.105.3), the voices' timing measured (each voice starts at its line's time). This row is also the owner's spot test K: it is listed once, here. A finding from it, mended in the game app 0.12.2: an actor's line that came barely 4 s after their last one was left out after a short freeze of the game; K12 passed by EDGEweb's run with 0.12.2 in the game (18 of 18 lines said, the latest 0.6 s late)",
     "since": "2026-12-13"
    },
    {
     "ref": "DR24",
     "what": "One Look on the Overnight Results page, yes or no: with a search and a filter both on in EDGEdirector's Animations view, is it clear from the view's line and its buttons what each is doing, and how to clear each?",
     "since": "2026-12-21",
     "done": "2026-12-25"
    },
    {
     "ref": "DR25",
     "what": "One Look on the Overnight Results page (n1220-look-drfold), yes or no: is the view's own name the right place to say that a filter or a search is on, as in Desk (Filter On), so that a folded view says it too? To know: on an open view the name is cut short while the view's buttons show; the line under the header still says it in full",
     "since": "2026-12-21",
     "done": "2026-12-26"
    },
    {
     "ref": "DR27",
     "what": "Say in EDGEdirector's own chat: (1) whether the camera spike for Test J, copied into the game by hand, goes into your EDGEdeck library as a mod in its place; (2) whether the search's button should change while a search is on, as the funnel fills in for a filter (a view's name cannot hold icons); (3) whether the three old packages in the repo's dist folder are deleted and the old EDGEdirector copies uninstalled from VS Code (0.0.38) and EDGEkit (0.0.68)",
     "since": "2026-12-26",
     "done": "2026-12-26"
    },
    {
     "ref": "DR28",
     "what": "One Look on the Overnight Results page (two pictures, taken 2026-12-28), yes or no: in EDGEdirector's Animations view with a search on, is it clear from the magnifier that a search is on? (0.0.79: the magnifier is a marked one while a search is on, as the funnel is filled in for a filter; the icon set has no filled magnifier)",
     "since": "2026-12-26",
     "done": "2026-12-28"
    },
    {
     "ref": "DR26",
     "what": "One Look on the Overnight Results page, yes or no: in EDGEdirector's preview, is a path of the set easy to see and tell from the pins' posts and the props, and does its place against the people look right?",
     "since": "2026-12-24",
     "done": "2026-12-25"
    },
    {
     "ref": "DR23",
     "what": "Test L, made animations, what is left for you: L6 only. With REDcode's project of a made clip also packed and in the game (REDcode's Pack and Play), play a scene that uses the clip and say whether anything differs: the same clip is then in two archives. Every other step ran by script on 2026-12-28: a made clip plays in the game. L6 passed by EDGEweb's run on 2026-12-29: nothing differs",
     "since": "2026-12-20",
     "done": "2026-12-29"
    }
   ],
   "risks": [
    "The game app has run in the game only as far as playing one scene (2026-11-20). Pause and the last pose held (0.6.0), adjust, pins and the weather are untried there",
    "Seen once in a scripted round: a message that unsaved changes were put back, with no window reload; not reproduced, nothing lost",
    "Every hand test was run by script with nobody watching",
    "V has no head in the preview: no V with a head can be exported",
    "The first read of the game is slow: about 3.5 minutes for the animation index",
    "Which way an actor's Turn turns against the game is unverified until D5",
    "How the game's own join at a jump compares with the preview's transitions is not measured yet",
    "Adjust on a playing actor: REDnode's move for a spawned person holds since 0.88.0 (in the released 0.97.0), 1.5 to 6 s a move; the game app calls it as built, unverified with the game app itself (Test F)",
    "Pause and Resume do not hold a playing actor in the game (REDnode's workspot spike, 2026-12-15: time dilation holds nothing); a route is asked of REDnode on #68",
    "Spoken lines: an actor's next line was left out when it came less than 4 s after their last one's end, and one with barely 4 s was lost to a short freeze of the game (measured 2026-12-29; the cause was EDGEdirector's own rule of 3 s, not REDnode). Mended in 0.0.86 with the game app 0.12.2 (the editor asks for 4.5 s; a line waits up to 1.5 s and is said late), which passed in the game: with a hitch of 0.2 to 0.4 s in three of six looped rounds all 18 lines were said, the latest 0.6 s late (EDGEweb's run; the game app 0.12.2 is in the owner's game)",
    "Spoken lines need REDnode 0.105.3 or later to be safe: before it, closing or switching off the game app while a line was being said crashed the game (K11; with 0.105.3 the speaker finishes the line and the game stays up, seen once on 2026-12-28). The game app's own minimum REDnode is lower and has not been raised",
    "Made animations: REDcode's own swap of a packed project into the running game was not part of Test L's L6 (the packed file was put in by EDGEweb's test session); the two archives at once played the same"
   ],
   "checkedBy": "EDGEdirector session, 2026-12-30, the camera built (the owner agreed the camera plan, DR29 done; shots, cuts and glides built as 0.0.87 with the game app 0.13.0, its test for a script, Test M and DR30), EDGEdirector session, 2026-12-30, the camera's plan (D6c's plan in detail is written, for the owner's review: DR29, five questions; nothing built), EDGEdirector session, 2026-12-30, after the nightly (the two editor steps passed by EDGEweb's run; nothing by script is open; next is D6c's plan in detail), EDGEdirector session, 2026-12-30, the nightly round (two editor steps for a script: Lines step 18 and the cue sheet's step 11; the LN phase page cut to K4; README's status brought up to the in-game runs), EDGEdirector session, 2026-12-30, K12 (K12 passed by EDGEweb's run with the game app 0.12.2, which is in the owner's game; of Test K only K4 is left), EDGEdirector session, 2026-12-30, later (the owner's count corrected: DR20 is listed once, as the action, and spot test E, DR9, is done for the owner: every step ran, E8b waits on REDnode #68), EDGEdirector session, 2026-12-30 (the dropped line's cause was EDGEdirector's own 3 s rule, by EDGEweb's measurement; 0.0.86 with the game app 0.12.2 mends it, step K12 not run; the game app 0.12.2 test build went into the owner's EDGEdeck library at the owner's word, on and not deployed), EDGEdirector session, 2026-12-29, very last (K2's lip fit measured and passed, only K4 is left for the owner, 1 test and 1 step; a new risk: a hitch drops a speaker's next line, REDnode #81), EDGEdirector session, 2026-12-29, last (Test I passed in full by EDGEweb's runs, DR1 done; of Test K only K2's lip fit and K4 are left for the owner; the Current Tests page has 1 test and 2 steps), EDGEdirector session, 2026-12-29, late night (I11 and I12 passed by EDGEweb's run with EDGEwave's main; 0.0.85 a small fix to an output line), EDGEdirector session, 2026-12-29, night (I11 run twice, still late: the cause is in EDGEwave's player; 0.0.84 calls EDGEwave's prepareEvent, step I12 for a script), EDGEdirector session, 2026-12-29, evening (I10 passed by EDGEweb's run; 0.0.83 gets EDGEwave ready for the preview's first game sound, step I11 for a script, EDGEwave #19 asked; the Current Tests page has 2 tests and 6 steps), EDGEdirector session, 2026-12-29, afternoon (Test G passed in full, G1 by EDGEweb's run with Hide all off; the Current Tests page has 2 tests and 7 steps, all listening), EDGEdirector session, 2026-12-29, morning (Test L passed in full, L6 by EDGEweb's run; DR23 done; the Current Tests page has 3 tests and 8 steps), EDGEdirector session, 2026-12-29, after the nightly (the filled magnifier passed by EDGEweb's run: Search and Filter has passed), EDGEdirector session, 2026-12-29, the nightly round (0.0.82: the filled magnifier, step 30 of Search and Filter for a script; the phase pages LN and MA written), EDGEdirector session, 2026-12-29, later (K11 passed by EDGEweb's run with REDnode 0.105.3; of the in-game tests only the owner's own 9 steps are left), EDGEdirector session, 2026-12-29 (Test H's half in the game passed by EDGEweb's run of 2026-12-28 and is off the Current Tests page, 4 tests and 10 steps; nextRelease brought up to the day with its byRun list; DR4's pictures done), EDGEdirector session, 2026-12-28, very last (Test H's half in the game is ready, REDnode has the weather back on 2.51; the Current Tests page has 5 tests and 15 steps), EDGEdirector session, 2026-12-28, last (REDnode 0.105.3 is in the owner's game: K11 back on the Current Tests page as ready, 4 tests and 10 steps; 0.0.81 reads REDnode's 408 for an unanswered request), EDGEdirector session, 2026-12-28, night, later (DR28's Look recorded and done: a filled magnifier is wanted, waiting on EDGEweb's wording), EDGEdirector session, 2026-12-28, night (Sitting 2's last scripted steps recorded: E12, E14, K8, L4 as expected; Test E run in full; the Current Tests page has only the owner's own steps, 4 tests and 9 steps), EDGEdirector session, 2026-12-28, late (Test L's rerun recorded: a made clip plays in the game; open L4 and L6), EDGEdirector session, 2026-12-28, evening (Sitting 2 by script in the owner's game recorded from the page's handoffs: F passed, E, G, I, K, L partly, K11 failed with a crash filed as REDnode #79; 0.0.80: an unanswered request window is not a Deny, an unfit clip has a note), EDGEdirector session, 2026-12-28, later (Test J, the camera spike, answered: run by script by EDGEweb in the owner's game, DR14 done, off the Current Tests page, which now has 6 tests and the Hand to EDGEweb buttons; next is D6c's plan in detail), EDGEdirector session, 2026-12-28 (EDGEweb's round by script recorded: Search and Filter's steps 26 to 29 as expected on 0.0.79, so every scripted step of it has passed; it waits on the owner's Look DR28), EDGEdirector session, 2026-12-26, later (the owner's Yes to all, DR27 done: the camera spike in the EDGEdeck library as a mod, the old packages deleted and the old installed copies uninstalled, 0.0.79 the marked magnifier while a search is on with its Look DR28; the game app 0.12.1 seen deployed; the Current Tests page updated), EDGEdirector session, 2026-12-26 (the owner's answers recorded: DR19 the lines Look yes, DR25 the folded names No; 0.0.78 takes the words out of the view's name, step 28 for a script; DR27 three questions for the owner; the phase pages PG and LV no longer name DR16), EDGEdirector session, 2026-12-25 (the owner's Looks recorded: DR26 the path Yes, DR24 answered with the filled funnel; 0.0.75 has the filled funnel and folded stays folded, steps 26 and 27 of Search and Filter for a script), EDGEdirector session, 2026-12-24 (the nightly's run recorded: Search and Filter's scripted steps all passed, paths and the wiki book partly run; DR26 the Look on paths; 0.0.73 the header book in EDGEkit's copy only, 0.0.74 two small fixes and a package that takes only its two bundles; the Current Tests page takes answers at each step), EDGEdirector session, 2026-12-22, later (the game folder repaired; the camera spike copied in again and the game app 0.12.1 test build in the EDGEdeck library, at the owner's word; 0.0.71: paths from a set, its test for a script; Tests J and L ready), EDGEdirector session, 2026-12-22 (0.0.68: the wiki book in the side bar header, its test for a script), EDGEdirector session, 2026-12-21, later still (0.0.67: views keep their rows' open state through a filter, step 24 of Search and Filter for a script), EDGEdirector session, 2026-12-21, later (0.0.66; Search and Filter and Made animations passed by script in three rounds; DR25 the Look on the folded names), EDGEdirector session, 2026-12-21 (the two rounds by script recorded; 0.0.64 the cyan focus ring, 0.0.65 the fixes from the rounds' notes; DR24 the Search and Filter Look; every in-game test waits on the repair of the owner's game folder), EDGEdirector session, 2026-12-20, night (Search and Filter built in every view as 0.0.63 with the game app 0.12.1, its test for a script; nine fixes from a review, five of them in made animations; the owner's Look on the buttons is Yes: Button states passed, DR22 closed), EDGEdirector session, 2026-12-20 (the owner agreed the made animations plan, DR21 answered; MA1 to MA3 built as 0.0.62 with the game app 0.12.0, its test for a script, Test L and DR23; Button states passed by script, its Look DR22), EDGEdirector session, 2026-12-19 (0.0.60: EDGEfx's button states in the scene editor, its test for a script), EDGEdirector session, 2026-12-18 (the plan for made animations in the game written at the owner's yes, DR21 for the owner's answers; DR16 dropped as overtaken by DR20's deploy; the risks brought up to REDnode's results), EDGEdirector session, 2026-12-15 (the game app 0.11.1 test build in the owner's EDGEdeck library, DR20), EDGEdirector session, 2026-12-14 (the Current Tests page linked; the lettered tests' rows brought up to docs/testing.md), EDGEdirector session, 2026-12-14 (0.0.59's steps passed by script: Lines, in the game app is passed), EDGEdirector session, 2026-12-13 (LN4 built as 0.0.58 with the game app 0.11.0 at the owner's yes to the app's lines archive; Test K and DR20; the sandstorm Look passed), EDGEdirector session, 2026-12-12 (LN1 passed by script but for the Look, DR19; LN3 built as 0.0.56, its test for a script), EDGEdirector session, 2026-12-12 (the owner agreed the lines plan, DR18 done; LN1 built as 0.0.54 with the game app 0.10.0, its test for a script), EDGEdirector session, 2026-12-12 (the plan for Lines written for EDGEdirector #4, phase LN planned, DR18 for the owner's answers), EDGEdirector session, 2026-12-09 (the plan for V as an actor written at the owner's yes, phase VA planned, DR17 for the owner's answers), EDGEdirector session, 2026-12-08 (the viewpoint built as 0.0.48 with the game app 0.9.0, agreed by the owner that day, not run; E8b filed as REDnode #68; the game app 0.9.0 is in the owner's EDGEdeck, on, not deployed; Test E's E15 and E16 are new), EDGEdirector session, 2026-12-08 (the owner's Test E in the game on the game app 0.7.3: E1 to E9 and E11 run, as expected but E8b, a fault that stays open: Pause holds late and Resume does not go on in place; E10 and E12 to E14 open; 0.0.47 has the clip tooltip's Speed and Loops lines and its frame fixed; the game app 0.8.0 is in the owner's EDGEdeck as a test build, not deployed; before that:the owner's Test D passed, in the F5 window on 0.0.44 and 0.0.45, S11 and S15 once their steps were reworded; 0.0.46 has copy and paste across scenes' tabs and of a whole track, asked for by the owner, its round by script not run; earlier:0.0.43's fixes passed their rerun; 0.0.44 stops REDbridge processes being left behind with an unreadable game folder, and its count by script passed, so nothing by script is open; before that: the four rounds by script of 0.0.39 to 0.0.42 recorded: the clip tooltip passed, the other three as expected but for two faults in Play in Game, fixed in 0.0.43 with two small changes, rerun asked; the owner began Tests A to J on 2026-12-07: A, B and C passed; the Animations filter built as 0.0.42 at the owner's ask; the Library and Project views agreed with the owner and built as 0.0.41, with the names scene, set and EDGEbuilder scene settled; the owner agreed the plan for Play in Game through REDnode, W1 to W4 as recommended, and it is built as 0.0.40 with the game app 0.8.0; a clip's tooltip built as 0.0.39 at the owner's ask; DR15 answered and closed)",
   "currentTestCount": {
    "tests": 1,
    "steps": 1,
    "refs": [
     "DR20"
    ],
    "counted": "2026-12-28"
   }
  },
  {
   "name": "EDGEmobile",
   "code": "MB",
   "ownerSeq": 9,
   "group": "In development",
   "role": "A phone OS for the game as REDnode apps, in game and on the player's real phone; includes the Chooms! social app",
   "stage": "in development",
   "version": "0.2.0",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [
    "EDGEmobile"
   ],
   "plan": {
    "name": "Phases M0 to M6 (M6 is Chooms!, C1 to C5), then Release",
    "source": "docs/design.md",
    "phases": [
     {
      "id": "M0",
      "title": "Repo and design",
      "status": "done"
     },
     {
      "id": "M1",
      "title": "Tunnel spike",
      "status": "done"
     },
     {
      "id": "M2",
      "title": "Onboarding (pairing)",
      "status": "done"
     },
     {
      "id": "M3",
      "title": "The OS, with EDGEphone",
      "status": "done"
     },
     {
      "id": "M4",
      "title": "Mobile apps for modders: the home bar, apps kept open, pages, the rest of the library, the sample app Night City Now and the guide (built 2026-12-26, EDGEmobile 0.2.0)",
      "status": "built, tests pending"
     },
     {
      "id": "M5",
      "title": "Install on the phone (PWA): adaptive icon, Scan the code on the icon, iPhone hint (built 2026-12-21)",
      "status": "built, tests pending"
     },
     {
      "id": "C1",
      "title": "Chooms!: the app, hand-written posts",
      "status": "done"
     },
     {
      "id": "C2",
      "title": "Chooms!: the game's story (done 2026-11-21: the save's story read, 59 story points, 82 knowledge cards for 18 people, reviewed by the owner and tested in the game)",
      "status": "done"
     },
     {
      "id": "C3",
      "title": "Chooms!: people, corporations and gangs post by themselves through REDagent, and gangs remember fights with V (content reviewed by the owner and code built 2026-11-25, Chooms! 0.2.0; Johnny Silverhand added 2026-11-29: comments only V sees, from the relic point, his cards reviewed by the owner; the gangs' and corporations' logos read from the player's game added 2026-12-02; 185 offline checks; the owner's test in the game next)",
      "status": "built, tests pending"
     },
     {
      "id": "C4",
      "title": "Chooms!: images",
      "status": "planned"
     },
     {
      "id": "C5",
      "title": "Chooms!: DMs",
      "status": "planned"
     },
     {
      "id": "Docs",
      "title": "The wiki and the guides: EDGEmobile and EDGEphone wiki sections (EDGEphone with quickstarts, coding examples, a tutorial), Chooms!'s pages, the modders' guide; marked not released yet until the launch",
      "status": "planned"
     },
     {
      "id": "Release",
      "title": "Zips, Nexus pages, changelog (tooling built 2026-11-10, never run)",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "first release (EDGEmobile and EDGEphone; Chooms! later, on GitHub only)",
    "needs": [
     "M5: installing on the phone, checked and finished",
     "M4: swiping between apps, the home bar, the rest of the mobile library, a sample mobile app and a guide for modders",
     "V's phone clip in EDGEphone, with its screen on the phone in V's hand",
     "The modders' guide for mobile apps on EDGEmobile's docs site",
     "Wiki sections in EDGEweb for EDGEmobile and EDGEphone (quickstarts, coding examples, a tutorial with screenshots)",
     "EDGEmobile's Nexus page, the platform only (no paid service on Nexus, the owner's rule of 2026-12-17)",
     "A first run of the release workflow",
     "README status line and badge naming the version"
    ],
    "state": "building",
    "gates": [
     {
      "what": "M5: installing on the phone (the PWA), checked and finished on Android (built 2026-12-21; the M5 test on Android left)"
     },
     {
      "what": "M4: a sample mobile app and a guide for modders, on EDGEmobile's docs site (built 2026-12-26; the M4 test in the game and on Android left)"
     },
     {
      "what": "V's phone clip: the owner's clips (phone_ws_v, phone_ws_v_out), played on V by EDGEphone with REDnode's workspots, and EDGEphone's screen drawn on the phone in V's hand with world.surface (REDnode #67, route C). The phone in V's hand test passed by EDGEweb's runs, 2026-12-28 and 29",
      "done": "2026-12-29"
     },
     {
      "what": "Wiki sections in EDGEweb for EDGEmobile and EDGEphone"
     },
     {
      "what": "EDGEmobile's Nexus page, the platform only (Chooms! has none: it needs paid services)",
      "refs": [
       "MB1"
      ],
      "go": true
     },
     {
      "what": "A first run of the release workflow; README status line and badge"
     },
     {
      "what": "Pairing and the installed loader checked on an iPhone (only Android tested so far)",
      "refs": [
       "MB3"
      ],
      "after": true
     },
     {
      "what": "The owner's go for the release",
      "go": true
     }
    ],
    "gatesBy": "EDGEmobile session, 2026-12-18 (the platform first, Chooms! later on GitHub only: the owner's choice, 2026-12-18; Chooms!'s C3 test (MB6), C4 (MB2), C5 and the non-Corpo check (MB4) no longer gate it)",
    "byRun": [
     "The phone in V's hand (all nine steps), EDGEweb's runs of 2026-12-28 and 29 on the 0.2.0 test build",
     "M4 test step 1 (MB9), EDGEweb's run of 2026-12-29"
    ]
   },
   "handTests": [
    {
     "name": "The phone in V's hand test (V takes the phone out, EDGEphone's screen on it)",
     "steps": 9,
     "status": "passed",
     "ranBy": "EDGEweb's run",
     "note": "Passed by EDGEweb's runs in the game: steps 1 to 7 and 9 on 2026-12-28, step 8 (a save loaded while V held the phone) on 2026-12-29; the 0.2.0 test build from main dda1698, REDnode 0.105.3, game 2.51. The screen shows on the phone in V's hand, so REDnode #67's condition is met. Two changes from the run, in the game since 2026-12-30 (test build from main b2007fe, through EDGEdeck; EDGEweb looks at both in its next game session): the default width 67.5 mm (step 4, 3d58f4f) and no stale \"following the phone failed\" after a load (0660ad4; 244 offline). docs/design.md, \"The phone in V's hand: test\""
    },
    {
     "name": "M4 test (switching apps, pages, the sample app Night City Now)",
     "waits": "owner",
     "ref": "MB9",
     "steps": 11,
     "status": "partly run",
     "ranBy": "owner",
     "note": "(MB9) Step 1 passed by EDGEweb's run in the game on 2026-12-29 (handoff MB9-M4-r1). Steps 2 to 7 need clicks inside EDGEphone's screen, an inner page, which REDnode's tools give after 0.106.0 (then EDGEweb runs them); steps 8 to 11 need the owner's Android phone; 3 look steps (3, 9, 10). About 15 minutes. The test builds through EDGEdeck: EDGEmobile and EDGEphone 0.2.0 from main b2007fe (2026-12-30), Chooms! 0.2.0 and Night City Now 0.1.0 from dda1698 (2026-12-28). Built 2026-12-26 (0ac0899 to b67d692). docs/design.md, M4 test; on the Current Tests page (#MB9)"
    },
    {
     "name": "M5 test (installing the app on the phone)",
     "waits": "owner",
     "ref": "MB7",
     "steps": 9,
     "status": "not run",
     "ranBy": "owner",
     "note": "(MB7) On the owner's Android phone, with the game running and EDGEmobile's tunnel started; about 10 minutes; 2 look steps; all 9 left. Ready since 2026-12-23 (EDGEmobile and EDGEphone 0.1.0 then; 0.2.0 since the deploy of 2026-12-28, as good for this test) (the loader is on the web, live at mobile.edgemodders.ai from 711f6b5). Built 2026-12-21; tests/loader.mjs, 18 checks in headless Chrome, passed (203 offline in all). docs/design.md, M5 test; on the Current Tests page (#MB7)"
    },
    {
     "name": "C3 test (Chooms! posts by themselves)",
     "waits": "owner",
     "ref": "MB6",
     "steps": 19,
     "status": "not run",
     "ranBy": "owner",
     "note": "(MB6) The owner's, in the game; all 19 steps left; no longer held by game 2.51 (the owner's framework builds and REDnode 0.92.0 in the game, 2026-12-11; REDnode session: the #61 fight events load on 2.51 but no fight has run yet, so step 12 is their first check; REDbridge from a REDnode app works through the shared bridge, kernel.bridge() itself not yet called, for steps 17 to 19); it holds up C3 and so C4 and Chooms!'s release, not EDGEmobile and EDGEphone's (released first, the owner's choice of 2026-12-18). docs/design.md, C3 test; REDnode 0.73.1 and REDagent 0.4.6 released and in the game on the PC (2026-11-25), and Chooms! requires 0.73.1; the latest Chooms! (the fights code, the in-game dropdowns, the corporation and gang profile pictures) deployed to the PC 2026-11-28; steps 13 to 16 for Johnny Silverhand added 2026-11-29 (a save past Playing for Time needed); steps 17 to 19 for the gangs' and corporations' logos read from the game through REDbridge added 2026-12-02 (REDbridge and the bridge permission needed). Johnny, the logos and the latest dossier pictures deployed to the PC 2026-12-02. Deployed again for the test on 2026-12-12 at the owner's ask (main bdb156f: EDGEmobile and EDGEphone 0.1.0, Chooms! 0.2.0, beside REDnode 0.92.0 and REDagent 0.4.7). Stands as written with REDnode 0.102.1 in the game: nothing in REDnode's changelog since 0.84.0 touches what Chooms! calls. Deployed again on 2026-12-23 at the owner's word (main 34b3715, with the dossier pictures of 2026-12-22) after the game folder's repair; REDagent in REDnode's own folder, REDbridge not installed (step 17 gets it)"
    },
    {
     "name": "C2 cards test (the Story tab's knowledge cards)",
     "steps": 2,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-21 on the PC, before the review: the late save 33 of 59 points with every count as expected; another playthrough 21 of 59 with its own counts"
    },
    {
     "name": "Share a post (Chooms! on a real phone)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-21 on Android: the phone's share sheet with the post as a picture"
    },
    {
     "name": "C2 code test (Chooms! reads the save's story)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-21 on the laptop: step 9 found a bug (the Story tab not told on a switch back to a playthrough read before), fixed the same day, and steps 7 and 9 passed again"
    },
    {
     "name": "C1 (Chooms! with hand-written posts)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "note": "Two runs found problems; the retest passed 2026-11-10, on the laptop and on Android"
    },
    {
     "name": "M2 onboarding on Android",
     "steps": 12,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-29"
    },
    {
     "name": "M3 and EDGEphone",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-30"
    },
    {
     "name": "M1 tunnel spike on Android",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-10-29, after four fixes"
    }
   ],
   "ownerSpotTests": [
    {
     "id": "iPhone",
     "feature": "Pairing and the installed loader on an iPhone",
     "status": "not run",
     "ref": "MB3",
     "since": "2026-11-16"
    },
    {
     "id": "Lifepath",
     "feature": "The story read on a non-Corpo save",
     "status": "not run",
     "ref": "MB4",
     "since": "2026-11-16"
    }
   ],
   "waitingOn": [
    {
     "who": "REDagent",
     "what": "REDnode #54: more context, no tools and a choice of model in agent.ask; built 2026-11-25 in REDnode 0.72.0 and REDagent 0.4.5; passed REDnode's in-game test on 2026-11-25 (REDnode 0.73.0 with REDagent 0.4.6, all six steps) and closed",
     "ref": "https://github.com/Edgemodders/REDnode/issues/54",
     "done": "2026-11-25"
    },
    {
     "who": "REDnode",
     "what": "REDnode 0.73.1 (#61, fight events) and REDagent 0.4.6 ($2.00 daily limit per mod): released 2026-11-25 (GitHub and Nexus), #61 closed; Chooms! requires REDnode 0.73.1",
     "ref": "https://github.com/Edgemodders/REDnode/issues/61",
     "done": "2026-11-25"
    },
    {
     "who": "REDcode",
     "what": "V's phone clip for the launch (first person, taking out a phone and looking at it), made by the owner in the REDcode session: REDcode #40 (a first-person camera layer) and #41 (a prop track). Both released in REDcode 0.10.19 on 2026-12-17 and closed, tested in the game by the owner; the clip itself is the owner's to make with them. The owner made phone_ws_v and phone_ws_v_out on 2026-12-26; EDGEphone plays them since the same day (EDGEphone.archive, the phone in V's hand)",
     "ref": "https://github.com/Edgemodders/REDcode/issues/40",
     "done": "2026-12-26"
    },
    {
     "who": "REDnode",
     "what": "REDnode #77: a key a package can listen for with the overlay closed (ui.hotkey), so the player takes the phone out in V's hand with a key. Passed in the game 2026-12-27 in REDnode 0.105.0 and closed. EDGEphone uses it next, on the owner's word; until then the phone is taken out from EDGEmobile's window",
     "ref": "https://github.com/Edgemodders/REDnode/issues/77",
     "done": "2026-12-27"
    },
    {
     "who": "REDnode",
     "what": "REDnode #78: clicks on a surface (world.surface({ input: true })), so the phone's screen in V's hand can be used, not only looked at. Passed in the game 2026-12-27 in REDnode 0.105.0 and closed. EDGEphone uses it next, on the owner's word",
     "ref": "https://github.com/Edgemodders/REDnode/issues/78",
     "done": "2026-12-27"
    },
    {
     "who": "REDnode",
     "what": "REDnode #67: EDGEphone's screen drawn onto the phone in V's hand during V's phone clip (route C, world.surface; R67-1 passed in the game 2026-12-05 with REDnode 0.87.1). Closed 2026-12-29 on the owner's word, after the phone in V's hand test passed by EDGEweb's runs (2026-12-28 and 29)",
     "ref": "https://github.com/Edgemodders/REDnode/issues/67",
     "done": "2026-12-29"
    },
    {
     "who": "Frameworks",
     "what": "Game 2.51 (on the owner's PC since about 2026-12-08): RED4ext, redscript and Codeware must support it and REDnode move before any in-game test, so the C3 test (MB6), and C4 after it, wait. Over on 2026-12-11: the game runs on 2.51 with the owner's framework builds and REDnode 0.92.0 (EDGEweb). EDGEmobile has no native game code, so nothing to rebuild",
     "ref": "https://github.com/wopss/RED4ext",
     "done": "2026-12-11"
    }
   ],
   "ownerActions": [
    {
     "ref": "MB6",
     "what": "Run the C3 test in the game: Chooms! posts by themselves (docs/design.md, C3 test; 19 steps, written out on the C3 phase page; step 12, fights, can go with REDnode's fight events test; about 30 minutes; it spends from your Anthropic key, up to the $2 cap)",
     "since": "2026-11-25"
    },
    {
     "ref": "MB9",
     "what": "Run the M4 test from step 2, in the game and on your Android phone: switching apps, pages, the sample app Night City Now (docs/design.md, M4 test; step 1 passed by EDGEweb's run; 10 steps left, 3 of them looks; about 15 minutes). Steps 2 to 7 EDGEweb can run once REDnode's tools click inside the phone's screen (after 0.106.0); 8 to 11 need your phone. On the Current Tests page (#MB9)",
     "since": "2026-12-28"
    },
    {
     "ref": "MB7",
     "what": "Run the M5 test on your Android phone: installing EDGEmobile's app (docs/design.md, M5 test; 9 steps, 2 of them looks; about 10 minutes, with the game running and the tunnel started). On the Current Tests page",
     "since": "2026-12-23"
    },
    {
     "ref": "MB1",
     "what": "Create EDGEmobile's Nexus page, the platform only (Chooms! gets none since 2026-12-18: it needs paid services, which stay off Nexus)",
     "since": "2026-11-16"
    },
    {
     "ref": "MB2",
     "what": "Drop photo mode pictures into Chooms!'s dossiers (chooms/dossiers/) when you have them (for C4). 89 of 91 in (2026-12-22: 24 places taken by the EDGEweb session in the owner's game, Hanako's bar at Embers by the owner; stand-in places allowed by the owner, each described as its picture shows): every person's portrait and body, and Johnny's portrait; everyone complete but 2 places left (Padre's chapel, El Capitan's car lot; none found yet; Kerry's recording studio became his villa's lounge), each with where to take it in its dossier's checklist (a quest map pin, or none known); the gangs and 4 corporations use the game's own logos (read on the player's PC), Biotechnica and Petrochem drawn marks; still to take: the other people's places",
     "since": "2026-11-21"
    }
   ],
   "risks": [
    "Never tested on an iPhone, only Android",
    "Only Corpo saves tested (the story read takes under 2 seconds in the game); some character ids are unverified (River, Kerry's contact)",
    "Relies on Cloudflare quick tunnels: a private web address",
    "A game patch that renames quest paths would need Chooms!'s story file updated"
   ],
   "currentTests": "https://claude.ai/artifact/1pMRbEztbBQ1RRvDx6kezZ#edgemobile",
   "checkedBy": "EDGEmobile session, 2026-12-30 (REDnode #77 and #78 shipped in 0.105.0, EDGEphone to use them next; the width and load fix in the game; phase pages brought up to date)",
   "currentTestCount": {
    "tests": 3,
    "steps": 38,
    "refs": [
     "MB6",
     "MB7",
     "MB9"
    ],
    "counted": "2026-12-29"
   }
  },
  {
   "name": "EDGEmods",
   "code": "MD",
   "ownerSeq": 18,
   "group": "In development",
   "role": "The EDGE mod registry: mods in their authors' own git repos, a website, a VS Code extension with an MCP server, and an in-game browser for REDnode mods",
   "stage": "early build",
   "version": "0.1.0",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [],
   "plan": {
    "name": "Phases R0 to R6 (proposed), R3 in slices",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "R0",
      "title": "Design (draft 0.2)",
      "status": "in progress"
     },
     {
      "id": "R1",
      "title": "The edgemods.json format (awaits the owner's review)",
      "status": "built, tests pending"
     },
     {
      "id": "R2",
      "title": "Registry and merge checks (awaits review; on 2026-12-07 the registry moved into the website's database and the checks became the release check)",
      "status": "built, tests pending"
     },
     {
      "id": "R3a",
      "title": "Indexer",
      "status": "done"
     },
     {
      "id": "R3b",
      "title": "Read-only website",
      "status": "done"
     },
     {
      "id": "R3c",
      "title": "Accounts, likes, Account page",
      "status": "done"
     },
     {
      "id": "R3d",
      "title": "Downloads, Downloaded mods, Mod manager links",
      "status": "built, tests pending"
     },
     {
      "id": "R3e",
      "title": "Admin: mods, users, reports, blocklist, spot review, log",
      "status": "built, tests pending"
     },
     {
      "id": "R3f",
      "title": "Stripe",
      "status": "planned"
     },
     {
      "id": "R3g",
      "title": "Webhooks and talk",
      "status": "planned"
     },
     {
      "id": "R3h",
      "title": "Deploy",
      "status": "in progress"
     },
     {
      "id": "R4a",
      "title": "Extension foundations and sign-in",
      "status": "done"
     },
     {
      "id": "R4b",
      "title": "Browse in VS Code",
      "status": "done"
     },
     {
      "id": "R4c",
      "title": "Install through EDGEdeck",
      "status": "built, tests pending"
     },
     {
      "id": "R4d",
      "title": "MCP server",
      "status": "built, tests pending"
     },
     {
      "id": "RN1",
      "title": "REDnode as a mod type",
      "status": "built, tests pending"
     },
     {
      "id": "RN2",
      "title": "REDnode packages found by the merge checks; mods that install from the game",
      "status": "built, tests pending"
     },
     {
      "id": "RN3",
      "title": "Signing in from the game (device code)",
      "status": "built, tests pending"
     },
     {
      "id": "RN4",
      "title": "EDGEmods for REDnode, the in-game browser",
      "status": "built, tests pending"
     },
     {
      "id": "RN5",
      "title": "The in-game browser's release and Nexus page",
      "status": "planned"
     },
     {
      "id": "RV",
      "title": "EDGEmod Reviews: 1 to 100 after a download and 5 hours, public edits, scores on cards (design agreed 2026-12-02; RV1, the rules, score and API, RV2, the review site's pages (2026-12-04), RV3, scores everywhere a mod shows (2026-12-05), RV4, moderation (2026-12-06), and RV5, scores in VS Code, the game and for assistants with mods_reviews (2026-12-07), built and tested against stand-ins; hand test 4 gains RV5's steps)",
      "status": "built, tests pending"
     },
     {
      "id": "PW",
      "title": "Publishing on the website: Add a mod through the EDGEmods GitHub App, the registry in the website's database, New: checking files, the page editor, Edit the page, the App's webhook (asked and decided by the owner 2026-12-07; PW1 to PW5 built that day)",
      "status": "built, tests pending"
     },
     {
      "id": "BD",
      "title": "Browser Deck: a mod manager in the browser at /deck, for players who want nothing to install (asked 2026-12-05; the name, page first and the deck in the browser decided 2026-12-08; BD1 and BD2 built that day; the owner's look 2026-12-09, \"it looks good. Please continue\"; BD3's flag built that day, so a mod's page says before a download whether Browser Deck can install it; BD3's other half, the deck saved with the account, built 2026-12-11 after the owner's \"Yes, go on with the second half\"; BD4 and BD5 later)",
      "status": "built, tests pending"
     },
     {
      "id": "ED",
      "title": "Editor: EDGEkit in the browser at /editor, a prototype (asked 2026-12-09, the details left to this session; ED1 built that day: Code - OSS 1.143.1's web build with EDGEkit's name, Open VSX and the HUD theme, for editing a mod's files; the EDGE extensions need Node, so they stay in EDGEkit on the PC. The same day the owner asked for Remote control: EDGEkit's server build, tested by a stand-in from the owner's laptop with the EDGE tools running, and requested of EDGEkit as EDGEkit#10)",
      "status": "built, tests pending"
     },
     {
      "id": "VP",
      "title": "Publishing from VS Code: the extension puts a mod's folder on EDGEmods through the website's Add a mod steps (the owner, 2026-12-26), with VS Code's own Publish to GitHub for a folder not on GitHub yet (the owner's choice that day). VP1 the server's JSON steps, VP2 the command and the Publish tab, VP3 mods_publish, all built that day",
      "status": "built, tests pending"
     },
     {
      "id": "R5",
      "title": "Publish from REDcode",
      "status": "planned"
     },
     {
      "id": "R6",
      "title": "Ship",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "first release",
    "needs": [
     "R3h: the first install on the server (docs/deploy.md), with free-speed downloads through nginx tested there",
     "R3f and R3g: Stripe, webhooks",
     "The owner agrees design draft 0.2 and the format"
    ],
    "state": "building",
    "gates": [
     {
      "what": "The owner agrees design draft 0.2 and the edgemods.json format",
      "refs": [
       "MD1"
      ],
      "go": true
     },
     {
      "what": "The owner sets the subscription price and the free download speed (3 MB/s until then)",
      "refs": [
       "MD2"
      ],
      "go": true
     },
     {
      "what": "R3f: Stripe, the subscription (not built; needs the price first)"
     },
     {
      "what": "R3g: talk on GitHub Discussions (not built; the webhook half came with the App's webhook in PW5 and is switched on at the deploy)"
     },
     {
      "what": "A legal reading on non-commercial mod licences before launch (docs/design.md, risks)",
      "refs": [
       "MD3"
      ],
      "go": true
     },
     {
      "what": "The owner agrees the privacy and terms pages and fills their gaps; Google sign-in needs them",
      "refs": [
       "MD5"
      ],
      "go": true
     },
     {
      "what": "Hand tests 1 and 2 on this PC: downloads, then admin",
      "refs": [
       "MD12"
      ],
      "done": "2026-12-30"
     },
     {
      "what": "The EDGEmods GitHub App made, then hand test 7, Add a mod (the only way a mod joins EDGEmods since 2026-12-07)",
      "refs": [
       "MD13"
      ]
     },
     {
      "what": "The owner's part of the deploy: DNS, the production Auth0 tenant, the S3 bucket, the secrets",
      "refs": [
       "MD4"
      ],
      "go": true
     },
     {
      "what": "R3h: the first install on the server from docs/deploy.md, with free-speed downloads through nginx, the release check and the blocklist check tested there, and the App set to edgemods.ai"
     }
    ],
    "gatesBy": "EDGEmods session, 2026-12-08 (the website's first release; the VS Code extension and the in-game app have their own releases, so their hand tests, MD7 and MD9, are not its gates)",
    "byRun": [
     "Test 10, Search and Filter in the Mods view (MD17): passed by EDGEweb's run on 2026-12-24 (VSIX of bc4c3ad), the owner's look 2026-12-25; steps 5 and 10 with the filled magnifier passed by EDGEweb's run on 2026-12-28 (1e00923)",
     "The MCP server reads scores and reviews (RV5): passed by EDGEweb's run on 2026-12-07 at 769e401",
     "Test 4 steps 2, 3, 5 and 6 (MD7): passed by EDGEweb's run on 2026-12-28 (1e00923), a scripted MCP client and the picture of Highest rated",
     "Test 12 steps 1, 3 and 4 for the server (MD18): passed by EDGEweb's runs on 2026-12-28 (16f827d and 1e00923), on a made-up home",
     "Test 8 steps 1, 2, 3 and 11, and step 7's folder half (MD14): passed by EDGEweb's run on 2026-12-29 (4cf58e4), Chrome's real folder picker on a made-up game folder, a throwaway account",
     "Test 9 steps 3 (Add Folder to Workspace), 4 and 6 (MD15): passed by EDGEweb's run on 2026-12-29 (4cf58e4), Chrome's real folder picker",
     "Test 1, Downloads (MD12): passed by EDGEweb's run on 2026-12-29 (73e0c7c), a throwaway account, the test mod downloaded with the owner's yes",
     "Test 8, Browser Deck (MD14): every step but optional step 6 passed by EDGEweb's runs on 2026-12-29 (4cf58e4 and 73e0c7c), a made-up game folder, a throwaway account; step 10 by the owner's look",
     "Test 2, Admin (MD12): passed by EDGEweb's run on 2026-12-30 (7a0eaa9), a throwaway admin on the PC's site"
    ]
   },
   "handTests": [
    {
     "name": "End-to-end publish of a test mod",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-10-17"
    },
    {
     "name": "REDbridge packing on a Windows runner",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-10-18"
    },
    {
     "name": "In-game load of a runner-built mod",
     "waits": "other",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Waits on R5: the shared build workflow on GitHub (proposed, not built) makes the mod to load. Not in docs/testing.md yet, so no owner item"
    },
    {
     "name": "Sign in with GitHub, Google and email on the Auth0 development tenant (R3c)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-21"
    },
    {
     "name": "Free-speed downloads through nginx on the server (R3d, deploy/nginx/edgemods-downloads.conf)",
     "waits": "other",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Waits for the deploy (R3h): the owner's part is MD4, then the server session installs. Runs on the server (docs/deploy.md, step 4, \"Also check\")"
    },
    {
     "name": "Merge checks ask the server's blocklist (POST /api/v1/blocklist/check) before merging",
     "waits": null,
     "steps": "docs/deploy.md, step 7",
     "status": "passed",
     "ranBy": "script",
     "note": "Passed 2026-12-19 on the live site: since PW1 the release check does what the merge checks did, and its runs 50463666246 and 50463663774 (started by Index rebuild run 50463631217, the owner's) asked https://edgemods.ai's registry and blocklist, scanned with ClamAV (clean) and recorded passing results there (docs/deploy.md, the table at the top)"
    },
    {
     "name": "Downloads on this PC: sign in, download the test mod, counted once a day, Downloaded mods (R3d)",
     "waits": "nothing",
     "ref": "MD12",
     "steps": "docs/testing.md, test 1",
     "status": "passed",
     "ranBy": "script",
     "note": "Step 1 (signed out) as expected by EDGEweb's script on 2026-12-04 at 9a95e33. Passed by EDGEweb's run on 2026-12-29 at 73e0c7c: steps 1 to 5 with a throwaway account on the PC's site (edgemods-test-account.mjs, the owner's yes that day; removed afterwards) and the owner's yes to downloading the test mod: Downloads 2 to 3, the second download the same day not counted, Downloaded mods (1) Up to date, Most downloaded first"
    },
    {
     "name": "Admin on this PC: spot review, hide and show a mod, close a report, block and unblock a repository, the log (R3e)",
     "waits": "nothing",
     "ref": "MD12",
     "steps": "docs/testing.md, test 2",
     "status": "passed",
     "ranBy": "script",
     "note": "Written 2026-12-04 for the phase pages; automated tests pass. Passed by EDGEweb's run on 2026-12-30 at 7a0eaa9: all 10 steps, with a throwaway admin (edgemods-test-account.mjs add --admin; the site started with EDGEMODS_ADMINS set to its email only; removed afterwards). Step 1 now names the Reviews tab (RV4), which the run showed"
    },
    {
     "name": "Sign in from VS Code with GitHub, Google and email; the status bar shows the username (R4a)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-22"
    },
    {
     "name": "Browse in VS Code: find the test mod in the side panel and with Find a mod, open its tab, like it, download its file; sign in through the site's Back to VS Code page (R4b)",
     "steps": null,
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-22"
    },
    {
     "name": "An assistant (an agent in VS Code, or Claude Code) finds the test mod, its details and its install plan through the EDGEmods MCP server (R4d, first part)",
     "waits": "owner",
     "ref": "MD7",
     "steps": "docs/design.md, after R4d's first part (\"Scripted run\", 2026-11-25, 2026-11-27 and 2026-11-28)",
     "status": "partly run",
     "ranBy": "script",
     "note": "Scripted runs by EDGEweb's session with its own MCP client: 2026-11-25 (six checks) and 2026-11-27 at e07c678 (the six again with four tools, mods_install's annotations, a rednode search, mods_install refusing an unknown mod and sending the test mod's link, the editor asking to sign in) and 2026-11-28 at d7ff00a (the link handed to a scratch window with --open-url: with EDGEdeck it asks to sign in; without EDGEdeck it offers Get EDGEdeck or Download the files first, as meant) and 2026-11-29 at e537f2a (both buttons pressed: Get EDGEdeck opens the Extensions view on EDGEdeck and installs nothing; Download the files asks to sign in and writes nothing) and 2026-11-30 at 58c11b6 in stable VS Code 1.148 (MCP: List Servers shows EDGEmods running; its four tools read from dist/mcp.js, not from VS Code's list, which needs a Copilot sign-in). Not seen: a real assistant's run, anything after the sign-in. That is docs/testing.md, test 4, the owner's (MD7)"
    },
    {
     "name": "In Claude Code: find the test mod, its plan, and hand its install to VS Code with mods_install (R4d)",
     "waits": "owner",
     "ref": "MD7",
     "steps": "docs/testing.md, test 4",
     "status": "partly run",
     "ranBy": "script",
     "note": "Written 2026-12-04: the owner's test with a real assistant, which the scripted runs could not be (MD7; docs/testing.md, test 4). Steps 2, 3, 5 and 6 passed by EDGEweb's run on 2026-12-28 (EDGEmods main 1e00923, a scratch site, a scripted MCP client; step 6's picture looked at). Open for the owner: step 1 (Connect Claude Code) and step 4 (the install link). For a script, step 1 waits on EDGEmods' MCP server being on npm so the EDGE plugin can bring it (EDGEchat, 2026-12-28): a release, with the owner's go"
    },
    {
     "name": "Install the test mod through EDGEdeck from the website's Mod manager button, deploy it and see it in the game; install it again (already there); ask Claude Code to install it with mods_install (R4c)",
     "waits": "owner",
     "ref": "MD7",
     "steps": "docs/testing.md, test 3",
     "status": "not run",
     "ranBy": null,
     "note": "Built 2026-11-26 against EDGEdeck 0.34; tested against a stand-in site and a stand-in EDGEdeck. The owner's (MD7; docs/testing.md, test 3)"
    },
    {
     "name": "First install on the server from docs/deploy.md: setup-edgemods.sh, add-domain.sh, setup-litestream.sh, the index rebuild workflow, the merge checks connected (R3h)",
     "waits": "owner",
     "ref": "MD4",
     "steps": "docs/deploy.md, steps 1 to 7",
     "status": "partly run",
     "ranBy": "the server session and the owner",
     "note": "On the server 2026-12-18 and 19: setup-edgemods.sh (steps 1 to 3, Node 24.18.0, updated to d733a2b), the nginx site with HTTPS written by hand instead of add-domain.sh (step 4; open to the owner's IP only; certbot renew --dry-run passes), the production Auth0 tenant (sign-in on). Steps 6 and 7 passed 2026-12-19: Index rebuild run 50463631217 took the index on edgemods.ai, and both test mods' release checks (runs 50463666246, 50463663774) recorded passing results, ClamAV clean. Step 5, Litestream backups, has been done since 2026-12-19 too: site.db to s3://edgemodders/site.db (a versioned bucket shared with EDGEdb's dumps), restore tested, checked monthly (the server session; the EDGEmods session learned of it 2026-12-24). Signing in with GitHub, Google and email worked on the live site 2026-12-19 (the owner). Left: a download through nginx at the free speed (MD4)"
    },
    {
     "name": "The release check on GitHub's runner, with ClamAV, for the REDnode test mod (report only, the site not live)",
     "steps": "docs/registry.md, \"The release check\"",
     "status": "passed",
     "ranBy": "script",
     "note": "Run 47454131134 on 2026-12-04, started by hand by the EDGEmods session: passed, ClamAV clean. Recording on the live site waits for R3h"
    },
    {
     "name": "REDnode mods on the website: the REDnode tile, the test HUD's packages, ingame=1 (RN1, RN2)",
     "steps": "docs/testing.md, test 5",
     "status": "passed",
     "ranBy": "script",
     "note": "All five steps as expected by EDGEweb's script on 2026-12-04 at 9a95e33 (scratch site, no sign-in, the setup's release checks recorded); not run by the owner"
    },
    {
     "name": "In the game: the EDGEmods app lists the REDnode test mod, signs in with a code, installs it and it runs without a restart, then removes it (RN4)",
     "waits": "owner",
     "ref": "MD9",
     "steps": "docs/testing.md, test 6",
     "status": "not run",
     "ranBy": null,
     "note": "Built 2026-11-27; tested against a stand-in site and Auth0. Auth0 step 10 done 2026-11-28; the REDnode test mod is on the registry (PR #4, 2026-11-29). The release check (built 2026-12-04) makes the PC's record for the test mod: one command before the test, in the steps. The owner's (MD9; docs/testing.md, test 6). The app 0.1.0 is in the game since 2026-12-30, deployed through EDGEdeck by EDGEweb's session with the owner's yes (library id edgemods-in-game-app-0-1-0-test; the zip E:\\Modding\\EDGEmods-build\\edgemods-rednode-app-0.1.0.zip, packed from 769e401). Step 1 needs the owner's press (switch it on, allow admin in REDnode's Mod Manager); EDGEweb checks the list after it. Steps 2 to 4 are the owner's: a real sign-in from the game, the PC's site started by the EDGEmods session when the owner says"
    },
    {
     "name": "Add a mod on the website: connect GitHub, pick a repository, fill in a draft, upload the card and a zip, write the page, Publish, then Edit the page (PW1 to PW5)",
     "waits": "owner",
     "ref": "MD13",
     "steps": "docs/testing.md, test 7",
     "status": "not run",
     "ranBy": null,
     "note": "Built 2026-12-07; tested against stand-ins for GitHub and Auth0 (packages/server/test/publish.test.mjs). Needs the EDGEmods GitHub App first (MD13; docs/github-app-setup.md)"
    },
    {
     "name": "The EDGEmods MCP server reads scores and reviews from a local site: mods_search with sort rated, mods_info's score line, mods_reviews (RV5)",
     "waits": "script",
     "steps": "EDGEmods commit 769e401: the website on a scratch clone (docs/testing.md, \"The website on this PC\", without sign-in), then the MCP server (extensions/edgemods/dist/mcp.js --site <the site>) through an MCP client. Expect: mods_search {sort: rated} lists both test mods with \"score not rated yet (0 of 3 reviews)\"; mods_info edgemods-test-mod has \"EDGEmod Reviews score: not rated yet (0 of 3 reviews).\"; mods_reviews edgemods-test-mod says \"is not rated yet: 0 of 3 reviews\" and \"No reviews yet.\"; the tool list has mods_reviews and nothing that writes a review",
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's script on 2026-12-07 at 769e401: all five steps as expected (scratch site, no sign-in). The search lines did not say \"new, its files still being checked\", as the step text guessed: the site ran with EDGEMODS_SHOW_UNCHECKED=1, which counts every release as checked, so that was the note's slip, not a fault. Automated: extensions/edgemods 51, rednode 11"
    },
    {
     "name": "Browser Deck: pick the game folder, add the test mod, Deploy, turn it off and Deploy, Undo deploy, a look at the page, and the deck on a second browser (BD1, BD2, BD3)",
     "waits": "nothing",
     "ref": "MD14",
     "steps": "docs/testing.md, test 8 (step 6 optional)",
     "status": "passed",
     "ranBy": "script",
     "note": "Built 2026-12-08 at 6d77443. Scripted run that day by the EDGEmods session in headless Chrome, with a stand-in game folder in the browser's private file system (the folder picker needs a person): steps 3 and 5 and step 9's Undo deploy as expected with the real test mod (\"1 mod in, 0 out, 1 KB to download.\", \"Deployed: 2 files written, 0 removed.\", \"Undone: 2 files taken out.\"); a second run that evening added steps 8 and 9 in full (\"0 mods in, 1 out, nothing to download.\", then Off and the mod's folder gone; ticked again, \"nothing to download\"). Steps 1, 2, 6, 7 and 10 (a look) are the owner's (MD14). The owner's look, 2026-12-09, on the Overnight Results page: \"I looked at browser deck and it looks good. Please continue.\" Step 10 passed; the answer does not say whether steps 1, 2, 6 and 7 ran with a real game folder, so they stay open (MD14). Steps 11 and 12 added 2026-12-11 at 13ac181 (the deck saved with the account, on a second browser); a script ran them that day with three headless Chrome profiles and a throwaway account, as expected, the first tab told of the change at its next save; the owner's run is MD14. Automated: packages/server 178 at 13ac181. EDGEweb's run on 2026-12-29 (4cf58e4, Chrome's real folder picker, a made-up game folder, a throwaway account from edgemods-test-account.mjs, the owner's yes that day): steps 1, 2, 3 and 11 passed; step 7's folder half passed (connected at once); step 12 unsure (the first tab caught up only after being out of sight), mended at 73e0c7c (it refreshes on window focus too), to run again by EDGEweb. Open for the owner: step 6 (CET in the game), step 7's In the game half, step 12 until EDGEweb's rerun. Downloads (steps 5, 7 to 9 again) wait for the owner's word to EDGEweb. Passed later the same day by EDGEweb's run at 73e0c7c (the owner's yes to downloading the test mod): step 5 (1 mod in, 2 files written, In the game), step 7 (In the game after a reload; Reconnect after Chrome restarted), steps 8 and 9, step 12 mended (the first window caught up when brought to the front). Every step but optional step 6 has passed. Its one finding, Cyber Engine Tweaks ticked from the folder a mod's files make, mended at 66cca3e (each framework by its own file, EDGEdeck's signatures); EDGEweb's check then found Chrome hides .dll files from a page entirely, so four of six frameworks always showed a cross; mended at 1397fbb (each framework by a visible file from its own release packaging, \"can't tell\" where only its folder is there), and step 2's list passed by EDGEweb's run in three states on a made-up folder the same day"
    },
    {
     "name": "Editor: open a mod folder in EDGEkit in the browser, edit and save a file, search, reload, Open VSX, and a look (ED1)",
     "waits": "owner",
     "ref": "MD15",
     "steps": "docs/testing.md, test 9",
     "status": "partly run",
     "ranBy": "script",
     "note": "Built 2026-12-09 at 5d73258. Scripted run that day by the EDGEmods session in headless Chrome, with a stand-in mod folder in the browser's private file system handed to the editor (the folder picker needs a person): steps 1 and 2 as expected (HUD theme, EDGEkit's name, the banner), step 3 by the stand-in, step 4 (Quick Open, a line typed, Ctrl+S: the line was in init.lua when read back), step 7's Open VSX search answered from the page. Steps 5, 6 and 8 (a look) are the owner's (MD15). Automated: packages/server 169. EDGEweb's run on 2026-12-29 (4cf58e4, Chrome's real folder picker, a copy of examples/example-mod): Open Folder failed (Code - OSS's web build with nothing remote has no Open Folder dialog); Add Folder to Workspace worked, so step 3 and the Editor page use it (73e0c7c) and it counts as passed; steps 4 and 6 passed (the folder came back at once after a reload). Open for the owner: step 8, the look. Making Open Folder itself work is left for later"
    },
    {
     "name": "Search and Filter in the Mods view: Filter narrows in place, Search asks EDGEmods, both in the header with their Clears, kept across a reload (R4b, the EDGE tools' rule)",
     "waits": "nothing",
     "ref": "MD17",
     "steps": "docs/testing.md, test 10 (steps 5 and 10 gained the filled magnifier on 2026-12-28, cefec3a; passed by EDGEweb's run that night on 1e00923)",
     "status": "passed",
     "ranBy": "script",
     "note": "Built 2026-12-21 at a29f752 (the owner's Search and Filter rule of 2026-12-20, asked through EDGEweb). Run that night by EDGEweb's script in EDGEkit on the VSIX of a29f752: steps 1, 3, 4 and 8 to 10 as expected; steps 2 and 5 to 7 as expected but the header line, which VS Code does not draw for a view alone in its container (MD17, the owner's call; the panel's two lit boxes carry both states). Two small points it saw fixed at cc75d7b: the Clear buttons now come first in the title bar so the others keep their places, and an empty focused box is cyan, not the yellow of a box that is on. Run again 2026-12-24 by EDGEweb's script in EDGEkit on the 0.1.1 VSIX of bc4c3ad, against a scratch site: all ten steps as expected but the same header line (MD17). Its one finding, the panel unstyled after starting with the site unreachable until Reload Window, fixed at ca64862 (the panel loads site.css again when a list comes). Passed 2026-12-25: the owner ruled the panel's lit boxes with their Clears enough for a view alone in its side bar (MD17) and answered the look Yes; steps reworded for the boxes at 886e4ec. Automated: extension 64; the panel alone, 26 checks in headless Chrome. 2026-12-26: the line above the rows with both states (every tool's new rule) added at 51275e2, checked by script in headless Chrome on the panel alone; in EDGEkit 1.143.4 by EDGEweb's script on 2026-12-28, every state as expected, and its three side findings fixed at f12b8eb (the panel's own colours until site.css comes, the foot link naming edgemods.site, no extra gap under a type chip)"
    },
    {
     "name": "Publish a mod from VS Code: a folder not on GitHub goes there with VS Code's Publish to GitHub, then the Publish tab and Publish (VP1 to VP3)",
     "waits": "owner",
     "ref": "MD13",
     "steps": "docs/testing.md, test 11",
     "status": "not run",
     "ranBy": null,
     "note": "Built 2026-12-26 at c41184c (the owner's go and choice that day). Tested against stand-ins for GitHub and Auth0: packages/server 212 (publish-api 8), extension 73; by script the extension's client against the server's real code (card, a 300 KB zip and a page picture as multipart, Publish's commit and release, a second start refused) and the Publish tab in headless Chrome (12 checks). Needs the EDGEmods GitHub App first (MD13), as test 7 does"
    },
    {
     "name": "Connect an Assistant: each assistant this PC has, Claude Code and Codex through their commands, the five apps by an entry in their own settings file (R4d)",
     "waits": "owner",
     "ref": "MD18",
     "steps": "docs/testing.md, test 12",
     "status": "partly run",
     "ranBy": "script",
     "note": "Built 2026-12-27 at 89c41f2 on EDGEfx's e7bebd5 pattern (the owner's yes for every tool, 2026-12-26 and 2026-12-27; Claude Code and Codex at 611b2d3). Tested on a scratch home with stand-in commands: extension 82 (connect 10). Run by EDGEweb's script on 2026-12-28 in EDGEkit 1.143.4 (VSIX of 16f827d, a scratch home, the five apps only): steps 1, 3 and 5 as expected, every entry with --site and --editor, other entries kept, five byte-identical backups, all five rows then connected; the server started from Cursor's written entry. Steps 2 and 4 (Claude Code, and a real app) are the owner's: they write the real settings files. Step 4 for the server passed by EDGEweb's run on 2026-12-28 (1e00923, a made-up home, the entry written for Cursor, mods_search answered; no real Cursor). Open for the owner: step 2, asking the real app in step 4, and step 5's look. For a script, step 2 waits on EDGEmods' MCP server being on npm (EDGEchat, 2026-12-28). The owner has Claude Code and Claude Desktop only, so the test is for those two; Codex, Gemini CLI, Cursor, Windsurf and OpenCode skipped, not tried (the owner, 2026-12-30, on REDcode's Current Tests page)"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "EDGEweb",
     "what": "Where the mod website lives: EDGEweb owns the domain",
     "ref": "CLAUDE.md"
    },
    {
     "who": "owner",
     "what": "Agree the REDcode request (the Publish button)",
     "ref": "CLAUDE.md"
    },
    {
     "who": "EDGEkit",
     "what": "Remote control: EDGEkit's server build with a tray icon, reached from another device through a Cloudflare tunnel and paired as EDGEmobile pairs a phone (Proposed; EDGEkit's to build)",
     "ref": "EDGEkit#10"
    },
    {
     "who": "EDGEmobile",
     "what": "Whether its tunnel, pairing and planned lookup service can be shared with EDGEkit's Remote control",
     "ref": "EDGEmobile#3"
    }
   ],
   "ownerActions": [
    {
     "ref": "MD1",
     "what": "Review and agree design draft 0.2 and the edgemods.json format",
     "since": "2026-11-16"
    },
    {
     "ref": "MD2",
     "what": "Decide the subscription price and the free download speed",
     "since": "2026-11-16"
    },
    {
     "ref": "MD3",
     "what": "Get a legal reading on non-commercial mod licences before launch",
     "since": "2026-11-16"
    },
    {
     "ref": "MD4",
     "what": "For the deploy, what is left: try a download on edgemods.ai (it should arrive at the free speed), and open the site to everyone at launch. Done: the backups (step 5, since 2026-12-19, s3://edgemodders/site.db), the two secrets and steps 6 and 7 (2026-12-19, the four signed API addresses open to all, both test mods checked on edgemods.ai), DNS, the nginx site with HTTPS (2026-12-18, by the server session) and the production Auth0 tenant (2026-12-19, sign-in on with login.edgemods.ai). Certificate renewal checked: it passes, the limit is on 443 only",
     "since": "2026-11-22"
    },
    {
     "ref": "MD5",
     "what": "Agree the drafted privacy and terms pages (/privacy, /terms) and fill their gaps: who runs EDGEmods, contact, log and backup days, minimum age, the law (Google sign-in needs them)",
     "since": "2026-11-23"
    },
    {
     "ref": "MD7",
     "what": "Run the R4c and R4d hand tests in one sitting: install the test mod through EDGEdeck 0.34 from the website on this PC, then have Claude Code find it and hand its install to VS Code (docs/testing.md, tests 3 and 4)",
     "since": "2026-11-26"
    },
    {
     "ref": "MD9",
     "what": "Run the RN4 hand test in the game (docs/testing.md, test 6). The app is in the game since 2026-12-30 (EDGEdeck: edgemods-in-game-app-0-1-0-test): step 1 is one press in REDnode's Mod Manager (switch EDGEmods on, allow admin), then tell the EDGEmods session before steps 2 to 4 (sign in from the game, install and remove the REDnode test mod) so it starts the site on this PC",
     "since": "2026-11-27"
    },
    {
     "ref": "MD10",
     "what": "Agree the rest of the mod reviews design (the Proposed details in docs/design.md, \"Mod reviews\"), so building can start with RV1. The six open questions were answered on 2026-12-01, all as proposed",
     "since": "2026-11-29",
     "done": "2026-12-02",
     "outcome": "Agreed (\"It looks good. Please start RV1\"); RV1 built the same day"
    },
    {
     "ref": "MD11",
     "what": "Build the release-check tool now or later? It checks a published release and records the result on a site (already a gap before launch). Now: the RN4 hand test (MD9) can run on this PC, as the in-game app lists and installs only checked downloads. Later: the RN4 hand test waits until it is built, and EDGEmods goes on with other work first",
     "since": "2026-11-29",
     "done": "2026-12-04",
     "outcome": "Now: release-check is being built, then RV2"
    },
    {
     "ref": "MD12",
     "what": "Run the R3e hand test, admin, on this PC, signed in with Google or email (docs/testing.md, test 2). Narrowed 2026-12-29: test 1, downloads, passed by EDGEweb's run with a throwaway account. Done 2026-12-30: test 2 passed by EDGEweb's run with a throwaway admin",
     "since": "2026-12-05",
     "done": "2026-12-30"
    },
    {
     "ref": "MD13",
     "what": "Make the EDGEmods GitHub App in the Edgemodders organisation and put its lines in .env (docs/github-app-setup.md, steps 1 to 3), then run hand test 7, Add a mod, with a test repository of yours (docs/testing.md, test 7), and hand test 11, Publish a mod from VS Code (docs/testing.md, test 11)",
     "since": "2026-12-07"
    },
    {
     "ref": "MD14",
     "what": "Browser Deck with your own game folder: hand test 8's steps 1, 2, 6 and 7 in Chrome or Edge at http://localhost:8800/deck (pick the folder, the frameworks line, the test mod in the game with CET, and whether a reload keeps the folder or asks to Reconnect), and steps 11 and 12: your deck on a second browser or a Guest window, signed in with the same account (added 2026-12-11). Your look (step 10) is done: \"it looks good\" on 2026-12-09; if you already ran these with your folder, just say so (docs/testing.md, test 8)",
     "since": "2026-12-08",
     "done": "2026-12-29"
    },
    {
     "ref": "MD15",
     "what": "Try the Editor: hand test 9 in Chrome or Edge at http://localhost:8800/editor with a copy of a mod folder, steps 1 to 8 (a script ran steps 1 to 4 and 7 on a stand-in folder); step 8 asks whether you would use it for a quick change, and what to add or take out (docs/testing.md, test 9)",
     "since": "2026-12-09"
    },
    {
     "ref": "MD16",
     "what": "Answer the Editor's two open questions for reaching EDGEkit on your PC from another device (docs/editor.md, \"Open questions for the owner\"): finding the PC through My PCs on EDGEmods (proposed, EDGEmobile would share it, EDGEmobile#3) or named Cloudflare tunnels; a server-only install not now (proposed) or later, partly overtaken by the agent installing alone. The authenticator code was decided required on 2026-12-19 (in EDGEkit's chat). Also: keep or remove the old EDGEmods registry GitHub App, unused since the registry moved into the website on 2026-12-07",
     "since": "2026-12-10"
    },
    {
     "ref": "MD17",
     "what": "Say what the Search and Filter rule asks of a view alone in its container, where VS Code draws no header line (EDGEmods' Mods view, REDsave's too; EDGEweb asks it on the results page): the panel's own lit boxes, each with its Clear (EDGEmods has them), or a line above the rows. Hand test 10 waits on it for its steps 2 and 5 to 7 (docs/testing.md, test 10). The owner, 2026-12-25: \"The panel's own lit boxes, each with its Clear, are enough there.\"",
     "since": "2026-12-21",
     "done": "2026-12-25"
    },
    {
     "ref": "MD18",
     "what": "Run hand test 12, Connect an Assistant, for Claude Code and Claude Desktop (docs/testing.md, test 12): step 2, Connect Claude Code through its own command; step 4, start Claude Desktop again and ask it to find a mod; step 5's look. It writes your real settings files, and only for the rows you pick, Claude Desktop's after a copy of the file is kept beside it. Codex, Gemini CLI, Cursor, Windsurf and OpenCode skipped, not tried: you have none of them (2026-12-30)",
     "since": "2026-12-27"
    }
   ],
   "risks": [
    "No release and no live site yet; the design is still a proposal",
    "Auth0 marks a GitHub sign-in's email unverified, so admin sign-in works through Google or email for now"
   ],
   "currentTests": "https://claude.ai/artifact/MRLbf9P9s4gkgBNZpfCni2#edgemods",
   "checkedBy": "EDGEmods session, 2026-12-30 (test 2, Admin, passed by EDGEweb's run at 7a0eaa9 with a throwaway admin, off the page; MD12 done; 5 tests, 14 steps left), EDGEmods session, 2026-12-29 later (tests 1 and 8 passed by EDGEweb's run at 73e0c7c and off the page; MD14 done, MD12 narrowed to test 2; the frameworks finding mended at 66cca3e; 6 tests, 24 steps left), EDGEmods session, 2026-12-29 (the owner's yes: Pass, Fail and Notes on the Current Tests page, and throwaway accounts for EDGEweb's scripts, edgemods-test-account.mjs at dfa4c2a; EDGEweb's run of tests 8 and 9 recorded, its two findings mended at 73e0c7c; 31 of 54 steps left), EDGEmods session, 2026-12-28 late (EDGEweb's run of 1e00923 recorded at 4cf58e4: test 10 steps 5 and 10, test 4 steps 2, 3, 5, 6, test 12 step 4 for the server; the page counts 37 steps left of 54, the steps passed by script greyed; packaging from a fresh clone fixed), EDGEmods session, 2026-12-28 night (EDGEweb's round: the filled magnifier at cefec3a, test 10 steps 5 and 10 to run again by script; byRun lists test 10 and RV5; no open requests), EDGEmods session, 2026-12-28 (EDGEweb's script run of 16f827d: test 12 partly run, test 10's state line in EDGEkit, findings fixed at f12b8eb), EDGEmods session, 2026-12-27 (Connect an Assistant with the five apps at 89c41f2, hand test 12 and MD18), EDGEmods session, 2026-12-26 (publishing from VS Code VP1 to VP3 built at c41184c, hand test 11 waits on MD13; the line above the rows at 51275e2), EDGEmods session, 2026-12-25 (test 10 passed, MD17 done on the owner's rule at 886e4ec; the game folder repaired, holds lifted), EDGEmods session, 2026-12-24 (test 10 rerun by EDGEweb on bc4c3ad as expected but MD17; its stylesheet finding fixed at ca64862; EDGEdb sign-in built at bc4c3ad), EDGEmods session, 2026-12-24 (backups done since 2026-12-19, MD4 narrowed; EDGEdb scaffolded in its own repo), EDGEmods session, 2026-12-23 (the one Clear right of the funnel at f186ac1), EDGEmods session, 2026-12-23 (one Clear button, clear-all, at 67c1b61; test 10 steps 1, 6 and 7 follow it), EDGEmods session, 2026-12-21 (test 10 run by EDGEweb: partly, the header line waits on MD17; two small fixes at cc75d7b), EDGEmods session, 2026-12-21 (Search and Filter in the Mods view at a29f752, hand test 10 for a script), EDGEmods session, 2026-12-19 (MD16 narrowed: the authenticator code decided required in EDGEkit's chat), EDGEmods session, 2026-12-19 (sign-in works on the live site with all three methods), EDGEmods session, 2026-12-19 (R3h steps 6 and 7 passed on the live site; MD4 narrowed to the bucket and opening the site), EDGEmods session, 2026-12-19 (R3h steps 1 to 4 done on the server, the production Auth0 tenant set up; MD4 narrowed), EDGEmods session, 2026-12-18 (R3h steps 1 to 3 ran on the server, local only; deploy fixes at 405a275), EDGEmods session, 2026-12-15 (Current Tests page with anchors; nothing built since 13ac181), EDGEmods session, 2026-12-14 (Current Tests page made: tests 1, 2, 3, 4, 6, 8 and 9), EDGEmods session, 2026-12-13 (nothing built since 13ac181; MD16 added for the Editor's open questions and the old registry App), EDGEmods session, 2026-12-11 (BD3's deck saved with the account built at 13ac181; hand test 8 gains steps 11 and 12, MD14 widened), EDGEmods session, 2026-12-09 (Remote control written up and filed: EDGEkit#10, EDGEmobile#3), EDGEmods session, 2026-12-09 (the owner's Browser Deck look recorded, MD14 narrowed to steps 1, 2, 6 and 7; BD3's flag built at 93703e1), EDGEmods session, 2026-12-09 (Editor ED1 built, a prototype at /editor; hand test 9 and MD15; the Reviews sub-bar reads Reviews), EDGEmods session, 2026-12-08 (Browser Deck BD1 and BD2 built, hand test 8 and MD14), EDGEmods session, 2026-12-08 (release gates confirmed for release.html), EDGEmods session, 2026-12-07",
   "currentTestCount": {
    "tests": 5,
    "steps": 14,
    "refs": [
     "MD7",
     "MD9",
     "MD15",
     "MD18"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEguide",
   "code": "EG",
   "ownerSeq": 5,
   "group": "In development",
   "role": "Lets Claude Code show a modder the EDGE tools in the editor: open views, select items, point at buttons",
   "stage": "early build",
   "version": "0.0.12",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-27",
   "commitsSinceTag": 0,
   "sessions": [],
   "plan": {
    "name": "Phases G0 to G4",
    "source": "docs/design.md",
    "phases": [
     {
      "id": "G0",
      "title": "Decide",
      "status": "done"
     },
     {
      "id": "G1",
      "title": "Skeleton (built 2026-11-26: server on 41822, sign-in, ui_state, ui_open, ui_run; from 0.0.7, 2026-12-18, a server in each editor window with its own port and key, no sign-in; from 0.0.11, 2026-12-27, starting contracts for all eleven tools built into EDGEkit, not only EDGEdeck, REDcode and EDGEwave; 15 unit tests pass)",
      "status": "built, tests pending"
     },
     {
      "id": "G2",
      "title": "Select",
      "status": "planned"
     },
     {
      "id": "G3",
      "title": "Hints (started 2026-11-28 at the owner's ask: ui_tour and the Steps panel (0.0.2), past tours with Replay, question titles and Delete (0.0.3 to 0.0.5), every toolbar and ... menu item with a copy of the step's button to press, asking OK before a change (0.0.6); 0.0.12 (2026-12-27): in EDGEkit, a ring round the button with the note beside it, through EDGEkit's edgekit.pointAt, tested by script 12 of 12; opening the ... menu with the item marked is left)",
      "status": "in progress"
     },
     {
      "id": "G4",
      "title": "Ship",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "A Deploy that completes (G1's last step); the tours' Back and Close, question titles (0.0.4), Delete (0.0.5), Press it here (0.0.6) and each window its own (0.0.7)",
     "In EDGEkit: the ... menu opened with the item marked (the note beside the button is built: 0.0.12 with EDGEkit's edgekit.pointAt, which reaches modders with EDGEkit's next release); the Steps panel kept for VS Code",
     "G2 built and tested; it needs the edgeguide key and a reveal command in REDcode, EDGEdeck, EDGEmat and EDGEwave (through their sessions)"
    ],
    "state": "building",
    "gatesBy": "EDGEkit session (EDGEguide), 2026-12-18",
    "gates": [
     {
      "what": "A Deploy that completes (G1's last step)",
      "refs": [
       "EG4"
      ]
     },
     {
      "what": "The tours' tests: Back and Close, question titles, Delete, Press it here, and each window its own (0.0.7)",
      "refs": [
       "EG5"
      ]
     },
     {
      "what": "A server in each window, in place of calls going to the focused window (the owner's idea, 2026-12-18; 0.0.7)",
      "done": "2026-12-18"
     },
     {
      "what": "In EDGEkit: the ... menu opened with the item marked, and the note beside the button (edgekit.pointAt), the Steps panel kept for VS Code; it reaches modders with an EDGEkit release"
     },
     {
      "what": "G2 built and tested: the edgeguide key and a reveal command in REDcode, EDGEdeck, EDGEmat and EDGEwave, through their sessions"
     },
     {
      "what": "The owner's go for the first release, a preview on Open VSX and the Marketplace",
      "go": true
     }
    ]
   },
   "handTests": [
    {
     "name": "G1: Claude Code signs in, shows EDGEdeck's mods and runs Deploy after asking",
     "steps": "EDGEguide docs/testing.md, test 1",
     "status": "partly run",
     "ranBy": "script",
     "note": "2026-11-27, by EDGEweb's session at the owner's go, in EDGEkit 1.143.2: sign-in, the Mods view and the ask before ui_run worked (No ran nothing, Yes started Deploy); the Deploy stopped at EDGEdeck's own \"Quit the game first\" with the game running, so a Deploy that completes is left. Needs a signed-in Claude Code: the owner's, or the owner's yes to EDGEweb on its results page (EG4)",
     "waits": "owner",
     "ref": "EG4"
    },
    {
     "name": "Laptop: EDGEguide opens views, and Claude uses it for a plain how-to question without being told to",
     "steps": "EDGEguide design, \"G1 as built\", \"On the owner's laptop\"",
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-28, 0.0.1 by hand: the Mods view opened and ui_state answered; a plain question was walked through unprompted, with long replies (which led to tours)"
    },
    {
     "name": "Tours (0.0.2): a plain how-to question shows a short tour in the Steps panel; Next, Back and Close work",
     "steps": "EDGEguide docs/testing.md, test 2",
     "status": "passed",
     "ranBy": "session",
     "note": "2026-11-28 on the owner's laptop: the tour showed in the Steps panel and went through to its last step (\"looks good\"); Back and Close not reported. 2026-12-18, 0.0.7, by the EDGEkit session's script in a scratch EDGEkit: Next, Back and Close work; a real Claude's answer was one or two short lines"
    },
    {
     "name": "Past tours (0.0.3): the finished panel lists past tours, numbered, and Replay shows one again",
     "steps": "EDGEguide design, \"Tours\", row Past tours",
     "status": "passed",
     "ranBy": "owner",
     "note": "2026-11-28 on the owner's laptop: \"works well\""
    },
    {
     "name": "Question titles and Delete (0.0.4, 0.0.5): each past tour is named by the question asked, and Delete takes it off the list",
     "steps": "EDGEguide docs/testing.md, test 3",
     "status": "passed",
     "ranBy": "session",
     "note": "2026-12-18, 0.0.7, by the EDGEkit session's script: a real Claude named both tours by the question word for word; Delete, a reload and Replay work"
    },
    {
     "name": "Press it here (0.0.6): a step about a ... menu item shows its button in the panel; pressing Deploy there asks OK first, Save as new loadout... opens its name box",
     "steps": "EDGEguide docs/testing.md, test 4",
     "status": "partly run",
     "ranBy": "session",
     "note": "2026-12-18, 0.0.7, by the EDGEkit session's script: the name box opens with no question, Deploy asks first and Cancel runs nothing. Left: Claude naming the button in its own step (4.1, 4.4), in a chat (EG5)",
     "waits": "owner",
     "ref": "EG5"
    },
    {
     "name": "Each window its own (0.0.7): with two editor windows open, a question shows its tour in the window it was asked in",
     "steps": "EDGEguide docs/testing.md, test 5",
     "status": "partly run",
     "ranBy": "session",
     "note": "Built 2026-12-18. The parts checked by script that day in two windows of a scratch EDGEkit, with a real Claude started by the script; a question typed into the chat panel is left. The windows' half of 5.1 to 5.5 passed by script that day. Left: the same typed into a chat (EG5)",
     "waits": "owner",
     "ref": "EG5"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "EDGEchat",
     "what": "Its instructions and /edge:setup to know EDGEguide, and its server entry once EDGEguide is published",
     "ref": "EDGEchat #10",
     "since": "2026-12-18"
    },
    {
     "who": "EDGEkit",
     "what": "A command to outline toolbar buttons (edgekit.pointAt), for G3",
     "ref": "EDGEkit #6"
    }
   ],
   "ownerActions": [
    {
     "ref": "EG2",
     "what": "Open a Claude session on the EDGEguide folder for G1, the skeleton",
     "since": "2026-11-25",
     "done": "2026-11-26"
    },
    {
     "ref": "EG3",
     "what": "Run the G1 hand test: install edgeguide-0.0.1.vsix, add the server to Claude Code, sign in, ask Claude to show EDGEdeck's mods and deploy (EDGEguide design, \"G1 as built\") (run by EDGEweb's session at the owner's go; a completed Deploy is left)",
     "since": "2026-11-26",
     "done": "2026-11-27"
    },
    {
     "ref": "EG4",
     "what": "Run EDGEguide's test 1, a Deploy through EDGEguide that completes (steps 1.1 to 1.3, after setup S1 to S3), with the game closed: it deploys to EDGEdeck's game folder. EDGEguide docs/testing.md. Holds G1. The owner runs it (their reply n1218-q2, 2026-12-20: no test runs on their Claude Code or sign-in)",
     "since": "2026-12-05"
    },
    {
     "ref": "EG5",
     "what": "Ask EDGEguide 0.0.10 five questions in the chat panel, with two windows open (4.1, 4.4, 5.1, 5.2, 5.4, 5.5). Everything else in tests 2 to 5 passed by script on 2026-12-18. EDGEguide docs/testing.md. Holds G3's built tours. The owner runs them (their reply n1218-q2, 2026-12-20: no test runs on their Claude Code or sign-in)",
     "since": "2026-12-05"
    }
   ],
   "risks": [
    "Built from the EDGEkit session (no session of its own)",
    "With EDGEchat, Claude Code also has edgedeck_deploy, so a plain \"deploy\" may skip EDGEguide; which path Claude takes is for G2, with EDGEchat"
   ],
   "checkedBy": "EDGEkit session (EDGEguide), 2026-12-27 (0.0.12: the ring round the button in EDGEkit, 12 of 12 by script in EDGEkit's build-only run 52062966828), EDGEkit session (EDGEguide), 2026-12-27 (0.0.11: starting contracts for every tool built into EDGEkit, checked by script against EDGEkit 1.143.4's copies; the owner asked through EDGEchat to continue the roadmap), EDGEkit session (EDGEguide), 2026-12-21 (0.0.10: the cyan focus ring, 25 of 25 by script), EDGEkit session (EDGEguide), 2026-12-21 (the owner's reply n1218-q2 recorded: EG4 and EG5 are the owner's own runs), EDGEkit session (EDGEguide), 2026-12-20 (0.0.9: Connect an Assistant (MCP)... in the menu, the owner's yes; 24 of 24 by script), EDGEkit session (EDGEguide), 2026-12-19 (0.0.8: EDGEfx's button states in the Steps panel; 22 of 22 by script), EDGEkit session (EDGEguide), 2026-12-18 (0.0.7: a server in each window; tests 2 and 3 passed by script), EDGEkit session (EDGEguide), 2026-12-14",
   "currentTests": "https://claude.ai/artifact/L6Woth414z8L8X8AcLBwDd#edgeguide",
   "currentTestCount": {
    "tests": 2,
    "steps": 8,
    "refs": [
     "EG4",
     "EG5"
    ],
    "counted": "2026-12-28"
   }
  },
  {
   "name": "EDGEmap",
   "code": "MP",
   "ownerSeq": 13,
   "group": "In development",
   "role": "Map making, one product in two halves: a VS Code extension that lays out a city map and bakes it into a mod, and an in-game app for REDnode with the same name, on a map framework other tools can build on",
   "stage": "released",
   "version": "0.2.1",
   "lastTag": "v0.2.0",
   "lastTagDate": "2026-12-13",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 35,
   "sessions": [],
   "checkedBy": "EDGEmap session, 2026-12-30 (MP13 deployed at the owner's yes, the released Hong Kong zip on the official frameworks; ready, a script's but step 7). Before, EDGEmap session, 2026-12-22: the Current Tests page rebuilt in the shared look at the owner's ask, with one sitting for the owner (MP12: steps 14 to 16 of the 16-step test, steps 3a and 4 of the wiki book test). The wiki book in the side bar's top header (df714ef) and the books opening in an editor tab (cffa1f8, 1a08075); its other steps wait on EDGEkit's next release. Before it, 2026-12-20/21: EDGEmap 0.2.1 on main, Filter and Search, EDGEfx's button states, Connect an Assistant, the rows' open state after a filter; its 16-step editor test partly run by script (1 to 13 as expected). MP9 and MP11 left for the owner",
   "plan": {
    "name": "Phase 1: the map editor",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "M0",
      "title": "Repo and scaffold",
      "status": "done"
     },
     {
      "id": "E1",
      "title": "Editor: a map on an empty plane the size of the game's map, GLB models in the game map's look, markers with a filter, the side bar's views and Properties. Hand test passed 2026-12-12, released in 0.2.0",
      "status": "done"
     },
     {
      "id": "E2",
      "title": "Districts and gangs: outlines drawn from above, names, colours, icons, the gangs of each district. Hand test passed 2026-12-12, released in 0.2.0",
      "status": "done"
     },
     {
      "id": "E3",
      "title": "Add to Project: the map baked into a WolvenKit project through REDbridge (meshes with the game's map materials, the map screen, markers, districts and gangs, the menu entry). Hand tests passed 2026-12-12 and 13, released in 0.2.0",
      "status": "done"
     },
     {
      "id": "E4",
      "title": "Maps list: the hub's Maps button listing every installed map. The script half is built with E3; several map mods installed together still needs a spike",
      "status": "in progress"
     },
     {
      "id": "E5",
      "title": "First release: EDGEmap 0.2.0, released 2026-12-13 (Marketplace, Open VSX, GitHub, npm, Nexus file on page 41085)",
      "status": "done"
     },
     {
      "id": "X1",
      "title": "Assistant tools: an MCP server that finds, reads, makes and changes map files, sets district and gang icons (SVG the assistant writes, or a picture file), and runs Add to Project. On npm since 0.2.0 and carried by the EDGE plugin. Its 7-step test, an assistant on a real map, passed by EDGEweb's run on the night of 2026-12-28 (6c50930)",
      "status": "done"
     },
     {
      "id": "T1",
      "title": "Terrain editor (planned with the owner on 2026-12-26): New Terrain... and its own editor tab over a terrain file (<name>.edgeterrain.json and a 16-bit heights PNG), imported from a heightmap or SRTM data first, shaped with brushes (raise, lower, smooth, flatten), a water level; each terrain holds its own grid spacing (a new one at 4 m) over its chosen area. Needs nothing outside EDGEmap",
      "status": "planned"
     },
     {
      "id": "T2",
      "title": "A map's bottom layer: a location map names a terrain file, drawn under its models, roads and buildings and baked into the map screen as the terrain mesh, in place of a terrain GLB",
      "status": "planned"
     },
     {
      "id": "R",
      "title": "Roads on the terrain: roads drawn as lines with a road template from the game's own, baked through REDbridge's road kind in sector.build (built 2026-12-22, not yet tried in the game). To plan with the owner; the owner: terrain and roads together, else roads first",
      "status": "planned"
     },
     {
      "id": "T3",
      "title": "Walkable ground: the terrain baked into the place V walks, V and cars standing on it, in place of the stepped ground the Hong Kong mod spawns. Waits on REDbridge #34 (terrain, step 11 of its NCWE review), one ground kind with EDGEworld's W4; its step 1, collision, built on REDbridge's main at bd85af9 on 2026-12-28 (not released, not tried in the game), the surface meshes next",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.2.1",
    "needs": [
     "EDGEmap 0.2.0 released 2026-12-13 (run 49142038358, the owner's go): Marketplace, Open VSX, GitHub, npm and Nexus page 41085, which stays unpublished until the owner publishes it (MP11)",
     "Gathered on main for 0.2.1: the Fit framing fix (2026-12-14), Filter and Search in the side bar with one Clear and the filled funnel and magnifier, the EDGE button states, Connect an Assistant (MCP...) with seven assistants, the rows' open state after a filter, the wiki book in the side bar's header, the books in an editor tab, the bake's folder guard (2026-12-20 to 28). Left: Filter step 14 and Connect steps 2 to 6 (the owner's, MP12), Filter step 20 and X1 (EDGEweb's script). At the release, the Nexus summary must name no paid service or assistant (the changelog's line names Claude Code)"
    ],
    "byRun": [
     "The wiki book in the side bar's header: passed by EDGEweb's run on 2026-12-24 (EDGEmap 0.2.1 at bb63726 and 1fb25e2)",
     "Add to Project leaves a folder it did not make alone: passed by EDGEweb's run on 2026-12-28 (EDGEmap 0.2.1 at 4214df6)",
     "X1: an assistant works on a real map: passed by EDGEweb's run on the night of 2026-12-28 (EDGEmap 0.2.1 at 6c50930)"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "The 21-step editor test of Filter, Search, the buttons and Connect an Assistant, with the Fit fix (docs/testing.md): every step but 14 passed by EDGEweb's runs (2026-12-20 to 28, the last, step 21, at a9b2e7f); step 14 is the owner's (MP12)",
      "refs": [
       "MP12"
      ]
     },
     {
      "what": "The wiki book's 5-step test (docs/testing.md): all 5 steps as expected by EDGEweb's script on the night of 2026-12-24",
      "refs": [],
      "done": "2026-12-25"
     },
     {
      "what": "The owner's ask for the release",
      "refs": [],
      "go": true
     }
    ],
    "gatesBy": "EDGEmap session, 2026-12-20"
   },
   "handTests": [
    {
     "name": "The Hong Kong mod on the frameworks' releases (HongKong 0.0.1)",
     "steps": 14,
     "status": "not run",
     "ranBy": "script",
     "ref": "MP13",
     "note": "HongKong docs/testing.md, The built mod in the game, run again: the owner's yes of 2026-12-26 to running the mod on the released frameworks before publishing (\"put its steps on the Current Tests page\"). The released 0.0.1 zip on game 2.51 with RED4ext 1.32.0, Codeware 1.22.0, TweakXL 1.13.0, ArchiveXL 1.29.0 and REDnode 0.97.0 or later; until now it ran only on the owner's earlier 2.51 builds. On the Current Tests page under Hong Kong (#MP13). Needs the mod and the official frameworks deployed through EDGEdeck, best after the owner's switch to the official frameworks (EDGEdeck's test 58, ED13). The game folder is whole again since 2026-12-25 (ED16, EDGEdeck d9c1f08). Looked at by EDGEweb's session on 2026-12-28, read only (HongKong ddb6ca2): steps 2 to 4 looked right, but the build in the game is an older one, not the released zip, and TweakXL 1.12.2 is below the official 1.13.0 (RED4ext 1.32.3, Codeware 1.23.0 and ArchiveXL 1.29.4, newer releases, suit). The named versions are the lowest that suit. Deployed on 2026-12-30 at 03:42 at the owner's yes, by EDGEweb's session: the released zip as EDGEdeck mod hong-kong-0-0-1-released-mp13 (the GitHub asset's bytes), the test-3 build off, and the official frameworks (TweakXL 1.13.2 in place of the owner's fork build, ArchiveXL 1.29.6, Codeware 1.23.1, RED4ext 1.32.3, redscript 0.5.32). Ready; the game not started with it yet. A script with real mouse and keyboard input can take every step but 7 (5, 9, 12 and 13 only with real clicks; 10 if it can drive the main menu); step 7, the walk, is the owner's (HongKong docs/testing.md)",
     "waits": "script"
    },
    {
     "name": "Connect an Assistant, a row for each assistant found (0.2.1, on main)",
     "steps": 6,
     "status": "partly run",
     "ranBy": "script",
     "ref": "MP12",
     "note": "docs/testing.md. Steps 1, 2 (twice) and 5 passed by EDGEweb's runs on 2026-12-28 (the VSIX from 4214df6 and 6c50930, a made-up EDGEMAP_CONNECT_HOME; step 2 by the owner's word of that day). Step 3 (Codex) and the other four apps of step 5 (Gemini CLI, Cursor, Windsurf, OpenCode): skipped, not tried, since the owner has none of them (their word on REDcode's Current Tests page, 2026-12-30). Left for the owner: step 4 with Claude Code, and steps 5 and 6 with Claude Desktop. Built 2026-12-26 at cf08888 and, the final round, 2026-12-27 at 1277bee (EDGEfx e7bebd5 copied, the owner's yes of each day for every tool): a Connect row for each assistant found, Claude Code and Codex through their own commands, Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode by an entry in their own settings file after a timestamped backup; a copy row for each, then the JSON entry and the server file; the EDGE plugin carrying edgemap is said and nothing added; connected twice offers the remove lines to copy, one a line. An F5 window leaves the assistants' server file alone; claude and codex found off the PATH; the name once. EDGEfx's unit tests copied (85 in all, a scratch home and stand-in commands). Steps 2, 3 and 5 write the owner's real assistant settings, so they are the owner's; on the Current Tests page in MP12",
     "waits": "owner"
    },
    {
     "name": "X1: an assistant works on a real map (the MCP server, 0.2.1, on main)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. All 7 steps passed by EDGEweb's run on the night of 2026-12-28 (6c50930, EDGEweb's session the assistant): the marker added alone in the diff, the SVG icon, the sheet, map_bake in 84.5 s with 17 files, the open map and sheet looked at; the game folder unchanged but for the running game's logs. Phase X1 done. Written 2026-12-28 at 6c50930 for phase X1, which had no steps: an assistant session with EDGEmap's MCP server (EDGEweb's, through the EDGE plugin) on a scratch copy of the Hong Kong starter finds and describes the map, adds a marker, draws and sets a district icon as SVG, reads the icon sheet, bakes into a scratch project (the game folder only read), and the editor shows the changes. Its first use by an assistant on a real map",
     "waits": "nothing"
    },
    {
     "name": "Add to Project leaves a folder it did not make alone (0.2.1, on main)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. All 4 steps as expected by EDGEweb's script on 2026-12-28 (bake-cli in a scratch clone at 4214df6, REDbridge 0.25.0): two bakes done, a stray file and a stray folder each refused with the folder unchanged; the game folder only read, all 11,157 entries identical before and after. Built 2026-12-26 at a2f5493 for the owner's rule of that day (a script never clears a folder it did not make): the bake clears a map's two folders only when they hold nothing but files named after the map (src/bake/folders.ts; test/folders.test.ts, 68 unit tests); the starter removes only an empty folder; the Nexus zip stages in a temp folder of its own. Runs by script with the command-line bake (dist-test/bake-cli.cjs, the same bake as Add to Project): the game folder only read through REDbridge, a scratch project as the target, 4 steps in docs/testing.md",
     "waits": "nothing"
    },
    {
     "name": "The wiki book in the side bar's header (0.2.1, on main)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. All 5 steps as expected by EDGEweb's script on the night of 2026-12-24: steps 1 to 3a on the packaged edgemap-0.2.1.vsix (bb63726) in EDGEkit, step 4 in plain VS Code 1.151.1 from the source at 1fb25e2 (no book, no error notification, nothing about viewContainer/title in the renderer log). Built 2026-12-22 at df714ef, the owner's idea and yes: a book in the top header of EDGEmap's side bar (viewContainer/title, a proposed menu EDGEkit allows from 6b5845e) opens https://edgemodders.ai/wiki/edgemap/index.html; since cffa1f8 both books open their pages in an editor tab. Since bb63726 (2026-12-24, the owner's yes to REDcode's fix ca5ec7a) the entry is not in package.json: tools/package-extension.mjs writes it into the copy npm run package makes and the release workflow sends to Open VSX; the Marketplace, GitHub and Nexus get the plain copy. The workflow's new step has not run yet",
     "waits": "nothing"
    },
    {
     "name": "Filter, Search, the buttons and Connect an Assistant (0.2.1, on main)",
     "steps": 21,
     "status": "partly run",
     "ranBy": "script",
     "ref": "MP12",
     "note": "docs/testing.md. Step 20 (the magnifier filled while a search is on, the owner's word of 2026-12-28) passed by EDGEweb's run on the night of 2026-12-28 at 6c50930, three rounds. The same run saw a Clear pressed with its box open come back when the box closed: fixed at a9b2e7f (Narrowing.clear), new step 21 for EDGEweb's script. Step 21 passed by EDGEweb's run at 22:36 the same night (a9b2e7f, three rounds each of a search and a filter cleared with the box open). Left: only step 14 (the owner's). Steps 1 to 13, 15 and 17 as expected by EDGEweb's script; step 16 and its three cases passed on the rerun at 1fb25e2 on the night of 2026-12-24 (every case twice). Since 0602941 (the owner's answers of 2026-12-25): a fold made while filtered stays after the Clear (step 16 reworded, to run again) and the funnel is filled while a filter is on (new step 18). The owner's rule for every tool, also 2026-12-25 (a row folded while filtering stays folded through changed words and the Clear, until a new filter finds something inside it), is what 0602941 does: step 19 checks it. Steps 16 (twice), 18 (all five views) and 19 (twice) as expected by EDGEweb's script on 2026-12-28 (the VSIX from 4214df6 in EDGEkit 1.143.4). Left: only step 14 (VS Code 1.101+ with AI features on), in MP12. Steps 1 to 13 as expected by EDGEweb's script on the night of 2026-12-20 (5 to 11 rerun at a68c2da: 19 of 19, with the extra tries). Night of 2026-12-24, on the VSIX from bb63726: steps 7, 8, 15 and 17 as expected; step 16 FAILED in three cases (a row that stayed on screen kept VS Code's own open state: folded under a filter, or wrong after the clear). Fixed at 1fb25e2: narrowed rows carry ids of their own (EDGEdeck's 4708afb); step 16 and the three cases passed on the rerun. One Clear button since 2026-12-23 (8243b81, the owner's yes for every tool): Clear the Search wears clear-all and shares Clear the Filter's slot, shown only when no filter is on; steps 7 and 8 reworded and to run again, with the new step 17 (both Clears in the palette), all in MP12. Steps 15 and 16 added 2026-12-21 at f1a52c0: EDGEfx's finding (efccda6) held here too, a row a filter hid came back in its default open state; each view now keeps what was opened and folded by hand. Step 14 left: it needs VS Code 1.101+ with AI features on, not EDGEkit. The look EDGEweb put to the owner (both states plain in the Markers view?) is on its results page. Editor only, no game, no Look step, on the Hong Kong starter's map. Built 2026-12-20 at the owner's ask through EDGEweb (ebde8fa, 487cffd): Filter (funnel) on Maps, Project, Markers, Districts and Gangs, Search (magnifier) on Markers only, both states in the header with their own Clear and an empty view naming which emptied it; EDGEfx's buttons.css (f48c8db) on the editor's toolbar and Properties; Connect an Assistant (MCP)... in the Maps view's ... menu (EDGEfx's list, the owner's pattern). Step 1 also checks the Fit fix of 2026-12-14. Script run on the night of 2026-12-20 at ff7ff68: steps 1 to 4, 12 and 13 as expected, 14 not run (no chat in that EDGEkit; step 14 needs VS Code 1.101+ with AI features on, so it waits other, not on a script in EDGEkit; its line corrected at b6b6067 as EDGEfx 1cd8735), 5 to 11 failed: the Filter and Search boxes never opened (box.show() missing). Fixed at a68c2da, with the whole state also on a line above the rows; steps 5 to 11 to run again by script. Unit tests 63 passing",
     "waits": "owner"
    },
    {
     "name": "EDGEmap from a local build, with the real starter (0.2.0, the last test before the first release)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md. Editor only, no game, one Look step. The extension installed from its VSIX (edgemap-0.2.0.vsix at the repo's root, built from main on 2026-12-13), fetching the starter from the Hong Kong mod's release, out since 2026-12-13, then Add to Project on it. Passed: the owner, 2026-12-13",
     "waits": "nothing"
    },
    {
     "name": "The Hong Kong mod: streets and more fast travel points (HongKong 0.0.1, built 2026-12-13)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "note": "HongKong docs/testing.md. In the game. Passed: the owner, 2026-12-13, game 2.51, all 7 steps as written (EDGEdeck mod hong-kong-0-0-1-player-mod-test-3): the road tests' streets round the Star Ferry Pier packed into the mod (a world sector ArchiveXL adds, so the mod needs ArchiveXL), and nine fast travel points, four on those streets and one in each other district. The foggy weather seen earlier is REDnode's weather calls being off on game 2.51, not the mod's",
     "waits": "nothing"
    },
    {
     "name": "The map's message gives the map its cursor back (the framework's script, on main)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "note": "HongKong docs/testing.md, Retest. In the game. Passed: the owner, 2026-12-13, all 4 steps, with the Hong Kong mod built again on the framework's fixed script (c581222: the map takes its cursor back when the \"not in the world yet\" message closes, and leaves presses alone while it shows). The fault was step 12 of the Hong Kong mod's first run in the game the same day, whose other 13 steps passed",
     "waits": "nothing"
    },
    {
     "name": "Add-a-gang by Enter, and a map moved into its project (0.2.0, on main)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md, under the map editor's test: Recheck of the two fixes. Editor only, no game, no Look step. The two things the owner saw on 2026-12-12, fixed at c581222: a district's add-a-gang box takes a typed new name with Enter; Add to Project asks, for a map kept outside the project, whether to move the map's file into it (unit tests for the move, 54 passing). Passed: the owner, 2026-12-13",
     "waits": "nothing"
    },
    {
     "name": "The Hong Kong starter (0.2.0, on main)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. Editor only, no game. Steps 1 to 6 as expected by EDGEweb's script on the night of 2026-12-10 (EDGEmap fa91b3d; the new step 2 at cb8cbf8); step 7, the look, answered by the owner on 2026-12-11 on EDGEweb's results page: \"Yes\". The fetch from a real release waits for the Hong Kong mod's first release",
     "waits": "nothing"
    },
    {
     "name": "Add to Project in the editor (E3, 0.2.0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md. Run by the owner on 2026-12-12, on their own new map and the project Documents\\EDGEmap_Tests, not on the Hong Kong test project: the bake wrote its files (nine mesh files, the map entity, the map screen, the icons, the scripts). Two notes: Place in the world read 0, 0, 0, as built for a new map (the step's -12000, 0, 30 is the Hong Kong test map's); and a second Add to Project writes every file again over the first set (one set in the folder; writing only what changed is not built, and what the owner meant by \"copies\" is open). Also run by script on the night of 2026-12-04 by EDGEweb's session: all 9 steps as expected",
     "waits": "nothing"
    },
    {
     "name": "The baked map in the game (E3, 0.2.0)",
     "steps": 14,
     "status": "not run",
     "ranBy": "owner",
     "note": "Dropped by the owner on 2026-12-12 for the first release's gate: the Hong Kong mod's own test (HongKong docs/testing.md, 14 steps) runs the same bake in the game and stands in for it. Never run. docs/testing.md. The packed test project deployed through EDGEdeck with Maps test off and the Hong Kong map left on under it: MAPS in the hub, HONG KONG's screen with its markers, districts and gang rows, travel in and back. All 14 steps are left, and nothing of it has run in the game. Deployed on 2026-12-05 at the owner's yes (EDGEdeck mod hongkong, above hong-kong-map-17, maps-test-2 off); the 14 steps wait for the owner (MP4). On 2026-12-10 the deployed map became the Hong Kong mod's own build (EDGEdeck mod hong-kong-0-0-1-player-mod-test-1: baked again with its icons, the new ground check, and its own ground and city as a REDnode app), with hongkong, hong-kong-map-17 and hong-kong-roads-5 switched off; the same 14 steps hold. It cannot run until RED4ext, redscript and Codeware support game 2.51",
     "waits": "nothing"
    },
    {
     "name": "The map editor, markers, districts and gangs (E1 and E2, 0.1.0)",
     "steps": 17,
     "status": "passed",
     "ranBy": "owner",
     "note": "docs/testing.md. Run by the owner on 2026-12-12 (a local build of main, a new map kept in Documents, the eight Hong Kong models): all 17 steps as written. Two things seen and fixed on 2026-12-13 (c581222), with a recheck of their own below: add-a-gang from a district's button could not be finished with Enter, and a map kept outside the project it was added to was not in the project afterwards. Also run by script on the night of 2026-12-04 by EDGEweb's session: all 17 steps as expected",
     "waits": "nothing"
    },
    {
     "name": "The Project view (0.2.0, on main)",
     "steps": 11,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. Editor only. Run by script by EDGEweb's session: steps 1 to 6 and 8 to 11 on 2026-12-07 (main 753366c), then Copy Path (step 7) and the view following REDcode's project on the night of 2026-12-07 (main 74c5e12), all as expected. A script run, not the owner's",
     "waits": "nothing"
    },
    {
     "name": "The editor keeps each map's view (0.2.0, on main)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. Editor only. Run by script by EDGEweb's session on the night of 2026-12-07: steps 1 to 6 as expected on main 74c5e12; step 7 failed in one case (a new map written over an old map's file opened in the old file's kept view), fixed at 8a5f287 and rerun as expected. All 7 steps as expected. A script run, not the owner's",
     "waits": "nothing"
    },
    {
     "name": "A dragged marker's height (0.2.0, on main)",
     "steps": 7,
     "status": "passed",
     "ranBy": "script",
     "note": "docs/testing.md. Editor only. Script run by EDGEweb's session on the night of 2026-12-07 (main 74c5e12): all 7 steps as expected (on a roof Z 52.71, off every model the marker kept its Z, a marker at 0 stayed at 0). The rule itself was chosen by EDGEweb's nightly run in the owner's place and is still the owner's to choose between three; one constant in src/markerDrop.ts",
     "waits": "nothing"
    },
    {
     "name": "Icons, clashing ids and the side bar (0.2.0, on main)",
     "steps": 8,
     "status": "passed",
     "note": "docs/testing.md. Editor only, no Look step. The owner's three choices of 2026-12-09, built on 2026-12-10 (cb8cbf8). Script run by EDGEweb's session the same night: all 8 steps as expected. Two steps' wording corrected after it (the offered place is maps\\first; the Project view needs a .cpmodproj in the folder), and one fault it met fixed at 65e4876 and rechecked by EDGEweb's script the same night, as expected: VS Code's own file dialog had saved a new map as first.edgemap.json.edgemap.json. A script run, not the owner's",
     "waits": "nothing",
     "ranBy": "script"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    "REDbridge #34 (terrain, step 11 of its NCWE review) for T3, walkable ground; filed 2026-12-26 at the owner's word, one ground kind with EDGEworld's W4; collision built on its main 2026-12-28 (bd85af9), surface meshes and its in-game test to come",
    "The run of the Hong Kong mod on the frameworks' releases (MP13: deployed 2026-12-30, EDGEweb's script with real input, step 7 the owner's) before publishing the two Nexus pages (MP11)"
   ],
   "ownerActions": [
    {
     "ref": "MP1",
     "what": "Upload the GitHub social preview (docs/assets/brand/social.png, Settings > General)",
     "since": "2026-12-02",
     "done": "2026-12-04"
    },
    {
     "ref": "MP2",
     "what": "Check that the organisation secrets VSCE_PAT, OVSX_PAT and NEXUS_KEY reach the EDGEmap repo (needed only at a first release)",
     "since": "2026-12-02",
     "done": "2026-12-04"
    },
    {
     "ref": "MP3",
     "what": "Run EDGEmap's two editor tests in one sitting, in VS Code, no game needed: The map editor, markers, districts and gangs (17 steps) and Add to Project in the editor (9 steps). Both ran by script as expected; yours is the run by hand, and step 3 of the first: is the look close enough to the game's map? (EDGEmap docs/testing.md)",
     "since": "2026-12-05",
     "done": "2026-12-13"
    },
    {
     "ref": "MP4",
     "what": "Dropped at your word on 2026-12-12 (the Hong Kong mod's 14-step test stands in for it): Run The baked map in the game (14 steps, EDGEmap docs/testing.md). The Hong Kong test project is deployed since 2026-12-05, at your yes. It is the first run of any of it in the game",
     "since": "2026-12-05",
     "done": "2026-12-12"
    },
    {
     "ref": "MP5",
     "what": "Moved to REDnode's RN20, where the test is listed: the look at the second road build (hong-kong-roads-5), REDnode's test Maps: road fill F1",
     "since": "2026-12-05",
     "done": "2026-12-05"
    },
    {
     "ref": "MP6",
     "what": "Run the 4-step retest in the game (the rebuilt Hong Kong mod is deployed since 2026-12-13, at your yes): with Hong Kong switched off in the launcher, click the pier's fast travel pin, close the message, and see that the map's cursor is there and the map moves (HongKong docs/testing.md, Retest)",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "MP7",
     "what": "Run the Hong Kong mod's 7-step test in the game (the new build is deployed since 2026-12-13, at your yes): the nine fast travel points, V standing on the streets round the pier, and a landing in each other district (HongKong docs/testing.md, Streets and more fast travel points)",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "MP8",
     "what": "Answered on 2026-12-13: wait for the frameworks. Was: say go for the Hong Kong mod's first release (0.0.1: GitHub with both zips, and its Nexus page 41086); it is prepared and every test passed, but players have no REDnode and no RED4ext release for game 2.51 yet",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "MP9",
     "what": "On the Hong Kong mod's Nexus page (41086), set the permissions by hand, since Nexus's API cannot: the map's models are under the Open Database License 1.0 (https://opendatacommons.org/licenses/odbl/1-0/), credit \"© OpenStreetMap contributors\" (https://www.openstreetmap.org/copyright), share-alike; the rest of the mod is MIT",
     "since": "2026-12-13"
    },
    {
     "ref": "MP10",
     "what": "Run EDGEmap's last two tests in VS Code, no game: EDGEmap from a local build with the real starter (6 steps: install edgemap-0.2.0.vsix, Open the Hong Kong Starter, Add to Project) and the recheck of the two editor fixes (5 steps: add-a-gang with Enter, a map moved into its project). Then say go for EDGEmap's release (EDGEmap docs/testing.md)",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "MP11",
     "what": "Publish the two Nexus pages, EDGEmap (41085) and Hong Kong (41086), after MP13: the owner runs the Hong Kong mod on the frameworks' releases first (the owner, 2026-12-26). Both pages have their first files and page text since 2026-12-13",
     "since": "2026-12-13"
    },
    {
     "ref": "MP12",
     "what": "Run the rest of EDGEmap 0.2.1's editor tests in plain VS Code, F5 on main, no game, about 5 minutes (Current Tests page, #MP12): Filter, Search, the buttons and Connect an Assistant, step 14 (the editor's MCP server list, needs VS Code 1.101+ with AI features on); EDGEweb's script ran the rest (2026-12-20 to 28), the wiki book test included. Also the Connect an Assistant test, a row for each assistant found (1277bee): step 4 with Claude Code, and steps 5 and 6 with Claude Desktop (EDGEweb's runs passed steps 1, 2 and 5 on a made-up home on 2026-12-28). Step 3 (Codex) and the other four apps (Gemini CLI, Cursor, Windsurf, OpenCode) are skipped, not tried: the owner has none of them (2026-12-30, on REDcode's Current Tests page)",
     "since": "2026-12-22"
    },
    {
     "ref": "MP13",
     "what": "Run the Hong Kong mod's 14-step game test on the frameworks' releases (RED4ext 1.32.0, Codeware 1.22.0, TweakXL 1.13.0, ArchiveXL 1.29.0, REDnode 0.97.0 or later) with the released 0.0.1 zip, before publishing the Nexus pages (MP11); the owner's yes of 2026-12-26 (Current Tests page, #MP13; HongKong docs/testing.md). Deployed with the official frameworks on 2026-12-30 at the owner's yes; EDGEweb's script takes every step but 7, the walk, which is the owner's",
     "since": "2026-12-26"
    }
   ],
   "risks": [
    "The map framework has its game script only; its REDnode side is not defined yet",
    "Two map mods installed together clash: each replaces the game's menu list and carries the framework's script",
    "The Hong Kong scene is real map data (OpenStreetMap under ODbL, SRTM): not for release as it is"
   ],
   "currentTests": "https://claude.ai/artifact/7JxcG3bnRrNRd5ZJrsZ1Lg#edgemap",
   "currentTestCount": {
    "tests": 3,
    "steps": 18,
    "refs": [
     "MP12",
     "MP13"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEspace",
   "code": "ES",
   "ownerSeq": 14,
   "currentTests": "https://claude.ai/artifact/7qDrBQymmGfkzdWKp71rzT",
   "group": "In development",
   "role": "Cyberspace world building: a VS Code extension that turns models into point clouds in the look of the game's cyberspace scenes, with a sky dome and a sun of the author's own, and bakes the level into a mod; and an in-game half for REDnode that takes V into a level and back",
   "stage": "in development",
   "version": "0.1.0",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [
    "Tool build and maintenance ownership"
   ],
   "checkedBy": "EDGEspace session (Claude), 2026-12-29 (the tests; the rest of the entry read against the repo on 2026-12-25)",
   "plan": {
    "name": "The editor, then the bake and the in-game half",
    "source": "docs/design.md, docs/index.md",
    "phases": [
     {
      "id": "S0",
      "title": "Repo and scaffold",
      "status": "done"
     },
     {
      "id": "SP",
      "title": "The spike: a point cloud of our own in the game's format, a metal piece and a stand-in sun beside it, and a netrunner chair V sits in. In the game on 2026-12-13 our own 262,144 points showed, in their colours; the game's Blackwall did not show outside its scene (parked: the boundary will be a cloud of our own); polished metal reflects the sun and never the points; V sits with the game's poses, the ice tub pose best, chairs needing their height worked out",
      "status": "done"
     },
     {
      "id": "E1",
      "title": "The level editor: the level file (format 1), one editor tab per level, the ground as a sparse grid, objects as points sampled from their models, a sky and a sun, a Blackwall edge, markers and zip lines, and the Level, Models and Properties views",
      "status": "done"
     },
     {
      "id": "E2",
      "title": "The Desk, the Project view and the Library, for levels",
      "status": "done"
     },
     {
      "id": "B1",
      "title": "The bake and the in-game half: Add to Project making game files, entering and leaving a level through a chair or an ice bath, markers setting quest facts, a level's map as an EDGEmap map. The first piece (one level with its floor, sky, sun and one object as points) has a plan the owner agreed to on 2026-12-26 (docs/design.md), in four steps: B1.1 (the points), B1.2 (the floor, sky, sun and darkness), B1.3 (the piece of world, and the Bake Level button) and B1.4 (the app pack: the levels, Enter and Leave) are built and checked outside the game on real game files; V visited a first level in the game on 2026-12-29 (hand test B1): passed, all 13 steps. The rest of a level, in the order the owner agreed to on 2026-12-29: many objects (built, not run in the game), solid ones, walkable ones, the Blackwall",
      "status": "in progress"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "The bake: a level can be made into game files and the app that takes V into one is built, and both ran in the game on 2026-12-29; their first test passed; many objects are built and not tested in the game, solid and walkable ones are not built, and there is no release plan"
    ],
    "state": "no release planned",
    "gates": [],
    "gatesBy": "EDGEspace session (Claude), 2026-12-25"
   },
   "handTests": [
    {
     "name": "The cyberspace spike in the game",
     "steps": 11,
     "status": "passed",
     "ranBy": "owner",
     "note": "The README of Projects\\CyberspaceSpike on the dev PC (outside every repo). In REDnode's Console: the game's own point cloud spawned outside its quest, our cloud at two scales, a metal floor piece and a glowing cube as a sun (6 steps); then the Jack-in spike app: a netrunner chair and V's sitting poses (5 steps). The archive and the app are in the dev PC's game. Run on 2026-12-13 (game 2.51), four rounds: the game's cloud entity and our own cloud (through an entity file with an instance count) showed, colours right, points still; the metal floor and the sun at 400 m showed; a bare mesh spawn of a cloud draws nothing; the game's Blackwall did not show, even as a copy on the Default layer. A polished metal floor of our own reflects the sun, not the points; the sun has a halo; a solid hides points behind it. The Jack-in spike app: the game's poses play and V is given back; the ice tub pose looks good with no tub; on the chairs V floats above the seat or clips. A spike: every step run, its findings in EDGEspace docs/design.md",
     "ref": "ES3"
    },
    {
     "name": "The second jack-in spike (Jack-in spike 0.2.4)",
     "steps": 8,
     "status": "passed",
     "ranBy": "the owner, 2026-12-14; the chairs and the solid tub by EDGEweb's run in the game, 2026-12-28",
     "note": "The chairs and the solid tub (steps 7 and 8) passed by EDGEweb's run on 2026-12-28 (0.10.16, REDnode 0.105.3, game 2.51): both chairs fit V, and V sits in the solid tub without being pushed out. The chair pose ends by itself within about 7 s, so a door on a chair needs a pose that holds. The numbers are in EDGEspace spike/NOTES.md. Step 6 (other tub poses) was not run again: the owner chose Ice tub 1. Before that: The README of Projects\\CyberspaceSpike on the dev PC, \"The second spike\". In the game: a bathtub or a chair spawned at V's feet, V seated with the game's tub and chair poses, the seat moved under V in small steps with the values shown, and V seen from outside (a spawned camera with V's third-person body). App 0.2.4 is in the dev PC's game since 2026-12-14 (it parses; no other check). Partly run that day on game 2.51: the poses play; Ice tub 1 has an entry animation and loops, Ice tub 2 and the Voodoo Boys' ice tub end after a few seconds; the outside view shows V seated only with V's third-person body switched off (with it on V shows crouched); the scavengers' bathtub is too wide. Found in the game's files: the tub the pose was made for is a chest freezer (2.25 x 0.88 x 0.90 m), now the app's first seat; the owner fitted it under Ice tub 1 by hand (0.80 m back, 0.05 m down, turned 90 degrees, no resizing), and app 0.2.4, which starts with that fit, seats V in it with no nudging (a good fit, the owner)",
     "ref": "ES5"
    },
    {
     "name": "The door spike (Jack-in spike 0.3.1)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "The README of Projects\\CyberspaceSpike on the dev PC, \"The door spike\". In the game: with the tub placed and V walking freely, a dialog choice \"Jack in\" shows near the tub (a script of the spike's own writes the game's dialog list and hears the game's choice key); taking it puts V on the start spot and plays the tub pose. The script compiles with 0 errors alone, beside Codeware and with the game's own compiler (game 2.51); the app parses. Passed in the game on 2026-12-14 (game 2.51): the choice shows near the tub and hides on walking away, the game's key takes it, V ends in the tub lined up, and it shows again after Stand up. With 0.3.0 V jumped twice before the pose played; 0.3.1 fades to black around both (a black sheet on the HUD layer, held 1 s after the pose starts), and the owner saw neither jump",
     "ref": "ES6"
    },
    {
     "name": "The trip spike (Jack-in spike 0.4.1)",
     "steps": 8,
     "status": "passed",
     "ranBy": "the owner, 2026-12-14; EDGEweb's runs in the game, 2026-12-28 and 29",
     "note": "Run again by EDGEweb on 2026-12-28 (0.10.16, REDnode 0.105.3, game 2.51), four trips: the trip works each time, but steps 3 and 6 failed: the game's warp is over before the swap, so the swap shows going in and coming out. No polished floor is seen (step 4, unsure). The mend, a black sheet that closes behind the warp, is in 0.10.18: steps 3, 4 and 6 passed by EDGEweb's run on 2026-12-29 (0.10.18, REDnode 0.106.3), three trips, with nothing of the swap seen and the polished floor there. Still to better: the street's paving stands through about half of that floor, and Jack out goes to black before any points are seen moving. Step 2, the ice sound, passed by EDGEweb's run on 2026-12-29 (0.10.16): the game accepted the sound and loaded its recording as V got in; nobody has listened for it. Before that: The README of Projects\\CyberspaceSpike on the dev PC, \"The trip spike\". In the game: the freezer with the game's own ice bath in it; Jack in, V lies in the tub about 7 s, a curtain falls (two rectangles drawn with ink), and V stands in the first spike's point cloud room on the polished floor at the tub's place; \"Jack out\" brings V back into the tub and out of it. Run on 2026-12-14 with 0.4.1 (game 2.51): the whole trip ran in and out, the choices showing, and the ice looks right. The app in the dev PC's game is 0.10.18",
     "ref": "ES7"
    },
    {
     "name": "The landscape, pieces 1 and 2 (Jack-in spike 0.5.1)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "note": "The README of Projects\\CyberspaceSpike on the dev PC, \"The landscape\". In the game: an unseen solid ground 4 km square (one box collider, in the spike's archive) put 0 to 6 km straight above V with the test cloud and polished floor on it; V is sent up and brought back, and buttons step through the weather states. Asks: does V stand, does Night City show from height, which weather empties the sky. Passed in the game on 2026-12-14 (game 2.51): V stands on the ground 1.5 km and 3 km up; Night City shows in the distance from both, so height alone does not hide it; REDnode's weather call does not work on 2.51. Piece 2 (0.5.1, the game's own meshes): a round sun and a dome (the game's sky hemisphere, or its inward-facing sphere) draw and hide the city; at 5 km the owner saw an opening below the dome, not explained",
     "ref": "ES8"
    },
    {
     "name": "The look: our sun's light and the soft light (Jack-in spike 0.10.16)",
     "steps": 7,
     "status": "passed",
     "ranBy": "the owner, 2026-12-23; the lights by EDGEweb's run in the game, 2026-12-28",
     "note": "The lights passed by EDGEweb's run on 2026-12-28 (0.10.16, REDnode 0.105.3, game 2.51), all 7 steps: our sun's light (EV 10, 10 m from V) and the soft light (EV 8, 5 m over V) both light the props and V's gun. Lights of ours went dark past about 15 m until 0.10.17's cure, passed on 2026-12-29 (a test of its own). The sky dome's colour is still open. The README of Projects\\CyberspaceSpike on the dev PC. Run by the owner on 2026-12-21 (game 2.51), with Claude looking through game_image, app 0.7.3 to 0.10.5 swapped into the running game: the owner can now set the look from the app and gets the looks wanted (grid spacing, colour, glow and reach; sky sunset, dusk or midnight at EV 0 to 12; stars as geometry; our own sun's size, colour, brightness, height, distance and direction; the game's own sun and sky with a held time of day; settings kept between starts). Found: a mesh 12 km across stores its corners in 18 cm steps, so the grid is 1 km tiles; the glowing material takes colour only from its colour setting, so the horizon band is 48 coloured strips, which the owner says looks great; far lines shimmer under the anti-aliasing (wider and coarser far lines help; DLSS off being checked); the see-through material for the haze and rings is not see-through (removed). The cyberspace vehicle (the Archer Hella and Jackie's Arch as a point cloud and/or glowing wireframe, drivable): the wireframe rides on the vehicle and the bike looks good, but the vehicle's own surfaces could not yet be switched off (the spawn's id does not reach the vehicle) and it sinks into our floor (likely the ground's collision); the owner parked vehicles for later. Left: the no-appearance try for light vehicles, the point cloud's render layer, the grid with DLSS off. The owner's full run on 2026-12-23 (0.10.5): every step worked but these: the sky dome is a white band at every kind (the glow material takes colour only from its colour setting; a sky colour is next, waiting for REDcode's connection); a sun at 4500 m hid behind the band's ring (0.10.6 keeps it in front); no haze (removed); the game's own sun and sky lights V's weapon better than our darkness (next: a soft ambient light in our darkness, in the colour of our sun, as an option beside the game's sun and sky). Then, on 2026-12-23, the sun at 4500 m showed, the bike spawned with an appearance that does not exist had no hard surfaces (only the glowing lines; the owner: it looks amazing), and with frame generation off the far grid did not flicker. The soft light did nothing: read live, a light component given to world.spawn starts switched off (strength 0). 0.10.9 switches it on and adds our sun's light at the owner's ask: a spot light in the sun's colour, 80 m from V toward our sun, aimed at V and following V. Seen with 0.10.9: no light; read live, both were on but in lumens with inverse-square falloff, so 0.10.10 sets them in EV with linear falloff; still none on the gun with 0.10.10: they lit no character or player light channel, which 0.10.11 adds; 0.10.12 adds Test props (a freezer and a bathtub in front of V) for the lights to fall on; neither light lit them, though the camera of our darkness is fixed and very sensitive, so most likely a spawned light does not draw (unverified); 0.10.13 adds Light test, a white light beside V anywhere; it lit in Night City and at our darkness (2 m from V, reaching 12 m), so distance and reach are what differ; 0.10.15 makes them choices to find the limit. The game's directional sun is a test of its own since 2026-12-25 (the next one).",
     "ref": "ES9"
    },
    {
     "name": "The game's own sunlight in our darkness (Jack-in spike 0.10.16)",
     "steps": 8,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, through REDnode, 2026-12-28",
     "note": "Passed by EDGEweb's run on 2026-12-28 (Jack-in spike 0.10.16, REDnode 0.105.3, game 2.51), all 8 steps: the game's own sun lights the props, V's hands and V's gun in our darkness, best at strengths 5 to 7, and turning the sun works. Two things to mend before a level uses it: the sky dome shades it, and the horizon band takes light it should not (EDGEspace docs/design.md). EDGEspace spike/NOTES.md, \"The game's sunlight in our darkness\". In the game: at two new sites the game's directional light is left on in orange, with no disc and a black sky, at nine strengths chosen by the clock (the right one is not known), the second site with the sun's turn set to 90 degrees. Asks: does it light V's gun and props, at which strength, from which side, and through our sky dome",
     "ref": "ES9"
    },
    {
     "name": "E1: the level editor (0.1.0)",
     "steps": 36,
     "status": "passed",
     "ranBy": "EDGEweb's run by script in EDGEkit, 2026-12-28",
     "note": "Passed by EDGEweb's run on 2026-12-28, by script in EDGEkit (0.1.0: 1fe8942, then bc00836 for steps 13, 22, 30 and 36 and the two mends): every step as expected. The owner said yes to the looks of steps 3 and 6; the other three were judged from the pictures. Nobody has run it by hand. EDGEspace docs/testing.md",
     "ref": "ES4"
    },
    {
     "name": "E2: the Desk, the Project view and the Library (0.1.0)",
     "steps": 22,
     "status": "passed",
     "ranBy": "EDGEweb's run by script in EDGEkit, 2026-12-28",
     "note": "Passed by EDGEweb's run on 2026-12-28, by script in EDGEkit (0.1.0: 1fe8942, then bc00836 for step 5): every step as expected. Nobody has run it by hand. EDGEspace docs/testing.md",
     "ref": "ES4"
    },
    {
     "name": "E3: Bake Level (0.1.0)",
     "steps": 8,
     "status": "passed",
     "ranBy": "EDGEweb's run by script in EDGEkit, 2026-12-28",
     "note": "Passed by EDGEweb's run on 2026-12-28, by script in EDGEkit beside the real REDcode (0.1.0, bc00836), all 8 steps, with the game open; and again on 2026-12-30 (2d1d4f4, the bake that takes many objects). Whether the baked files work in the game is test B1. EDGEspace docs/testing.md",
     "ref": "ES4"
    },
    {
     "name": "Our own lights from far away (Jack-in spike 0.10.18)",
     "steps": 2,
     "status": "passed",
     "ranBy": "EDGEweb's run in the game, 2026-12-29",
     "note": "Passed by EDGEweb's run on 2026-12-29 (Jack-in spike 0.10.18, REDnode 0.106.3, game 2.51), both steps: a light 40 m off lights the props strongly, and our sun's light from 80 m is even, with no edge. EDGEspace spike/NOTES.md, \"Our own lights work\""
    },
    {
     "name": "B1: the first visit to a baked level (EDGEspace for REDnode 0.1.0)",
     "steps": 13,
     "status": "passed",
     "ranBy": "EDGEweb's runs in the game, 2026-12-29",
     "note": "EDGEspace docs/testing.md. In the game: the app lists the level First Visit; Enter takes V there, a fall off its edge brings V back to the arrival, Leave takes V back to the street. Asks whether the sky, sun, floor lines and points draw when the world places them. Built on 2026-12-28 and checked against a made-up game and on real game files. Run by EDGEweb on 2026-12-29 (REDnode 0.106.3, game 2.51): steps 1 to 5 and 9 to 13 passed, and the world places every piece. Steps 6 to 8, the ring, passed in a second run the same day with the mended level: 30.1 m across, on the ground, its points clear and not glaring, and V walks through it",
     "ref": "ES11"
    },
    {
     "name": "B2: a level of many objects (EDGEspace for REDnode 0.1.0)",
     "steps": 12,
     "status": "not run",
     "ranBy": "script",
     "note": "EDGEspace docs/testing.md. A level of 28 objects, small and large, turned, raised and far away, 1.4 million points in 6 chunks. Asks whether each stands where the level has it, whether the brightness is right now that every point is drawn once, and whether it runs smoothly. Built on 2026-12-29 and checked on real game files, point for point. In the dev PC's game since 2026-12-30, not run: EDGEweb runs it in its next test session",
     "waits": "script",
     "ref": "ES14"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    "EDGEweb's next test session in the game: a level of many objects, 12 steps (ES14; the level is in the game since 2026-12-30)"
   ],
   "ownerActions": [
    {
     "ref": "ES1",
     "what": "Upload the GitHub social preview (docs/assets/brand/social.png, Settings > General)",
     "since": "2026-12-13"
    },
    {
     "ref": "ES2",
     "what": "Check that the organisation secrets VSCE_PAT, OVSX_PAT and NEXUS_KEY reach the EDGEspace repo (needed only at a first release)",
     "since": "2026-12-13"
    },
    {
     "ref": "ES3",
     "what": "Finish the cyberspace spike in the game: the Jack-in spike app, 5 steps in the README of Projects\\CyberspaceSpike (the Console half ran on 2026-12-13: our points draw). Look: does V sit in the chair, facing the right way, and stand up again?",
     "since": "2026-12-13",
     "done": "2026-12-13"
    },
    {
     "ref": "ES4",
     "what": "Run EDGEspace's three editor tests in one sitting, in VS Code: E1, the level editor (36 steps), E2, the Desk, the Project view and the Library (22 steps), and E3, Bake Level (8 steps; needs REDcode and the game on the PC, not running). EDGEspace docs/testing.md",
     "since": "2026-12-13",
     "done": "2026-12-28"
    },
    {
     "ref": "ES5",
     "what": "Finish the second jack-in spike in the game: Jack-in spike 0.10.16, the chairs and the solid tub (steps 7 and 8 on the Current Tests page, ES5); the freezer's fit is done. Look: can a chair be made to fit V as well as the tub does?",
     "since": "2026-12-14",
     "done": "2026-12-28"
    },
    {
     "ref": "ES6",
     "what": "Run the door spike in the game: Jack-in spike 0.3.0, 6 steps in the README of Projects\\CyberspaceSpike (\"The door spike\"). Look: does a dialog choice \"Jack in\" show near the tub, and does taking it put V in the tub?",
     "since": "2026-12-14",
     "done": "2026-12-14"
    },
    {
     "ref": "ES7",
     "what": "Say yes to Jack-in spike 0.10.18 going into the game (two files, no restart). EDGEweb then runs what is left of the trip: steps 3, 4 and 6, does the swap stay hidden going in and coming out, and is there a floor. The rest of the trip has passed, the ice sound by EDGEweb's run on 2026-12-29",
     "since": "2026-12-14",
     "done": "2026-12-29"
    },
    {
     "ref": "ES8",
     "what": "Run piece 1 of the landscape in the game: Jack-in spike 0.5.0, 6 steps in the README of Projects\\CyberspaceSpike (\"The landscape\"). Look: does V stand on the ground 1.5 km up, and does Night City still show?",
     "since": "2026-12-14",
     "done": "2026-12-14"
    },
    {
     "ref": "ES9",
     "what": "Run the test of our own lights in the game: Jack-in spike 0.10.16, 7 steps on the Current Tests page (ES9). The game's own sunlight passed on 2026-12-28, so these lights matter less. Look: at which reach and distance does a light of ours stop showing?",
     "since": "2026-12-14",
     "done": "2026-12-28"
    },
    {
     "ref": "ES10",
     "what": "Decide on the bake plan: EDGEspace docs/design.md, \"The bake: the first piece\" (three questions, each with a recommendation; the first is whether each level gets a spot of its own in the world)",
     "since": "2026-12-25",
     "done": "2026-12-26"
    },
    {
     "ref": "ES11",
     "what": "The first visit to a level (B1): steps 1 to 5 and 9 to 13 passed on 2026-12-29, from the save you made. EDGEweb runs steps 6 to 8 again, the ring, with the mended level in the game since 2026-12-29 (Current Tests page, ES11). Nothing for you to do, unless the ring's brightness turns out to be a matter of taste",
     "since": "2026-12-28",
     "done": "2026-12-29"
    },
    {
     "ref": "ES12",
     "what": "Say yes to putting the mended test level First Visit in the game in place of the old one, through EDGEdeck, with the game closed. EDGEweb then runs steps 6 to 8 of the first visit again: the ring's size, its brightness, and walking through it",
     "since": "2026-12-29",
     "done": "2026-12-29"
    },
    {
     "ref": "ES13",
     "what": "Agree what EDGEspace builds next, now that a first level passed in the game: the plan for the rest of a level (more objects, solid ones, ground V can walk on, the Blackwall), asked in EDGEspace's chat",
     "since": "2026-12-29",
     "done": "2026-12-29"
    },
    {
     "ref": "ES14",
     "what": "A level of many objects (B2): the level is in the game since 2026-12-30, on your yes. EDGEweb runs its 12 steps in the next test session you allow (Current Tests page, ES14). Nothing else for you to do, unless the brightness turns out to be a matter of taste",
     "since": "2026-12-29"
    }
   ],
   "risks": [
    "The game's Blackwall entity does not show outside its scene (cause not found): the boundary needs a wall of our own",
    {
     "what": "The editor has never run inside VS Code: built and checked by unit tests and a headless page only",
     "done": "2026-12-15"
    },
    "The point cloud has no collision: walkable ground is unseen box colliders, so sloped or curved floors are approximations",
    "The glitch post effects (pixel sorting, datamoshing), V's cyberspace body and the reveal animations are not researched",
    {
     "what": "Two baked levels at one spot in the world would both load: each level needs a spot of its own (in the bake plan, for the owner)",
     "done": "2026-12-26"
    },
    "Not known until the bake's last step runs in the game: whether a point cloud, the sun and the horizon band draw when the world places them, not an app, and how a small object looks, whose points repeat to fill the game's texture"
   ],
   "currentTestCount": {
    "tests": 1,
    "steps": 12,
    "refs": [
     "ES14"
    ],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEworld",
   "code": "WD",
   "ownerSeq": 1,
   "group": "In development",
   "role": "World building in VS Code, the companion to EDGEbuilder: a map of the whole world, the same scenes and Library EDGEbuilder edits in the game, over REDcode's sector view; ground, roads and navigation each only after a probe in the game",
   "stage": "planned",
   "version": null,
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-15",
   "commitsSinceTag": 0,
   "sessions": [],
   "plan": {
    "name": "The VS Code companion first, large constructs after their probes",
    "source": "docs/design.md (draft 1, 2026-12-15, not agreed)",
    "phases": [
     {
      "id": "W0",
      "title": "The extension skeleton, workflows and docs site; requests filed",
      "status": "planned"
     },
     {
      "id": "W1",
      "title": "World map: every sector's box, a level filter, drill-down, open in REDcode's sector view (EDGEbuilder's E1)",
      "status": "planned"
     },
     {
      "id": "W2",
      "title": "Scenes outside the game: Library scenes over the sector, add, move, delete, Open in Game (EDGEbuilder's E3). Needs REDcode's sector plugin contract, P1 and P2 (REDcode #35), and scene writes through EDGEbuilder's own code",
      "status": "planned"
     },
     {
      "id": "W3",
      "title": "Library view: folders, bakes, Include in project, rebake after a game patch (EDGEbuilder's E4)",
      "status": "planned"
     },
     {
      "id": "W4",
      "title": "Ground pieces. Needs the ground probe (P-G)",
      "status": "planned"
     },
     {
      "id": "W5",
      "title": "Roads: the surface (probe P-R); traffic lanes only if their probe (P-T) allows",
      "status": "planned"
     },
     {
      "id": "W6",
      "title": "Navigation, only if its probe (P-N) allows",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "Nothing is built: the design is a draft the owner has not agreed"
    ],
    "state": "no release planned",
    "gates": []
   },
   "handTests": [],
   "ownerSpotTests": [],
   "waitingOn": [
    "The owner's agreement to the design draft",
    "A session of its own: none is open yet",
    "REDcode's sector plugin contract (REDcode #35): designed, not built; W2 cannot start before its P2"
   ],
   "ownerActions": [
    {
     "ref": "WD1",
     "what": "Read EDGEworld's design draft (docs/design.md in the EDGEworld repo) and settle the five open questions at its end, in a new session opened in the EDGEworld folder",
     "since": "2026-12-15"
    }
   ],
   "risks": [
    "Traffic lanes live in whole-city files, not in sectors: new lanes may not be possible without replacing files other mods need",
    "REDbridge's sector.build refuses terrain and navigation today; where the game keeps its walkable areas is not known",
    "EDGEbuilder's own plan lists the world map, scenes outside the game and the Library view as its phases (E1, E3, E4): who owns them is not settled",
    "The entry is a first pass by the EDGEweb session, which wrote the draft; no session of the tool's own has checked it"
   ]
  },
  {
   "name": "EDGEfx",
   "code": "FX",
   "ownerSeq": 33,
   "group": "Specialist toolkits",
   "role": "An effects editor in VS Code: find a game effect, clone it, change it in plain terms, give its particles a picture sheet made from words, and try it in the running game. Particle effects in the world first, screen effects later",
   "stage": "released",
   "version": "0.1.1",
   "lastTag": "v0.1.0",
   "lastTagDate": "2026-12-20",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 71,
   "sessions": [],
   "wiki": "wiki/edgefx/",
   "plan": {
    "name": "Two probes, then change a game effect, then new effects",
    "source": "docs/design.md (draft 4, 2026-12-15: the four open questions settled by the owner, the probe's results in, the phases agreed)",
    "phases": [
     {
      "id": "X0",
      "title": "The two probes answered, the packed format worked out, the extension skeleton built (EDGEfx 0.0.1, 2026-12-15): effect and particle files written back with nothing lost (P-F: 91 of 91 library files, and one changed spark plays changed; nine of ten effects written by EDGEfx look the same as the game's own), and a changed effect replayed in the game without a restart (P-P: passed 2026-12-15). The packed copy the game plays can be written for the modules' values (98.6% of the game's 44,804 emitters come out right), and so can how many particles and the other settings beside them",
      "status": "done"
     },
     {
      "id": "X1",
      "title": "Read: the game's 4,382 effects by kind, found by words, each with a page that says what it plays in plain words, its timeline, emitters and picture sheets; and Play in the Game, brought forward from X2. Built 2026-12-15 (EDGEfx 0.0.2), tested in the game by the owner on 2026-12-19 (0.0.13)",
      "status": "done"
     },
     {
      "id": "X2",
      "title": "Change, built 2026-12-18 in EDGEfx 0.0.9 to 0.0.21, hand tests partly run: Check the Packed Copy (from a modder's questions), Try in Game for copies of one's own, Play Only This for one emitter, Where V looks, and a first slice of changes in plain terms (size, how many, life, speed, colour, hue; agreed by the owner on 2026-12-18). Its tests passed by 2026-12-20, and it is in 0.1.0. Still to come: a Properties view, and changes over a particle's life",
      "status": "in progress"
     },
     {
      "id": "X3",
      "title": "Pictures: its two tests in the game passed on 2026-12-19 (a texture and a .particle swap without a restart; tiles run along the rows, and the speed over a life is how many are played); step 1, Picture... on each emitter (a sheet of the game's or an image of one's own), is built and passed in the game on 2026-12-19 (0.0.25); next, step 2, a sheet from words: its trial passed in the game on 2026-12-19, and From Words... and the Create view passed in the game the same day (0.0.29). In 0.1.0",
      "status": "done"
     },
     {
      "id": "X4",
      "title": "New: Create makes a new effect with one part, passed in the game on 2026-12-19. After the first release, agreed by the owner on 2026-12-20, in this order: parts added and removed (its test in the game passed on 2026-12-20, FX25); Detail... on each part, the other textures its material reads (a moving mask, distortion, depth); then EDGEmat materials on the solid pieces an effect throws, after a test in the game",
      "status": "in progress"
     },
     {
      "id": "X5",
      "title": "Use: hand an effect to EDGEbuilder, EDGEdirector and EDGEhack",
      "status": "planned"
     },
     {
      "id": "X6",
      "title": "Screen effects: to design, after its own probe",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": "0.1.1",
    "needs": [
     "FX30: Parts' step 7, fx_parts with the owner's own Claude Code",
     "FX32: Connect an Assistant's steps that write the owner's real settings"
    ],
    "state": "gated",
    "gates": [
     {
      "what": "Parts on a copy's page: Add Part..., Add Light..., Starts at, Remove, and fx_parts, in the game",
      "refs": [
       "FX30"
      ]
     },
     {
      "what": "Play Live shows that it plays in the REDnode HUD theme, with a ring set off by a gap: passed by EDGEweb's run in the game on 589e164 (FX30 test 2)",
      "done": "2026-12-28"
     },
     {
      "what": "Connect an Assistant: a Connect row for each assistant found, connecting through their own commands and settings files",
      "refs": [
       "FX32"
      ]
     },
     {
      "what": "The owner's go",
      "go": true
     }
    ],
    "gatesBy": "EDGEfx session (Claude), 2026-12-28",
    "byRun": [
     "Search and Filter in the side bar views (filled funnel, the state line, folds by the owner's rule): passed by EDGEweb's run on 2026-12-28 (7dcf6df)",
     "The wiki's book in the side bar's header, put in by packaging: passed by EDGEweb's run on 2026-12-24 (EDGEkit 1.143.4)",
     "The filled magnifier while a search is on: passed by EDGEweb's run on 2026-12-28 (589e164)",
     "Play Live lit in the REDnode HUD theme (FX30 test 2): passed by EDGEweb's run in the game on 2026-12-28 (589e164)"
    ]
   },
   "handTests": [
    {
     "name": "3D effects, the probe: a sphere broken into its triangles, each a mesh particle carrying fire (burst, one fire across it, fall and land, 80 pieces)",
     "steps": 4,
     "status": "not run",
     "waits": "other",
     "ref": "FX35",
     "note": "Built 2026-12-29 (fdb7e6e, the design's draft section) at the owner's yes, for their idea of a 3D shape whose pieces carry a flat effect. Four effects in the Desk folder Shatter probe (tools/build-shatter.mjs in the probe's folder), made from the game's burning paper; their 120 meshes are in EDGEdeck as edgefx-shatter-probe-meshes, since Try in Game carries only pictures. Waits on EDGEdeck's next deploy, then a run in the game (all four steps are looks). By script: each reads back the same, 140 packed copies the same. docs/testing.md, 3D effects, the probe"
    },
    {
     "name": "Plays in a granted test session: fx_pack, then EDGEfx's app 0.2.3's play, stop and swap through REDnode (the split of fx_play)",
     "steps": 4,
     "status": "partly run",
     "waits": "other",
     "ref": "FX34",
     "note": "Waits on REDnode. EDGEweb's run, 2026-12-29 23:04 (REDnode 0.106.3, app 0.2.3, a test session with all six boxes): fx_pack as expected, no ask; then test_call had no tool edgefx__swap, since REDnode keeps mods' own tools out of test sessions (its docs/mcp.md). Steps 1 (second half) to 3 not run; EDGEweb told REDnode's session. Not a fault in EDGEfx. Built 2026-12-29 (cf35734) at the owner's yes (n1229-q1): EDGEfx's app 0.2.3 offers play, stop and swap as REDnode tools (hello read only); swap takes only edgefx_try.archive. Waits on EDGEdeck's next deploy (in its library as edgefx-app-for-rednode; the 0.2.2 Install App put in the game goes to EDGEdeck's backup folder), then EDGEweb's run in a granted test session. By script: unit tests (150) and npm run smoke:mcp (fx_pack). docs/testing.md, Plays in a granted test session"
    },
    {
     "name": "Sound from an effect: the game's own sounds and the modder's own, the probe (before Add Sound)",
     "steps": 7,
     "status": "partly run",
     "waits": "owner",
     "ref": "FX33",
     "note": "Test 2's chirp went into the game through EDGEdeck (edgefx-sound-probe-chirp, a REDmod), deployed by EDGEweb with the owner's yes on 2026-12-30 at 03:42, so test 2 starts with Run Game. EDGEweb's run in the game, 2026-12-29 (7dcf6df): each sound part posts its event at play, but Stop never posted the roar's stop event (EDGEfx's app ends an effect with Kill; BreakLoop would run on to it, a new app version for Add Sound). Left: the owner's ears (where the sounds come from, whether the roar ends) and test 2. EDGEweb's script, 2026-12-28 on a74091b: the four pages say what was built (the editor half). What they sound like in the game is the owner's. Built 2026-12-27 for the owner's ask: an effect that plays an EDGEwave sound or a sound file of the modder's own, from where it plays. Four effects in the Desk folder Sound probe (tools/build-sound.mjs in the probe's folder): game effects with sound parts added (effectTrackItemSound in events), one with the modder's own chirp made into a REDmod custom sound by EDGEwave's sound_custom. Not known: whether the sound plays from the effect's place, whether a looping one stops with it, whether a custom sound plays from an effect. docs/testing.md, Sound in an effect, the probe"
    },
    {
     "name": "Connect an Assistant: a Connect row for each assistant found, seven of them (EDGEfx 0.1.1)",
     "steps": 8,
     "status": "partly run",
     "waits": "owner",
     "ref": "FX32",
     "ranBy": "script",
     "note": "2026-12-30: steps 2, 3, 5, 7 and 8 skipped, not tried: the owner has none of Codex, Gemini CLI, Cursor, Windsurf and OpenCode (their words on REDcode's Current Tests page, relayed by EDGEweb). Left for the owner: steps 1, 4 and 6 (Claude Code and Claude Desktop). Built 2026-12-26 (b7c91aa to e7bebd5), the owner's yes for every EDGE tool with EDGEfx as the pattern: Claude Code and Codex through their own commands; Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode by an entry in their own settings file after a backup; what the EDGE plugin already brings is said. By script: unit tests with a scratch home (144), and npm run smoke reads the list (passed on e7bebd5). Steps 2 and 4 to 8 write the owner's real settings, so they are the owner's. docs/testing.md, Connect an Assistant"
    },
    {
     "name": "Signs in the air: the owner's clip on V's fingertip (probe, edgefx-finger 0.1.4)",
     "steps": 5,
     "status": "passed",
     "ranBy": "script",
     "ref": "FX31",
     "note": "Passed by EDGEweb's run in the game on edgefx-finger 0.1.4, 2026-12-28 (steps 1, 2, 3, 5); the look needs no answer, the owner's word on 2026-12-29: just experiments, they may make a new effect for the mod. Run 3, EDGEweb's run in the game on edgefx-finger 0.1.4, 2026-12-28: steps 1, 2, 3 and 5 as expected; the triangle closes (lag 0.15 s, the lines drawing to 3.40 s), with V's weapon put away. Runs 1 and 2 drew early (fixed in 0.1.3 and 0.1.4). Left: the owner's choice of look. Built 2026-12-24 for the owner's mod: their clip draw_test (Finger Draw Test project, V's woman skeleton) in a workspot on V, and a line on the fingertip (RightHandIndex3) drawing from 2.0 to 3.33 s, the owner's timing, in four looks; attached to fx_right_hand shifted to the fingertip from V's live bones, or moved to it by the app. Probe: tools/build-finger.mjs, apps/edgefx-finger. docs/testing.md, Signs in the air, The owner's clip, on the fingertip"
    },
    {
     "name": "The wiki's book in the side bar's header (EDGEfx 0.1.1)",
     "steps": 4,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed: steps 1 to 4 by EDGEweb's nightly script on 2026-12-24 in EDGEkit, on the packaged copy with the entry put in by packaging. Since 4e96a58 the entry is never in the source (VS Code showed it as an error at every F5): tools/package-extension.mjs writes it into the copy for EDGEkit and Open VSX. docs/testing.md, The wiki's book in the side bar's header"
    },
    {
     "name": "Search and Filter (EDGEfx 0.1.1)",
     "steps": 6,
     "status": "passed",
     "ranBy": "script",
     "note": "Passed by EDGEweb's script on 7dcf6df, 2026-12-28, on screen in the REDnode HUD theme: the Effects view's folds in every case of the owner's rule (broad to narrow and back, folds by hand held, with and without a search, a new filter and its Clear), after fixes in 7d4e33b, 5302040 and 7dcf6df. EDGEweb's script, 2026-12-28 on a74091b: the eight steps as expected; the Library's and Effects' folds went against the owner's rule, and Clear the Filter was not in the Command Palette (fixed in 7d4e33b, for a rerun). Built since, in 05e7cbd (2026-12-26), for EDGEweb's next run: the owner's rules of 2026-12-25 and 26 (a filled funnel, folds kept under a filter, the full state on a line above the rows) and the empty search's line beginning with Clear the Search; npm run smoke checks them, all passed. EDGEweb's runs of 2026-12-24: all as expected after the Desk folder fix (5 of 5). Before: on screen, 2026-12-21, EDGEweb's nightly run on 1de97b4 in EDGEkit: 44 as expected. Not as expected: with a search and a filter on, Effects' title buttons cut its header while pointed at (the owner's question for every tool). Its smaller points fixed in fa46636 and efccda6 (a Desk folder a filter hid comes back as it was); npm run smoke 111 of 111 on efccda6. Since e04b7f0 (the owner's yes, 2026-12-23): one Clear button, the clear-all icon, Clear the Filter first, then Clear the Search; not yet seen on screen. docs/testing.md, Search and Filter"
    },
    {
     "name": "Parts, on the page (EDGEfx 0.1.1)",
     "steps": 7,
     "status": "partly run",
     "waits": "owner",
     "ref": "FX30",
     "note": "Steps 1 to 6 passed by EDGEweb's runs in the game (step 1 again on f911039 with lib_sparks_welding_big_01's sparks_long_lifetime, 2026-12-29); step 7, with the owner's own Claude Code, is left. EDGEweb's run in the game on 589e164, 2026-12-28: test 2 (Play Live lit) passed; test 1 steps 2 to 6 as expected, step 1 unsure (sparks_main_cone is that small in the game: the step takes bigger sparks since f911039), step 7 the owner's. EDGEweb's nightly run on 589e164, 2026-12-28: the page half as expected, step 4's picture drawn ($0.11, the owner's yes), the Starts at boxes faded while Remove asks; Play Live not pressed (it asks at the desk), so the looks in the game, step 7 and test 2 stay open. EDGEweb's script, 2026-12-28 on a74091b, the editor half without the game: adding, moving and Remove as expected but for the Starts at boxes, off but not looking it while Remove asks (fixed in 7d4e33b, for a rerun). From Words waits for the nightly run; the looks in the game, step 7 and Play Live's ring are the owner's. Built 2026-12-20, agreed by the owner; reviewed the same day in seven rounds until one found nothing; every finding fixed (among them a handle defined twice or before it is defined after a removal, lengths lost in a move, two saves at once, Remove or a move on an out-of-date page, a picture paid for before a refusal). By script: 128 unit tests, the probe over 626 of the game's effects (6,095 steps right, none wrong, 60 read back), npm run smoke 103 of 103, and the MCP server's. docs/testing.md, Parts, on the page"
    },
    {
     "name": "Play Live, lit in any theme (EDGEfx 0.1.1)",
     "steps": 4,
     "status": "not run",
     "waits": "owner",
     "ref": "FX30",
     "note": "Seen in the docs' pictures on 2026-12-20: in the REDnode HUD theme a lit Play Live looked unlit. Now a ring past a gap (media/buttons.css), seen in the smoke test's picture. docs/testing.md, Play Live, lit in any theme"
    },
    {
     "name": "Game Tab: the game in a tab beside the effect's page (EDGEfx 0.0.33)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX29",
     "note": "All worked, the owner, 2026-12-20, on 0.0.33 with REDcode's main. Asked for by the owner on 2026-12-20. REDcode's main has the tab (d46665d, #58); waits on its own test, RC50, then in the same sitting. By script: the button shows with the real REDcode, and opens a stand-in's tab beside the page, npm run smoke 97 of 97"
    },
    {
     "name": "The check's report in plain words, and Fix (EDGEfx 0.0.31)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX28",
     "note": "All worked, the owner, 2026-12-20. From the owner's run of 2026-12-20: a modder would not follow the old words. By script: of the game's 372 emitters that differ, Fix makes 283 agree, leaves 89 with the reason, and gets none wrong; both smoke tests fix one"
    },
    {
     "name": "Install App: from no app in the game to an effect playing, as a new user does it (EDGEfx 0.0.30, its app 0.2.2)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX27",
     "note": "Worked, the owner, 2026-12-20, on 0.0.30. The log shows the installed app start by itself and play. Agreed by the owner on 2026-12-19, for the first release. By script: npm run smoke, 90 of 90, into a REDnode folder of its own; and on the owner's PC with the game running, REDnode saw the installed app at once and kept the development copy running"
    },
    {
     "name": "The game's own, replaced: pistols' muzzle flashes in green (EDGEfx 0.0.29)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX23",
     "note": "Worked, the owner, 2026-12-20, on 0.0.30: the game plays an effect put in place of its own. It asks what the Blackwall test (FX17) asks, in any save: whether the game plays an effect put in place of its own. By script, 2026-12-19: 44 of 52 take the colour, the other 8 have none"
    },
    {
     "name": "Three small ones before the first release: faster sparks, fx_picture with Claude Code, a check's report read through (EDGEfx 0.0.29)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX24",
     "note": "Steps 1 to 3 worked, the owner, 2026-12-20, on 0.0.30. Step 4, the report, was a no: a modder would not follow it. Written anew in 0.0.31 with Fix, its own test FX28. Found on 2026-12-19, going through what no hand has tried. Nothing in it costs money"
    },
    {
     "name": "Adding parts: sparks, smoke that starts later and a light added to an effect, and parts taken away",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX25",
     "note": "All worked, the owner, 2026-12-20: parts added either way play, one starts later, a light can be added, and parts can be taken away. Agreed by the owner on 2026-12-19: a test before any buttons, not part of the first release. Five effects on the owner's Desk. By script: each reads back as made, and every packed copy agrees"
    },
    {
     "name": "Assistants (MCP): fx_create and fx_picture with Claude Code (EDGEfx 0.0.27)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX22",
     "note": "fx_create worked, the owner, 2026-12-19, on 0.0.29; fx_picture is tried by script only. Built 2026-12-19 at the owner's word. By script: every tool over stdio with the real REDbridge and game files, 30 of 30, with a stand-in for the image service. One step costs about $0.11 on the owner's own key"
    },
    {
     "name": "Create a new effect from a description or a template, and From Words for an emitter's picture (EDGEfx 0.0.26)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX21",
     "note": "All worked, the owner, 2026-12-19, on 0.0.29. Built 2026-12-19 at the owner's word, after EDGEanim's Create. Two of its steps cost about $0.11 each on the owner's own key. By script: npm run smoke, all passed, with a stand-in for the image service; the four plain effects read back the same. The loop, many at once and rising were new, and play in the game"
    },
    {
     "name": "A sheet from words, the trial: smoke and a burst of magic made from words, beside the game's own smoke",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX20",
     "note": "All worked, the owner, 2026-12-19. Made 2026-12-19, agreed by the owner with at most US$2; US$0.77 spent. One picture of 64 frames is the way: by measure as steady as the game's own smoke. Five effects are on the owner's Desk to judge in the game"
    },
    {
     "name": "Another picture: a sheet of the game's, and an image of one's own, on an emitter (EDGEfx 0.0.25)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX19",
     "note": "All worked, the owner, 2026-12-19, on 0.0.25. X3's first step, agreed by the owner on 2026-12-19. By script: 894 of 901 of the game's emitters took another sheet, none broken; npm run smoke picks from the gallery and from disk, saves and plays. The owner is at step 5 on 2026-12-19: the effect's page could not show an image of one's own, fixed in 0.0.25, and the step named an emitter that cannot show one, changed"
    },
    {
     "name": "Where a recoloured group goes, and folders on the Desk (EDGEfx 0.0.21)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX18",
     "note": "All worked, 2026-12-19. From the owner's run: the group went into the project without asking. By script: npm run smoke, 70 of 70"
    },
    {
     "name": "In place of the game's own, a group in one colour, and tabs that come back after a reload (EDGEfx 0.0.20)",
     "steps": 7,
     "status": "partly run",
     "waits": "owner",
     "ref": "FX17",
     "note": "The owner's run, 2026-12-19, on 0.0.20: steps 1 to 4 work. Steps 5 to 7, in the game, are put off at the owner's word and hold nothing up: they need the gun or a save near the attack. For a Blackwall in another colour, as a mod. By script: npm run smoke, 66 of 66, puts a copy in place of the game's own, recolours four found effects into a project, and sees the tabs back after a reload. Not seen in the game: whether it plays the replaced ones"
    },
    {
     "name": "An effect's light takes its colour, and the Blackwall's colours (EDGEfx 0.0.19)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX16",
     "note": "The owner's run, 2026-12-19, on 0.0.19: all worked. The owner's question: can EDGEfx recolour the Blackwall effect? Its red is a plain colour of its materials, and most effects take it from there; EDGEfx now finds and changes it. On disk, 2026-12-19: 25 effects of the attack and the gun, 22 turned blue and read back, 3 have no particles."
    },
    {
     "name": "The colour wheel, a new name on the Desk, and the check's report (EDGEfx 0.0.18)",
     "steps": 5,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX15",
     "note": "The owner's run, 2026-12-19, on 0.0.18: all worked, green came out green. From the owner's run of 2026-12-19. A picked colour turns fire and sparks, whose colour comes from heat, as near to it as their hue goes; green in the game would show the turn is the right way round. By script: npm run smoke, 58 of 58, opens the wheel and the report and renames an effect"
    },
    {
     "name": "One part alone, in pictures: the fire whole, with one emitter and with none, never swapped and swapped (EDGEfx one part alone 0.1.0)",
     "steps": 3,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX13",
     "note": "2026-12-19, 28 pictures: with every part silenced no flame is left, so one part alone works; the part tried looks much like the whole fire. Whether a swap shows the new version is likely, not certain: FX9 tells. Built 2026-12-19, since two runs by eye said different things. One button, about 40 s; EDGEfx's session reads the pictures. By script: every file read back as asked, and the app ran with stand-ins, 29 pictures"
    },
    {
     "name": "The page's buttons: lit when pointed at, a quick flash on the click, and on while it plays (EDGEfx 0.0.17)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX14",
     "note": "The owner on 0.0.15: 'The buttons look good'. At their word since: flat, one flash of 0.1 s on the click, and no working state, since notifications show progress (0.0.17): 'the click feels right', 2026-12-19. Asked for by the owner on 2026-12-19, as the pattern for the other EDGE tools once they agree it (media/buttons.css). By script: npm run smoke reads the colours when pointed at and held, and sees five quick presses send one request"
    },
    {
     "name": "Picture sheets in the game: which tile each texture animation shows, and a texture and a .particle swapped without a restart (EDGEfx picture sheets 0.2.0)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX11",
     "note": "The owner's run, 2026-12-19, on 0.2.0, 72 pictures, read by EDGEfx's session. A changed sheet and a .particle file are taken anew after a swap. Tiles run from the top left along each row; by speed it is tiles a second; over the life the speed is how many tiles are played. The first run, on 0.1.0, drew nothing, the test's own fault"
    },
    {
     "name": "Change an effect: bigger, more, longer, a new hue, on a copy, played in the game (EDGEfx 0.0.17)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX9",
     "note": "The owner's run, 2026-12-19, on 0.0.17: bigger, more, another hue and a longer life all show in the game. Its step 6, the check's report, came up blank: fixed in 0.0.18, tested with FX15"
    },
    {
     "name": "Try in Game, Play Only This and Where V looks (EDGEfx 0.0.17, its app for REDnode 0.2.1)",
     "steps": 7,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX9",
     "note": "The owner's run on 0.0.17, 2026-12-19: on the wall where V looks (20 degrees up, 6.5 m, by the log), one part alone, then the whole copy after it. On 0.0.13 the look went to the ground and the copy looked like the part before it; why is not known, and both the aim and the path changed since"
    },
    {
     "name": "Assistants (MCP): EDGEfx's nine tools with Claude Code (EDGEfx 0.0.14)",
     "steps": 6,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX10",
     "note": "All worked, the owner, 2026-12-19. Built 2026-12-18 at the owner's word, for a mod team's agents. By script: every tool over stdio with the real REDbridge and game files, 17 of 17."
    },
    {
     "name": "Check the packed copy (EDGEfx 0.0.30)",
     "steps": 4,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX28",
     "note": "Steps 1 to 3 pass by script in EDGEweb's nightly run of 2026-12-19, on 0.0.30 with the real REDcode and REDbridge 0.24.0. Step 4, a look at the report, was a no on 0.0.30 (the owner, 2026-12-20): the report is written anew in 0.0.31, and passed as FX28 the same day. Built 2026-12-18, from a modder's question. Over the whole game: 372 of 44,804 emitters disagree, each named"
    },
    {
     "name": "Signs in the air: a neon, electric or burning line that stays where the effect has been, drawn as a shape and from V's hand (EDGEfx signs in the air 0.3.0)",
     "steps": 10,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX12",
     "note": "Shapes and V's hand passed on 2026-12-17 (0.2.0). Lifting the pen failed on 2026-12-18: the line kept drawing, likely because each ribbon's emitter runs without end and BreakLoop only ends the effect's loop. 0.3.0 adds a switch on each effect that turns its particle count to none, and a ribbon that draws 2 s and stops by itself (the way planned for V's animation). Both passed by the owner on 2026-12-19"
    },
    {
     "name": "The Desk, Project and Library views: clone an effect, take it into a project and the Library (EDGEfx 0.0.5)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX7",
     "note": "The last steps, the removing to the Recycle Bin, passed by the owner on 2026-12-19 (0.0.22). Steps 1 to 9 ran by script in EDGEweb's nightly run of 2026-12-15 on 0.0.3, as expected, with the real REDcode 0.10.13. Steps 10 to 12 (Add to Library) ran by script on 2026-12-16 on 0.0.5, as expected. Left for the owner: removing to the Recycle Bin, steps 8 and 13, since it is their own. Step 1's look is a yes from the owner, 2026-12-16. Also all 4,382 game effects cloned and read back with the same values"
    },
    {
     "name": "X1: find, read and play (EDGEfx 0.0.13, with its REDnode app 0.2.0)",
     "steps": 13,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX6",
     "note": "Steps 1 to 7 by script on 2026-12-15, their looks a yes from the owner; steps 8 to 13 in the game by the owner on 2026-12-19: all work, with the real REDcode 0.10.19"
    },
    {
     "name": "The skeleton, 0.0.1: installs from its .vsix, and the side bar opens",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-15, npm run smoke: a VS Code 1.150.0 of its own with a scratch profile, 6 of 6 checks"
    },
    {
     "name": "P-F, files: effect and particle files written back with nothing lost",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "2026-12-15, REDbridge 0.23.0, game 2.51: all 91 library files read back with every value the same; nothing played in the game"
    },
    {
     "name": "P-F play and P-P: changed sparks in the game, and a swap without a restart (EDGEfx probe 0.1.0)",
     "steps": 12,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FX2",
     "note": "2026-12-15, game 2.51, all 12 steps. The game plays an emitter's packed copy: size changed in the modules alone did not show, in both it did. Hue changed in the material showed. A swap of about 0.14 s showed the changed effect with no restart"
    },
    {
     "name": "P-F play, ten effects: the game's own beside EDGEfx's copies, four times the particles, ending and stopping a loop (EDGEfx ten effects 0.3.0)",
     "steps": 14,
     "status": "partly run",
     "waits": "nothing",
     "ranBy": "owner",
     "ref": "FX5",
     "note": "2026-12-15, game 2.51: every step run. Two looks are not a yes: the flies were seen but too small and fast to compare, and End softly looked like Stop at once on the fire. Neither holds up a phase; a soft end can be looked at again on the steam"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    "The owner's first animation of V drawing, for the signs in the air"
   ],
   "ownerActions": [
    {
     "ref": "FX1",
     "what": "Read EDGEfx's design draft (docs/design.md in the EDGEfx repo) and settle the four open questions at its end, in a new session opened in the EDGEfx folder",
     "since": "2026-12-15",
     "done": "2026-12-15"
    },
    {
     "ref": "FX2",
     "what": "Run the EDGEfx probe in the game (P-F play and P-P), all 12 steps: changed copies of a spark effect played side by side, then one swapped without a restart. Its first button adds edgefx_probe.archive to the game's archive/pc/mod",
     "since": "2026-12-15",
     "done": "2026-12-15"
    },
    {
     "ref": "FX3",
     "what": "Agree the phases X0 to X6 in EDGEfx's design (docs/design.md, draft 3), now that the probe's results are in",
     "since": "2026-12-15",
     "done": "2026-12-15"
    },
    {
     "ref": "FX4",
     "what": "Upload EDGEfx's social preview: docs/assets/brand/social.png, in the GitHub repo's Settings > General > Social preview (GitHub has no API for it)",
     "since": "2026-12-15"
    },
    {
     "ref": "FX5",
     "what": "Run EDGEfx's ten-effect test in the game, all 14 steps: ten game effects beside EDGEfx's copies of them, seven also with four times the particles, then a looping fire ended softly and stopped at once",
     "since": "2026-12-15",
     "done": "2026-12-15"
    },
    {
     "ref": "FX6",
     "what": "Run the game half of EDGEfx's X1 hand test (steps 8 to 13): install edgefx-0.0.5.vsix, then play the game's effects in front of V through EDGEfx's REDnode app. Steps 1 to 7 are done",
     "since": "2026-12-15",
     "done": "2026-12-19"
    },
    {
     "ref": "FX7",
     "what": "Finish EDGEfx's test of the Desk, Project and Library views, in VS Code: add a test effect to the Library, take it into a project from there, then remove it everywhere, to the Recycle Bin (steps 8 and 13). The rest is done",
     "since": "2026-12-15",
     "done": "2026-12-19"
    },
    {
     "ref": "FX8",
     "what": "Run the second round of EDGEfx's signs in the air (0.2.0), all 10 steps, in the game: a neon, electric and burning heart that draw themselves, then a line from V's right hand. Its first button adds edgefx_trail.archive to the game's archive/pc/mod",
     "since": "2026-12-17",
     "done": "2026-12-17"
    },
    {
     "ref": "FX9",
     "what": "In the game, EDGEfx 0.0.17: Change... on a copy of some sparks (bigger, more, another hue, living longer), 7 steps, on the Current Tests page. The rest of FX9 is done",
     "since": "2026-12-18",
     "done": "2026-12-19"
    },
    {
     "ref": "FX10",
     "what": "Connect Claude Code to EDGEfx's MCP server (Connect an Assistant) and ask it to find, describe, clone and play an effect: 6 steps, on the Current Tests page",
     "since": "2026-12-18",
     "done": "2026-12-19"
    },
    {
     "ref": "FX11",
     "what": "In the game: switch on EDGEfx picture sheets, allow it to swap archives and to use REDnode's tools, press Run the test and keep still about a minute, then tell EDGEfx's session (4 steps, on the Current Tests page)",
     "since": "2026-12-18",
     "done": "2026-12-19"
    },
    {
     "ref": "FX12",
     "what": "In the game, EDGEfx signs in the air 0.3.0: add the new test archive, then lift the pen on a neon line from V's hand, and try the 2-second line (5 steps, on the Current Tests page)",
     "since": "2026-12-18",
     "done": "2026-12-19"
    },
    {
     "ref": "FX13",
     "what": "In the game: switch on EDGEfx one part alone, allow it to swap archives and to use REDnode's tools, press Run the test and keep still about 40 seconds, then tell EDGEfx's session (3 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX14",
     "what": "Say whether the new button pattern on EDGEfx's effect page is right (a quick look at two changes, on the Current Tests page). The other EDGE tools are asked to take it after that",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX15",
     "what": "EDGEfx 0.0.18: rename an effect on the Desk, make a fire green and then red with the colour wheel, and open the check's report (5 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX16",
     "what": "EDGEfx 0.0.19: turn a fire's light blue with its flames, then three Blackwall effects (5 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX17",
     "what": "When there is a save for it, no hurry: install the mod with the recoloured Blackwall effects, and see the gun and Songbird's attack in the game (steps 5 to 7 of its test in EDGEfx's docs/testing.md)",
     "since": "2026-12-19"
    },
    {
     "ref": "FX18",
     "what": "EDGEfx 0.0.21, in VS Code: recolour a group into a folder on the Desk, then put the folder in a project (5 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX19",
     "what": "EDGEfx 0.0.24: give a fire's emitter another picture sheet, then an image of your own, and see both in the game (6 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX20",
     "what": "In the game: compare smoke and a burst of magic made from words with the game's own smoke, from the Desk folder From words (4 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX21",
     "what": "EDGEfx 0.0.26: make an effect from a description, start two without one, and have a fire's picture drawn from words, then see them in the game (7 steps, on the Current Tests page; about $0.22 at OpenAI)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX22",
     "what": "EDGEfx 0.0.27: ask Claude Code to create a new effect with a picture drawn from words, and play it (3 steps, on the Current Tests page; about $0.11 at OpenAI)",
     "since": "2026-12-19",
     "done": "2026-12-19"
    },
    {
     "ref": "FX23",
     "what": "Before the first release: recolour the pistols' muzzle flashes green with EDGEfx, in place of the game's own, and fire a pistol in the game (5 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-20"
    },
    {
     "ref": "FX24",
     "what": "Before the first release: three small looks at EDGEfx, faster sparks, another picture asked of Claude Code, and a check's report (4 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-20"
    },
    {
     "ref": "FX25",
     "what": "Not for the release: play the five effects in the Desk folder Added parts, to say whether the game plays parts EDGEfx adds (5 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-20"
    },
    {
     "ref": "FX26",
     "what": "Make EDGEfx's page on Nexus Mods and give EDGEfx's session its number, so the release can go there too. The fields are in EDGEfx's nexus/README.md. Its primary picture is nexus-base.png with the EDGEmodders header added",
     "since": "2026-12-19",
     "done": "2026-12-20"
    },
    {
     "ref": "FX27",
     "what": "Before the first release: install EDGEfx's app in the game with its new button, as a new user would, and play an effect (4 steps, on the Current Tests page)",
     "since": "2026-12-19",
     "done": "2026-12-20"
    },
    {
     "ref": "FX28",
     "what": "Before the first release, in VS Code only: read the check's new report, and press Fix on a copy (4 steps, on the Current Tests page)",
     "since": "2026-12-20",
     "done": "2026-12-20"
    },
    {
     "ref": "FX29",
     "what": "Once a REDcode build has it: press Game Tab on an effect's page, then Play Live, and see it beside the page (3 steps, in EDGEfx's docs/testing.md)",
     "since": "2026-12-20",
     "done": "2026-12-20"
    },
    {
     "ref": "FX30",
     "what": "In the F5 window with EDGEfx 0.1.1: Parts on your purple burst (7 steps, one draws a picture for about $0.11), then Play Live's ring in the REDnode HUD theme (4 steps); on the Current Tests page",
     "since": "2026-12-20"
    },
    {
     "ref": "FX31",
     "what": "Choose the look for your finger drawing mod: Neon, Lightning 1, Lightning 2 or Fire (EDGEweb ran the rest in the game on 0.1.4: the triangle closes). Pictures on EDGEweb's results page; Sitting 18 on the Current Tests page",
     "since": "2026-12-24",
     "done": "2026-12-29"
    },
    {
     "ref": "FX33",
     "what": "In the game: play the four effects in the Desk folder Sound probe and listen where their sounds come from (4 steps); then start the game with Run Game and hear your own chirp from an effect (2 steps; the chirp is in the game since EDGEdeck's deploy of 2026-12-30; on the Current Tests page)",
     "since": "2026-12-27"
    },
    {
     "ref": "FX32",
     "what": "In the F5 window: Connect an Assistant, then Connect Claude Code and Claude Desktop, and ask Claude Desktop to find blue sparks (3 steps; they write your real settings, Claude Desktop's after a backup; on the Current Tests page)",
     "since": "2026-12-27"
    }
   ],
   "risks": [
    "The game plays an emitter's packed copy: EDGEfx can write the modules' values, checked by bytes; size, hue and how many have been played changed in the game, other changes not",
    "An effect can be aimed and stopped only where the game's own script operation plays it; its handle is lost at once when REDnode calls the effects system directly",
    "NCWE is GPL: only REDbridge's own session reads it, and only plain facts about the game's formats may reach this MIT tool"
   ],
   "checkedBy": "EDGEfx session (Claude), 2026-12-30",
   "currentTests": "https://claude.ai/artifact/Py54CMswwh26En5kER4GpM#edgefx",
   "currentTestCount": {
    "tests": 4,
    "steps": 10,
    "refs": [
     "FX30",
     "FX32",
     "FX33"
    ],
    "counted": "2026-12-28"
   }
  },
  {
   "name": "VATS",
   "code": "VA",
   "ownerSeq": 3,
   "group": "In development",
   "role": "A REDnode mod: body-part targeting with quickhacks or the smart gun while scanning, in slow motion",
   "stage": "early build",
   "version": null,
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-05",
   "commitsSinceTag": 0,
   "sessions": [
    "REDnode, EDGEHack & REDagent"
   ],
   "plan": {
    "name": "Research spikes V1 to V17",
    "source": "REDnode docs/vats.md, VATS docs/design.md",
    "phases": [
     {
      "id": "V1",
      "title": "Parts on screen",
      "status": "done"
     },
     {
      "id": "V2",
      "title": "Parts in the engine (outline)",
      "status": "done"
     },
     {
      "id": "V3",
      "title": "Zoom while scanning",
      "status": "done"
     },
     {
      "id": "V4",
      "title": "The crosshair's part",
      "status": "done"
     },
     {
      "id": "V5",
      "title": "Deep slow motion",
      "status": "done"
     },
     {
      "id": "V6",
      "title": "The smart gun's part",
      "status": "planned"
     },
     {
      "id": "V7",
      "title": "Only VATS quickhacks",
      "status": "planned"
     },
     {
      "id": "V8",
      "title": "Exposure",
      "status": "in progress"
     },
     {
      "id": "V9",
      "title": "Triggers while scanning (round 3)",
      "status": "built, tests pending"
     },
     {
      "id": "V10",
      "title": "Framing",
      "status": "done"
     },
     {
      "id": "V11",
      "title": "One enemy, several parts",
      "status": "planned"
     },
     {
      "id": "V12",
      "title": "Upload icon on a part",
      "status": "planned"
     },
     {
      "id": "V13",
      "title": "A VATS tab in the scanner",
      "status": "built, tests pending"
     },
     {
      "id": "V14",
      "title": "Dismember a part",
      "status": "in progress"
     },
     {
      "id": "V15",
      "title": "The part's line under the enemy's name",
      "status": "built, tests pending"
     },
     {
      "id": "V16",
      "title": "Reactions to VATS's cut",
      "status": "in progress"
     },
     {
      "id": "V17",
      "title": "VATS decides a shot's cut",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "Still research: nothing to install yet, and no release plan"
    ],
    "state": "no release planned",
    "gates": [],
    "gatesBy": "REDnode session (Claude), 2026-12-08"
   },
   "handTests": [
    {
     "name": "Spike test: round 3 (hold RT while scanning)",
     "steps": null,
     "status": "not run",
     "ranBy": null,
     "note": "Holds up nothing: run as a quick try on 2026-11-14 on 0.65.1 (the trigger framed the enemy and lit the part under the crosshair; findings fixed in app 0.4.1 and 0.4.2, docs/vats.md, \"Spike test: round 3\"); V13 to V16 build on it. Built in REDnode 0.65.1 with VATS spike 0.4.0; no recorded result",
     "waits": "nothing"
    },
    {
     "name": "V13 (the VATS tab)",
     "steps": 9,
     "status": "partly run",
     "ranBy": "owner",
     "note": "Needs VATS's scripts deployed again first (r6/scripts/VATS not in the game since the folder's restore after 2026-12-20). Owner item (VA1). First run 2026-11-14 showed crossed headers; the fix has been in the game since 2026-11-14, so the retest only needs running",
     "waits": "owner",
     "ref": "VA1"
    },
    {
     "name": "PartLine: the lit part's line under the enemy's name",
     "steps": 9,
     "status": "not run",
     "ranBy": null,
     "note": "Needs VATS's scripts deployed again first (r6/scripts/VATS not in the game since the folder's restore after 2026-12-20). Owner item (VA1). Already in the game (PartLine.reds and Panel.reds match the repo, compiled with no errors on 2026-12-04); steps in REDnode docs/vats.md, \"V15 test\"",
     "waits": "owner",
     "ref": "VA1"
    },
    {
     "name": "V14 and V15",
     "steps": null,
     "status": "passed",
     "ranBy": "script",
     "note": "Steps 7 to 9 by EDGEweb's run on 2026-12-29 (spike 0.7.1, REDnode 0.106.1): bullets take the chosen part off through the game's hit; V16's cut brings the status effect, the voice and the alerted walk, but not full hostility (TryStartCombatWithTarget needs SetAttitudeTowards(AIA_Hostile) first). REDnode docs/vats.md. Owner item (VA3). The cut works but the enemy does not react",
     "waits": "nothing",
     "ref": "VA3"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "owner",
     "what": "Decide the duration clock, switching enemies, zoom and which parts show",
     "ref": "REDnode docs/vats.md"
    }
   ],
   "ownerActions": [
    {
     "ref": "VA1",
     "what": "Retest V13 and test PartLine in game: first a deploy of VATS's scripts with the game closed (r6/scripts/VATS is no longer in the game since the folder's restore after 2026-12-20), and it needs a controller's right trigger",
     "since": "2026-11-16"
    },
    {
     "ref": "VA2",
     "what": "Decide the open design questions: duration clock, moving between enemies, zoom",
     "since": "2026-11-16"
    },
    {
     "ref": "VA3",
     "what": "Retest V14 with V16's Cut with reactions: REDnode docs/vats.md, \"V14 and V15 test\", step 7 on (does the enemy react to a cut: the status effect, the bark, turning hostile). Holds up VATS's cut. Done by EDGEweb's run on 2026-12-29 (steps 7 to 9, REDnode docs/vats.md)",
     "since": "2026-12-05",
     "done": "2026-12-29"
    }
   ],
   "risks": [
    "One redscript compile error stops every script in the game; it happened on 2026-11-14",
    "Spikes V1 to V12 are checked by the REDnode session; V13 onward is VATS-repo work nobody has confirmed"
   ],
   "checkedBy": "REDnode session (Claude), 2026-12-29 (VA3 done by EDGEweb's run; VA1 needs a deploy of VATS's scripts first). REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session (Claude), 2026-12-05 (EDGEweb's ask: unpassed hand tests sorted into owner items, waits and nothing held up), REDnode session (Claude), 2026-12-04 (V15's test written: 9 steps in REDnode docs/vats.md)"
  },
  {
   "name": "EDGErepo",
   "code": "ER",
   "ownerSeq": 2,
   "group": "Shared",
   "role": "Shared scripts for the Edgemodders tools: today the Nexus Mods release tool, used at the tag v1",
   "stage": "released",
   "version": "v1",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-05",
   "commitsSinceTag": 0,
   "sessions": [],
   "plan": {
    "name": "Phases R1 to R3",
    "source": "REDnode docs/edgerepo.md",
    "phases": [
     {
      "id": "R1",
      "title": "Nexus machinery at tag v1; every repo moved",
      "status": "built, tests pending"
     },
     {
      "id": "R2",
      "title": "Template scaffolding (parked)",
      "status": "planned"
     },
     {
      "id": "R3",
      "title": "kind in nexus.json, a shared extension workflow",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "v1 moved to the field-limit check on 2026-12-05 (EDGErepo #1); nothing gathered for a next move"
    ],
    "state": "nothing gathered",
    "gates": [],
    "gatesBy": "REDnode session (Claude), 2026-12-08"
   },
   "handTests": [
    {
     "name": "Real releases run from the v1 tag",
     "steps": null,
     "status": "partly run",
     "ranBy": null,
     "note": "Waits on ER2, the Nexus hold: each tool's next Nexus release is its test, and none updates Nexus until the owner's account is fixed. REDsave 0.1.1 passed; each tool's next Nexus release is its own test",
     "waits": "other"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "owner",
     "what": "Approve moving v1 to EDGErepo #1's field-limit check (on main: a description over 255 characters stops at check, before any upload)",
     "ref": "EDGErepo #1"
    }
   ],
   "ownerActions": [
    {
     "ref": "ER1",
     "what": "Approve any move of the v1 tag: it reaches every tool's next release",
     "since": "2026-11-16",
     "done": "2026-12-05",
     "outcome": "Moved for #1 (Nexus's field limits checked before any upload): v1 is now 8145a3a"
    },
    {
     "ref": "ER2",
     "what": "Fix your Nexus account, then tell a session the hold is over. Until then no tool's release updates Nexus (your word, 2026-12-05): no uploads, descriptions or changelogs",
     "since": "2026-12-05",
     "done": "2026-12-10",
     "outcome": "The owner said in the REDnode session on 2026-12-10 that the account is fixed, so the hold on Nexus updates is over (relayed by the Hong Kong and EDGEmap session). The same day the owner chose to make no release of Hong Kong, EDGEmap or REDnode until RED4ext, redscript and Codeware support game 2.51"
    }
   ],
   "risks": [
    "Anyone who can move v1 can run code with the organization's Nexus key",
    "A bad tag move breaks every tool's next release"
   ],
   "checkedBy": "REDnode session (Claude), 2026-12-08 (release gates checked against the repos, EDGEweb's ask), REDnode session (Claude), 2026-12-05 (EDGEweb's ask: unpassed hand tests sorted into owner items, waits and nothing held up), REDnode session (Claude), 2026-12-05 (v1 moved to 8145a3a at the owner's word, #1 closed; EDGEwave #15 filed for its Voice file's description)"
  },
  {
   "name": "EDGEweb",
   "code": "WB",
   "ownerSeq": 1,
   "group": "Shared",
   "role": "The website and wiki at edgemodders.ai, and this dashboard",
   "stage": "released",
   "version": "0.1.0",
   "lastTag": "v0.1.0",
   "lastTagDate": "2026-11-12",
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 2506,
   "sessions": [
    "EDGEweb",
    "edgeweb-6c"
   ],
   "plan": {
    "name": "No phased plan: the site follows the tools",
    "source": "CLAUDE.md",
    "phases": []
   },
   "planNote": "No phased plan: the site and wiki follow the tools.",
   "nextRelease": {
    "version": null,
    "needs": [],
    "state": "no release planned",
    "gates": [],
    "gatesBy": "EDGEweb session, 2026-12-08 (the site deploys from main at each push; no tagged release is planned)"
   },
   "handTests": [],
   "ownerSpotTests": [],
   "waitingOn": [
    {
     "who": "owner",
     "what": "Screenshots for the wiki's remaining placeholders",
     "ref": "CLAUDE.md, Screenshot inbox"
    }
   ],
   "ownerActions": [
    {
     "ref": "WB1",
     "what": "Take the five wiki screenshots only you can take: Proton Tools, Check and Paths (on Linux); EDGEanim's window in the game, and a medic waving; REDagent's first start. The Image Dossier says what each must show. EDGEweb takes the rest",
     "since": "2026-11-16"
    }
   ],
   "risks": [
    "No wiki section yet for EDGEfab, EDGEdirector, EDGEmobile or EDGEmods",
    "EDGEweb #6 (a home for the rules the tools share) is open since 2026-11-04"
   ]
  },
  {
   "name": "EDGEfactory",
   "code": "FT",
   "ownerSeq": 32,
   "group": "In development",
   "role": "An AI automation and pipeline builder: a canvas like graph paper where a creator, or an assistant over MCP, wires blocks (text to image, image to views, image to 3D, EDGEfab and EDGEmat steps) into a process from concept to concept art to a game object shown in EDGEfab's Shadow Box. It calls the other EDGE tools rather than replacing them.",
   "stage": "in development",
   "version": "0.29.2",
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-30",
   "commitsSinceTag": 0,
   "sessions": [],
   "checkedBy": "EDGEfactory session (Claude), 2026-12-30 (FT31 passed by EDGEweb's run; F3 done). EDGEfactory session (Claude), 2026-12-29 (0.29.2). EDGEfactory session (Claude), 2026-12-29 (FT32 passed by EDGEweb's run, 0.29.1). EDGEfactory session (Claude), 2026-12-29 (Models in their blocks, 0.29.0, FT32). EDGEfactory session (Claude), 2026-12-29 (FT24 passed). EDGEfactory session (Claude), 2026-12-29 (FT24: step 7 passed by EDGEweb's run, step 6 waits on EDGEfx). EDGEfactory session (Claude), 2026-12-28 (FT26 and FT30 passed by EDGEweb's run). EDGEfactory session (Claude), 2026-12-28 (Image to 3D, 0.28.0, FT31). EDGEfactory session (Claude), 2026-12-28 (FT24: steps 1 to 5 passed, 8 by script). EDGEfactory session (Claude), 2026-12-27 (FT20, FT22, FT23, FT27 and FT28 passed). EDGEfactory session (Claude), 2026-12-27 (Yes or No, 0.27.0, FT30). EDGEfactory session (Claude), 2026-12-27 (FT25 passed). EDGEfactory session (Claude), 2026-12-27 (0.26.1; FT29 decided; the Game block's trial passed, REDbridge#35). EDGEfactory session (Claude), 2026-12-27 (Game, a block with the running game's picture, on the build list; FT29). EDGEfactory session (Claude), 2026-12-27 (Run On, 0.26.0, FT28; FT25's steps 1 to 6 passed). EDGEfactory session (Claude), 2026-12-27 (FT17, FT18, FT19 and FT21 passed; FT20's step 4 failed and put right in 0.25.1; auto-save, 0.25.0, FT27). EDGEfactory session (Claude), 2026-12-27 (Judge, 0.24.0, FT26). EDGEfactory session (Claude), 2026-12-27 (B15 to B17 planned, the owner's ideas). EDGEfactory session (Claude), 2026-12-27 (Connect an Assistant with five more, 0.23.0, FT23). EDGEfactory session (Claude), 2026-12-26 (Variations of an effect, 0.22.0, FT25). EDGEfactory session (Claude), 2026-12-26 (Connect an Assistant, 0.20.0, FT23; EDGEfx's blocks, 0.21.0, FT24). EDGEfactory session (Claude), 2026-12-26 (Run from Here, 0.19.0, FT22). EDGEfactory session (Claude), 2026-12-26 (FT15 and FT16 passed). EDGEfactory session (Claude), 2026-12-26 (Effect pictures, 0.18.0, FT21). EDGEfactory session (Claude), 2026-12-26 (A new pipeline in a group, 0.17.0, FT20). EDGEfactory session (Claude), 2026-12-26 (Open in the theme's yellow, a lost drag fixed, 0.16.3). EDGEfactory session (Claude), 2026-12-26 (Open at the top of a pipeline's page, 0.16.2). EDGEfactory session (Claude), 2026-12-26 (Quick access: a click shows the page, 0.16.1). EDGEfactory session (Claude), 2026-12-26 (Quick access and icons built, 0.16.0, FT19). EDGEfactory session (Claude), 2026-12-26 (Filter built, 0.15.0, FT18). EDGEfactory session (Claude), 2026-12-25 (FT14 passed). EDGEfactory session (Claude), 2026-12-25 (FT14's answer: the tab's yellow line, 0.14.1). EDGEfactory session (Claude), 2026-12-25 (F3a built, 0.14.0, FT17; the plans for F3 and EDGEfx's blocks agreed). EDGEfactory session (Claude), 2026-12-25 (embedded pipelines built, 0.13.0, FT16). EDGEfactory session (Claude), 2026-12-24 (Text to image through Google Gemini built, 0.12.0, FT15). EDGEfactory session (Claude), 2026-12-24 (FT9, FT12 and FT13 passed; 0.11.1 shows that a pipeline is opening, FT14). EDGEfactory session (Claude), 2026-12-24 (0.11.0: a pipeline opened from its block shows that block's results, found by the owner). EDGEfactory session (Claude), 2026-12-24 (0.10.2: the flicker on switching tabs, found by the owner, is gone). EDGEfactory session (Claude), 2026-12-24 (0.10.1: Make Pipeline can replace the blocks with the new one, the owner's yes). EDGEfactory session (Claude), 2026-12-24 (0.10.0: cut, copy and paste of blocks, Make Pipeline and the Desk, the owner's requests; four more steps in FT13). EDGEfactory session (Claude), 2026-12-24 (pipeline blocks run, 0.9.0, hand test FT13; FT10 and FT11 passed). EDGEfactory session (Claude), 2026-12-24 (FT9 run by the owner: 9 of 10 steps passed; the working lines stood still, put right in 0.8.1; a click in a file block chooses its file). EDGEfactory session (Claude), 2026-12-24 (pipelines as blocks, part one, 0.8.0: the block, its drawer and pipeline groups, the owner's request, its plan agreed in chat; its hand test is on the Current Tests page, FT12; running them is next). EDGEfactory session (Claude), 2026-12-24 (Blocks and groups done: FT8 passed, all 9 steps). EDGEfactory session (Claude), 2026-12-24 (0.7.0: a block's page beside the canvas's drawer, the owner's request; FT10 has two more steps). EDGEfactory session (Claude), 2026-12-24 (0.6.1: the Blocks view's book last, the owner's word). EDGEfactory session (Claude), 2026-12-24 (F2 Running done: the owner's hand test FT7 passed, all 11 steps). EDGEfactory session (Claude), 2026-12-24 (a Properties view, a book on each view and tab, a pipeline that fits when opened again, 0.6.0, the owner's requests; its hand test is on the Current Tests page, FT11). EDGEfactory session (Claude), 2026-12-24 (0.5.1: the activity bar icon is a factory, the owner's choice). EDGEfactory session (Claude), 2026-12-24 (the canvas's blocks in a drawer, 0.5.0, the owner's idea to try; its hand test is on the Current Tests page, FT10). EDGEfactory session (Claude), 2026-12-24 (errors on their blocks, Resume, progress and the order of references built, 0.4.0, the owner's request during F2's test; its hand test is on the Current Tests page, FT9). EDGEfactory session (Claude), 2026-12-24 (Blocks and groups built, 0.3.0, the owner's request during F2's test; its hand test is on the Current Tests page, FT8). EDGEfactory session (Claude), 2026-12-23 (F2 Running built, 0.2.0; its hand test is on the Current Tests page, FT7). EDGEfactory session (Claude), 2026-12-23 (F1 Canvas done: the owner's hand test FT6 passed; 0.1.2 answers their two observations; F2 Running next). EDGEfactory session (Claude), 2026-12-23 (F1 Canvas built, 0.1.0; its hand test is on the Current Tests page, FT6). REDnode session (Claude), 2026-12-23 (design draft 1 and its phases agreed by the owner; build plan for F1 and a start-here written; handed to a session of its own, which keeps this entry from now on). REDnode session (Claude), 2026-12-23 (design draft 1 from the owner's description: the canvas, blocks, runner, agents, the pipeline file, phases F1 to F6). REDnode session (Claude), 2026-12-23 (S0: the repo set up at the owner's word, the scaffold checked against EDGEfx, REDcode and EDGEmat, the brand rendered, the design's draft 0)",
   "plan": {
    "name": "The canvas, then running it, then each step of the owner's example",
    "source": "docs/design.md (draft 1, agreed), docs/build-plan.md, docs/index.md",
    "phases": [
     {
      "id": "S0",
      "title": "Repo and scaffold",
      "status": "done"
     },
     {
      "id": "D1",
      "title": "The design's draft 1, from the owner's description",
      "status": "done"
     },
     {
      "id": "F1",
      "title": "Canvas: paper, palette, blocks, wires, settings panel, save and open",
      "status": "done"
     },
     {
      "id": "F2",
      "title": "Running: order, parallel branches, takes, stale, kept results; Text to image",
      "status": "done"
     },
     {
      "id": "B1",
      "title": "Blocks and groups: own groups, a block's properties and page, blocks an assistant makes over MCP",
      "status": "done"
     },
     {
      "id": "B2",
      "title": "Errors on their blocks, Resume, progress, typing in the block, and the order of reference pictures",
      "status": "done"
     },
     {
      "id": "B3",
      "title": "The canvas's blocks in a drawer behind a toolbar at its left edge, groups that fold",
      "status": "done"
     },
     {
      "id": "B4",
      "title": "A Properties view, a docs book on each view and tab, a pipeline that fits when opened again",
      "status": "done"
     },
     {
      "id": "B5",
      "title": "Pipelines as blocks: one pipeline as a block in another, with its loose ends as ports; it runs as part of the outer one; a Pipelines drawer; groups of pipelines",
      "status": "done"
     },
     {
      "id": "B6",
      "title": "Text to image's second service: Google Gemini",
      "status": "done"
     },
     {
      "id": "B7",
      "title": "Embedded pipelines: one only in the pipeline it was made in, with its blocks' results",
      "status": "done"
     },
     {
      "id": "B9",
      "title": "Filter in the Pipelines and Blocks views and in the canvas's drawers",
      "status": "done"
     },
     {
      "id": "B10",
      "title": "Quick access on the canvas's toolbar, and an icon for every block",
      "status": "done"
     },
     {
      "id": "B11",
      "title": "A new pipeline in a group, asked for by name only",
      "status": "done"
     },
     {
      "id": "B12",
      "title": "Run from Here: a block and every one after it, in one run",
      "status": "done"
     },
     {
      "id": "B13",
      "title": "Connect an Assistant by the shared pattern: Claude Code, Codex, Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode",
      "status": "done"
     },
     {
      "id": "B14",
      "title": "Variations of an effect: a design, its motions side by side, one Pick among them",
      "status": "done"
     },
     {
      "id": "F3",
      "title": "Images to a model: Edit image, Image to views, Image to 3D, and a model that turns in its block",
      "status": "done"
     },
     {
      "id": "B8",
      "title": "EDGEfx's blocks: an effect from words or a picture, changed, and played live in the game",
      "status": "done"
     },
     {
      "id": "F4",
      "title": "Into the game: EDGEfab and EDGEmat blocks, Add to project, Shadow Box",
      "status": "planned"
     },
     {
      "id": "B15",
      "title": "Judge: an agent picks the best of several by a prompt",
      "status": "done"
     },
     {
      "id": "B18",
      "title": "Auto-save: a pipeline saves itself a second after each change",
      "status": "done"
     },
     {
      "id": "B19",
      "title": "Run On: a finished block offers to run what comes after it",
      "status": "done"
     },
     {
      "id": "B16",
      "title": "Yes or No: a prompt's answer sends the flow one way",
      "status": "done"
     },
     {
      "id": "B17",
      "title": "Project's action Pack: several REDcode projects packed into one mod",
      "status": "planned"
     },
     {
      "id": "B20",
      "title": "Game: a live picture of the running game in a block",
      "status": "planned"
     },
     {
      "id": "F5",
      "title": "Agents: a pipeline built, run and picked from over MCP (the server and Connect an Assistant came with B1)",
      "status": "planned"
     },
     {
      "id": "F6",
      "title": "Blocks the other tools describe themselves, run by EDGEfactory",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "Nothing to install yet, and no release plan"
    ],
    "state": "no release planned",
    "gates": [],
    "gatesBy": "REDnode session (Claude), 2026-12-23",
    "byRun": [
     "Judge",
     "Yes or No",
     "Effects in the game, steps 6 to 8",
     "Models in their blocks",
     "Image to 3D"
    ]
   },
   "handTests": [
    {
     "name": "F1 the canvas: the example laid out, wired, set up, saved and opened again (EDGEfactory 0.1.0)",
     "steps": 9,
     "status": "passed",
     "ranBy": "owner",
     "ref": "FT6",
     "note": "Passed by the owner 2026-12-23, all 9 steps. Two observations while testing, both built (0.1.1 Expand All and Collapse All on the Blocks view, 0.1.2 pipelines outside the open folder listed). docs/testing.md, F1 Canvas"
    },
    {
     "name": "F2 running: two real pictures, a pick, Upscale, results kept, and the blocks' EDGE look (EDGEfactory 0.2.0)",
     "steps": 11,
     "status": "passed",
     "ref": "FT7",
     "note": "Passed by the owner 2026-12-24, all 11 steps, with the first real calls to OpenAI. docs/testing.md, F2 Running"
    },
    {
     "name": "Blocks and groups: a group filled by dragging, groups on and off, properties, and a block made and changed by an assistant (EDGEfactory 0.3.0)",
     "steps": 9,
     "status": "passed",
     "ref": "FT8",
     "note": "Passed by the owner 2026-12-24, all 9 steps, with Claude Code making and changing a block. docs/testing.md, Blocks and groups"
    },
    {
     "name": "Errors, progress and references: an error found, cleared and put right, Resume, and two references put in order (EDGEfactory 0.4.0)",
     "steps": 12,
     "status": "passed",
     "ref": "FT9",
     "note": "Passed by the owner 2026-12-24, all 12 steps. docs/testing.md"
    },
    {
     "name": "The drawer of blocks: slide it, fold groups, Expand All and Collapse All, drag a block out, kept as left and a block's page beside it (EDGEfactory 0.7.0)",
     "steps": 9,
     "status": "passed",
     "ref": "FT10",
     "note": "Passed by the owner 2026-12-24, all 9 steps. docs/testing.md"
    },
    {
     "name": "Properties view, books and the fit view: a block chosen shows its properties, each book opens its page, a pipeline opened again fits, a red title bar on an error (EDGEfactory 0.6.0)",
     "steps": 6,
     "status": "passed",
     "ref": "FT11",
     "note": "Passed by the owner 2026-12-24, all 6 steps. docs/testing.md"
    },
    {
     "name": "Pipelines as blocks: the Pipelines drawer, a pipeline dropped as one block with its loose ends as ports, a change giving new ports, a double-click opening it, groups of pipelines (EDGEfactory 0.8.0)",
     "steps": 8,
     "status": "passed",
     "ref": "FT12",
     "note": "Passed by the owner 2026-12-24, all 8 steps. docs/testing.md"
    },
    {
     "name": "Running a pipeline block: its cost question, a Pick in it chosen on the block, its results, a change and an error inside; cut, copy, paste and Make Pipeline (EDGEfactory 0.11.0)",
     "steps": 14,
     "status": "passed",
     "ref": "FT13",
     "note": "Passed by the owner 2026-12-24, all 14 steps. docs/testing.md"
    },
    {
     "name": "Opening a pipeline: a line, and a message after a second, while the first canvas of a window opens (EDGEfactory 0.11.1)",
     "steps": 3,
     "status": "passed",
     "ref": "FT14",
     "note": "Step 1 by script. Steps 2 and 3, the owner in EDGEweb's chat 2026-12-25, to \"is the yellow line easy to see, and does it come up fast enough?\": \"Yes\" (0.14.1). docs/testing.md, Opening a pipeline"
    },
    {
     "name": "Google Gemini: Text to image through it, its own settings, two references in order, OpenAI's results still good (EDGEfactory 0.12.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-26: all 5 steps passed on the Current Tests page, the first real calls to Google. docs/testing.md"
    },
    {
     "name": "Embedded pipelines: made from blocks with their results, opened in the same tab, changed, renamed, run, undone (EDGEfactory 0.13.0)",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-26: all 8 steps passed on the Current Tests page, making and opening one is as easy as the owner had in mind. docs/testing.md"
    },
    {
     "name": "Pictures for a model: a prop's four views from one picture, changed by words (EDGEfactory 0.14.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-27: all 7 steps, the first real calls passed on the Current Tests page. docs/testing.md"
    },
    {
     "name": "Filter: both side bar views and the canvas's drawers (EDGEfactory 0.15.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-27: all 7 steps passed on the Current Tests page. docs/testing.md"
    },
    {
     "name": "Quick access and icons: blocks and pipelines kept on the canvas's toolbar (EDGEfactory 0.16.3)",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-27: all 8 steps passed on the Current Tests page. docs/testing.md"
    },
    {
     "name": "New pipeline in a group, and new ones listed at once (EDGEfactory 0.17.0)",
     "steps": 4,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT20",
     "note": "Passed by the owner, 2026-12-27, on the Current Tests page. docs/testing.md, New pipeline in a group"
    },
    {
     "name": "Effect pictures, from words, played in the block (EDGEfactory 0.18.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "note": "The owner, 2026-12-27: all 5 steps, the first real calls passed on the Current Tests page. docs/testing.md"
    },
    {
     "name": "Run from Here: a block and every one after it (EDGEfactory 0.19.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT22",
     "note": "Passed by the owner, 2026-12-27, on the Current Tests page. docs/testing.md, Run from Here"
    },
    {
     "name": "Connect an Assistant (EDGEfactory 0.23.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT23",
     "note": "Passed by the owner, 2026-12-27, on the Current Tests page. docs/testing.md, Connect an Assistant"
    },
    {
     "name": "Effects in the game: EDGEfx's Effect, Change effect and Play in the game (EDGEfactory 0.21.0)",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT24",
     "note": "Passed, all 8 steps: 1 to 5 by the owner on 2026-12-27, 6 to 8 by EDGEweb's run on 2026-12-28 and 29 (6 on EDGEfx f911039). docs/testing.md, Effects in the game"
    },
    {
     "name": "Variations of an effect: Effect design, Animate effect and a Pick among several blocks (EDGEfactory 0.22.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT25",
     "note": "Passed by the owner, 2026-12-27: all 7 steps, with real calls and step 7 in the running game. docs/testing.md, Variations of an effect"
    },
    {
     "name": "Judge: a model chooses the best of several by a prompt (EDGEfactory 0.24.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT26",
     "note": "Passed by EDGEweb's run, 2026-12-28, on EDGEfactory 0.28.0: all 7 steps, with the first real calls, about $0.16. docs/testing.md"
    },
    {
     "name": "Auto-save: a pipeline saves itself a second after each change (EDGEfactory 0.25.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT27",
     "note": "Passed by the owner, 2026-12-27, on the Current Tests page. docs/testing.md, Auto-save"
    },
    {
     "name": "Run On: a finished block offers to run what comes after it (EDGEfactory 0.26.0)",
     "steps": 5,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT28",
     "note": "Passed by the owner, 2026-12-27, on the Current Tests page. docs/testing.md, Run On"
    },
    {
     "name": "Yes or No: a model's answer sends the flow one way or the other (EDGEfactory 0.27.0)",
     "steps": 8,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT30",
     "note": "Passed by EDGEweb's run, 2026-12-28, on EDGEfactory 0.28.0: all 8 steps, with the first real calls, about $0.05. docs/testing.md"
    },
    {
     "name": "Image to 3D: a model from the four views, through Tripo (EDGEfactory 0.28.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT31",
     "note": "Passed by EDGEweb's run, 2026-12-30, on EDGEfactory 0.29.2 (2417cec), with real calls: all 7 steps, the look from pictures. docs/testing.md, Image to 3D"
    },
    {
     "name": "Models in their blocks: a model turns under the mouse in Model file and Image to 3D (EDGEfactory 0.29.0)",
     "steps": 7,
     "status": "passed",
     "waits": "nothing",
     "ref": "FT32",
     "note": "Passed by EDGEweb's run, 2026-12-29, on EDGEfactory 0.29.0: all 7 steps, the look from pictures. docs/testing.md, Models in their blocks"
    }
   ],
   "ownerSpotTests": [],
   "waitingOn": [
    "The owner's yes to F4's plan, asked in chat"
   ],
   "ownerActions": [
    {
     "ref": "FT1",
     "what": "Upload the GitHub social preview (docs/assets/brand/social.png, Settings > General)",
     "since": "2026-12-23"
    },
    {
     "ref": "FT2",
     "what": "Run Verify publish tokens in EDGEfactory's Actions, to see whether the organisation secrets VSCE_PAT and OVSX_PAT reach the repo (and NEXUS_KEY, needed at the first Nexus release)",
     "since": "2026-12-23"
    },
    {
     "ref": "FT3",
     "what": "Answer the seven questions in EDGEfactory's docs/design.md, draft 0, starting with how EDGEfactory relates to EDGEfab",
     "since": "2026-12-23",
     "done": "2026-12-23",
     "outcome": "Answered: EDGEfactory calls the other tools (the second choice), as a canvas of blocks; written up as the design's draft 1"
    },
    {
     "ref": "FT4",
     "what": "Read EDGEfactory's design draft 1 (docs/design.md) and agree its phases, F1 Canvas first, or say what to change",
     "since": "2026-12-23",
     "done": "2026-12-23",
     "outcome": "Agreed: draft 1 and its phases, F1 Canvas first; EDGEfactory to a session of its own"
    },
    {
     "ref": "FT5",
     "what": "Start a Claude session in ../EDGEfactory for it to build F1: its CLAUDE.md's Start here and docs/build-plan.md hold everything it needs",
     "since": "2026-12-23",
     "done": "2026-12-23",
     "outcome": "Started: the session built F1 the same day"
    },
    {
     "ref": "FT6",
     "what": "Run EDGEfactory's F1 hand test, the canvas (EDGEfactory 0.1.0): 9 steps in VS Code, the last a Look; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-23",
     "done": "2026-12-23",
     "outcome": "Passed, all 9 steps"
    },
    {
     "ref": "FT7",
     "what": "Run EDGEfactory's F2 hand test, running a pipeline (EDGEfactory 0.2.0): 11 steps in VS Code, the last a Look, about $0.20 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-23",
     "done": "2026-12-24",
     "outcome": "Passed, all 11 steps"
    },
    {
     "ref": "FT8",
     "what": "Run EDGEfactory's Blocks and groups hand test (EDGEfactory 0.3.0), after FT7: 9 steps in VS Code, the last a Look, with a Claude Code session for two of them; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 9 steps"
    },
    {
     "ref": "FT9",
     "what": "Run the 3 steps left of EDGEfactory's Errors, progress and references hand test (EDGEfactory 0.8.1): the moving lines, and a click that chooses a file; on the Current Tests page",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 12 steps"
    },
    {
     "ref": "FT10",
     "what": "Run EDGEfactory's drawer of blocks hand test (EDGEfactory 0.7.0): 9 steps in VS Code, the last a Look, whether to keep the drawer; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 9 steps; the drawer stays"
    },
    {
     "ref": "FT11",
     "what": "Run EDGEfactory's Properties view, books and the fit view hand test (EDGEfactory 0.6.0): 6 steps in VS Code; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 6 steps"
    },
    {
     "ref": "FT12",
     "what": "Run EDGEfactory's Pipelines as blocks hand test (EDGEfactory 0.8.0): 8 steps in VS Code, the last a Look; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 8 steps"
    },
    {
     "ref": "FT13",
     "what": "Run EDGEfactory's Running a pipeline block hand test (EDGEfactory 0.11.0), after FT12: 14 steps in VS Code, about $0.20 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-24",
     "outcome": "Passed, all 14 steps"
    },
    {
     "ref": "FT14",
     "what": "Look at a pipeline opening in a new window (EDGEfactory 0.14.1): is the yellow moving line plain to see (step 2), and does it come up fast enough (step 3)? On the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-25",
     "outcome": "Passed: \"Yes\" to whether the yellow line is easy to see and it comes up fast enough. The line was the owner's answer to the first look, added in 0.14.1"
    },
    {
     "ref": "FT15",
     "what": "Run EDGEfactory's Google Gemini hand test (EDGEfactory 0.12.0): 5 steps in VS Code, about $0.15 of Google credit, with a Gemini key whose project has billing on; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-24",
     "done": "2026-12-26",
     "outcome": "Passed, all 5 steps: the first real calls to Google"
    },
    {
     "ref": "FT16",
     "what": "Run EDGEfactory's Embedded pipelines hand test (EDGEfactory 0.13.0): 8 steps in VS Code, free with a pipeline that has run; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-25",
     "done": "2026-12-26",
     "outcome": "Passed, all 8 steps: making and opening one is as easy as the owner had in mind"
    },
    {
     "ref": "FT17",
     "what": "Run EDGEfactory's Pictures for a model hand test (EDGEfactory 0.14.0): 7 steps in VS Code, about $0.26 of OpenAI credit and $0.05 of Google's if you try that too; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-25",
     "done": "2026-12-27",
     "outcome": "Passed, all 7 steps, the first real calls"
    },
    {
     "ref": "FT18",
     "what": "Run EDGEfactory's Filter hand test (EDGEfactory 0.15.0): 7 short steps in VS Code, free; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed, all 7 steps"
    },
    {
     "ref": "FT19",
     "what": "Run EDGEfactory's Quick access hand test (EDGEfactory 0.16.3): 8 short steps in VS Code, free; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed, all 8 steps"
    },
    {
     "ref": "FT20",
     "what": "Run step 4 of EDGEfactory's New pipeline in a group hand test again (EDGEfactory 0.25.1): 1 step in VS Code; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed"
    },
    {
     "ref": "FT21",
     "what": "Run EDGEfactory's Effect pictures hand test (EDGEfactory 0.18.0): 5 steps, about $0.11 to $0.22 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed, all 5 steps, the first real calls"
    },
    {
     "ref": "FT22",
     "what": "Run EDGEfactory's Run from Here hand test (EDGEfactory 0.19.0): 5 short steps in VS Code, about $0.11 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed"
    },
    {
     "ref": "FT23",
     "what": "Run EDGEfactory's Connect an Assistant hand test (EDGEfactory 0.23.0): 5 short steps in VS Code and in one of the other apps, free; it adds EDGEfactory to the settings files of the apps you pick; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed"
    },
    {
     "ref": "FT24",
     "what": "Run steps 6 and 7 of EDGEfactory's Effects in the game hand test (EDGEfactory 0.21.0), free: they need the running game and EDGEfx from its folder (Run EDGEfactory with EDGEfx in Run and Debug); on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-29",
     "outcome": "Passed: steps 1 to 5 by the owner, 6 to 8 by EDGEweb's run"
    },
    {
     "ref": "FT25",
     "what": "Run step 7 of EDGEfactory's Variations of an effect hand test: it needs the running game and EDGEfx from its folder (Run EDGEfactory with EDGEfx in Run and Debug); on the Current Tests page and in docs/testing.md",
     "since": "2026-12-26",
     "done": "2026-12-27",
     "outcome": "Passed, all 7 steps, the last in the running game"
    },
    {
     "ref": "FT26",
     "what": "Run EDGEfactory's Judge hand test (EDGEfactory 0.24.0): 7 steps in VS Code, about $0.15 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-27",
     "done": "2026-12-28",
     "outcome": "Passed by EDGEweb's run on 0.28.0, all 7 steps, the look by its picture"
    },
    {
     "ref": "FT27",
     "what": "Run EDGEfactory's Auto-save hand test (EDGEfactory 0.25.0): 5 steps in VS Code, free; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-27",
     "done": "2026-12-27",
     "outcome": "Passed"
    },
    {
     "ref": "FT28",
     "what": "Run EDGEfactory's Run On hand test (EDGEfactory 0.26.0): 5 steps in VS Code, about $0.08 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-27",
     "done": "2026-12-27",
     "outcome": "Passed"
    },
    {
     "ref": "FT29",
     "what": "Decide on EDGEfactory's Game block: its place in the order (proposed: after Yes or No), a short trial with the game running, and a request to REDbridge for live pictures of the game's window. docs/build-plan.md, Game: the running game in a block",
     "since": "2026-12-27",
     "done": "2026-12-27",
     "outcome": "Agreed: built after Yes or No, before Image to 3D. The trial with the game running passed (30 pictures a second), and the request is filed as Edgemodders/REDbridge#35"
    },
    {
     "ref": "FT30",
     "what": "Run EDGEfactory's Yes or No hand test (EDGEfactory 0.27.0): 8 steps in VS Code, about $0.07 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-27",
     "done": "2026-12-28",
     "outcome": "Passed by EDGEweb's run on 0.28.0, all 8 steps, the look by its picture"
    },
    {
     "ref": "FT31",
     "what": "Run EDGEfactory's Image to 3D hand test (EDGEfactory 0.28.0): 7 steps in VS Code, 60 Tripo credits and about $0.15 of OpenAI credit; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-28",
     "done": "2026-12-30",
     "outcome": "Passed by EDGEweb's run on 0.29.2, all 7 steps: 60 Tripo credits and about $0.15 of OpenAI"
    },
    {
     "ref": "FT32",
     "what": "Run EDGEfactory's Models in their blocks hand test (EDGEfactory 0.29.0): 7 steps in VS Code, free; on the Current Tests page and in docs/testing.md",
     "since": "2026-12-29",
     "done": "2026-12-29",
     "outcome": "Passed by EDGEweb's run on 0.29.0, all 7 steps, the look from pictures"
    }
   ],
   "risks": [
    "Paid AI services: each run that calls them needs a spend check, and their terms (a free plan's models may not be the creator's to release) must travel with the asset",
    "Providers' APIs change; each remote block needs its own adapter"
   ],
   "currentTests": "https://claude.ai/artifact/Vrjz44hwKdtsrQC4EuqWLJ#edgefactory",
   "currentTestCount": {
    "tests": 0,
    "steps": 0,
    "refs": [],
    "counted": "2026-12-30"
   }
  },
  {
   "name": "EDGEdb",
   "code": "GD",
   "ownerSeq": 6,
   "group": "In development",
   "role": "A read-only database of the shipped game files (2.5 and 2.51): which files reference which, names, TweakDB records, materials, scenes, world sectors and quests. An API on the edgemods.ai server behind the EDGEmods sign-in, and an extension for VS Code and EDGEkit with a graph, a heatmap and MCP tools",
   "stage": "in development",
   "version": null,
   "lastTag": null,
   "lastTagDate": null,
   "lastCommit": "2026-12-28",
   "commitsSinceTag": 0,
   "sessions": [
    "EDGEmods"
   ],
   "checkedBy": "EDGEmods session, 2026-12-28 (DB3 in progress with the owner's yes: the install steps in docs/install-database.md with the server session, which waits for the owner's go in its own session (GD5); the team member's pages on the site built at EDGEdb 9b050fa, 58 automated tests pass on the PC and in GitHub's Tests run; GD4 done), EDGEmods session, 2026-12-24 (DB2 built: EDGEdb 1526399 and EDGEmods bc4c3ad, automated tests pass, including the nginx snippet in a real nginx on the PC and on GitHub; the hand sign-ins wait for DB3 and DB4; GD3 done, GD4 asked; the original carries MIT since b87011f, no longer waited on; DB1 done at dc5b05c: the API built, 36 automated tests pass on the PC and in GitHub's Tests run; GD1 given, GD2 put off by the owner), EDGEweb session (Claude), 2026-12-24, first pass from the repo's CLAUDE.md and docs/design.md and the EDGEmods session's report; the EDGEmods session looks after EDGEdb for now",
   "plan": {
    "name": "The API first, then the sign-in, the server and the extension",
    "source": "docs/design.md (draft 0.2, 2026-12-24; DB1 started with the owner's go, the later slices are proposed)",
    "phases": [
     {
      "id": "S0",
      "title": "Repo, docs site and brand",
      "status": "done"
     },
     {
      "id": "DB1",
      "title": "The API rebuilt and hardened, on a PC with sample data",
      "status": "done"
     },
     {
      "id": "DB2",
      "title": "The sign-in gate through EDGEmods",
      "status": "built, tests pending"
     },
     {
      "id": "DB3",
      "title": "On the server: the database, the service, its read-only login, nginx, and the pages (explorer, graph, heatmap, console)",
      "status": "in progress"
     },
     {
      "id": "DB4",
      "title": "The extension, with Search and Filter",
      "status": "planned"
     },
     {
      "id": "DB5",
      "title": "The graph and heatmap in VS Code, and the MCP tools",
      "status": "planned"
     }
    ]
   },
   "nextRelease": {
    "version": null,
    "needs": [
     "The API (DB1), the sign-in gate (DB2) and the pages on the site are built; the server install (DB3) is under way and the extension is not built. There is no release plan. The site with the database stays private to the owner and the database admin while it is built and tested (the owner, 2026-12-24 and 2026-12-26)"
    ],
    "state": "no release planned",
    "gates": [],
    "gatesBy": "EDGEweb session (Claude), 2026-12-24"
   },
   "handTests": [],
   "ownerSpotTests": [],
   "waitingOn": [
    "The server session starts the install (docs/install-database.md, Parts A to C) once the owner says go in its own session (GD5); its read-only checks passed on 2026-12-28",
    "Signing in from VS Code is tried with the EDGEdb extension (DB4); from a browser, once EDGEdb is on the server (DB3)"
   ],
   "ownerActions": [
    {
     "ref": "GD1",
     "what": "Say go for EDGEdb's first slice, the API rebuilt and hardened on a PC with sample data (docs/design.md, Slices), or say what to change",
     "since": "2026-12-24",
     "done": "2026-12-24"
    },
    {
     "ref": "GD2",
     "what": "Decide what the public may see in EDGEdb before CD PROJEKT RED answers: everything, or only names and links between files, with decoded content for admins (docs/design.md, Open). Put off by the owner, 2026-12-24: the site with the database stays private while it is built and tested, and the specifics go to CD PROJEKT RED when it is time",
     "since": "2026-12-24",
     "done": "2026-12-24"
    },
    {
     "ref": "GD3",
     "what": "Say go for DB2, the sign-in gate: nginx asks EDGEmods who is signed in, and the EDGEmods extension lends EDGEdb a narrow pass with VS Code's consent prompt (docs/design.md, Slices), or say what to change",
     "since": "2026-12-24",
     "done": "2026-12-24"
    },
    {
     "ref": "GD4",
     "what": "Say which EDGEdb slice comes next: DB4, the extension with Search and Filter, built on a PC; or DB3, EDGEdb on the server (its service, a read-only database login, the nginx snippet in edgemods.ai's site), done by the server session with your yes there",
     "since": "2026-12-24",
     "done": "2026-12-28"
    },
    {
     "ref": "GD5",
     "what": "Tell the Lost Realms Server Monitor session, in that session, to go ahead with the EDGEdb install (docs/install-database.md, Parts A to C: the team member's recovery-v1 database, PostgreSQL's contrib package, the edgedb service, the nginx include, EDGEmods updated). It asks for your go there because it adds a service and changes nginx. It also asks whether to make the nightly database dump weekly plus after each load",
     "since": "2026-12-28"
    },
    {
     "ref": "GD6",
     "what": "Send the EDGEmods session, in chat, the sign-in the database admin uses on edgemods.ai, so they can be added to EDGEdb's own allow list (EDGEMODS_EDGEDB_USERS) without being an EDGEmods admin",
     "since": "2026-12-28",
     "done": "2026-12-28"
    }
   ],
   "risks": [
    "Publishing data read from the game's files waits on CD PROJEKT RED's answer",
    "The server has 4 GB of memory for now, and the database is about 30 GB (the owner is moving it to a larger machine, 2026-12-24)"
   ]
  }
 ]
};
