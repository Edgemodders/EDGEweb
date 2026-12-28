// "Hand to EDGEweb": the button on a Current Tests page that hands a test, or a whole sitting, to EDGEweb's session.
// EDGEweb's session says for each step whether a script can run it, and writes its answer back to the page.
// This file is the one copy. A tool's session pastes all of it into its page's script and changes nothing in it.
//
// 1. Declare first (add to what the page declares now, keep the rest):
//      "comments": {}
//      db rule: { "path": "handoffs", "read": "admin", "write": "owner" }
// 2. After the page has drawn its tests, call it once (on a page for several tools: once for each tool):
//      handoff({
//        tool: "EDGEdirector",
//        tests: [{ key: "DR14-J-r1", ref: "DR14", title: "J The camera spike", build: "Camera spike 0.1.0",
//                  before: "Switch it on...", steps: [{ step: "J1", do: "...", see: "..." }], at: element }],
//        sittings: [{ title: "Sitting 1: the camera spike", keys: ["DR14-J-r1"], at: element }],
//      });
//    `at` is the element the button and the answer are added to the end of. `key` is the start of the test's
//    feedback keys (<ref>-<test>-r<run>), so a test to be run again is a new request. A database path takes only
//    A-Z a-z 0-9 _ - . ~ : @ +, so any other character in a key, a space too, becomes a hyphen here.
//    `sittings` is optional. A sitting of one test needs no button of its own: leave it out.
// Only the page's owner sees any of it. Nothing is written before a press.
//
// The document handoffs/<key>:
//   { tool, ref, title, build, before, sitting, steps: [{ step, do, see }], state, asked, answer }
//   state   "new" | "taken back" (the owner's), "answered" | "ran" (EDGEweb's)
//   answer  { at, summary, steps: { <step>: { who, why, result, saw } }, ranAt }
//   who     "script" (EDGEweb runs it) | "game" (EDGEweb runs it once the game is open) | "owner"
//   result  "as expected" | "not as expected" | "unsure" | "not run", after the run; saw = what was seen
//   EDGEweb's session also writes documents of its own here, for tests it ran without a press.
const handoff = (() => {
  const WHO = { script: "EDGEweb can run it", game: "EDGEweb can, with the game open", owner: "Needs you" };
  const CSS = `.ho{margin:0 0 12px;font-size:15px}.ho button{cursor:pointer;color:var(--cyan,#007f99);background:transparent;border:1px solid currentColor;padding:6px 12px;border-radius:4px;font:inherit;font-size:14px;margin:0 8px 6px 0}
.ho button:hover{text-decoration:underline}.ho button:focus-visible{outline:2px solid currentColor;outline-offset:2px}.ho button:disabled{opacity:.5;cursor:default}.ho [hidden]{display:none}
.ho-say{color:var(--dim,#667)}.ho-ans{border:1px solid var(--line,#8885);border-left:3px solid var(--cyan,#007f99);border-radius:4px;padding:10px 12px;margin-top:4px}
.ho-ans p{margin:0 0 6px}.ho-ans ul{list-style:none;margin:0;padding:0}.ho-ans li{padding:5px 0;border-top:1px solid var(--line,#8885);overflow-wrap:anywhere}
.ho-ans b{margin-right:6px}.ho-who[data-who=owner]{color:var(--yel,#8a6a00)}.ho-who[data-who=script],.ho-who[data-who=game]{color:var(--cyan,#007f99)}.ho-bad{color:var(--red,#b3261e)}.ho-row{margin:6px 0 0;font-size:14px;font-weight:600;color:var(--cyan,#007f99)}.ho-row[data-r=pass]{color:var(--ok,#1b7a3d)}.ho-row[data-r=fail]{color:var(--red,#b3261e)}.ho-row:is([data-r=owner],[data-r=note]){color:var(--yel,#8a6a00)}
[data-ew=pass]:not(:has([data-r][aria-pressed=true])) [data-r=pass]{background:var(--ok,#1b7a3d);border-color:var(--ok,#1b7a3d);color:var(--bg,#fff)}[data-ew=fail]:not(:has([data-r][aria-pressed=true])) [data-r=fail]{background:var(--red,#b3261e);border-color:var(--red,#b3261e);color:var(--bg,#fff)}[data-ew=note] [data-n]{color:var(--yel,#8a6a00);border-color:currentColor}@media(pointer:coarse){.ho button{padding-block:10px}}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = String(text); return e; };
  const when = (at) => { const d = new Date(at); return isNaN(d) ? "" : d.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }); };
  // A step taken off the page since is no change: only a new build, or a step that is new or reworded, is.
  const same = (a, b) => a.build === (b.build ?? "") && b.steps.every((s) => (a.steps ?? []).some((x) => x.step === String(s.step) && x.do === s.do && x.see === (s.see ?? "")));

  // EDGEweb's result in the step's own row (the owner's word, 2026-12-28): a pass shows as the Pass button pressed, a fail as Fail,
  // a doubt as Notes, with a line under them that says it was EDGEweb. It only shows: the tester's saved answers are not touched,
  // and a press of theirs takes its place. The row is found by its feedback key, <key>-<step>, on the element with data-k.
  // A result holds for the build and the step's words it was given on.
  const ROW = { script: "EDGEweb runs this", game: "EDGEweb runs this with the game open", owner: "Needs you" };
  const RAN = { "as expected": ["pass", "EDGEweb ran this: passed"], "not as expected": ["fail", "EDGEweb ran this: failed."], unsure: ["note", "EDGEweb ran this and isn't sure."], "not run": ["", "EDGEweb could not run this."] };
  const mark = (t, d) => {
    for (const b of document.querySelectorAll("[data-k]")) {
      const s = t.steps.find((x) => clean(b.dataset.k) === `${t.key}-${clean(x.step)}`); if (!s) continue;
      const v = d && same(d, { ...t, steps: [s] }) ? d.answer?.steps?.[s.step] : null, [r, line] = RAN[v?.result] ?? ["", ROW[v?.who] ?? ""];
      let m = b.parentElement.querySelector(":scope > .ho-row");
      if (r) b.dataset.ew = r; else delete b.dataset.ew;
      if (!line) { m?.remove(); continue; }
      if (!m) { m = el("p", "ho-row"); b.after(m); }
      m.dataset.r = r || (v.result ? "note" : v.who); m.textContent = v.result && r !== "pass" && v.saw ? `${line} ${v.saw}` : line;
    }
  };

  const clean = (k) => String(k).replace(/[^\w.~:@+-]/g, "-");

  return async ({ tool, tests, sittings = [] }) => {
    tests = tests.map((t) => ({ ...t, key: clean(t.key) })); sittings = sittings.map((s) => ({ ...s, keys: s.keys.map(clean) }));
    const [db, user, comments] = await Promise.all(["db", "user", "comments"].map((n) => Promise.resolve(window.claude?.use(n)).catch(() => null)));
    if (!db || !(await user?.isOwner())) return;
    document.head.append(el("style", "", CSS));

    const saved = {}, known = new Set(), working = new Set(), rows = new Map(tests.map((t) => [t.key, t]));
    const waiting = (k) => saved[k]?.state === "new";
    const answered = (k) => !!saved[k]?.answer && ["answered", "ran"].includes(saved[k].state) && same(saved[k], rows.get(k));
    const body = (t, sitting) => ({ tool, ref: t.ref ?? "", title: t.title, build: t.build ?? "", before: t.before ?? "", sitting,
      steps: t.steps.map((s) => ({ step: String(s.step), do: s.do, see: s.see ?? "" })), state: "new", asked: new Date().toISOString() });

    // Wakes the session that keeps this page, which tells EDGEweb's. EDGEweb's own is woken only by a page the owner named to it.
    // The request is saved already, so a no here loses nothing.
    const wake = async (at, title, keys) => {
      try {
        if (!comments || (await comments.canSendToClaude()) !== "available") return false;
        await comments.sendToClaude({ anchor: await comments.anchorFor(at), text:
          `A request for EDGEweb's session. The session that keeps this page: send EDGEweb's session these lines, and do nothing else with them.\nThe owner handed over "${title}" of ${tool}. The request is in this page's database: ${keys.map((k) => `handoffs/${k}`).join(", ")}.` });
        return true;
      } catch { return false; }
    };

    const hand = async (at, title, keys, sitting, note) => {
      keys.forEach((k) => working.add(k)); paint(); note.textContent = "Handing it over...";
      const ok = [];
      for (const k of keys) try { await db.doc(`handoffs/${k}`).set(body(rows.get(k), sitting)); ok.push(k); } catch { /* counted below */ }
      const awake = ok.length ? await wake(at, title, ok) : false;
      keys.forEach((k) => working.delete(k));
      note.textContent = ok.length < keys.length ? `${keys.length - ok.length} of ${keys.length} could not be saved. Press again.`
        : awake ? "Sent. EDGEweb answers here." : "Saved. EDGEweb reads it at its next nightly run, or when you tell it.";
      paint();
    };

    const views = [];
    for (const t of tests) {
      const box = el("div", "ho"), go = el("button", "", "Hand to EDGEweb"), back = el("button", "", "Take it back"), say = el("span", "ho-say"), note = el("span", "ho-say"), ans = el("div", "ho-ans");
      go.type = back.type = "button"; say.setAttribute("role", "status"); note.setAttribute("role", "status");
      box.append(go, back, say, " ", note, ans); t.at.append(box);
      go.onclick = () => hand(box, t.title, [t.key], "", note);
      back.onclick = async () => {
        working.add(t.key); paint();
        try { await db.doc(`handoffs/${t.key}`).update({ state: "taken back" }); note.textContent = ""; } catch { note.textContent = "Could not take it back. Press again."; }
        working.delete(t.key); paint();
      };
      views.push(() => {
        const d = saved[t.key], a = d?.answer, live = d && d.state !== "taken back", done = live && !waiting(t.key) && a;
        go.hidden = waiting(t.key); back.hidden = !waiting(t.key);
        go.textContent = done ? "Ask EDGEweb again" : "Hand to EDGEweb";
        go.disabled = back.disabled = !known.size || working.has(t.key);
        say.textContent = waiting(t.key) ? `Handed to EDGEweb ${when(d.asked)}. No answer yet.` : "";
        ans.hidden = !done; ans.replaceChildren(); mark(t, done ? d : null);
        if (!done) return;
        if (!working.has(t.key)) note.textContent = "";
        const head = el("p"); head.append(el("b", "", `EDGEweb, ${when(a.ranAt || a.at)}:`), String(a.summary ?? "")); ans.append(head);
        if (!same(d, t)) ans.append(el("p", "ho-bad", "This test has changed since. The answer is for its older steps or build."));
        const ul = el("ul");
        for (const s of d.steps ?? []) {
          const v = a.steps?.[s.step]; if (!v) continue;
          const li = el("li"), who = el("b", "ho-who", WHO[v.who] ?? v.who ?? ""); who.dataset.who = v.who ?? "";
          li.append(el("b", "", s.step), who, String(v.why ?? ""));
          if (v.result) { li.append(el("br"), el("b", /^(not as|unsure)/.test(v.result) ? "ho-bad" : "", `Ran: ${v.result}.`), String(v.saw ?? "")); }
          ul.append(li);
        }
        ans.append(ul);
      });
    }
    for (const s of sittings) {
      const keys = s.keys.filter((k) => rows.has(k)); if (!keys.length) continue;
      const box = el("div", "ho"), go = el("button", "", "Hand the whole sitting to EDGEweb"), note = el("span", "ho-say");
      go.type = "button"; note.setAttribute("role", "status"); box.append(go, note); s.at.append(box);
      // A test already answered as it stands is not handed over again, since that would clear its answer: its own button asks again.
      const left = () => keys.filter((k) => !waiting(k) && !answered(k));
      go.onclick = () => hand(box, s.title, left(), s.title, note);
      views.push(() => { go.disabled = !known.size || !left().length || keys.some((k) => working.has(k)); const all = keys.every(answered); if (all) note.textContent = "";
        go.textContent = left().length ? (keys.some(answered) ? "Hand the rest of the sitting to EDGEweb" : "Hand the whole sitting to EDGEweb") : all ? "EDGEweb has answered the whole sitting, below" : "The whole sitting is with EDGEweb"; });
    }
    const paint = () => views.forEach((v) => v());
    paint();
    db.collection("handoffs").onSnapshot((snap) => {
      if (snap.metadata.fromCache) return;
      known.add("yes"); for (const k in saved) delete saved[k];
      for (const d of snap.docs) if (rows.has(d.id)) saved[d.id] = d.data();
      paint();
    }, () => { known.clear(); paint(); });
  };
})();
