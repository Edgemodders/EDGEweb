---
title: "Tutorial: a mini phone app"
nav_title: "Tutorial: a mini phone app"
section: EDGEphone
order: 5
description: "Build Street Log, a small mobile app for EDGEmobile, step by step: the manifest and icon, the page in the phone's style, a REDnode package that keeps notes with Night City's time, news on both screens, a badge, both themes, and a zip you can share."
reviewed: 2026-12-31
---

# Tutorial: a mini phone <span class="y">app</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

In this tutorial you build **Street Log**: a notebook for the street. You write a note on the phone, in the game or on your real phone, and Street Log keeps it on your PC with Night City's time and day. A note written on one screen appears on the other at once, and notes you jot on your real phone put a badge on the app in the game until you read them there. At the end you zip it up for other players.

It takes about an hour. You'll use most of what a mobile app can do: the manifest, the phone's styles, `/mobile.js`, a package with a `mobile` service, reading the game, news, a badge and both themes. The code follows EDGEmobile's [guide for modders](https://edgemodders.github.io/EDGEmobile/mobile-apps.html) and its sample app. Street Log is in EDGEmobile's repo, tested by its offline checks: finished in [samples/street-log](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/street-log), and as it stands after each of steps 2 to 9 in [samples/street-log-steps](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/street-log-steps). It has not been run in the game yet. If a step doesn't do what it says, [tell us](https://github.com/Edgemodders/EDGEmobile/issues).

