# -*- coding: utf-8 -*-
"""
단비 사주·타로 — 앱 아이콘(180/192/512/maskable)과 OG 공유 이미지(1200x630) 생성.
실행: cd work_github/ymi9595/saju-tarot && python3 tools/make-icons.py
"""
import math
import random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

NAVY_DARK = (8, 11, 24)
NAVY = (14, 17, 38)
NAVY_LIGHT = (26, 33, 64)
GOLD = (212, 175, 55)
GOLD_2 = (241, 222, 166)
GOLD_3 = (255, 249, 232)
IVORY = (245, 238, 220)
MUTED = (166, 162, 180)
PURPLE = (139, 107, 214)

F_SERIF = "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.otf"
F_SANS = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"


def lerp(a, b, t):
    t = 0.0 if t < 0 else (1.0 if t > 1 else t)
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def vertical_gradient(size, top, bottom):
    w, h = size
    col = Image.new("RGB", (1, h))
    px = col.load()
    for y in range(h):
        px[0, y] = lerp(top, bottom, y / max(1, h - 1))
    return col.resize((w, h), Image.BILINEAR)


def radial_glow(size, cx, cy, radius, color, alpha, soft=1.7):
    """부드러운 원형 발광 레이어(RGBA)."""
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    steps = 30
    for i in range(steps, 0, -1):
        r = radius * i / steps
        a = int(alpha * 255 * (1 - i / steps) ** soft)
        if a > 0:
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=tuple(color) + (a,))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.05 + 1))


def star_polygon(cx, cy, long_r, short_r, points=8, rot=-math.pi / 2):
    pts = []
    for i in range(points * 2):
        ang = rot + i * math.pi / points
        r = long_r if i % 2 == 0 else short_r
        pts.append((cx + math.cos(ang) * r, cy + math.sin(ang) * r))
    return pts


def crescent_mask(size, cx, cy, r_out, cut_dx, cut_dy, r_in, ss=4):
    """초승달 마스크: 큰 원에서 작은 원을 뺀 모양."""
    w, h = size
    m = Image.new("L", (w * ss, h * ss), 0)
    d = ImageDraw.Draw(m)
    d.ellipse([(cx - r_out) * ss, (cy - r_out) * ss, (cx + r_out) * ss, (cy + r_out) * ss], fill=255)
    d.ellipse([(cx + cut_dx - r_in) * ss, (cy + cut_dy - r_in) * ss,
               (cx + cut_dx + r_in) * ss, (cy + cut_dy + r_in) * ss], fill=0)
    return m.resize((w, h), Image.LANCZOS)


def gold_fill(size, box, c1=GOLD_2, c2=GOLD):
    """대각선 금빛 그라데이션."""
    w, h = size
    g = Image.new("RGB", (w, h))
    px = g.load()
    x0, y0, x1, y1 = box
    span = max(1.0, (x1 - x0) + (y1 - y0))
    for y in range(h):
        for x in range(w):
            px[x, y] = lerp(c1, c2, ((x - x0) + (y - y0)) / span)
    return g


