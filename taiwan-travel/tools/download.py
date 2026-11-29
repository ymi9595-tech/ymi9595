#!/usr/bin/env python3
"""Download the chosen Wikimedia Commons photos into images/ with metadata.

photo_spec.json:  슬롯 이름 → { "q": 검색어, "file": "File:…" (있으면 고정) }
  file 이 없으면 q 로 검색해 가장 그럴듯한 가로 사진을 고릅니다.
  이미 받은 슬롯은 건너뜁니다(--force 로 다시 받기).
"""
import json, os, re, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons import api, UA

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'images')
os.makedirs(IMG, exist_ok=True)
META = os.path.join(IMG, 'credits.json')
SPEC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photo_spec.json'), encoding='utf-8'))

BAD = re.compile(r'(logo|map|diagram|coat of arms|flag of|signpost|stamp|seal of|poster|banknote|coin|model|painting)', re.I)


def info_for_titles(titles):
    d = api({'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo',
             'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1600})
    out = {}
    for page in (d.get('query', {}).get('pages', {}) or {}).values():
        ii = (page.get('imageinfo') or [{}])[0]
        if not ii:
            continue
        em = ii.get('extmetadata', {})
        g = lambda k: re.sub(r'<[^>]+>', '', em.get(k, {}).get('value', '')).strip()
        out[page['title']] = {
            'title': page['title'], 'w': ii.get('width'), 'h': ii.get('height'),
            'thumb': ii.get('thumburl') or ii.get('url'),
            'author': g('Artist'), 'license': g('LicenseShortName'),
            'licenseurl': g('LicenseUrl'), 'page': ii.get('descriptionurl'),
        }
    return out


def search_titles(term, limit=12):
    d = api({'action': 'query', 'generator': 'search', 'gsrsearch': term,
             'gsrnamespace': 6, 'gsrlimit': limit, 'prop': 'imageinfo',
             'iiprop': 'url|size|mime', 'iiurlwidth': 1600})
    res = []
    for page in (d.get('query', {}).get('pages', {}) or {}).values():
        ii = (page.get('imageinfo') or [{}])[0]
        if not ii or ii.get('mime') not in ('image/jpeg', 'image/png'):
            continue
        w, h = ii.get('width') or 0, ii.get('height') or 1
        if w < 900 or w <= h:
            continue
        res.append((page['title'], w, h, page.get('index', 99)))
    return res


def score(r):
    t, w, h, idx = r
    s = 0.0
    ratio = w / h
    if 1.25 <= ratio <= 2.1:
        s += 3
    s += min(w, 4000) / 4000 * 2
    s -= abs(ratio - 1.5) * 2
    if BAD.search(t):
        s -= 6
    s -= idx * 0.05
    return s


def download(url, dest):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=90) as r, open(dest, 'wb') as f:
        f.write(r.read())


def main():
    credits = json.load(open(META, encoding='utf-8')) if os.path.exists(META) else {}
    only = [a for a in sys.argv[1:] if not a.startswith('--')]
    for slot, cfg in SPEC.items():
        if only and slot not in only:
            continue
        dest = os.path.join(IMG, slot + '.jpg')
        if os.path.exists(dest) and os.path.exists(os.path.join(IMG, slot + '.json')) and '--force' not in sys.argv:
            print('skip', slot)
            continue
        title = cfg.get('file')
        if not title:
            cands = search_titles(cfg['q'])
            if not cands:
                print('!! no result', slot, cfg['q'])
                continue
            cands.sort(key=score, reverse=True)
            title = cands[0][0]
        meta = info_for_titles([title]).get(title)
        if not meta:
            print('!! no meta', slot, title)
            continue
        download(meta['thumb'], dest)
        rec = dict(meta, q=cfg.get('q'))
        json.dump(rec, open(os.path.join(IMG, slot + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        credits[slot] = rec
        print('ok %-14s %5dx%-5d %-14s %s' % (slot, meta['w'], meta['h'], (meta['license'] or '')[:14], title[:70]))
    json.dump(credits, open(META, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
