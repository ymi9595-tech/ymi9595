#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 언어팩 빌더.

1) atoms.json 의 한글 문자열에 용어집(INLINE)을 감싼 표식을 심어 기계번역
2) 번역 결과의 표식을 각 언어의 전문용어로 되돌림
3) OVERRIDES·생성 조합(주역 괘·타로 카드·룬)을 덮어쓰고 js/i18n/*.js 로 출력
"""
import hashlib, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n_glossary as G
from i18n_translate import translate

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')
LANG_IDX = {'en': 0, 'ja': 1, 'zh': 2}
SENT = '\u27e6T%d\u27e7'  # ⟦T0⟧

INLINE = sorted(G.INLINE, key=lambda t: -len(t[0]))


def mark(text):
    """INLINE 용어를 표식으로 바꾼다. 표식→용어 표를 함께 돌려준다."""
    terms = []
    out = text
    for ko, en, ja, zh in INLINE:
        if ko in out:
            idx = len(terms)
            terms.append((ko, en, ja, zh))
            out = out.replace(ko, SENT % idx)
    return out, terms


def unmark(text, terms, li):
    for i, t in enumerate(terms):
        text = text.replace(SENT % i, t[li + 1])
    return text


def load_cache(lang):
    p = os.path.join(OUT, 'mt-%s.json' % lang)
    if os.path.exists(p):
        return json.load(open(p, encoding='utf-8'))
    return {}


def save_cache(lang, cache):
    p = os.path.join(OUT, 'mt-%s.json' % lang)
    json.dump(cache, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)


def needs(text):
    # 한글 음절만 남아 있으면 아직 번역이 필요하다. (한자·가나는 통과)
    return bool(re.search(r'[\uac00-\ud7a3]', text))


def run_mt(langs):
    atoms = json.load(open(os.path.join(OUT, 'atoms.json'), encoding='utf-8'))['atoms']
    marked = {}
    for a in atoms:
        marked[a] = mark(a)[0]
    for lang in langs:
        cache = load_cache(lang)
        todo = [a for a in atoms if marked[a] not in cache]
        sys.stderr.write('%s: %d todo / %d\n' % (lang, len(todo), len(atoms)))
        li = LANG_IDX[lang]
        for i in range(0, len(todo), 50):
            batch = todo[i:i + 50]
            src = [marked[a] for a in batch]
            try:
                res = translate(src, lang)
            except Exception as e:
                sys.stderr.write('batch failed at %d: %s\n' % (i, e))
                continue
            for a, s, t in zip(batch, src, res):
                if t and not needs(t):
                    cache[s] = t
            save_cache(lang, cache)
            sys.stderr.write('  %d/%d\n' % (min(i + 50, len(todo)), len(todo)))
        miss = [a for a in atoms if marked[a] not in cache]
        sys.stderr.write('%s missing %d\n' % (lang, len(miss)))
        if miss:
            json.dump(miss, open(os.path.join(OUT, 'missing-%s.json' % lang), 'w', encoding='utf-8'),
                      ensure_ascii=False, indent=0)


def run_mt_patterns(langs):
    pats = json.load(open(os.path.join(OUT, 'patterns.json'), encoding='utf-8'))['patterns']
    for lang in langs:
        cache = load_cache('pat-' + lang)
        todo = [p for p in pats if p not in cache]
        sys.stderr.write('pat-%s: %d todo / %d\n' % (lang, len(todo), len(pats)))
        for i in range(0, len(todo), 40):
            batch = todo[i:i + 40]
            marks = [mark(p) for p in batch]
            src = [re.sub(r'\{(\d+)\}', '\u27e6\\1\u27e7', m[0]) for m in marks]
            try:
                res = translate(src, lang)
            except Exception as e:
                sys.stderr.write('pat batch failed %d: %s\n' % (i, e))
                continue
            li = LANG_IDX[lang]
            for p, m, t in zip(batch, marks, res):
                if t and not needs(t):
                    t = unmark(t, m[1], li)
                    cache[p] = re.sub(r'\u27e6\s*(\d+)\s*\u27e7', r'{\1}', t)
            save_cache('pat-' + lang, cache)
            sys.stderr.write('  %d/%d\n' % (min(i + 40, len(todo)), len(todo)))
        miss = [p for p in pats if p not in cache]
        sys.stderr.write('pat-%s missing %d\n' % (lang, len(miss)))
        if miss:
            json.dump(miss, open(os.path.join(OUT, 'missing-pat-%s.json' % lang), 'w', encoding='utf-8'),
                      ensure_ascii=False, indent=0)


BAD_START = re.compile(r'^([가-힣]{0,3}(라|으로|기운이|같은|합니다|입니다)\s|기운이|같은 )')


def usable_pattern(pat):
    first = pat.split('{')[0]
    if len(re.findall(r'[\uac00-\ud7a3]', first)) < 4:
        return False
    if BAD_START.match(pat):
        return False
    if pat.startswith(('기운이', '같은 ', '합니다', '입니다', '이라', '라 ')):
        return False
    return True


def write_pattern_pack(lang):
    pats = [p for p in json.load(open(os.path.join(OUT, 'patterns.json'), encoding='utf-8'))['patterns']
            if usable_pattern(p) or p in getattr(G, 'PAT_OVERRIDES', {})]
    cache = load_cache('pat-' + lang)
    table = {p: cache[p] for p in pats if p in cache}
    for k, v in getattr(G, 'PAT_OVERRIDES', {}).items():
        table[k] = v[{'en': 0, 'ja': 1, 'zh': 2}[lang]]
    dest = os.path.join(ROOT, 'js', 'i18n', 'pat-%s.js' % lang)
    with open(dest, 'w', encoding='utf-8') as fp:
        fp.write('/* 단비 사주·타로 — %s 조합 문장 사전 (생성 파일: tools/i18n_build.py) */\n' % lang)
        fp.write('window.DANBI_I18N_PAT=window.DANBI_I18N_PAT||{};window.DANBI_I18N_PAT["%s"]={%s};\n' % (lang, jsexport(table)))
    sys.stderr.write('pat-%s: %d entries\n' % (lang, len(table)))


