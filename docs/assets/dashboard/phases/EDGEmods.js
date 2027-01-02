window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEmods"] = {
 "checkedBy": "EDGEmods session, 2026-12-27",
 "phases": {
  "R1": {
   "summary": "The `edgemods.json` format: the small file in every mod's repository that says what the mod is, its files and what it needs. A validator explains any problem in plain words.",
   "built": "Built 2026-10-17 on main (`packages/format`, the example in `examples/example-mod`), with automated tests. The format stays \"proposed\" until the owner agrees it.",
   "left": [
    "The owner's review, which is this phase's test: read the format page (docs/manifest.md, linked below) and say what to change, or that it is agreed. It is part of MD1, with the design"
   ],
   "refs": [
    "MD1"
   ],
   "links": [
    {
     "label": "The format",
     "url": "https://edgemodders.github.io/EDGEmods/manifest.html"
    },
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The owner's review of the edgemods.json format (part of MD1)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in a browser, the docs site",
     "ref": "MD1",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "The owner reads the small file every mod's repository carries, and agrees it or says what to change. Until then the format stays \"proposed\".",
     "needs": ["Nothing installed: the format page and the example mod on GitHub"],
     "steps": [
      { "n": "1", "do": "Open **The format** (docs/manifest.md, linked above)", "expect": "Each field of edgemods.json in plain words, with what is required, and which values come from the latest commit and which from a release" },
      { "n": "2", "do": "Open the example, `examples/example-mod/edgemods.json`, in the EDGEmods repository", "expect": "A whole mod's file: name, summary, type, tags, files with their roles, requirements, links" },
      { "n": "3", "do": "**Look:** is anything missing, or asked that a modder should not have to give? (Agreed, or what to change)", "expect": "Your answer, to the EDGEmods session" }
     ],
     "report": "Agreed, or the fields to add, drop or rename.",
     "source": "EDGEmods docs/manifest.md"
    }
   ]
  },
  "R2": {
   "summary": "The registry and its checks: the list of mods on EDGEmods, and the checks (its files, its metadata, a malware scan) every release passes before its files are offered. Since 2026-12-07 the list lives in the website's database and the checks run as the release check.",
   "built": "Built 2026-10-17 (`packages/checks`). Two test mods passed and merged by themselves (pull requests #1 and #4). Since 2026-12-04 the release check runs the same checks on each release. On 2026-12-07 the owner moved the registry into the website's database (PW1): the `registry/` folder, `registry.yml` and the publish pull request are gone.",
   "left": [
    "The owner's review of how the registry works: the registry page (docs/registry.md, linked below), part of MD1. There is no hand test of its own: the test mods' pull requests were its test",
    "Connecting the checks to the live site (the blocklist and recording results): at the deploy, R3h, docs/deploy.md step 7"
   ],
   "refs": [
    "MD1"
   ],
   "links": [
    {
     "label": "The registry",
     "url": "https://edgemodders.github.io/EDGEmods/registry.html"
    },
    {
     "label": "Deploy, step 7",
     "url": "https://edgemodders.github.io/EDGEmods/deploy.html"
    }
   ],
   "tests": [
    {
     "name": "End-to-end publish of a test mod",
     "status": "passed",
     "ranBy": "script",
     "result": "2026-10-17: the test mod's pull request #1 passed the checks and merged by itself."
    },
    {
     "name": "The release check on GitHub's runner, with ClamAV, for the REDnode test mod (report only, the site not live)",
     "status": "passed",
     "ranBy": "script",
     "result": "Run 47454131134 on 2026-12-04: passed, ClamAV clean. Recording on the live site waits for R3h.",
     "source": "EDGEmods docs/registry.md, \"The release check\""
    },
    {
     "name": "The release check asks the server's blocklist (POST /api/v1/blocklist/check) and records its result on the live site",
     "status": "passed",
     "ranBy": "script",
     "where": "on GitHub, with the live site",
     "what": "Runs by itself for each release the site has no result for.",
     "result": "Passed on edgemods.ai on 2026-12-19 (deploy step 7): the release checks for both test mods (runs 50463666246 and 50463663774) asked the site's registry and blocklist, ClamAV clean, and their passing results were recorded; both mods then showed with checking false. (The merge checks became the release check on 2026-12-07.)",
     "source": "EDGEmods docs/deploy.md, step 7"
    },
    {
     "name": "The owner's review of how the registry works (part of MD1)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in a browser, the docs site",
     "ref": "MD1",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The owner reads how a mod gets on EDGEmods and stays safe, and agrees it or says what to change.",
     "needs": ["Nothing installed: the registry page on the docs site"],
     "steps": [
      { "n": "1", "do": "Open **The registry** (docs/registry.md, linked above)", "expect": "How a mod joins EDGEmods (Add a mod, publishing from VS Code, an assistant), the registry in the website's database, and the release check" },
      { "n": "2", "do": "Read **The release check**", "expect": "What every release passes before its files are offered: its files, its edgemods.json, the blocklist and a malware scan, with the result recorded on the site" },
      { "n": "3", "do": "**Look:** is this how EDGEmods should let mods in? (Agreed, or what to change)", "expect": "Your answer, to the EDGEmods session" }
     ],
     "report": "Agreed, or the points to change.",
     "source": "EDGEmods docs/registry.md"
    }
   ],
   "updated": "2027-01-01"
  },
  "R3d": {
   "summary": "Downloads on the website: signed in, anyone downloads any file of a mod. Each download counts once per person, file and day; mods show their counts; the Account page lists what you downloaded and says when a newer version is out.",
   "built": "Built 2026-11-21 on main, with automated tests. On a PC a download goes straight to GitHub. On the server nginx streams it at the free speed (3 MB/s to start); that part is untested until the deploy.",
   "left": [
    "The owner's Downloads test on this PC",
    "Free-speed downloads through nginx, at the deploy (R3h), by the server's session",
    "The free download speed is the owner's to set (MD2)"
   ],
   "refs": [
    "MD2"
   ],
   "notes": "There is no limit on how many mods anyone downloads (the owner, 2026-11-21): free accounts are limited in speed only.",
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#1-downloads-on-this-pc"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Downloads on this PC: sign in, download the test mod, counted once a day, Downloaded mods (R3d)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "in the browser, with the website on this PC",
     "time": "about 5 minutes, plus the setup",
     "cost": "nothing",
     "what": "A download needs a sign-in, counts once per person, file and day, and shows in Downloaded mods.",
     "needs": [
      "The website on this PC (see Before)",
      "Any EDGEmods account: GitHub, Google or email"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.\nOn a PC a download goes straight to the file on GitHub; the free speed limit works only through nginx on the server.",
     "steps": [
      {
       "n": "1",
       "do": "Signed out, open http://localhost:8800/mods/edgemods-test-mod",
       "expect": "The button reads **Sign in to download**, the Files tab has no Download link, and Downloads shows a number: note it",
       "done": true
      },
      {
       "n": "2",
       "do": "**Sign in to download**, sign in, then **Manual download** on the same page",
       "expect": "The browser saves `edgemods-test-mod-1.0.0.zip`. Reload: Downloads is one more than in step 1"
      },
      {
       "n": "3",
       "do": "On the **Files** tab, **Download** the same file again",
       "expect": "The file again; reload, and Downloads has not changed"
      },
      {
       "n": "4",
       "do": "Your name at the top right › **Downloaded mods** (http://localhost:8800/me?tab=downloads)",
       "expect": "The tab reads **Downloaded mods (1)**. A row for EDGEmods Test Mod: Your version 1.0.0, Status **Up to date**"
      },
      {
       "n": "5",
       "do": "**Browse**, sort menu **Most downloaded**",
       "expect": "EDGEmods Test Mod first"
      }
     ],
     "report": "The step that went otherwise, and what the page said.",
     "result": "Passed by EDGEweb's run on 2026-12-29 (73e0c7c): steps 1 to 5 with a throwaway account on the PC's site and the owner's yes to downloading the test mod (Downloads 2 to 3, a second download the same day not counted, Downloaded mods (1) Up to date, Most downloaded first). Before that, step 1 as expected by script on 2026-12-04 (EDGEweb's session, at 9a95e33, a scratch site with no sign-in): \"Sign in to download\", Downloads 0, and on the Files tab \"Sign in to download or install\" with no Download link. Steps 2 to 5 need a real sign-in.",
     "source": "EDGEmods docs/testing.md, test 1"
    },
    {
     "name": "Free-speed downloads through nginx on the server (R3d, deploy/nginx/edgemods-downloads.conf)",
     "status": "not run",
     "where": "on the server, at the deploy",
     "what": "nginx streams a download from GitHub at the free speed without keeping it on the server's disk. The server's session runs it during the deploy.",
     "steps": [
      {
       "n": "1",
       "do": "Download a file while signed in",
       "expect": "It arrives at about `EDGEMODS_FREE_SPEED` MB a second"
      },
      {
       "n": "2",
       "do": "During a download, `sudo ls /var/lib/nginx/tmp/proxy` (or the distribution's proxy temp folder)",
       "expect": "Empty"
      },
      {
       "n": "3",
       "do": "If downloads fail, read the resolver and CA bundle lines in `/etc/nginx/edgemods/edgemods-downloads.conf`, then `sudo tail /var/log/nginx/error.log`",
       "expect": "The cause"
      }
     ],
     "result": "Waits for the deploy (R3h).",
     "source": "EDGEmods docs/deploy.md, step 4, \"Also check\""
    }
   ]
  },
  "R3e": {
   "summary": "The Admin page: look over new releases, hide, block or show a mod, mark it 18+, block accounts, GitHub accounts and repositories, close players' reports, and a log of every admin action.",
   "built": "Built 2026-11-21 on main, with automated tests only. The merge checks will ask the site's blocklist from the deploy on.",
   "left": [
    "The owner's Admin test on this PC",
    "Left out on purpose for now: removing a mod from the registry (a pull request from the App) and tag or type overrides"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#2-admin-on-this-pc"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Admin on this PC: spot review, hide and show a mod, close a report, block and unblock a repository, the log (R3e)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the browser, with the website on this PC",
     "time": "about 10 minutes, plus the setup",
     "cost": "nothing",
     "what": "An admin looks over releases, hides and shows a mod, closes a report, blocks and unblocks a repository, and sees each action in the log.",
     "needs": [
      "The website on this PC (see Before), and the Downloads test done, so there is a download",
      "Signed in as an admin: a verified email listed in `EDGEMODS_ADMINS` in `.env` (it is filled). Sign in with Google or email, not GitHub: Auth0 marks a GitHub sign-in's email as not verified",
      "A private browser window, signed out, to see what visitors see",
      "The internet, for step 7 (it asks GitHub for the repository's number)"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.\nThe test changes only `data/site.db` on this PC, nothing on GitHub, and its own steps put everything back.",
     "steps": [
      {
       "n": "1",
       "do": "Your name at the top right › **Admin** (http://localhost:8800/admin)",
       "expect": "Tabs Overview, Mods, Users, Reviews, Reports (0), Blocklist (0), Log. Tiles: Mods live 2, Downloads at least 1, Free speed \"not applied: this server sends downloads to GitHub\". Spot review lists the test mods' releases not yet marked reviewed (on a fresh `data/site.db`, both)"
      },
      {
       "n": "2",
       "do": "In Spot review, **Reviewed** on EDGEmods Test Mod (skip if it is not listed)",
       "expect": "\"Marked as reviewed.\" and its row leaves the list"
      },
      {
       "n": "3",
       "do": "**Mods** tab, EDGEmods Test Mod's row: action **Hide**, reason `hand test`, **Apply**",
       "expect": "\"The mod is hidden from the site. Its registry file stays.\" and Status Hidden. In the private window, http://localhost:8800/mods/edgemods-test-mod says \"Nothing here\", and the home page shows 1 mod"
      },
      {
       "n": "4",
       "do": "The same row: **Show again**, **Apply**",
       "expect": "\"The mod shows again (if nothing else hides it).\" and Status Live; in the private window the page is back"
      },
      {
       "n": "5",
       "do": "On the test mod's page, open **Report this mod**, pick **Does not work**, write `hand test`, **Send report**",
       "expect": "\"Thanks: your report went to the EDGEmods admins.\" The Admin page's tab reads **Reports (1)**"
      },
      {
       "n": "6",
       "do": "**Reports (1)**: write `hand test, nothing wrong` and **Close**",
       "expect": "\"The report is closed.\" and the report moves under Closed"
      },
      {
       "n": "7",
       "do": "**Blocklist**: pick **Repository**, write the test mod's repository as `owner/name` (the mod page's **GitHub** link shows it), reason `hand test`, **Block**",
       "expect": "\"The repository is blocked: its mods are hidden.\" and **Blocklist (1)**; in the private window the mod page says \"Nothing here\""
      },
      {
       "n": "8",
       "do": "**Unblock** on that row",
       "expect": "\"Taken off the blocklist.\" and the mod page is back"
      },
      {
       "n": "9",
       "do": "**Users**: find your own row",
       "expect": "It says \"You\", with no Block button"
      },
      {
       "n": "10",
       "do": "**Log**",
       "expect": "Steps 2 to 8 (not the report, which a player sends), newest first, each with who did it"
      }
     ],
     "report": "The step that went otherwise, and what the page said.",
     "result": "Passed by EDGEweb's run on 2026-12-30 (7a0eaa9): all 10 steps with a throwaway admin on the PC's site (edgemods-test-account.mjs add --admin, the site started with EDGEMODS_ADMINS set to its email only; removed afterwards).",
     "source": "EDGEmods docs/testing.md, test 2"
    }
   ]
  },
  "R4c": {
   "summary": "Installing from EDGEmods: the website's Mod manager button, a mod's tab in VS Code or a command installs a mod with every mod it needs through EDGEdeck, all or nothing, after one question. Each file is checked against its SHA-256 first.",
   "built": "Built 2026-11-26 on main, against EDGEdeck 0.34. Tested against a stand-in site and a stand-in EDGEdeck. Not released: the extension has no release yet.",
   "left": [
    "The owner's install test (MD7)"
   ],
   "refs": [
    "MD7"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#3-install-through-edgedeck"
    },
    {
     "label": "Dev setup: the extension",
     "url": "https://edgemodders.github.io/EDGEmods/dev-setup.html#try-the-extension-on-this-pc"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Install the test mod through EDGEdeck from the website's Mod manager button, deploy it and see it in the game; install it again (already there); ask Claude Code to install it with mods_install (R4c)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the browser, VS Code and the game",
     "ref": "MD7",
     "time": "about 15 minutes, plus the setup",
     "cost": "nothing",
     "what": "The website's Mod manager button goes all the way into EDGEdeck, and the mod runs in the game.",
     "needs": [
      "The website on this PC (see Before)",
      "VS Code with EDGEdeck 0.34 or newer and this repository's build of the EDGEmods extension (EDGEmods docs/dev-setup.md, \"Try the extension on this PC\": `npm run build`, then `npm run package` in `extensions/edgemods`, then `code --install-extension dist/edgemods-0.1.1.vsix --force`)",
      "In VS Code's user settings: `\"edgemods.site\": \"http://localhost:8800\"`",
      "Signed in to EDGEmods in VS Code (**EDGEmods: Sign in**) and on the website",
      "Cyber Engine Tweaks in the game, for step 2",
      "Claude Code with the EDGEmods MCP server, for step 4 (the Claude Code test's step 1 adds it)"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.\nStep 2 deploys into the game folder through EDGEdeck; EDGEdeck's undo takes it out again. Windows may only flash VS Code's taskbar button instead of bringing it forward: look there.",
     "steps": [
      {
       "n": "1",
       "do": "On the website, the test mod's **Mod manager** button",
       "expect": "VS Code opens the mod's tab and asks \"Install EDGEmods Test Mod 1.0.0?\", naming Cyber Engine Tweaks as something to get by hand. Say **Install**: EDGEdeck lists the mod, on, and the tab's toolbar says \"In EDGEdeck: 1.0.0, not deployed yet\""
      },
      {
       "n": "2",
       "do": "**Deploy now**, then start the game",
       "expect": "The line `EDGEmods test mod loaded` in the Cyber Engine Tweaks console"
      },
      {
       "n": "3",
       "do": "Install again from the mod's tab",
       "expect": "\"is in EDGEdeck already, turned on\""
      },
      {
       "n": "4",
       "do": "In Claude Code with the EDGEmods MCP server, ask for the test mod to be installed",
       "expect": "`mods_install` says it was sent, and VS Code asks the same question as in step 1"
      }
     ],
     "after": "In EDGEdeck, turn the test mod off and deploy, or undo the deploy, if you do not want its console line.",
     "report": "The step that went otherwise, the message, and the last lines of the **EDGEmods** output channel.",
     "result": "Not run by the owner. EDGEweb's scripted runs (2026-11-27 to 2026-11-30) took the install link as far as the sign-in, with and without EDGEdeck.",
     "source": "EDGEmods docs/testing.md, test 3"
    }
   ]
  },
  "R4d": {
   "summary": "The EDGEmods MCP server: an assistant (Claude Code, or an agent in VS Code) searches mods, reads a mod's details and install plan, and hands an install to VS Code, where the player confirms it.",
   "built": "The read-only tools built 2026-11-22, `mods_install` on 2026-11-26, on main. The server asks the site as a visitor, with no sign-in of its own.",
   "left": [
    "The owner's test with a real assistant"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#4-an-assistant-installs-the-test-mod"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "In Claude Code: find the test mod, its plan, and hand its install to VS Code with mods_install (R4d)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in Claude Code and VS Code",
     "time": "about 10 minutes, plus the setup",
     "cost": "a few Claude Code messages",
     "what": "An assistant finds a mod, explains what it needs and hands the install to VS Code, through the EDGEmods MCP server. Steps 5 and 6 (RV5): its reviews through `mods_reviews`, and the side panel's Highest rated list.",
     "needs": [
      "The website on this PC (see Before)",
      "VS Code with EDGEdeck 0.34 or newer and this repository's build of the EDGEmods extension (EDGEmods docs/dev-setup.md, \"Try the extension on this PC\": `npm run build`, then `npm run package` in `extensions/edgemods`, then `code --install-extension dist/edgemods-0.1.1.vsix --force`)",
      "In VS Code's user settings: `\"edgemods.site\": \"http://localhost:8800\"`",
      "Signed in to EDGEmods in VS Code (**EDGEmods: Sign in**) and on the website",
      "Claude Code"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.",
     "steps": [
      {
       "n": "1",
       "do": "In VS Code, **EDGEmods: Connect an Assistant (MCP)...** › **Connect Claude Code** (or **Copy the Claude Code command** and run it in a terminal)",
       "expect": "\"EDGEmods is connected to Claude Code\", and `claude mcp list` lists `edgemods` as connected"
      },
      {
       "n": "2",
       "do": "In a new Claude Code session, ask \"Find me a test mod on EDGEmods\"",
       "expect": "It uses `mods_search` and names EDGEmods Test Mod and EDGEmods Test HUD. Claude Code asks before each tool's first use: allow it"
      },
      {
       "n": "3",
       "do": "Ask \"What does EDGEmods Test Mod need, and what will installing it do?\"",
       "expect": "It uses `mods_info` or `mods_plan`: one mod to install, and Cyber Engine Tweaks to get by hand from Nexus. It does not name the mod's repository"
      },
      {
       "n": "4",
       "do": "Ask it to install the mod",
       "expect": "`mods_install` says the request was sent to VS Code and the answer shows there. VS Code asks \"Install EDGEmods Test Mod 1.0.0?\", or after the install test says it is in EDGEdeck already. Nothing installs before you answer in VS Code"
      },
      {
       "n": "5",
       "do": "(RV5) Ask \"What do players think of EDGEmods Test Mod?\"",
       "expect": "It uses `mods_reviews`: the mod is not rated yet (0 of 3 reviews), and no reviews yet. It does not offer to write a review"
      },
      {
       "n": "6",
       "do": "(RV5) In VS Code's EDGEmods side panel, pick the **Highest rated** list",
       "expect": "Look: does the list show the two test mods, with no score box on their pictures (they have no reviews)?"
      }
     ],
     "report": "What the assistant said at each step, and whether VS Code asked.",
     "source": "EDGEmods docs/testing.md, test 4"
    },
    {
     "name": "Connect an Assistant: each assistant this PC has, Claude Code and Codex through their commands, the five apps by an entry in their own settings file (R4d)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in VS Code, and the assistants you use",
     "ref": "MD18",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Connect an Assistant (MCP)... lists the assistants with how each reaches EDGEmods now, connects Claude Code and Codex through their own commands, and Claude Desktop, Gemini CLI, Cursor, Windsurf or OpenCode by an entry in their own settings file after keeping a copy of it. It writes your real settings, only for the rows you pick.",
     "needs": [
      "The extension's build from main in VS Code",
      "One or more of the assistants installed"
     ],
     "steps": [
      { "n": "1", "do": "**EDGEmods: Connect an Assistant (MCP)...** from the Command Palette", "expect": "A **Connect …** row for each assistant you have with its state, a **Copy the … command** or **Copy the … entry** row for each, then **Copy a JSON entry** and **Reveal the server file** last" },
      { "n": "2", "do": "**Connect Claude Code** (if you have it)", "expect": "\"EDGEmods is connected to Claude Code\", once, and a note to connect again after an EDGEmods update; `claude mcp list` lists `edgemods`" },
      { "n": "3", "do": "**Connect Claude Desktop** (quit it from its icon by the clock first)","expect": "\"EDGEmods is connected to Claude Desktop: its entry is in …\", naming the copy kept beside the file; the entry has `--site` and `--editor` among its arguments, every other entry as it was" },
      { "n": "4", "do": "Start Claude Desktop again, and ask it to find a mod on EDGEmods","expect": "Its EDGEmods tools answer (`mods_search`)" },
      { "n": "5", "do": "Open the list again", "expect": "The rows you connected say \"connected\"" }
     ],
     "report": "The step that went otherwise, and the EDGEmods output channel's lines starting MCP:.",
     "source": "EDGEmods docs/testing.md, test 12"
    },
    {
     "name": "An assistant (an agent in VS Code, or Claude Code) finds the test mod, its details and its install plan through the EDGEmods MCP server (R4d, first part)",
     "status": "partly run",
     "ranBy": "script",
     "where": "a scripted MCP client",
     "what": "EDGEweb's session drove the MCP server with its own client, not a real assistant.",
     "result": "Scripted runs on 2026-11-25, 2026-11-27, 2026-11-28, 2026-11-29 and 2026-11-30 (in stable VS Code 1.148): the four tools, the install link handed to VS Code, with and without EDGEdeck, signed out. Not seen: a real assistant's run, anything after the sign-in. The owner's test above covers both.",
     "source": "EDGEmods docs/design.md, after R4d's first part (\"Scripted run\")"
    }
   ]
  },
  "RN1": {
   "summary": "REDnode is a mod type: in-game windows, HUD widgets and Node mods that run in REDnode. The website lists them with a REDnode tile and filter, and a modder picks the type when publishing.",
   "built": "Built 2026-11-27 on main, with automated tests.",
   "left": [
    "The owner's test of REDnode mods on the website, steps 1 and 2 (the same test as RN2)"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#5-rednode-mods-on-the-website"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "REDnode mods on the website: the REDnode tile, the test HUD's packages, ingame=1 (RN1, RN2)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the browser, with the website on this PC",
     "time": "about 5 minutes, plus the setup",
     "cost": "nothing",
     "what": "REDnode is a type with its own tile and filter, and a REDnode mod's page lists its packages and says it installs from the game.",
     "needs": [
      "The website on this PC, with the setup's step 5 done: the package list and `ingame=1` come from the release check records",
      "No sign-in"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.",
     "steps": [
      {
       "n": "1",
       "do": "Open http://localhost:8800",
       "expect": "Under Types, a **REDnode** tile with 1"
      },
      {
       "n": "2",
       "do": "Press the **REDnode** tile",
       "expect": "The tab's title \"REDnode mods · EDGEmods\"; only EDGEmods Test HUD; under Type in the filters, REDnode is ticked"
      },
      {
       "n": "3",
       "do": "Open EDGEmods Test HUD",
       "expect": "The \"What's in the download\" panel lists, under REDnode, \"EDGEmods Test HUD · a HUD widget\", and says \"Installs from the game too, with the EDGEmods app in REDnode.\""
      },
      {
       "n": "4",
       "do": "Open http://localhost:8800/api/v1/mods?ingame=1",
       "expect": "JSON with `\"total\":1`, the test HUD, `\"inGame\":true`"
      },
      {
       "n": "5",
       "do": "Open EDGEmods Test Mod's page",
       "expect": "No REDnode list, and no \"Installs from the game\" line"
      }
     ],
     "report": "The step that went otherwise.",
     "result": "Passed by script on 2026-12-04 (EDGEweb's session, at 9a95e33, a scratch site with no sign-in, pages read with headless Edge): all five steps as expected. Step 2 opened `/mods?type=rednode` by its address rather than by pressing the tile. Not run by the owner.",
     "source": "EDGEmods docs/testing.md, test 5"
    }
   ]
  },
  "RN2": {
   "summary": "The merge checks find the REDnode packages inside a mod's download and record what each is. A mod page lists them, and the mods that can install from the game are marked for the in-game browser.",
   "built": "Built 2026-11-27 on main, with automated tests. The REDnode test mod (EDGEmods Test HUD) is on the registry since 2026-11-29 (pull request #4).",
   "left": [
    "The owner's test of REDnode mods on the website, steps 3 to 5"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#5-rednode-mods-on-the-website"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "REDnode mods on the website: the REDnode tile, the test HUD's packages, ingame=1 (RN1, RN2)",
     "status": "passed",
     "ranBy": "script",
     "where": "in the browser, with the website on this PC",
     "time": "about 5 minutes, plus the setup",
     "cost": "nothing",
     "what": "REDnode is a type with its own tile and filter, and a REDnode mod's page lists its packages and says it installs from the game.",
     "needs": [
      "The website on this PC, with the setup's step 5 done: the package list and `ingame=1` come from the release check records",
      "No sign-in"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.",
     "steps": [
      {
       "n": "1",
       "do": "Open http://localhost:8800",
       "expect": "Under Types, a **REDnode** tile with 1"
      },
      {
       "n": "2",
       "do": "Press the **REDnode** tile",
       "expect": "The tab's title \"REDnode mods · EDGEmods\"; only EDGEmods Test HUD; under Type in the filters, REDnode is ticked"
      },
      {
       "n": "3",
       "do": "Open EDGEmods Test HUD",
       "expect": "The \"What's in the download\" panel lists, under REDnode, \"EDGEmods Test HUD · a HUD widget\", and says \"Installs from the game too, with the EDGEmods app in REDnode.\""
      },
      {
       "n": "4",
       "do": "Open http://localhost:8800/api/v1/mods?ingame=1",
       "expect": "JSON with `\"total\":1`, the test HUD, `\"inGame\":true`"
      },
      {
       "n": "5",
       "do": "Open EDGEmods Test Mod's page",
       "expect": "No REDnode list, and no \"Installs from the game\" line"
      }
     ],
     "report": "The step that went otherwise.",
     "result": "Passed by script on 2026-12-04 (EDGEweb's session, at 9a95e33, a scratch site with no sign-in, pages read with headless Edge): all five steps as expected. Step 2 opened `/mods?type=rednode` by its address rather than by pressing the tile. Not run by the owner.",
     "source": "EDGEmods docs/testing.md, test 5"
    }
   ]
  },
  "RN3": {
   "summary": "Signing in from the game: the in-game browser shows a short code, and the player confirms it on a phone or PC.",
   "built": "The server's part built 2026-11-27; the app's part is in RN4. The owner did Auth0 step 10 on 2026-11-28, and a scripted check that day got a sign-in code from Auth0 (the code was not used).",
   "left": [
    "Step 2 of the in-game test (on RN4's page too), MD9"
   ],
   "refs": [
    "MD9"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#6-in-the-game-edgemods-for-rednode"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "In the game: the EDGEmods app lists the REDnode test mod, signs in with a code, installs it and it runs without a restart, then removes it (RN4)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "MD9",
     "time": "about 15 minutes, plus the setup",
     "cost": "nothing",
     "what": "A REDnode mod from EDGEmods runs in the game seconds after Install, without a restart. Step 2 is the sign-in from the game (RN3).",
     "needs": [
      "REDnode 0.66 or newer in the game",
      "The website on this PC, with the setup's step 5 done: the app lists only mods with `ingame=1` and refuses files with no checked SHA-256",
      "Auth0 step 10, done on 2026-11-28 (`EDGEMODS_AUTH0_REDNODE_CLIENT_ID` is in `.env`)",
      "A phone or this PC's browser for the sign-in code"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.\nThis has never been tried in the game. Step 1 copies a folder into the game's REDnode apps folder by hand, outside EDGEdeck.",
     "steps": [
      {
       "n": "1",
       "do": "The app is in the game (EDGEdeck: `edgemods-in-game-app-0-1-0-test`, since 2026-12-30). In REDnode's Mod Manager, switch on **EDGEmods** and allow **admin**",
       "expect": "The window lists the REDnode test mod (EDGEmods Test HUD)"
      },
      {
       "n": "2",
       "do": "**Account**: set the site to `http://localhost:8800`, **Sign in**, enter the code on the PC",
       "expect": "The window says who is signed in"
      },
      {
       "n": "3",
       "do": "Open the test mod and **Install**",
       "expect": "The question names its packages. Seconds later the HUD line with the time shows at the upper right, and `Documents\\REDnode\\EDGEmods\\edgemods-test-hud` exists"
      },
      {
       "n": "4",
       "do": "**Installed** › **Remove**",
       "expect": "The HUD line goes and its folder is gone"
      }
     ],
     "after": "Delete `red4ext/plugins/REDnode/apps/edgemods` from the game if you do not want to keep the app.",
     "report": "The step that went otherwise, and REDnode's log lines for `edgemods`.",
     "result": "Step 1 failed in EDGEweb's run on 2026-12-30 (app 0.1.0, REDnode 0.106.3): the window said the mod did not start while it ran, and the tabs read TAB 1 to 3. 0.1.1 (2939bc2) mended the tabs and showed the cause: the sign-in's secret name broke REDnode's rule, mended in app 0.1.2 (8805a66). Step 1 passed by EDGEweb's run on 0.1.2 (2026-12-30, REDnode 0.107.0). Left for the owner: steps 2 to 4, the sign-in from the game, install and remove. The app's libraries pass their tests against a stand-in site and Auth0 (`npm test --workspace rednode`).",
     "source": "EDGEmods docs/testing.md, test 6"
    }
   ]
  },
  "RN4": {
   "summary": "EDGEmods for REDnode: an app in the game that browses the REDnode mods on EDGEmods and installs them while you play, with no restart.",
   "built": "Built 2026-11-27 on main (`rednode/`), tested against a stand-in site and Auth0. Not released: its release and Nexus page are RN5 and wait for the owner's yes.",
   "left": [
    "The owner's in-game test (MD9)"
   ],
   "refs": [
    "MD9"
   ],
   "notes": "It installs into `Documents\\REDnode\\EDGEmods`, never the game folder, which is EDGEdeck's.",
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#6-in-the-game-edgemods-for-rednode"
    },
    {
     "label": "EDGEmods for REDnode",
     "url": "https://edgemodders.github.io/EDGEmods/rednode.html"
    }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "In the game: the EDGEmods app lists the REDnode test mod, signs in with a code, installs it and it runs without a restart, then removes it (RN4)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in the game",
     "ref": "MD9",
     "time": "about 15 minutes, plus the setup",
     "cost": "nothing",
     "what": "A REDnode mod from EDGEmods runs in the game seconds after Install, without a restart. Step 2 is the sign-in from the game (RN3).",
     "needs": [
      "REDnode 0.66 or newer in the game",
      "The website on this PC, with the setup's step 5 done: the app lists only mods with `ingame=1` and refuses files with no checked SHA-256",
      "Auth0 step 10, done on 2026-11-28 (`EDGEMODS_AUTH0_REDNODE_CLIENT_ID` is in `.env`)",
      "A phone or this PC's browser for the sign-in code"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.\nThis has never been tried in the game. Step 1 copies a folder into the game's REDnode apps folder by hand, outside EDGEdeck.",
     "steps": [
      {
       "n": "1",
       "do": "The app is in the game (EDGEdeck: `edgemods-in-game-app-0-1-0-test`, since 2026-12-30). In REDnode's Mod Manager, switch on **EDGEmods** and allow **admin**",
       "expect": "The window lists the REDnode test mod (EDGEmods Test HUD)"
      },
      {
       "n": "2",
       "do": "**Account**: set the site to `http://localhost:8800`, **Sign in**, enter the code on the PC",
       "expect": "The window says who is signed in"
      },
      {
       "n": "3",
       "do": "Open the test mod and **Install**",
       "expect": "The question names its packages. Seconds later the HUD line with the time shows at the upper right, and `Documents\\REDnode\\EDGEmods\\edgemods-test-hud` exists"
      },
      {
       "n": "4",
       "do": "**Installed** › **Remove**",
       "expect": "The HUD line goes and its folder is gone"
      }
     ],
     "after": "Delete `red4ext/plugins/REDnode/apps/edgemods` from the game if you do not want to keep the app.",
     "report": "The step that went otherwise, and REDnode's log lines for `edgemods`.",
     "result": "Step 1 failed in EDGEweb's run on 2026-12-30 (app 0.1.0, REDnode 0.106.3): the window said the mod did not start while it ran, and the tabs read TAB 1 to 3. 0.1.1 (2939bc2) mended the tabs and showed the cause: the sign-in's secret name broke REDnode's rule, mended in app 0.1.2 (8805a66). Step 1 passed by EDGEweb's run on 0.1.2 (2026-12-30, REDnode 0.107.0). Left for the owner: steps 2 to 4, the sign-in from the game, install and remove. The app's libraries pass their tests against a stand-in site and Auth0 (`npm test --workspace rednode`).",
     "source": "EDGEmods docs/testing.md, test 6"
    }
   ]
  },
  "PW": {
   "summary": "Publishing on the website: Add a mod puts an existing GitHub repository on EDGEmods. The modder connects GitHub through the EDGEmods GitHub App, picks a repository, fills in a short form, uploads a card and zips, writes the page in an editor, and presses Publish. The mod shows at once, marked Checking files, until its files pass the check. Its owner can edit the page later.",
   "built": "Asked and decided by the owner on 2026-12-07, built that day in slices PW1 to PW5 on main: the registry in the website's database (PW1), the GitHub App and Connect GitHub (PW2), Add a mod (PW3), New: checking files (PW4), Edit the page, the page from the default branch and the App's webhook (PW5). Tested against stand-ins for GitHub and Auth0 (`packages/server/test/publish.test.mjs`).",
   "left": [
    "The owner makes the EDGEmods GitHub App and puts its lines in `.env` (MD13; docs/github-app-setup.md)",
    "Then hand test 7, Add a mod, with a test repository of the owner's (MD13)",
    "The App's webhook needs a public address: at the deploy (R3h)"
   ],
   "refs": [
    "MD13"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html#publishing-on-the-website-decided-the-owner-2026-12-07"
    },
    {
     "label": "The GitHub App's setup",
     "url": "https://edgemodders.github.io/EDGEmods/github-app-setup.html"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#7-add-a-mod-on-the-website"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "Add a mod on the website: connect GitHub, pick a repository, fill in a draft, upload the card and a zip, write the page, Publish, then Edit the page (PW1 to PW5)",
     "status": "not run",
     "ranBy": "owner",
     "where": "on this PC, in a browser",
     "ref": "MD13",
     "time": "about 15 minutes, after the App's setup (about 10)",
     "cost": "nothing",
     "what": "An existing GitHub repository becomes a mod on EDGEmods from the website, with its own page written in the editor, and shows at once while its files are checked.",
     "needs": [
      "The EDGEmods GitHub App made and its lines in `.env` (EDGEmods docs/github-app-setup.md, steps 1 to 3); the site prints `Add a mod: on`",
      "A public test repository of yours on GitHub, not on EDGEmods yet: Publish writes a commit and a release to it",
      "A small `.zip` laid out like the game folder, and any picture for the card"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), started with `EDGEMODS_RELEASE_CHECK=local` in `.env` (the GitHub App's setup, step 3), at an address in the App's callback URLs: `http://localhost:8800`, or `http://192.168.1.232:8800` from another computer with that address in `EDGEMODS_PUBLIC_URL`.",
     "steps": [
      {
       "n": "1",
       "do": "Sign in (any way), then **Add a mod** in the menu",
       "expect": "Five steps and **Connect GitHub**"
      },
      {
       "n": "2",
       "do": "**Connect GitHub**, and approve the App on GitHub",
       "expect": "Back on Add a mod: \"Connected to GitHub as <you>\""
      },
      {
       "n": "3",
       "do": "**Give EDGEmods access to a repository**, install the App on the test repository only, then refresh Add a mod",
       "expect": "The repository is listed as Ready"
      },
      {
       "n": "4",
       "do": "**Add this mod**",
       "expect": "A draft with the name, id, summary and tags filled in from the repository, and a checklist that asks for a card, files and the page"
      },
      {
       "n": "5",
       "do": "Section 1: check the fields, **Save**. Section 2: pick the picture, **Upload**",
       "expect": "The card shows, cropped to 2:1"
      },
      {
       "n": "6",
       "do": "Section 3: pick the zip, **Upload**",
       "expect": "It is listed as Required, Main file. On GitHub, the repository has a draft release with it"
      },
      {
       "n": "7",
       "do": "Section 5: write a few lines in the editor, with a heading, bold text and a picture (the picture button). **Save the page**",
       "expect": "The checklist says Ready"
      },
      {
       "n": "8",
       "do": "**Publish**",
       "expect": "The mod's page, marked **New: checking files**, with your page text (not the README) and no download buttons. On GitHub: a commit \"Publish … on EDGEmods\" with `edgemods.json`, `edgemods/page.md` and the pictures under `images/`, and the release `v<version>`"
      },
      {
       "n": "9",
       "do": "Wait a minute or two, then reload the mod's page",
       "expect": "The mark is gone, and **Mod manager** and **Manual download** are there (the release check ran on this PC)"
      },
      {
       "n": "10",
       "do": "**Add a mod** again",
       "expect": "The repository says On EDGEmods"
      },
      {
       "n": "11",
       "do": "On the mod's page, **Edit the page**. Change a line and add another picture, **Save the page**",
       "expect": "Back on the mod's page, \"The page is saved\", with the new text and picture. On GitHub: a commit \"Update the mod page on EDGEmods\""
      }
     ],
     "after": "To take the test mod off this PC's registry: `node packages/server/bin/edgemods-registry.mjs remove <id>`, then rebuild the index. The commit and the release stay in your repository; delete them on GitHub if you like.",
     "report": "The step that went otherwise, the website's terminal lines, and a screenshot.",
     "result": "Not run. The automated tests run the same steps against stand-ins for GitHub and Auth0 (10 tests, `packages/server/test/publish.test.mjs`).",
     "source": "EDGEmods docs/testing.md, test 7"
    }
   ]
  },
  "BD": {
   "summary": "Browser Deck: a mod manager in the browser, for players who want nothing to install. In Chrome or Edge, pick the game folder once, add mods from EDGEmods, turn them on and press Deploy; the browser puts their files in the game, and Undo deploy takes them out again.",
   "built": "Asked for by the owner on 2026-12-05; the name, page first and the deck kept in the browser decided on 2026-12-08, and BD1 and BD2 built that day on main at `/deck` (6d77443): the game folder, search and Add, Add to Browser Deck on a mod's page, requirements, on/off and order, Deploy with a manifest and backups, Undo deploy, a zip of the .dll files Chrome will not write, the frameworks seen by their folders, downloads kept in the browser. EDGEdeck's placement rules written again for the browser. Tested against stand-ins, and by script in headless Chrome with the real test mod. The owner looked on 2026-12-09: \"it looks good. Please continue.\" BD3's flag built that day (93703e1): the release check runs the deck's placement rules and records whether Browser Deck can install each download, so a mod's page, the deck, the cards and `mods_info` say it before anything downloads. BD3's other half built 2026-12-11 (13ac181), after the owner's \"Yes, go on with the second half\": for a signed-in player the deck (which mods, on or off, the order) is saved with the account and follows them to another browser; a deck built signed out joins it at the bottom; two browsers never overwrite each other unseen. Checked by script with three browser profiles.",
   "left": [
    "Hand test 8's steps 1, 2, 6 and 7, the owner's (MD14): the folder picker and the real game folder need a person; their look (step 10) passed",
    "Hand test 8's steps 11 and 12, the owner's (MD14): the deck on a second browser",
    "BD4: the frameworks bundle (its sources from EDGEdeck's list, which may offer the owner's 2.51 forks); BD5: an extension wrapper, only if wanted",
    "Test cases shared with EDGEdeck, through a request issue once the design is agreed"
   ],
   "refs": [
    "MD14"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/browser-deck.html"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#8-browser-deck"
    }
   ],
   "updated": "2026-12-11",
   "tests": [
    {
     "name": "Browser Deck: pick the game folder, add the test mod, Deploy, turn it off and Deploy, Undo deploy, a look at the page, and the deck on a second browser (BD1, BD2, BD3)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "on this PC, in Chrome or Edge",
     "ref": "MD14",
     "time": "about 15 minutes, 20 with the game",
     "cost": "nothing",
     "what": "A mod goes from EDGEmods into the game folder from the browser, with nothing installed, and comes out again; the deck follows the account to another browser.",
     "needs": [
      "Chrome or Edge, at `http://localhost:8800` (the folder picker works only on a secure address, and `localhost` counts)",
      "Any account",
      "The game folder; your real one is fine: Browser Deck only removes files it wrote itself, and says so if EDGEdeck manages the folder too",
      "For steps 11 and 12, a second browser or Chrome profile (a Guest window will do)"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), opened as http://localhost:8800.",
     "steps": [
      {
       "n": "1",
       "do": "Sign in, then **Browser Deck** in the menu",
       "expect": "The page, an empty deck, and **Pick your game folder**"
      },
      {
       "n": "2",
       "do": "**Pick your game folder**, choose the Cyberpunk 2077 folder (the one with `bin`, `archive` and `r6`), and let EDGEmods edit it",
       "expect": "\"Game folder <name>\", **Cyberpunk 2077 found**, a note if EDGEdeck manages it too, and Frameworks in this game with a tick or a cross for each of the six"
      },
      {
       "n": "3",
       "do": "Open http://localhost:8800/mods/edgemods-test-mod, then press **Add to Browser Deck**",
       "expect": "Under **Add to Browser Deck**, \"Browser Deck can install this.\" (BD3's flag, added 2026-12-10). Then back on Browser Deck, a row for EDGEmods Test Mod, **Off**, \"Also needs Cyber Engine Tweaks (not on EDGEmods)\"",
       "done": "As expected by script, 2026-12-08, before BD3's line existed; the line itself is not yet seen on the page"
      },
      {
       "n": "4",
       "do": "Type `hud` in **Add a mod**",
       "expect": "EDGEmods Test HUD in the list, with **Add**. You need not add it"
      },
      {
       "n": "5",
       "do": "Tick EDGEmods Test Mod, then **Deploy**; in the box, **Deploy**",
       "expect": "The box says \"1 mod in, 0 out, 1 KB to download.\"; then \"Deployed: 2 files written, 0 removed.\", the row says **In the game**, and in the game folder `bin\\x64\\plugins\\cyber_engine_tweaks\\mods\\edgemods-test-mod\\init.lua` and `edgemods.deployment.json` at the top",
       "done": "As expected by script on a stand-in folder, 2026-12-08"
      },
      {
       "n": "6",
       "do": "Optional, with Cyber Engine Tweaks: start the game and open the CET console",
       "expect": "The test mod's line"
      },
      {
       "n": "7",
       "do": "Reload the page",
       "expect": "Either the folder connected at once, or **Reconnect <name>**, which asks Chrome again; after it, the row still says **In the game**. Note which you got"
      },
      {
       "n": "8",
       "do": "Untick the mod, then **Deploy**",
       "expect": "\"0 mods in, 1 out, nothing to download\"; after it, the row says **Off** and the test mod's folder is gone from the game"
      },
      {
       "n": "9",
       "do": "Tick it, **Deploy** again, then **Undo deploy**",
       "expect": "\"nothing to download\" (kept in the browser); then \"Undone: 2 files taken out.\", the test mod's files and `edgemods.deployment.json` gone, every other file as it was"
      },
      {
       "n": "10",
       "do": "Look at the page as a whole, then make the window narrow",
       "expect": "**Look:** does Browser Deck read as part of EDGEmods, wide and narrow?"
      },
      {
       "n": "11",
       "do": "With EDGEmods Test Mod still ticked from step 9 (tick it if not; it need not be deployed), look at **Your deck** under the list",
       "expect": "\"Saved with your account, last on <today, now>\"",
       "done": "As expected by script, 2026-12-11, three headless Chrome profiles and a throwaway account"
      },
      {
       "n": "12",
       "do": "In a second browser or Chrome profile, open http://localhost:8800/deck and sign in with the same account; untick the test mod there, then go back to the first browser's tab",
       "expect": "EDGEmods Test Mod in the deck, ticked, **Your deck** says saved with your account, and its status is that browser's own (no folder picked: **Not deployed yet**). After unticking, unticked in the first tab too once it is in view (reload if not, and say so)",
       "done": "As expected by script, 2026-12-11, except that a headless tab is never out of view: the first tab was told \"Your deck was changed in another browser\" at its next save instead"
      }
     ],
     "report": "The step that went otherwise with a screenshot, step 7's answer, step 10's answer, step 12's answer (did the first tab change by itself?), and anything you would change.",
     "result": "Passed by EDGEweb's runs on 2026-12-29 (4cf58e4 and 73e0c7c, Chrome's real folder picker on a made-up game folder, a throwaway account, the owner's yes to downloading the test mod): every step but optional step 6 (Cyber Engine Tweaks in the game); step 10 by the owner's look on 2026-12-09. Its findings mended: the second window now catches up when brought to the front (73e0c7c), and frameworks are found by visible files only each one brings, since Chrome hides .dll files from a page, with \"can't tell\" where only a folder is there (1397fbb; step 2's list passed by EDGEweb's run in three states). Before that, partly run: by script on 2026-12-08 in headless Chrome with a stand-in game folder, steps 3, 5, 8 and 9 as expected with the real test mod (steps 8 and 9 in a second run that evening); steps 11 and 12 by script on 2026-12-11 at 13ac181 with three browser profiles. Automated: 178 server tests at 13ac181 (`packages/server/test/deck.test.mjs` for Browser Deck, its placement rules compared with EDGEdeck's).",
     "source": "EDGEmods docs/testing.md, test 8"
    }
   ]
  },
  "R4b": {
   "summary": "Browse in VS Code: the EDGEmods side panel (the Mods view) and a mod's tab. Since 2026-12-21 the Mods view has Search and Filter as every EDGE tool's side bar does.",
   "built": "R4b built 2026-11-22; its hand test passed that day. Search and Filter built 2026-12-21 at a29f752, for the owner's rule of 2026-12-20. Search... (the magnifier) asks EDGEmods with loose words and decides what the view lists; a type or tag picked on a mod's page is part of it. Filter... (the funnel) narrows what the view shows, in place, by every word in a mod's name or id. Both show in the view's header and in two lit boxes, each with its own Clear; an empty list says which emptied it; both are kept across restarts. Find a mod became Search...; Open a mod... keeps its picker.",
   "left": [
    "Hand test 10's steps 2 and 5 to 7: the header line, which VS Code does not draw for a view alone in its container; the owner says what the rule asks then (MD17)"
   ],
   "refs": [
    "MD17"
   ],
   "links": [
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#10-search-and-filter-in-the-mods-view"
    }
   ],
   "updated": "2026-12-21",
   "tests": [
    {
     "name": "Search and Filter in the Mods view: Filter narrows in place, Search asks EDGEmods, both in the header with their Clears, kept across a reload (R4b, the EDGE tools' rule)",
     "status": "partly run",
     "ranBy": "script",
     "ref": "MD17",
     "where": "on this PC, in a scratch VS Code profile",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "Search decides what the Mods view lists; Filter narrows what it lists, in place. Both show in the header, each with its own Clear; clearing one keeps the other.",
     "needs": [
      "VS Code 1.101 or newer, a scratch profile (--user-data-dir, --extensions-dir)",
      "The extension's build from main: npm ci and npm run package in extensions/edgemods, then install dist/edgemods-0.1.1.vsix",
      "No sign-in; the site edgemods.ai, open to the owner's address only, so run it from this PC",
      "For pictures: the REDnode HUD theme in the scratch profile"
     ],
     "before": "The scratch profile with the VSIX installed; open the EDGEmods icon in the activity bar.",
     "steps": [
      { "n": "1", "do": "Open the EDGEmods icon in the activity bar", "expect": "Both test mods, \"2 mods\"; Search..., Filter..., Refresh and Account in the title bar, no Clear button (one at most later, directly right of the funnel, with the clear-all icon: Clear the Filter while a Filter is on, otherwise Clear the Search); no Search or Filter line in the header (say if VS Code shows no description while EDGEmods has one view)" },
      { "n": "2", "do": "**Filter...** (funnel), type `hud`, Enter", "expect": "The list narrows as you type to EDGEmods Test HUD; \"Filter: 1 of the 2 shown\"; header `Filter: \"hud\"`; the funnel filled, Clear the Filter shown, the panel's Filter box lit with its ×" },
      { "n": "3", "do": "**Filter...** again, change it to `clock`, Enter", "expect": "No mods, and \"The Filter \"clock\" hides every mod shown. Clear the Filter to see them.\" with Clear the Filter" },
      { "n": "4", "do": "**Clear the Filter** in the title bar", "expect": "Both mods back; the header line and the Clear button gone" },
      { "n": "5", "do": "**Search...** (magnifier), type `test`, Enter", "expect": "Both test mods as hits, Best match chosen; header `Search: \"test\"`; the title bar's magnifier filled, still titled Search..., opening the Search box again; Clear the Search shown; the Search box lit" },
      { "n": "6", "do": "**Filter...**, type `hud`, Enter", "expect": "The hits narrowed to EDGEmods Test HUD; header `Search: \"test\" · Filter: \"hud\"`; the title bar's one Clear is now Clear the Filter" },
      { "n": "7", "do": "**EDGEmods: Clear the Search** from the Command Palette (or the × in the panel's Search box)", "expect": "The Filter stays: header `Filter: \"hud\"` only; the Updated list narrowed to EDGEmods Test HUD; the title bar still shows Clear the Filter. Then Clear the Filter, then Search... `test` again: the title bar's Clear is Clear the Search once more" },
      { "n": "8", "do": "**Search...**, type `zzzzqq`, Enter", "expect": "No mods, and \"No mods match the Search \"zzzzqq\". Clear the Search to see the whole list.\" with Clear the Search" },
      { "n": "9", "do": "**Developer: Reload Window**", "expect": "The Search and the Filter both still on" },
      { "n": "10", "do": "Clear both; open the Command Palette and type `EDGEmods`", "expect": "EDGEmods: Search... and EDGEmods: Open a mod..., no Find a mod; Clear the Search and Clear the Filter only while each is on; one Search... and one Filter... (the filled buttons' own commands not listed); Open a mod... opens a picker" }
     ],
     "report": "The step that went otherwise, with a picture in the HUD theme.",
     "result": "Passed: by EDGEweb's run on 2026-12-24 (the 0.1.1 VSIX of bc4c3ad) and the owner's look and ruling on the header line on 2026-12-25 (MD17); steps 5 and 10, with the filled magnifier, passed by EDGEweb's run on 2026-12-28 (1e00923). Before that, partly run by EDGEweb's script in EDGEkit on 2026-12-21 (the VSIX of a29f752): steps 1, 3, 4 and 8 to 10 as expected; steps 2 and 5 to 7 as expected but the header line, which VS Code does not draw for a view alone in its container (MD17, the owner's call). Two small points it saw fixed at cc75d7b (the Clear buttons first in the title bar; an empty focused box cyan). Automated: 56 extension tests; the panel alone, 26 checks in headless Chrome.",
     "source": "EDGEmods docs/testing.md, test 10"
    }
   ]
  },
  "ED": {
   "summary": "Editor: EDGEkit, the Edgemodders editor, in a browser tab at /editor. In Chrome or Edge, open a mod's folder on the PC and edit its files, with nothing to install. REDcode, packing and EDGEdeck still need EDGEkit on the PC.",
   "built": "Asked for by the owner on 2026-12-09, the details left to the session; ED1 built that day on main (5d73258), a prototype: Code - OSS 1.143.1's web build (the release EDGEkit is built on) started with EDGEkit's name, Open VSX, the REDnode HUD theme and Copilot chat off; its messages say EDGEkit, as EDGEkit's own build does. Extensions and webviews run on addresses of their own, away from the site's sign-in. Checked by script in headless Chrome with a stand-in mod folder: a file edited and saved.",
   "left": [
    "Hand test 9, the owner's (MD15): the folder picker needs a person",
    "EDGEkit's own web build (its patches and Welcome walkthrough), through a request issue on EDGEkit once the owner agrees its shape",
    "Edit in the browser from a mod's page, through the EDGEmods GitHub App",
    "On the live site: a wildcard name and certificate for the extensions' addresses"
   ],
   "refs": [
    "MD15"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/editor.html"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#9-editor"
    }
   ],
   "updated": "2026-12-09",
   "tests": [
    {
     "name": "Editor: open a mod folder in EDGEkit in the browser, edit and save a file, search, reload, Open VSX, and a look (ED1)",
     "status": "partly run",
     "ranBy": "owner",
     "where": "on this PC, in Chrome or Edge",
     "ref": "MD15",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "EDGEkit in a browser tab edits a mod's files on your PC, with nothing installed.",
     "needs": [
      "Chrome or Edge, at `http://localhost:8800`",
      "No account",
      "A copy of a mod folder: the editor saves straight into it"
     ],
     "before": "The website on this PC with the Editor set up (EDGEmods docs/editor.md, \"Run it on this PC\"; the web build is already made on the dev PC), opened as http://localhost:8800.",
     "steps": [
      {
       "n": "1",
       "do": "Open http://localhost:8800, then **Editor** in the menu",
       "expect": "The Editor page: what works in the browser, what needs EDGEkit on your PC, and **Open the editor**",
       "done": "As expected by script, 2026-12-09"
      },
      {
       "n": "2",
       "do": "**Open the editor**",
       "expect": "A new tab with the editor in the REDnode HUD theme, the yellow banner (\"EDGEkit in the browser, a prototype ...\"), and the Welcome page titled EDGEkit in the browser",
       "done": "As expected by script, 2026-12-09"
      },
      {
       "n": "3",
       "do": "**Add Folder to Workspace...** (the File menu, or **add a folder** in the Explorer), choose the mod folder, and let the site see and then edit its files when Chrome asks",
       "expect": "Its files in the Explorer, and the address ending in `?workspace=vscode-userdata%3A...` (Open Folder does not work in the browser build)",
       "done": "By script with a stand-in folder handed to the editor, 2026-12-09; the picker itself needs a person"
      },
      {
       "n": "4",
       "do": "Open a file (an `init.lua`, a `.reds`, a `.yaml` or `edgemods.json`), change a line and press Ctrl+S",
       "expect": "Colours for the language, and the change in the file when you open it with another program",
       "done": "As expected by script on a stand-in folder, 2026-12-09"
      },
      {
       "n": "5",
       "do": "Search the folder (Ctrl+Shift+F) for a word you know is there",
       "expect": "Every file with it",
       "done": "As expected by script with a stand-in folder, 2026-12-10 (EDGEweb's nightly run)"
      },
      {
       "n": "6",
       "do": "Reload the tab",
       "expect": "The same folder, once Chrome asks again or straight away. Note which"
      },
      {
       "n": "7",
       "do": "Open the Extensions view and search `rednode`",
       "expect": "Results from Open VSX: the HUD theme, the EDGEkit pack, REDcode. Extensions that run Node, such as REDcode, cannot install in the browser; the view should say so",
       "done": "Open VSX answered the search from the page by script, 2026-12-09; the view itself not seen"
      },
      {
       "n": "8",
       "do": "Use it for a minute",
       "expect": "**Look:** would you use this to make a quick change to a mod, and what would you add or take out?"
      }
     ],
     "report": "The step that went otherwise with a screenshot, step 6's answer, step 8's answer.",
     "result": "Partly run. EDGEweb's run on 2026-12-29 (4cf58e4, Chrome's real folder picker): Open Folder does not work in the browser build, Add Folder to Workspace does, so step 3 and the Editor page use it (73e0c7c); steps 3, 4 and 6 passed. Open: step 8, the owner's look. Before that: by script on 2026-12-09 in headless Chrome with a stand-in mod folder, steps 1 to 4 and 7's search as expected. Automated: 169 server tests at 5d73258 (`packages/server/test/editor.test.mjs` for the Editor).",
     "source": "EDGEmods docs/testing.md, test 9"
    }
   ]
  },
  "RV": {
   "summary": "EDGEmod Reviews: players who downloaded a mod score it from 1 to 100, from 5 hours after the download, and say why; edits stay public; a mod gets its score at its third review, shown on cards everywhere.",
   "built": "Built in slices RV1 to RV5, 2026-12-02 to 2026-12-07: the rules, score and API; the review site's pages; scores on cards, Highest rated and the Score filter; moderation; and (RV5) scores in VS Code's side panel, in the game's EDGEmods app and for assistants (`mods_search`, `mods_info`, the new `mods_reviews`). Tested against stand-ins.",
   "left": [
    "Hand test 4's steps 5 and 6 (RV5), with tests 3 and 4 (MD7)",
    "The in-game app's scores are seen in the game with hand test 6 (MD9)"
   ],
   "refs": [
    "MD7",
    "MD9"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html#mod-reviews-decided"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#4-an-assistant-installs-the-test-mod"
    }
   ],
   "updated": "2026-12-07",
   "tests": [
    {
     "name": "In Claude Code: find the test mod, its plan, and hand its install to VS Code with mods_install (R4d)",
     "status": "not run",
     "ranBy": "owner",
     "where": "in Claude Code and VS Code",
     "time": "about 10 minutes, plus the setup",
     "cost": "a few Claude Code messages",
     "what": "An assistant finds a mod, explains what it needs and hands the install to VS Code, through the EDGEmods MCP server. Steps 5 and 6 (RV5): its reviews through `mods_reviews`, and the side panel's Highest rated list.",
     "needs": [
      "The website on this PC (see Before)",
      "VS Code with EDGEdeck 0.34 or newer and this repository's build of the EDGEmods extension (EDGEmods docs/dev-setup.md, \"Try the extension on this PC\": `npm run build`, then `npm run package` in `extensions/edgemods`, then `code --install-extension dist/edgemods-0.1.1.vsix --force`)",
      "In VS Code's user settings: `\"edgemods.site\": \"http://localhost:8800\"`",
      "Signed in to EDGEmods in VS Code (**EDGEmods: Sign in**) and on the website",
      "Claude Code"
     ],
     "before": "The website on this PC (EDGEmods docs/testing.md, \"The website on this PC\"), in Git Bash in `E:\\Modding\\Cyberpunk 2077\\EDGEmods`:\n1. `git pull`, `npm ci`, `npm run build`.\n2. Once only: add a line `EDGEMODS_CHECKS_SECRET=<any random text>` to `.env` at the checkout's top.\n3. `mkdir -p data`. Once only, put the two test mods on this PC's registry: `GITHUB_TOKEN=$(gh auth token) node packages/server/bin/edgemods-registry.mjs add CyberbuildsAI/edgemods-test-mod`, then the same with `CyberbuildsAI/edgemods-test-rednode` (on the owner's PC they were imported on 2026-12-07). Then `GITHUB_TOKEN=$(gh auth token) node packages/indexer/bin/edgemods-index.mjs --site-db data/site.db --out data/index.db`.\n4. Start the site and leave the window open: `EDGEMODS_DATA=data EDGEMODS_SHOW_UNCHECKED=1 node packages/server/bin/edgemods-server.mjs`. It prints `Sign-in: on, with <tenant>`.\n5. In a second Git Bash window, record the two test mods' release checks: `GITHUB_TOKEN=$(gh auth token) EDGEMODS_SITE=http://localhost:8800 node packages/checks/bin/release-check.mjs --mod edgemods-test-mod --version 1.0.0 --no-scan`, then the same with `--mod edgemods-test-rednode`. Each ends `The passing result is recorded on localhost:8800.` The records stay in `data/site.db`, so later sessions skip this step.\n6. Open http://localhost:8800 (`localhost`, not `127.0.0.1`). The home page shows 2 mods.\nTo stop the site, press Ctrl+C in its window.",
     "steps": [
      {
       "n": "1",
       "do": "In VS Code, **EDGEmods: Connect an Assistant (MCP)...** › **Connect Claude Code** (or **Copy the Claude Code command** and run it in a terminal)",
       "expect": "\"EDGEmods is connected to Claude Code\", and `claude mcp list` lists `edgemods` as connected"
      },
      {
       "n": "2",
       "do": "In a new Claude Code session, ask \"Find me a test mod on EDGEmods\"",
       "expect": "It uses `mods_search` and names EDGEmods Test Mod and EDGEmods Test HUD. Claude Code asks before each tool's first use: allow it"
      },
      {
       "n": "3",
       "do": "Ask \"What does EDGEmods Test Mod need, and what will installing it do?\"",
       "expect": "It uses `mods_info` or `mods_plan`: one mod to install, and Cyber Engine Tweaks to get by hand from Nexus. It does not name the mod's repository"
      },
      {
       "n": "4",
       "do": "Ask it to install the mod",
       "expect": "`mods_install` says the request was sent to VS Code and the answer shows there. VS Code asks \"Install EDGEmods Test Mod 1.0.0?\", or after the install test says it is in EDGEdeck already. Nothing installs before you answer in VS Code"
      },
      {
       "n": "5",
       "do": "(RV5) Ask \"What do players think of EDGEmods Test Mod?\"",
       "expect": "It uses `mods_reviews`: the mod is not rated yet (0 of 3 reviews), and no reviews yet. It does not offer to write a review"
      },
      {
       "n": "6",
       "do": "(RV5) In VS Code's EDGEmods side panel, pick the **Highest rated** list",
       "expect": "Look: does the list show the two test mods, with no score box on their pictures (they have no reviews)?"
      }
     ],
     "report": "What the assistant said at each step, and whether VS Code asked.",
     "source": "EDGEmods docs/testing.md, test 4"
    }
   ]
  },
  "VP": {
   "summary": "Publishing from VS Code: a modder publishes the mod in their open folder from VS Code, through the same steps as the website's Add a mod. A folder not on GitHub yet goes there with VS Code's own Publish to GitHub; then a Publish tab takes the details, card, files, requirements and page, and nothing is published until the modder presses Publish and says yes.",
   "built": "Asked by the owner on 2026-12-26, who also chose VS Code's own Publish to GitHub for a folder not on GitHub yet; built that day on main in slices VP1 (the server's JSON steps), VP2 (the command and the Publish tab) and VP3 (`mods_publish` for assistants). Tested against stand-ins for GitHub and Auth0, and by script: the extension's client against the server's real code, and the Publish tab in headless Chrome.",
   "left": [
    "The owner makes the EDGEmods GitHub App (MD13), as for Add a mod on the website",
    "Then hand test 11 in VS Code with a small test mod folder (MD13)",
    "Later: REDcode's Publish button calls this command (a request to REDcode once the owner agrees its shape)"
   ],
   "refs": [
    "MD13"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html#publishing-from-vs-code-decided-the-owner-2026-12-26"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#11-publish-a-mod-from-vs-code"
    }
   ],
   "updated": "2026-12-26",
   "tests": [
    {
     "name": "Publish a mod from VS Code: a folder not on GitHub goes there with VS Code's Publish to GitHub, then the Publish tab and Publish (VP1 to VP3)",
     "status": "not run",
     "ranBy": "owner",
     "where": "on this PC, in VS Code",
     "ref": "MD13",
     "time": "about 20 minutes, after the App's setup",
     "cost": "nothing",
     "what": "A mod's folder in VS Code becomes a mod on EDGEmods through the website's Add a mod steps.",
     "needs": [
      "The EDGEmods GitHub App made and its lines in `.env`, as for test 7 (MD13)",
      "The site on this PC and the extension's build from main, with `\"edgemods.site\": \"http://localhost:8800\"`, signed in to EDGEmods in VS Code with the same account as on the website",
      "A small test mod's folder that is not on GitHub yet, with a `.zip` laid out like the game folder, and a 2:1 picture. Publish to GitHub makes a new public repository under your account"
     ],
     "before": "Open the test mod's folder in VS Code.",
     "steps": [
      { "n": "1", "do": "**EDGEmods: Publish this folder as a mod** (Command Palette, or the folder's right-click menu)", "expect": "If the folder has `source/raw`, an offer to leave it out (say **Leave it out**); then \"… is not on GitHub yet\" with **Publish to GitHub**" },
      { "n": "2", "do": "**Publish to GitHub**: VS Code's own steps. Pick a **public** repository and the files", "expect": "The repository on GitHub. A GitHub sign-in it asks for is VS Code's, not EDGEmods'" },
      { "n": "3", "do": "Run the command again if it did not go on by itself", "expect": "\"Connect your GitHub account to EDGEmods first\" if needed (**Open Add a mod**, connect, **I have connected it**); then \"Give the EDGEmods App access to …\" (**Open GitHub**, add the repository, **I have given it access**)" },
      { "n": "4", "do": "Look at the **Publish** tab", "expect": "The name, id and summary filled in, the zip under **In this folder**, and **6 · Publish** asking for a card, files and the page" },
      { "n": "5", "do": "Section 1: check the fields, **Save**. Section 2: **Pick a picture…**, the 2:1 picture", "expect": "\"Card picture: 1280 × 640\" (another size: the site says why)" },
      { "n": "6", "do": "Section 3: **Add** on the folder's zip", "expect": "Listed as Required, Main file; a draft release with it on GitHub" },
      { "n": "7", "do": "Section 5: **Write the page**, write a few lines, **Add a picture…** in the tab, then save the page (Ctrl+S)", "expect": "A markdown file beside the tab, a picture line added; the tab says the word count and **6 · Publish** says Ready" },
      { "n": "8", "do": "**Publish**, then **Publish** in VS Code's question", "expect": "\"Published … on EDGEmods\"; the site's page marked **New: checking files** with your text and picture; on GitHub a commit \"Publish … on EDGEmods\" and the release `v<version>`" },
      { "n": "9", "do": "**Get the new commit**", "expect": "The folder has `edgemods.json`, `edgemods/page.md` and the pictures under `images/`, with no conflict" },
      { "n": "10", "do": "**EDGEmods: Publish this folder as a mod** again", "expect": "\"… is on EDGEmods already, as <id>\", with **Open its page**" },
      { "n": "11", "do": "In Claude Code with the EDGEmods MCP server, ask it to publish another folder open in VS Code; then press Escape in VS Code", "expect": "`mods_publish` says it was sent, VS Code starts step 1 for that folder, and nothing is published" }
     ],
     "report": "The step that went otherwise, the EDGEmods output channel's last lines, and a screenshot in the HUD theme.",
     "source": "EDGEmods docs/testing.md, test 11"
    }
   ]
  },
  "PV1": {
   "summary": "The Project view: the REDcode project open now, in EDGEmods' side bar, with Pack, Publish the Project... and Open in REDcode, so a modder need not go back and forth to REDcode. Publishing it fills the form in from the project, zips the pack as the release file, and lists what stays out of the repository before it goes to GitHub.",
   "built": "Asked by the owner on 2027-01-01 and built that day on main (3c74d7c): the view through REDcode's API, the project read from its folder (the project file, README, LICENSE, CHANGELOG, the pack, a card picture), the left-out list written into `.gitignore` on the modder's yes, the pack zipped laid out as the game folder, the form filled only where it has nothing better, and `mods_project` for assistants. Tested with 15 automated tests and by script on a real project (EDGEhack_Test1), read and its pack zipped.",
   "left": [
    "Hand test 15 in VS Code with REDcode and a small test project (MD20)"
   ],
   "refs": [
    "MD20"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html#three-more-ways-onto-edgemods-decided-2027-01-01"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#15-the-project-view-and-publishing-the-open-project"
    }
   ],
   "updated": "2027-01-01",
   "tests": [
    {
     "name": "The Project view, and publishing the open project: REDcode's project in EDGEmods' side bar, Pack, and Publish with the form filled in from the project and the pack zipped (PV1)",
     "status": "partly run",
     "ranBy": "script",
     "result": "Steps 1 to 4 passed by EDGEweb's script on 2027-01-01: 1 to 3 on 3c74d7c; step 4 (nothing picked in REDcode's Project view at first) mended at 6d5e245 and passed on its rerun on 870cef4. Also: Pack with nothing to pack now says so. Steps 5 to 12 are the owner's.",
     "where": "on this PC, in VS Code with REDcode",
     "ref": "MD20",
     "time": "about 20 minutes",
     "cost": "nothing",
     "what": "EDGEmods shows the REDcode project you have open, packs it, and publishes it with the form filled in from the project.",
     "needs": [
      "The EDGEmods extension built from main, and REDcode",
      "A small test project of yours that is not on GitHub yet, with a README and a LICENSE",
      "Signed in to EDGEmods with GitHub connected (test 7 or 11). Step 6 makes a public repository under your GitHub account: stop at step 9 if you do not want that"
     ],
     "before": "Close any project in REDcode, then open EDGEmods in the activity bar.",
     "steps": [
      { "n": "1", "do": "Look at the **Project** view under Mods", "expect": "No project open, with **New Project...** and **Open REDcode**" },
      { "n": "2", "do": "Open the test project in REDcode", "expect": "The view fills: project, version, folder, last pack (or Not packed yet), what it looks like, On GitHub: Not yet, On EDGEmods: Not yet, and Left out when published (at least `source/raw/`)" },
      { "n": "3", "do": "**Pack** (the package icon) in the view's title", "expect": "REDcode packs; Last pack shows the time, files, size and the archive's name" },
      { "n": "4", "do": "**Open in REDcode**", "expect": "REDcode's Project view, with the project picked" },
      { "n": "5", "do": "Save a file in the project's `source/archive` again, then **Publish the Project...** (the cloud icon)", "expect": "After the sign-in and folder steps, a question listing what stays out of the repository (`source/raw/`, `packed/`, any log), each with why" },
      { "n": "6", "do": "**Leave them out**, then VS Code's Publish to GitHub with a public repository", "expect": "`.gitignore` gains those lines under a comment; the repository on GitHub" },
      { "n": "7", "do": "Go on through the App step as in test 11", "expect": "\"… has changed since its last pack\" with **Pack** and **Use the last pack**. Press **Pack**" },
      { "n": "8", "do": "Look at the Publish tab", "expect": "A message \"Filled in from the project:\" naming the fields and where each came from; in Files, the first line \"Zipped from the pack\" with `<ModName>-<version>.zip`" },
      { "n": "9", "do": "Check the fields; **Add** on the zipped pack; open the zip from the GitHub draft release", "expect": "`archive/pc/mod/...` at its top, nothing from `source`" },
      { "n": "10", "do": "Ask an assistant connected to EDGEmods: \"What project do I have open?\"", "expect": "It calls `mods_project` and names the project, its version, its last pack and what is left out" },
      { "n": "11", "do": "**Discard** the draft, or **Publish** it as a test mod", "expect": "After a publish: On GitHub shows the repository and, after **Refresh**, On EDGEmods shows **As <id>**" },
      { "n": "12", "do": "**Look:** is the Project view enough that you did not need to go back to REDcode to publish?", "expect": "Yes or no, and what it lacks" }
     ],
     "report": "The step that went otherwise, with the EDGEmods output channel's lines (they name the zip and its size).",
     "source": "EDGEmods docs/testing.md, test 15"
    }
   ]
  },
  "NW1": {
   "summary": "News and Trending on the home page: 03 News, the five newest stories, and 04 Trending, the ten mods downloaded most in the last 7 days, below Recently updated. News in the header row opens a page of story cards, each with its own story page. Admins write stories in Admin › News.",
   "built": "Asked by the owner on 2027-01-02 and built that day on main (0cc1869): stories in site.db (migration 16) with drafts, a picture and the admin log; the News page and story pages; Trending from the site's own download counts; `GET /api/v1/news` and `/api/v1/trending`; `mods_news` and `mods_trending` for assistants. 7 automated tests. Live on edgemods.ai the same day (the server session, under the private-testing approval).",
   "left": [
    "Hand test 16 on edgemods.ai as an admin (MD22)",
    "A daily backup of the news pictures, the owner's yes (docs/deploy.md, step 5)"
   ],
   "refs": [
    "MD22"
   ],
   "links": [
    {
     "label": "The design",
     "url": "https://edgemodders.github.io/EDGEmods/design.html#news-and-trending-the-owner-2027-01-02-built-the-same-day"
    },
    {
     "label": "Hand tests",
     "url": "https://edgemodders.github.io/EDGEmods/testing.html#16-news-and-trending"
    }
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "News and Trending: an admin writes a story with a picture, publishes it, and it shows on the News page, its own page and the home page beside Trending",
     "status": "not run",
     "ranBy": null,
     "result": null,
     "where": "on edgemods.ai, signed in as an admin",
     "ref": "MD22",
     "time": "about 10 minutes",
     "cost": "nothing",
     "what": "An admin writes a story, publishes it, and it shows on the News page, on its own page and on the home page beside Trending.",
     "needs": [
      "Signed in on edgemods.ai as an admin",
      "A picture for the story (PNG, JPEG or WebP, about 1280 × 640)",
      "A published story is seen by everyone who reaches the site: use Back to a draft or Delete afterwards if it was a test"
     ],
     "before": "Sign in on edgemods.ai and open Admin.",
     "steps": [
      { "n": "1", "do": "**Admin › News**, then **New story**. Give a title, a summary and a few lines of markdown (a `##` heading, **bold**, a link), **Save as a draft**", "expect": "\"The story is saved as a draft\", and its address once published" },
      { "n": "2", "do": "**look at it now**", "expect": "The story, marked \"A draft: only admins see it\"" },
      { "n": "3", "do": "Open the same address in a private window (signed out)", "expect": "Not found" },
      { "n": "4", "do": "Back in the editor: **Upload** the picture", "expect": "\"The picture is saved\" and the picture shown" },
      { "n": "5", "do": "**Publish**", "expect": "\"The story is published\"" },
      { "n": "6", "do": "**News** in the header row", "expect": "The story's card with its picture, date, title and summary; **Read the story** opens its page" },
      { "n": "7", "do": "The home page", "expect": "After Recently updated, **03 News** with the story's date and title, and **04 Trending** with the mods most downloaded in the last 7 days (or \"No downloads in the last 7 days yet\"); Recently reviewed is **05**" },
      { "n": "8", "do": "Change the summary and **Save**", "expect": "The new words on the card; the story's address is the same" },
      { "n": "9", "do": "**Look:** do the two home columns read well side by side, and on a phone one under the other?", "expect": "Yes or no, and what to change" }
     ],
     "report": "The step that went otherwise, and a screenshot.",
     "source": "EDGEmods docs/testing.md, test 16"
    }
   ]
  }
 }
};
