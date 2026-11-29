#!/usr/bin/env python3
"""Build the Singapore site's JS data files from zones.json / themes.json.

- Fills any missing ja/zh strings through the public Google translate endpoint
  (cached in tools/tr_cache.json so rebuilds are deterministic).
- Emits assets/data.js, assets/themes.js, assets/practical.js, assets/credits.js.
"""
import json, os, re, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, "tools")
SITE = os.path.join(ROOT, "assets")
CACHE_PATH = os.path.join(TOOLS, "tr_cache.json")
UA = "Mozilla/5.0 (DanbiLab build script)"

cache = json.load(open(CACHE_PATH)) if os.path.exists(CACHE_PATH) else {}
pending = {"ja": [], "zh": []}


def need(node):
    return isinstance(node, dict) and "ko" in node and "en" in node


def collect(node, lang):
    if isinstance(node, dict):
        if need(node) and not node.get(lang):
            txt = node["ko"].strip()
            if txt and txt not in cache.get(lang + "|" + txt, ""):
                key = lang + "|" + txt
                if key not in cache and txt not in pending[lang]:
                    pending[lang].append(txt)
        for v in node.values():
            collect(v, lang)
    elif isinstance(node, list):
        for v in node:
            collect(v, lang)


def translate_batch(texts, lang):
    q = "\n".join(texts)
    url = ("https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=ko&tl=" +
           lang + "&q=" + urllib.parse.quote(q))
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    raw = urllib.request.urlopen(req, timeout=45).read().decode("utf-8")
    data = json.loads(raw)
    if not isinstance(data, list):
        return None
    out = data[0] if len(data) == 1 and isinstance(data[0], str) else data
    if isinstance(out, str):
        parts = out.split("\n")
    else:
        parts = [p if isinstance(p, str) else "" for p in out]
    if len(parts) != len(texts):
        return None
    return parts


def run_translate():
    for lang in ("ja", "zh"):
        texts = pending[lang]
        print(lang, "to translate:", len(texts))
        for i in range(0, len(texts), 10):
            batch = texts[i:i + 10]
            try:
                out = translate_batch(batch, lang)
            except Exception as e:
                print("batch failed", lang, i, e)
                out = None
            if out is None:
                # one by one fallback
                out = []
                for t in batch:
                    try:
                        one = translate_batch([t], lang)
                        out.append(one[0] if one else t)
                    except Exception:
                        out.append(t)
                    time.sleep(0.15)
            for t, tr in zip(batch, out):
                cache[lang + "|" + t] = tr
            time.sleep(0.2)
    json.dump(cache, open(CACHE_PATH, "w"), ensure_ascii=False, indent=0)


def fill(node, lang):
    if isinstance(node, dict):
        if need(node) and not node.get(lang):
            tr = cache.get(lang + "|" + node["ko"].strip())
            if tr:
                node[lang] = tr
        for v in node.values():
            fill(v, lang)
    elif isinstance(node, list):
        for v in node:
            fill(v, lang)


def js(obj):
    return json.dumps(obj, ensure_ascii=False, indent=1)


