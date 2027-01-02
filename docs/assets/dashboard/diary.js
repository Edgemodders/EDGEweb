window.EDGE_DIARY = {
  "about": "The Dev Diary (docs/diary.html): what the EDGE tools got done, day by day, newest first. One day is one calendar day on the owner's clock. At most 10 bullets a day, each of at most 3 short sentences, in plain words for players and modders. Written by the EDGEweb session from the night's results and the day's commits: python tools/dashboard/diary.py <date> lists them, and python tools/dashboard/diary.py --check checks this file. A day still running has soFar: true.",
  "days": [
    {
      "date": "2027-01-02",
      "soFar": true,
      "bullets": [
        { "tools": ["REDcode"], "text": "Take game objects out of the city from REDcode's 3D view: pick one, press Remove, and it goes into a scene that EDGEbuilder packs as a mod. Seven of its nine editor steps passed, and the last two are being mended. Its packed mod is not tried in the game yet." },
        { "tools": ["REDcode"], "text": "A new switch in the 3D view hides the rough stand-in models the game shows from far away, or draws them as ghosts. It passed all six steps, with 244,000 objects on screen at the end." },
        { "tools": ["EDGEquest"], "text": "Happenings passed their editor test, all steps, after four small mends the same night. Two steps in the game are left." },
        { "tools": ["EDGEdeck"], "text": "EDGEdeck warns when a mod from EDGEmods needs something that is switched off, such as Cyber Engine Tweaks, and when a deploy takes it out. Both tests passed. It goes out with the next version." },
        { "tools": ["EDGEspace"], "text": "The Blackwall's third style passed in the editor: a wall of small glyphs that scramble." },
        { "tools": ["EDGEdb", "EDGEmat", "EDGEwave"], "text": "Passed too: EDGEdb opens a page's file in the tool made for it, EDGEmat's two last checks for 0.6.0, and EDGEwave's sound bank pages on the released version." },
        { "tools": ["REDnode"], "text": "REDnode 0.107.7 is built with a fix for a crash: some of the game's functions ended the game when a mod called them. It still needs its run in the game." }
      ]
    },
    {
      "date": "2027-01-01",
      "bullets": [
        { "tools": ["EDGEdeck", "EDGEhack", "EDGEwave", "EDGEfx"], "text": "Four releases: EDGEdeck 0.38.1, EDGEhack 0.1.8, EDGEwave 0.7.0 and EDGEfx 0.1.1. EDGEfx can now burst an object into shards, and shows an effect as parts you can switch off or change one by one. Most of them now free the memory their game reader held once it sits idle." },
        { "tools": ["REDcode"], "text": "New perks, moved perks, extra levels and a whole perk screen of a mod's own passed in the game: V's points and health came out right, and a save still works after the mod is taken out. Spent points on a mod's extra levels are lost then, so refund them first." },
        { "tools": ["EDGEdirector"], "text": "V can be an actor in a scene: 7,610 of the game's animations fit V. It passed in the editor and in the game, where V is given back at once after Stop. Loading a save now ends a running scene." },
        { "tools": ["EDGEspace"], "text": "The Blackwall passed in the game, all 14 steps: it shows from 400 metres away, stops V, and saves made inside the level load again. It comes in two styles, columns and dots, and a third one of scrambling glyphs passed its first try in the game." },
        { "tools": ["EDGEfab"], "text": "Keep as Painted passed: give a part one of the game's materials and keep a label on it as it was painted. A watch, a ring and a pouch made in EDGEfab now stay on V in first person when glasses change, after five tries. EDGEfab can also install the Shadow Box by itself." },
        { "tools": ["EDGEquest"], "text": "Happenings, first step: a small thing that happens when V walks by a place, such as a line V says. It passed in the game: each plays once, where and when it should." },
        { "tools": ["REDcode"], "text": "Menu themes color the world map, and their fonts work in Russian and Polish too. The game's start and Escape menus can be made without the red logo behind them. All of it passed in the game." },
        { "tools": ["REDcode"], "text": "Other tools can now work inside REDcode's 3D view of the city: move their things with handles, show their own lists, and let an assistant point at a place. Right-click a game file, and Open In lists the EDGE tools that can open it." },
        { "tools": ["EDGEfactory", "EDGEmat"], "text": "A prop made on EDGEfactory's canvas stands in the game's Shadow Box in 11 seconds, with a new material made from a picture. EDGEmat's own surfaces look right beside the game's." },
        { "tools": ["EDGEmods", "EDGEdb", "EDGEwave"], "text": "A new Project view in EDGEmods shows the mod you have open in REDcode. EDGEdb's explorer, map and heatmap open inside VS Code. EDGEwave finds sounds by the game's own things and radio stations." }
      ]
    },
    {
      "date": "2026-12-31",
      "bullets": [
        { "tools": ["REDbridge", "EDGEbuilder", "EDGEwave", "EDGEhack"], "text": "Four releases: REDbridge 0.26.0, EDGEbuilder 0.14.2, EDGEwave 0.6.0 and EDGEhack 0.1.7. EDGEbuilder can now take a game object out of the city together with its collision and what stands on it." },
        { "tools": ["REDcode"], "text": "Three new editors for the game's own look: ads in the city, the start of the game and its main menu, and the colors and fonts of its menus. Most of their tests passed the same day." },
        { "tools": ["REDcode"], "text": "The game's perk trees can be changed: move, swap and link perks, or draw a whole new perk screen. The editor half passed its tests. New perks in the game's own trees are built and wait for theirs." },
        { "tools": ["EDGEfab"], "text": "Buildings are done: one made in EDGEfab stood in the real city, solid enough to stop a car. Fit on Body also arrived, which puts a prop on V's body as something to wear." },
        { "tools": ["EDGEspace"], "text": "Cyberspace levels gained solid objects, objects V can walk on, and a Blackwall that stops V. The first two passed in the game, the Blackwall in part." },
        { "tools": ["EDGEfx"], "text": "Shatter breaks a shape into burning pieces that burst, fall or drift. It passed all ten steps. The crash behind it is understood too: one particle system holds 15 pieces safely and crashed at 20." },
        { "tools": ["EDGEmobile", "REDnode"], "text": "V's phone works by hand in the game: one key takes it out, and its screen takes clicks. REDnode's new immersive mode shows only the phone while it is in use. The last looks are still open." },
        { "tools": ["EDGEdirector"], "text": "A shot can travel along a path in the set, or take its moves from an animation's own camera. Both passed their tests in the editor." },
        { "tools": ["EDGEdb", "EDGEdeck", "EDGEmap", "EDGEquest"], "text": "Passed: EDGEdb's first look in VS Code, EDGEmobile's phone apps as mods in EDGEdeck, EDGEmap's terrain editor, and a quest sound that waits for its radio to load." },
        { "tools": ["EDGEweb"], "text": "This Dev Diary started. The wiki gained sections for EDGEmobile and EDGEphone, still drafts, and a good dozen new pictures." }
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
