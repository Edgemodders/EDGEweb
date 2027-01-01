---
title: Quickstarts for mobile apps
nav_title: Quickstarts
section: EDGEphone
order: 3
description: "Three short starts for building EDGEmobile mobile apps: a Hello app on the phone in five minutes, an app with a REDnode package behind it, and an app that reads the game's state and gets news from its package."
reviewed: 2026-12-31
---

# <span class="y">Quickstarts</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

Three short starts, each building on the last. By the end you have an app on the phone that talks to a REDnode package and shows Night City's time. The code follows EDGEmobile's [guide for modders](https://edgemodders.github.io/EDGEmobile/mobile-apps.html) and its sample app. Each start's finished files are in EDGEmobile's repo, tested by its offline checks: [samples/hello](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/hello), [samples/ping](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/ping) and [samples/ping-clock](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/ping-clock) (Ping with Night City's time; it keeps the id `ping`, so it installs into `apps/ping/` and `mobile-apps/ping/`). They have not been run in the game yet.

| Quickstart | You make | Takes |
|---|---|---|
| [1. Hello in five minutes](#hello-in-five-minutes) | An app with no package: a page on the phone | 5 minutes |
| [2. An app with a package](#an-app-with-a-package) | An app that calls a REDnode package on the PC | 10 minutes |
| [3. Reading the game](#reading-the-game) | The package reads Night City's time and sends it to the app | 10 minutes |

**Before you start:** EDGEmobile and EDGEphone installed and switched on ([Install and set up](../edgemobile/install.html)), and the game running with EDGEphone open. A real phone is optional: everything here works on EDGEphone in the game. A plain text editor is enough; [REDcode](../redcode/) or VS Code is nicer.

## Hello in five minutes

### 1. Make the folder

In the game folder, make `red4ext/plugins/REDnode/mobile-apps/hello/`. Every mobile app is one folder in `mobile-apps/`, and the folder's name is the app's id.

### 2. The manifest: `mobile-app.json`

```json
{
  "id": "hello",
  "name": "Hello",
  "version": "0.1.0",
  "author": "You",
  "description": "My first mobile app.",
  "entry": "index.html",
  "icon": "icon.svg"
}
```

`id` must be the folder's name. `name` is the label under the icon.

### 3. The page: `index.html`

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Hello</title>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/theme/tokens.css">
<link rel="stylesheet" href="/theme/nc.css">
<link rel="stylesheet" href="/theme/themes.css">
<style>
  html, body { margin: 0; min-height: 100%; background: var(--bg-000); color: var(--ink); }
  main { display: grid; gap: 16px; padding: 48px 20px 24px; }
</style>
<script src="/mobile.js"></script>
<script src="hello.js" defer></script>
</head>
<body class="nc">
<main>
  <div class="nc-eyebrow">Hello</div>
  <section class="nc-panel nc-panel--hero">
    <div class="nc-panel__head"><h1 class="nc-panel__title">Hello, Night City</h1></div>
    <p id="where">…</p>
  </section>
  <button type="button" id="home" class="nc-btn nc-btn--secondary">Home</button>
</main>
</body>
</html>
```

The four style sheets are the phone's own fonts and colours, so your app matches the phone in both themes. `/mobile.js` is the library every app uses; load it before your own script.

### 4. The script: `hello.js`

```js
mobile.ready.then(() => {
  document.getElementById('where').textContent =
    mobile.screen === 'game' ? 'You are on the phone in the game.' : 'You are on your real phone.';
});
document.getElementById('home').addEventListener('click', () => mobile.home());
```

Scripts must be files of their own: an app's page may not run scripts written inside the HTML.

### 5. The icon: `icon.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="0,0 50,0 64,14 64,64 0,64" fill="#151925"/>
  <path d="M22 18v28M42 18v28M22 32h20" fill="none" stroke="#fcee0a" stroke-width="4" stroke-linecap="square"/>
  <path d="M14 54h18" stroke="#ff2a52" stroke-width="3"/>
</svg>
```

64 by 64, with the phone's cut top-right corner.

### 6. Look at the phone

The **Hello** icon is already on EDGEphone's home screen: EDGEmobile notices a new app folder within a second, with no restart. Click it. It says you are on the phone in the game. **Home**, the bar at the bottom, or **Esc** take you back.

On your real phone, the same app is there too, and says so.

{% include shot.html src="/assets/shots/edgephone/quickstarts-hello.png" alt="EDGEphone showing the Hello app: a panel titled Hello, Night City with the line You are on the phone in the game, and a Home button under it" caption="Hello, on the phone" shows="The phone (EDGEphone in the game, or a test harness at phone size) showing the Hello app: the eyebrow '// HELLO', a hero panel titled HELLO, NIGHT CITY with 'You are on the phone in the game.' under it, and a cyan Home button." %}

**Seeing your changes.** EDGEmobile serves your files fresh each time an app opens, but the phone keeps up to three apps open, and an open app is not reloaded. To see an edit: on a real phone, close the EDGEmobile app or tab and open it again; in the game, switch EDGEphone off and on in the Mod Manager and open it again (it should load afresh; not tried as a working loop). A new or removed app folder shows at once.

## An app with a package

The app's page can't reach the network or the game. For anything on the PC, it calls its **package**: a REDnode package whose service file has one function, `mobile(request)`.

### 1. The package

Make `red4ext/plugins/REDnode/apps/ping/` with two files.

`rednode-app.json`:

```json
{
  "id": "ping",
  "name": "Ping",
  "version": "0.1.0",
  "author": "You",
  "description": "The package behind the Ping mobile app.",
  "service": "service.mjs",
  "requires": { "edgemobile": ">=0.2.0" }
}
```

`service.mjs`:

```js
import { service } from 'rednode';

let count = 0;

export async function mobile(request) {
  // Only EDGEmobile may call, and only for this package's own app.
  if (service.caller()?.id !== 'edgemobile') throw new Error('Only EDGEmobile may call Ping');
  if (request?.app !== 'ping') throw new Error('Only the Ping app may call it');
  switch (request.call) {
    case 'ping':
      count += 1;
      return { reply: `Pong number ${count}`, screen: request.screen, said: String(request.args[0] ?? '') };
    default:
      throw new Error(`No such call: ${request.call}`);
  }
}
```

EDGEmobile calls `mobile` with `{ app, screen, call, args }`: the app's id, `'game'` or `'phone'`, the call's name and its arguments. Whatever you return goes back to the app, as plain JSON. Whatever you throw arrives in the app as an error with your message. Check `service.caller()` and `request.app` first, every time.

A package can have a service file and no Node mod (`main`). See REDnode's [Mod services](../rednode/making-mods.html#mod-services).

### 2. The app

Make `red4ext/plugins/REDnode/mobile-apps/ping/`. Copy `index.html` and `icon.svg` from Hello, and change in `index.html` the title, the small heading above the panel and the panel's title to Ping, and the script's name to `ping.js` (the whole page is in [samples/ping](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/ping/mobile/index.html)). Give the page a button and a line for the answer, in place of the `<p id="where">`:

```html
    <button type="button" id="ping" class="nc-btn nc-btn--primary">Ping the PC</button>
    <p id="out"></p>
```

`mobile-app.json` names the package:

```json
{
  "id": "ping",
  "name": "Ping",
  "version": "0.1.0",
  "entry": "index.html",
  "icon": "icon.svg",
  "package": "ping"
}
```

`ping.js`:

```js
const out = document.getElementById('out');
document.getElementById('ping').addEventListener('click', async () => {
  try {
    const answer = await mobile.call('ping', 'hello from the app');
    out.textContent = `${answer.reply}, on the ${answer.screen} screen`;
  } catch (err) {
    out.textContent = err.message;
  }
});
document.getElementById('home').addEventListener('click', () => mobile.home());
```

### 3. Switch it on and try it

1. Press **F10**, open the **Mod Manager**, find **Ping** and switch it on.
2. On the phone, open **Ping** and press **Ping the PC**. It answers "Pong number 1, on the game screen".
3. Switch the package off and press again: the call fails, and the app shows the reason: "Ping needs its REDnode package switched on in the Mod Manager." (EDGEmobile's words for REDnode's "Ping is off"). Catch the error and show it, as `ping.js` does.

The app and the package share the id `ping` here, which is tidy but not required: `package` in the manifest is what links them.

## Reading the game

Now the package reads Night City's time from the game, answers the app with it, and sends the app news every few seconds without being asked.

### 1. A Node mod in the package

Add `mod.mjs` to `apps/ping/`:

```js
import { api, game, service } from 'rednode';

// Ask the game for nothing while V is not in the world: false while the game starts, at the
// main menu and from the start of every load.
let inWorld = false;
const onState = (s) => (inWorld = !!(s?.connected && s?.world));
game.onState(onState);
game.state().then(onState).catch(() => {});

/** Night City's time: { inWorld, time, day }. Nothing from the world is kept between calls. */
export async function clock() {
  if (!inWorld) return { inWorld: false };
  try {
    const time = await api.GameInstance.GetTimeSystem(game.instance);
    const seconds = (await time.GetGameTime()).seconds;
    const hh = String(Math.floor((seconds % 86400) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    return { inWorld: true, time: `${hh}:${mm}`, day: Math.floor(seconds / 86400) + 1 };
  } catch (err) {
    // A load that started between two calls: V is not in the world any more. Not a failure.
    if (/not in the world yet/i.test(err?.message ?? '')) return { inWorld: false };
    throw err;
  }
}

// News for the app, every 5 seconds: it reaches every screen with the app open.
const timer = setInterval(async () => {
  const now = await clock().catch(() => null);
  if (now) service.emit('mobile', { event: 'clock', data: now });
}, 5000);
timer.unref?.();
```

Name it in `rednode-app.json`, beside the service, and ask for REDnode 0.47.2, which `game.state().world` needs:

```json
  "main": "mod.mjs",
  "service": "service.mjs",
  "requires": { "rednode": ">=0.47.2", "edgemobile": ">=0.2.0" }
```

The service file runs in the same Node mod, so it can import from it. In `service.mjs`, add the import and a case:

```js
import { clock } from './mod.mjs';
```

```js
    case 'clock':
      return clock();
```

### 2. The app listens

Add a line for the time to the app's page, `<p id="clock">--:--</p>`, and to `ping.js`:

```js
function showClock(c) {
  document.getElementById('clock').textContent = c.inWorld ? `${c.time}, day ${c.day}` : 'Load a save';
}
mobile.ready.then(async () => showClock(await mobile.call('clock')))
  .catch((err) => (document.getElementById('clock').textContent = err.message));
mobile.on('clock', showClock);
```

`mobile.call('clock')` asks once, when the app opens. `mobile.on('clock', ...)` hears the package's news after that.

### 3. Try it

Switch **Ping** off and on in the Mod Manager, so its new `main` runs (or turn on REDnode's [Hot reload](../rednode/making-mods.html#the-working-loop), which restarts a package when you save its files). Reload the app as in [Seeing your changes](#hello-in-five-minutes). Load a save: the time shows, and moves on by itself. Go to the main menu: "Load a save".

{% include shot.html src="/assets/shots/edgephone/quickstarts-clock.png" alt="EDGEphone showing the Ping app: the Ping the PC button, then Pong number 1, on the game screen, and 21:02, day 94" caption="Ping, with Night City's time" shows="The phone showing the Ping app: the Ping the PC button, the line 'Pong number 1, on the game screen', and below it Night City's time and day, such as '14:58, day 94'." %}

### The rules for reading the game

| Rule | Why |
|---|---|
| Ask the game for nothing while `game.state().world` is false | The world isn't there while the game starts, at the main menu, and from the start of every load. REDnode refuses such calls |
| Keep nothing from the world between calls | A load ends every game object you held. Ask for the time system each time, as above |
| A refusal saying V is not in the world yet is a load starting | Treat it as "not in the world", not as an error |
| Answer within 15 seconds | Longer, and the app's call fails |

REDnode's [Game API](../rednode/game-api.html) and [Is V in the world?](../rednode/game-api.html#is-v-in-the-world) cover what you can read. The sample app, [Night City Now](https://github.com/Edgemodders/EDGEmobile/tree/main/samples/night-city-now), adds the district, in the player's language, and the rain.

**Next:** [Coding examples](examples.html) for badges, pictures, the theme and sharing, or the [Tutorial](tutorial.html) for a whole small app, zipped and ready to share.
