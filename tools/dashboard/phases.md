# Phase details for the dashboard

Each block in the dashboard's Build plans section opens `docs/phase.html?tool=<Tool>&phase=<id>`: one page for one phase of a tool's build plan. The page draws two files:

| File | Holds | Written by |
|---|---|---|
| `docs/assets/dashboard/status.js` | The phase's `id`, `title` and `status`, and the tool's tests and owner items | As before (EDGEweb's `CLAUDE.md`, Dashboard) |
| `docs/assets/dashboard/phases/<Tool>.js` | The details of that tool's phases: what each is, what is built, and its tests with their steps | The tool's own session |

A tool without a details file still gets a page for every phase: its title and status, the tool's plan with the phase marked, and any test on the dashboard whose name starts with the phase's id. So a details file can be written a phase at a time. Write the phases that are `built, tests pending` first: the owner opens those to run the tests.

## The file

`<Tool>` is the tool's `name` in `status.js`, spelled the same (`EDGEdeck.js`). The file is two lines of JavaScript around plain JSON:

```js
window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGEdeck"] = {
 "checkedBy": "EDGEdeck session, 2026-12-04",
 "phases": {
  "M6": { ... }
 }
};
```

The keys of `phases` are the phase ids in the tool's `plan.phases`. `docs/assets/dashboard/phases/EDGEdeck.js` is the worked example.

## A phase

Every field is optional. Leave out what you have nothing true to say about.

| Field | What it is |
|---|---|
| `summary` | What the phase is, in one or two sentences a non-modder can follow |
| `built` | What exists today and in which version: released, on main, or not started |
| `left` | A list of what is still to do before the phase is done |
| `waitsOn` | A list of what it waits on: another tool, a request, the owner |
| `requests` | The numbers of this repo's issues that belong to it |
| `refs` | The owner's items that belong to it, by ref (`ED1`). A test's own `ref` is added by itself |
| `notes` | Anything else worth knowing: a known limit, a risk |
| `links` | A list of `{ "label", "url" }`, `https://` only: the design section, the docs page |
| `updated` | The day these details were last checked against the repo |
| `tests` | The phase's tests, see below |

## A test

Write a test the way it is written for the owner on the Owner Summary: someone who has not seen the tool for a week can run it from this page alone.

| Field | What it is |
|---|---|
| `name` | The test's name. Use the same name as its entry in `handTests` in `status.js`, so the page shows it once |
| `status` | `passed`, `not run`, `partly run` or `failed`. The same rule as everywhere: `passed` only when the repo says so |
| `ranBy` | `owner`, `script` or a contributor |
| `where` | `in the game`, `in the editor`, `in a terminal` and the like |
| `ref` | The owner's ref for it, when it is on the owner's list (`EH3`) |
| `time`, `cost` | Roughly how long it takes, and what it spends (credits, API calls); `nothing` when free. These are estimates |
| `what` | What the test shows, in a sentence |
| `needs` | A list: versions, a running game, accounts, test projects by full path, mods in EDGEdeck's library |
| `before` | What to set up before step 1 |
| `steps` | A list of `{ "n", "do", "expect" }`. `n` is the step's number in the repo's test, so a report by number matches. Add `"done": true` to a step that already passed in a test that is partly run |
| `after` | What to put back afterwards: mods to turn off, settings to restore |
| `report` | What the owner should tell the session |
| `result` | What happened so far: a script run, an earlier try, a pass and its date |
| `source` | Where the test is written in the repo: `EDGEdeck docs/testing.md, "Waiting for a hand test", test 45` |

## Text

Everything is plain text. Three marks are drawn: `` `code` `` for commands, paths and file names, `**bold**` for a button or a menu entry, and a line break. HTML is shown as text, not drawn.

## Rules

- The details describe the repo, not a plan in someone's head. A step that is not written in the repo's test record goes there first.
- A warning the owner needs (a change that is kept in a save, a call that spends money, a step never tried in the game) goes in `before` or in the step itself, not only in `notes`.
- Nothing personal: no account names, keys or email addresses.
- Edit only your own tool's file, pull first, and stage only that file (EDGEweb's `CLAUDE.md`, Conventions).
- Run `python tools/dashboard/phases.py` before committing: it checks every file against `status.js` and lists the phases with tests pending that have no test written.
