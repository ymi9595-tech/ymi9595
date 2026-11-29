#!/usr/bin/env python3
"""정적 점검: JS 문법, 데이터 완성도, 이미지 파일, 링크."""
import json, os, re, sys
import quickjs

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p):
    return open(os.path.join(ROOT, p), encoding='utf-8').read()

ctx = quickjs.Context()
for f in ("assets/data.js", "assets/themes.js", "assets/credits.js", "assets/practical.js", "assets/ui-ja-zh.js"):
    ctx.eval(read(f))

ctx.eval("function __parse(s){new Function(s);return true}")
for f in ("assets/app.js", "assets/map3d.js", "assets/klook.js", "assets/legal.js", "assets/pwa.js"):
    try:
        ctx.eval("__parse(%s)" % json.dumps(read(f)))
        print("ok  ", f)
    except Exception as e:
        sys.exit("SYNTAX %s: %s" % (f, e))

cities = json.loads(ctx.eval("JSON.stringify(CITIES)"))
themes = json.loads(ctx.eval("JSON.stringify(THEMES)"))
prac = json.loads(ctx.eval("JSON.stringify(PRACTICAL)"))
credits = json.loads(ctx.eval("JSON.stringify(PHOTO_CREDITS)"))
ui = json.loads(ctx.eval("JSON.stringify(UI)"))

probs = []
def need4(o, where):
    if not isinstance(o, dict):
        probs.append("%s: not i18n object" % where); return
    for l in ("ko", "en", "ja", "zh"):
        v = o.get(l)
        if not isinstance(v, str) or not v.strip():
            probs.append("%s: missing %s" % (where, l))

phases = {"start", "morning", "lunch", "afternoon", "evening", "return"}
imgs = set(os.listdir(os.path.join(ROOT, "images")))
used = set()

for c in cities:
    for k in ("name", "sub", "tag", "intro", "transport", "duration", "tip"):
        need4(c.get(k), "city:%s.%s" % (c["id"], k))
    need4(c["hub"], "city:%s.hub" % c["id"])
    need4(c["hub"].get("note"), "city:%s.hub.note" % c["id"])
    used.add(c["id"] + "-cover")
    for f in c["food"]:
        need4(f.get("slot"), "city:%s.food.slot" % c["id"]); need4(f.get("dish"), "city:%s.food.dish" % c["id"]); need4(f.get("note"), "city:%s.food.note" % c["id"])
    for p in c["photos"]:
        used.add(p["file"]); need4(p.get("cap"), "city:%s.photo.cap" % c["id"])
    for a in c["also"]:
        need4(a.get("name"), "city:%s.also" % c["id"]); need4(a.get("desc"), "city:%s.also.desc" % c["id"])
    for co in c["courses"]:
        need4(co.get("title"), "city:%s.course.title" % c["id"]); need4(co.get("meta"), "city:%s.course.meta" % c["id"])
        if co["steps"][0]["phase"] != "start" or co["steps"][-1]["phase"] != "return":
            probs.append("city:%s course does not start/end right" % c["id"])
        for s in co["steps"]:
            if s["phase"] not in phases: probs.append("city:%s bad phase %s" % (c["id"], s["phase"]))
            need4(s.get("name"), "city:%s.step.name" % c["id"]); need4(s.get("move"), "city:%s.step.move" % c["id"]); need4(s.get("desc"), "city:%s.step.desc" % c["id"])
            if not s.get("q"): probs.append("city:%s step %s has no q" % (c["id"], s.get("time")))
            if s.get("photo"): used.add(s["photo"])
    if "city:" + c["id"] not in prac: probs.append("practical missing city:%s" % c["id"])

for t in themes:
    for k in ("name", "sub", "tag", "intro", "transport", "duration", "tip"):
        need4(t.get(k), "theme:%s.%s" % (t["id"], k))
    need4(t["hub"], "theme:%s.hub" % t["id"]); need4(t["hub"]["note"], "theme:%s.hub.note" % t["id"])
    need4(t["course"]["title"], "theme:%s.course" % t["id"]); need4(t["course"]["meta"], "theme:%s.course.meta" % t["id"])
    for s in t["course"]["steps"]:
        if s["phase"] not in phases: probs.append("theme:%s bad phase" % t["id"])
        need4(s.get("name"), "theme:%s.step" % t["id"]); need4(s.get("desc"), "theme:%s.step.desc" % t["id"]); need4(s.get("move"), "theme:%s.step.move" % t["id"])
        if not s.get("q"): probs.append("theme:%s step no q" % t["id"])
        if s.get("photo"): used.add(s["photo"])
    for cd in t["conds"]:
        need4(cd.get("k"), "theme:%s.cond.k" % t["id"]); need4(cd.get("v"), "theme:%s.cond.v" % t["id"])
    for p in t["places"]:
        need4(p.get("name"), "theme:%s.place" % t["id"]); need4(p.get("note"), "theme:%s.place.note" % t["id"])
        if not p.get("q"): probs.append("theme:%s place no q" % t["id"])
    for f in t["food"]:
        need4(f.get("dish"), "theme:%s.food" % t["id"]); need4(f.get("note"), "theme:%s.food.note" % t["id"])
    for p in t["photos"]:
        used.add(p["file"]); need4(p.get("cap"), "theme:%s.photo" % t["id"])
    used.add("th-" + t["id"])
    if "theme:" + t["id"] not in prac: probs.append("practical missing theme:%s" % t["id"])

for f in sorted(used):
    if f + ".jpg" not in imgs: probs.append("missing image %s.jpg" % f)
for f in sorted(imgs):
    if f.endswith(".jpg") and f[:-4] not in used: probs.append("unused image %s" % f)
for slot in used:
    if slot not in credits: probs.append("no credit for %s" % slot)

# UI keys: ko/en 있고 ja/zh 없으면 화면에 이전 언어가 남습니다
ja = ui.get("ja", {}); zh = ui.get("zh", {})
for k, v in ui["ko"].items():
    if k not in ui["en"]: probs.append("UI.en missing key %s" % k)
    if k not in ja: probs.append("UI.ja missing key %s" % k)
    if k not in zh: probs.append("UI.zh missing key %s" % k)

print("cities", len(cities), "themes", len(themes), "images", len(imgs), "credits", len(credits))
print("problems:", len(probs))
for p in probs[:40]: print("  -", p)
sys.exit(1 if probs else 0)
