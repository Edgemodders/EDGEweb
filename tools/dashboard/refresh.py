"""Refresh the facts a script can read in docs/assets/dashboard/status.js.

Rewrites: `issues` (every open issue in the Edgemodders organization, through `gh`), and per tool
`lastTag`, `lastTagDate` (the latest GitHub release), `lastCommit` and `commitsSinceTag` (from GitHub,
so a stale local checkout does not matter) and, where the sibling checkout has a package.json,
`version` (a version with a note in brackets is left alone).

Leaves alone everything curated by hand: plans, tests, waitingOn, ownerActions, risks, sessions.
One exception: it gives every item that waits on the owner (`ownerActions`, and each open entry of
`ownerSpotTests`) a `ref` such as RA1 and a `since` date when it has none. A ref is the tool's
two-letter `code` and the next number after the tool's `ownerSeq`; a number is never used twice.
`python tools/dashboard/refresh.py --refs` does only that, with no call to GitHub.
A full refresh sets `asOf` to the day it ran (the owner's word, 2026-12-04), so the page's fallback
date never falls behind the nightly run. `--refs` leaves it alone.

It also checks the hand tests and only reports: one that is not passed must say what it waits on
(`waits`: owner, script, other or nothing), and one that waits on the owner must name an open owner
action by `ref`. It also reports a Current Tests page without its count (`currentTestCount`: tests,
steps, refs, counted), which the chart at the top of the dashboard draws.
`python tools/dashboard/refresh.py --check` does only these checks and writes nothing.

Run from the EDGEweb folder:  python tools/dashboard/refresh.py
"""
import datetime
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
FILE = ROOT / "docs" / "assets" / "dashboard" / "status.js"
HEAD = "window.EDGE_STATUS = "


def run(args, cwd=None):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    return r.stdout.strip() if r.returncode == 0 else ""


# Each tool's two letters, for the refs of what waits on the owner. A new tool needs a line here.
CODES = {"REDagent": "RA", "REDnode": "RN", "REDcode": "RC", "REDbridge": "RB", "EDGEdeck": "ED", "EDGEbuilder": "EB",
         "EDGEwave": "EW", "EDGEmat": "EM", "EDGEquest": "EQ", "EDGEhack": "EH", "EDGEkit": "EK", "EDGEchat": "EC",
         "REDsave": "RS", "EDGEfab": "EF", "EDGEdirector": "DR", "EDGEmobile": "MB", "EDGEmods": "MD", "EDGEguide": "EG",
         "VATS": "VA", "EDGErepo": "ER", "EDGEweb": "WB", "EDGEspace": "ES", "EDGEmap": "MP", "EDGEworld": "WD", "EDGEfx": "FX",
         "EDGEfactory": "FT", "EDGEdb": "GD", "EDGEnpc": "NP"}
PASSED = ("passed", "done")


def owner_refs(data, today, first_seen=None):
    """Gives each item that waits on the owner a ref and a since date, where it has none.

    An action written as plain text becomes {"ref", "what", "since"}. `first_seen` maps
    (tool, text) to a date, for items older than their ref."""
    first_seen = first_seen or {}
    added = 0
    for i, tool in enumerate(data["tools"]):
        name = tool["name"]
        code = tool.get("code") or CODES.get(name)
        if not code:
            print(f"{name}: no two-letter code in CODES, its items get no ref", file=sys.stderr)
            continue
        seq = int(tool.get("ownerSeq") or 0)
        actions = [a if isinstance(a, dict) else {"what": a} for a in tool.get("ownerActions") or []]
        spots = [s for s in tool.get("ownerSpotTests") or [] if str(s.get("status", "")).lower() not in PASSED]
        # A ref added by hand without moving ownerSeq must not be handed out again.
        for item in actions + list(tool.get("ownerSpotTests") or []):
            ref = str(item.get("ref") or "")
            if ref.startswith(code) and ref[len(code):].isdigit():
                seq = max(seq, int(ref[len(code):]))
        for item, text in [(a, a.get("what")) for a in actions] + [(s, s.get("feature")) for s in spots]:
            if not item.get("ref"):
                seq += 1
                item["ref"] = f"{code}{seq}"
                added += 1
            if not item.get("since"):
                item["since"] = first_seen.get((name, text), today)
        tool["ownerActions"] = [{"ref": a["ref"], "what": a.get("what"), "since": a["since"],
                                 **{k: v for k, v in a.items() if k not in ("ref", "what", "since")}} for a in actions]
        rest = {k: v for k, v in tool.items() if k not in ("name", "code", "ownerSeq")}
        data["tools"][i] = {"name": name, "code": code, "ownerSeq": seq, **rest}
    return added