| Step | |
|---|---|
| [1. What you need, and the two folders](#step-1-what-you-need-and-the-two-folders) | |
| [2. The manifest and the icon](#step-2-the-manifest-and-the-icon) | The icon on the home screen |
| [3. The page](#step-3-the-page) | In the phone's own style |
| [4. The package](#step-4-the-package) | Notes kept on the PC |
| [5. The script](#step-5-the-script) | Writing and listing notes |
| [6. Night City's time on each note](#step-6-night-citys-time-on-each-note) | Reading the game |
| [7. Live on both screens](#step-7-live-on-both-screens) | News from the package |
| [8. A badge](#step-8-a-badge) | Notes waiting in the game |
| [9. Finishing touches](#step-9-finishing-touches) | Both themes, the main menu, Esc |
| [10. Zip it and share it](#step-10-zip-it-and-share-it) | A zip laid out like the game folder |
| [The finished files](#the-finished-files) | Every file, complete |

## Step 1: What you need, and the two folders

- EDGEmobile and EDGEphone installed and switched on ([Install and set up](../edgemobile/install.html)).
- The game running, with EDGEphone open. A real phone [connected](../edgemobile/connecting.html) helps from step 7, but isn't required.
- A text editor. [REDcode](../redcode/) or VS Code is nicer than Notepad.
- REDnode's **Hot reload** switched on (**F10**, the launcher, the gear, **Hot reload**), so the package restarts each time you save one of its files. See [the working loop](../rednode/making-mods.html#the-working-loop).

Street Log has two halves, in two folders of the game folder:

| Folder | Holds |
|---|---|
| `red4ext/plugins/REDnode/mobile-apps/street-log/` | **The app**: what you see on the phone. `mobile-app.json`, `index.html`, `app.css`, `app.js`, `icon.svg` |
| `red4ext/plugins/REDnode/apps/street-log/` | **The package**: what runs on the PC. `rednode-app.json`, `mod.mjs`, `service.mjs` |

Make both folders now.

## Step 2: The manifest and the icon

In the app's folder, `mobile-app.json`:

```json
{
  "id": "street-log",
  "name": "Street Log",
  "version": "0.1.0",
  "author": "You",
  "description": "Notes from the street, with Night City's time on each.",
  "entry": "index.html",
  "icon": "icon.svg",
  "package": "street-log",
  "requires": { "edgemobile": ">=0.2.0" }
}
```

The `id` is the folder's name. `package` names the REDnode package you'll write in step 4.

`icon.svg`, 64 by 64 with the phone's cut corner: a page with lines of writing.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="0,0 50,0 64,14 64,64 0,64" fill="#151925"/>
  <path d="M18 16h22l6 6v26H18z" fill="none" stroke="#19f3ff" stroke-width="3"/>
  <path d="M24 28h16M24 35h16M24 42h10" stroke="#fcee0a" stroke-width="3"/>
  <path d="M14 54h18" stroke="#ff2a52" stroke-width="3"/>
</svg>
```

Make an empty `index.html` for now, since an app must have its entry page. Look at EDGEphone: **Street Log** is on the home screen already. EDGEmobile notices a new app folder within a second.

{% include shot.html src="/assets/shots/edgephone/tutorial-step2-icon.png" alt="EDGEphone's home screen with the time 21:02 and six app icons, Street Log's cyan page with yellow lines among them" caption="Step 2: Street Log's icon on the home screen" shows="The phone's home screen (EDGEphone in the game, or a test harness at phone size) with the Street Log icon, a cyan page with yellow lines on the dark cut-corner tile, labelled STREET LOG, beside the other apps and Settings." %}

## Step 3: The page

`index.html`. The four style sheets are the phone's own fonts and colours; `/mobile.js` is the library, loaded before your script.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Street Log</title>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/theme/tokens.css">
<link rel="stylesheet" href="/theme/nc.css">
<link rel="stylesheet" href="/theme/themes.css">
<link rel="stylesheet" href="app.css">
<script src="/mobile.js"></script>
<script src="app.js" defer></script>
</head>
<body class="nc">
<main>
  <div class="nc-eyebrow">Street Log</div>
  <section class="nc-panel nc-panel--hero">
    <div class="nc-panel__head"><h1 class="nc-panel__title">New note</h1><span id="screen" class="nc-panel__meta"></span></div>
    <textarea id="text" rows="3" maxlength="280" placeholder="What happened?"></textarea>
    <button type="button" id="add" class="nc-btn nc-btn--primary nc-btn--block">Add to the log</button>
  </section>
  <p id="note" class="note" role="status"></p>
  <ul id="notes" class="notes"></ul>
  <p id="empty" class="note">No notes yet.</p>
</main>
</body>
</html>
```

`app.css`. Only the phone's colour names, never colours themselves, so both themes come out right:

```css
html, body { margin: 0; min-height: 100%; background: var(--bg-000); color: var(--ink); }
/* The design system's buttons set their own display: keep `hidden` meaning hidden. */
[hidden] { display: none !important; }
main { display: flex; flex-direction: column; gap: 16px; padding: max(env(safe-area-inset-top), 48px) 20px 24px; }
textarea {
  box-sizing: border-box; width: 100%; margin: 0 0 12px; padding: 10px 12px;
  border: 1px solid var(--line); background: var(--bg-100); color: var(--ink);
  font: 500 17px/24px var(--font-body); resize: none;
}
textarea:focus { outline: 2px solid var(--cyan); outline-offset: -2px; }
.note { margin: 0; min-height: 20px; font-size: 14px; line-height: 20px; color: var(--ink-dim); }
.notes { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.notes li { padding: 12px 0; border-bottom: 1px solid var(--line); }
.notes .when { font-family: var(--font-mono); font-size: 12px; line-height: 16px; color: var(--cyan); }
.notes .text { margin-top: 4px; overflow-wrap: anywhere; }
```

Make an empty `app.js` too. The phone keeps an app open once you've opened it, so to see your page change, [load it afresh](quickstarts.html#hello-in-five-minutes): switch EDGEphone off and on in the Mod Manager, or on a real phone, close the EDGEmobile app and open it again. Open Street Log.

{% include shot.html src="/assets/shots/edgephone/tutorial-step3-page.png" alt="Street Log open on EDGEphone: a New note panel with an empty text box and a red Add to the log button, and No notes yet below it" caption="Step 3: the page, in the phone's style" shows="Street Log open on the phone: the eyebrow '// STREET LOG', a hero panel titled NEW NOTE with an empty text box ('What happened?') and a full-width red ADD TO THE LOG button, and below it 'No notes yet.'" %}

## Step 4: The package

The page can't save anything: it has no storage that lasts, and it can't reach the network or your files. The package does that. In the package's folder:

`rednode-app.json`:

```json
{
  "id": "street-log",
  "name": "Street Log",
  "version": "0.1.0",
  "author": "You",
  "description": "The package behind the Street Log mobile app: it keeps your notes, with Night City's time, on this PC. Open Street Log on EDGEmobile's phone.",
  "main": "mod.mjs",
  "service": "service.mjs",
  "isolation": "process",
  "open": false,
  "requires": { "rednode": ">=0.47.2", "edgemobile": ">=0.2.0" }
}
```

It has a Node mod (`main`) that keeps the notes, a service file (`service`) that answers the app, and no window. `isolation` and `open` are as in EDGEmobile's sample app.

`mod.mjs`, keeping the notes in a file in the package's own data folder:

```js
// Street Log's package: keeps the notes in its data folder.
import { pkg } from 'rednode';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync(pkg.dataDir, { recursive: true });
const file = join(pkg.dataDir, 'notes.json');
let notes = [];
try {
  notes = JSON.parse(readFileSync(file, 'utf8'));
} catch {
  // the first start: no notes yet
}

/** Every note, newest first. */
export function list() {
  return notes;
}

/** Adds a note from a screen ('game' or 'phone') and keeps it. */
export async function add(text, screen) {
  const note = { text, when: null, from: screen };
  notes = [note, ...notes].slice(0, 200);
  writeFileSync(file, JSON.stringify(notes, null, 2));
  return notes;
}
```

`service.mjs`, the one function the app reaches:

```js
// Street Log's service: the one function its mobile app reaches, through EDGEmobile.
import { service } from 'rednode';
import { add, list } from './mod.mjs';

export async function mobile(request) {
  // Only EDGEmobile may call, and only for this package's own app.
  if (service.caller()?.id !== 'edgemobile') throw new Error('Only EDGEmobile may call Street Log');
  if (request?.app !== 'street-log') throw new Error('Only the Street Log app may call it');
  switch (request.call) {
    case 'list':
      return list();
    case 'add': {
      // Arguments come from a page: check them.
      const text = request.args[0];
      if (typeof text !== 'string' || !text.trim()) throw new Error('Write something first.');
      return add(text.trim().slice(0, 280), request.screen);
    }
    default:
      throw new Error(`No such call: ${request.call}`);
  }
}
```

Now press **F10**, open the **Mod Manager**, find **Street Log** and switch it on. The notes will be in `%APPDATA%\@rednode\overlay\packages\street-log\notes.json`, outside the game folder, so an update of your package never loses them.

{% include shot.html src="/assets/shots/edgephone/tutorial-step4-mod-manager.png" alt="REDnode's Mod Manager with Street Log selected and running; its details list REDnode and EDGEmobile under Requires, and its service" caption="Step 4: the package in the Mod Manager" shows="REDnode's Mod Manager in the game with Street Log selected and switched on, its details showing its service file and that it requires EDGEmobile." %}

## Step 5: The script

`app.js`:

```js
// Street Log's page: notes from the street, kept by its package on the PC.
const $ = (id) => document.getElementById(id);

function when(n) {
  const time = n.when ? `${n.when.time} · day ${n.when.day}` : 'no time';
  return `${time} · from ${n.from === 'game' ? 'the game' : 'your phone'}`;
}

function draw(notes) {
  $('notes').replaceChildren(...notes.map((n) => {
    const li = document.createElement('li');
    const head = document.createElement('div');
    head.className = 'when';
    head.textContent = when(n);
    const text = document.createElement('div');
    text.className = 'text';
    text.textContent = n.text; // set as text, never as HTML
    li.append(head, text);
    return li;
  }));
  $('empty').hidden = notes.length > 0;
}

async function load() {
  try {
    draw(await mobile.call('list'));
    $('note').textContent = '';
  } catch (err) {
    $('note').textContent = err.message; // the package is off, or the phone lost the game
  }
}

async function add() {
  const text = $('text').value.trim();
  if (!text) return;
  $('add').disabled = true;
  try {
    draw(await mobile.call('add', text));
    $('text').value = '';
    $('note').textContent = '';
  } catch (err) {
    $('note').textContent = err.message;
  } finally {
    $('add').disabled = false;
  }
}

$('add').addEventListener('click', add);
// Enter adds the note; Shift+Enter starts a new line.
$('text').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    add();
  }
});

mobile.ready.then(() => {
  $('screen').textContent = mobile.screen === 'game' ? 'in the game' : 'on your phone';
  load();
});
```

Load the app afresh and write a note. It goes to the package, which keeps it and answers with the whole list. The note's text is set with `textContent`, so a note that looks like HTML shows as text and can't run anything.

Switch the package off in the Mod Manager and try to add a note: the app shows why it can't. That's what a player sees too.

{% include shot.html src="/assets/shots/edgephone/tutorial-step5-first-note.png" alt="Street Log with one note under the New note panel, marked no time, from the game: Met a fixer at Lizzie's. Owes me one." caption="Step 5: the first note" shows="Street Log on the phone with one note in the list under the New note panel: a small cyan line 'no time · from the game' and under it the note's text, such as 'Met a fixer at Lizzie's. Owes me one.'" %}

## Step 6: Night City's time on each note

The package reads the game's time when a note is added. Two rules: ask the game for nothing while V is not in the world, and keep nothing from the world between calls, since a load ends every game object held. See REDnode's [Is V in the world?](../rednode/game-api.html#is-v-in-the-world).

In `mod.mjs`, change the first `import` and add the world flag and `gameTime` under the notes:

```js
import { api, game, pkg } from 'rednode';
```

```js
// V in the world: false while the game starts, at the main menu and from the start of every load.
let inWorld = false;
const onState = (s) => (inWorld = !!(s?.connected && s?.world));
game.onState(onState);
game.state().then(onState).catch(() => {});

/** Night City's time and day, or null while V is not in the world. */
async function gameTime() {
  if (!inWorld) return null;
  try {
    const time = await api.GameInstance.GetTimeSystem(game.instance);
    const seconds = (await time.GetGameTime()).seconds;
    const hh = String(Math.floor((seconds % 86400) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    return { time: `${hh}:${mm}`, day: Math.floor(seconds / 86400) + 1 };
  } catch (err) {
    // A load that started between two calls: not a failure.
    if (/not in the world yet/i.test(err?.message ?? '')) return null;
    throw err;
  }
}
```

and in `add`, use it:

```js
  const note = { text, when: await gameTime(), from: screen };
```

Save. With Hot reload on, the package restarts. Load a save if you haven't, write a note, and it carries Night City's time and day.

{% include shot.html src="/assets/shots/edgephone/tutorial-step6-time.png" alt="Street Log with two notes: the newest marked 21:02, day 94, from the game, the older one marked no time" caption="Step 6: Night City's time on each note" shows="Street Log on the phone with two notes: the newest marked '14:58 · day 94 · from the game' in small cyan type above its text, the older one 'no time · from the game'." %}

## Step 7: Live on both screens

The package now tells every screen with Street Log open when the list changes. In `mod.mjs`, import `service` too:

```js
import { api, game, pkg, service } from 'rednode';
```

and in `add`, after `writeFileSync`:

```js
  service.emit('mobile', { event: 'notes', data: notes });
```

In `app.js`, at the end, listen for it, and read the list afresh whenever the app comes back on screen:

```js
// The package's news: the list changed, on this screen or another.
mobile.on('notes', draw);
// The phone keeps a few apps open: shown again, read afresh.
mobile.on('visible', (shown) => {
  if (shown) load();
});
```

Open Street Log on EDGEphone and on your real phone. Write a note on the real phone: it appears in the game a moment later. The news reaches every screen that has the app open, shown or kept open behind another app.

{% include shot.html src="/assets/shots/edgephone/tutorial-step7-both-screens.png" caption="Step 7: one note, two screens" shows="Side by side: a real Android phone with Street Log open, a note just added at the top marked 'from your phone', and EDGEphone in the game showing the same note at the top of its list." %}

## Step 8: A badge

Notes you jot on your real phone should wait for you in the game. The package counts them and puts the count on the app's icon; opening Street Log in the game clears it. The badge is the package's to set, never the page's.

In `mod.mjs`, add the count, raise it in `add` for notes from a real phone, and add `looked`:

```js
let unseen = 0; // notes from a real phone, not yet read in the game
```

```js
  // in add(), after the emit of 'notes':
  if (screen === 'phone') {
    unseen += 1;
    service.emit('mobile', { event: 'badge', data: { count: unseen } });
  }
```

```js
/** Street Log was opened in the game: the badge goes. */
export function looked() {
  unseen = 0;
  service.emit('mobile', { event: 'badge', data: { count: 0 } });
}
```

In `service.mjs`, import `looked` and answer it:

```js
import { add, list, looked } from './mod.mjs';
```

```js
    case 'looked':
      looked();
      return true;
```

In `app.js`, tell the package when the app is seen in the game, in `load()` after `$('note').textContent = '';`:

```js
    if (mobile.screen === 'game') mobile.call('looked').catch(() => {});
```

Go home on EDGEphone. Write a note on your real phone: a **1** appears on Street Log's icon, in the game and on your phone. Open Street Log in the game, and it goes.

EDGEmobile keeps a badge only while it runs. After a restart the icon starts with none, which suits Street Log.

{% include shot.html src="/assets/shots/edgephone/tutorial-step8-badge.png" caption="Step 8: a note waiting in the game" shows="EDGEphone's home screen in the game with a small badge showing 1 on the corner of Street Log's icon, after a note was written on the real phone." %}

## Step 9: Finishing touches

**Both themes.** Open **Settings** on the phone and pick **Edgemodders**. Street Log turns with the phone: the title and the main button go yellow, since `var(--red)` is the theme's voice colour, whatever its value. Pick **Night City** again.

**The main menu.** Go to the main menu and write a note. The package can't read the time there, so the note says "no time". In `app.js`, say it better:

```js
  const time = n.when ? `${n.when.time} · day ${n.when.day}` : 'before a save was loaded';
```

**Esc.** Press Esc in Street Log on EDGEphone: the phone goes home. Street Log has no dialog of its own, so it doesn't need to keep Esc. An app that does should read [Keeping Esc](examples.html#keeping-esc).

**Long notes.** The text box stops at 280 characters, and the package cuts anything longer anyway: never trust the page alone.

{% include shot.html src="/assets/shots/edgephone/tutorial-step9-themes.png" alt="Street Log in the Edgemodders theme, its title and Add to the log button yellow; one of its two notes is marked before a save was loaded, from the game" caption="Step 9: Street Log in the Edgemodders theme" shows="Street Log on the phone in the Edgemodders theme: the eyebrow in cyan, the panel title NEW NOTE and the full-width ADD TO THE LOG button in yellow, and a note in the list marked 'before a save was loaded'." %}

## Step 10: Zip it and share it

Players install your app as they install any mod, so the zip is laid out like the game folder.

1. Make a staging folder anywhere outside the game folder, say `StreetLog-build`, and in it copy both halves to their game paths:

   ```
   StreetLog-build/
     red4ext/plugins/REDnode/mobile-apps/street-log/   mobile-app.json, index.html, app.css, app.js, icon.svg
     red4ext/plugins/REDnode/apps/street-log/          rednode-app.json, mod.mjs, service.mjs
   ```

2. If you want a readme in the zip, put `README.txt` inside the app's folder, `mobile-apps/street-log/`, rather than beside `red4ext`, so a mod manager has nothing to guess about. Say there what Street Log does, that it needs REDnode and EDGEmobile 0.2.0 or later, and how to install it; say the same on your release page.
3. Zip it. In a terminal in `StreetLog-build`, Windows' own `tar` makes a zip: `tar -a -c -f StreetLog-0.1.0.zip red4ext`. Or in File Explorer, right-click `red4ext` and pick **Send to**, **Compressed (zipped) folder**, then rename the zip. Either way, `red4ext` must be at the top of the zip.
4. Check the zip as a player would. Take your hand-made folders out of the game folder first: the two `street-log` folders. Then add the zip to [EDGEdeck](../edgedeck/adding-mods.html) and deploy, start the game, switch **Street Log** on in the Mod Manager, and open it on the phone. Your notes are still there: they live in the package's data folder, not in the game folder.

{% include shot.html src="/assets/shots/edgephone/tutorial-step10-edgedeck.png" caption="Step 10: Street Log as a mod in EDGEdeck" shows="VS Code in the REDnode HUD theme with EDGEdeck's Mods view, Street Log 0.1.0 added from StreetLog-0.1.0.zip and switched on, ready to deploy." %}

Then share it: a GitHub release, a page on Nexus Mods, or the EDGEmodders [Discord](https://discord.gg/63qP3Erw43). Say plainly what it needs (REDnode, and EDGEmobile 0.2.0 or later) and what it keeps (notes, in REDnode's data folder on the player's PC).

**Where next:** add the district to each note, as [Night City Now](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/night-city-now) reads it; delete a note with a second call; share a note as a picture from a real phone with [`mobile.share`](examples.html#sharing-a-picture).

## The finished files

### The app: `mobile-apps/street-log/`

`mobile-app.json`, `icon.svg`, `index.html` and `app.css` are as in steps 2 and 3. `app.js`:

```js
// Street Log's page: notes from the street, kept by its package on the PC.
const $ = (id) => document.getElementById(id);

function when(n) {
  const time = n.when ? `${n.when.time} · day ${n.when.day}` : 'before a save was loaded';
  return `${time} · from ${n.from === 'game' ? 'the game' : 'your phone'}`;
}

function draw(notes) {
  $('notes').replaceChildren(...notes.map((n) => {
    const li = document.createElement('li');
    const head = document.createElement('div');
    head.className = 'when';
    head.textContent = when(n);
    const text = document.createElement('div');
    text.className = 'text';
    text.textContent = n.text; // set as text, never as HTML
    li.append(head, text);
    return li;
  }));
  $('empty').hidden = notes.length > 0;
}

async function load() {
  try {
    draw(await mobile.call('list'));
    $('note').textContent = '';
    if (mobile.screen === 'game') mobile.call('looked').catch(() => {});
  } catch (err) {
    $('note').textContent = err.message; // the package is off, or the phone lost the game
  }
}

async function add() {
  const text = $('text').value.trim();
  if (!text) return;
  $('add').disabled = true;
  try {
    draw(await mobile.call('add', text));
    $('text').value = '';
    $('note').textContent = '';
  } catch (err) {
    $('note').textContent = err.message;
  } finally {
    $('add').disabled = false;
  }
}

$('add').addEventListener('click', add);
// Enter adds the note; Shift+Enter starts a new line.
$('text').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    add();
  }
});

mobile.ready.then(() => {
  $('screen').textContent = mobile.screen === 'game' ? 'in the game' : 'on your phone';
  load();
});
// The package's news: the list changed, on this screen or another.
mobile.on('notes', draw);
// The phone keeps a few apps open: shown again, read afresh.
mobile.on('visible', (shown) => {
  if (shown) load();
});
```

### The package: `apps/street-log/`

`rednode-app.json` is as in step 4. `mod.mjs`:

```js
// Street Log's package: keeps the notes, with Night City's time, in its data folder.
import { api, game, pkg, service } from 'rednode';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync(pkg.dataDir, { recursive: true });
const file = join(pkg.dataDir, 'notes.json');
let notes = [];
try {
  notes = JSON.parse(readFileSync(file, 'utf8'));
} catch {
  // the first start: no notes yet
}

// V in the world: false while the game starts, at the main menu and from the start of every load.
let inWorld = false;
const onState = (s) => (inWorld = !!(s?.connected && s?.world));
game.onState(onState);
game.state().then(onState).catch(() => {});

let unseen = 0; // notes from a real phone, not yet read in the game

/** Night City's time and day, or null while V is not in the world. */
async function gameTime() {
  if (!inWorld) return null;
  try {
    const time = await api.GameInstance.GetTimeSystem(game.instance);
    const seconds = (await time.GetGameTime()).seconds;
    const hh = String(Math.floor((seconds % 86400) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    return { time: `${hh}:${mm}`, day: Math.floor(seconds / 86400) + 1 };
  } catch (err) {
    // A load that started between two calls: not a failure.
    if (/not in the world yet/i.test(err?.message ?? '')) return null;
    throw err;
  }
}

/** Every note, newest first. */
export function list() {
  return notes;
}

/** Adds a note from a screen ('game' or 'phone'), keeps it, and tells every screen. */
export async function add(text, screen) {
  const note = { text, when: await gameTime(), from: screen };
  notes = [note, ...notes].slice(0, 200);
  writeFileSync(file, JSON.stringify(notes, null, 2));
  service.emit('mobile', { event: 'notes', data: notes });
  if (screen === 'phone') {
    unseen += 1;
    service.emit('mobile', { event: 'badge', data: { count: unseen } });
  }
  return notes;
}

/** Street Log was opened in the game: the badge goes. */
export function looked() {
  unseen = 0;
  service.emit('mobile', { event: 'badge', data: { count: 0 } });
}
```

`service.mjs`:

```js
// Street Log's service: the one function its mobile app reaches, through EDGEmobile.
import { service } from 'rednode';
import { add, list, looked } from './mod.mjs';

export async function mobile(request) {
  // Only EDGEmobile may call, and only for this package's own app.
  if (service.caller()?.id !== 'edgemobile') throw new Error('Only EDGEmobile may call Street Log');
  if (request?.app !== 'street-log') throw new Error('Only the Street Log app may call it');
  switch (request.call) {
    case 'list':
      return list();
    case 'add': {
      // Arguments come from a page: check them.
      const text = request.args[0];
      if (typeof text !== 'string' || !text.trim()) throw new Error('Write something first.');
      return add(text.trim().slice(0, 280), request.screen);
    }
    case 'looked':
      looked();
      return true;
    default:
      throw new Error(`No such call: ${request.call}`);
  }
}
```
