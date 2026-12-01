#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 데이터에서 조합 표제를 만들어 언어팩에 보탠다.

주역 괘('건괘 · 乾'), 타로 카드('바보 · The Fool'), 룬('페후 · Fehu')처럼
화면에서 데이터 두 값을 이어 붙여 만드는 표제는 문장 분절로는 정확히 옮길 수 없어
조합 자체를 사전 항목으로 만듭니다.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')

HEX_EN = [
    'The Creative', 'The Receptive', 'Difficulty at the Beginning', 'Youthful Folly',
    'Waiting', 'Conflict', 'The Army', 'Holding Together', 'Small Accumulation', 'Treading',
    'Peace', 'Standstill', 'Fellowship with Men', 'Possession in Great Measure', 'Modesty',
    'Enthusiasm', 'Following', 'Work on the Decayed', 'Approach', 'Contemplation',
    'Biting Through', 'Grace', 'Splitting Apart', 'Return', 'Innocence',
    'The Taming Power of the Great', 'The Corners of the Mouth', 'Preponderance of the Great',
    'The Abysmal Water', 'The Clinging Fire', 'Influence', 'Duration', 'Retreat',
    'The Power of the Great', 'Progress', 'The Darkening of the Light', 'The Family',
    'Opposition', 'Obstruction', 'Deliverance', 'Decrease', 'Increase', 'Break-through',
    'Coming to Meet', 'Gathering Together', 'Pushing Upward', 'Oppression', 'The Well',
    'Revolution', 'The Cauldron', 'The Arousing Thunder', 'Keeping Still Mountain',
    'Development', 'The Marrying Maiden', 'Abundance', 'The Wanderer', 'The Gentle Wind',
    'The Joyous Lake', 'Dispersion', 'Limitation', 'Inner Truth', 'Preponderance of the Small',
    'After Completion', 'Before Completion',
]


def read(rel):
    return open(os.path.join(ROOT, rel), encoding='utf-8').read()


def hexagrams():
    src = read('js/world.js')
    block = src[src.find('var HEX = ['):]
    rows = re.findall(r"\[(\d+),\s*'([^']+)',\s*'([^']+)'", block)
    out = {'en': {}, 'ja': {}, 'zh': {}}
    for no, name, hanja in rows:
        n = int(no)
        en = HEX_EN[n - 1]
        key = '%s괘 · %s' % (name, hanja)
        out['en'][key] = '%s · %s' % (en, hanja)
        out['ja'][key] = '%s卦 · %s' % (hanja, hanja)
        out['zh'][key] = '%s卦 · %s' % (hanja, hanja)
    return out


def tarot():
    src = read('js/tarot.js')
    pairs = re.findall(r"\{\s*no:\s*\d+\s*,\s*ko:\s*'([^']+)'\s*,\s*en:\s*'([^']+)'", src)
    if not pairs:
        pairs = re.findall(r"ko:\s*'([^']+)',\s*en:\s*'([^']+)'", src)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import i18n_glossary as G
    out = {'en': {}, 'ja': {}, 'zh': {}}
    for ko, en in pairs:
        key = '%s · %s' % (ko, en)
        o = G.OVERRIDES.get(ko)
        out['en'][key] = en
        out['ja'][key] = (o[1] + ' · ' if o else '') + en
        out['zh'][key] = (o[2] + ' · ' if o else '') + en
        # 카드 이름만 따로 쓰이는 자리
        if o:
            out['en'].setdefault(ko, o[0])
            out['ja'].setdefault(ko, o[1])
            out['zh'].setdefault(ko, o[2])
    return out


def runes():
    src = read('js/world.js')
    pairs = re.findall(r"\{\s*s:\s*'[^']*',\s*name:\s*'([^']+)',\s*ko:\s*'([^']+)'", src)
    out = {'en': {}, 'ja': {}, 'zh': {}}
    for latin, ko in pairs:
        key = '%s · %s' % (ko, latin)
        out['en'][key] = latin
        out['ja'][key] = latin
        out['zh'][key] = latin
        out['en'][ko] = latin
        out['ja'][ko] = latin
        out['zh'][ko] = latin
    return out


ZHI = [('子', '자', 'Zi'), ('丑', '축', 'Chou'), ('寅', '인', 'Yin'), ('卯', '묘', 'Mao'),
       ('辰', '진', 'Chen'), ('巳', '사', 'Si'), ('午', '오', 'Wu'), ('未', '미', 'Wei'),
       ('申', '신', 'Shen'), ('酉', '유', 'You'), ('戌', '술', 'Xu'), ('亥', '해', 'Hai')]

HANJA = {'자': '子', '축': '丑', '인': '寅', '묘': '卯', '진': '辰', '사': '巳',
         '오': '午', '미': '未', '신': '申', '유': '酉', '술': '戌', '해': '亥'}


def hours():
    src = read('js/saju-core.js')
    rng = re.search(r"var HOUR_RANGE = \[([^\]]+)\]", src)
    ranges = re.findall(r"'([^']+)'", rng.group(1)) if rng else []
    out = {'en': {}, 'ja': {}, 'zh': {}}
    for i, (hanja, ko, rom) in enumerate(ZHI):
        r = ranges[i] if i < len(ranges) else ''
        out['en']['%s시 %s시 · %s' % (hanja, ko, r)] = '%s hour (%s) · %s' % (rom, ko, r)
        out['ja']['%s시 %s시 · %s' % (hanja, ko, r)] = '%sの刻 · %s' % (hanja, r)
        out['zh']['%s시 %s시 · %s' % (hanja, ko, r)] = '%s时（%s）· %s' % (hanja, rom, r)
        out['en']['%s시' % ko] = '%s hour' % rom
        out['ja']['%s시' % ko] = '%sの刻' % hanja
        out['zh']['%s시' % ko] = '%s时' % hanja
    return out


def main():
    data = {'en': {}, 'ja': {}, 'zh': {}}
    for part in (hexagrams(), tarot(), runes(), hours()):
        for lang in data:
            data[lang].update(part[lang])
    for lang, d in data.items():
        p = os.path.join(OUT, 'extra-%s.json' % lang)
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        print(lang, len(d))


if __name__ == '__main__':
    main()
