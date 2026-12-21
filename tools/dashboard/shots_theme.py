"""Lists the site's pictures that look like the editor in VS Code's default theme.

Every picture of the editor (VS Code or EDGEkit) is to be taken with the REDnode HUD colour theme:
a near-black background with a blue tint, and yellow, cyan and green accents. A picture taken where
that theme was not loaded shows VS Code's default look instead: neutral greys and blue accents
(a blue status bar, blue buttons, blue selections).

This script only measures colours, so it only points: a picture it names is looked at by a person or
a Claude session before anything is retaken. It reads every picture under docs/assets/shots (not the
inbox) and prints one line for each that it suspects.

    python tools/dashboard/shots_theme.py            the site's pictures: the suspects, and the ones to look at
    python tools/dashboard/shots_theme.py --all      every picture with its numbers
    python tools/dashboard/shots_theme.py --json     the same as JSON, for another script
    python tools/dashboard/shots_theme.py <folder or file>...    these pictures in place of the site's
    python tools/dashboard/shots_theme.py --repo <checkout>...   a repository's tracked pictures (git ls-files),
                                                     so a tool's session can check its own docs, store and Nexus pictures

It ends with exit code 1 when a picture is suspect or waits for a look, else 0.
It needs Pillow. Run it without python's -I, which hides a Pillow installed in the user's own site folder.

The rule is for the editor only. The game, a window drawn over the game (REDnode's window debugger
included) and another program such as Blender keep their own colours: a picture of one that the
script names goes into shots-theme-ok.json, once looked at, under its path in this repository or,
for a tool's own picture, under "<repository>/<path>".

The numbers are shares of the picture's pixels, measured on a copy at most 480 px wide:
    hud     near-black with a blue tint, the HUD theme's backgrounds (#08090d, #0c0e14, #10131b, #151925)
    page    the part of the picture on its one most common "hud" colour: a flat dark page or panel
    grey    neutral dark grey, the default dark themes' backgrounds (Dark Modern #181818 and #1f1f1f,
            Dark+ #1e1e1e and #252526, Dark 2026 #121314 and #191a1b)
    panel   the part of the picture on its one most common grey: a flat grey panel
            (the game is never one exact colour over a large area, so it has neither page nor panel)
    light   near-white, a light theme's background
    blue    VS Code's accent blues (#0078d4, #007acc, #0e639c, #297aa0) and its selection blues
    yellow  the HUD yellow (#fcee0a) and near it
    cyan    the HUD cyan (#19f3ff) and near it
"""
import json
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
SHOTS = ROOT / "docs" / "assets" / "shots"
KINDS = {".png", ".jpg", ".jpeg", ".webp"}
# Pictures the numbers point at that were looked at by eye and found right: { "<file>": "<why>" }.
OK_FILE = pathlib.Path(__file__).with_name("shots-theme-ok.json")
OK = json.loads(OK_FILE.read_text(encoding="utf-8")) if OK_FILE.exists() else {}