def make_icon(size, maskable=False):
    S = size
    base = vertical_gradient((S, S), NAVY_LIGHT, NAVY_DARK).convert("RGBA")

    # 사이트와 같은 결: 보라빛 새벽 + 아래쪽 금빛 기운
    base.alpha_composite(radial_glow((S, S), S * 0.24, S * 0.16, S * 0.55, PURPLE, 0.34))
    base.alpha_composite(radial_glow((S, S), S * 0.84, S * 0.90, S * 0.52, GOLD, 0.15))
    base.alpha_composite(radial_glow((S, S), S * 0.50, S * 0.52, S * 0.44, NAVY_LIGHT, 0.55, soft=1.2))

    # 마스커블은 안전 영역(중앙 80%) 안쪽으로 그림을 줄인다
    k = 0.74 if maskable else 1.0
    cx, cy = S / 2.0, S / 2.0
    draw = ImageDraw.Draw(base, "RGBA")

    # 가는 금빛 고리 하나 (지나치게 장식하지 않는다)
    ring_r = S * 0.395 * k
    draw.ellipse([cx - ring_r, cy - ring_r, cx + ring_r, cy + ring_r],
                 outline=GOLD + (72,), width=max(1, int(round(S * 0.0075))))

    # ---- 초승달 ----
    r_out = S * 0.240 * k
    c_cx, c_cy = cx - S * 0.030 * k, cy + S * 0.020 * k
    m = crescent_mask((S, S), c_cx, c_cy, r_out,
                      cut_dx=S * 0.100 * k, cut_dy=-S * 0.082 * k, r_in=r_out * 0.89)
    base.paste(gold_fill((S, S), (c_cx - r_out, c_cy - r_out, c_cx + r_out, c_cy + r_out)), (0, 0), m)

    # ---- 별: 초승달이 열린 쪽 ----
    sx, sy = cx + S * 0.158 * k, cy - S * 0.148 * k
    long_r = S * 0.100 * k
    layer = Image.new("RGBA", (S * 4, S * 4), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.polygon(star_polygon(sx * 4, sy * 4, long_r * 4, long_r * 0.30 * 4), fill=GOLD_2 + (255,))
    base.alpha_composite(layer.resize((S, S), Image.LANCZOS))

    # 작은 반짝임 두 개 (512에서만 은은하게 보이는 정도)
    for gx, gy, gr, ga in [(cx - S * 0.252 * k, cy - S * 0.246 * k, S * 0.016 * k, 175),
                           (cx + S * 0.248 * k, cy + S * 0.238 * k, S * 0.011 * k, 130)]:
        g2 = Image.new("RGBA", (S * 4, S * 4), (0, 0, 0, 0))
        d2 = ImageDraw.Draw(g2)
        d2.polygon(star_polygon(gx * 4, gy * 4, gr * 4, gr * 0.30 * 4), fill=GOLD_3 + (ga,))
        base.alpha_composite(g2.resize((S, S), Image.LANCZOS))

    return base.convert("RGB")


def make_og(path):
    W, H = 1200, 630
    base = vertical_gradient((W, H), (19, 24, 52), (8, 11, 25)).convert("RGBA")
    base.alpha_composite(radial_glow((W, H), W * 0.12, H * 0.06, W * 0.48, PURPLE, 0.36))
    base.alpha_composite(radial_glow((W, H), W * 0.88, H * 0.95, W * 0.48, GOLD, 0.16))
    base.alpha_composite(radial_glow((W, H), W * 0.72, H * 0.42, W * 0.30, NAVY_LIGHT, 0.5, soft=1.2))

    draw = ImageDraw.Draw(base, "RGBA")
    random.seed(11)
    for _ in range(110):
        x, y = random.uniform(0, W), random.uniform(0, H)
        r = random.uniform(0.5, 1.7)
        draw.ellipse([x - r, y - r, x + r, y + r], fill=GOLD_3 + (random.randint(35, 140),))

    # 오른쪽 문양 — 아이콘과 같은 조형
    gx, gy = W * 0.812, H * 0.495
    gr = 150
    draw.ellipse([gx - gr * 1.16, gy - gr * 1.16, gx + gr * 1.16, gy + gr * 1.16], outline=GOLD + (70,), width=2)
    m = crescent_mask((W, H), gx - 12, gy + 10, gr * 0.82, cut_dx=34, cut_dy=-28, r_in=gr * 0.73)
    base.paste(gold_fill((W, H), (gx - gr, gy - gr, gx + gr, gy + gr)), (0, 0), m)
    st = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(st)
    sd.polygon(star_polygon(gx + 104, gy - 98, 60, 18), fill=GOLD_2 + (255,))
    sd.polygon(star_polygon(gx - 150, gy - 140, 19, 6), fill=GOLD_3 + (190,))
    sd.polygon(star_polygon(gx + 96, gy + 126, 13, 4), fill=GOLD_3 + (150,))
    base.alpha_composite(st)

    f_title = ImageFont.truetype(F_SERIF, 82)
    f_sub = ImageFont.truetype(F_SANS, 29)
    f_kick = ImageFont.truetype(F_SANS, 22)
    f_badge = ImageFont.truetype(F_SANS, 20)

    x = 86
    draw.text((x, 92), "DANBI FORTUNE · 단비랩", font=f_kick, fill=GOLD + (240,))
    draw.line([x, 140, x + 86, 140], fill=GOLD + (210,), width=3)

    draw.text((x - 3, 176), "단비 사주·타로", font=f_title, fill=IVORY)
    draw.text((x, 296), "사주 · 별자리 · 타로 · 손금관상 · AI 성향", font=f_sub, fill=GOLD_2)

    y = 362
    for ln in ["생년월일 하나로 4주8자·오행·용신부터", "타로 22장·룬·주역·손금관상까지 한곳에서."]:
        draw.text((x, y), ln, font=f_sub, fill=MUTED + (255,))
        y += 42

    bx, by = x, 498
    bh = 44
    for b in ["무료", "회원가입 없음", "입력 정보 저장 안 함"]:
        bb = draw.textbbox((0, 0), b, font=f_badge)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        pad = 18
        draw.rounded_rectangle([bx, by, bx + tw + pad * 2, by + bh], radius=bh / 2,
                               fill=GOLD + (26,), outline=GOLD + (120,), width=1)
        draw.text((bx + pad, by + (bh - th) / 2 - bb[1]), b, font=f_badge, fill=GOLD_2)
        bx += tw + pad * 2 + 12

    base.convert("RGB").save(path, "PNG", optimize=True)
    print("saved", path)


if __name__ == "__main__":
    import os
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    icons = os.path.join(root, "icons")
    make_icon(180).save(os.path.join(icons, "apple-touch-icon.png"), "PNG", optimize=True)
    make_icon(192).save(os.path.join(icons, "icon-192.png"), "PNG", optimize=True)
    make_icon(512).save(os.path.join(icons, "icon-512.png"), "PNG", optimize=True)
    make_icon(512, maskable=True).save(os.path.join(icons, "icon-maskable-512.png"), "PNG", optimize=True)
    make_og(os.path.join(root, "og-saju-tarot.png"))
    # 확인용 축소본
    prev = os.path.join(root, "tools", "_preview")
    os.makedirs(prev, exist_ok=True)
    make_icon(512).resize((180, 180), Image.LANCZOS).save(os.path.join(prev, "ic-180.png"))
    make_icon(512).resize((96, 96), Image.LANCZOS).save(os.path.join(prev, "ic-96.png"))
    print("icon sizes ok:", os.path.getsize(os.path.join(icons, "icon-512.png")))