WAITS = ("owner", "script", "other", "nothing")


def test_check(data):
    """Prints each hand test that is not passed and does not say what it waits on, or waits on the
    owner without the ref of an open owner item. It changes nothing. Returns how many it found."""
    found = 0
    for tool in data["tools"]:
        open_refs = {a.get("ref") for a in tool.get("ownerActions") or [] if isinstance(a, dict) and not a.get("done")}
        for test in tool.get("handTests") or []:
            if str(test.get("status", "")).lower() in PASSED:
                continue
            waits, ref, why = test.get("waits"), test.get("ref"), None
            if waits not in WAITS:
                why = f'"waits" is {json.dumps(waits)}, not one of {", ".join(WAITS)}'
            elif waits == "owner" and not ref:
                why = "waits on the owner but has no ref"
            elif waits == "owner" and ref not in open_refs:
                why = f"its ref {ref} is not an open owner action of {tool['name']}"
            if why:
                found += 1
                print(f"{tool['name']}: {str(test.get('name'))[:60]}: {why}", file=sys.stderr)
    print(f"{found} hand tests to sort (python tools/dashboard/refresh.py --check lists them)" if found
          else "every hand test not passed says what it waits on")
    return found


def count_check(data):
    """Prints each tool with a Current Tests page whose count (currentTestCount, the dashboard's top
    chart) is missing or is not whole numbers with the day of the count, and each whose `refs` do not
    name open owner items: the chart takes a test's age from its item's `since`. It changes nothing."""
    found = 0
    for tool in data["tools"]:
        if not str(tool.get("currentTests") or "").startswith("https://claude.ai/"):
            continue
        count = tool.get("currentTestCount")
        count = count if isinstance(count, dict) else {}
        if not all(type(count.get(k)) is int and count[k] >= 0 for k in ("tests", "steps")) or not count.get("counted"):
            found += 1
            print(f'{tool["name"]}: its Current Tests page has no count: "currentTestCount": '
                  '{ "tests": 0, "steps": 0, "refs": [], "counted": "the date" }', file=sys.stderr)
            continue
        items = (tool.get("ownerActions") or []) + (tool.get("ownerSpotTests") or [])
        open_refs = {i.get("ref") for i in items if isinstance(i, dict) and i.get("since") and not i.get("done")
                     and str(i.get("status", "")).lower() not in PASSED}
        refs = count.get("refs") or []
        wrong = [str(r) for r in refs if r not in open_refs]
        if wrong or (count["tests"] and not refs):
            found += 1
            print(f'{tool["name"]}: its Current Tests count ' + (f'names {", ".join(wrong)}, not an open owner item'
                  if wrong else 'has no "refs"'), file=sys.stderr)
    print(f"{found} Current Tests counts to correct" if found else "every Current Tests page has its count and refs")
    return found


STATES = ("ready", "gated", "building", "nothing gathered", "no release planned")


def release_check(data):
    """Prints what a tool's release state and gates (nextRelease.state, .gates) do not bear out, for
    release.html: a missing or unknown state, a ready tool with an open gate that is not the owner's go,
    a gated tool with none, a ref that is no owner item, a met gate with an open ref, and an open gate
    whose refs are all done. It changes nothing. Returns how many it found."""
    items = {}
    for tool in data["tools"]:
        for x in (tool.get("ownerActions") or []) + (tool.get("ownerSpotTests") or []):
            if isinstance(x, dict) and x.get("ref"):
                items[x["ref"]] = bool(x.get("done")) or str(x.get("status", "")).lower() in PASSED
    found = []
    for tool in data["tools"]:
        nr = tool.get("nextRelease") or {}
        state, gates = nr.get("state"), nr.get("gates") or []
        if state not in STATES:
            found.append(f'{tool["name"]}: nextRelease.state is {json.dumps(state)}, not one of {", ".join(STATES)}')
            continue
        plain = [g for g in gates if not isinstance(g, dict)]
        if plain:
            found.append(f'{tool["name"]}: {len(plain)} gate(s) are plain text, not {{what, refs, ...}}: {str(plain[0])[:60]}')
            gates = [g for g in gates if isinstance(g, dict)]
        hard = [g for g in gates if not g.get("done") and not g.get("go") and not g.get("after")]
        if state == "ready" and hard:
            found.append(f'{tool["name"]}: ready, but a gate is open that is not the owner\'s go: {hard[0].get("what", "")[:60]}')
        if state == "gated" and not hard:
            found.append(f'{tool["name"]}: gated, but no gate is open except the owner\'s go: ready?')
        for g in gates:
            refs = g.get("refs") or []
            for r in refs:
                if r not in items:
                    found.append(f'{tool["name"]}: a gate names {r}, which is no owner item')
                elif g.get("done") and not items[r]:
                    found.append(f'{tool["name"]}: a gate is met, but its {r} is open')
            if refs and not g.get("done") and all(items.get(r) for r in refs):
                found.append(f'{tool["name"]}: every ID of a gate is done, the gate is not: {g.get("what", "")[:60]}')
    for line in found:
        print(line, file=sys.stderr)
    print(f"{len(found)} release states or gates to look at" if found else "every release state fits its gates")
    return len(found)


