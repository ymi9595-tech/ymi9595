#!/usr/bin/env python3
"""단비 사주·타로 — i18n 번역 대상 문자열 추출기.

JS 소스의 문자열 리터럴(한글 포함)과 index.html의 텍스트 노드·번역 대상 속성을 모아
JSON으로 떨어뜨립니다. 번역 결과는 js/i18n/*.js 언어팩으로 다시 씁니다.
"""
import esprima, html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HANGUL = re.compile(r'[\uac00-\ud7a3\u3131-\u318e]')
JS_FILES = ['content.js', 'ilju.js', 'saju-core.js', 'tarot.js', 'deep.js',
            'world.js', 'physio.js', 'insight.js', 'six.js', 'aime.js', 'app.js']


def walk_strings(node, out):
    """esprima AST에서 문자열 리터럴만 수집한다."""
    if hasattr(node, 'toDict'):
        node = node.toDict()
    if isinstance(node, list):
        for n in node:
            walk_strings(n, out)
        return
    if not isinstance(node, dict):
        return
    t = node.get('type')
    if t == 'Literal' and isinstance(node.get('value'), str):
        raw = node.get('raw', '')
        if raw[:1] in ('"', "'"):
            out.append(node['value'])
        return
    if t == 'TemplateLiteral':
        for q in node.get('quasis', []):
            v = q.get('value', {}).get('cooked')
            if isinstance(v, str):
                out.append(v)
        for e in node.get('expressions', []) or []:
            walk_strings(e, out)
        return
    for k, v in node.items():
        if k in ('type', 'raw') or (k in ('value', 'regex') and t == 'Literal'):
            continue
        walk_strings(v, out)


def js_strings():
    seen = {}
    for f in JS_FILES:
        path = os.path.join(ROOT, 'js', f)
        src = open(path, encoding='utf-8').read()
        tree = esprima.parseScript(src)
        out = []
        walk_strings(tree.toDict(), out)
        for s in out:
            if not HANGUL.search(s):
                continue
            s = s.strip()
            if not s:
                continue
            seen.setdefault(s, 0)
            seen[s] += 1
    return seen


ATTRS = ('placeholder', 'aria-label', 'title', 'alt', 'content')
HTML_SKIP = re.compile(r'<(script|style|svg)\b[^>]*>.*?</\1>', re.S | re.I)


def html_strings():
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    body = src[src.find('<body'):]
    body = HTML_SKIP.sub(' ', body)
    out = {}
    for m in re.finditer(r'>([^<>]+)<', body):
        txt = html.unescape(m.group(1)).strip()
        if txt and HANGUL.search(txt):
            out.setdefault(txt, 0)
            out[txt] += 1
    # 속성값
    for m in re.finditer(r'\b(' + '|'.join(ATTRS) + r')\s*=\s*"([^"]*)"', body):
        txt = html.unescape(m.group(2)).strip()
        if txt and HANGUL.search(txt):
            out.setdefault(txt, 0)
            out[txt] += 1
    # <title> / ld+json 은 따로
    m = re.search(r'<title>(.*?)</title>', body, re.S)
    if m:
        out.setdefault(html.unescape(m.group(1)).strip(), 1)
    return out


def main():
    js = js_strings()
    hs = html_strings()
    atoms = {}
    for d in (js, hs):
        for k, v in d.items():
            atoms[k] = atoms.get(k, 0) + v
    keys = sorted(atoms, key=lambda s: (-len(s), s))
    data = {'meta': {'count': len(keys), 'chars': sum(len(k) for k in keys)}, 'atoms': keys}
    dest = os.environ.get('I18N_OUT', '/workspace/i18n-work')
    os.makedirs(dest, exist_ok=True)
    with open(os.path.join(dest, 'atoms.json'), 'w', encoding='utf-8') as fp:
        json.dump(data, fp, ensure_ascii=False, indent=0)
    print('atoms:', len(keys), 'chars:', data['meta']['chars'])


if __name__ == '__main__':
    main()