def jsexport(pairs):
    body = ','.join(json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v, ensure_ascii=False)
                    for k, v in sorted(pairs.items()))
    return body


def write_pack(lang):
    atoms = json.load(open(os.path.join(OUT, 'atoms.json'), encoding='utf-8'))['atoms']
    cache = load_cache(lang)
    li = LANG_IDX[lang]
    table = {}
    untranslated = []
    # 손으로 다듬은 표제·보정은 원문 목록에 없어도 항상 싣는다
    for src in (G.OVERRIDES, G.SHELL_AND_OVERRIDES, G.SHELL):
        for k, v in src.items():
            table[k] = v[li]
    for a in atoms:
        if a in G.SHELL_AND_OVERRIDES:
            table[a] = G.SHELL_AND_OVERRIDES[a][li]
            continue
        if a in G.OVERRIDES:
            table[a] = G.OVERRIDES[a][li]
            continue
        s, terms = mark(a)
        t = cache.get(s)
        if not t:
            untranslated.append(a)
            continue
        t = unmark(t, terms, li)
        table[a] = t
    # 생성 조합(주역 괘·타로 카드·룬)은 별도 파일에서 병합
    extra = os.path.join(OUT, 'extra-%s.json' % lang)
    if os.path.exists(extra):
        table.update(json.load(open(extra, encoding='utf-8')))
    for k, v in G.SHELL.items():
        table[k] = v[li]
    dest = os.path.join(ROOT, 'js', 'i18n', '%s.js' % lang)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, 'w', encoding='utf-8') as fp:
        fp.write('/* 단비 사주·타로 — %s 언어팩 (기계 번역 + 용어 보정). 생성 파일: tools/i18n_build.py */\n' % lang)
        fp.write('window.DANBI_I18N=window.DANBI_I18N||{};window.DANBI_I18N["%s"]={%s};\n' % (lang, jsexport(table)))
    sys.stderr.write('%s: %d entries, %d untranslated\n' % (lang, len(table), len(untranslated)))
    if untranslated:
        json.dump(untranslated, open(os.path.join(OUT, 'untranslated-%s.json' % lang), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=0)


if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
    langs = sys.argv[2:] or ['en', 'ja', 'zh']
    if mode == 'mt':
        run_mt(langs)
    if mode == 'patmt':
        run_mt_patterns(langs)
    if mode in ('pack', 'all'):
        for lang in langs:
            write_pack(lang)
            write_pattern_pack(lang)
    if mode == 'all':
        run_mt(langs)