def write(text, start, data):
    FILE.write_text(text[:start] + json.dumps(data, indent=1, ensure_ascii=False) + ";\n", encoding="utf-8", newline="\n")


def once(pairs):
    """Reads one object. A key written twice is reported: only its last copy counts, so an edit to the first is lost."""
    seen = dict(pairs)
    if len(seen) < len(pairs):
        keys = [key for key, _ in pairs]
        twice = sorted({key for key in keys if keys.count(key) > 1})
        print(f'{seen.get("name") or seen.get("ref") or "an object"}: written twice: {", ".join(twice)}. Keep one.', file=sys.stderr)
    return seen


def load():
    text = FILE.read_text(encoding="utf-8")
    start = text.index(HEAD) + len(HEAD)
    return text, start, json.loads(text[start:text.rindex(";")], object_pairs_hook=once)


def main():
    text, start, data = load()
    today = datetime.date.today().isoformat()
    if "--check" in sys.argv:
        test_check(data)
        release_check(data)
        count_check(data)
        return
    if "--refs" in sys.argv:
        added = owner_refs(data, today)
        write(text, start, data)
        print(f"{added} new refs written to {FILE.relative_to(ROOT)}")
        test_check(data)
        release_check(data)
        count_check(data)
        return

    # Asking GitHub takes a minute or two, and other sessions edit the file meanwhile. So everything is gathered
    # first, and the file is read again just before it is written (2026-12-24: a refresh dropped two sessions' edits).
    issues, found = None, {}
    out = run(["gh", "search", "issues", "--owner", "Edgemodders", "--state", "open", "--limit", "300",
               "--json", "repository,number,title,labels,updatedAt,createdAt"])
    if out:
        issues = sorted(
            ({"repo": i["repository"]["name"], "number": i["number"], "title": i["title"],
              "labels": [l["name"] for l in i["labels"]], "created": i["createdAt"][:10], "updated": i["updatedAt"][:10]}
             for i in json.loads(out)),
            key=lambda i: (i["repo"], i["number"]))
    else:
        print("gh gave no issues: the issues list is left as it was", file=sys.stderr)

    for tool in data["tools"]:
        name = tool["name"]
        api = f"repos/Edgemodders/{name}"
        commit = run(["gh", "api", f"{api}/commits?per_page=1", "--jq", ".[0].commit.committer.date"])
        if not commit:
            print(f"{name}: GitHub gave nothing, left as it was", file=sys.stderr)
            continue
        got = found[name] = {"lastCommit": commit[:10], "lastTag": None, "lastTagDate": None, "commitsSinceTag": 0}
        release = run(["gh", "api", f"{api}/releases/latest", "--jq", '.tag_name + " " + .published_at'])
        if release:
            tag, when = release.split(" ")
            ahead = run(["gh", "api", f"{api}/compare/{tag}...HEAD", "--jq", ".ahead_by"])
            got.update(lastTag=tag, lastTagDate=when[:10], commitsSinceTag=int(ahead or 0))

    text, start, data = load()
    data["asOf"] = today
    if issues is not None:
        data["issues"] = issues
    for tool in data["tools"]:
        tool.update(found.get(tool["name"], {}))
        package = ROOT.parent / tool["name"] / "package.json"
        if tool["name"] in found and package.exists() and "(" not in str(tool.get("version") or ""):
            try:
                version = json.loads(package.read_text(encoding="utf-8")).get("version")
                if version:
                    tool["version"] = version
            except ValueError:
                pass

    owner_refs(data, today)
    write(text, start, data)
    print(f"{len(data['issues'])} open issues, {len(data['tools'])} tools written to {FILE.relative_to(ROOT)}")
    test_check(data)
    release_check(data)
    count_check(data)


if __name__ == "__main__":
    main()
