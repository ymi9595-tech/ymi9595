import json, threading, functools, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
srv = ThreadingHTTPServer(("127.0.0.1", 8201), functools.partial(SimpleHTTPRequestHandler, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = "http://127.0.0.1:8201/singapore-travel/"
out = {"console": [], "errors": [], "langs": {}, "misc": {}}

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    pg = ctx.new_page()
    pg.on("console", lambda m: out["console"].append([m.type, m.text]) if m.type == "error" else None)
    pg.on("pageerror", lambda e: out["errors"].append(str(e)))
    pg.goto(BASE, wait_until="load")
    pg.wait_for_timeout(2200)

    # day map screenshot
    pg.evaluate("document.getElementById('map3d').scrollIntoView({block:'start'})")
    pg.wait_for_timeout(1200)
    pg.screenshot(path="browser/sg-day-map.png")

    # night
    pg.click("[data-m3d-daynight]")
    pg.wait_for_timeout(1600)
    pg.screenshot(path="browser/sg-night-map.png")
    pg.click("[data-m3d-daynight]")

    # credits modal
    pg.click("#creditOpen")
    pg.wait_for_timeout(600)
    out["misc"]["creditsOpen"] = pg.evaluate("!document.getElementById('credits').hidden")
    out["misc"]["creditsText"] = pg.evaluate("document.getElementById('credits').innerText.slice(0,160)")
    out["misc"]["creditsCount"] = pg.evaluate("document.querySelectorAll('#creditsList li').length")
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(300)

    # random pick button
    before = pg.title()
    pg.click("#dice")
    pg.wait_for_timeout(900)
    out["misc"]["randomChanged"] = pg.evaluate("location.hash") or before

    # languages on a city detail
    for code in ["en", "ja", "zh", "ko"]:
        pg.locator(f'button[data-lang="{code}"]').last.click()
        pg.wait_for_timeout(400)
        pg.goto(BASE + "#marina", wait_until="load")
        pg.wait_for_timeout(700)
        out["langs"][code] = {
            "title": pg.title(),
            "undef": pg.evaluate("document.body.innerText.includes('undefined')"),
            "steps": pg.evaluate("document.querySelectorAll('.timeline li').length"),
            "prac": pg.evaluate("(document.querySelector('.prac')||{}).innerText||''")[:80],
            "klook": pg.evaluate("document.querySelectorAll('.kl-link').length"),
            "imgs": pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length"),
        }
    # search filter
    pg.goto(BASE, wait_until="load")
    pg.wait_for_timeout(800)
    pg.fill("#findq", "센토사")
    pg.wait_for_timeout(600)
    out["misc"]["search"] = pg.evaluate("[...document.querySelectorAll('.card,.zcard,.tcard')].filter(e=>e.offsetParent!==null).length")
    ctx.close()
    b.close()
srv.shutdown()
json.dump(out, open("tools/verify2.json", "w"), ensure_ascii=False, indent=1)
print("console", out["console"][:5], "errors", out["errors"][:3])
print(json.dumps(out["langs"], ensure_ascii=False)[:1200])
print(json.dumps(out["misc"], ensure_ascii=False)[:600])
