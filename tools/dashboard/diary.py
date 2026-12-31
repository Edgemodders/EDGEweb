"""The Dev Diary's helper (docs/diary.html, data in docs/assets/dashboard/diary.js).

python tools/dashboard/diary.py 2026-12-31   lists that day's commits and releases by tool, to write the entry from
python tools/dashboard/diary.py --check      checks the file: dates in order, at most 10 bullets a day, at most 3 sentences a bullet

It reads the sibling checkouts (origin's branches, after a fetch) and changes nothing.
"""
import concurrent.futures as cf
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DIARY = ROOT / "docs/assets/dashboard/diary.js"
STATUS = ROOT / "docs/assets/dashboard/status.js"
MAX_BULLETS, MAX_SENTENCES = 10, 3


def read(path):
    text = path.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):text.rindex("}") + 1])


def tools():
    names = [t["name"] for t in read(STATUS)["tools"]]
    return names + [n for n in ("HongKong",) if n not in names]


def sentences(text):
    return len(re.findall(r"[.!?](?=\s+[A-Z]|\s*$)", text))


def check():
    bad, days, known = [], read(DIARY)["days"], set(tools()) | {"EDGE", "EDGEanim"}
    dates = [d["date"] for d in days]
    for d in dates:
        date.fromisoformat(d)
    if dates != sorted(set(dates), reverse=True):
        bad.append("the days are not in order, newest first, each once")
    for i, d in enumerate(days):
        if len(d["bullets"]) > MAX_BULLETS:
            bad.append(f"{d['date']}: {len(d['bullets'])} bullets, at most {MAX_BULLETS}")
        if d.get("soFar") and i:
            bad.append(f"{d['date']}: still marked soFar, and a later day is there")
        for b in d["bullets"]:
            if sentences(b["text"]) > MAX_SENTENCES:
                bad.append(f"{d['date']}: {sentences(b['text'])} sentences: {b['text'][:60]}")
            for t in b["tools"]:
                if t not in known:
                    bad.append(f"{d['date']}: no such tool: {t}")
    print("\n".join(bad) if bad else f"diary.js: {len(days)} days, all right")
    return 1 if bad else 0


def git(repo, *args):
    r = subprocess.run(["git", "-C", str(repo), *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.stdout.splitlines() if r.returncode == 0 else []


def day_of(name, day):
    repo = ROOT.parent / name
    if not (repo / ".git").exists():
        return name, []
    git(repo, "fetch", "-q", "origin")
    log = git(repo, "log", "--remotes=origin", "--no-merges", "--reverse", f"--since={day} 00:00:00", f"--until={day} 23:59:59", "--format=%s")
    if name == "EDGEweb":  # other sessions' dashboard entries say again what their own repos say
        log = [s for s in log if not re.match(r"Dashboard|(EDGE|RED)\w+:", s)]
    tags = [t.split(" ", 1)[1] for t in git(repo, "tag", "--format=%(creatordate:short) %(refname:short)") if t.startswith(day)]
    return name, [f"RELEASED {t}" for t in tags] + [s[:190] for s in dict.fromkeys(log)]


def show(day):
    date.fromisoformat(day)
    with cf.ThreadPoolExecutor(12) as pool:
        for name, lines in pool.map(lambda n: day_of(n, day), tools()):
            if lines:
                print(f"== {name}")
                print("\n".join(lines))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(check() if sys.argv[1] == "--check" else show(sys.argv[1]))
