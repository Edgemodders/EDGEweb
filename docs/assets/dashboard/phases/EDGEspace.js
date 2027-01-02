window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEspace"] = {
 "checkedBy": "EDGEspace session (Claude), 2027-01-01",
 "phases": {
  "S0": {
   "summary": "The repo itself: the extension's frame, the docs site, the checks that run on every push, and the brand pictures.",
   "built": "Done on 2026-12-13, on main. Nothing is released.",
   "links": [
    {
     "label": "Docs",
     "url": "https://edgemodders.github.io/EDGEspace/"
    }
   ]
  },
  "SP": {
   "summary": "The tries in the game that the tool rests on: does a cloud of our own points show, can V sit in a netrunner chair, can V be taken to a landscape of our own and back.",
   "built": "Run in the game many times from 2026-12-13 to 2026-12-29, and passed. The files are in the repo's spike folder; none of it is meant for players.",
   "links": [
    {
     "label": "What it found",
     "url": "https://edgemodders.github.io/EDGEspace/design.html"
    },
    {
     "label": "The spike's files",
     "url": "https://github.com/Edgemodders/EDGEspace/tree/main/spike"
    }
   ]
  },
  "E1": {
   "summary": "The level editor: a VS Code extension where you build a cyberspace level. You start with an empty plane, add 3D models, and they show as glowing clouds of points, with a sky and a sun you set yourself.",
   "built": "Built on 2026-12-13 in EDGEspace 0.1.0, on main. Not released: there is nothing to install yet, so the test runs from the repo with F5.",
   "links": [
    {
     "label": "The tests in EDGEspace's repo",
     "url": "https://edgemodders.github.io/EDGEspace/testing.html"
    },
    {
     "label": "Design",
     "url": "https://edgemodders.github.io/EDGEspace/design.html"
    }
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "E8: the Blackwall's glyphs (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ref": "ES27",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "A level's Blackwall is set to glyphs that scramble, and the editor shows them moving.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done"
     ],
     "before": "Get the repo https://github.com/Edgemodders/EDGEspace (clone it, or pull if you have it). In its folder run `npm install`, then `npm run build`. Open the folder in VS Code and press F5 (**Run EDGEspace**): a second VS Code window opens, and every step happens there. The test models are in the repo's `test/fixtures/models`. Use the REDnode HUD colour theme if you take pictures.",
     "steps": [
      {
       "n": "1",
       "do": "In the Desk view, click **New Level** and make `Glyph Edge`. In the Level view, click **Boundary**, and set **Its look** to `Columns of glyphs that scramble`.",
       "expect": "The row in the Level view says `Blackwall, glyphs`, and the status strip says 0 points: this wall has none."
      },
      {
       "n": "2",
       "do": "Go near one edge from inside, so the wall fills the view.",
       "expect": "Look: are there columns of small red glyphs on dark panes, with the sky between the columns?"
      },
      {
       "n": "3",
       "do": "Watch for about 10 seconds without touching anything.",
       "expect": "Look: do single glyphs change, each at its own time, and then stay for a moment?"
      },
      {
       "n": "4",
       "do": "Click **Motion** in the tool bar, so it is off. Click it again.",
       "expect": "Off, the glyphs stand still. On, they go on."
      },
      {
       "n": "5",
       "do": "Go outside the level and look at it over the wall.",
       "expect": "Look: can you see the ground through the near wall, between the glyphs?"
      },
      {
       "n": "6",
       "do": "Switch **Cyberspace look** off, then on again.",
       "expect": "The glyphs show red both ways."
      },
      {
       "n": "7",
       "do": "Press Ctrl+Z, then Ctrl+Y. Save, close the tab and open the level.",
       "expect": "Ctrl+Z gives columns of points, and the status strip counts points again. Ctrl+Y gives the glyphs. They are there when the level opens again."
      },
      {
       "n": "8",
       "do": "Set the ground's size to `300` by `300` (click **Ground** in the Level view), and go near an edge.",
       "expect": "Look: are the glyphs smaller and closer together than in step 2?"
      }
     ],
     "after": "The level `Glyph Edge` can be deleted.",
     "ranBy": "script",
     "result": "Passed by EDGEweb's run on 2027-01-02 (commit 2d3562f), all 8 steps.",
     "source": "EDGEspace docs/testing.md, \"E8\""
    },
    {
     "name": "E7: the Blackwall's two styles (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ref": "ES24",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "A level's Blackwall is set to columns or to rows of dots, and the editor shows what the game will.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done"
     ],
     "before": "Get the repo https://github.com/Edgemodders/EDGEspace (clone it, or pull if you have it). In its folder run `npm install`, then `npm run build`. Open the folder in VS Code and press F5 (**Run EDGEspace**): a second VS Code window opens, and every step happens there. The test models are in the repo's `test/fixtures/models`. Use the REDnode HUD colour theme if you take pictures.",
     "steps": [
      {
       "n": "1",
       "do": "In the Desk view, click **New Level** and make `Two Walls`. In the Level view, click **Boundary**.",
       "expect": "Its row says `Blackwall, columns`, and Properties has **Its look** on `Columns of uneven height`."
      },
      {
       "n": "2",
       "do": "Scroll out, then go near one edge, so the wall fills the view.",
       "expect": "Look: is it red, in columns of squares of uneven height, with a line along its foot and its top?"
      },
      {
       "n": "3",
       "do": "Set **Its look** to `Rows of dots`.",
       "expect": "The wall changes at once, the row in the Level view says `Blackwall, dots`, and the status strip counts twice as many points: 300,000 in place of 150,000."
      },
      {
       "n": "4",
       "do": "Press Ctrl+Z, then Ctrl+Y. Save, close the tab and open the level.",
       "expect": "Columns again, then dots again, and dots after it opens."
      },
      {
       "n": "5",
       "do": "Set **At the ground's edges** to `Nothing`, then back to `Blackwall`.",
       "expect": "The wall goes, **Its look** goes from Properties, and the status strip says 0 points. Then the dots are there again."
      },
      {
       "n": "6",
       "do": "Switch **Cyberspace look** off.",
       "expect": "Look: does the wall still show red?"
      }
     ],
     "ranBy": "script",
     "result": "Passed by EDGEweb's runs on 2027-01-01, all 6 steps."
    },
    {
     "name": "E1: the level editor (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES4",
     "time": "about 40 minutes for all 36 steps",
     "cost": "nothing",
     "what": "A level is made in the editor, with models as points, the look, the handles, markers, a zip line and the boundary, and it saves and opens again. No game is needed.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done",
      "The test models in the repo's `test/fixtures/models`"
     ],
     "before": "Get the repo https://github.com/Edgemodders/EDGEspace (clone it, or pull if you have it). In its folder run `npm install`, then `npm run build`. Open the folder in VS Code and press F5 (**Run EDGEspace**): a second VS Code window opens, and every step happens there. The test models are in the repo's `test/fixtures/models`. Use the REDnode HUD colour theme if you take pictures.",
     "steps": [
      {
       "n": "1",
       "do": "Click the EDGEspace icon in the activity bar.",
       "expect": "The side bar shows six views in this order: Desk, Project, Library, Level, Models, Properties."
      },
      {
       "n": "2",
       "do": "In the Desk view, click **New Level**. Type `Test One` and press Enter.",
       "expect": "A tab named `test_one.edgespace.json` opens with a 3D view: a dark sky, a sun low over the horizon, a grid on the ground, a red wall round the ground's edge, and one yellow marker named Arrival at the middle."
      },
      {
       "n": "3",
       "do": "Look at the ground.",
       "expect": "Look: does the ground read as a sparse grid of thin glowing lines, not as a field of dots?"
      },
      {
       "n": "4",
       "do": "Look at the status strip at the bottom.",
       "expect": "It says `0 points, 0 chunks of 262,144` on the left, and `view` with a distance on the right."
      },
      {
       "n": "5",
       "do": "Drag with the left button, then with the right button, then turn the wheel. Zoom far out until the whole 2 km ground shows.",
       "expect": "Left drag turns the view, right drag slides it, the wheel moves in and out and the `view` distance changes."
      },
      {
       "n": "6",
       "do": "Zoom out and in a few times.",
       "expect": "Look: while you zoom out, do the sky, the sun and the red wall stay whole, with no flicker and nothing cut off?"
      },
      {
       "n": "7",
       "do": "Click **Frame all** in the tool bar.",
       "expect": "The whole ground fills the view, and the Arrival's label sits at its marker."
      },
      {
       "n": "8",
       "do": "In the Models view, click **Add a Model File...** (the plus in the view's title). Pick `box.glb`, `pyramid.glb` and `ring.glb` from the repo's `test/fixtures/models`.",
       "expect": "The Models view lists the three files."
      },
      {
       "n": "9",
       "do": "Zoom in until the Arrival marker is near the middle of the view. In the Models view, click `box.glb`.",
       "expect": "A box of points, about 2 m across, appears at the middle of the view, on the ground. The Level view shows it under Objects, and the status strip's count is above 0."
      },
      {
       "n": "10",
       "do": "With the box selected, press F.",
       "expect": "The view moves to frame the box. Its points are coloured cyan at the foot and magenta at the top."
      },
      {
       "n": "11",
       "do": "In Properties, set **Scale** to `20` and press Enter.",
       "expect": "The box grows to 40 m, with 384,000 points. The status strip shows the box's own count, and Properties shows the same count under **Points**."
      },
      {
       "n": "12",
       "do": "In Properties, set **Points per square metre** to `200`.",
       "expect": "The count shows 1,048,576 points and says it is the most one object gets."
      },
      {
       "n": "13",
       "do": "Watch the editor while the points are made.",
       "expect": "Look: did the editor stay usable (the view still turned), with `Making points...` in the status strip? (It may show only for a moment.)"
      },
      {
       "n": "14",
       "do": "Clear **Points per square metre** (empty the box and press Enter).",
       "expect": "The count drops to the level's density."
      },
      {
       "n": "15",
       "do": "In Properties, set **Shown as** to `Solid`, then to `Points and solid`.",
       "expect": "Solid: the box is a lit solid and its points are gone. Points and solid: both show."
      },
      {
       "n": "16",
       "do": "Press W. Drag the box along the ground and let go.",
       "expect": "A move handle shows on the box, with no up arrow (Snap to ground is on). Properties shows the new position, with Z still 0."
      },
      {
       "n": "17",
       "do": "Press Ctrl+Z, then Ctrl+Y.",
       "expect": "Ctrl+Z puts the box back; Ctrl+Y moves it again. The tab shows the unsaved dot."
      },
      {
       "n": "18",
       "do": "Press E and drag the ring. Then press R and drag a handle.",
       "expect": "E: the box turns about the up axis, as far as you pull, and **Turned, degrees** changes. R: the box changes size evenly, and **Scale** changes."
      },
      {
       "n": "19",
       "do": "Click **Snap to ground** to turn it off. Press W and lift the box. Turn the snap on again and move the box a little.",
       "expect": "With the snap off the handle has an up arrow and the box lifts. With it on again, the box rests on the ground."
      },
      {
       "n": "20",
       "do": "In Properties, set **Motion** to `Spin`. Click **Motion** in the tool bar, then click it again.",
       "expect": "The box turns by itself; the first click stops it, the second starts it again."
      },
      {
       "n": "21",
       "do": "Click **Cyberspace look** to turn it off, then on again.",
       "expect": "Off: the points become flat dots in their own colours, the sky dims, and the ground is grey."
      },
      {
       "n": "22",
       "do": "Compare the look on and off.",
       "expect": "Look: with the look on, do the points glow against the dark, and does the look off show the same level plainly?"
      },
      {
       "n": "23",
       "do": "Click **Add a Marker**, then **Link**.",
       "expect": "A purple ring named Link appears at the middle of the view, with `to no target` on its label. The Level view lists it under Markers."
      },
      {
       "n": "24",
       "do": "In Properties, type `test_one` into **Level id**, and the Arrival's id (shown in the Arrival marker's Properties as `Id: mk_...`) into **Arrival id**.",
       "expect": "The label reads `Link to Test One: Arrival`."
      },
      {
       "n": "25",
       "do": "Click the Arrival marker in the editor, then press Delete.",
       "expect": "A message says a level keeps at least one arrival. The marker stays."
      },
      {
       "n": "26",
       "do": "Click **Add a Zip Line**.",
       "expect": "A green line 200 m long appears from the middle of the view, with a ball at each end and its length on its label. The Level view lists it under Zip lines."
      },
      {
       "n": "27",
       "do": "Click one of its end balls, press W, drag the end onto the top of the box and let go.",
       "expect": "The end sits on the box's top (its Z in Properties is the box's height), and the label's length changed."
      },
      {
       "n": "28",
       "do": "In the Level view, right-click the zip line. Choose **Duplicate**, then **Remove** on the copy.",
       "expect": "**Rename...**, **Duplicate** and **Remove** are in the menu. Duplicate puts a second zip line beside the first; Remove takes it away."
      },
      {
       "n": "29",
       "do": "Click **Boundary** in the Level view. In Properties, set it to `Nothing`, then back to `Blackwall`.",
       "expect": "Nothing: the red wall goes and a thin line marks the ground's edge. Blackwall: the wall is back."
      },
      {
       "n": "30",
       "do": "Look at the Blackwall from near, then from far away.",
       "expect": "Look: is it a tall translucent red wall with a pattern of glowing dots from near, and still a clear red edge from far away?"
      },
      {
       "n": "31",
       "do": "Click **Ground** in the Level view. Set **Size** to `16000` and `16000`. Click **Frame all**.",
       "expect": "The whole 16 km ground shows, and turning the view is as quick as before."
      },
      {
       "n": "32",
       "do": "Set the ground's X size to `20000`.",
       "expect": "A message says the size must be from 10 to 16000, and the size stays."
      },
      {
       "n": "33",
       "do": "Click **Sun**. Change **Bearing** and **Height** (try 0, then -2, then -10). Then untick **Shown**.",
       "expect": "The sun moves round and up. At 0 the upper half of the disc rests on the horizon; at -10 it is gone below it. Unticked: it goes."
      },
      {
       "n": "34",
       "do": "Press Ctrl+S. Close the tab and click `Test One` in the Desk view.",
       "expect": "The unsaved dot goes. The level opens as it was, in the view you left it in."
      },
      {
       "n": "35",
       "do": "Open a second level (New Level, `Test Two`). Switch between the two tabs.",
       "expect": "Both tabs stay open; the Level, Models and Properties views follow the tab in front."
      },
      {
       "n": "36",
       "do": "Right-click `Test One` in the Desk view, **Reveal in File Explorer**, and open its `.edgespace.json` in Notepad. Change `\"format\": 1` to `\"format\": 2` and save. Then put `1` back and save.",
       "expect": "With 2, the editor in VS Code shows a red line saying the file has a fault and the last good version is shown. With 1 again, the line goes."
      }
     ],
     "after": "Keep `Test One` with the box in it: E2 uses it.",
     "report": "Pass or fail by step number, and what you saw where it differed.",
     "result": "Passed by EDGEweb's run by script in EDGEkit on 2026-12-28 (commits 1fe8942 and bc00836): every step as expected. The owner said yes to the looks of steps 3 and 6. Nobody has run it by hand.",
     "source": "EDGEspace docs/testing.md, \"E1\""
    },
    {
     "name": "E5: the opening view, and light and points on a solid (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ref": "ES19",
     "time": "about 5 minutes",
     "cost": "nothing",
     "what": "Whether a level opens near its arrival, and whether a solid has its light from above and whole points on it.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done"
     ],
     "before": "Pull the repo, run `npm install` and `npm run build`, and press F5 (**Run EDGEspace**). No game and no project are needed.",
     "steps": [
      {
       "n": "1",
       "do": "In the Desk view, click **New Level** and make `Close Up`.",
       "expect": "Look: is the arrival's yellow arrow in the middle, with the sun over the horizon? The strip at the bottom says `view 75 m`."
      },
      {
       "n": "2",
       "do": "In the Models view, click **Add a Model File...** and pick `box.glb` from the repo's `test/fixtures/models`. Click `box.glb` in the list once. Do not zoom.",
       "expect": "Look: can the box, 2 m wide, be made out near the arrow?"
      },
      {
       "n": "3",
       "do": "In Properties, set **Shown as** to `Points and solid`. Click in the view and press F.",
       "expect": "Look: are the points whole round dots on every side in view, with the solid between them?"
      },
      {
       "n": "4",
       "do": "Set **Shown as** to `Solid`, and turn the view so that a side away from the sun shows.",
       "expect": "Look: is the box's top brighter than that side?"
      },
      {
       "n": "5",
       "do": "Click **Frame all**.",
       "expect": "Look: does the whole ground show, with its red walls?"
      },
      {
       "n": "6",
       "do": "Save, close the tab and open `Close Up` from the Desk again.",
       "expect": "The view is the one you left, the whole ground."
      }
     ],
     "result": "Run by EDGEweb on 2026-12-31 by script, all 6 steps as expected."
    },
    {
     "name": "E6: the view goes to a model too small to see (0.1.0)",
     "status": "passed",
     "ref": "ES23",
     "time": "about 3 minutes",
     "what": "Whether a model added to a large level can be seen at once.",
     "where": "in the editor",
     "cost": "nothing",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done"
     ],
     "before": "Pull the repo, run `npm install` and `npm run build`, and press F5 (**Run EDGEspace**). No game and no project are needed.",
     "steps": [
      {
       "n": "1",
       "do": "In the Desk view, click **New Level** and make `Small Things`. In the Models view, click **Add a Model File...** and pick `box.glb` from this repo's `test/fixtures/models`.",
       "expect": "`box.glb` is in the Models view's list."
      },
      {
       "n": "2",
       "do": "Click **Frame all**, so the whole ground shows. Click `box.glb` in the list once.",
       "expect": "Look: does the view go to the new box, so that it can be made out?"
      },
      {
       "n": "3",
       "do": "Click `box.glb` once more, without moving the view.",
       "expect": "The second box stands beside the first, and the view stays where it is."
      },
      {
       "n": "4",
       "do": "Click **Frame all** again and press Ctrl+Z twice.",
       "expect": "Both boxes go, and the view stays on the whole ground."
      }
     ],
     "result": "Run by EDGEweb on 2026-12-31 by script, all 4 steps as expected."
    }
   ]
  },
  "E2": {
   "summary": "Where levels are kept: the Desk for your own work, the Project view for the mod you are making, and the EDGE Library for levels you want to use again.",
   "built": "Built on 2026-12-13 in EDGEspace 0.1.0, on main, with E1. Not released.",
   "links": [
    {
     "label": "The tests in EDGEspace's repo",
     "url": "https://edgemodders.github.io/EDGEspace/testing.html"
    },
    {
     "label": "Design",
     "url": "https://edgemodders.github.io/EDGEspace/design.html"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "E2: the Desk, the Project view and the Library (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES4",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "A level goes from the Desk into a scratch project and into the Library, and back. No game is needed.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done",
      "E1's level `Test One` with the box in it",
      "A scratch WolvenKit project and a scratch folder for the Library"
     ],
     "before": "Do E1 first: this test uses its `Test One` level with the box in it, in the same F5 window. Make a scratch WolvenKit project: an empty folder with an empty file named `Scratch.cpmodproj` and an empty folder named `source` inside it. The first Add to Library asks where the EDGE Library goes, unless another EDGE tool has set it: a scratch folder is fine. Steps 15, 17 and 22 move a level's files to the Recycle Bin (only the test's own copies).",
     "steps": [
      {
       "n": "1",
       "do": "With no folder open in the F5 window (and no project open in REDcode, if you have it), look at the Project view.",
       "expect": "It says no WolvenKit project is open."
      },
      {
       "n": "2",
       "do": "Look at the Desk view.",
       "expect": "`Test One` and `Test Two` are listed, the one saved last on top, each with its count of objects."
      },
      {
       "n": "3",
       "do": "Right-click `Test One`.",
       "expect": "**Open**, **Add to Project**, **Duplicate...**, **Add to Library**, **Reveal in File Explorer**, **Copy Path** and **Remove from the Desk...** are there."
      },
      {
       "n": "4",
       "do": "Choose **Duplicate...**; press Enter on the name it offers.",
       "expect": "The box offers `Test One copy`. A new level opens, with the same box in it. Its Level view shows the id `test_one_copy`."
      },
      {
       "n": "5",
       "do": "Choose **Reveal in File Explorer** on the copy.",
       "expect": "Explorer shows `test_one_copy.edgespace.json`, with a `models` folder beside it holding the three GLB files."
      },
      {
       "n": "6",
       "do": "Choose **Add to Project** on `Test One`.",
       "expect": "A message says to open a WolvenKit project first."
      },
      {
       "n": "7",
       "do": "Open the scratch project's folder (File > Open Folder), and click the EDGEspace icon again.",
       "expect": "The Project view's title shows the project's name, and its text says the project has no levels yet."
      },
      {
       "n": "8",
       "do": "In the Desk view, choose **Add to Project** on `Test One`. Open its row in the Project view.",
       "expect": "A message says it is in the project, with its path under `source/raw/edgespace/test_one/`, and that Bake Level on its row there makes its game files. The Project view lists `Test One`, and its row holds the three model files."
      },
      {
       "n": "9",
       "do": "In Explorer, look in the project's `source/raw/edgespace/test_one`.",
       "expect": "It holds `test_one.edgespace.json` and a `models` folder with the three files. Nothing was written under `source/archive`."
      },
      {
       "n": "10",
       "do": "Choose **Add to Project** on `Test One` again, and answer **Replace**.",
       "expect": "A question asks whether to replace the project's copy."
      },
      {
       "n": "11",
       "do": "Click `Test One` in the Project view.",
       "expect": "The project's copy opens in the level editor; its tab's path is the project's."
      },
      {
       "n": "12",
       "do": "In the Desk view, choose **Add to Library** on `Test One`. If asked, pick where the EDGE Library goes. Then pick **New Folder...** and type `Levels/Tests`.",
       "expect": "A message says it is in the EDGE Library, in Levels/Tests, with its models. The Library view shows the folders Levels and Tests, and `Test One` in them with `v1`."
      },
      {
       "n": "13",
       "do": "Open `Test One` from the Desk, move the box, save. Choose **Add to Library** on it again and answer **Replace**.",
       "expect": "A question asks whether to replace the Library's copy. The Library then shows `v2`."
      },
      {
       "n": "14",
       "do": "In the Library view, right-click `Test One`.",
       "expect": "**Open**, **Add to Project**, **Copy to the Desk**, **Reveal in File Explorer**, **Copy Path** and **Remove from Library** are there."
      },
      {
       "n": "15",
       "do": "In the Desk view, choose **Remove from the Desk...** on `Test One` and confirm.",
       "expect": "It leaves the Desk (to the Recycle Bin). The Library's and the project's copies stay."
      },
      {
       "n": "16",
       "do": "In the Library view, choose **Copy to the Desk** on `Test One`.",
       "expect": "It is on the Desk again and opens, with the box where you moved it."
      },
      {
       "n": "17",
       "do": "In the Project view, choose **Remove from Project...** on `Test One` and confirm.",
       "expect": "It leaves the Project view, and its folder is gone from `source/raw/edgespace`."
      },
      {
       "n": "18",
       "do": "In the Library view, choose **Add to Project** on `Test One`. Then open the project's `source/library.json` in a text editor.",
       "expect": "The Project view lists it again. `source/library.json` has an entry with `\"by\": \"edgespace\"` and `\"kind\": \"edgespace\"`."
      },
      {
       "n": "19",
       "do": "Choose **Copy Path** on a row in each of the three views (Desk, Project, Library) and paste each into a text file.",
       "expect": "Each is the full path of that level's `.edgespace.json`."
      },
      {
       "n": "20",
       "do": "Click **Refresh** in the title of each of the three views.",
       "expect": "The lists stay the same."
      },
      {
       "n": "21",
       "do": "Open the Command Palette and type `EDGEspace`.",
       "expect": "It lists New Level..., Open a Level..., Add a Model..., Add a Marker..., Add a Zip Line, Frame All, Add a Model File..., Open the Docs and Open the EDGEspace Wiki."
      },
      {
       "n": "22",
       "do": "In the Library view, choose **Remove from Library** on `Test One` and confirm.",
       "expect": "It leaves the Library. The Desk's and the project's copies stay."
      }
     ],
     "after": "Keep the scratch project for E3. The scratch Library can be deleted.",
     "report": "Pass or fail by step number, and what you saw where it differed.",
     "result": "Passed by EDGEweb's run by script in EDGEkit on 2026-12-28 (commits 1fe8942 and bc00836): every step as expected. Nobody has run it by hand.",
     "source": "EDGEspace docs/testing.md, \"E2\""
    }
   ]
  },
  "B1": {
   "summary": "From the editor into the game: Bake Level turns a level into game files in a mod project, and an app for REDnode takes V into the level and back.",
   "built": "Bake Level and the app are built on main since 2026-12-28 and checked outside the game on real game files. V visited a first level in the game on 2026-12-29, and the test passed. Bake Level takes every object of a level since 2026-12-29, and a level of many objects passed on 2026-12-30. Solid objects are built since 2026-12-30, and passed on 2026-12-31. Objects V can walk on are built and passed in the game on 2026-12-31. The Blackwall is built since 2026-12-31, and since that evening it stops V and the app holds saves back while V is in a level. Both passed in the game on 2027-01-01, and so did a test level of glyphs that scramble. Its second build is next. The same glyphs are the Blackwall's third style in the editor and in Bake Level since that day. Nothing is released.",
   "left": [
    "The glyph wall's second build in the game (B8), and the owner's pick",
    "A way in through a chair or an ice bath, markers that set quest facts, and maps"
   ],
   "links": [
    {
     "label": "The tests in EDGEspace's repo",
     "url": "https://edgemodders.github.io/EDGEspace/testing.html"
    },
    {
     "label": "Design, \"The bake: the first piece\"",
     "url": "https://edgemodders.github.io/EDGEspace/design.html"
    }
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "B8: the glyph wall, see-through between the strokes (EDGEspace for REDnode 0.1.1)",
     "where": "in the game",
     "status": "not run",
     "ref": "ES26",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "Whether the sky shows between a glyph's strokes, whether the wall still shows from afar, and which side looks best.",
     "needs": [
      "REDnode, and EDGEspace for REDnode 0.1.1 (in the dev PC's game)",
      "The second build of the level Glyph Wall (in the dev PC's game since 2027-01-02)"
     ],
     "before": "Load a save, V on a street in Night City, out of any vehicle and out of combat.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10, open **EDGEspace**, and click **Enter** beside `Glyph Wall`.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "2",
       "do": "From the arrival, take a picture of each side.",
       "expect": "Look: does each read as a wall from 400 m? Write if one is fainter than side 4, has holes, or is gone."
      },
      {
       "n": "3",
       "do": "Go to 15 m before side 1. Take a picture.",
       "expect": "Look: does the sky show between the strokes of a glyph?"
      },
      {
       "n": "4",
       "do": "The same at side 2.",
       "expect": "Look: are its strokes cleaner or more ragged than side 1's?"
      },
      {
       "n": "5",
       "do": "The same at side 3.",
       "expect": "As at side 1, with glyphs everywhere."
      },
      {
       "n": "6",
       "do": "The same at side 4.",
       "expect": "Here each glyph stands on a dark pane."
      },
      {
       "n": "7",
       "do": "At sides 1 and 4, film about 10 seconds.",
       "expect": "Look: do the glyphs scramble, and is there any fine red line along a pane's edge?"
      },
      {
       "n": "8",
       "do": "Walk from side 1 back to the arrival, looking at it.",
       "expect": "Look: does it flicker, or do its glyphs come and go on the way?"
      },
      {
       "n": "9",
       "do": "Look: which side looks best, near and from 400 m?",
       "expect": "Name a side, and what you would change: brightness, pace, distance between columns."
      },
      {
       "n": "10",
       "do": "Click **Leave**.",
       "expect": "V stands on the street."
      }
     ]
    },
    {
     "name": "B7: a Blackwall whose glyphs scramble (EDGEspace for REDnode 0.1.1)",
     "where": "in the game",
     "status": "passed",
     "ref": "ES25",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "Whether small glyphs along the wall change by themselves and settle again, which of three ways looks best, and whether a point can carry a picture.",
     "needs": [
      "REDnode, and EDGEspace for REDnode 0.1.1 (in the dev PC's game)",
      "The level Glyph Wall (in the dev PC's game since 2027-01-01)"
     ],
     "before": "Load a save, V on a street in Night City, out of any vehicle and out of combat.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10, open **EDGEspace**, and click **Enter** beside `Glyph Wall`.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "2",
       "do": "Look at side 1, ahead, from the arrival. Take a picture.",
       "expect": "Look: does it read as a wall from 400 m?"
      },
      {
       "n": "3",
       "do": "Go to 15 m before side 1. Take three pictures, half a second apart.",
       "expect": "Look: do single glyphs change, each at its own time, and then stay for a moment? Write if all change at once, if none does, or if what shows is no glyph at all."
      },
      {
       "n": "4",
       "do": "The same at side 2, on V's right.",
       "expect": "Look: does the sky show between the strokes of a glyph, or does each stand on a black pane?"
      },
      {
       "n": "5",
       "do": "The same at side 3, behind.",
       "expect": "As at side 1, with glyphs everywhere."
      },
      {
       "n": "6",
       "do": "At side 4, on V's left, take a picture from 5 m.",
       "expect": "Look: does each point show an F, or is it a plain square? Write which way up it is."
      },
      {
       "n": "7",
       "do": "Look: which of sides 1 to 3 looks best, near and from 400 m?",
       "expect": "Too bright, too dark, too fast, too slow?"
      },
      {
       "n": "8",
       "do": "Walk into each side.",
       "expect": "V is stopped there."
      },
      {
       "n": "9",
       "do": "Click **Leave**.",
       "expect": "V stands on the street."
      }
     ],
     "ranBy": "script",
     "result": "Run by EDGEweb on 2027-01-01, all 9 steps. The glyphs scramble and settle. Not see-through (step 4), and no picture on a point (step 6).",
     "source": "EDGEspace docs/testing.md, \"B7\""
    },
    {
     "name": "E3: Bake Level (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES4",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Bake Level makes a level's game files in a scratch project, makes them again, and takes them out.",
     "needs": [
      "VS Code with the EDGEspace repo open, `npm install` and `npm run build` done",
      "Cyberpunk 2077 on the PC, not running: its files are read, and nothing is put in it",
      "The REDcode extension, with its game folder set"
     ],
     "before": "Cyberpunk 2077 must be on this PC (it need not run, and nothing is put in it), and the REDcode extension installed in your VS Code, with its game folder set. Pull the repo, run `npm install` and `npm run build`, and press F5 (**Run EDGEspace**). Use E2's scratch project, or make one: an empty folder with an empty file named `Scratch.cpmodproj` and an empty folder named `source` inside it.",
     "steps": [
      {
       "n": "1",
       "do": "In the F5 window, with no folder open, click **New Level** in the Desk view. Type `Bake One` and press Enter.",
       "expect": "The level opens in the editor."
      },
      {
       "n": "2",
       "do": "In the Models view, click **Add a Model File...** and pick `box.glb` from the repo's `test/fixtures/models`. Click `box.glb` in the list, and set **Scale** to `10` in Properties. Press Ctrl+S.",
       "expect": "A box of points stands on the ground, and the unsaved dot goes."
      },
      {
       "n": "3",
       "do": "Open the scratch project's folder (File > Open Folder). In the Desk view, choose **Add to Project** on `Bake One`.",
       "expect": "A message says it is in the project, and that Bake Level on its row makes its game files."
      },
      {
       "n": "4",
       "do": "In the Project view, point at `Bake One` and click the button with a box on it, **Bake Level**.",
       "expect": "A notification says `Baking Bake One` and what it is doing. Within a minute a message says `Bake One is baked into` the project."
      },
      {
       "n": "5",
       "do": "Click **Show What to Know** on that message.",
       "expect": "The Output panel lists how many files there are, the level's place in the game's world, and that the Blackwall at the edges is not in the game yet."
      },
      {
       "n": "6",
       "do": "In Explorer, look in the project's `source/archive/mod/edgespace/bake_one`, then in `source/resources/archive/pc/mod`.",
       "expect": "The first holds the level's files, with `level.streamingsector` among them. The second holds `edgespace_bake_one.archive.xl`."
      },
      {
       "n": "7",
       "do": "Click **Bake Level** again and cancel. Click it once more and answer **Bake**.",
       "expect": "A question asks whether to bake it again. Cancelled, nothing changes. Answered, the message of step 4 comes again."
      },
      {
       "n": "8",
       "do": "In the Project view, choose **Remove from Project...** on `Bake One` and confirm.",
       "expect": "The question says that the game files of its bake are deleted. The row goes, and so do the folder and the file of step 6."
      }
     ],
     "after": "The scratch project can be deleted.",
     "report": "Pass or fail by step number, and what you saw where it differed.",
     "result": "Passed by EDGEweb's run by script in EDGEkit on 2026-12-28 (commit bc00836, beside the real REDcode) and again on 2026-12-30 (2d1d4f4, the bake that takes many objects): all 8 steps as expected.",
     "source": "EDGEspace docs/testing.md, \"E3\""
    },
    {
     "name": "E4: Show What to Know, and models side by side (0.1.0)",
     "where": "in the editor",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES17",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "What a bake said can be read again at any time, and a model added where another stands goes beside it.",
     "needs": [
      "EDGEspace from the repo, 2026-12-30 or later",
      "The game on the PC, not running, and REDcode"
     ],
     "before": "A Desk and a project that are only for tests. The game need not run, and nothing is put in it.",
     "steps": [
      {
       "n": "1",
       "do": "In the Desk view, click **New Level** and make `Side by Side`. In the Models view, click **Add a Model File...** and pick `box.glb` from the repo's `test/fixtures/models`.",
       "expect": "The level opens, and `box.glb` is in the Models view."
      },
      {
       "n": "2",
       "do": "Click `box.glb` in the list three times, without moving the view.",
       "expect": "Look: do three boxes stand beside each other, a metre apart, none inside another?"
      },
      {
       "n": "3",
       "do": "Select the first box and set **Scale** to `20` in Properties. Click `box.glb` in the list once more.",
       "expect": "The new box stands inside the big one, at the middle of the view or beside the small ones."
      },
      {
       "n": "4",
       "do": "Save. Open the project's folder and choose **Add to Project** on `Side by Side`. In the Project view, right-click it and choose **Show What to Know**.",
       "expect": "A message says that the level is not baked yet."
      },
      {
       "n": "5",
       "do": "Click **Bake Level** on its row.",
       "expect": "A message says that it is baked, and closes by itself after some seconds."
      },
      {
       "n": "6",
       "do": "Right-click the level and choose **Show What to Know**.",
       "expect": "The Output panel opens at EDGEspace with this bake: when it was, the files' count, the place in the world, `Its 4 objects have ... points`, and that the mod needs ArchiveXL."
      },
      {
       "n": "7",
       "do": "Run **Developer: Reload Window**, then choose **Show What to Know** again.",
       "expect": "The same lines show."
      }
     ],
     "after": "Remove the test level from the project and the Desk.",
     "report": "Pass or fail by step number.",
     "result": "Run by EDGEweb on 2026-12-30 by script in EDGEkit, all 7 steps as expected.",
     "source": "EDGEspace docs/testing.md, \"E4: Show What to Know, and models side by side\""
    },
    {
     "name": "B1: the first visit to a baked level (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES11",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "V goes into a level made with EDGEspace and comes back, and the look says whether the sky, the sun, the ground and the points draw.",
     "needs": [
      "The app and the mended level First Visit, both in the dev PC's game since 2026-12-29",
      "REDnode 0.92.0 or later, Codeware and ArchiveXL"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. **Do not save inside the level.** If anything goes wrong, load that save. The app needs no permission switch.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10, open the launcher and switch on **EDGEspace**.",
       "expect": "Its window lists `First Visit` with **Enter**."
      },
      {
       "n": "2",
       "do": "Click **Enter**.",
       "expect": "The screen goes black, and within about 15 seconds V stands in the level. The window says `V is in First Visit.`"
      },
      {
       "n": "3",
       "do": "Look around",
       "expect": "Look: is there a sky that glows at the horizon and darkens upwards, with no city, no clouds and no stars of the game?"
      },
      {
       "n": "4",
       "do": "Look around",
       "expect": "Look: is there a round orange sun low ahead, a little to the right?"
      },
      {
       "n": "5",
       "do": "Look around",
       "expect": "Look: does the ground show as thin glowing lines on black?"
      },
      {
       "n": "6",
       "do": "Look around",
       "expect": "Look: does a large ring made of points stand ahead of V?"
      },
      {
       "n": "7",
       "do": "Look around",
       "expect": "Look: is the ring's brightness right, neither a white glare nor too faint?"
      },
      {
       "n": "8",
       "do": "Press F10 and walk to the ring and through it.",
       "expect": "V walks on firm ground, and passes through the ring's points (its rim is 6 m thick and stands on the ground)."
      },
      {
       "n": "9",
       "do": "Turn round and run away from the sun for about 700 m (two minutes), and 100 m on past the last line, where the unseen ground ends.",
       "expect": "V falls a little, the screen goes black, and V stands at the arrival again."
      },
      {
       "n": "10",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start, facing the same way."
      },
      {
       "n": "11",
       "do": "Click **Enter** again, then **Leave** again.",
       "expect": "Both work as before."
      },
      {
       "n": "12",
       "do": "Think back over the test",
       "expect": "Look: was V unhurt all the time?"
      },
      {
       "n": "13",
       "do": "Click **Enter**. Then load the save you made before the test from the pause menu.",
       "expect": "V is on the street, and the window no longer says that V is in the level."
      }
     ],
     "after": "V is on the street again. Nothing else to put back.",
     "report": "Pass or fail by step number. A failed look is a result too: say what it looked like instead. For step 2, what the window says when the level does not load.",
     "result": "Run by EDGEweb on 2026-12-29 (REDnode 0.106.3, game 2.51): all 13 steps passed, in two runs. In the first the ring was 10 m across and not 30, a solid white, and 18 m up; it was mended the same day, and steps 6 to 8 passed with the mended level.",
     "source": "EDGEspace docs/testing.md, \"B1: the first visit to a level, in the game\""
    },
    {
     "name": "B2: a level of many objects (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES16",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "V goes into a level with 29 objects, and the look says whether each stands where the level has it, is as bright as it should be, and runs smoothly.",
     "needs": [
      "The app and the mended level Many Objects, both in the dev PC's game since 2026-12-30",
      "REDnode 0.92.0 or later, Codeware and ArchiveXL"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. **Do not save inside the level.** If anything goes wrong, load that save. The app needs no permission switch.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `First Visit` and `Many Objects`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Many Objects`.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "3",
       "do": "Look down, about 12 m ahead.",
       "expect": "Look: do two boxes 2 m wide stand there, left and right, with a pyramid 1 m wide between them a little farther on?"
      },
      {
       "n": "4",
       "do": "Look at the two boxes.",
       "expect": "Look: is the box on the right turned by 45 degrees, a corner towards V, and the one on the left square to V?"
      },
      {
       "n": "5",
       "do": "Look at these three, then at the larger things behind them.",
       "expect": "Look: are the three as bright as the first large box on each side, neither a white glare nor too faint? Say if they are brighter or fainter."
      },
      {
       "n": "6",
       "do": "Look ahead.",
       "expect": "Look: does an avenue of boxes 10 m wide run away from V, 11 on each side, those on the left turned a little and those on the right square?"
      },
      {
       "n": "7",
       "do": "Look along the avenue.",
       "expect": "Look: does a ring 20 m across stand over its start, and a very large pyramid at its far end? Does one more box stand far off to the left, 2 km away and small?"
      },
      {
       "n": "8",
       "do": "Look up to the right.",
       "expect": "Look: does a pyramid 20 m wide hang in the air, about 40 m up?"
      },
      {
       "n": "9",
       "do": "Look around.",
       "expect": "Look: is the brightness right on all of them, near and far?"
      },
      {
       "n": "10",
       "do": "Press F10 and walk through the ring and 200 m down the avenue.",
       "expect": "Look: does everything stay where it is and stay whole, with nothing gone, flickering or in two places?"
      },
      {
       "n": "11",
       "do": "Turn round slowly once.",
       "expect": "Look: does the game run as smoothly here as in First Visit? Write the frame rate if you can see it."
      },
      {
       "n": "12",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start."
      }
     ],
     "after": "V is on the street again. Nothing else to put back.",
     "report": "Pass or fail by step number. A failed look is a result too: say what it looked like instead. For step 5, whether the small ones are brighter or fainter than the large ones.",
     "result": "Run by EDGEweb on 2026-12-30, all 12 steps passed in two runs. In the first (REDnode 0.106.3) points past about 130 m from V rose and stretched. That was mended the same day, and in the second (REDnode 0.107.0) everything stood whole, up to a box 2 km away, at 98 frames a second.",
     "source": "EDGEspace docs/testing.md, \"B2: a level of many objects, in the game\""
    },
    {
     "name": "B2-FAR: what lifts far points (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ranBy": "script",
     "ref": "ES15",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Twelve boxes alike stand far from V, each with one setting changed. The ones that stand whole show how to mend the far points.",
     "needs": [
      "The app and the level Far Points, both in the dev PC's game on 2026-12-30",
      "REDnode 0.92.0 or later, Codeware and ArchiveXL"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. **Do not save inside the level.** If anything goes wrong, load that save. The app needs no permission switch.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `Far Points`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Far Points`.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "3",
       "do": "Look ahead, without moving, and take a picture. There are twelve places in a row, 400 m off, six on each side of the bright line on the ground.",
       "expect": "For each place, from left to right, write one of: a whole box on the ground, lifted (columns or glare), nothing there, or something else."
      },
      {
       "n": "4",
       "do": "Press F10, walk 200 m ahead along the bright line, and take a picture.",
       "expect": "Write the same for each place."
      },
      {
       "n": "5",
       "do": "Walk on until the row is about 60 m ahead.",
       "expect": "Look: do all twelve stand on the ground as whole boxes of the same size and brightness? Write which does not, and how it differs."
      },
      {
       "n": "6",
       "do": "Go back to the arrival, and read the frame rate.",
       "expect": "Write it down. First Visit gives 95 to 99."
      },
      {
       "n": "7",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start."
      }
     ],
     "after": "V is on the street again. Nothing else to put back.",
     "report": "What stands at each of the twelve places, at 400, 200 and 60 m. No box has to look right for the test to be of use.",
     "result": "Run by EDGEweb on 2026-12-30 (REDnode 0.106.3), all 7 steps. Boxes 2 and 3 stood whole at 400, 200 and 60 m: the setting UnRevealTime below 0 is the mend. Every other box far from V was lifted.",
     "source": "EDGEspace docs/testing.md, \"B2-FAR: what lifts far points, in the game\""
    },
    {
     "name": "B3: solid objects (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ref": "ES18",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "Whether solids show in their own colours and light, with and without points on them, near, large and 2 km away; and which of five other brightnesses suits best.",
     "needs": [
      "REDnode, and EDGEspace for REDnode 0.1.0 (in the dev PC's game)",
      "The level Solid Objects (in the dev PC's game since 2026-12-31)"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. Do not save inside the level. If anything goes wrong, load your own save.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `Solid Objects`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Solid Objects`.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "3",
       "do": "Look ahead, about 14 m.",
       "expect": "Look: does a row of five stand there, from left to right a crate, a box, a ring, a pyramid with points on it and a box with points on it?"
      },
      {
       "n": "4",
       "do": "Look: is the box a solid with smooth colours, blue-green at its foot and purple at its top, neither black nor a white glare?",
       "expect": "As the step says."
      },
      {
       "n": "5",
       "do": "Look: is the letter F on every side of the crate upright and the right way round?",
       "expect": "As the step says."
      },
      {
       "n": "6",
       "do": "Look: are the sides on V's right brighter than the sides facing V, on all five, and is the light on the ring smooth?",
       "expect": "As the step says."
      },
      {
       "n": "7",
       "do": "Walk round the crate, close by.",
       "expect": "Look: is it closed, with no side missing or see-through?"
      },
      {
       "n": "8",
       "do": "Look at the pyramid and the box with points.",
       "expect": "Look: are the points whole dots, with the solid showing between them?"
      },
      {
       "n": "9",
       "do": "Behind the row stand two more crates, one turned a quarter and one an eighth.",
       "expect": "Look: are their bright sides on V's right too?"
      },
      {
       "n": "10",
       "do": "Look to the right, about 24 m off.",
       "expect": "Look: does a plain box 3 m wide hide a smaller box of points behind it, until V walks round it?"
      },
      {
       "n": "11",
       "do": "Look ahead again.",
       "expect": "Look: do a tower 24 m wide (left), a ring 30 m across with points on it (middle) and a pyramid 50 m wide with points on it (right) stand whole? And farther off, a tower at 700 m to the left and a pyramid 240 m wide, 2 km away, to the right?"
      },
      {
       "n": "12",
       "do": "Press F10 and run through the large ring.",
       "expect": "Look: does everything stay whole and in place, with nothing flickering?"
      },
      {
       "n": "13",
       "do": "Go back to the arrival and turn left. Five crates stand in a line, 16 m away, number 1 the farthest to the left, each brighter than the one before.",
       "expect": "Look: which one looks best beside the points and the ground's lines, and is it better than the crate of step 3?"
      },
      {
       "n": "14",
       "do": "Look: does the game run as smoothly here as in Many Objects? Write the frame rate if you can see it.",
       "expect": "As the step says."
      },
      {
       "n": "15",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start."
      }
     ],
     "result": "Run by EDGEweb three times on 2026-12-31. In the first two the solids were black, by their material and then by its brightness. In the third every step was as expected."
    },
    {
     "name": "B4: walkable objects (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ref": "ES20",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "Whether V stands on ramps, stairs and platforms, solid or made of points, is stopped by a walkable object, and still passes through one that is not.",
     "needs": [
      "REDnode, and EDGEspace for REDnode 0.1.0 (in the dev PC's game)",
      "The level Walkable Objects, in the game through EDGEdeck before the game starts"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. Do not save inside the level. If anything goes wrong, load your own save.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `Walkable Objects`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Walkable Objects`. Close the overlay with F10.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "3",
       "do": "Look ahead.",
       "expect": "Look: do three ways up stand side by side about 12 m away, each to a platform 2 m high: a ramp (left), stairs (middle) and a ramp of points (right)?"
      },
      {
       "n": "4",
       "do": "Walk up the left ramp onto its platform, and stand still there for 10 seconds.",
       "expect": "Look: does V walk up without a jump, and stand on the platform, neither sunk into it nor floating?"
      },
      {
       "n": "5",
       "do": "Walk on over the platform's far edge.",
       "expect": "V drops 2 m and lands on the ground."
      },
      {
       "n": "6",
       "do": "Walk up the stairs in the middle, without jumping, onto their platform.",
       "expect": "Look: does V go up without getting stuck?"
      },
      {
       "n": "7",
       "do": "Walk up the ramp of points on the right, onto its platform.",
       "expect": "Look: do the points hold V, as the left ramp did?"
      },
      {
       "n": "8",
       "do": "Two crates stand farther right. Walk into the left one.",
       "expect": "It stops V."
      },
      {
       "n": "9",
       "do": "Jump or climb onto that crate.",
       "expect": "V stands on it."
      },
      {
       "n": "10",
       "do": "Walk into the right crate.",
       "expect": "V passes through it."
      },
      {
       "n": "11",
       "do": "A ramp turned an eighth stands to the left of the first. Walk to its low end, the one nearest the arrival, and up it.",
       "expect": "V goes up."
      },
      {
       "n": "12",
       "do": "Walk through the middle of the great ring ahead.",
       "expect": "Nothing stops V."
      },
      {
       "n": "13",
       "do": "Walk into the ring's body, 8 m right of its middle.",
       "expect": "V is stopped by it or climbs on it, and does not pass through."
      },
      {
       "n": "14",
       "do": "The great ramp stands ahead to the right, 20 m wide and 10 m high at its far end. Run up it, crouch, slide and jump on it, then come back down. **Do not go over its far edge**: the fall is 10 m.",
       "expect": "Look: does V stay on it the whole time?"
      },
      {
       "n": "15",
       "do": "Only if step 4, 6, 8 or 14 failed: three spares stand to the left of the turned ramp, two ramps and a crate. Walk up each ramp and into the crate.",
       "expect": "Write for each whether it holds V."
      },
      {
       "n": "16",
       "do": "Look: does the game run as smoothly here as in Solid Objects? Write the frame rate if you can see it.",
       "expect": "As the step says."
      },
      {
       "n": "17",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start."
      }
     ],
     "result": "Run by EDGEweb on 2026-12-31: every step as expected. The three spares of step 15 were not needed."
    },
    {
     "name": "B5: the Blackwall (EDGEspace for REDnode 0.1.0)",
     "where": "in the game",
     "status": "passed",
     "ref": "ES21",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Whether a wall of points shows at a level's edges, from 400 m and from close by, and which of four looks is best.",
     "needs": [
      "REDnode, and EDGEspace for REDnode 0.1.0 (in the dev PC's game)",
      "The level Blackwall (in the dev PC's game since 2026-12-31)"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle, and make a new save there. Do not save inside the level. If anything goes wrong, load your own save.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `Blackwall`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Blackwall`. Close the overlay with F10.",
       "expect": "V stands in the level within about 15 seconds."
      },
      {
       "n": "3",
       "do": "Look ahead, at side 1, and take a picture.",
       "expect": "Look: does a red wall stand on the ground there, whole, from corner to corner? Write how it looks."
      },
      {
       "n": "4",
       "do": "Turn right three times, a quarter each time, and do the same for sides 2, 3 and 4.",
       "expect": "How each looks, in your words."
      },
      {
       "n": "5",
       "do": "Look: which side looks most like a Blackwall from here?",
       "expect": "As the step says."
      },
      {
       "n": "6",
       "do": "Go to each side's middle, to the crate that stands 20 m before the wall, and take a picture that has the crate and the wall in it. The crate is 4 m tall.",
       "expect": "Look: does the wall look good from close by too, about 11 times as tall as the crate? Write how the four differ."
      },
      {
       "n": "7",
       "do": "Walk through one of the walls, no more than 50 m, and look back. Nothing stops V, and the ground goes on.",
       "expect": "Look: does the wall look the same from behind?"
      },
      {
       "n": "8",
       "do": "Look: does the game run as smoothly here as in Solid Objects? Write the frame rate if you can see it.",
       "expect": "As the step says."
      },
      {
       "n": "9",
       "do": "Press F10 and click **Leave**.",
       "expect": "V stands on the street of the start."
      }
     ],
     "result": "Run by EDGEweb on 2026-12-31, all 9 steps. Columns look best; from 400 m no side reads as a wall, since the points are too small."
    },
    {
     "name": "B6: the solid Blackwall and its second looks, and no saves in a level (EDGEspace for REDnode 0.1.1)",
     "where": "in the game",
     "status": "passed",
     "ref": "ES22",
     "time": "about 30 minutes",
     "cost": "nothing",
     "what": "Whether the wall of points shows from 400 m now and which look is best, whether it stops V on every side, and whether the game makes no save of any kind while V is in a level and saves again afterwards.",
     "needs": [
      "REDnode",
      "EDGEspace for REDnode 0.1.1 and the third build of the level Blackwall (both in the dev PC's game since 2026-12-31)",
      "Autosaves on in the game's settings"
     ],
     "before": "Load a save, stand V on a street in Night City, out of any vehicle and out of combat, and make a new save there. Note the time. If anything goes wrong, load that save.",
     "steps": [
      {
       "n": "1",
       "do": "Press F10 and switch on **EDGEspace** in the launcher.",
       "expect": "Its window lists `Blackwall`."
      },
      {
       "n": "2",
       "do": "Click **Enter** beside `Blackwall`.",
       "expect": "V stands in the level within about 15 seconds, and the window says `The game does not save while V is here. Leave first.`"
      },
      {
       "n": "3",
       "do": "Only when step 2's line about saves is there: close the overlay with F10 and press the quick save key (F5).",
       "expect": "The game does not save. Write what it says. Without that line, leave the key alone: the step has failed."
      },
      {
       "n": "4",
       "do": "Open the game's menu.",
       "expect": "**Save Game** makes no save either. Write what it shows. Never pick a save that is there already."
      },
      {
       "n": "5",
       "do": "From the arrival, 400 m from each side, take a picture of all four.",
       "expect": "Look: which of them read as a wall from here, whole from corner to corner?"
      },
      {
       "n": "6",
       "do": "Go 50 m before each side's crate and take a picture with the crate and the wall in it.",
       "expect": "Look: which side looks most like a Blackwall from here? Write how they differ, and whether the red stays red."
      },
      {
       "n": "7",
       "do": "Walk V to the middle of side 1, past the crate and on into the red points.",
       "expect": "V is stopped there. Sprint, dash and jump at it: V stays inside."
      },
      {
       "n": "8",
       "do": "Do the same at the middle of the other three sides, and in one corner. Take a picture of each side from right before it.",
       "expect": "Look: do the points still look good from there?"
      },
      {
       "n": "9",
       "do": "Climb a crate and jump from it at the wall.",
       "expect": "V stays inside."
      },
      {
       "n": "10",
       "do": "Look where V is stopped.",
       "expect": "Look: is V stopped at the points themselves, neither well before them nor behind them?"
      },
      {
       "n": "11",
       "do": "Stay in the level until 15 minutes after step 2.",
       "expect": "Open **Load Game**: no save is newer than step 2, no autosave either."
      },
      {
       "n": "12",
       "do": "Load your own save of the start, with V still in the level. Make a new save with **Save Game**.",
       "expect": "V stands on the street, and the new save is there."
      },
      {
       "n": "13",
       "do": "Enter the level again, then click **Leave**. Make a new save with **Save Game**.",
       "expect": "V stands on the street, and the new save is there."
      },
      {
       "n": "14",
       "do": "Enter the level once more and end the game there. Start it again and load your own save. Make a new save with **Save Game**.",
       "expect": "The new save is there."
      }
     ],
     "result": "Passed by EDGEweb's runs on 2026-12-31 and 2027-01-01, all 14 steps.",
     "ranBy": "script"
    }
   ],
   "waitsOn": [
    "The owner's pick of the Blackwall's look, and a yes to quick saves in the owner's game for the rest of B6"
   ]
  }
 }
};
