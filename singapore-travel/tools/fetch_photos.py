#!/usr/bin/env python3
"""Fetch Singapore photos from Wikimedia Commons.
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
    "marina-cover": ("Marina Bay Sands skyline night", ["marina bay sands"], []),
    "marina-p1": ("Merlion Park Singapore", ["merlion"], []),
    "marina-p2": ("Supertree Grove Gardens by the Bay", ["supertree"], []),
    "marina-p3": ("Flower Dome interior Gardens by the Bay", ["flower dome"], []),
    "marina-p4": ("Helix Bridge Singapore Marina Bay", ["helix"], []),
    "sentosa-cover": ("Singapore cable car Sentosa", ["cable car"], []),
    "sentosa-p1": ("Universal Studios Singapore globe", ["universal studios"], []),
    "sentosa-p2": ("Siloso Beach Sentosa", ["siloso"], []),
    "sentosa-p3": ("Singapore Oceanarium", ["oceanarium"], []),
    "sentosa-p4": ("Wings of Time Fireworks Sentosa", ["wings of time"], []),
    "chinatown-cover": ("Buddha Tooth Relic Temple and Museum Singapore", ["buddha tooth"], ["monk", "praying", "interior"]),
    "chinatown-p1": ("Chinatown Singapore street shophouses", ["chinatown"], []),
    "chinatown-p2": ("Clarke Quay Singapore night", ["clarke quay"], []),
    "chinatown-p3": ("Thian Hock Keng Temple", ["thian hock"], []),
    "chinatown-p4": ("Boat Quay Singapore", ["boat quay"], []),
    "kampong-cover": ("Sultan Mosque Singapore", ["sultan mosque", "masjid sultan"], []),
    "kampong-p1": ("Haji Lane Singapore", ["haji lane"], []),
    "kampong-p2": ("Sri Veeramakaliamman Temple", ["veeramakaliamman"], []),
    "kampong-p3": ("Tekka Centre Singapore", ["tekka"], []),
    "kampong-p4": ("Arab Street Singapore", ["arab street"], []),
    "orchard-cover": ("Orchard Road Singapore street shopping", ["orchard road"], ["hotel"]),
    "orchard-p1": ("Singapore Botanic Gardens bandstand", ["botanic"], []),
    "orchard-p2": ("National Orchid Garden orchids Singapore", ["orchid"], ["sign", "entrance"]),
    "orchard-p3": ("ION Orchard Singapore", ["ion"], []),
    "orchard-p4": ("Emerald Hill Singapore shophouses", ["emerald hill", "shophouse"], []),
    "changi-cover": ("Jewel Changi Airport Rain Vortex", ["vortex", "jewel"], []),
    "changi-p1": ("Jewel Changi Airport interior", ["jewel"], []),
    "changi-p2": ("Changi Airport Terminal 3", ["terminal 3", "changi"], []),
    "changi-p3": ("East Coast Park beach Singapore", ["east coast"], []),
    "changi-p4": ("Changi Point Coastal Walk Singapore", ["changi point", "changi"], []),
    "th-first": ("Merlion Marina Bay skyline", ["merlion"], []),
    "th-universal": ("Universal Studios Singapore", ["universal"], []),
    "th-food": ("Singapore hawker centre food stalls", ["hawker", "food centre", "market"], ["procession", "lion"]),
    "th-rainy": ("ArtScience Museum Singapore", ["artscience"], []),
    "th-night": ("Marina Bay Singapore skyline at night", ["marina bay"], ["apple", "store"]),
    "th-heritage": ("Peranakan shophouse Singapore Katong", ["shophouse", "peranakan", "katong"], []),
}


def api(params):
    params = dict(params, format="json")
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return json.loads(urllib.request.urlopen(req, timeout=40).read())


def search(q, limit=20):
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
            "page": meta_value(m, "ImageDescription") and "",
            "desc_url": meta_value(m, "ImageDescription"),
            "commons": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(c["title"].replace(" ", "_")),
        }
        # clean the description field (often HTML) and keep the file page link
        rec.pop("desc_url", None)
        json.dump(rec, open(meta_path, "w"), ensure_ascii=False, indent=1)
        credits[key] = rec
        print("ok", key, "<-", c["title"], len(data) // 1024, "KB", rec["license"])
        time.sleep(0.4)
    json.dump(credits, open(os.path.join(IMG, "credits.json"), "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