def main():
    zones = json.load(open(os.path.join(TOOLS, "zones.json")))
    themes = json.load(open(os.path.join(TOOLS, "themes.json")))
    for lang in ("ja", "zh"):
        collect(zones, lang)
        collect(themes, lang)
    run_translate()
    for lang in ("ja", "zh"):
        fill(zones, lang)
        fill(themes, lang)

    # 손으로 고친 번역 (기계 번역이 어색한 문장만)
    ov_path = os.path.join(TOOLS, "tr_override.json")
    if os.path.exists(ov_path):
        ov = json.load(open(ov_path))
        for lang in ("ja", "zh"):
            for k, v in ov.items():
                if not k.startswith(lang + "|"):
                    continue
                src = k.split("|", 1)[1]
                cache[k] = v

                def apply(node):
                    if isinstance(node, dict):
                        if node.get("ko") == src:
                            node[lang] = v
                        for x in node.values():
                            apply(x)
                    elif isinstance(node, list):
                        for x in node:
                            apply(x)
                apply(zones); apply(themes)

    regions = [
        {"id": "all", "ko": "전체", "en": "All", "ja": "すべて", "zh": "全部"},
        {"id": "bay", "ko": "베이·시내", "en": "Bay & downtown", "ja": "ベイ・市内", "zh": "海湾·市区"},
        {"id": "south", "ko": "남부 섬", "en": "Southern islands", "ja": "南部の島", "zh": "南部岛屿"},
        {"id": "heritage", "ko": "문화 지구", "en": "Heritage quarters", "ja": "文化地区", "zh": "文化街区"},
        {"id": "garden", "ko": "정원·오차드", "en": "Gardens & Orchard", "ja": "庭園・オーチャード", "zh": "花园·乌节"},
        {"id": "east", "ko": "동부", "en": "East", "ja": "東部", "zh": "东部"},
    ]
    tastes = [
        {"id": "first", "emoji": "🦁", "ko": "첫 방문", "en": "First visit", "ja": "初めて", "zh": "初次到访"},
        {"id": "universal", "emoji": "🎢", "ko": "놀이공원", "en": "Theme park", "ja": "テーマパーク", "zh": "主题乐园"},
        {"id": "food", "emoji": "🍜", "ko": "호커 미식", "en": "Hawker food", "ja": "ホーカー", "zh": "熟食中心"},
        {"id": "rainy", "emoji": "🌧️", "ko": "비 오는 날", "en": "Rainy day", "ja": "雨の日", "zh": "雨天"},
        {"id": "night", "emoji": "🌙", "ko": "야경·사파리", "en": "Night & Safari", "ja": "夜景・サファリ", "zh": "夜景·动物园"},
        {"id": "heritage", "emoji": "🏘️", "ko": "페라나칸", "en": "Peranakan", "ja": "プラナカン", "zh": "土生华人"},
    ]

    ui = open(os.path.join(TOOLS, "ui_koen.js"), encoding="utf-8").read()

    header = """/* ==========================================================================
   당장 가볼까? · 싱가포르 하루 코스 (Singapore Day-Trip Courses)
   data.js — 6 quarters, one 1-day course each, in KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/zones.json 을 고친 뒤 tools/build_data.py 를 다시 돌립니다.
   ========================================================================== */
"""
    with open(os.path.join(SITE, "data.js"), "w", encoding="utf-8") as f:
        f.write(header)
        f.write("const REGIONS = " + js(regions) + ";\n\n")
        f.write(ui.strip() + "\n\n")
        f.write("const CITIES = " + js(zones) + ";\n\n")
        f.write("const TASTES = " + js(tastes) + ";\n")

    with open(os.path.join(SITE, "themes.js"), "w", encoding="utf-8") as f:
        f.write("/* 테마별 하루 코스 — tools/themes.json 에서 생성 */\n")
        f.write("const THEMES = " + js(themes) + ";\n")

    practical = {
        "city:marina": {
            "budget": {"ko": "1인 S$80~120 — 가든스 두 돔 S$46, 스카이파크 S$39, 교통·간식 별도",
                       "en": "S$80–120 a head — both domes S$46, SkyPark S$39, plus transport and snacks"},
            "back": {"ko": "다운타운선·서클선 막차 23:30 전후. 심야에는 그랩이나 택시.",
                     "en": "Last Downtown and Circle line trains around 11:30 p.m.; Grab or taxi after that."}
        },
        "city:sentosa": {
            "budget": {"ko": "1인 S$150~200 — 유니버설 S$76~89, 오셔나리움 S$55, 루지·케이블카 별도",
                       "en": "S$150–200 a head — Universal S$76–89, Oceanarium S$55, plus luge and cable car"},
            "back": {"ko": "센토사 익스프레스 막차 24시. 섬 안에서는 심야 택시가 편합니다.",
                     "en": "The Sentosa Express runs until midnight; a taxi is easier late on the island."}
        },
        "city:chinatown": {
            "budget": {"ko": "1인 S$60~90 — 리버 크루즈 S$28, 식사·간식 포함",
                       "en": "S$60–90 a head — river cruise S$28, meals and snacks included"},
            "back": {"ko": "차이나타운역·클라크 키역 막차 23:30 전후.",
                     "en": "Last trains from Chinatown or Clarke Quay around 11:30 p.m."}
        },
        "city:kampong": {
            "budget": {"ko": "1인 S$40~70 — 식사와 기념품 위주, 입장료 거의 없음",
                       "en": "S$40–70 a head — mostly food and souvenirs, almost no admission fees"},
            "back": {"ko": "부기스역·리틀 인디아역 막차 23:30 전후.",
                     "en": "Last trains from Bugis or Little India around 11:30 p.m."}
        },
        "city:orchard": {
            "budget": {"ko": "1인 S$50~90 — 오키드 가든 S$15, 식사·카페 포함",
                       "en": "S$50–90 a head — Orchid Garden S$15, meals and coffee included"},
            "back": {"ko": "오차드역 막차 23:30 전후. 뉴턴까지 한 정거장.",
                     "en": "Last train from Orchard around 11:30 p.m.; Newton is one stop on."}
        },
        "city:changi": {
            "budget": {"ko": "1인 S$40~70 — 캐노피 파크 S$8, 식사 포함. 비행 전이면 짐 보관비 별도",
                       "en": "S$40–70 a head — Canopy Park S$8 plus meals; left luggage is extra"},
            "back": {"ko": "공항행 MRT 23시 전후까지. 심야에는 공항 버스나 택시.",
                     "en": "Airport MRT trains run until about 11 p.m.; night buses or taxi after."}
        },
        "theme:first": {
            "budget": {"ko": "1인 S$100~150 — 두 돔·스카이파크·식사 포함",
                       "en": "S$100–150 a head — both domes, SkyPark and meals"},
            "back": {"ko": "베이프런트역 막차 23:30 전후.",
                     "en": "Last train from Bayfront around 11:30 p.m."}
        },
        "theme:universal": {
            "budget": {"ko": "1인 S$150~200 — 유니버설·오셔나리움·루지 포함",
                       "en": "S$150–200 a head — Universal, Oceanarium and luge"},
            "back": {"ko": "모노레일 막차 24시.",
                     "en": "The monorail runs until midnight."}
        },
        "theme:food": {
            "budget": {"ko": "1인 S$40~60 — 하루 네 끼와 교통",
                       "en": "S$40–60 a head — four meals and transport"},
            "back": {"ko": "MRT 막차 23:30 전후. 다코타역에서 서클선.",
                     "en": "Last trains around 11:30 p.m.; Circle Line from Dakota."}
        },
        "theme:rainy": {
            "budget": {"ko": "1인 S$120~160 — 수족관·아트사이언스·캐노피 파크 포함",
                       "en": "S$120–160 a head — aquarium, ArtScience and Canopy Park"},
            "back": {"ko": "창이공항역에서 시내까지 40분.",
                     "en": "Forty minutes from Changi Airport station back downtown."}
        },
        "theme:night": {
            "budget": {"ko": "1인 S$120~150 — 스카이파크·나이트 사파리·택시 포함",
                       "en": "S$120–150 a head — SkyPark, Night Safari and a taxi"},
            "back": {"ko": "만다이는 심야 대중교통이 드뭅니다. 택시 승강장에서 그랩.",
                     "en": "Late public transport at Mandai is thin — call a Grab from the taxi stand."}
        },
        "theme:heritage": {
            "budget": {"ko": "1인 S$60~90 — 박물관·식사 포함",
                       "en": "S$60–90 a head — museum and meals"},
            "back": {"ko": "부기스역·파야 레바르역 막차 23:30 전후.",
                     "en": "Last trains from Bugis or Paya Lebar around 11:30 p.m."}
        },
    }
    for v in practical.values():
        for lang in ("ja", "zh"):
            for k in ("budget", "back"):
                txt = v[k]["ko"].strip()
                tr = cache.get(lang + "|" + txt)
                if tr:
                    v[k][lang] = tr
    with open(os.path.join(SITE, "practical.js"), "w", encoding="utf-8") as f:
        f.write("/* 하루 실용 정보 — 이동·예산·귀환 (tools/build_data.py 생성) */\n")
        f.write("const PRACTICAL = " + js(practical) + ";\n")

    # credits
    used = set()
    for z in zones:
        used.add(z["id"] + "-cover")
        for p in z["photos"]:
            used.add(p["file"])
        for s in z["courses"][0]["steps"]:
            if s.get("photo"):
                used.add(s["photo"])
    for t in themes:
        used.add("th-" + t["id"])
        for p in t["photos"]:
            used.add(p["file"])
    creds = {}
    for key in sorted(used):
        path = os.path.join(ROOT, "images", key + ".json")
        if not os.path.exists(path):
            print("MISSING credit meta", key)
            continue
        m = json.load(open(path))
        creds[key] = {
            "title": m.get("title", ""),
            "author": m.get("author", ""),
            "license": m.get("license", ""),
            "page": m.get("commons", ""),
        }
    with open(os.path.join(SITE, "credits.js"), "w", encoding="utf-8") as f:
        f.write("/* 사진 출처 — 위키미디어 공용 (tools/fetch_photos.py 수집) */\n")
        f.write("const PHOTO_CREDITS = " + js(creds) + ";\n")

    print("built data.js, themes.js, practical.js, credits.js;",
          len(used), "photos,", len(creds), "credits")


if __name__ == "__main__":
    main()
