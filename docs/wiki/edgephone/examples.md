---
title: Coding examples for mobile apps
nav_title: Coding examples
section: EDGEphone
order: 4
description: "Short code patterns for EDGEmobile mobile apps: the manifest, living in the sandboxed frame, calling the package, events and the visible event, badges, pictures through media addresses, themes and the design tokens, sharing, dialing and messages, opening another app, keeping Esc, and a careful mobile service."
reviewed: 2026-12-31
---

# Coding <span class="y">examples</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

Short patterns, one per part of the library. Each follows EDGEmobile's [guide for modders](https://edgemodders.github.io/EDGEmobile/mobile-apps.html) and its sample app, Night City Now; the snippets themselves have not been run as tests of their own (the Quickstarts' and the Tutorial's apps have: [samples/](https://github.com/Edgemodders/EDGEmobile/tree/main/samples)). If you haven't made an app yet, start with the [Quickstarts](quickstarts.html).

| Example | |
|---|---|
| [The manifest](#the-manifest) | With and without a package |
| [Living in the sandboxed frame](#living-in-the-sandboxed-frame) | What works there and what doesn't |
| [Calling the package](#calling-the-package) | Arguments, answers, errors |
| [News from the package](#news-from-the-package) | Events, one screen or all |
| [Shown or put behind](#shown-or-put-behind) | The `visible` event |
| [Badges](#badges) | A number on the icon |
| [Pictures](#pictures) | Media addresses |
| [Themes and the design tokens](#themes-and-the-design-tokens) | Matching the phone |
| [Sharing a picture](#sharing-a-picture) | `mobile.share` |
| [Dialing and messages](#dialing-and-messages) | `mobile.dial`, `mobile.message` |
| [Opening another app](#opening-another-app) | `mobile.open` |
| [Keeping Esc](#keeping-esc) | For your own dialog |
| [A careful mobile service](#a-careful-mobile-service) | Checking what arrives |

## The manifest

An app with no package (it needs nothing from the PC):

```json
{
  "id": "tip-calc",
  "name": "Tip Calc",
  "version": "0.1.0",
  "author": "You",
  "description": "Split a bill at the Afterlife.",
  "icon": "icon.svg"
}
```

`entry` is left out, so the page is `index.html`. An app with a package names it:

```json
{
  "id": "gig-board",
  "name": "Gig Board",
  "version": "0.1.0",
  "author": "You",
  "description": "Gigs near V.",
  "entry": "index.html",
  "icon": "icon.svg",
  "package": "gig-board",
  "requires": { "edgemobile": ">=0.2.0" }
}
```

Every field is in the [Reference](reference.html#the-manifest).

## Living in the sandboxed frame

Every app runs in a sandboxed frame with an origin of its own. These rules come with every app's page:

| Works | Doesn't, and what to do instead |
|---|---|
| Loading your own files: scripts, styles, pictures, fonts | Fetching anything: `fetch`, `XMLHttpRequest` and WebSockets are blocked, even for your own files. Put data in a script file, or ask your package |
| Scripts in files of their own | Scripts written inside the HTML (`<script>…</script>`, `onclick="…"`). Move them into a `.js` file |
| Styles inside the HTML, and style sheets | |
| The phone's styles and fonts (`/theme/…`, `/fonts/fonts.css`) and `/mobile.js` | |
| Pictures from your package, through [media addresses](#pictures) | Pictures from the web |
| Buttons and inputs handled in your script | A form that submits itself: handle the click or the Enter key in your script |
| Keeping what must last in your package, on the PC | `localStorage`, `sessionStorage`, IndexedDB and cookies: a sandboxed page with no origin gets no storage that lasts, and browsers refuse it |
| | Opening new windows or tabs, and `alert` or `confirm` boxes: the sandbox doesn't allow them. Draw your own dialog |

File names in an app may use letters, digits, `-`, `_`, `.` and `/` only. A file with a space in its name is not served. The types served are `.html`, `.js`, `.css`, `.json`, `.txt`, `.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif` and `.woff2`.

Data you ship with the app goes in a script file, since the page can't fetch a `.json` file:

```js
// gigs.js, loaded with <script src="gigs.js"></script> before your own script
window.GIGS = [
  { id: 'cyberpsycho-1', title: 'Cyberpsycho sighting', district: 'Watson' },
  { id: 'heist-1', title: 'A quiet job', district: 'Westbrook' },
];
```

## Calling the package

```js
try {
  const result = await mobile.call('search', 'Watson', { limit: 10 });
  draw(result);
} catch (err) {
  // The package threw, it is switched off, the phone lost the game, or 15 seconds passed.
  showError(err.message);
}
```

| | |
|---|---|
| The name | Starts with a letter; letters, digits, `_` and `-`; up to 41 characters |
| The arguments | Up to 16, each plain JSON (text, numbers, true and false, lists, objects) |
| The answer | Whatever the package returns, as plain JSON |
| An error | The package's message (`throw new Error('…')` arrives as `err.message`), or EDGEmobile's: "That app is not installed.", "… has no package on the PC.", "Not a call.", "Too many arguments.", "Too many calls at once.", "Not connected to your game." |
| Limits | 15 seconds per call; up to 16 calls at once from one screen |

On the package's side, the same call arrives as:

```js
// request = { app: 'gig-board', screen: 'game' or 'phone', call: 'search', args: ['Watson', { limit: 10 }] }
```

## News from the package

In the package, `service.emit('mobile', …)` sends news to every screen that has the app open, shown or kept open behind another app:

```js
import { service } from 'rednode';

service.emit('mobile', { event: 'gig', data: { title: 'Cyberpsycho sighting', district: 'Watson' } });

// Only to real phones, or only to the phone in the game:
service.emit('mobile', { event: 'gig', data: gig, screen: 'phone' });
```

In the app:

```js
const stop = mobile.on('gig', (gig) => addToList(gig));
// Later, to stop listening:
stop();
```

A screen that doesn't have the app open doesn't get the news. So read the current state when the app opens, with a call, and use events for what changes after that.

## Shown or put behind

The phone keeps up to three apps open. When the player goes home or to another app, yours keeps running behind, and is told:

```js
mobile.on('visible', (shown) => {
  if (shown) refresh();      // back on screen: read afresh, it may have been a while
  else pauseAnimations();     // put behind another app, or the home screen
});
```

Past three open apps, the one used longest ago closes, and starts afresh next time.

## Badges

The badge is set by the package, never by the page. The event `badge` with `{ count }` puts a number on the app's icon on every screen; `0` takes it off:

```js
// In the package
let unseen = 0;

export function newThing() {
  unseen += 1;
  service.emit('mobile', { event: 'badge', data: { count: unseen } });
}

export function looked() {
  unseen = 0;
  service.emit('mobile', { event: 'badge', data: { count: 0 } });
}
```

```js
// In the app: the badge goes once the player looks
mobile.ready.then(() => mobile.call('looked'));
mobile.on('visible', (shown) => { if (shown) mobile.call('looked'); });
```

EDGEmobile keeps the count only while it runs. After a restart the icon has no badge until your package sends one again, so send it again when your package starts if it matters.

## Pictures

An app can't load pictures from the web, and no file path may reach a phone. Your package puts a picture in its own data folder (`pkg.dataDir`) and answers with `{ $media: 'path' }`, the path inside that folder. EDGEmobile swaps it for `{ url }`, a random address that works for an hour:

```js
// In the package: shots/postcard.png is in pkg.dataDir
export function latest() {
  return { title: 'Sunset over the Badlands', picture: { $media: 'shots/postcard.png' } };
}
```

```js
// In the app
const post = await mobile.call('latest');
if (post.picture) document.getElementById('picture').src = post.picture.url;
```

| | |
|---|---|
| Where it may be | Inside your package's own data folder only. A path that leaves it gives `null` |
| What it may be | A picture: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif` or `.svg`. Anything else gives `null` |
| How long | An hour. Ask your package again for a picture you show later, rather than keeping the address |
| In news | `{ $media }` works in `service.emit` data too |

Pictures you ship with the app itself (in its own folder) need none of this: `<img src="pictures/logo.png">` works.

## Themes and the design tokens

Link the phone's styles, and use its colour names, so your app follows the theme the player picks:

```html
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/theme/tokens.css">
<link rel="stylesheet" href="/theme/nc.css">
<link rel="stylesheet" href="/theme/themes.css">
```

```css
h1 { font-family: var(--font-display); color: var(--red); }       /* the voice: titles */
a, .chosen { color: var(--cyan); }                                  /* what you can tap */
.new { color: var(--yellow); }                                      /* attention */
.ok { color: var(--green); }
.card { background: var(--bg-200); color: var(--ink); }
.small { color: var(--ink-dim); font-family: var(--font-mono); }
```

The colour names are **roles**, named after Night City's look. In the Edgemodders theme the values swap: `--red` (the voice) becomes yellow and `--yellow` (attention) becomes red. So write `var(--red)` for "the title colour", and both themes come out right. Never write the colours themselves.

| Token | Use |
|---|---|
| `--bg-000` to `--bg-300` | Grounds, darkest to lightest |
| `--ink`, `--ink-dim` | Text, and secondary text |
| `--red` | The voice: titles, the main button |
| `--cyan` | Interaction: links, selection, secondary buttons |
| `--yellow` | Attention: badges, new things |
| `--green` | Success, online |
| `--font-display`, `--font-body`, `--font-mono` | Chakra Petch, Rajdhani, JetBrains Mono, shipped with EDGEmobile |

Add `class="nc"` to `<body>` for the phone's body text. `nc.css` has the design system's parts: `nc-panel` (with `nc-panel--hero`, `nc-panel__head`, `nc-panel__title`, `nc-panel__meta`), `nc-btn` (with `--primary`, `--secondary`, `--ghost`, `--block`), `nc-eyebrow`, `nc-tag`, `nc-list` and `nc-item`, `nc-toast`, `nc-appbar`, `nc-tabbar` and `nc-tab`, `nc-stat` and `nc-meter`, and more. Its buttons set their own `display`, so add `[hidden] { display: none !important; }` to your styles if you hide one with `hidden`.

The page's `<html data-theme>` always holds the theme, and `mobile.theme` too. For something you draw yourself, such as a canvas, redraw when it changes:

```js
mobile.on('theme', (theme) => redrawChart()); // theme is 'nightcity' or 'edgemodders'
```

Read a colour for a canvas from the page, so it follows the theme:

```js
const red = getComputedStyle(document.documentElement).getPropertyValue('--red').trim();
```

## Sharing a picture

On a real phone, `mobile.share` opens the phone's share sheet. Show the button only where it works, and call `share` straight from the tap:

```js
const button = document.getElementById('share');
mobile.ready.then(() => { button.hidden = !mobile.canShare; });

button.addEventListener('click', async () => {
  try {
    const blob = await new Promise((done) => canvas.toBlob(done, 'image/png'));
    const file = new File([blob], 'postcard.png', { type: 'image/png' });
    const shared = await mobile.share({ title: 'Night City', text: 'Greetings from Watson', files: [file] });
    note.textContent = shared ? 'Shared.' : '';   // false: the player closed the sheet
  } catch (err) {
    note.textContent = err.message;               // in the game: "Sharing works on your phone, not in the game."
  }
});
```

| | |
|---|---|
| Where | A real phone whose browser shares pictures (`mobile.canShare` is true). Never in the game |
| When | Right after a tap. A phone refuses a share that doesn't follow one, with "Tap Share again: the phone allows sharing only right after a tap." |
| What | A title (up to 200 characters), text (up to 2,000) and up to one PNG, JPEG or WebP file of up to 8 MB. Longer text is cut, and a file of another type or size is left out |
| Answer | `true` once shared, `false` if the player closed the sheet |

Night City Now's `app.js` draws its postcard on a canvas in the theme's colours: see the [sample](https://github.com/Edgemodders/EDGEmobile/blob/main/samples/night-city-now/mobile/app.js).

## Dialing and messages

On a real phone, these open the phone's own dialer or messages with the number, and the text, filled in. The player still presses call or send. Call them from a tap:

```js
callButton.addEventListener('click', () => mobile.dial('+1 555 0134').catch((err) => show(err.message)));
textButton.addEventListener('click', () => mobile.message('5550134', 'On my way, choom').catch((err) => show(err.message)));
```

A number may have spaces, dots, dashes and brackets, which are dropped; what is left must be 2 to 20 digits, `*` or `#`, with an optional `+` first, or the call rejects with "That is not a phone number." In the game both reject with "Calls and texts work on your phone, not in the game."

Don't write `tel:` or `sms:` links in your page: inside the frame they don't work. Always go through the library.

## Opening another app

```js
try {
  await mobile.open('night-city-now');   // the other app's id, its folder's name
} catch {
  show('Night City Now is not installed.');
}
```

Only the app on the screen may open another, so an app kept open behind can't take the screen.

## Keeping Esc

Esc sends the player home. An app with a dialog of its own keeps Esc while the dialog is open:

```js
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dialog.hidden) {
    e.preventDefault();      // the phone sees it was kept, and doesn't go home
    dialog.hidden = true;
  }
});
```

Listen on `document` (or on the dialog itself), not on `window`. `/mobile.js` listens on `window` and was loaded first, so a handler of yours on `window` would run after it had already sent the player home. A key reaches `document` before `window`.

## A careful mobile service

Arguments come from a page, so check each before you use it:

```js
import { service } from 'rednode';
import { addNote, notes } from './mod.mjs';

export async function mobile(request) {
  if (service.caller()?.id !== 'edgemobile') throw new Error('Only EDGEmobile may call');
  if (request?.app !== 'gig-board') throw new Error('Only its own app may call');
  const [first] = request.args;
  switch (request.call) {
    case 'notes':
      return notes();
    case 'addNote': {
      if (typeof first !== 'string' || !first.trim()) throw new Error('Write something first.');
      return addNote(first.trim().slice(0, 280), request.screen);
    }
    default:
      throw new Error(`No such call: ${request.call}`);
  }
}
```

| Do | Why |
|---|---|
| Check `service.caller()` and `request.app` first | Only EDGEmobile, for your own app, gets an answer. Another package calling your service directly is refused |
| Check the type and size of every argument | A page can send anything |
| Answer with plain JSON, and never a file path | It travels to the phone. Pictures go as `{ $media }` |
| Answer within 15 seconds | Longer, and the call fails. Start slow work, answer at once, and send the result as news |
| Read the game only while V is in the world | See [Reading the game](quickstarts.html#reading-the-game) |