def measure(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    if w > 480:
        im = im.resize((480, max(1, round(h * 480 / w))), Image.BILINEAR)
    px = im.getdata()
    n = len(px)
    hud = grey = light = blue = yellow = cyan = 0
    huds, greys = {}, {}
    for r, g, b in px:
        top = max(r, g, b)
        # The HUD theme's own colours all have blue at least 5 above red: #08090d, #0c0e14, #10131b,
        # #151925, #1d2333, #262c3d. VS Code's default dark themes are neutral: "Dark Modern" and
        # "Dark+" have blue equal to red (#181818, #1f1f1f, #1e1e1e, #252526), and "Dark 2026" has
        # blue only 2 above red (#121314, #191a1b, #202122, #373839). So blue 4 or more above red is
        # HUD, and 3 or less is grey. (Found on 2026-12-20: three pictures in Dark 2026 passed an
        # earlier test that asked for only 2.)
        # Both are counted by colour too, two levels to a step, so a lossy picture's ripple stays in
        # one step: the largest count is the picture's largest flat area of that kind.
        key = (r >> 1, g >> 1, b >> 1)
        if (top <= 16 and b >= r) or (top <= 64 and r <= 40 and b - r >= 4 and b >= g):
            hud += 1
            huds[key] = huds.get(key, 0) + 1
        elif 16 <= r <= 62 and abs(r - g) <= 3 and abs(g - b) <= 3 and b - r <= 3:
            grey += 1
            greys[key] = greys.get(key, 0) + 1
        elif r >= 236 and g >= 236 and b >= 236:
            light += 1
        # The accents: Dark Modern's #0078d4, Dark+'s #007acc and #0e639c, Dark 2026's #297aa0.
        if r <= 60 and 85 <= g <= 140 and 140 <= b <= 235 and b - g >= 30 and b - r >= 90:
            blue += 1
        elif r <= 24 and 45 <= g <= 84 and 84 <= b <= 130 and b - g >= 25:
            blue += 1
        elif r >= 228 and g >= 210 and b <= 90:
            yellow += 1
        elif r <= 90 and g >= 215 and b >= 230:
            cyan += 1
    return {
        "size": [w, h],
        "hud": round(hud / n, 4), "page": round(max(huds.values(), default=0) / n, 4),
        "grey": round(grey / n, 4), "panel": round(max(greys.values(), default=0) / n, 4),
        "light": round(light / n, 4),
        "blue": round(blue / n, 5), "yellow": round(yellow / n, 5), "cyan": round(cyan / n, 5),
    }


def verdict(m):
    """suspect: looks like the editor without the HUD theme. look: mixed, open it and see.
    hud: looks like the HUD theme. other: neither (the game, a 3D model, a drawing)."""
    # A default dark theme paints its panels (the side bar, the tabs, an empty editor) in one exact
    # grey over a large area. The game is never one exact colour, however grey a street at night is,
    # so "panel" tells the two apart where "grey" alone cannot. Measured on 2026-12-20: 25 pictures
    # in a default theme had panel 0.12 to 0.59 (20 of them EDGEfx's, where the tool's own page is
    # dark and only the window round it is grey); the site's 78 pictures of the game had at most
    # 0.03; a texture viewer's grey checkerboard in the HUD theme had 0.05.
    if m["panel"] >= 0.08:
        return "suspect", "a flat grey panel, as VS Code's default dark themes draw"
    if m["light"] >= 0.45 and m["hud"] < 0.05:
        return "suspect", "light background"
    # What the numbers cannot settle. "look" means: open it and see.
    if m["panel"] >= 0.04:
        return "look", "a small flat grey area"
    if m["hud"] >= 0.05 and m["light"] >= 0.30:
        return "look", "a light part beside a HUD part"
    # A crop that shows only a tool's own page, with none of the window round it, has no panel to
    # tell by. There the buttons tell: blue in a default theme, yellow in the HUD theme. (A page's
    # own blue, such as a browser's ticked checkboxes, lands here too.) "page" keeps the game out:
    # a street at night under blue light is dark and blue, but not flat. Measured on 2026-12-20:
    # the editor's pictures had page 0.24 and up, the game's at most 0.09.
    if m["page"] >= 0.15 and m["blue"] >= 0.004 and m["yellow"] < 0.0006:
        return "look", "VS Code's blue on a dark page, and no yellow"
    if m["hud"] >= 0.25 and m["page"] >= 0.10:
        return "hud", ""
    return "other", ""


SKIP = {"inbox", "node_modules", ".git", ".vscode-test", "dist", "out", "_site", "vendor"}


def pictures(folders):
    """Every picture under the folders (or the files named), not in a folder this script skips."""
    for folder in folders:
        root = pathlib.Path(folder)
        if root.is_file():
            yield root
            continue
        for path in sorted(root.rglob("*")):
            # Only folders below the one named are skipped, so a folder can itself be called "out".
            if path.suffix.lower() in KINDS and not SKIP.intersection(path.relative_to(root).parts):
                yield path


def tracked(checkout):
    """A repository's tracked pictures, as git lists them, each with the name it has in
    shots-theme-ok.json: "<repository>/<path>", the repository named after its origin, so a
    worktree and the main checkout give the same name."""
    import subprocess
    git = ["git", "-C", str(checkout)]
    origin = subprocess.run(git + ["config", "--get", "remote.origin.url"], capture_output=True).stdout.decode().strip()
    repo = origin.rstrip("/").rsplit("/", 1)[-1].removesuffix(".git") or pathlib.Path(checkout).resolve().name
    out = subprocess.run(git + ["ls-files", "-z"], capture_output=True, check=True).stdout
    for name in out.decode("utf-8", "replace").split("\0"):
        path = pathlib.Path(checkout) / name
        if name and path.suffix.lower() in KINDS and not SKIP.intersection(pathlib.PurePosixPath(name).parts):
            yield path, f"{repo}/{name}"


def shown(path):
    """The name a picture is listed under: its path in this repository, or its whole path."""
    try:
        return path.resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return path.as_posix()


def main():
    # Folders or files named on the command line are checked in place of the site's pictures,
    # so a tool's session can check its own (its docs, its store and Nexus pictures).
    args = sys.argv[1:]
    repos, named, i = [], [], 0
    while i < len(args):
        if args[i] == "--repo" and i + 1 < len(args):
            repos.append(args[i + 1])
            i += 2
            continue
        if not args[i].startswith("--"):
            named.append(args[i])
        i += 1
    if repos or named:
        found = [pair for r in repos for pair in tracked(r)] + [(p, shown(p)) for p in pictures(named)]
    else:
        found = [(p, shown(p)) for p in pictures([SHOTS])]
    rows = []
    for path, name in found:
        try:
            m = measure(path)
        except Exception as e:  # a picture PIL cannot read is named, not skipped in silence
            print(f"unread  | {name} | {e}", file=sys.stderr)
            continue
        kind, why = verdict(m)
        if kind in ("suspect", "look") and name in OK:
            kind, why = "ok", OK[name]  # looked at by eye and found right: shots-theme-ok.json says why
        rows.append({"file": name, "verdict": kind, "why": why, **m})
    if "--json" in sys.argv:
        print(json.dumps(rows, indent=1))
        return
    show = rows if "--all" in sys.argv else [r for r in rows if r["verdict"] in ("suspect", "look")]
    for r in show:
        print(f'{r["verdict"]:7} | {r["file"]} | hud {r["hud"]:.2f} page {r["page"]:.2f} grey {r["grey"]:.2f} '
              f'panel {r["panel"]:.2f} light {r["light"]:.2f} blue {r["blue"]:.4f} yellow {r["yellow"]:.4f} '
              f'cyan {r["cyan"]:.4f} | {r["why"]}')
    count = {k: sum(1 for r in rows if r["verdict"] == k) for k in ("suspect", "look", "ok", "hud", "other")}
    print(f'{len(rows)} pictures: {count["suspect"]} suspect, {count["look"]} to look at, '
          f'{count["hud"]} in the HUD theme, {count["ok"]} looked at and right, '
          f'{count["other"]} other (the game, a model, a drawing)')
    # For a script: the exit code says whether anything waits for a look.
    sys.exit(1 if count["suspect"] or count["look"] else 0)


if __name__ == "__main__":
    main()
