window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEkit"] = {
 "checkedBy": "EDGEkit session, 2027-01-02",
 "phases": {
  "R0": {
   "summary": "EDGEkit as a server: the same editor, with every EDGE tool, opened in a web browser on this PC. The first step of Remote control, which later reaches it from another device.",
   "built": "On the remote branch, not merged and not released (2026-12-19): tools/build.ps1 -Server, the Release workflow's server box (build only), the server's own settings and webviews. About 106 MB zipped.",
   "left": [
    "The player's real library and game, REDcode with REDbridge, a browser other than Chrome, and Claude Code in the browser",
    "These come with R1's hand test from another device, which waits on the remote.edgemodders.ai address and its connecting page"
   ],
   "waitsOn": [
    "The owner: the DNS record for remote.edgemodders.ai",
    "EDGEweb: the connecting page on remote.edgemodders.ai"
   ],
   "requests": [
    10
   ],
   "notes": "The server listens on 127.0.0.1 only, with a token of its own at each start; the webviews come from a second address, so a page cannot take the token.",
   "links": [
    {
     "label": "Design: R0 as built (remote branch)",
     "url": "https://github.com/Edgemodders/EDGEkit/blob/remote/docs/design.md#r0-as-built"
    }
   ],
   "updated": "2026-12-28",
   "tests": [
    {
     "name": "R0: the server in a browser on this PC",
     "status": "passed",
     "ranBy": "script",
     "where": "in a headless Chrome on this PC",
     "time": "about 3 minutes",
     "cost": "nothing",
     "what": "The server build starts on scratch folders and a browser gets the whole editor, with the EDGE tools, and nothing without the token.",
     "needs": [
      "The server build of the remote branch (Release workflow, server box)",
      "tools/server-test.mjs on the remote branch"
     ],
     "before": "Build the server; the test makes its own scratch folders.",
     "steps": [
      {
       "n": "1",
       "do": "Open the server's address with its token",
       "expect": "EDGEkit's name, in the REDnode HUD theme",
       "done": true
      },
      {
       "n": "2",
       "do": "Open the scratch folder",
       "expect": "It opens in the browser",
       "done": true
      },
      {
       "n": "3",
       "do": "Look at the activity bar",
       "expect": "The nine EDGE tools",
       "done": true
      },
      {
       "n": "4",
       "do": "Open EDGEdeck's page",
       "expect": "The library copied from the desktop settings",
       "done": true
      },
      {
       "n": "5",
       "do": "Look for Copilot",
       "expect": "None",
       "done": true
      },
      {
       "n": "6",
       "do": "Read the extension host's log",
       "expect": "Every extension started",
       "done": true
      },
      {
       "n": "7",
       "do": "Watch the network",
       "expect": "No request to Microsoft's servers",
       "done": true
      },
      {
       "n": "8",
       "do": "Open the address without the token",
       "expect": "Nothing is served",
       "done": true
      }
     ],
     "result": "13 of 13 checks on 2026-12-19, by script on scratch folders",
     "source": "EDGEkit's design on the remote branch, R0 as built"
    }
   ]
  },
  "R3": {
   "summary": "Open my EDGEkit on edgemods.ai/editor opens the player's own EDGEkit, served by EDGEkit Remote on their PC, in that PC's browser, after they allow it at the PC.",
   "built": "On the remote branch (2027-01-01), not released: the link edgekit-remote://open in EDGEkit Remote's tray program (asks at the PC, Deny focused; after Allow, this PC only and the browser), and EDGEkit Remote inside EDGEkit's installer (the link registered, a Start menu entry), this PC only in its first release. Build-only run 53090771852.",
   "left": [
    "A link's first start shows only the question, with no main window (the owner's ask, 2027-01-02): on the remote branch, its script test to run",
    "The release after 1.143.5, from main once 1.143.5 is out and the remote branch is merged",
    "EDGEkit Remote's installer on its own"
   ],
   "waitsOn": [
    "The owner: the go for 1.143.5, then for the release after it"
   ],
   "requests": [
    10
   ],
   "refs": [
    "EK10"
   ],
   "notes": "The link never sends anything back to the page, never opens a tunnel and never allows a device. The tunnels (other devices) stay out of the released build until R1's test from another device has passed (the owner, 2027-01-01).",
   "links": [
    {
     "label": "Design: R3 as built (remote branch)",
     "url": "https://github.com/Edgemodders/EDGEkit/blob/remote/docs/design.md#r3-as-built"
    },
    {
     "label": "The plan on #10",
     "url": "https://github.com/Edgemodders/EDGEkit/issues/10#issuecomment-8273140107"
    }
   ],
   "updated": "2027-01-02",
   "tests": [
    {
     "name": "Open my EDGEkit (R3): edgekit-remote://open asks at the PC, and after Allow EDGEkit opens in this PC's browser; EDGEkit Remote in the Start menu, this PC only",
     "status": "passed",
     "ranBy": "owner",
     "where": "on this PC, in the editor and the browser",
     "ref": "EK10",
     "time": "about 15 minutes",
     "cost": "nothing",
     "what": "The installer puts EDGEkit Remote in; the link asks first, Deny starts nothing, Allow opens EDGEkit in the browser; Turn off ends it; EDGEmods' button does the same.",
     "needs": [
      "The test build of run 53161153728 (E:\\Modding\\EDGEkit-build\\remote\\installer-53161153728)",
      "EDGEmods' test page on this PC, http://localhost:8800/editor"
     ],
     "before": "Close EDGEkit. The installer: E:\\Modding\\EDGEkit-build\\remote\\installer-53090771852\\EDGEkitSetup.exe (233 MB; it goes over the current test build).",
     "steps": [
      {
       "n": "10.1",
       "do": "Run the installer, then start EDGEkit.",
       "expect": "Help, About shows commit 5170e80. The Start menu has EDGEkit Remote beside EDGEkit.",
       "done": true
      },
      {
       "n": "10.2",
       "do": "Press Windows+R, type edgekit-remote://open and press Enter.",
       "expect": "A small window: \"Open EDGEkit in this PC's browser?\" Deny has the focus, and Allow is grey for a moment.",
       "done": true
      },
      {
       "n": "10.3",
       "do": "Press Deny.",
       "expect": "The window goes, and nothing opens.",
       "done": true
      },
      {
       "n": "10.4",
       "do": "Do 10.2 again, then press Allow.",
       "expect": "Your browser opens a tab with EDGEkit, the EDGE tools down the left, in the REDnode HUD colours.",
       "done": true
      },
      {
       "n": "10.5",
       "do": "Look: does EDGEkit in the browser look and work right? Open a file, and a view of one of the EDGE tools.",
       "expect": "Answer yes or no; say what is wrong in a note.",
       "done": true
      },
      {
       "n": "10.6",
       "do": "Open EDGEkit Remote from the Start menu, then press Turn off.",
       "expect": "It says \"On, on this PC only\" before, and Off after; the tab stops working.",
       "done": true
      },
      {
       "n": "10.7",
       "do": "In this PC's browser, open EDGEmods' test page http://localhost:8800/editor (running on this PC until you report), press Open my EDGEkit, let the browser open EDGEkit Remote, then Allow at the PC.",
       "expect": "EDGEkit in a tab, as in 10.4.",
       "done": true
      }
     ],
     "source": "The Current Tests page, EK10; EDGEkit's design on the remote branch, R3 as built",
     "result": "Passed by the owner, 2027-01-02, all seven steps, on build 0ced685 (run 53161153728)"
    },
    {
     "name": "R3 by script: the tray program, the browser and the gatekeeper against the build's own server",
     "status": "passed",
     "ranBy": "script",
     "where": "on this PC, scratch folders",
     "time": "about 4 minutes",
     "cost": "nothing",
     "what": "Test builds of the tray program and a headless Chrome against the server inside run 53090771852's app.",
     "steps": [
      {
       "n": "1",
       "do": "tray-test.mjs --here-only",
       "expect": "11 of 11: the question first, Deny starts nothing, Allow on this PC only, its own button, Turn off",
       "done": true
      },
      {
       "n": "2",
       "do": "tray-test.mjs (with tunnels)",
       "expect": "22 of 22",
       "done": true
      },
      {
       "n": "3",
       "do": "server-test.mjs local",
       "expect": "14 of 14: the editor in the browser with the EDGE tools, no Copilot, nothing left after Off",
       "done": true
      },
      {
       "n": "4",
       "do": "gate-test.mjs (in the Release run)",
       "expect": "67 of 67",
       "done": true
      }
     ],
     "result": "All passed, 2027-01-01",
     "source": "EDGEkit's design on the remote branch, R3 as built"
    }
   ]
  }
 }
};
