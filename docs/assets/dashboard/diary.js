window.EDGE_DIARY = {
  "about": "The Dev Diary (docs/diary.html): what the EDGE tools got done, day by day, newest first. One day is one calendar day on the owner's clock. At most 10 bullets a day, each of at most 3 short sentences, in plain words for players and modders. Written by the EDGEweb session from the night's results and the day's commits: python tools/dashboard/diary.py <date> lists them, and python tools/dashboard/diary.py --check checks this file. A day still running has soFar: true.",
  "days": [
    {
      "date": "2026-12-31",
      "soFar": true,
      "bullets": [
        { "tools": ["EDGEdirector"], "text": "A shot can travel along a path in the set, or take its moves from an animation's own camera. Both passed their editor tests after small mends in the night." },
        { "tools": ["REDcode"], "text": "Other tools can now draw their own things in the 3D view of the city. It held 60 frames a second with 5,000 chairs. The part that reads the game's files also closes after 30 quiet minutes, which frees memory." },
        { "tools": ["EDGEmap"], "text": "The terrain editor passed its test: brushes for shaping the ground, water, and real-world heights brought in from a file." },
        { "tools": ["EDGEmat"], "text": "A picture can become a new material on just one part of a prop. Two faults turned up in testing and were mended the same night." },
        { "tools": ["REDbridge"], "text": "Built: terrain with a surface you can see. It is the second step, after ground that V can stand on." },
        { "tools": ["EDGEfx"], "text": "Found a strong lead on a crash with bursts of flying pieces. None of the game's own particle systems has more than 15 emitters, and both bursts that crashed had 20." },
        { "tools": ["EDGEwave"], "text": "The packaged 0.6.0 passed its last check before release." },
        { "tools": ["REDnode", "EDGEbuilder", "EDGEdirector", "EDGEmobile", "EDGEspace", "EDGEfab", "HongKong"], "text": "Eight new builds went into the game here, ready for the next round of tests there. REDnode 0.107.1 is the largest." },
        { "tools": ["EDGEweb"], "text": "This Dev Diary started. On the dashboard, each test that has not passed now links to the page where it can be run." }
      ]
    },
    {
      "date": "2026-12-30",
      "bullets": [
        { "tools": ["REDnode", "REDagent", "EDGEbuilder", "EDGEdeck"], "text": "Four releases: REDnode 0.106.3 with Save Manager 0.1.3, REDagent 0.4.8, EDGEbuilder 0.14.1 and EDGEdeck 0.37.1. EDGEdeck now puts 6,000 files into the game in about 8 seconds, down from about 20." },
        { "tools": ["HongKong", "EDGEmap"], "text": "The Hong Kong map passed all 14 steps of its last test, on the released versions of everything it needs. Its Nexus page is next." },
        { "tools": ["REDcode"], "text": "Lips can be made from a voice on your own PC at no cost, then changed by hand. Find Every Copy lists everywhere in the city a model stands: one soda can has 66,125 copies. The game's six perk screens also open in a tab." },
        { "tools": ["EDGEfab"], "text": "Buildings from words: describe one, swap its pieces, change its look and weather it. The three parts passed their tests, and three finished buildings stood in a real street in the game." },
        { "tools": ["EDGEdirector"], "text": "The camera arrived: shots, cuts and glides on the timeline. It passed in the editor and in the game. Shots that move between keys passed in the editor too." },
        { "tools": ["EDGEspace"], "text": "A cyberspace level full of objects works in the game, seen from up to 2 km away. Solid objects that V can bump into are built and wait for their test." },
        { "tools": ["EDGEquest"], "text": "Show in Sector View puts a quest's map markers and trigger areas in a 3D view of the city. All 7 steps passed." },
        { "tools": ["EDGEfactory"], "text": "A real run went from words to a finished 3D model. New blocks turn a model into a game prop, add it to a project and pack it as a mod." },
        { "tools": ["EDGEhack", "EDGEmobile"], "text": "A quickhack can play its own visual effect when it lands, tested in the game. On V's phone, switching apps passed, and characters in Chooms! now post by themselves." },
        { "tools": ["REDbridge"], "text": "A new stretch of road, a traffic lane with cars on it, a light, a cable and a ramp all worked in the game. That completes its scene test, all seven steps." }
      ]
    },
    {
      "date": "2026-12-29",
      "bullets": [
        { "tools": ["EDGEspace"], "text": "For the first time, a level made in the EDGEspace editor was visited in the game. The jack-in trip and lights seen from afar passed too." },
        { "tools": ["EDGEmobile"], "text": "V can hold the phone in hand, with a live screen on it. The test passed in the game, a loaded save included." },
        { "tools": ["EDGEquest"], "text": "Phone calls and copied scenes passed their tests in the game. A fight now interrupts a call, and the caller rings back, as in the game's own quests." },
        { "tools": ["EDGEfab"], "text": "Add Motion makes a prop spin, swing, bob or slide by itself, in the editor and in the game. Match Materials, which finds the game's own material for each part of a model, passed its last steps." },
        { "tools": ["EDGEfx"], "text": "A color picked for a fire now plays as picked: red is red, and blue no longer leans to cyan. Signs drawn in the air by a fingertip passed as well." },
        { "tools": ["EDGEdirector", "EDGEwave"], "text": "Game sounds in a scene's preview start on time, because they are fetched ahead. Actors wait for their last line to end before the next one. Three long tests in the game passed in full." },
        { "tools": ["EDGEnpc"], "text": "EDGEnpc can read a clothing mod and list its pieces for a character, with the bodies each one fits." },
        { "tools": ["REDnode"], "text": "Test sessions passed: the player ticks which tools an assistant may use in the game, and for how long. A new tool can also tell which sounds the game really played." },
        { "tools": ["REDcode"], "text": "A line made in REDcode was spoken in the game with its own voice file." },
        { "tools": ["EDGEweb"], "text": "The wiki gained fifteen pictures from the running game and six of Claude Code using the EDGE tools." }
      ]
    },
    {
      "date": "2026-12-28",
      "bullets": [
        { "tools": ["REDnode", "REDagent"], "text": "Two releases: REDnode 0.105.1, with REDswap 1.1.3 and Mod Editor 0.3.2, and REDagent 0.4.7." },
        { "tools": ["REDnode"], "text": "Fixed a crash when an app was closed while a person was speaking. Test sessions now cover more: the player ticks which of REDnode's windows an assistant may use." },
        { "tools": ["EDGEspace"], "text": "The level editor, the Desk and Bake Level passed all their editor tests. In the game, a level's own sun and lights work, and the netrunner chairs fit V. The app that opens levels in the game had its first build." },
        { "tools": ["EDGEnpc"], "text": "See in Game shows the whole character you are designing in the running game, face and clothes included." },
        { "tools": ["EDGEdirector"], "text": "Rain that starts and ends with a clip passed in the game. So did an animation made in REDcode, played by a person in a scene." },
        { "tools": ["REDcode", "EDGEanim"], "text": "A made line gets its game sound file by itself. EDGEanim offers updates of its app for the game and installs them through EDGEdeck." },
        { "tools": ["EDGEfactory"], "text": "Image to 3D makes a textured model from four pictures. The Judge and Yes or No blocks passed their tests with the first real calls to a model." },
        { "tools": ["EDGEquest"], "text": "The Storyboard, a quest drawn as a graph of beats, passed its test, together with the Library of kept quests." },
        { "tools": ["EDGE"], "text": "A search that is on now shows as a filled magnifier. It passed in ten tools the same night." },
        { "tools": ["EDGEweb"], "text": "The dashboard got a bar chart of each tool's open tests, and test pages got a button that hands a test to the EDGEweb session. The wiki gained 25 pictures from the running game." }
      ]
    },
    {
      "date": "2026-12-27",
      "bullets": [
        { "tools": ["REDnode"], "text": "Three things passed in the game: keys a mod can use while you play, screens in the world you can click, and effects a mod can play. A first trial of apps drawn by the game itself also passed." },
        { "tools": ["EDGEfactory"], "text": "New blocks: Judge picks the best of several results, and Yes or No sends the flow one way or the other. Pipelines now save themselves, and a finished block offers to run what comes after it. Six hand tests passed." },
        { "tools": ["EDGE"], "text": "Connect an Assistant learned five more apps in ten tools: Claude Desktop, Gemini CLI, Cursor, Windsurf and OpenCode. A copy of the app's settings is kept before anything changes." },
        { "tools": ["EDGEguide", "EDGEkit"], "text": "In EDGEkit, a tour can draw a ring round the button it means, with a short note beside it." },
        { "tools": ["REDcode", "EDGEanim"], "text": "EDGEanim offers to install its app for the game when it is missing." },
        { "tools": ["EDGEfx"], "text": "Built a trial of effects that make sound, with the game's own sounds and a custom one." },
        { "tools": ["EDGEdb"], "text": "The cleaned database was loaded and checked in full: 347 tables, every row counted." }
      ]
    },
    {
      "date": "2026-12-26",
      "bullets": [
        { "tools": ["EDGEmods"], "text": "Publishing a mod straight from VS Code is built, on the site and in the extension." },
        { "tools": ["EDGEmobile"], "text": "The phone got a home bar, home screen pages and apps that stay open, plus a guide and a sample app for modders. The first build of the phone in V's hand followed the same day." },
        { "tools": ["EDGEspace"], "text": "Bake Level is built: it writes a level's game files into your project, with its floor, sky, sun and darkness." },
        { "tools": ["EDGEfactory"], "text": "Effects made, changed and played in the running game from the canvas, through EDGEfx. Run from Here starts a pipeline in the middle, and every block has its own icon." },
        { "tools": ["EDGEquest"], "text": "The Storyboard became a graph you wire by dragging. A Library view keeps quests to use again." },
        { "tools": ["EDGEmap"], "text": "The terrain editor was planned and its core built: the terrain file, real-world heights, and the brushes." },
        { "tools": ["REDnode"], "text": "Built for mods: keys that work with the overlay closed, and clicks on a screen in the world." },
        { "tools": ["REDbridge"], "text": "Traffic lanes can be read from the game and built anew." },
        { "tools": ["EDGE"], "text": "Connect an Assistant in eleven tools now lists each assistant found on the PC, with its state." },
        { "tools": ["EDGE"], "text": "A safety rule for every tool: a script clears only a folder it made itself. Most tools' scripts were changed the same day." }
      ]
    },
    {
      "date": "2026-12-25",
      "bullets": [
        { "tools": ["EDGEnpc"], "text": "The Character Designer moved out of EDGEfab and became a tool of its own: EDGEnpc." },
        { "tools": ["EDGEfab"], "text": "A character made in the Character Designer passed its test in the game, with a face that moves." },
        { "tools": ["EDGEfab"], "text": "Match Materials reads what is painted on a model. Rust and grime come back as the game's own layers, and drawings as decals." },
        { "tools": ["EDGEmat"], "text": "Matching a picture now makes the exact color, and a flat part stays flat. Large parts such as walls are drawn sharper." },
        { "tools": ["EDGEfactory"], "text": "A pipeline can live inside another one. New blocks edit a picture or turn it into views from several sides, through OpenAI or Google Gemini." },
        { "tools": ["EDGEwave"], "text": "Finding the game's voice lines by their words passed its test." },
        { "tools": ["EDGE"], "text": "Filters behave the same in eleven tools: the funnel is filled while a filter is on, and a folder you fold stays folded." },
        { "tools": ["EDGEweb"], "text": "EDGEmap joined the landing page and the platform page. The release page got a Release button for a tool that is ready." }
      ]
    },
    {
      "date": "2026-12-24",
      "bullets": [
        { "tools": ["REDcode", "EDGEanim"], "text": "The animation view got two or four views at once, positions as numbers to copy and paste, and automatic keys. In the 3D view, a part you select is outlined and its row lights up with it." },
        { "tools": ["EDGEfactory"], "text": "A big day, from version 0.3 to 0.12: groups that fold, drawers, cut and paste, progress on each block, and whole pipelines used as one block. Pictures can also come from Google Gemini." },
        { "tools": ["EDGEwave"], "text": "Sound Search looks through the game's voice lines and sound events in one place." },
        { "tools": ["REDnode"], "text": "REDnode 0.103.0 lets a mod play an effect in the world or on a person." },
        { "tools": ["EDGEhack"], "text": "A quickhack's page has Visuals: pick an effect to play when it lands, where, and for how long." },
        { "tools": ["EDGEfab"], "text": "Edit on a matched part opens its material in EDGEmat beside the 3D view, and changes show on the model as you make them. The first stage of a Linux version is built." },
        { "tools": ["EDGEdb"], "text": "The database's server code was rebuilt with tests, and it signs people in through EDGEmods." },
        { "tools": ["EDGEweb"], "text": "The wiki's EDGEanim pages were checked against its releases and corrected. EDGEdeck and EDGEdirector got thirteen new pictures." }
      ]
    }
  ]
};
