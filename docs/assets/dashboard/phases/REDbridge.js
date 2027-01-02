window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["REDbridge"] = {
 "checkedBy": "REDbridge session (GPL borders), 2027-01-02",
 "phases": {
  "K4a": {
   "summary": "The shared key store in REDbridge. The calls keys.get, set, delete, info and list read and write the AI service keys in `%APPDATA%\\Edgemodders\\keys` with Windows' own encryption, done in .NET, so no VS Code package carries decryption code. It is off unless REDbridge is started with `--keys`. REDcode's Keys view is what uses it.",
   "built": "Released in REDbridge 0.18.0 on 2026-11-21 (`BridgeApi.Keys.cs`). 0.19.0 added Uthana as a named service. REDcode 0.10.16 (released 2026-11-22) ships the Keys view on it and needs REDbridge 0.18.0.",
   "left": [
    "Nothing on REDbridge's side, by the records of both repos: keys-check.mjs passed, and REDcode's hand test Keys (K4b), which drives these calls, passed with the owner on 2026-11-21. The dashboard still says built, tests pending; the records support marking the phase done."
   ],
   "notes": "REDnode's overlay host lends its own REDbridge to mods and in-game assistants with no filter on the calls. That is why the key calls are off unless REDbridge is started with `--keys`, and why REDnode's REDbridge runs without it. A key is never logged.",
   "links": [
    {
     "label": "REDcode's keys design (K4)",
     "url": "https://edgemodders.github.io/REDcode/design/keys.html"
    },
    {
     "label": "REDbridge 0.18.0 release",
     "url": "https://github.com/Edgemodders/REDbridge/releases/tag/v0.18.0"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "keys-check.mjs (K4a)",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about a minute",
     "cost": "nothing",
     "what": "REDbridge's key calls and REDnode's own key library read and write the same files, both ways.",
     "needs": [
      "A REDbridge build (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`; output `src\\REDbridge\\bin\\Release\\net10.0\\REDbridge.exe`)",
      "REDnode checked out beside REDbridge, or `REDNODE_KEYS_MJS` naming its `tools/keys/keys.mjs`"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `node tools/keys-check.mjs <REDbridge.exe>`",
       "expect": "Every check passes (23 in the first run). It works in a scratch key folder with test keys it makes itself, never your own keys"
      }
     ],
     "result": "Passed on 2026-11-20: 23 checks both ways against REDnode's keys.mjs, and the dev PC's own store read the same through both (nothing printed). Passed again on the builds of 0.18.0, 0.19.0, 0.20.0, 0.21.0 and 0.22.0, and on #28's fix.",
     "source": "REDbridge `tools/keys-check.mjs`; results in REDbridge's CLAUDE.md, K4a and each release line"
    },
    {
     "name": "Keys (K4b)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "REDcode's Keys view sets, reads and removes keys through REDbridge's key calls, and asks before another tool reads a key.",
     "needs": [
      "REDbridge 0.18.0 or newer",
      "REDcode with the Keys view (0.10.16 or newer)"
     ],
     "before": "These steps use your real key store, `%APPDATA%\\Edgemodders\\keys`, which REDnode's in-game Keys view shares. Use a test key on a service you do not use, or note which keys are set first.",
     "steps": [
      {
       "n": "1",
       "do": "In the F5 window, **REDcode: Update REDbridge**",
       "expect": "The REDcode output says REDbridge 0.18.0 (or newer)"
      },
      {
       "n": "2",
       "do": "Open the **Keys** view in REDcode's sidebar (below LocKeys)",
       "expect": "Anthropic, Gemini, OpenAI, ElevenLabs and Tripo, each \"not set\", or the last four characters and the tools that read it"
      },
      {
       "n": "3",
       "do": "The pencil on Tripo (or any service you do not use), paste `tsk-test-1234`",
       "expect": "The row shows `…1234 · not used yet`"
      },
      {
       "n": "4",
       "do": "The pencil again, type `not a key`",
       "expect": "The box asks again with REDbridge's reason; Escape leaves the key as it was"
      },
      {
       "n": "5",
       "do": "Command Palette: **Opens Test: Read a Key**",
       "expect": "\"Opens Test wants your Tripo key\". **Allow** shows the key's last four characters, and the row says `used by Opens Test`"
      },
      {
       "n": "6",
       "do": "**Opens Test: Read a Key** again",
       "expect": "No question this time"
      },
      {
       "n": "7",
       "do": "The view's `...` menu: **Forget Tool Permissions for Keys**, then **Opens Test: Read a Key**, and **Don't Allow**",
       "expect": "The question comes back; Don't Allow gives \"no key\", and the next read does not ask again"
      },
      {
       "n": "8",
       "do": "The trash can on Tripo, **Remove**",
       "expect": "The row is back to \"not set\""
      }
     ],
     "result": "Passed with the owner on 2026-11-21, steps 1 to 8 on REDbridge 0.18.0. The optional step 9 (an older REDbridge) was not run; its message was checked against 0.17.0 outside VS Code on 2026-11-20. The follow-up Key status test (S1 to S7) passed on 2026-11-22.",
     "source": "REDcode docs/testing.md, \"Keys (K4b)\""
    }
   ]
  },
  "#22": {
   "summary": "window.* in REDbridge keeps the game's own window docked on a VS Code webview tab, for REDcode's game in an editor tab. It is off unless REDbridge is started with `--windows`, since it moves other programs' windows.",
   "built": "On main since 2026-11-22. REDcode's asks from its 2026-11-23 test were built on 2026-11-25: an inset that keeps the tab's status line free, the hung-window check, the release key while the game does not answer, and the frame put back at undock. Released in REDbridge 0.20.0 on 2026-11-26. 0.22.0 (2026-11-30) adds `window.reclip` and per-monitor DPI on every window call's thread (#26).",
   "left": [
    "REDcode moves its game tab from the interim PowerShell helper (`tools/probes/game-view/helper.ps1` in REDcode) to window.*. As of 2026-12-04 REDcode's `src/gameView.ts` still runs the helper; REDcode's CLAUDE.md lists the move as next after its M2.",
    "REDcode's hand test of the game tab on window.*. Not written yet: REDcode's written test, Run Game in Tab (G2), is for the helper.",
    "Close #22 when that test passes."
   ],
   "waitsOn": [
    "REDcode: the move to window.*, and its hand test"
   ],
   "requests": [
    22
   ],
   "notes": "Not yet tried with the real game in a VS Code webview. The webview is an iframe inside VS Code's page, unlike the stand-in's top-level page (unverified). Other display scalings and VS Code zoom are untried. window-check.mjs fails now and then on the dev PC at \"the webview is found by UI Automation\", with older code too (2026-11-26, 2026-12-03): the machine's fault, cause still open. #26 (window.reclip, DPI per thread) is open beside it and not hand-tested in a real window.",
   "links": [
    {
     "label": "REDbridge #22",
     "url": "https://github.com/Edgemodders/REDbridge/issues/22"
    },
    {
     "label": "REDcode's game view design",
     "url": "https://edgemodders.github.io/REDcode/design/game-view.html"
    },
    {
     "label": "REDbridge 0.20.0 release",
     "url": "https://github.com/Edgemodders/REDbridge/releases/tag/v0.20.0"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "window-check.mjs (#22)",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal, on the desktop",
     "time": "about a minute",
     "cost": "nothing",
     "what": "window.* against two Electron stand-ins: an owner window whose page is titled like a webview, and a framed window standing in for the game.",
     "needs": [
      "A REDbridge build (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`)",
      "Any Electron, such as REDnode's `node_modules/electron/dist/electron.exe`"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `node tools/window-check.mjs <REDbridge.exe> <electron.exe>`",
       "expect": "Two windows show for about 8 seconds and the check presses Ctrl+Alt+Shift+F11 once. Every check passes (37 since 2026-11-30)"
      }
     ],
     "result": "Passed on 2026-11-22 with 24 checks (refused without the flag, find, frame off with the client size kept, owned, centred, follows a moved owner, a moved window put back, hidden and shown, the release key, undock, lost). 31 checks passed on the final 0.20.0 code on 2026-11-25. 37 passed on 2026-11-30 on the prepared 0.22.0 (4210095), including the release key while the stand-in does not answer. It stopped at \"the webview is found by UI Automation\" on 2026-11-26 and 2026-12-03, with older code too: the dev PC's fault, cause open.",
     "source": "REDbridge `tools/window-check.mjs`; results in REDbridge's CLAUDE.md and the comments on #22"
    },
    {
     "name": "window-check.mjs (#22) on the 0.20.0 release",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal, on the desktop",
     "what": "The same check on the released 0.20.0 zip.",
     "result": "EDGEweb's nightly run on 2026-11-26 at 23:51 on the dev PC, with the release zip, from the checkout at 6dc5dce: all passed. A run earlier that day failed at \"the webview is found by UI Automation\" (0.19.0's code too), so the failure comes and goes on that PC.",
     "source": "REDbridge's CLAUDE.md, the 0.20.0 line"
    },
    {
     "name": "REDcode's Run in Tab with the game (#22)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor, with the game",
     "what": "REDcode's game tab docks the real game through window.* instead of the interim helper.",
     "needs": [
      "REDbridge 0.20.0 or newer (0.22.0 for window.reclip), started by REDcode with `--windows`",
      "A REDcode build whose game tab uses window.*. Not built yet"
     ],
     "result": "No steps yet: REDcode has not moved to window.*, and has not written this test. Its test of the helper version passed with the owner: Run Game in Tab steps 1 to 8 on 2026-11-23, retests R1 and R2 and the size selector S1 to S5 on 2026-11-29. Those steps are the likely base for this one.",
     "source": "REDcode docs/testing.md, \"Run Game in Tab (G2, REDcode's side)\" (the helper version)"
    }
   ]
  },
  "#24": {
   "summary": "REDbridge's CR2W calls (cr2w.getNode, getNodes, search and patch) walk into the buffers WolvenKit parses into its own classes, such as a sector's worldInstancedMeshNodeBuffer and WorldTransformsBuffer. REDcode's CR2W editor can then show, search and change what is inside them, instead of getting one opaque value.",
   "built": "On main on 2026-11-25 (f739c72), released in REDbridge 0.20.0 on 2026-11-26.",
   "left": [
    "REDcode raises `redcode.minBridgeVersion` to 0.20.0. It is 0.18.0, and REDcode keeps `src/cr2wValues.ts` as a read-only fallback for an older REDbridge.",
    "Close #24. Its condition, REDcode's use passing, is met in REDcode's own record (A modder's report, R9, the owner, 2026-12-04); REDbridge's records and the dashboard have not caught up yet."
   ],
   "waitsOn": [
    "REDcode: raising its minimum REDbridge"
   ],
   "requests": [
    24
   ],
   "notes": "Limits: a buffer's fields can be replaced or added to, not removed (refused in words); an add or remove on a list WolvenKit rebuilds at each read (`CR2WList`) is not kept. A save with no change rewrites a few header bytes, as before. Search now finds words inside cooked nodes, which made REDcode's 3D search select too much until REDcode fixed it on 2026-11-30.",
   "links": [
    {
     "label": "REDbridge #24",
     "url": "https://github.com/Edgemodders/REDbridge/issues/24"
    },
    {
     "label": "REDbridge 0.20.0 release",
     "url": "https://github.com/Edgemodders/REDbridge/releases/tag/v0.20.0"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Scratch check and probe on #24's build",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about a minute",
     "cost": "nothing",
     "what": "Reads, searches and patches inside the issue's sector buffers, saved and read back.",
     "needs": [
      "Game 2.5 installed (the game need not run)",
      "A REDbridge build (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`)"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `npm run probe -- \"<game folder>\"`",
       "expect": "It exits 0, with its #24 assertions. The 15-case scratch check itself is not in the repo"
      }
     ],
     "result": "Passed on 2026-11-25 on game 2.5: 15 checks on `exterior_-11_11_0_1` (570 InnerNodes and TransformRanges, 2,314 Transforms; `InnerNodes.541.mesh` read and found by search; two patches saved, reopened, read back and undone; an item added to TransformRanges). The probe and REDcode's smoke test passed on the same build, and on 0.20.0's.",
     "source": "REDbridge's CLAUDE.md, #24 and #23; the comment on #24"
    },
    {
     "name": "REDcode's use of #23 and #24 (sector layers, buffer edits)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "what": "The #24 half: REDcode's tree shows a sector's instanced copies inside the buffers in metres, and a copy's place can be changed and saved. The #23 half is on the #23 page.",
     "needs": [
      "REDbridge 0.20.0 or newer (0.21.0 for the hide distances in the same REDcode test)",
      "REDcode main as of 2026-12-04"
     ],
     "before": "F5 with **Run REDcode**. Open `base\\worlds\\03_night_city\\_compiled\\default\\exterior_-6_4_0_2.streamingsector` from Game Assets.",
     "steps": [
      {
       "n": "R1",
       "do": "**Tree**; in the search box type `nodeData.Data.2579`, Enter",
       "expect": "Above the fields: \"26 copies, each with its own place…\". Below them, first: 26 copies → nodes[251] transforms 1541 to 1566, one line a copy, with **open**",
       "done": true
      },
      {
       "n": "R2",
       "do": "**open** on copy 0",
       "expect": "The tree goes to `…Transforms.1541`. The grid shows transform as x, y, z in metres with the four turn numbers, and scale",
       "done": true
      },
      {
       "n": "R3",
       "do": "In the tree open transform, Position, and click `x`",
       "expect": "The row says `-1299.9252 m`. The grid shows metres above Bits",
       "done": true
      },
      {
       "n": "R9",
       "do": "A project's copy of the sector (**Add to Project**), **Tree**, a copy's transform, type a new x in metres, Enter, save, open 3D",
       "expect": "The copy stands at the new place. On a REDbridge older than 0.20.0 the field is read-only",
       "done": true
      }
     ],
     "result": "#24 half: REDcode's test \"A modder's report: copies, metres, proxies\" passed with the owner on 2026-12-04 (R1 to R3, then R4 to R9 after REDcode's fixes); R9 edits inside a WorldTransformsBuffer through #24. EDGEweb ran R1 to R9 by script on 2026-11-29 on REDbridge 0.21.0. #23 half: not run, REDcode does not use #23 yet and has no test for it.",
     "source": "REDcode docs/testing.md, \"A modder's report: copies, metres, proxies\""
    }
   ]
  },
  "#23": {
   "summary": "Sector lists with their variants and node ranges, and the sectors that installed mods (ArchiveXL `.xl` files) or a project add, for REDcode's sector layers.",
   "built": "On main on 2026-11-25 (b069d8f), released in REDbridge 0.20.0 on 2026-11-26: `sector.find { variants: true }`, `sector.nodes { ranges: true }`, and `sector.find { sources: [\"game\", \"mods\", \"project\"] }`; every sector now says its `source`. Item 3 (`sector.reach`) was not built: REDcode's probe found it not needed.",
   "left": [
    "REDcode uses it: variants and ranges for its layers, and mods' and a project's sectors. Its sector overlaps design lists mods' sectors as a later source, and its Bodies plan (B1b) uses the sources. As of 2026-12-04 REDcode's code does not ask for these options.",
    "REDcode's hand test of that use. Not written yet.",
    "REDcode raises its minimum REDbridge to 0.20.0. Then close #23."
   ],
   "waitsOn": [
    "REDcode: using the options, and a test for it"
   ],
   "requests": [
    23
   ],
   "notes": "Unverified: `.xl` files beside REDmod archives (`mods\\<name>\\archives`) are not read, only `archive\\pc\\mod`; `.xl` files ArchiveXL may load from other places; whether ArchiveXL itself reads `.xl` files in subfolders (REDbridge does).",
   "links": [
    {
     "label": "REDbridge #23",
     "url": "https://github.com/Edgemodders/REDbridge/issues/23"
    },
    {
     "label": "REDcode's sector layers design",
     "url": "https://edgemodders.github.io/REDcode/design/sector-layers.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Scratch check and probe on #23's build",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about a minute",
     "cost": "nothing",
     "what": "Variants with their ranges over every sector, and the sectors that installed mods and a project add.",
     "needs": [
      "Game 2.5 installed (the game need not run)",
      "A REDbridge build (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`)"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `npm run probe -- \"<game folder>\"`",
       "expect": "It exits 0, with its #23 assertions (the probe's own baked project gives its four sectors). The 20-case scratch check itself is not in the repo"
      }
     ],
     "result": "Passed on 2026-11-25 on game 2.5: 20 checks; 5,190 sectors with 21,079 variants, all 26,347 sectors listed with variants in 0.2 s; the dev PC's installed EDGEbuilder bake found through its `.xl` in its own archive, with its 3,501 entries. REDcode's smoke test passed on the same build, and the probe on 0.20.0's.",
     "source": "REDbridge's CLAUDE.md, #24 and #23; the comment on #23"
    },
    {
     "name": "REDcode's use of #23 and #24 (sector layers, buffer edits)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "what": "REDcode's sector layers using variants, ranges and mods' sectors (#23), and its tree editing inside buffers (#24).",
     "result": "#23 half: not run. REDcode does not use these options yet, and no REDcode test for them is written, so there are no steps to give. #24 half: passed in REDcode's own test with the owner on 2026-12-04 (see the #24 page).",
     "source": "REDcode docs/testing.md has no test for #23's options yet"
    }
   ]
  },
  "#25": {
   "summary": "sector.nodes reads the copies of occluders from their buffer, gives a box per instanced copy (`instanceBounds`), and says where each box came from (`boundsFrom`), so REDcode's sector overlaps no longer meet false boxes at the world's origin. With it, hide distances per mesh (`hide: { near, far }`), for REDcode's sector view.",
   "built": "Occluder copies, instanceBounds and boundsFrom on main on 2026-11-26 (6dc5dce); hide distances (f3b77e1) built by the REDcode session. Both released in REDbridge 0.21.0 on 2026-11-29; 0.22.0 carries them too.",
   "left": [
    "REDcode uses the copies: it drops its rule that leaves out a box at the origin, and may match copy by copy with instanceBounds later (its overlaps design). As of 2026-12-04 REDcode's overlaps still leave out entry 899 at the origin (its O1 test, step 3).",
    "REDcode's hand test of that use. Not written yet.",
    "REDcode raises `redcode.minBridgeVersion` to 0.21.0 (it is 0.18.0). Then close #25."
   ],
   "waitsOn": [
    "REDcode: using the copies, and a test for it"
   ],
   "requests": [
    25
   ],
   "notes": "Foliage nodes still get one mesh box at their entry: their copies live in the foliage resource, which is not read. An occluder entry placed away from the origin is unverified (the game's are all at the origin). That the game hides by exactly the hide distances is unverified.",
   "links": [
    {
     "label": "REDbridge #25",
     "url": "https://github.com/Edgemodders/REDbridge/issues/25"
    },
    {
     "label": "REDcode's sector overlaps design",
     "url": "https://edgemodders.github.io/REDcode/design/sector-overlaps.html"
    },
    {
     "label": "REDbridge 0.21.0 release",
     "url": "https://github.com/Edgemodders/REDbridge/releases/tag/v0.21.0"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Scratch check and probe on #25's build",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about a minute",
     "cost": "nothing",
     "what": "Occluder copies with their own places and boxes, and no entry of any class boxed at 0, 0, 0.",
     "needs": [
      "Game 2.5 installed (the game need not run)",
      "A REDbridge build (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`)"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `npm run probe -- \"<game folder>\"`",
       "expect": "It exits 0, with its #25 assertions (occluder copies with their own places, boundsFrom on every entry). The 11-case scratch check itself is not in the repo"
      }
     ],
     "result": "Passed on 2026-11-26 on game 2.5: 11 checks; `exterior_-11_11_0_1` entry 899's two copies boxed to within 0.2 mm of their matrices; `exterior_-3_2_0_3`'s 117 occluders gave 300 copies, none boxed at the origin. EDGEweb's nightly run on 2026-11-27 ran the probe and REDcode's smoke test on main 14108ad: both exit 0. Passed again on 0.21.0's build.",
     "source": "REDbridge's CLAUDE.md, #25; the comments on #25"
    },
    {
     "name": "REDcode's use of #25 (sector overlaps)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "what": "REDcode's overlaps use the occluders' copies instead of leaving out boxes at the origin.",
     "result": "No steps yet: REDcode does not use the copies yet, and has not written this test. Its O1 test still expects entry 899 under Left out.",
     "source": "REDcode docs/testing.md has no test for this yet (\"Sector overlaps O1\" shows today's rule)"
    },
    {
     "name": "REDcode's hide distances (A modder's report, R6 and R7)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "what": "The hide distances half of this phase: a proxy mesh says when the game hides it, and Streamed hides it up close.",
     "needs": [
      "REDbridge 0.21.0 or newer"
     ],
     "before": "F5 with **Run REDcode**. Open `base\\worlds\\03_night_city\\_compiled\\default\\exterior_-6_4_0_2.streamingsector` from Game Assets.",
     "steps": [
      {
       "n": "R6",
       "do": "Pick a proxy mesh (By mesh; a `…_mproxy.mesh`, or `plastic_fence_v1.mesh`)",
       "expect": "The line under the view ends \"· hidden closer than <n> m, farther than <n> m\"; its tooltip says what that means"
      },
      {
       "n": "R7",
       "do": "**Streamed** on; fly close to the proxy, then away",
       "expect": "Close, the proxy goes; away, it comes back and the detail meshes near it go beyond their own far distance. Off: everything shows"
      }
     ],
     "result": "Passed with the owner on 2026-12-04 (R4 to R9). EDGEweb ran R6 by script on 2026-11-29 as expected (`diner_v1_toms_sign_mproxy.mesh`: hidden closer than 102 m, farther than 348 m); R7's look was the owner's.",
     "source": "REDcode docs/testing.md, \"A modder's report: copies, metres, proxies\""
    }
   ]
  },
  "#28": {
   "summary": "A very deep game file, the woman's body deformation graph (`woman_base_deformations.animgraph`), could overflow REDbridge's stack while being turned into JSON, killing REDbridge. Now every request runs on a thread of its own with a 256 MB stack, so deep files convert.",
   "built": "Fixed on REDbridge's main on 2026-12-03 (15de384: `BigStackContext` in `src/REDbridge/BigStack.cs`), with the check `tools/deep-json-check.py` (1505ec1). Not released: the last release, 0.22.0 (2026-11-30), does not have it.",
   "left": [
    "A REDbridge release that carries the fix (the owner's go).",
    "REDcode reads `woman_base_deformations.animgraph` on it: REDcode's step RS3.",
    "Close #28."
   ],
   "waitsOn": [
    "The owner: the go for a REDbridge release"
   ],
   "requests": [
    28
   ],
   "notes": "The overflow never came on the first conversion, only after several (7 to 10), so one try proves little either way; the repeated check is the proof. `DOTNET_DefaultStackSize` does not change a thread-pool thread's stack, so it cannot force the overflow: a first version of the check that relied on it was wrong and was corrected on #28. The stack is only reserved, so memory is used only as deep as a call goes.",
   "links": [
    {
     "label": "REDbridge #28",
     "url": "https://github.com/Edgemodders/REDbridge/issues/28"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "deep-json-check.py (#28)",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "a few minutes a run",
     "cost": "nothing",
     "what": "Both body deformation graphs (woman's and man's, about 101 MB of JSON each) converted 10 rounds in a row without an overflow.",
     "needs": [
      "Game 2.5 at `E:\\SteamLibrary\\steamapps\\common\\Cyberpunk 2077` (the script names that folder)",
      "A REDbridge build of main (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`; output `src\\REDbridge\\bin\\Release\\net10.0\\REDbridge.exe`)"
     ],
     "steps": [
      {
       "n": "1",
       "do": "In `e:/Modding/Cyberpunk 2077/REDbridge`, run `python -I tools/deep-json-check.py <REDbridge.exe> <out folder>`",
       "expect": "Exit 0: 20 of 20 conversions came back. A build without the fix fails with `Stack overflow.` read from the bridge's log"
      }
     ],
     "result": "Three runs each on the dev PC on 2026-12-04 by the REDnode session: 0.15.0 overflowed after 8, 10 and 7 conversions; the released 0.21.0 after 8, 9 and 10; main with the fix passed 20 of 20 three times. EDGEweb reran it independently the same day: main 39b2d4b passed 20 of 20 three times; 0.21.0 failed after 7, 8 and 9 conversions, always in round 4 or 5.",
     "source": "REDbridge `tools/deep-json-check.py`; results on #28 and in REDbridge's CLAUDE.md"
    },
    {
     "name": "Probe and keys-check on #28's build",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "what": "The fix changes how every call runs, so the usual checks ran on it.",
     "result": "Passed on 2026-12-03: the probe (34 s) and keys-check.mjs. window-check.mjs stopped at \"the webview is found by UI Automation\" with and without the change: the dev PC's known fault.",
     "source": "The comments on #28"
    },
    {
     "name": "REDcode reads the woman's deformation graph (RS3, #28)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the editor (REDcode)",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "REDcode's animation view reads and caches the woman's deformation graph on a REDbridge with the fix, and nothing stops.",
     "needs": [
      "A REDbridge with #28 fixed: the next release, or a build of main",
      "REDcode main as of 2026-12-03 or newer (it marks a graph whose read stopped REDbridge, and restarts REDbridge)"
     ],
     "before": "After the release: F5 with **Run REDcode**, then **REDcode: Update REDbridge**. Before it: build main (`npm run build` in `e:/Modding/Cyberpunk 2077/REDbridge`), set `redcode.bridgePath` in the F5 window's settings to `src\\REDbridge\\bin\\Release\\net10.0\\REDbridge.exe` there, and run **Restart REDbridge**.",
     "steps": [
      {
       "n": "RS3",
       "do": "Clear the marker and open a clip on `woman_base.rig`. The marker is a file ending `.reading` beside the graph's entry in REDcode's deformation graph cache; the Output channel names it when REDcode skips a graph (\"delete … to try again\"). With no marker there, just open the clip",
       "expect": "The graph is read and cached, and nothing stops. The first time, the body takes about 7 s longer, and the Output channel says the graph was read"
      }
     ],
     "after": "Clear `redcode.bridgePath` if you set it for a build of main.",
     "report": "Whether the woman's body drew with its muscles, and anything the Output channel said about REDbridge stopping.",
     "result": "Not run. REDcode's steps RS1 and RS2 (the overflow seen and handled) could not be observed: in EDGEweb's four tries on 0.21.0 on 2026-12-03 the overflow did not come. One open of the clip cannot prove the fix, since the overflow came only after several conversions; deep-json-check.py is that proof. RS3 shows REDcode reads the graph on the fixed bridge.",
     "source": "REDcode docs/testing.md, \"When REDbridge stops (RS1 to RS3)\""
    }
   ]
  },
  "#26": {
   "summary": "The window.* calls (the game docked on a VS Code tab for REDcode) set per-monitor DPI on each call's thread, log a refused process-wide DPI call, and clip the window again when it changes size (window.reclip).",
   "built": "Released in 0.22.0 (2026-11-30).",
   "requests": [
    26
   ],
   "notes": "Closed on 2026-12-24 after REDcode's Game view ran with the real game (RC50 and RC51, 2026-12-20).",
   "tests": [
    {
     "name": "REDcode's Game view with the real game (RC50, RC51)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game and VS Code",
     "what": "REDcode's Run Game in Tab over window.*, with this fix in, run by the owner on the dev PC on 2026-12-20"
    }
   ],
   "updated": "2026-12-30"
  },
  "#29": {
   "summary": "Importing a .masklist whose layers have three or more sizes: WolvenKit's importer keeps only two sizes, so REDbridge scales the in-between layers up to the largest first.",
   "built": "Released in 0.24.0 (2026-12-14).",
   "requests": [
    29
   ],
   "left": [
    "EDGEmat or EDGEfab imports a mask with three or more layer sizes through 0.24.0 or later; #29 closes then"
   ],
   "waitsOn": [
    "EDGEmat or EDGEfab"
   ],
   "tests": [
    {
     "name": "mask-check.py (#29)",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about 1 minute",
     "cost": "nothing",
     "what": "A masklist of three layer sizes imported and read back: every layer at the largest size, the scaled ones listed",
     "needs": [
      "REDbridge built in Release",
      "Game 2.51 installed (read only)",
      "A scratch output folder of the script's own: never the game folder"
     ],
     "steps": [
      {
       "n": 1,
       "do": "In the REDbridge repo: python -I tools/mask-check.py src/REDbridge/bin/Release/net10.0/REDbridge.exe <a new scratch folder>",
       "expect": "PASS on every line; the script refuses a folder it did not make"
      }
     ]
    }
   ],
   "updated": "2026-12-30"
  },
  "SK": {
   "summary": "sector.build bakes particle systems, effects, projected decals and occluders, and gives a baked light the game's hide distance (9 times its radius) and its light channels.",
   "built": "Released in 0.25.0 (2026-12-22).",
   "left": [],
   "refs": [
    "RB5"
   ],
   "notes": "Seen in the game on 2026-12-15: a particle, an effect and a decal. An occluder draws nothing, so it cannot be seen.",
   "tests": [
    {
     "name": "RB5 second run: REDbridge Scene Test 2 in the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "RB5",
     "time": "30 to 40 minutes for the whole run",
     "cost": "nothing",
     "what": "REDbridge's world building checked in the game, one place at a time; this phase's steps are listed",
     "needs": [
      "Game 2.51 with RED4ext, ArchiveXL and REDnode 0.106.1 or later",
      "REDbridge Scene Test 2 in EDGEdeck's library (redbridge-scene-test-2), deployed with the game closed",
      "A save near H10 (V's apartment)",
      "The owner at the PC for a REDnode test session; REDbridge's session drives V through MCP"
     ],
     "before": "Deploy redbridge-scene-test-2 with the game closed, start the game, load a save near H10, and allow the REDnode test session REDbridge's session asks for.",
     "steps": [
      {
       "n": 1,
       "do": "In the hall outside V's apartment door, Claude pins the light. Look: is the hall lit red near V's door?",
       "expect": "A red glow at eye height in the middle of the hall",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-30"
  },
  "SC": {
   "summary": "sector.build bakes collision: boxes, spheres and capsules of the game's physics materials, and a box fitted to a mesh or entity that asks for one.",
   "built": "Released in 0.25.0 (2026-12-22).",
   "tests": [
    {
     "name": "sector.build in the game: new objects, collision, copies and edits of the game's own things (hall outside V's apartment, test mod REDbridge Scene Test)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "what": "The collision steps passed on 2026-12-15: V stood on a box of collision, and could not walk through a mesh with a fitted box"
    }
   ],
   "updated": "2026-12-30"
  },
  "SE": {
   "summary": "sector.build changes the game's own world in place through ArchiveXL: an object moved, turned or scaled, given another mesh, look or record, or removed, each checked against its game sector first.",
   "built": "Released in 0.25.0 (2026-12-22).",
   "left": [
    "New appearances and records tried in the game (not in a test yet)"
   ],
   "refs": [
    "RB5"
   ],
   "notes": "Removals of whole entries, single copies and collision actors were seen in the game in EDGEbuilder's R0 (2026-12-22).",
   "tests": [
    {
     "name": "RB5 second run: REDbridge Scene Test 2 in the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "RB5",
     "time": "30 to 40 minutes for the whole run",
     "cost": "nothing",
     "what": "REDbridge's world building checked in the game, one place at a time; this phase's steps are listed",
     "needs": [
      "Game 2.51 with RED4ext, ArchiveXL and REDnode 0.106.1 or later",
      "REDbridge Scene Test 2 in EDGEdeck's library (redbridge-scene-test-2), deployed with the game closed",
      "A save near H10 (V's apartment)",
      "The owner at the PC for a REDnode test session; REDbridge's session drives V through MCP"
     ],
     "before": "Deploy redbridge-scene-test-2 with the game closed, start the game, load a save near H10, and allow the REDnode test session REDbridge's session asks for.",
     "steps": [
      {
       "n": 2,
       "do": "Look at the grey bin by the fence and the CAUTION sign above it (both pinned).",
       "expect": "The bin floats at chest height (moved up 1.5 m) and the sign is three times its old size",
       "done": true
      },
      {
       "n": 3,
       "do": "Look south along the hall, where the barrel and the rubbish bag stood (pinned).",
       "expect": "A cargo crate where the bag was (its resource changed), and no barrel (removed)",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-30"
  },
  "SP": {
   "summary": "sector.build places copies of the game's own things: entities, lights, sound emitters, particles, effects, decals, occluders and meshes.",
   "built": "Released in 0.25.0 (2026-12-22).",
   "tests": [
    {
     "name": "sector.build in the game: new objects, collision, copies and edits of the game's own things (hall outside V's apartment, test mod REDbridge Scene Test)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "what": "The copy steps passed on 2026-12-15: a cooked mesh's part, a destructible's copy and an entity, each where placed"
    }
   ],
   "updated": "2026-12-30"
  },
  "WB": {
   "summary": "Reading the game's Wwise sound banks for EDGEwave: which sounds each event plays, through which containers, and which switch, state or game parameter picks among them.",
   "built": "Released in 0.26.0 on 2026-12-31 (7c73bc2). EDGEwave's A4 step 3 passed in the game on 2026-12-30; #33 closed.",
   "requests": [
    33
   ],
   "left": [],
   "waitsOn": [],
   "notes": "Needs no game: a script covers it. For 17,625 events the sounds reached are exactly those the game's own sfx_container.opusinfo groups under them.",
   "tests": [
    {
     "name": "Probe and cross-checks on the sound bank reader (sound.banks, sound.graph, sound.bankObjects)",
     "status": "passed",
     "ranBy": "script",
     "where": "in a terminal",
     "time": "about 2 minutes",
     "cost": "nothing",
     "what": "REDbridge's probe exercises the method over its real protocol against the installed game, reading the game only",
     "needs": [
      "REDbridge built in Release (npm run build in the REDbridge repo)",
      "Game 2.51 installed (read only)"
     ],
     "steps": [
      {
       "n": 1,
       "do": "In the REDbridge repo: npm run probe -- \"E:\\SteamLibrary\\steamapps\\common\\Cyberpunk 2077\"",
       "expect": "The lines sound.banks (204 banks), sound.graph ui_menu_value_up (media found, an unknown name listed) and the switch containers read, and done in about 100 s"
      }
     ]
    }
   ],
   "updated": "2027-01-01"
  },
  "RC": {
   "summary": "sector.build lays roads and cables: one of the game's bendable road pieces or cable tubes along a curve of world points, bent as the game bends its own, a road with collision boxes along it.",
   "built": "On main (bf64a0a), not released.",
   "left": [],
   "refs": [
    "RB5"
   ],
   "notes": "One of the game's own road pieces and cable pieces laid again through their points comes out with the game's frames (within 0.2 cm and 1 degree); the probe bakes a road and a cable. The second run (2026-12-30): the cable passed; the road's node streamed and was visible with its collision at 79.75, but the game's ground there is higher (80.09), so only its edge showed. The third run (2026-12-30, Scene Test 3): V stands on the road at y -2768, flat on the paving: passed.",
   "tests": [
    {
     "name": "RB5 second run: REDbridge Scene Test 2 in the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "RB5",
     "time": "30 to 40 minutes for the whole run",
     "cost": "nothing",
     "what": "REDbridge's world building checked in the game, one place at a time; this phase's steps are listed",
     "needs": [
      "Game 2.51 with RED4ext, ArchiveXL and REDnode 0.106.1 or later",
      "REDbridge Scene Test 2 in EDGEdeck's library (redbridge-scene-test-2), deployed with the game closed",
      "A save near H10 (V's apartment)",
      "The owner at the PC for a REDnode test session; REDbridge's session drives V through MCP"
     ],
     "before": "Deploy redbridge-scene-test-2 with the game closed, start the game, load a save near H10, and allow the REDnode test session REDbridge's session asks for.",
     "steps": [
      {
       "n": 4,
       "do": "Claude moves V to Dogtown's plaza at (-1937, -2764, 80). Look across the plaza.",
       "expect": "An asphalt road 45 m long across it, along y = -2778, that V can stand on",
       "done": true
      },
      {
       "n": 5,
       "do": "Look up over the plaza, along y = -2786.",
       "expect": "A cable hung between two points 87 m high, sagging to 84.5 m in the middle",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-30"
  },
  "TL": {
   "summary": "Traffic lanes: reading the game's lanes, and writing its traffic files with new lanes linked into the game's own, for EDGEmap and EDGEbuilder.",
   "built": "On main (76312c7), not released.",
   "left": [
    "EDGEdeck's merge of every mod's lanes at deploy (EDGEdeck #23)"
   ],
   "refs": [
    "RB5"
   ],
   "notes": "With no new lanes the four traffic files come out byte for byte the game's. Whether the game's traffic finds lanes far from its own is unverified. The second run (2026-12-30): cars took the new lane (a pickup and a van on its line), but its 3.5 m swing ran over the kerb and a railing, where the pickup stopped. The third run (2026-12-30, Scene Test 3): with a 1.5 m swing inside the lane no car stopped or queued, one seen back on the old lane past its end: passed (the swing itself not measured that run).",
   "tests": [
    {
     "name": "RB5 second run: REDbridge Scene Test 2 in the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "RB5",
     "time": "30 to 40 minutes for the whole run",
     "cost": "nothing",
     "what": "REDbridge's world building checked in the game, one place at a time; this phase's steps are listed",
     "needs": [
      "Game 2.51 with RED4ext, ArchiveXL and REDnode 0.106.1 or later",
      "REDbridge Scene Test 2 in EDGEdeck's library (redbridge-scene-test-2), deployed with the game closed",
      "A save near H10 (V's apartment)",
      "The owner at the PC for a REDnode test session; REDbridge's session drives V through MCP"
     ],
     "before": "Deploy redbridge-scene-test-2 with the game closed, start the game, load a save near H10, and allow the REDnode test session REDbridge's session asks for.",
     "steps": [
      {
       "n": 7,
       "do": "Claude moves V to the street below H10, looking north along lane #6774, and waits up to 3 minutes.",
       "expect": "A northbound car swings about 3.5 m east and back, along the new lane",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-30",
   "waitsOn": [
    "EDGEdeck #23"
   ]
  },
  "TS": {
   "summary": "Terrain for EDGEmap and EDGEworld (#34): a ground shaped outside the game, baked so V and cars stand on it, then drawn and seen from far.",
   "built": "Step 1, collision, on main (bd85af9), seen in the game (RB5). Step 2, the surface, on main (0c4a1d8), checked offline; not yet seen in the game.",
   "requests": [
    34
   ],
   "left": [
    "Step 3: the far stand-in",
    "Later: the ground under roads, and plants",
    "Step 2's look in the game (the textures' orientation, the normal texture's convention)"
   ],
   "refs": [
    "RB5"
   ],
   "notes": "One of the game's own terrain cells baked again from a PNG comes back within 1 mm.",
   "tests": [
    {
     "name": "RB5 second run: REDbridge Scene Test 2 in the game",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "RB5",
     "time": "30 to 40 minutes for the whole run",
     "cost": "nothing",
     "what": "REDbridge's world building checked in the game, one place at a time; this phase's steps are listed",
     "needs": [
      "Game 2.51 with RED4ext, ArchiveXL and REDnode 0.106.1 or later",
      "REDbridge Scene Test 2 in EDGEdeck's library (redbridge-scene-test-2), deployed with the game closed",
      "A save near H10 (V's apartment)",
      "The owner at the PC for a REDnode test session; REDbridge's session drives V through MCP"
     ],
     "before": "Deploy redbridge-scene-test-2 with the game closed, start the game, load a save near H10, and allow the REDnode test session REDbridge's session asks for.",
     "steps": [
      {
       "n": 6,
       "do": "Walk V north from (-1923, -2752) into the pinned ramp (x -1935 to -1911, y -2750 to -2726).",
       "expect": "V walks up into the air, rising about 6 m over 24 m: the terrain collision holds V though nothing is drawn",
       "done": true
      }
     ]
    },
    {
     "name": "surface-check.py and the probe: the terrain surface",
     "status": "passed",
     "ranBy": "script",
     "where": "no game (the game's files read only)",
     "time": "about a minute",
     "cost": "nothing",
     "what": "Meshes on the game's terrain layout, every vertex on the ground, the textures written, the UVs inside them, a 16-layer mask, layer 0 refused",
     "needs": [
      "REDbridge built from main 0c4a1d8 or later",
      "The game installed (read only)"
     ],
     "before": "Build REDbridge (Release).",
     "steps": [
      {
       "n": 1,
       "do": "python -I tools/surface-check.py <REDbridge.exe> \"<game folder>\" <a new scratch folder>",
       "expect": "FAILED: none (or All passed)",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-31"
  },
  "#36": {
   "summary": "A model imported over the game's particle mesh, for EDGEfx's 3D effects: `project.import`'s `layout: \"template\"` gives it the template's whole vertex layout, and every model import warns about a piece with no vertex colour.",
   "built": "On main, not released: `layout: \"template\"` (719e366, f3ca0cc) and the vertex colour warning, `mesh.warnings` (9339633). Both ride in 0.26.0.",
   "requests": [
    36
   ],
   "left": [],
   "notes": "The offline check (10 checks, plus 3 for the warning) and the probe pass against `base\\fx\\meshes\\fx_curved_plane.mesh`. In the game the real cause of EDGEfx's invisible pieces was its GLBs: with no COLOR_0 the import writes the colour stream as zeros, alpha 0, and a particle material draws that transparent. A plain import with a white vertex colour drew too, so the layout is not needed to draw. The burst retest (step 17) crashed with the same fault even with coloured pieces and the layout, while one-emitter effects with the same meshes played: the cause is not known yet: the number of emitters or of different meshes, which EDGEfx's next run (20 emitters on one mesh) tells apart. #36 closed on 2026-12-31 at EDGEfx's word.",
   "tests": [
    {
     "name": "EDGEfx's FX35, steps 10 to 19, in the game",
     "status": "passed",
     "ranBy": "script",
     "where": "in the game",
     "time": "a few minutes a step, during EDGEweb's nightly test session",
     "cost": "nothing",
     "what": "One particle emitter per step, each with a different mesh, to see which draws. EDGEfx's test: its steps and results are EDGEfx's own; listed here as they bear on REDbridge",
     "needs": [
      "Game 2.51 with REDnode 0.107.0",
      "EDGEfx's effects test files",
      "REDbridge from main, 719e366 or later"
     ],
     "before": "EDGEweb's nightly test session with the game running; no deploy.",
     "steps": [
      {
       "n": 10,
       "do": "An emitter draws EDGEfx's piece imported with layout \"template\".",
       "expect": "The piece shows (it did not: its GLB had no vertex colour)",
       "done": true
      },
      {
       "n": 13,
       "do": "An emitter draws fx_curved_plane exported by REDbridge and imported back with layout \"template\".",
       "expect": "It shows",
       "done": true
      },
      {
       "n": 15,
       "do": "An emitter draws EDGEfx's triangle with a white vertex colour.",
       "expect": "It shows",
       "done": true
      },
      {
       "n": 18,
       "do": "An emitter draws the white triangle imported without layout \"template\".",
       "expect": "It shows (it did: the layout is not needed to draw)",
       "done": true
      },
      {
       "n": 19,
       "do": "EDGEfx's effect of 20 emitters that crashed before is run again, with coloured pieces and the layout.",
       "expect": "It crashed again with or without the layout; one-emitter effects with the same meshes played; the cause is not known yet",
       "done": true
      }
     ]
    }
   ],
   "updated": "2026-12-30",
   "waitsOn": []
  },
  "#38": {
   "summary": "A copy of a game entity keeps the part numbers of its instance data, so what the sector says of its parts (a light's strength, a mesh's look, the ad on a screen) still applies in the game.",
   "built": "On main (3b03ffa), not released.",
   "requests": [
    38
   ],
   "left": [
    "REDcode's in-game check: its street stand with an ad, built without putting the numbers back by hand"
   ],
   "notes": "Cause: WolvenKit's copy of the instance data makes new chunks but not the table that gives each its number, so the writer drew new random ones. Scratchpad cruid-check.py fails without the fix and passes with it; the probe compares a copied entity's CruidDict with the game's.",
   "updated": "2027-01-01",
   "waitsOn": [
    "REDcode"
   ],
   "tests": [
    {
     "name": "cruid-check.py and the probe: a copy's part numbers",
     "status": "passed",
     "ranBy": "script",
     "where": "no game (the game's files read only)",
     "time": "about a minute",
     "cost": "nothing",
     "what": "Two entities copied from a game sector keep their CruidDict; the check fails without the fix",
     "needs": [
      "REDbridge built from main 3b03ffa or later",
      "The game installed (read only)"
     ],
     "before": "Build REDbridge (Release).",
     "steps": [
      {
       "n": 1,
       "do": "python -I tools/cruid-check.py <REDbridge.exe> \"<game folder>\" <a new scratch folder>",
       "expect": "FAILED: none (or All passed)",
       "done": true
      }
     ]
    },
    {
     "name": "REDcode's street stand with its ad, in the game",
     "status": "not run",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "REDcode's check of #38 (docs/testing.md, #38)",
     "needs": [
      "REDcode's Ad Editor on REDbridge from main 3b03ffa or later, or 0.27.0",
      "A deploy of REDcode's test project, with the owner's yes"
     ],
     "before": "Build the copy without REDcode putting the part numbers back by hand.",
     "steps": [
      {
       "n": 1,
       "do": "Copy a street stand with REDcode's ad in its instance data through sector.build.",
       "expect": "The copy's CruidDict is the original's",
       "done": false
      },
      {
       "n": 2,
       "do": "Pack, deploy, and look at the copy in the game.",
       "expect": "It shows REDcode's ad, not its template's",
       "done": false
      }
     ]
    }
   ]
  },
  "#37": {
   "summary": "The docked game window: brought in front of VS Code when docked (without taking the focus), and put back where it was, at its size, when let go.",
   "built": "On main (4843039), not released.",
   "requests": [
    37
   ],
   "left": [
    "REDcode's check with the real game, then its two PowerShell calls go"
   ],
   "notes": "window-check.mjs (all pass): a target sent to the bottom comes in front of its owner at dock, is back at its exact place at undock, a given place is kept, a place with no width is refused. When the client size changed while docked, only the top-left corner goes back, kept on a monitor. REDcode saw Size leave 1894x1009 and worked round it in its 2b87bbd.",
   "updated": "2027-01-01",
   "waitsOn": [
    "REDcode"
   ],
   "tests": [
    {
     "name": "window-check.mjs: the docked window in front and back in place",
     "status": "passed",
     "ranBy": "script",
     "where": "the desktop, no game",
     "time": "about 30 seconds",
     "cost": "nothing",
     "what": "window.* against two Electron stand-ins; its windows show for about 10 seconds and it presses two key chords",
     "needs": [
      "REDbridge built from main 4843039 or later",
      "An Electron, such as REDnode's node_modules/electron/dist/electron.exe",
      "Nobody using the desktop meanwhile"
     ],
     "before": "Build REDbridge (Release).",
     "steps": [
      {
       "n": 1,
       "do": "node tools/window-check.mjs <REDbridge.exe> <electron.exe>",
       "expect": "All passed, with 'docking puts the target in front of its owner (#37)' and 'undocking puts the window back where it was before docking (#37)'",
       "done": true
      }
     ]
    },
    {
     "name": "REDcode's Game view with the real game",
     "status": "not run",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "REDcode's check of #37 with the real game (docs/testing.md, #37)",
     "needs": [
      "Game 2.51 in windowed mode",
      "REDcode's Game view on REDbridge from main 4843039 or later, or 0.27.0, with REDcode's own bring-to-front call taken out"
     ],
     "before": "Start the game windowed and click VS Code so the game is behind it; note where the game window is.",
     "steps": [
      {
       "n": 1,
       "do": "Open REDcode's Game view (Run Game in Tab).",
       "expect": "The game shows in the tab at once, not a black tab; VS Code keeps the focus",
       "done": false
      },
      {
       "n": 2,
       "do": "Close the Game view tab (undock).",
       "expect": "The game window goes back to where it was, at its size; restored is 'place and size'",
       "done": false
      },
      {
       "n": 3,
       "do": "Dock again, change the game's resolution, then undock.",
       "expect": "The window goes back to the old top-left corner at its new size, on screen; restored starts with 'place ('",
       "done": false
      }
     ]
    }
   ]
  },
  "WC": {
   "summary": "Live pictures of the game's window for EDGEfactory's Game block, sent as notifications.",
   "built": "On main (d2c2ded, 15f61f6), not released. The build stays plain net10.0: window.capture reaches Windows.Graphics.Capture through the Windows SDK's projection assemblies (8a1c0e6), after a Windows target made REDbridge need the desktop runtime (EDGEspace's finding, 2027-01-02).",
   "requests": [
    35
   ],
   "left": [
    "EDGEfactory's first run with the game: a minimised game, Borderless and Fullscreen, HDR, 3840x2160, the cost at 960 wide and 30 a second"
   ],
   "notes": "Written fresh from EDGEfactory's trial's findings (MIT), without SharpDX: frames copied into a SoftwareBitmap and JPEG-encoded by Windows. Closed never fired (no message pump on the request thread), so a timer watches the window. A minimised stand-in could not be made from a script.",
   "tests": [
    {
     "name": "capture-check.mjs: window.capture against a moving stand-in",
     "status": "passed",
     "ranBy": "script",
     "where": "the desktop, no game",
     "time": "about 20 seconds",
     "cost": "nothing",
     "what": "Pictures at the rate asked, JPEGs no wider than maxWidth, a resize followed, the stop and the window closing; its window shows for about 20 seconds",
     "needs": [
      "REDbridge built from main d2c2ded or later",
      "An Electron, such as REDnode's node_modules/electron/dist/electron.exe"
     ],
     "before": "Build REDbridge (Release).",
     "steps": [
      {
       "n": 1,
       "do": "node tools/capture-check.mjs <REDbridge.exe> <electron.exe>",
       "expect": "All passed",
       "done": true
      }
     ]
    },
    {
     "name": "EDGEfactory's Game block with the game",
     "status": "not run",
     "ranBy": "script",
     "where": "in the game",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "EDGEfactory's check of #35 with the running game",
     "needs": [
      "Game 2.51 running",
      "EDGEfactory's Game block on REDbridge from main d2c2ded or later, or 0.27.0"
     ],
     "before": "Start the game; open EDGEfactory's Game block.",
     "steps": [
      {
       "n": 1,
       "do": "Start window.capture on the game at 960 wide, 30 a second.",
       "expect": "Pictures of the game come, about 30 a second, with no cursor and no yellow border",
       "done": false
      },
      {
       "n": 2,
       "do": "Minimise the game, then bring it back.",
       "expect": "What Windows gives while minimised is noted; pictures come again after",
       "done": false
      },
      {
       "n": 3,
       "do": "Switch the game between Windowed, Borderless and Fullscreen.",
       "expect": "Pictures follow each mode, or the capture ends with a reason",
       "done": false
      }
     ]
    }
   ],
   "waitsOn": [
    "EDGEfactory"
   ],
   "updated": "2027-01-02"
  }
 }
};
