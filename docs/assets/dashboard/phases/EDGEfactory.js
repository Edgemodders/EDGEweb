window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEfactory"] = {
 "checkedBy": "EDGEfactory session (Claude), 2026-12-30",
 "phases": {
  "B8": {
   "summary": "EDGEfx's blocks on the canvas: make an effect from a picture, from words or from one of the game's effects, change it, and play it in the running game.",
   "built": "On main since EDGEfactory 0.21.0, not released. Its tests have passed.",
   "waitsOn": [
    "EDGEfx 0.1.1, which is not released: until then the blocks need EDGEfx from its folder"
   ],
   "refs": [
    "FT24"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#effects-in-the-game"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2026-12-29",
   "tests": [
    {
     "name": "Effects in the game: EDGEfx's Effect, Change effect and Play in the game (EDGEfactory 0.21.0)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "FT24",
     "time": "10 minutes",
     "cost": "nothing, with an effect picture made already; else about $0.11 of OpenAI credit",
     "what": "An effect made on the canvas plays in the running game, and changes there.",
     "needs": [
      "EDGEfactory and EDGEfx from their folders (Run EDGEfactory with EDGEfx)",
      "The game with REDnode, a save loaded"
     ],
     "before": "close the test window, choose **Run EDGEfactory with EDGEfx** in Run and Debug (Ctrl+Shift+D) and press F5: it runs the EDGEfx from its folder beside this one, which other extensions can ask. Start the game with REDnode and load a save. Open the pipeline with your effect picture.",
     "steps": [
      {
       "n": "1",
       "do": "Wire **Effect picture** into **EDGEfx: Effect**. In its settings choose **Colour** Green, then press ▶ on it",
       "expect": "In some seconds your burst plays in the block, green"
      },
      {
       "n": "2",
       "do": "Wire **Effect** into **EDGEfx: Play in the game** and press ▶ on that",
       "expect": "The effect plays in front of V. The block says where, and has a button **Stop the Effect**"
      },
      {
       "n": "3",
       "do": "**Look:** is what plays in the game the burst from the block, in green?",
       "expect": "Yes or no"
      },
      {
       "n": "4",
       "do": "Press **Stop the Effect**",
       "expect": "It stops in the game, and the button goes"
      },
      {
       "n": "5",
       "do": "Put **EDGEfx: Change effect** between the two: wire Effect into it, and it into Play in the game. Set **Size** 2 and **Colour** Blue, and press ▶ on Play in the game",
       "expect": "It plays twice as large, in blue. The picture in Change effect is blue too"
      },
      {
       "n": "6",
       "do": "In Play in the game's settings turn **Live** on. In Change effect choose **Colour** Red, and press ▶ on **Change effect** only",
       "expect": "The red one plays in the game by itself"
      },
      {
       "n": "7",
       "do": "Lay down another **Effect** with nothing wired into it, choose **Start from** Fire, medium and **Colour** Purple, wire it into a second **Play in the game** and press ▶ on that",
       "expect": "The game's fire plays, in purple. The effect of step 6 is gone: one plays at a time"
      },
      {
       "n": "8",
       "do": "Close the game, then press ▶ on Play in the game",
       "expect": "The block turns red and says the game is not running"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed: steps 1 to 5 by the owner on 2026-12-27, 6 to 8 by EDGEweb's run on 2026-12-28 and 29. Step 6 passed on EDGEfx f911039, where red is red.",
     "source": "EDGEfactory docs/testing.md, \"Effects in the game (EDGEfactory 0.21.0)\""
    }
   ]
  },
  "B15": {
   "summary": "Judge: an AI model looks at several results and chooses the best by what you write, such as `the more detailed one`. Only that one goes on.",
   "built": "On main since EDGEfactory 0.24.0, not released. Its test has passed.",
   "refs": [
    "FT26"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#judge"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "Judge: a model chooses the best of several by a prompt (EDGEfactory 0.24.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT26",
     "time": "10 minutes",
     "cost": "about $0.15 of OpenAI credit; step 7 about $0.05 more with Claude",
     "what": "A model chooses among three pictures, and a click overrules it.",
     "needs": [
      "A key for OpenAI in REDcode's Keys, or typed when the block asks"
     ],
     "before": "close the test window and press F5 again. Make a new pipeline. The game is not needed.",
     "steps": [
      {
       "n": "1",
       "do": "Wire a **Text** into **Text to image** and that into a **Judge** (group **Flow**). Write `a rusty vending machine in an alley` in the Text, and set **Pictures per run** of Text to image to 3",
       "expect": "The wires fit. The Judge has a box to write in"
      },
      {
       "n": "2",
       "do": "Write `the most rust and detail` in the Judge and press its ▶",
       "expect": "One question for both: 3 pictures, about $0.12, and that the Judge looks at up to 3"
      },
      {
       "n": "3",
       "do": "Choose **Run Them** and wait",
       "expect": "The Judge shows the three, numbered. One is framed, and a sentence below says why"
      },
      {
       "n": "4",
       "do": "**Look:** is the one it chose the one your words ask for?",
       "expect": "Yes or no"
      },
      {
       "n": "5",
       "do": "Click another of the three in the Judge",
       "expect": "That one is framed, and it says \"You chose Image ...\", with the model's own choice after it. No question comes"
      },
      {
       "n": "6",
       "do": "Write `the cleanest, simplest one` in the Judge instead and press its ▶",
       "expect": "A question about 1 call, about a cent. The pictures are not made again. A new choice, with its reason"
      },
      {
       "n": "7",
       "do": "If you have a key for Claude or Google Gemini: choose it as **Provider** in the Judge's settings and press its ▶. Otherwise choose **Skip**",
       "expect": "It asks for the key if it has none yet, then chooses, with its reason"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run on 2026-12-28, EDGEfactory 0.28.0, with real calls: about $0.16.",
     "source": "EDGEfactory docs/testing.md, \"Judge (EDGEfactory 0.24.0)\""
    }
   ]
  },
  "B16": {
   "summary": "Yes or No: an AI model answers a question about what comes in, such as `is there a car in this picture?`, and the flow goes one way or the other. The blocks on the other way are skipped at no cost.",
   "built": "On main since EDGEfactory 0.27.0, not released. Its test has passed.",
   "refs": [
    "FT30"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#yes-or-no"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "Yes or No: a model's answer sends the flow one way or the other (EDGEfactory 0.27.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT30",
     "time": "10 minutes",
     "cost": "about $0.07 of OpenAI credit",
     "what": "A model's answer sends the flow one way, a click sends it the other, and one it is not sure of waits.",
     "needs": [
      "A key for OpenAI in REDcode's Keys, or typed when the block asks"
     ],
     "before": "close the test window and press F5 again. Make a new pipeline.",
     "steps": [
      {
       "n": "1",
       "do": "Wire a **Text** into **Text to image**, and that into a **Yes or No** (group **Flow**). Wire its **Yes** into an **Upscale** and its **No** into a second one",
       "expect": "The wires fit"
      },
      {
       "n": "2",
       "do": "Write `a red sports car on a street` in the Text and `Is there a car in this picture?` in the Yes or No. Press **Run All**",
       "expect": "One question for both: 2 calls, up to about $0.05"
      },
      {
       "n": "3",
       "do": "Choose **Run Them** and wait",
       "expect": "The Yes or No shows the picture, a sentence that begins with \"Yes:\", and **Yes** framed. The Upscale on Yes has its picture. The other is dim and says \"Skipped: Yes or No said Yes\""
      },
      {
       "n": "4",
       "do": "Click **No** in it",
       "expect": "It says \"You said No\", with the model's own answer after it. Now the first Upscale is skipped, and under the Yes or No is **Run On: Upscale**"
      },
      {
       "n": "5",
       "do": "Press **Run On: Upscale**",
       "expect": "The second Upscale runs, with no question"
      },
      {
       "n": "6",
       "do": "Write `Was this picture taken on a Tuesday?` in it instead, press **Run All** and choose **Ask It**",
       "expect": "Most likely \"Not sure:\", with why, and \"Choose Yes or No to go on\". The Upscales say they wait for you. If the model says No instead, choose **Skip**"
      },
      {
       "n": "7",
       "do": "Click **Yes**",
       "expect": "The run goes on: the first Upscale has its picture, and the second is skipped"
      },
      {
       "n": "8",
       "do": "**Look:** is it plain at a glance which way it went, and why?",
       "expect": "Yes or no"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run on 2026-12-28, EDGEfactory 0.28.0, with real calls: about $0.05.",
     "source": "EDGEfactory docs/testing.md, \"Yes or No (EDGEfactory 0.27.0)\""
    }
   ]
  },
  "F3": {
   "summary": "From a picture to a textured 3D model: change a picture by words, draw it from four sides, and have Tripo make the model.",
   "built": "On main, not released: Edit image and Image to views (EDGEfactory 0.14.0, passed), Image to 3D (0.28.0, passed), and a model that turns in its block (0.29.0, passed).",
   "refs": [
    "FT31",
    "FT32"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#image-to-3d"
    },
    {
     "label": "Models in their blocks",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#models-in-their-blocks"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2026-12-30",
   "tests": [
    {
     "name": "Image to 3D: a model from the four views, through Tripo (EDGEfactory 0.28.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT31",
     "time": "15 minutes",
     "cost": "60 Tripo credits and about $0.15 of OpenAI credit",
     "what": "Four views become a model, and one that was stopped is not paid for twice.",
     "needs": [
      "A key for OpenAI in REDcode's Keys, or typed when the block asks",
      "A Tripo key, as EDGEfab uses"
     ],
     "before": "close the test window and press F5 again. Make a new pipeline. The game is not needed. Your Tripo key is the one EDGEfab uses, if REDcode's Keys has it; otherwise the block asks for it.",
     "steps": [
      {
       "n": "1",
       "do": "Wire a **Text** into **Text to image**, that into **Image to views**, and that into **Image to 3D** (group **3D**). Try a wire from Text to image straight to Image to 3D too",
       "expect": "The first three fit. The last is refused, and says to put an Image to views between"
      },
      {
       "n": "2",
       "do": "Write `a small wooden supply crate with metal corners, on a plain background` in the Text. Press **Run All**",
       "expect": "If EDGEfab has not asked already: which Tripo plan your key is on. Then one question for 3 calls: about $0.15 and 60 Tripo credits, with how many credits you have left"
      },
      {
       "n": "3",
       "do": "Choose **Run Them** and wait for Image to 3D",
       "expect": "The picture, then its four views. Then Image to 3D says how far it is, such as \"Making the shape: 40%\""
      },
      {
       "n": "4",
       "do": "While it says \"Making the shape\", press **Stop**",
       "expect": "It stops, and the block says \"Begun before and not fetched yet\""
      },
      {
       "n": "5",
       "do": "Press ▶ on Image to 3D",
       "expect": "A question for 20 credits, for the texture only. Choose **Make It**. It goes on with the same shape, and in a few minutes shows a picture of the model"
      },
      {
       "n": "6",
       "do": "Open its settings and look below them",
       "expect": "\"By Tripo\", 60 credits, and that it was made on a paid plan"
      },
      {
       "n": "7",
       "do": "**Look:** is it the crate from the four views?",
       "expect": "Yes or no"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run on 2026-12-30, EDGEfactory 0.29.2, with real calls: all 7 steps, 60 Tripo credits and about $0.15.",
     "source": "EDGEfactory docs/testing.md, \"Image to 3D (EDGEfactory 0.28.0)\""
    },
    {
     "name": "Models in their blocks: a model turns under the mouse in Model file and Image to 3D (EDGEfactory 0.29.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT32",
     "time": "5 minutes",
     "cost": "nothing",
     "what": "A model shows as a picture in its block, and turns under the mouse once clicked.",
     "needs": [
      "Any model as a GLB"
     ],
     "before": "close the test window and press F5 again. Make a new pipeline. The game is not needed. For a model, take any GLB: EDGEfab keeps those it made in `%LOCALAPPDATA%\\EDGEfab\\desk`, under each prop's `source\\raw`.",
     "steps": [
      {
       "n": "1",
       "do": "Lay down two **Model file** blocks (group **Inputs**). Click in each and choose a GLB",
       "expect": "Each shows a picture of its model, with its colours"
      },
      {
       "n": "2",
       "do": "Click the picture in one",
       "expect": "A yellow frame round it"
      },
      {
       "n": "3",
       "do": "Drag in it, then scroll over it",
       "expect": "It turns with the mouse and comes nearer. The block and the paper stay where they are"
      },
      {
       "n": "4",
       "do": "Click the picture in the other",
       "expect": "That one turns now. The first is a picture again, as you left it"
      },
      {
       "n": "5",
       "do": "Double-click the one that turns, then press Esc",
       "expect": "It is seen as at first, then it is a picture again"
      },
      {
       "n": "6",
       "do": "Click the file's name under a picture",
       "expect": "The dialog to choose another file. Press Cancel"
      },
      {
       "n": "7",
       "do": "**Look:** does turning it feel right, in speed and direction?",
       "expect": "Yes or no"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run on 2026-12-29, EDGEfactory 0.29.0: all 7 steps.",
     "source": "EDGEfactory docs/testing.md, \"Models in their blocks (EDGEfactory 0.29.0)\""
    }
   ]
  },
  "F4": {
   "summary": "From a 3D model to an object in the game: a prop, a project, a packed mod, and the Shadow Box to look at it in.",
   "built": "On main, not released: Make a prop and Add to project (EDGEfactory 0.30.0), Project: Pack (0.31.0), the Shadow Box (0.32.0), and Material picture and New material (0.33.0).",
   "left": [
    "One step of a hand test, the owner's: FT36, a picture of about 5 cents",
    "Game materials, which waits for releases of EDGEfab and EDGEmat"
   ],
   "refs": [
    "FT33",
    "FT34",
    "FT35",
    "FT36"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#make-a-prop-and-add-to-project"
    },
    {
     "label": "Project: Pack",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#project-pack"
    },
    {
     "label": "New material",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#new-material"
    },
    {
     "label": "Shadow Box",
     "url": "https://edgemodders.github.io/EDGEfactory/canvas.html#shadow-box"
    },
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEfactory/build-plan.html"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "Make a prop and Add to project: a model becomes a prop in a WolvenKit project (EDGEfactory 0.30.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT33",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "A model becomes a prop at its real size and is built into a WolvenKit project.",
     "needs": [
      "Any model as a GLB",
      "REDcode, with the game's folder set",
      "A WolvenKit project that may change"
     ],
     "before": "close the test window and press F5 again. REDcode must be on in it, with the game's folder set. The game is not needed. For a model, take any GLB: EDGEfab keeps those it made in `%LOCALAPPDATA%\\EDGEfab\\desk`, under each prop's `source\\raw`; choose an `original.glb`. For a project, take one that may change, or make a new one: a prop goes into it.",
     "steps": [
      {
       "n": "1",
       "do": "Wire a **Model file** into **EDGEfab: Make a prop**, that into **Add to project**, and a **Project** into it too. Choose the GLB and the project's folder",
       "expect": "The wires fit, and no block says \"Comes in a later version\""
      },
      {
       "n": "2",
       "do": "Open Make a prop's settings. Write a **Name**, and the thing's real height in **Height in metres**. Press its ▶",
       "expect": "\"Preparing it for the game\", for up to half a minute. Then the model in the block, and its size under it"
      },
      {
       "n": "3",
       "do": "Press ▶ on **Add to project**",
       "expect": "It says what it does, step by step. Then \"Added in\", with the project's name and the entity's path. A model from Tripo takes two to three minutes"
      },
      {
       "n": "4",
       "do": "Look in the project's folder, under `source\\archive`, the project's name, `props`",
       "expect": "A folder with the prop's name, with a `.mesh`, an `.ent` and its materials"
      },
      {
       "n": "5",
       "do": "Change the height in Make a prop, then press ▶ on **Add to project**",
       "expect": "Both run, with no question. It says \"Replaced in\", and much sooner, as the materials are kept"
      },
      {
       "n": "6",
       "do": "Copy the Add to project block (Ctrl+D), wire the same prop and project into the copy, and press its ▶",
       "expect": "It asks before it replaces the prop, since this block did not put it there. Press **Cancel**: the block is red and says that the prop was left as it is"
      },
      {
       "n": "7",
       "do": "**Look:** in Make a prop, click the model and turn it. Does it stand upright, as it should in the game?",
       "expect": "Yes or no"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run, 2026-12-30, on EDGEfactory 0.33.0 with the real REDcode and REDbridge: all 7 steps.",
     "source": "EDGEfactory docs/testing.md, \"Make a prop and Add to project (EDGEfactory 0.30.0)\""
    },
    {
     "name": "Project: Pack: WolvenKit projects packed into one mod (EDGEfactory 0.31.0)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the editor",
     "ref": "FT34",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "A WolvenKit project becomes a mod, and two projects one mod, packed again only when a file changed.",
     "needs": [
      "Two WolvenKit projects, a small one that may change",
      "REDcode from its folder: Run EDGEfactory with REDcode"
     ],
     "before": "REDcode's part is not released, so take REDcode from its folder: close the test window, choose **Run EDGEfactory with REDcode** at the top of the editor's **Run and Debug** view, and press F5. When the game has REDnode, this REDcode also updates its own small REDnode package in the game (0.5.0 to 0.5.1), as an update of REDcode does. Have two WolvenKit projects at hand, one of them small and yours to change. They are only read by the blocks.",
     "steps": [
      {
       "n": "1",
       "do": "Add a **Project** and choose the small project's folder. Open its settings and set **Action** to **Pack**",
       "expect": "It is called **Project: Pack**, has **Add** and **Mod**, and keeps the folder"
      },
      {
       "n": "2",
       "do": "Press its ▶",
       "expect": "\"Packing\", then the mod's name and how many files are in it. No question about cost"
      },
      {
       "n": "3",
       "do": "Press **Open Folder** in the block",
       "expect": "The mod's folder opens, with `archive\\pc\\mod` and the project's archive in it"
      },
      {
       "n": "4",
       "do": "Drag **Project: Pack** from the drawer's **Game** group and choose the other project. Wire the first one's **Mod** into its **Add**, and press **Run All**",
       "expect": "Only the second one runs. It says one mod, from both projects by name"
      },
      {
       "n": "5",
       "do": "Put a copy of any file in the small project's `source\\archive`, come back to the window, and press **Run All**",
       "expect": "Both blocks were out of date, and both pack again, with one file more. Take the copy out again after"
      },
      {
       "n": "6",
       "do": "Set the first block's **Action** to **Give the folder**, then press Ctrl+Z",
       "expect": "It is a Project again, and a note says that a wire was taken off. Ctrl+Z brings back the action and the wire"
      },
      {
       "n": "7",
       "do": "**Look:** does the second block tell you all you want to know about the mod?",
       "expect": "Yes or no"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run, 2026-12-30, on EDGEfactory 0.33.0 with the real REDcode and REDbridge: all 7 steps.",
     "source": "EDGEfactory docs/testing.md, \"Project: Pack (EDGEfactory 0.31.0)\""
    },
    {
     "name": "Shadow Box: a prop from the pipeline in the running game (EDGEfactory 0.32.0)",
     "status": "passed",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "FT35",
     "time": "10 minutes",
     "cost": "nothing",
     "what": "The prop a pipeline made stands in the game's black room, and a change to it shows there.",
     "needs": [
      "The game with REDnode and the Shadow Box, and a save",
      "REDcode, with the game's folder set",
      "Any model as a GLB, and a WolvenKit project that may change"
     ],
     "before": "close the test window and press F5 again (**Run EDGEfactory** is enough). Start the game with REDnode and load a save, somewhere quiet. The Shadow Box (0.1.11) is in your game already. Lay out a pipeline: **Model file** into **EDGEfab: Make a prop**, that into **Add to project**, and a **Project** into it too. Choose any model (EDGEfab keeps those it made in `%LOCALAPPDATA%\\EDGEfab\\desk`, each an `original.glb` under its prop's `source\\raw`) and a WolvenKit project that may change. REDcode must be on. Each run of the block writes one file into the game, `edgefactory_preview.archive` in `archive\\pc\\mod`.",
     "steps": [
      {
       "n": "1",
       "do": "Drag **Shadow Box** from the drawer's **Game** group and wire **Add to project** into it. Press its ▶",
       "expect": "\"Asking the game\". In the game, a request from EDGEfactory: press F10 and allow it"
      },
      {
       "n": "2",
       "do": "Look at the game",
       "expect": "The prop stands in the black room. The block says that it is in the Shadow Box"
      },
      {
       "n": "3",
       "do": "**Look:** drag to turn it. Is it the thing from the block, upright, with its colours?",
       "expect": "Yes or no. If it is nearly white, move **Lamp** on the panel in the game well to the left first"
      },
      {
       "n": "4",
       "do": "Press Esc in the game. In **Make a prop** change the height to twice as much, and press ▶ on **Shadow Box**",
       "expect": "It is made, added and shown again, twice as high, with no request in the game"
      },
      {
       "n": "5",
       "do": "Write a **Title** in the block's settings and press ▶",
       "expect": "Only the Shadow Box runs. The title is on the panel in the game"
      },
      {
       "n": "6",
       "do": "Close the game and press ▶ on **Shadow Box**",
       "expect": "The block is red and says to start the game with REDnode and load a save"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Passed by EDGEweb's run: with no game on 2026-12-30, and in the running game on 2027-01-01 (0.34.0). The game's question to allow EDGEfactory did not come.",
     "source": "EDGEfactory docs/testing.md, \"Shadow Box (EDGEfactory 0.32.0)\""
    },
    {
     "name": "New material: a picture becomes a material on a prop (EDGEfactory 0.33.0)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "FT36",
     "time": "15 minutes",
     "cost": "about 5 cents",
     "what": "A picture made from words becomes a material on a prop, on all of it or one part, in its block and in the game.",
     "needs": [
      "The game with REDnode and the Shadow Box, and a save",
      "REDcode, with the game's folder set",
      "The pipeline of the Shadow Box test"
     ],
     "before": "close the test window and press F5 again (**Run EDGEfactory** is enough). Take the pipeline from **Shadow Box**, with its prop in a project. For steps 3 and 6 the game runs with REDnode and a save loaded.",
     "steps": [
      {
       "n": "1",
       "do": "Drag **Text** and, from the **EDGEmat** group, **Material picture** onto the canvas. Write \"rusty steel plate\" in Text, wire it into **Words** and press ▶ on Material picture. Agree to the cost",
       "expect": "A flat square picture of rusty steel, with no objects and no shadows"
      },
      {
       "n": "2",
       "do": "Drag **New material** between **Add to project** and **Shadow Box**. Wire the picture and Add to project into it, and its **Game object** into Shadow Box. Press its ▶",
       "expect": "It says what it does, for a minute or so with a prop of several parts. The block then shows the prop in rusty steel, and says which parts it is on"
      },
      {
       "n": "3",
       "do": "**Look:** press ▶ on **Shadow Box**. In the game, is the prop in rusty steel, with its own shape and bumps still there?",
       "expect": "Yes or no"
      },
      {
       "n": "4",
       "do": "Look at the text under **Add to project**. If it names parts, write one of them in New material's **Part** and press ▶ on New material. With a prop of one part, change **Repeats** to 8 instead",
       "expect": "Only that part is rusty and the others are as they were; or the rust is finer. No picture is paid for again"
      },
      {
       "n": "5",
       "do": "Write \"nose\" in **Part** and press ▶",
       "expect": "The block is red and says which parts there are. Empty **Part** again"
      },
      {
       "n": "6",
       "do": "Change **Shine** to Glossy and turn **Metal** on. Press ▶ on **Shadow Box** and agree",
       "expect": "New material runs, then the Shadow Box. The prop shines like metal in the game"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "Steps 2 to 6 passed by EDGEweb's run, 2026-12-30 and 2027-01-01, with a picture from a file, 3 and 6 in the running game. Left: step 1, the owner's.",
     "source": "EDGEfactory docs/testing.md, \"New material (EDGEfactory 0.33.0)\""
    }
   ]
  },
  "F5": {
   "summary": "An assistant such as Claude Code builds, runs and picks in a pipeline, from what the creator asks for.",
   "built": "On main, not released: an assistant reads, makes and changes pipelines on the canvas (EDGEfactory 0.34.0), runs them, looks at the results and picks (EDGEfactory 0.35.0). What a run costs, and what it writes into a project or the game, is asked in VS Code.",
   "left": [
    "The owner's hand tests, FT38 and FT39"
   ],
   "refs": [
    "FT37",
    "FT38",
    "FT39"
   ],
   "links": [
    {
     "label": "How it works",
     "url": "https://edgemodders.github.io/EDGEfactory/assistants.html"
    },
    {
     "label": "The plan",
     "url": "https://edgemodders.github.io/EDGEfactory/build-plan.html"
    },
    {
     "label": "The tests",
     "url": "https://edgemodders.github.io/EDGEfactory/testing.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "An assistant lays out a pipeline: Claude Code builds one from a sentence and changes it (EDGEfactory 0.34.0)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in VS Code",
     "ref": "FT38",
     "time": "10 minutes",
     "cost": "free",
     "what": "Claude Code lays out a pipeline on the canvas from one sentence, reads it back and changes it, and one Ctrl+Z takes it away.",
     "needs": [
      "Claude Code"
     ],
     "before": "close the test window and press F5 again (**Run EDGEfactory**). Leave that window open through step 6. Use a new Claude Code session, outside that window or in it.",
     "steps": [
      {
       "n": "1",
       "do": "In the Blocks view's **...** menu press **Connect an Assistant (MCP)...**, then **Connect Claude Code**, though it says **connected** already. Then start a new Claude Code session",
       "expect": "A message says EDGEfactory is connected. This gives Claude Code the new tools"
      },
      {
       "n": "2",
       "do": "Ask it: \"Make me an EDGEfactory pipeline called drum that turns a description of a rusty oil drum into a prop in my project.\" Allow the EDGEfactory tools if it asks",
       "expect": "A canvas **drum** opens in the test window with every block in view, wired from the words to **Add to project**. None is red. Nothing runs, and no price is asked. Claude Code says what is left for you, such as your project's folder"
      },
      {
       "n": "3",
       "do": "**Look:** is it laid out so that you can follow it from left to right?",
       "expect": "Yes or no"
      },
      {
       "n": "4",
       "do": "Click the canvas and press Ctrl+Z once, then Ctrl+Y once",
       "expect": "All the blocks go at once, and all come back"
      },
      {
       "n": "5",
       "do": "Change the words in **Text** yourself. Ask: \"What does drum say in its Text now, and what is still missing in it?\"",
       "expect": "It says your new words, and what is still missing"
      },
      {
       "n": "6",
       "do": "Ask: \"Put an Upscale between the picture and the views in drum.\"",
       "expect": "An **Upscale** comes between the two, the blocks after it move to the right, and the wires go through it"
      },
      {
       "n": "7",
       "do": "Close the test window, and any other with EDGEfactory in it. Ask: \"What is in drum?\"",
       "expect": "It says EDGEfactory is not open, and to open VS Code"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "By script, with the script in the assistant's place. Not yet with a real assistant.",
     "source": "EDGEfactory docs/testing.md, \"An assistant lays out a pipeline (EDGEfactory 0.34.0)\""
    },
    {
     "name": "An assistant runs a pipeline and picks: Claude Code runs one, looks at three pictures and chooses (EDGEfactory 0.35.0)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in VS Code",
     "ref": "FT39",
     "time": "10 minutes",
     "cost": "about $0.13",
     "what": "Claude Code builds a small pipeline, runs it after the price is agreed to, picks the most worn of three pictures and says why. A no to the price, and to playing an effect in the game, stops it.",
     "needs": [
      "Claude Code",
      "An OpenAI key"
     ],
     "before": "close the test window and press F5 again (**Run EDGEfactory**). The game is not needed.",
     "steps": [
      {
       "n": "1",
       "do": "In the Blocks view's **...** menu press **Connect an Assistant (MCP)...**, then **Connect Claude Code**, though it says **connected** already. Then start a new Claude Code session",
       "expect": "A message says EDGEfactory is connected. This gives Claude Code the new tools"
      },
      {
       "n": "2",
       "do": "Ask it: \"Make me an EDGEfactory pipeline called worn: a description of an old crate, three pictures of it, a Pick, and an Upscale of the one picked. Then run it, and pick the one that looks most worn.\" Allow the EDGEfactory tools if it asks",
       "expect": "The canvas **worn** opens. Then VS Code asks about 3 calls to OpenAI, with the price and \"An assistant started this run\". Do not answer yet: within half a minute Claude Code says that VS Code waits for you"
      },
      {
       "n": "3",
       "do": "Press **Make 3 Pictures**. If Claude Code stopped, tell it \"I said yes\"",
       "expect": "The pictures come in the block and in the Pick. Claude Code picks one, says which and why, and Upscale runs on with it, with no more questions"
      },
      {
       "n": "4",
       "do": "**Look:** is the one it picked the most worn of the three?",
       "expect": "Yes or no"
      },
      {
       "n": "5",
       "do": "Ask: \"Make three more.\" When VS Code asks the price, press **Cancel**",
       "expect": "Nothing runs. Claude Code says that you said no, and does not ask again by itself"
      },
      {
       "n": "6",
       "do": "Ask: \"Add an EDGEfx effect made from the picture in worn, and play it in the game.\"",
       "expect": "VS Code asks \"Let an assistant's run write into your project or the game?\", and names **EDGEfx: Play in the game**. Press **Cancel**: nothing runs, and Claude Code says so"
      }
     ],
     "report": "Pass or Fail at each step on the Current Tests page, then tell the EDGEfactory session",
     "result": "By script, with the script in the assistant's place and stand-ins for OpenAI and EDGEfx. Not yet with a real assistant.",
     "source": "EDGEfactory docs/testing.md, \"An assistant runs a pipeline and picks (EDGEfactory 0.35.0)\""
    }
   ]
  }
 }
};
