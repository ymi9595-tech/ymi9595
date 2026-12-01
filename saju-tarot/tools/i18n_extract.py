#!/usr/bin/env python3
"""단비 사주·타로 — i18n 번역 대상 문자열 추출기.

JS 소스의 문자열 리터럴(한글 포함), index.html의 텍스트 노드·속성, 그리고
인라인 태그로 나뉜 문장(예: <h1>동양의 사주 × <span>한 장의 리포트</span>로 읽다</h1>)을
요소 단위로 합친 문자열까지 모아 JSON으로 떨어뜨립니다.
"""
import esprima, html, json, os, re, sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HANGUL = re.compile(r'[\uac00-\ud7a3\u3131-\u318e]')
JS_FILES = ['content.js', 'ilju.js', 'saju-core.js', 'tarot.js', 'deep.js',
            'world.js', 'physio.js', 'insight.js', 'six.js', 'aime.js', 'app.js',
            'i18n.js', 'share-card.js']

INLINE_TAGS = {'span', 'em', 'b', 'i', 'br', 'strong', 'small', 'a', 'sup', 'u', 'wbr'}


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
        if not os.path.exists(path):
            continue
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
            seen[s] = seen.get(s, 0) + 1
            # HTML 덩어리 안의 문장도 따로 담는다 (화면에는 태그 없이 나오므로)
            if '<' in s:
                for piece in re.split(r'<[^>]*>', s):
                    piece = re.sub(r'\s+', ' ', piece).strip()
                    if len(piece) >= 2 and HANGUL.search(piece):
                        seen[piece] = seen.get(piece, 0) + 1
    return seen


class Shell(HTMLParser):
    """index.html에서 텍스트·속성·인라인 결합 문자열을 모은다."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.out = {}
        self.text_run = []   # (depth, text)

    def add(self, s):
        s = (s or '').strip()
        if s and HANGUL.search(s):
            self.out[s] = self.out.get(s, 0) + 1

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for k in ('placeholder', 'aria-label', 'title', 'alt', 'content'):
            if k in a:
                self.add(a[k])
        if tag in ('br', 'img', 'input', 'meta', 'link', 'hr', 'source'):
            return
        self.stack.append({'tag': tag, 'text': '', 'inline': True, 'kids': []})

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in ('br', 'img', 'input', 'meta', 'link', 'hr', 'source'):
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if not self.stack:
            return
        node = self.stack.pop()
        if node['kids']:
            node['inline'] = node['inline'] and all(k in INLINE_TAGS for k in node['kids'])
        if node['inline'] and node['kids']:
            self.add(re.sub(r'\s+', ' ', node['text']))
        if self.stack:
            self.stack[-1]['text'] += node['text']
            self.stack[-1]['kids'].append(tag)

    def handle_data(self, data):
        if not self.stack:
            self.add(data)
            return
        self.stack[-1]['text'] += data
        self.add(re.sub(r'\s+', ' ', data))


def html_strings():
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    out = {}
    # head: title·meta·OG
    head = src[:src.find('<body')]
    for m in re.finditer(r'<title>(.*?)</title>', head, re.S):
        out[html.unescape(m.group(1)).strip()] = 1
    for m in re.finditer(r'<meta[^>]+(?:content)="([^"]+)"', head):
        s = html.unescape(m.group(1)).strip()
        if HANGUL.search(s):
            out[s] = 1
    body = src[src.find('<body'):]
    body = re.sub(r'<(script|style)\b[^>]*>.*?</\1>', ' ', body, flags=re.S | re.I)
    body = re.sub(r'<svg\b.*?</svg>', ' ', body, flags=re.S | re.I)
    p = Shell()
    p.feed(body)
    for k, v in p.out.items():
        out[k] = out.get(k, 0) + v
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
