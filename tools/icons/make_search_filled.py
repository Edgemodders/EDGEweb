"""Writes edge-search-filled.ttf: one icon, the filled magnifier that says a search is on.

VS Code has filter and filter-filled, but no filled magnifier. This one is drawn here, in the size and place of
VS Code's own $(search), so the two swap without a jump. How a tool uses it is in EDGEweb's CLAUDE.md.

    python tools/icons/make_search_filled.py
"""
import math
import struct
from pathlib import Path

UPM, CODE = 300, 0xE001
CX, CY, R = 122, 178, 104                                   # the glass
A, B, HALF = (188, 112), (253, 47), 10                      # the handle's line, and half its width

def disc(cx, cy, r, n=8):
    """A circle as quadratic curves, clockwise (y up): on-curve and control points in turn."""
    pts, step = [], 2 * math.pi / n
    for i in range(n):
        a = -i * step
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a), 1))
        m, k = a - step / 2, r / math.cos(step / 2)
        pts.append((cx + k * math.cos(m), cy + k * math.sin(m), 0))
    return pts

def handle():
    (x1, y1), (x2, y2), h = A, B, HALF
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    nx, ny = -uy * h, ux * h                                # to the left of the line
    x0, y0 = x1 - ux * 20, y1 - uy * 20                     # starts inside the glass
    return [(x0 + nx, y0 + ny, 1), (x2 + nx, y2 + ny, 1), (x2 + nx + ux * h, y2 + ny + uy * h, 0), (x2 + ux * h, y2 + uy * h, 1),
            (x2 - nx + ux * h, y2 - ny + uy * h, 0), (x2 - nx, y2 - ny, 1), (x0 - nx, y0 - ny, 1)]

contours = [[(round(x), round(y), on) for x, y, on in c] for c in (disc(CX, CY, R), handle())]
points = [p for c in contours for p in c]
xs, ys = [p[0] for p in points], [p[1] for p in points]
box = (min(xs), min(ys), max(xs), max(ys))

def glyph():
    out = struct.pack(">hhhhh", len(contours), *box)
    end = -1
    for c in contours:
        end += len(c)
        out += struct.pack(">H", end)
    out += struct.pack(">H", 0) + bytes(p[2] for p in points)
    for axis in (0, 1):
        last = 0
        for p in points:
            out += struct.pack(">h", p[axis] - last)
            last = p[axis]
    return out + b"\0" * (-len(out) % 4)

g = glyph()
names = {1: "EDGE Search Filled", 2: "Regular", 3: "EDGE Search Filled 1.0", 4: "EDGE Search Filled", 5: "Version 1.0", 6: "EDGESearchFilled"}
text = b"".join(v.encode("utf-16-be") for v in names.values())
rec, at = b"", 0
for k, v in names.items():
    rec += struct.pack(">HHHHHH", 3, 1, 0x409, k, len(v) * 2, at)
    at += len(v) * 2
sub = struct.pack(">HHHHHHH", 4, 32, 0, 4, 4, 1, 0) + struct.pack(">9H", CODE, 0xFFFF, 0, CODE, 0xFFFF, (1 - CODE) & 0xFFFF, 1, 0, 0)
tables = {
    b"OS/2": struct.pack(">HhHHHhhhhhhhhhhh10sIIII4sHHHhhhHHIIhhHHH", 4, UPM, 400, 5, 0, 150, 150, 0, 0, 150, 150, 0, 0, 15, 90, 0,
                         b"\0" * 10, 0, 0, 0, 0, b"EDGE", 0x40, CODE, CODE, UPM, 0, 0, UPM, 0, 1, 0, 150, 210, 0, 32, 0),
    b"cmap": struct.pack(">HHHHI", 0, 1, 3, 1, 12) + sub,
    b"glyf": g,
    b"head": struct.pack(">IIIIHHqqhhhhHHhhh", 0x10000, 0x10000, 0, 0x5F0F3CF5, 0x0B, UPM, 0, 0, *box, 0, 8, 2, 1, 0),
    b"hhea": struct.pack(">IhhhHhhhhhhhhhhhH", 0x10000, UPM, 0, 0, UPM, box[0], UPM - box[2], box[2], 1, 0, 0, 0, 0, 0, 0, 0, 2),
    b"hmtx": struct.pack(">HhHh", UPM, 0, UPM, box[0]),
    b"loca": struct.pack(">III", 0, 0, len(g)),
    b"maxp": struct.pack(">IHHHHHHHHHHHHHH", 0x10000, 2, len(points), len(contours), 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0),
    b"name": struct.pack(">HHH", 0, len(names), 6 + len(rec)) + rec + text,
    b"post": struct.pack(">IIhhIIIII", 0x30000, 0, 0, 0, 0, 0, 0, 0, 0),
}

def total(b):
    b += b"\0" * (-len(b) % 4)
    return sum(struct.unpack(f">{len(b) // 4}I", b)) & 0xFFFFFFFF

n = len(tables)
e = int(math.log2(n))
head = struct.pack(">IHHHH", 0x10000, n, 16 * 2 ** e, e, n * 16 - 16 * 2 ** e)
where, body, spot = b"", b"", 12 + 16 * n
for tag, data in sorted(tables.items()):
    where += tag + struct.pack(">III", total(data), spot + len(body), len(data))
    if tag == b"head":
        fix = spot + len(body) + 8
    body += data + b"\0" * (-len(data) % 4)
font = bytearray(head + where + body)
struct.pack_into(">I", font, fix, (0xB1B0AFBA - total(bytes(font))) & 0xFFFFFFFF)
out = Path(__file__).with_name("edge-search-filled.ttf")
out.write_bytes(font)
print(out, len(font), "bytes")
