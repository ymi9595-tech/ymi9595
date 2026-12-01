#!/usr/bin/env python3
"""단비 사주·타로 — i18n 기계 번역 파이프라인.

/tmp/i18n/atoms.json 의 한글 문자열을 en·ja·zh 로 번역해 캐시에 쌓습니다.
결과는 tools/i18n_glossary.py 의 수동 보정을 거쳐 js/i18n/*.js 언어팩이 됩니다.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                    '(KHTML, like Gecko) Chrome/124.0 Safari/537.36'}
ENDPOINT = 'https://clients5.google.com/translate_a/t'


def fetch(params, tries=4):
    url = ENDPOINT + '?' + urllib.parse.urlencode(params, doseq=True)
    delay = 1.5
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            raw = urllib.request.urlopen(req, timeout=30).read().decode('utf-8')
            data = json.loads(raw)
            if isinstance(data, str):
                data = [data]
            return data
        except Exception as e:
            if i == tries - 1:
                raise
            sys.stderr.write('retry %s %s\n' % (i + 1, e))
            time.sleep(delay)
            delay *= 2


def translate(texts, tl, chunk_chars=1200):
    """texts: list[str] -> list[str] (같은 순서, 같은 길이)"""
    out = []
    buf, buf_len = [], 0
    chunks = []
    for t in texts:
        if buf and buf_len + len(t) > chunk_chars:
            chunks.append(buf)
            buf, buf_len = [], 0
        buf.append(t)
        buf_len += len(t)
    if buf:
        chunks.append(buf)

    for ci, chunk in enumerate(chunks):
        params = [('client', 'dict-chrome-ex'), ('sl', 'ko'), ('tl', tl)] + [('q', t) for t in chunk]
        try:
            res = fetch(params)
        except Exception as e:
            sys.stderr.write('chunk %d/%d failed: %s — falling back to one-by-one\n' % (ci + 1, len(chunks), e))
            res = []
            for t in chunk:
                try:
                    r = fetch([('client', 'dict-chrome-ex'), ('sl', 'ko'), ('tl', tl), ('q', t)], tries=3)
                    res.append(r[0] if isinstance(r, list) else r)
                except Exception:
                    res.append(None)
                time.sleep(0.2)
        if len(res) != len(chunk):
            sys.stderr.write('length mismatch %d vs %d\n' % (len(res), len(chunk)))
            # 개별 재시도로 정렬 복구
            fixed = []
            for i, t in enumerate(chunk):
                fixed.append(res[i] if i < len(res) else None)
            res = fixed
        out.extend([r if isinstance(r, str) else None for r in res])
        time.sleep(0.15)
    return out


def main():
    langs = sys.argv[1:] or ['en', 'ja', 'zh']
    atoms = json.load(open(os.path.join(OUT, 'atoms.json'), encoding='utf-8'))['atoms']
    for lang in langs:
        path = os.path.join(OUT, lang + '.json')
        cache = {}
        if os.path.exists(path):
            cache = json.load(open(path, encoding='utf-8'))
        todo = [a for a in atoms if not cache.get(a)]
        sys.stderr.write('%s: %d todo / %d total\n' % (lang, len(todo), len(atoms)))
        for i in range(0, len(todo), 60):
            batch = todo[i:i + 60]
            res = translate(batch, lang)
            for a, t in zip(batch, res):
                if t:
                    cache[a] = t
            json.dump(cache, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
            sys.stderr.write('  %d/%d\n' % (min(i + 60, len(todo)), len(todo)))
        missing = [a for a in atoms if not cache.get(a)]
        sys.stderr.write('%s done: %d translated, %d missing\n' % (lang, len(cache), len(missing)))
        if missing:
            json.dump(missing, open(os.path.join(OUT, lang + '.missing.json'), 'w', encoding='utf-8'),
                      ensure_ascii=False, indent=0)


if __name__ == '__main__':
    main()
