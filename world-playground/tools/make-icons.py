#!/usr/bin/env python3
"""
World Playground — home-screen app icon.

Draws the whole icon at 4x and downsamples, so the thin globe lines stay crisp
at 48 px on a phone home screen.

    python3 tools/make-icons.py

Writes icons/icon-512.png, icons/icon-192.png and apple-touch-icon.png.
The design is full-bleed (no transparent corners) so Android can mask it into
any shape and iOS can round it itself.
"""

import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

S = 2048                      # working canvas
SS = 4                        # output = S / 4 = 512

# brand colours (same as the header mark and style.css)
CORAL_HI = (255, 168, 132)    # #FFA884
CORAL_LO = (238, 100, 64)     # #EE6440
CREAM = (255, 248, 241)       # #FFF8F1
CREAM_DEEP = (255, 236, 222)
CORAL_LINE = (232, 100, 70)   # #E86446
MINT = (123, 224, 192)        # #7BE0C0
SUN = (255, 201, 60)          # #FFC93C


def gradient(size, c1, c2, angle_deg=145.0):
    """Smooth linear gradient, c1 at one corner to c2 at the other."""
    h = size
    a = math.radians(angle_deg)
    dx, dy = math.cos(a), math.sin(a)
    y, x = np.mgrid[0:h, 0:h].astype(np.float32)
    t = (x * dx + y * dy)
    t = (t - t.min()) / (t.max() - t.min())
    out = np.zeros((h, h, 3), dtype=np.uint8)
    for i in range(3):
        out[:, :, i] = (c1[i] + (c2[i] - c1[i]) * t).astype(np.uint8)
    return Image.fromarray(out, "RGB")


def grain(size, strength=5):
    """A whisper of paper grain — enough to read as watercolour, not noise."""
    rng = np.random.default_rng(11)
    n = rng.normal(0, strength, (size, size)).astype(np.float32)
    n = np.clip(128 + n, 0, 255).astype(np.uint8)
    return Image.fromarray(n, "L").convert("RGB")


def globe_layer(size, cx, cy, r, tilt=0.0):
    """Cream globe with coral meridians, drawn on a transparent layer."""
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))

    # cream body — lighter at the shoulder, warmer toward the bottom
    body = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    fill = gradient(size, (255, 253, 249), (255, 236, 222), 100).convert("RGBA")
    cmask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(cmask).ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    body = Image.composite(fill, body, cmask)
    body = body.rotate(tilt, resample=Image.BICUBIC, center=(cx, cy))

    # paper shading inside the globe
    shade = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shade)
    sd.ellipse([cx - r * 1.05, cy + r * 0.35, cx + r * 1.05, cy + r * 1.35],
               fill=CORAL_LINE + (34,))
    shade = shade.filter(ImageFilter.GaussianBlur(r * 0.16))
    body = Image.alpha_composite(body, Image.composite(
        shade, Image.new("RGBA", (size, size), (0, 0, 0, 0)), body.split()[3]))
    layer = Image.alpha_composite(layer, body)

    # wireframe, clipped to the globe
    wire = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    wd = ImageDraw.Draw(wire)
    lw = max(2, int(r * 0.030))

    # outer rim
    wd.ellipse([cx - r, cy - r, cx + r, cy + r], outline=CORAL_LINE + (235,), width=int(lw * 1.25))

    # meridians: ellipses seen from the front
    for f, a in ((0.42, 160), (0.78, 120)):
        wd.ellipse([cx - r * f, cy - r, cx + r * f, cy + r],
                   outline=CORAL_LINE + (a,), width=lw)

    # parallels: gentle curves, equator a touch heavier
    for lat, a, w in ((0.0, 210, 1.2), (0.52, 115, 0.95), (-0.52, 115, 0.95)):
        rx = r * math.sqrt(max(0.0, 1 - lat * lat))
        ry = rx * 0.26
        cy_l = cy + r * lat
        wd.ellipse([cx - rx, cy_l - ry, cx + rx, cy_l + ry],
                   outline=CORAL_LINE + (a,), width=int(lw * w))

    wire = wire.rotate(tilt, resample=Image.BICUBIC, center=(cx, cy))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    wire.putalpha(Image.composite(wire.split()[3], mask, mask))
    layer = Image.alpha_composite(layer, wire)
    return layer


