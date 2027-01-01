---
title: Mobile app reference
nav_title: Reference
section: EDGEphone
order: 6
description: "A summary of everything a mobile app for EDGEmobile can use: the folders, every mobile-app.json field, every /mobile.js call and event, the phone's styles, the package's mobile function and its news, media addresses, and the limits and rules, with links to the full guide for modders."
reviewed: 2027-01-01
---

# Mobile app <span class="y">reference</span>

**EDGEphone is not released yet.** It comes with EDGEmobile, and this page describes what is built on EDGEmobile's `main`, for review before the first release.

A summary on one page. The full reference is EDGEmobile's [guide for modders](https://edgemodders.github.io/EDGEmobile/mobile-apps.html), on its docs site; where the two differ, the guide is right. For REDnode itself, see REDnode's [Making mods and apps](../rednode/making-mods.html).

| On this page | |
|---|---|
| [Where things go](#where-things-go) | The two folders |
| [The manifest](#the-manifest) | `mobile-app.json` |
| [The library](#the-library) | `/mobile.js`: calls and events |
| [The phone's files](#the-phones-files) | Styles, fonts, the library |
| [The package's side](#the-packages-side) | `mobile(request)`, news, pictures |
| [Limits](#limits) | Numbers worth knowing |
| [The rules an app lives under](#the-rules-an-app-lives-under) | The sandbox |
| [Versions](#versions) | What came when |

## Where things go

| Part | In the game folder | Needed |
|---|---|---|
| The app | `red4ext/plugins/REDnode/mobile-apps/<id>/`, with `mobile-app.json` directly inside | Yes |
| Its package | `red4ext/plugins/REDnode/apps/<package>/`, a REDnode package with a `service` file | Only if the app needs the PC or the game |

The phone lists every folder in `mobile-apps/` whose `mobile-app.json` it can read, installed apps first (by folder) and **Settings** last. A folder added or removed while the game runs shows or goes within a second. An app that can't be read is named once in REDnode's Mod log, with the reason, in a line starting `Mobile apps:`.

## The manifest

`mobile-app.json`:

| Field | Needed | What |
|---|---|---|
| `id` | Yes | The folder's name. Lowercase letters, digits and `-`, starting with a letter or digit, up to 40 characters |
| `name` | Yes | Shown under the icon. Cut to 40 characters |
| `entry` | No | The page that opens, inside the folder. Default `index.html`. It must exist, or the app isn't listed |
| `icon` | No | A 64 × 64 picture inside the folder (SVG, PNG or WebP). Without one, or if the file is missing, the icon is blank. The phone's icons have a cut top-right corner |
| `package` | No | The id of the REDnode package that answers the app. Without it, `mobile.call` fails with "… has no package on the PC." |
| `version`, `author`, `description` | No | Read and kept, not shown to players yet |
| `requires` | No | The EDGEmobile version the app needs, such as `{ "edgemobile": ">=0.2.0" }`. EDGEmobile 0.2.2 doesn't check it yet: write it for players and for later versions |

File names inside the app may use letters, digits, `-`, `_`, `.` and `/` only.

## The library

Load it first, before your own scripts: `<script src="/mobile.js"></script>`. It sets `window.mobile`.

| Call or value | What it does |
|---|---|
| `await mobile.ready` | Resolves once the phone has said which screen and which theme |
| `mobile.screen` | `'game'` on the phone in the game, `'phone'` on a real phone. `null` until ready |
| `mobile.theme` | `'nightcity'` or `'edgemodders'`. The page's `<html data-theme>` follows it |
| `await mobile.call(name, ...args)` | Calls the app's package. Resolves with its answer, rejects with its error |
| `mobile.on(event, handler)` | Hears a package event, `'theme'`, or `'visible'`. Returns a function that stops it |
| `mobile.home()` | Back to the home screen. The app stays open behind it |
| `await mobile.open(appId)` | Opens another installed app by its id. Only the app on the screen may. Rejects with "No such app." |
| `mobile.canShare` | `true` on a real phone whose browser shares pictures. Known once ready |
| `await mobile.share({ title, text, files })` | The phone's share sheet, with up to one PNG, JPEG or WebP `File`. From a tap. Resolves `false` if the player closed it. Rejects in the game |
| `await mobile.dial(number)` | The phone's dialer, the number filled in; the player presses call. A real phone only. From a tap |
| `await mobile.message(number, text)` | The phone's messages, the text written in; the player presses send. As `dial` |

| Event | `handler` gets | When |
|---|---|---|
| Your package's event name | The event's `data` | The package sent `service.emit('mobile', { event, data })` and this screen has the app open |
| `'badge'` | `{ count }` | The package set the badge. It also goes on the icon |
| `'theme'` | `'nightcity'` or `'edgemodders'` | The player changed the theme |
| `'visible'` | `true` or `false` | The app was shown again, or put behind another app or the home screen. It keeps running behind |

**Esc** goes home, unless your page calls `preventDefault()` on the key. Listen on `document`, not `window`, so your handler runs before the library's: see [Keeping Esc](examples.html#keeping-esc).

## The phone's files

Served by EDGEmobile to every app:

| Address | What |
|---|---|
| `/mobile.js` | The library |
| `/fonts/fonts.css` | Chakra Petch, Rajdhani and JetBrains Mono, shipped with EDGEmobile |
| `/theme/tokens.css` | The colour, type and shape tokens: `--bg-000` to `--bg-300`, `--ink`, `--ink-dim`, `--red`, `--cyan`, `--yellow`, `--green`, `--line`, `--font-display`, `--font-body`, `--font-mono`, `--cut-xs` to `--cut-lg`, and more |
| `/theme/nc.css` | The design system's parts: `nc-panel`, `nc-btn`, `nc-eyebrow`, `nc-tag`, `nc-list`, `nc-item`, `nc-toast`, `nc-appbar`, `nc-tabbar`, `nc-stat`, `nc-meter` and more. Add `class="nc"` to `<body>` |
| `/theme/themes.css` | The Edgemodders theme's values, the theme's scrollbars, and corner brackets (`em-brackets`). Load it last |

The colour tokens are named for their role in the Night City theme. The Edgemodders theme swaps their values: `--red`, the voice, becomes yellow, and `--yellow`, attention, becomes red. See [Themes and the design tokens](examples.html#themes-and-the-design-tokens).

## The package's side

The package names a service file in its `rednode-app.json` (`"service": "service.mjs"`). EDGEmobile calls that file's `mobile` export for each `mobile.call`:

```js
export async function mobile(request) { /* … */ }
```

| `request` field | What |
|---|---|
| `app` | The app's id. Check it is yours |
| `screen` | `'game'` or `'phone'` |
| `call` | The call's name |
| `args` | The arguments, always a list |

| From the package | What |
|---|---|
| `return value` | The answer, as plain JSON |
| `throw new Error(text)` | The app's call rejects, with `text` as its message |
| `service.caller()?.id` | `'edgemobile'` for calls from the phone. Check it first |
| `service.emit('mobile', { event, data })` | News for every screen with the app open, shown or kept open behind |
| `service.emit('mobile', { event, data, screen: 'game' })` | The same, for one kind of screen (`'game'` or `'phone'`) |
| `service.emit('mobile', { event: 'badge', data: { count } })` | The number on the app's icon, on every screen. `0` takes it off |
| `{ $media: 'path' }` anywhere in an answer or news | A picture inside the package's own data folder (`pkg.dataDir`). The app gets `{ url }`, good for an hour, or `null` for a path outside the folder or a file that isn't a picture |

The game: ask it for nothing while `game.state().world` is false, keep nothing from the world between calls, and take a refusal saying V is not in the world yet as a load starting. See [Reading the game](quickstarts.html#reading-the-game).

## Limits

| Limit | Value |
|---|---|
| A call's name | Starts with a letter; letters, digits, `_`, `-`; up to 41 characters |
| Arguments per call | 16 |
| Calls at once, per screen | 16 |
| Time for an answer | 15 seconds |
| A media address | An hour |
| Apps kept open, per screen | 3; past that, the one used longest ago closes |
| Apps per home screen page | 16 places, Settings included |
| `share` | A title up to 200 characters, text up to 2,000, one file up to 8 MB |
| `dial`, `message` | 2 to 20 digits, `*` or `#`, an optional `+` first; spaces, dots, dashes and brackets are dropped. A message up to 1,000 characters |

## The rules an app lives under

Each app's page runs in a sandboxed frame with an origin of its own. The rules come with the page from EDGEmobile's server and the app can't turn them off:

| Rule | Means |
|---|---|
| Scripts only from files, from the app or the phone | No scripts written inside the HTML |
| Styles from files or inside the HTML | Inline styles are fine |
| Fonts and pictures from the app, the phone, `data:` and `blob:` | No pictures or fonts from the web |
| No connections | `fetch`, `XMLHttpRequest` and WebSockets fail, even to the app's own files |
| No forms that send | Handle input in your script |
| Sandboxed, scripts and forms only | No storage that lasts, no new windows, no `alert` |
| Framed only by the phone | No other website can show the app's page in a frame |
| Messages from the frame speak for that app alone | An app can't pretend to be another |

A paired phone reaches the PC through the private web address, which only phones the player paired can use: each needed the QR code's one-time key and the player's **Allow** at the PC. Even then, through an app, it reaches only that app's own package, never another package, REDnode's own tools, its MCP server or the player's files.

## Versions

| EDGEmobile | Added for apps |
|---|---|
| 0.1.0 | Mobile apps: the manifest, the sandboxed frame, `/mobile.js` with `ready`, `screen`, `theme`, `call`, `on`, `home`; badges; media addresses |
| between 0.1.0 and 0.2.0 | `mobile.share` and `mobile.canShare` |
| 0.2.0 | `mobile.dial`, `mobile.message`, `mobile.open`, the `visible` event; apps kept open; Esc; the home bar; pages |
| 0.2.1 | Nothing new for apps (the key and taps in V's hand) |
| 0.2.2 | Nothing new for apps (the key F6, immersive mode, the key on screen) |

None of these is released yet: the first release will carry all of them.
