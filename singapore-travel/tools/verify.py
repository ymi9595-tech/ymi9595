import json, threading, functools, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
Handler = functools.partial(SimpleHTTPRequestHandler, directory=ROOT)
srv = ThreadingHTTPServer(("127.0.0.1", 8199), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = "http://127.0.0.1:8199/singapore-travel/"

report = {"console": [], "pageerrors": [], "desktop": {}, "mobile": {}}


def lang_switch(pg):
    res = {}
    for code, sel in [("en", 'button[data-lang="en"]'), ("ja", 'button[data-lang="ja"]'),
                      ("zh", 'button[data-lang="zh"]'), ("ko", 'button[data-lang="ko"]')]:
        pg.locator(sel).last.click()
        pg.wait_for_timeout(450)
        res[code] = {
            "title": pg.title(),
            "undefined": pg.evaluate("document.body.innerText.includes('undefined')"),
            "chip": pg.evaluate("(document.querySelector('.m3d-chip')||{}).textContent||''"),
            "country": pg.evaluate("[...document.querySelectorAll('.cb-item')].map(a=>a.textContent.trim())"),
        }
    return res


with sync_playwright() as p:
    b = p.chromium.launch()
    for label, vw, vh, mobile in [("desktop", 1440, 900, False), ("mobile", 390, 844, True)]:
        ctx = b.new_context(viewport={"width": vw, "height": vh}, is_mobile=mobile, has_touch=mobile)
        pg = ctx.new_page()
        pg.on("console", lambda m, l=label: report["console"].append([l, m.type, m.text]) if m.type == "error" else None)
        pg.on("pageerror", lambda e, l=label: report["pageerrors"].append([l, str(e)]))

        pg.goto(BASE, wait_until="load")
        pg.wait_for_timeout(2600)
        home = {
            "title": pg.title(),
            "undefined": pg.evaluate("document.body.innerText.includes('undefined')"),
            "hScroll": pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
            "map": pg.evaluate("(document.getElementById('m3dStage')||{}).className||''"),
            "mapErr": pg.evaluate("window.__m3dError||null"),
            "imgs": pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'))"),
            "guide": pg.evaluate("document.querySelectorAll('#danbi-guide-bar a').length"),
            "country": pg.evaluate("[...document.querySelectorAll('.cb-item')].map(a=>a.textContent.trim())"),
            "langs": lang_switch(pg),
        }
        # map: open a card
        pg.click(".m3d-chip")
        pg.wait_for_timeout(900)
        home["cardOpen"] = pg.evaluate("document.getElementById('m3dStage').classList.contains('is-open')")
        home["cardTitle"] = pg.evaluate("(document.querySelector('.m3d-card h3')||{}).innerText||''")
        pg.click("[data-m3d-close]")
        pg.wait_for_timeout(500)
        # night
        pg.click('[data-m3d-daynight]')
        pg.wait_for_timeout(1400)
        home["night"] = pg.evaluate("document.getElementById('m3dStage').classList.contains('is-night')")
        pg.screenshot(path=f"browser/sg-verify-{label}-night.png", full_page=False)
        report[label]["home"] = home

        # city detail
        pg.goto(BASE + "#marina", wait_until="load")
        pg.wait_for_timeout(1800)
        for _ in range(6):
            pg.evaluate("window.scrollBy(0, 900)")
            pg.wait_for_timeout(350)
        city = {
            "title": pg.title(),
            "undefined": pg.evaluate("document.body.innerText.includes('undefined')"),
            "broken": pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'))"),
            "klook": pg.evaluate("[...document.querySelectorAll('.kl-link')].map(a=>a.getAttribute('href'))"),
            "steps": pg.evaluate("document.querySelectorAll('.timeline li').length"),
            "hScroll": pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
        }
        report[label]["city"] = city

        # theme detail
        pg.goto(BASE + "#t-universal", wait_until="load")
        pg.wait_for_timeout(1600)
        theme = {
            "title": pg.title(),
            "undefined": pg.evaluate("document.body.innerText.includes('undefined')"),
            "prac": pg.evaluate("(document.querySelector('.prac')||{}).innerText||''"),
            "klook": pg.evaluate("[...document.querySelectorAll('.kl-link')].map(a=>a.getAttribute('href'))"),
        }
        report[label]["theme"] = theme
        ctx.close()
    b.close()

open('tools/verify_out.json','w').write(json.dumps(report, ensure_ascii=False, indent=1))
print('CONSOLE', len(report['console']), report['console'][:6])
print('PAGEERRORS', len(report['pageerrors']), report['pageerrors'][:4])
for k,v in report['desktop'].items(): print('desktop', k, {x:v[x] for x in v if x not in ('langs','klook','prac')})
for k,v in report['mobile'].items():
    if isinstance(v, dict): print('mobile', k, {x:v[x] for x in v if x not in ('langs','klook','prac')})
srv.shutdown()