def sparkle(draw, cx, cy, r, colour, alpha=255, points=4):
    """A soft four-point twinkle."""
    pts = []
    for i in range(points * 2):
        ang = math.pi / points * i - math.pi / 2
        rad = r if i % 2 == 0 else r * 0.28
        pts.append((cx + math.cos(ang) * rad, cy + math.sin(ang) * rad))
    draw.polygon(pts, fill=colour + (alpha,))


def build(size=S, k=1.0):
    """k shrinks the artwork toward the centre for the maskable variant."""
    img = gradient(size, CORAL_HI, CORAL_LO, 148).convert("RGBA")

    # warm light from the upper left, so the tile is not one flat wash
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-size * 0.35, -size * 0.45, size * 0.85, size * 0.75],
               fill=(255, 226, 200, 150))
    gd.ellipse([size * 0.42, size * 0.40, size * 1.25, size * 1.25],
               fill=(198, 62, 30, 46))
    glow = glow.filter(ImageFilter.GaussianBlur(size * 0.10))
    img = Image.alpha_composite(img, glow)

    # watercolour blotches, barely there
    rng = np.random.default_rng(5)
    blot = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bld = ImageDraw.Draw(blot)
    for _ in range(7):
        x, y = rng.uniform(0, size), rng.uniform(0, size)
        rr = rng.uniform(size * 0.10, size * 0.24)
        bld.ellipse([x - rr, y - rr * 0.8, x + rr, y + rr * 0.8],
                    fill=(255, 255, 255, 14))
    blot = blot.filter(ImageFilter.GaussianBlur(size * 0.05))
    img = Image.alpha_composite(img, blot)

    # grain
    g = grain(size, 6).convert("RGBA")
    g.putalpha(20)
    img = Image.alpha_composite(img, g)

    # soft drop shadow under the globe
    shadow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).ellipse(
        [size * 0.26, size * 0.30, size * 0.74, size * 0.76],
        fill=(150, 52, 26, 120))
    shadow = shadow.filter(ImageFilter.GaussianBlur(size * 0.035))
    shadow = shadow.transform(shadow.size, Image.AFFINE, (1, 0, 0, 0, 1, -size * 0.012))
    img = Image.alpha_composite(img, shadow)

    # the globe, lifted off the tile by a soft cream halo
    halo = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse(
        [size * (0.5 - 0.30 * k), size * (0.5 - 0.30 * k), size * (0.5 + 0.30 * k), size * (0.5 + 0.30 * k)],
        fill=(255, 246, 235, 78))
    halo = halo.filter(ImageFilter.GaussianBlur(size * 0.045))
    img = Image.alpha_composite(img, halo)
    img = Image.alpha_composite(img, globe_layer(size, size * 0.5, size * 0.5, size * 0.274 * k))

    # one warm-white sparkle, and a smaller gold one beneath it
    sp = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sp)
    sparkle(sd, size * (0.5 + 0.308 * k), size * (0.5 - 0.304 * k), size * 0.062 * k, CREAM, 248)
    sparkle(sd, size * (0.5 + 0.362 * k), size * (0.5 - 0.202 * k), size * 0.023 * k, SUN, 236)
    sp = sp.filter(ImageFilter.GaussianBlur(size * 0.0022))
    img = Image.alpha_composite(img, sp)

    return img.convert("RGB")


def main():
    os.makedirs(os.path.join(ROOT, "icons"), exist_ok=True)
    big = build(S)
    targets = [
        (os.path.join(ROOT, "icons", "icon-512.png"), 512),
        (os.path.join(ROOT, "icons", "icon-192.png"), 192),
        (os.path.join(ROOT, "apple-touch-icon.png"), 180),
        (os.path.join(ROOT, "icons", "icon-maskable-512.png"), 512),
    ]
    for path, px in targets:
        art = big if "maskable" not in path else build(S, 0.80)
        art.resize((px, px), Image.LANCZOS).save(path, "PNG", optimize=True)
        print("wrote", os.path.relpath(path, ROOT), px)
    # a 32 px copy for browser tabs, handy even though the SVG favicon is inline
    big.resize((32, 32), Image.LANCZOS).save(
        os.path.join(ROOT, "icons", "favicon-32.png"), "PNG", optimize=True)


if __name__ == "__main__":
    main()
