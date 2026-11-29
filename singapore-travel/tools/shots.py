import threading, functools, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
srv = ThreadingHTTPServer(("127.0.0.1", 8203), functools.partial(SimpleHTTPRequestHandler, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = "http://127.0.0.1:8203/singapore-travel/"

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 950})
    pg = ctx.new_page()
    pg.goto(BASE, wait_until="load")
    pg.wait_for_timeout(2000)
    pg.locator('button[data-lang="en"]').last.click()
    pg.wait_for_timeout(900)
    pg.screenshot(path="browser/sg-en-home.png")
    # amazon block
    pg.evaluate("document.querySelector('.amazon, #amazon, .amz').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(900)
    pg.screenshot(path="browser/sg-en-amazon.png")
    # JP theme
    pg.locator('button[data-lang="ja"]').last.click()
    pg.goto(BASE + "#t-night", wait_until="load")
    pg.wait_for_timeout(1500)
    pg.screenshot(path="browser/sg-ja-theme.png")
    ctx.close()
    b.close()
srv.shutdown()
print("done")
