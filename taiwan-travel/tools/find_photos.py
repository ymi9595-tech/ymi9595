#!/usr/bin/env python3
"""Search Wikimedia Commons for each photo slot and print candidates, so the
best file can be pinned in photo_spec.json (field "file")."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons import api

SPEC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photo_spec.json'), encoding='utf-8'))


def search(term, limit=8):
    d = api({'action': 'query', 'generator': 'search', 'gsrsearch': term,
             'gsrnamespace': 6, 'gsrlimit': limit, 'prop': 'imageinfo',
             'iiprop': 'url|size|mime'})
    out = []
    for page in (d.get('query', {}).get('pages', {}) or {}).values():
        ii = (page.get('imageinfo') or [{}])[0]
        if not ii or ii.get('mime') not in ('image/jpeg', 'image/png'):
            continue
        w, h = ii.get('width') or 0, ii.get('height') or 0
        if w < 1200 or w <= h:
            continue
        out.append((page['title'], w, h, page.get('index', 99)))
    out.sort(key=lambda r: r[3])
    return out


only = sys.argv[1:]
for slot, cfg in SPEC.items():
    if only and slot not in only:
        continue
    print('###', slot, '|', cfg['q'])
    for t, w, h, idx in search(cfg['q'], 8):
        print('   %-95s %dx%d' % (t, w, h))
