"""Checks the dashboard's phase details (docs/assets/dashboard/phases/<Tool>.js) against status.js.

    python tools/dashboard/phases.py           errors, then the phases with tests pending that have no test written
    python tools/dashboard/phases.py --quiet   errors only

Exits 1 when a file is wrong. The fields are described in tools/dashboard/phases.md.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
DASH = ROOT / "docs" / "assets" / "dashboard"
TEST_WORDS = {"passed", "not run", "partly run", "failed"}
PHASE_KEYS = {"summary", "built", "left", "waitsOn", "requests", "refs", "notes", "links", "updated", "tests"}
TEST_KEYS = {"name", "status", "ranBy", "where", "ref", "time", "cost", "what", "needs", "before", "steps", "after", "report", "result", "source"}
STEP_KEYS = {"n", "do", "expect", "done"}
HEAD = re.compile(r'^window\.EDGE_PHASES = window\.EDGE_PHASES \|\| \{\};\s*window\.EDGE_PHASES\["([^"]+)"\] = ', re.S)


def load_status():
    text = (DASH / "status.js").read_text(encoding="utf-8")
    return json.loads(text[text.index("= ") + 2:text.rindex(";")])


def main():
    quiet = "--quiet" in sys.argv
    status = load_status()
    tools = {t["name"]: t for t in status["tools"]}
    errors, details = [], {}
    folder = DASH / "phases"
    for path in sorted(folder.glob("*.js")) if folder.is_dir() else []:
        text = path.read_text(encoding="utf-8")
        where = path.name
        m = HEAD.match(text)
        if not m:
            errors.append(f"{where}: does not start with the two lines in phases.md")
            continue
        name = m.group(1)
        if name != path.stem:
            errors.append(f"{where}: the file is named {path.stem} but holds {name}")
        if name not in tools:
            errors.append(f"{where}: no tool named {name} in status.js")
            continue
        try:
            data = json.loads(text[m.end():text.rindex(";")])
        except ValueError as e:
            errors.append(f"{where}: not plain JSON after the equals sign ({e})")
            continue
        details[name] = data
        ids = {p["id"] for p in (tools[name].get("plan") or {}).get("phases") or []}
        refs = {o.get("ref") for o in (tools[name].get("ownerActions") or []) + (tools[name].get("ownerSpotTests") or []) if isinstance(o, dict)}
        for pid, ph in (data.get("phases") or {}).items():
            at = f"{where}, {pid}"
            if pid not in ids:
                errors.append(f"{at}: {name}'s plan has no phase with this id")
            for k in set(ph) - PHASE_KEYS:
                errors.append(f"{at}: unknown field {k}")
            for r in ph.get("refs") or []:
                if r not in refs:
                    errors.append(f"{at}: ref {r} is not one of {name}'s owner items")
            for link in ph.get("links") or []:
                if not str(link.get("url", "")).startswith("https://"):
                    errors.append(f"{at}: a link's url must start with https://")
            for t in ph.get("tests") or []:
                tat = f"{at}, test {t.get('name', '(no name)')!r}"
                if not t.get("name"):
                    errors.append(f"{tat}: needs a name")
                if t.get("status") not in TEST_WORDS:
                    errors.append(f"{tat}: status must be one of {', '.join(sorted(TEST_WORDS))}")
                for k in set(t) - TEST_KEYS:
                    errors.append(f"{tat}: unknown field {k}")
                if t.get("ref") and t["ref"] not in refs:
                    errors.append(f"{tat}: ref {t['ref']} is not one of {name}'s owner items")
                for s in t.get("steps") or []:
                    if set(s) - STEP_KEYS or not s.get("do"):
                        errors.append(f"{tat}: a step needs do (and n, expect); unknown fields are refused")
    for e in errors:
        print("ERROR", e)
    if not quiet:
        missing, total = [], 0
        for name, t in tools.items():
            for p in (t.get("plan") or {}).get("phases") or []:
                if "test" not in (p.get("status") or ""):
                    continue
                total += 1
                d = ((details.get(name) or {}).get("phases") or {}).get(p["id"]) or {}
                if not any(x.get("steps") for x in d.get("tests") or []):
                    missing.append(f"{name} {p['id']}")
        print(f"{len(details)} details files; {total - len(missing)} of {total} phases with tests pending have a test with steps")
        if missing:
            print("No test written yet: " + ", ".join(missing))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
