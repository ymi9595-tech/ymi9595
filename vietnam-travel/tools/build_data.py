#!/usr/bin/env python3
"""Build the Vietnam site's JS data files from zones.json / themes.json.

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
            if txt:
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
        for i in range(0, len(texts), 8):
            batch = texts[i:i + 8]
            try:
                out = translate_batch(batch, lang)
            except Exception as e:
                print("batch failed", lang, i, e)
                out = None
            if out is None:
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
            time.sleep(0.15)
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


# 베트남 고유명사는 기계 번역이 엉뚱하게 옮깁니다(반미→反米, 콤땀→汗).
# 그래서 번역이 끝난 뒤에 이름만 바로잡습니다. 앞의 규칙부터 차례로 적용합니다.
POLISH = {
    "ja": [
        ("混汗", "ホンタム"),
        ("混沌", "ホンムン"),
        ("コン汗", "コムタム"),
        ("汗", "コムタム"),
        ("反米", "バインミー"),
        ("ミカム", "ミークアン"),
        ("米光", "ミークアン"),
        ("曹肉", "カオラウ"),
        ("カオロウ", "カオラウ"),
        ("布尼贾", "ブンチャー"),
        ("粉の路地", "ブンチャーの路地"),
        ("軽い粉", "軽めのブンチャー"),
        ("粉・ミークアン", "ブンチャー・ミークアン"),
        ("粉の店", "ブンチャーの店"),
        ("粉", "ブンチャー"),
        ("卵コーヒー", "エッグコーヒー"),
        ("バンセオ", "バインセオ"),
    ],
    "zh": [
        ("独自流汗", "Hon Tam（岛）"),
        ("混汗", "Hon Tam"),
        ("混沌", "Hon Mun"),
        ("コン汗", "碎米饭"),
        ("康塔姆", "碎米饭"),
        ("com tam", "碎米饭"),
        ("Com tam", "碎米饭"),
        ("班米", "越南法棍"),
        ("Banh Mi", "越南法棍"),
        ("Banh mi", "越南法棍"),
        ("banh mi", "越南法棍"),
        ("米光", "广南面"),
        ("曹肉", "会安捞面"),
        ("布尼贾", "烤肉米线"),
        ("粉茶", "烤肉米线"),
        ("米粉和banh mi", "河粉和越南法棍"),
        ("米粉", "@@NOODLE@@"),
        ("河粉", "@@PHO@@"),
        ("粉", "烤肉米线"),
        ("@@NOODLE@@", "米粉"),
        ("@@PHO@@", "河粉"),
        ("Bun Cha", "烤肉米线"),
    ],
}


def polish(node, lang):
    if isinstance(node, dict):
        for k, v in list(node.items()):
            if isinstance(v, str) and k == lang:
                txt = v
                for a, b in POLISH[lang]:
                    txt = txt.replace(a, b)
                node[k] = txt
            else:
                polish(v, lang)
    elif isinstance(node, list):
        for v in node:
            polish(v, lang)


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

    for lang in ("ja", "zh"):
        polish(zones, lang)
        polish(themes, lang)

    regions = [
        {"id": "all", "ko": "전체", "en": "All", "ja": "すべて", "zh": "全部"},
        {"id": "north", "ko": "북부", "en": "North", "ja": "北部", "zh": "北部"},
        {"id": "central", "ko": "중부", "en": "Central", "ja": "中部", "zh": "中部"},
        {"id": "south", "ko": "남부", "en": "South", "ja": "南部", "zh": "南部"},
        {"id": "island", "ko": "섬", "en": "Islands", "ja": "島", "zh": "海岛"},
    ]
    tastes = [
        {"id": "food", "emoji": "🍜", "ko": "쌀국수·반미", "en": "Pho & banh mi", "ja": "フォー・バインミー", "zh": "河粉·法棍"},
        {"id": "cafe", "emoji": "☕", "ko": "에그커피", "en": "Egg coffee", "ja": "エッグコーヒー", "zh": "鸡蛋咖啡"},
        {"id": "night", "emoji": "🏮", "ko": "야시장·랜턴", "en": "Night market", "ja": "夜市・ランタン", "zh": "夜市·灯笼"},
        {"id": "tour", "emoji": "🚌", "ko": "데이투어", "en": "Day tours", "ja": "日帰りツアー", "zh": "一日游"},
        {"id": "healing", "emoji": "💆", "ko": "마사지·힐링", "en": "Spa & healing", "ja": "スパ・癒し", "zh": "按摩·疗愈"},
        {"id": "family", "emoji": "🎡", "ko": "가족·테마파크", "en": "Family parks", "ja": "家族・テーマパーク", "zh": "亲子·乐园"},
        {"id": "beach", "emoji": "🏖️", "ko": "섬·해변", "en": "Islands & beaches", "ja": "島・ビーチ", "zh": "海岛·海滩"},
    ]

    ui = open(os.path.join(TOOLS, "ui_koen.js"), encoding="utf-8").read()

    header = """/* ==========================================================================
   당장 가볼까? · 베트남 하루 코스 (Vietnam Day-Trip Courses)
   data.js — 5 cities and 7 themes, one 1-day course each, in KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/make_content.py 로 zones.json · themes.json 을 고친 뒤
   tools/build_data.py 를 다시 돌립니다.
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
        "city:danang": {
            "budget": {"ko": "1인 80만~120만 동 — 호이안 입장 12만 동, 식사·이동 포함 (바나힐 별도)",
                       "en": "800,000–1,200,000 dong a head — Hoi An ticket 120,000, meals and transport included (Ba Na extra)"},
            "back": {"ko": "다낭·호이안 모두 밤 10시가 넘어도 그랩이 잡힙니다. 공항 픽업은 40분 거리.",
                     "en": "Grab runs past ten in both Da Nang and Hoi An; the airport is forty minutes away."}
        },
        "city:hanoi": {
            "budget": {"ko": "1인 70만~110만 동 — 식사·입장·이동 포함 (하롱베이 투어 별도)",
                       "en": "700,000–1,100,000 dong a head — meals, entries and transport (Ha Long tour extra)"},
            "back": {"ko": "시내는 밤 11시까지 그랩이 흔합니다. 공항행은 40~50분이니 미리 부르세요.",
                     "en": "Grabs are easy until eleven; the airport is forty to fifty minutes, so call ahead."}
        },
        "city:hcmc": {
            "budget": {"ko": "1인 80만~120만 동 — 박물관·통일궁·전망대 포함",
                       "en": "800,000–1,200,000 dong a head — museums, the palace and the skydeck included"},
            "back": {"ko": "밤에도 그랩이 흔합니다. 부이비엔은 자정이 지나도 사람이 많습니다.",
                     "en": "Grabs are everywhere at night, and Bui Vien stays busy past midnight."}
        },
        "city:nhatrang": {
            "budget": {"ko": "1인 100만~160만 동 — 케이블카·빈펄랜드·머드온천 포함",
                       "en": "1,000,000–1,600,000 dong a head — cable car, Vinpearl and the mud bath included"},
            "back": {"ko": "해변 쪽은 밤 11시까지 사람이 다닙니다. 공항은 40분.",
                     "en": "The beachfront stays busy until eleven; the airport is forty minutes."}
        },
        "city:phuquoc": {
            "budget": {"ko": "1인 120만~180만 동 — 혼톰 케이블카 65만 동, 식사 포함",
                       "en": "1,200,000–1,800,000 dong a head — Hon Thom cable car 650,000, meals included"},
            "back": {"ko": "섬 안 그랩은 밤 10시까지 잘 잡힙니다. 북쪽 리조트는 미리 불러 두세요.",
                     "en": "Island Grabs run until about ten; from northern resorts, call ahead."}
        },
        "theme:food": {
            "budget": {"ko": "1인 60만~90만 동 — 하루 네 끼와 커피", "en": "600,000–900,000 dong a head — four meals and coffee"},
            "back": {"ko": "야시장은 23시 전후에 닫습니다.", "en": "Night markets close around eleven."}
        },
        "theme:cafe": {
            "budget": {"ko": "1인 30만~50만 동 — 커피 다섯 잔과 식사", "en": "300,000–500,000 dong a head — five coffees and meals"},
            "back": {"ko": "카페는 22~23시에 닫습니다.", "en": "Cafés close between ten and eleven."}
        },
        "theme:night": {
            "budget": {"ko": "1인 30만~50만 동 — 저녁·야시장·이동", "en": "300,000–500,000 dong a head — dinner, market and transport"},
            "back": {"ko": "밤 11시 이후에는 그랩 요금이 오릅니다.", "en": "Grab prices rise after eleven."}
        },
        "theme:tour": {
            "budget": {"ko": "1인 90만~130만 동 — 바나힐 케이블카 90만 동 포함",
                       "en": "900,000–1,300,000 dong a head — Ba Na cable car 900,000 included"},
            "back": {"ko": "투어 차량이 호텔까지 데려다줍니다.", "en": "The tour car drops you at your hotel."}
        },
        "theme:healing": {
            "budget": {"ko": "1인 50만~90만 동 — 온천·마사지·식사", "en": "500,000–900,000 dong a head — bath, massage and meals"},
            "back": {"ko": "스파는 22시 전후에 닫습니다.", "en": "Spas close around ten."}
        },
        "theme:family": {
            "budget": {"ko": "1인 80만~120만 동 — 케이블카·입장 포함", "en": "800,000–1,200,000 dong a head — cable car and entry included"},
            "back": {"ko": "케이블카 막차 시간을 확인하세요.", "en": "Check the last cable-car time."}
        },
        "theme:beach": {
            "budget": {"ko": "1인 60만~100만 동 — 투어·장비 포함", "en": "600,000–1,000,000 dong a head — tour and gear included"},
            "back": {"ko": "배는 15시 30분~16시에 돌아옵니다.", "en": "Boats come back between 3:30 and 4."}
        },
    }
    for v in practical.values():
        for lang in ("ja", "zh"):
            for k in ("budget", "back"):
                txt = v[k]["ko"].strip()
                tr = cache.get(lang + "|" + txt)
                if tr:
                    v[k][lang] = tr
    for lang in ("ja", "zh"):
        polish(practical, lang)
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
