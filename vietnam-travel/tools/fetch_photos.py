#!/usr/bin/env python3
"""Fetch Vietnam photos from Wikimedia Commons.
Picks a landscape photo by title score, downloads a 1600px-wide JPEG,
and records author / licence / file page for the credits modal.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

UA = "DanbiLab/1.0 (contact: ymi9595@gmail.com) python-urllib"
API = "https://commons.wikimedia.org/w/api.php"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "images")

WANT = {
    # filename key: (search query, must-contain words, avoid words)
    "danang-cover": ("Da Nang Han River skyline", ["da nang"], []),
    "danang-p1": ("Dragon Bridge Da Nang", ["dragon"], []),
    "danang-p2": ("My Khe Beach Da Nang", ["my khe", "da nang"], []),
    "danang-p3": ("Marble Mountains Da Nang", ["marble mountain", "ngu hanh"], []),
    "danang-p4": ("Hoi An Ancient Town lanterns", ["hoi an"], []),
    "hanoi-cover": ("Hoan Kiem Lake Hanoi", ["hoan kiem"], []),
    "hanoi-p1": ("Ho Chi Minh Mausoleum Hanoi", ["mausoleum"], []),
    "hanoi-p2": ("Temple of Literature Hanoi", ["literature", "van mieu"], []),
    "hanoi-p3": ("St Joseph's Cathedral Hanoi", ["joseph"], []),
    "hanoi-p4": ("Hanoi Old Quarter street", ["hanoi"], []),
    "hcmc-cover": ("Ho Chi Minh City skyline", ["ho chi minh", "saigon"], []),
    "hcmc-p1": ("Saigon Notre-Dame Basilica", ["notre"], []),
    "hcmc-p2": ("Ben Thanh Market Ho Chi Minh City", ["ben thanh"], []),
    "hcmc-p3": ("Independence Palace Ho Chi Minh City", ["independence", "reunification"], []),
    "hcmc-p4": ("Bui Vien street Ho Chi Minh City night", ["bui vien"], []),
    "nhatrang-cover": ("Nha Trang bay beach", ["nha trang"], []),
    "nhatrang-p1": ("Po Nagar Cham Towers Nha Trang", ["po nagar"], []),
    "nhatrang-p2": ("Vinpearl cable car Nha Trang", ["cable car", "vinpearl", "hon tre"], []),
    "nhatrang-p3": ("Nha Trang bay panorama coastline", ["nha trang"], []),
    "nhatrang-p4": ("Nha Trang island Hon Mun", ["hon mun", "nha trang"], []),
    "phuquoc-cover": ("Phu Quoc beach", ["phu quoc"], []),
    "phuquoc-p1": ("Hon Thom cable car Phu Quoc", ["cable car", "hon thom"], []),
    "phuquoc-p2": ("Phu Quoc night market", ["phu quoc"], []),
    "phuquoc-p3": ("Sao Beach Phu Quoc", ["sao", "phu quoc"], []),
    "phuquoc-p4": ("Phu Quoc sunset sea", ["phu quoc"], []),
    "th-food": ("Pho bo Vietnamese noodle soup bowl", ["pho"], ["restaurant sign", "menu"]),
    "th-cafe": ("Vietnamese egg coffee cafe", ["egg coffee", "ca phe"], []),
    "th-night": ("Hoi An night lanterns river", ["hoi an"], []),
    "th-tour": ("Ha Long Bay limestone karst boats", ["ha long"], []),
    "th-healing": ("Vietnam beach resort pool", ["resort", "vietnam"], []),
    "th-family": ("Golden Bridge Ba Na Hills", ["golden bridge"], []),
    "th-beach": ("Kem Beach aerial view Phu Quoc Island", ["phu quoc"], ["map"]),
}


def api(params):
    params = dict(params, format="json")
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return json.loads(urllib.request.urlopen(req, timeout=40).read())


def search(q, limit=24):
    d = api({
        "action": "query", "generator": "search", "gsrsearch": q,
        "gsrnamespace": 6, "gsrlimit": limit, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": 1600,
    })
    pages = list((d.get("query") or {}).get("pages", {}).values())
    out = []
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        title = p.get("title", "")
        if not re.search(r"\.(jpg|jpeg|png)$", title, re.I):
            continue
        w, h = ii.get("width") or 0, ii.get("height") or 0
        if w < 900 or h < 500 or w <= h:
            continue
        out.append({"title": title, "w": w, "h": h, "thumb": ii.get("thumburl"),
                    "url": ii.get("url"), "meta": ii.get("extmetadata") or {},
                    "index": p.get("index", 99)})
    return out


def pick(cands, must, avoid):
    def score(c):
        t = c["title"].lower()
        s = 0
        for m in must:
            if m.lower() in t:
                s += 12
        for a in avoid:
            if a.lower() in t:
                s -= 20
        # prefer photos that look like the subject, not diagrams/maps
        for bad in ("map", "logo", "diagram", "plan", "svg", "sign", "poster"):
            if bad in t:
                s -= 25
        s += min(c["w"], 4000) / 4000.0
        s -= c["index"] * 0.05
        return s
    return sorted(cands, key=score, reverse=True)[0] if cands else None


def meta_value(m, key):
    v = (m.get(key) or {}).get("value")
    if not v:
        return ""
    v = re.sub(r"<[^>]+>", "", str(v))
    return re.sub(r"\s+", " ", v).strip()


def main():
    os.makedirs(IMG, exist_ok=True)
    credits = {}
    only = sys.argv[1:] or list(WANT)
    for key in only:
        q, must, avoid = WANT[key]
        dst = os.path.join(IMG, key + ".jpg")
        meta_path = os.path.join(IMG, key + ".json")
        if os.path.exists(dst) and os.path.exists(meta_path):
            credits[key] = json.load(open(meta_path))
            print("skip", key)
            continue
        try:
            cands = search(q)
        except Exception as e:
            print("SEARCH FAIL", key, e)
            continue
        c = pick(cands, must, avoid)
        if not c:
            print("NO CANDIDATE", key)
            continue
        try:
            req = urllib.request.Request(c["thumb"], headers={"User-Agent": UA})
            data = urllib.request.urlopen(req, timeout=60).read()
        except Exception as e:
            print("DL FAIL", key, e)
            continue
        with open(dst, "wb") as f:
            f.write(data)
        m = c["meta"]
        rec = {
            "file": key,
            "title": c["title"].replace("File:", ""),
            "author": meta_value(m, "Artist") or meta_value(m, "Credit"),
            "license": meta_value(m, "LicenseShortName"),
            "commons": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(c["title"].replace(" ", "_")),
        }
        json.dump(rec, open(meta_path, "w"), ensure_ascii=False, indent=1)
        credits[key] = rec
        print("ok", key, "<-", c["title"], len(data) // 1024, "KB", rec["license"])
        time.sleep(0.4)
    json.dump(credits, open(os.path.join(IMG, "credits.json"), "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
